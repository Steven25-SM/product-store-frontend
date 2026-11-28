"use client";

import { useState } from 'react';

type ProductImageProps = {
  src: string;
  alt: string;
  className: string;
  loading?: 'eager' | 'lazy';
};

export default function ProductImage({ src, alt, className, loading = 'lazy' }: ProductImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (currentSrc !== '/images/product-fallback.svg') {
          setCurrentSrc('/images/product-fallback.svg');
        }
      }}
    />
  );
}
