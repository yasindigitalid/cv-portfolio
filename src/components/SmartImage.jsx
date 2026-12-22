import { useState } from 'react';
import publicUrl from '../utils/publicUrl.js';

// Menampilkan inisial jika file gambar belum ada atau salah path.
export default function SmartImage({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const initials = alt
      .split(' ')
      .slice(0, 2)
      .map((word) => word[0])
      .join('');
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid place-items-center bg-line font-heading text-4xl text-muted ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={publicUrl(src)}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
