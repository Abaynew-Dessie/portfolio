import { useState } from 'react';

export default function ImageWithFallback({ src, alt, className, fallback, ...imgProps }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) return fallback ?? null;

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-surface-2 via-surface to-bg-deep"
        />
      )}

      <img
        src={src}
        alt={alt}
        className={`${className ?? ''} transition-[opacity,filter] duration-700 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
        }`}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        {...imgProps}
      />
    </div>
  );
}
