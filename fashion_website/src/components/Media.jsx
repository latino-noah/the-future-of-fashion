import { useState } from 'react';

/**
 * Editorial beeld met monochrome grading en nette fallback.
 * Vervangen? Pas alleen de `src` aan in src/data/content.js.
 */
export default function Media({ src, alt, className = '', eager = false, sizes, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`media-fallback ${className}`} role="img" aria-label={alt}>
        <span className="label">Image placeholder</span>
      </div>
    );
  }

  return (
    <img
      className={`media-grade ${className}`}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      draggable="false"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
