import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { site } from '../data/site';
import { ArrowDown, ArrowRight, Phone } from './Icons';

const STILL_INTERVAL_MS = 5600;
const MAX_RELOAD_ATTEMPTS = 3;

type PlaybackState = 'idle' | 'loading' | 'playing' | 'blocked' | 'error' | 'reduced-motion';

type PlayFailure = {
  trigger: string;
  name: string;
  message: string;
  readyState: number;
  networkState: number;
};

const MEDIA_ERROR_TEXT: Record<number, string> = {
  1: 'MEDIA_ERR_ABORTED',
  2: 'MEDIA_ERR_NETWORK',
  3: 'MEDIA_ERR_DECODE',
  4: 'MEDIA_ERR_SRC_NOT_SUPPORTED',
};

function describeMediaError(video: HTMLVideoElement): string {
  const error = video.error;
  if (!error) return 'MEDIA_ERR_UNKNOWN';
  const code = MEDIA_ERROR_TEXT[error.code] ?? `MEDIA_ERR_${error.code}`;
  return error.message ? `${code}: ${error.message}` : code;
}

export function Hero() {
  const { hero, contact } = site;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // Read the visitor's motion preference before the first video request. With reduced motion the
  // hero stays a calm poster; otherwise the film autoplays, muted and inline, with no click needed.
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [source, setSource] = useState<string | null>(null);
  // "live" means real video frames are on screen. Until then, film stills keep the hero moving.
  const [live, setLive] = useState(false);
  // "blocked" means the browser refused autoplay. The first tap, click or key press retries.
  const [blocked, setBlocked] = useState(false);
  const [phase, setPhase] = useState<PlaybackState>('idle');
  const [failure, setFailure] = useState<PlayFailure | null>(null);
  const [still, setStill] = useState({ current: 0, previous: -1 });
  const retryTimer = useRef<number | null>(null);
  const retryPlayTimer = useRef<number | null>(null);
  const pendingPlay = useRef<Promise<void> | null>(null);
  const reloads = useRef(0);
  const inViewRef = useRef(true);
  const blockedRef = useRef(false);
  const sourceRef = useRef<string | null>(null);
  const reducedMotionRef = useRef(reducedMotion);

  // Keep the motion preference in sync if the visitor changes it while the page is open.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      reducedMotionRef.current = query.matches;
      setReducedMotion(query.matches);
    };
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  // Pick the file for this device. With reduced motion, no video and no animated stills load:
  // the poster stays as a single still image.
  useEffect(() => {
    if (reducedMotion) {
      setSource(null);
      return;
    }
    const small = window.matchMedia('(max-width: 1024px)').matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    setSource(small || saveData ? hero.videoMobile : hero.videoDesktop);
  }, [hero.videoDesktop, hero.videoMobile, reducedMotion]);

  useEffect(() => {
    sourceRef.current = source;
  }, [source]);

  // A new source always starts from the poster/stills again.
  useEffect(() => {
    pendingPlay.current = null;
    setLive(false);
    setBlocked(false);
    blockedRef.current = false;
    setFailure(null);
    setPhase(source ? 'loading' : 'idle');
  }, [source]);

  const clearPlayRetry = useCallback(() => {
    if (retryPlayTimer.current) {
      window.clearTimeout(retryPlayTimer.current);
      retryPlayTimer.current = null;
    }
  }, []);

  // Remember the exact reason when playback cannot start, and make it visible for debugging
  // (hero data attributes + one console warning). The stills fallback stays on screen.
  const recordFailure = useCallback((trigger: string, error: unknown, kind: 'blocked' | 'error') => {
    const video = videoRef.current;
    const detail = error as { name?: string; message?: string } | null;
    const name = detail?.name || (kind === 'blocked' ? 'NotAllowedError' : 'PlayError');
    const message = detail?.message || '';
    const info: PlayFailure = {
      trigger,
      name,
      message,
      readyState: video?.readyState ?? 0,
      networkState: video?.networkState ?? 0,
    };
    setFailure(info);
    setLive(false);
    setPhase(kind === 'blocked' ? 'blocked' : 'error');
    if (video) video.dataset.playFailure = `${name}${message ? `: ${message}` : ''}`;
    console.warn(
      `[Hero video] playback did not start (${trigger}): ${name}${message ? ` - ${message}` : ''}. ` +
        (kind === 'blocked'
          ? 'The browser requires a user gesture; the film starts on the first tap, click or key press.'
          : 'The poster and stills remain visible.'),
    );
    return info;
  }, []);

  // Native muted inline autoplay must be initialized before any play() call. Calling play() returns
  // a Promise; its rejection reason decides what happens next.
  const attemptPlay = useCallback(
    (trigger: string) => {
      const video = videoRef.current;
      if (!video || !sourceRef.current || reducedMotionRef.current) return;
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      if (document.hidden || !inViewRef.current) return;
      if (!video.paused && !video.ended) return;
      // After a policy block, only a real user gesture may retry.
      if (blockedRef.current && !trigger.startsWith('user-gesture')) return;
      if (pendingPlay.current) return;

      let promise: Promise<void> | undefined;
      try {
        promise = video.play();
      } catch (error) {
        // Very old browsers throw synchronously instead of returning a rejected Promise.
        const name = (error as { name?: string })?.name;
        if (name === 'NotAllowedError') {
          blockedRef.current = true;
          setBlocked(true);
          recordFailure(trigger, error, 'blocked');
        } else {
          recordFailure(trigger, error, 'error');
        }
        return;
      }
      if (!promise || typeof promise.then !== 'function') return;

      pendingPlay.current = promise;
      promise.then(
        () => {
          pendingPlay.current = null;
          // The playing/timeupdate handlers mark the film live once frames actually advance.
        },
        (error: DOMException) => {
          pendingPlay.current = null;
          const name = error?.name || 'Error';
          if (name === 'NotAllowedError') {
            blockedRef.current = true;
            setBlocked(true);
            recordFailure(trigger, error, 'blocked');
            return;
          }
          if (name === 'AbortError') {
            // play() was interrupted by a pause, load or source change (for example the tab went
            // hidden or the hero scrolled away). Not a policy block: retry once when visible.
            setFailure({
              trigger,
              name,
              message: error?.message || '',
              readyState: video.readyState,
              networkState: video.networkState,
            });
            clearPlayRetry();
            retryPlayTimer.current = window.setTimeout(() => {
              if (!blockedRef.current && !document.hidden && inViewRef.current) attemptPlay('retry-after-abort');
            }, 350);
            return;
          }
          recordFailure(trigger, error, 'error');
        },
      );
    },
    [clearPlayRetry, recordFailure],
  );

  // Called by React when the <video> node is attached: set the native autoplay flags before the
  // browser starts loading or playing.
  const setVideoNode = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (!node) return;
    node.defaultMuted = true;
    node.muted = true;
    node.playsInline = true;
    node.setAttribute('muted', '');
    node.setAttribute('playsinline', '');
    node.setAttribute('webkit-playsinline', '');
  }, []);

  // The video fades in only when frames are really moving (the "playing" event or advancing frames).
  const handlePlaying = useCallback(() => {
    pendingPlay.current = null;
    setLive(true);
    setBlocked(false);
    blockedRef.current = false;
    setPhase('playing');
    setFailure(null);
    reloads.current = 0;
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.paused || video.currentTime <= 0.02) return;
    if (blockedRef.current || !video.className.includes('is-playing')) {
      setLive(true);
      setBlocked(false);
      blockedRef.current = false;
      setPhase('playing');
      setFailure(null);
      reloads.current = 0;
    }
  }, []);

  // A pause while the hero is visible and the tab is active is never treated as "playing":
  // hide the live flag and try again, so the visitor never watches a frozen frame.
  const handlePause = useCallback(() => {
    const video = videoRef.current;
    if (!video || !sourceRef.current) return;
    if (document.hidden || !inViewRef.current) return;
    setLive(false);
    setPhase('loading');
    clearPlayRetry();
    retryPlayTimer.current = window.setTimeout(() => {
      if (!blockedRef.current && !document.hidden && inViewRef.current) attemptPlay('resume-after-pause');
    }, 300);
  }, [attemptPlay, clearPlayRetry]);

  // A media error is not final: record its exact code, reload the source a few times (for example
  // after a short network drop) while the animated stills keep the hero alive.
  const handleError = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const reason = describeMediaError(video);
    setLive(false);
    setPhase('error');
    setFailure({
      trigger: 'media-error',
      name: 'MediaError',
      message: reason,
      readyState: video.readyState,
      networkState: video.networkState,
    });
    console.warn(`[Hero video] media error: ${reason} (networkState ${video.networkState}). Reloading the source.`);
    if (reloads.current >= MAX_RELOAD_ATTEMPTS) return;
    reloads.current += 1;
    const delay = 1200 * reloads.current;
    if (retryTimer.current) window.clearTimeout(retryTimer.current);
    retryTimer.current = window.setTimeout(() => {
      const node = videoRef.current;
      if (!node) return;
      try {
        node.load();
      } catch {
        // Keep the stills if the browser refuses to reload.
      }
    }, delay);
  }, []);

  useEffect(
    () => () => {
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
      if (retryPlayTimer.current) window.clearTimeout(retryPlayTimer.current);
    },
    [],
  );

  // Start playback as soon as the source and the <video> element exist.
  useEffect(() => {
    if (!source) return;
    attemptPlay('mount');
  }, [source, attemptPlay]);

  // Watchdog: if the browser misses the "playing" event, fade the film in as soon as frames
  // advance. If the film is paused while visible, retry; if it is live but paused, stop claiming
  // it is playing. Blocked autoplay waits for the first real user gesture.
  useEffect(() => {
    if (!source) return;
    const id = window.setInterval(() => {
      const video = videoRef.current;
      if (!video || reducedMotionRef.current) return;
      if (document.hidden || !inViewRef.current) return;
      if (!video.paused && video.currentTime > 0.02) {
        if (!video.className.includes('is-playing')) handlePlaying();
        return;
      }
      if (!video.paused) return;
      if (blockedRef.current) {
        if (video.className.includes('is-playing')) {
          setLive(false);
          setPhase('blocked');
        }
        return;
      }
      if (video.readyState >= 2) attemptPlay('watchdog');
    }, 1000);
    return () => window.clearInterval(id);
  }, [source, attemptPlay, handlePlaying]);

  // Pause when the hero leaves the screen; resume when it comes back or the tab is shown again.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;
    let inView = true;

    const sync = (trigger: string) => {
      if (!inView || document.hidden) {
        if (!video.paused) video.pause();
      } else if (video.paused && !video.ended) {
        attemptPlay(trigger);
      }
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[entries.length - 1]?.isIntersecting ?? true;
          inViewRef.current = inView;
          sync('visibility-observer');
        },
        { threshold: 0.12 },
      );
      observer.observe(video.closest('.hero') ?? video);
    }

    const onVisibility = () => sync('visibilitychange');
    const onPageShow = () => sync('pageshow');
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [source, attemptPlay]);

  // If autoplay does not start (blocked policy, tab restored, stalled start), the first real tap,
  // click or key press anywhere on the page starts the film. No button, no simulated clicks.
  useEffect(() => {
    if (!source || live || reducedMotion) return;
    const gestures: Array<keyof WindowEventMap> = ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'keydown'];
    const unlock = (event: Event) => attemptPlay(`user-gesture:${event.type}`);
    gestures.forEach((name) => window.addEventListener(name, unlock, { passive: true }));
    return () => gestures.forEach((name) => window.removeEventListener(name, unlock));
  }, [source, live, reducedMotion, attemptPlay]);

  // Slow crossfade between film stills while the video is loading or cannot autoplay.
  useEffect(() => {
    if (!source || live) return;
    const id = window.setInterval(() => {
      setStill((state) => ({ current: (state.current + 1) % hero.stills.length, previous: state.current }));
    }, STILL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [source, live, hero.stills.length]);

  const playbackState: PlaybackState = reducedMotion
    ? 'reduced-motion'
    : live
      ? 'playing'
      : blocked
        ? 'blocked'
        : phase;

  // Split the supporting line so the second sentence gets the blue accent.
  const supportParts = hero.supporting.split('. ');

  return (
    <section
      className="hero"
      id="top"
      aria-label="Top Tier Mobile Detailing — mobile car detailing in Temecula, California"
      data-video-state={playbackState}
      data-video-reason={failure ? `${failure.trigger}:${failure.name}` : undefined}
    >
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
            ref={setVideoNode}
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
            onLoadedMetadata={() => attemptPlay('loadedmetadata')}
            onLoadedData={() => attemptPlay('loadeddata')}
            onCanPlay={() => attemptPlay('canplay')}
            onPlaying={handlePlaying}
            onTimeUpdate={handleTimeUpdate}
            onPause={handlePause}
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

      <a className="hero__scroll hero-entrance" href="#intro" aria-label="Scroll to the next section" style={{ '--d': '1100ms' } as CSSProperties}>
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
      </a>
    </section>
  );
}
