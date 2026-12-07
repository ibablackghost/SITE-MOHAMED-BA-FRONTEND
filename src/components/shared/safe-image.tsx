"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const FALLBACK =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80";

type Props = Omit<ImageProps, "src" | "onError"> & {
  src?: string | null;
  fallbackSrc?: string;
};

export function SafeImage({
  src,
  fallbackSrc = FALLBACK,
  alt,
  ...props
}: Props) {
  const [current, setCurrent] = useState(src || fallbackSrc);

  return (
    <Image
      {...props}
      alt={alt}
      src={current || fallbackSrc}
      onError={() => {
        if (current !== fallbackSrc) setCurrent(fallbackSrc);
      }}
    />
  );
}

type ImgProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

export function SafeImg({
  src,
  fallbackSrc = FALLBACK,
  alt = "",
  ...props
}: ImgProps) {
  const [current, setCurrent] = useState(src || fallbackSrc);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={alt}
      src={current || fallbackSrc}
      onError={() => {
        if (current !== fallbackSrc) setCurrent(fallbackSrc);
      }}
    />
  );
}
