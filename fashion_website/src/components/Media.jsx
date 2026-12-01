import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion.js';

/**
 * Editorial beeld of video met dezelfde grading en een nette fallback.
 * Vervangen? Pas alleen `src` / `video` / `poster` aan in src/data/content.js.
 *
 * Video's spelen alleen af zolang ze in beeld zijn (scheelt batterij en data)
 * en starten niet vanzelf bij `prefers-reduced-motion`: dan blijft de poster staan.
 */
export default function Media({ src, video, poster, alt, className = '', eager = false, sizes, ...rest }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  if (video && !videoFailed) {
    return <Video src={video} poster={poster ?? src} alt={alt} className={className} onError={() => setVideoFailed(true)} />;
  }

  // Video kapot? Dan de poster als gewone afbeelding tonen
  const still = src ?? poster;
  if (!still || imgFailed) return <Fallback className={className} alt={alt} />;

  return (
    <img
      className={`media-grade ${className}`}
      src={still}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      draggable="false"
      onError={() => setImgFailed(true)}
      {...rest}
    />
  );
}

function Video({ src, poster, alt, className, onError }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (reducedMotion()) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (el.preload === 'none') el.preload = 'auto';
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`media-grade ${className}`}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      role={alt ? 'img' : undefined}
      aria-hidden={alt ? undefined : true}
      onError={onError}
    >
      <source src={src} type="video/mp4" onError={onError} />
    </video>
  );
}

function Fallback({ className, alt }) {
  return (
    <div className={`media-fallback ${className}`} role="img" aria-label={alt}>
      <span className="label">Image placeholder</span>
    </div>
  );
}
