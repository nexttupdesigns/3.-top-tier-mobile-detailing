import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { site } from '../data/site';
import { ArrowDown, ArrowRight } from './Icons';

const STILL_INTERVAL_MS = 5600;
const MAX_RELOAD_ATTEMPTS = 3;

export function Hero() {
  const { hero } = site;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [source, setSource] = useState<string | null>(null);
  // "live" means real video frames are on screen. Until then, film stills keep the hero moving.
  const [live, setLive] = useState(false);
  // "blocked" means the browser refused autoplay. The first tap, click, key or scroll retries.
  const [blocked, setBlocked] = useState(false);
  const [still, setStill] = useState({ current: 0, previous: -1 });
  const retryTimer = useRef<number | null>(null);
  const reloads = useRef(0);

  // Pick the file for this device. With reduced motion, no video and no animated stills load:
  // the poster stays as a single still image.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const small = window.matchMedia('(max-width: 1024px)').matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    setSource(small || saveData ? hero.videoMobile : hero.videoDesktop);
  }, [hero.videoDesktop, hero.videoMobile]);

  // Start (or restart) playback. A refusal shows the animated film stills and is retried
  // automatically on the first visitor action — there is no play button to press.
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

  // The video fades in only when frames are really moving (the "playing" event).
  const handlePlaying = useCallback(() => {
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
        </div>
      </div>

      <a className="hero__scroll hero-entrance" href="#intro" aria-label="Scroll to the next section" style={{ '--d': '1100ms' } as CSSProperties}>
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
      </a>
    </section>
  );
}
