import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { site } from '../data/site';
import { ArrowDown, ArrowRight, Phone, Play } from './Icons';

const STILL_INTERVAL_MS = 5600;
const MAX_RELOAD_ATTEMPTS = 3;
const MAX_PLAY_RETRIES = 6;

export function Hero() {
  const { hero, contact } = site;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // Read the visitor's motion preference before the first video request. With reduced motion the
  // hero stays a calm poster until the visitor chooses to play the film.
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [optedIn, setOptedIn] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  // "live" means real video frames are on screen. Until then, film stills keep the hero moving.
  const [live, setLive] = useState(false);
  // "blocked" means the browser refused autoplay. A visible "Play film" control and the first
  // visitor action anywhere both retry playback.
  const [blocked, setBlocked] = useState(false);
  const [still, setStill] = useState({ current: 0, previous: -1 });
  const retryTimer = useRef<number | null>(null);
  const reloads = useRef(0);

  // Keep the motion preference in sync if the visitor changes it while the page is open.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  // Pick the file for this device. With reduced motion, no video and no animated stills load until
  // the visitor presses "Play film": the poster stays as a single still image.
  useEffect(() => {
    if (reducedMotion && !optedIn) {
      setSource(null);
      return;
    }
    const small = window.matchMedia('(max-width: 1024px)').matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    setSource(small || saveData ? hero.videoMobile : hero.videoDesktop);
  }, [hero.videoDesktop, hero.videoMobile, reducedMotion, optedIn]);

  // A new source always starts from the poster/stills again.
  useEffect(() => {
    setLive(false);
    setBlocked(false);
  }, [source]);

  // Start (or restart) playback. A refusal shows the animated film stills and the "Play film"
  // control, and the first visitor action anywhere also retries.
  const tryPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const attempt = video.play();
    if (!attempt) return;
    attempt.catch((error: DOMException) => {
      if (error?.name === 'NotAllowedError') {
        setLive(false);
        setBlocked(true);
      }
      // AbortError / NotSupportedError: the element was paused, reloaded or cannot decode.
      // The stills stay up and the <video> error/visibility handlers keep trying.
    });
  }, []);

  // The video fades in when frames are really moving (the "playing" event or advancing frames).
  const handlePlaying = useCallback(() => {
    setLive(true);
    setBlocked(false);
    reloads.current = 0;
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.paused || video.currentTime <= 0.02) return;
    setLive(true);
    setBlocked(false);
    reloads.current = 0;
  }, []);

  // A media error is not final: reload the source a few times (for example after a short
  // network drop) while the animated stills keep the hero alive.
  const handleError = useCallback(() => {
    setLive(false);
    if (reloads.current >= MAX_RELOAD_ATTEMPTS) return;
    reloads.current += 1;
    const delay = 1200 * reloads.current;
    if (retryTimer.current) window.clearTimeout(retryTimer.current);
    retryTimer.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      try {
        video.load();
      } catch {
        // Keep the stills if the browser refuses to reload.
      }
    }, delay);
  }, []);

  useEffect(
    () => () => {
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
    },
    [],
  );

  // Watchdog: if the browser ever misses the "playing" event, fade the film in as soon as frames
  // advance. While the film is still loading it also retries play() a few times.
  useEffect(() => {
    if (!source || live) return;
    let attempts = 0;
    const id = window.setInterval(() => {
      const video = videoRef.current;
      if (!video) return;
      if (!video.paused && video.currentTime > 0.02) {
        handlePlaying();
        return;
      }
      attempts += 1;
      if (!blocked && attempts <= MAX_PLAY_RETRIES && video.readyState >= 2) tryPlay();
    }, 1000);
    return () => window.clearInterval(id);
  }, [source, live, blocked, tryPlay, handlePlaying]);

  // Pause when the hero leaves the screen; resume when it comes back or the tab is shown again.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;
    let inView = true;

    const sync = () => {
      if (!inView || document.hidden) {
        if (!video.paused) video.pause();
      } else if (video.paused && !video.ended) {
        tryPlay();
      }
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          sync();
        },
        { threshold: 0.12 },
      );
      observer.observe(video.closest('.hero') ?? video);
    }

    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, [source, tryPlay]);

  // When autoplay is refused, the first visitor action anywhere starts the real video.
  useEffect(() => {
    if (!blocked || !source) return;
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
    const unlock = () => tryPlay();
    events.forEach((name) => window.addEventListener(name, unlock, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, unlock));
  }, [blocked, source, tryPlay]);

  // Slow crossfade between film stills while the video is loading or cannot autoplay.
  useEffect(() => {
    if (!source || live) return;
    const id = window.setInterval(() => {
      setStill((state) => ({ current: (state.current + 1) % hero.stills.length, previous: state.current }));
    }, STILL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [source, live, hero.stills.length]);

  // The visitor explicitly asked for the film (reduced motion, or blocked autoplay).
  const handlePlayRequest = useCallback(() => {
    if (source) {
      tryPlay();
      return;
    }
    setOptedIn(true);
  }, [source, tryPlay]);

  // Under reduced motion the poster stays until the visitor presses Play film; if the browser
  // blocks autoplay, the same control gives them an obvious way to start the video.
  const showPlayControl = !live && (blocked || (reducedMotion && !optedIn));

  // Split the supporting line so the second sentence gets the blue accent.
  const supportParts = hero.supporting.split('. ');

  return (
    <section className="hero" id="top" aria-label="Top Tier Mobile Detailing — mobile car detailing in Temecula, California">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__poster"
          src={hero.poster}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />

        {/* Film stills: visible while the video loads, and the gesture-free fallback if autoplay is blocked. */}
        {source ? (
          <div className={`hero__stills${live ? ' is-hidden' : ''}`}>
            {hero.stills.map((src, index) => (
              <img
                key={src}
                className={`hero__still${index === still.current ? ' is-active' : index === still.previous ? ' is-prev' : ''}`}
                src={src}
                alt=""
                width={1600}
                height={900}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            ))}
          </div>
        ) : null}

        {source ? (
          <video
            ref={videoRef}
            className={`hero__video${live ? ' is-playing' : ''}`}
            poster={hero.poster}
            src={source}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
            onLoadedData={tryPlay}
            onCanPlay={tryPlay}
            onPlaying={handlePlaying}
            onTimeUpdate={handleTimeUpdate}
            onError={handleError}
          />
        ) : null}
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="hero__eyebrow hero-entrance" style={{ '--d': '120ms' } as CSSProperties}>
          <span className="hero__eyebrow-line" aria-hidden="true" />
          {hero.eyebrow}
        </p>

        <h1 className="hero__title">
          <span className="hero__title-line hero-entrance" style={{ '--d': '240ms' } as CSSProperties}>
            {hero.titleLineOne.replace(/\.$/, '')}
            <span className="hero__period">.</span>
          </span>
          <span
            className="hero__title-line hero__title-line--silver hero-entrance"
            style={{ '--d': '380ms' } as CSSProperties}
          >
            {hero.titleLineTwo.replace(/\.$/, '')}
            <span className="hero__period">.</span>
          </span>
        </h1>

        <p className="hero__support hero-entrance" style={{ '--d': '540ms' } as CSSProperties}>
          {supportParts[0]}
          {supportParts.length > 1 ? (
            <>
              . <span>{supportParts.slice(1).join('. ')}</span>
            </>
          ) : null}
        </p>

        <p className="hero__description hero-entrance" style={{ '--d': '660ms' } as CSSProperties}>
          {hero.description}
        </p>

        <div className="hero__actions hero-entrance" style={{ '--d': '800ms' } as CSSProperties}>
          <a className="btn btn--primary btn--lg" href="#booking">
            Book Your Detail
            <ArrowRight className="btn__icon" />
          </a>
          <a className="btn btn--outline btn--lg" href="#services">
            Explore Our Services
            <ArrowDown className="btn__icon" />
          </a>
          {contact.phone ? (
            <a className="hero__call" href={`tel:${contact.phone}`}>
              <Phone className="hero__call-icon" />
              Call or Text {contact.phoneDisplay || contact.phone}
            </a>
          ) : null}
        </div>
      </div>

      {showPlayControl ? (
        <button type="button" className="hero__play" onClick={handlePlayRequest}>
          <span className="hero__play-icon" aria-hidden="true">
            <Play />
          </span>
          Play film
        </button>
      ) : null}

      <a className="hero__scroll hero-entrance" href="#intro" aria-label="Scroll to the next section" style={{ '--d': '1100ms' } as CSSProperties}>
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
      </a>
    </section>
  );
}
