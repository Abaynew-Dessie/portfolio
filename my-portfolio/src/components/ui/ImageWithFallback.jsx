import { useState } from 'react';

export default function ImageWithFallback({ src, alt, className, fallback, ...imgProps }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback ?? null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...imgProps}
    />
  );
}
