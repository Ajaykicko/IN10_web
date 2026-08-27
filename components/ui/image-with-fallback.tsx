"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";
import { FALLBACK_IMAGE } from "@/data/images";

type ImageWithFallbackProps = ImageProps & {
  fallbackSrc?: string;
};

function ImageWithFallbackInner({
  src,
  alt,
  className,
  fallbackSrc = FALLBACK_IMAGE,
  onError,
  onLoad,
  ...props
}: ImageWithFallbackProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imageSrc = errored ? fallbackSrc : src || fallbackSrc;

  return (
    <Image
      {...props}
      src={imageSrc}
      alt={alt}
      className={cn(
        className,
        "transition-opacity duration-500",
        loaded ? "opacity-100" : "opacity-0"
      )}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (!errored) {
          setErrored(true);
          setLoaded(false);
        }
        onError?.(e);
      }}
    />
  );
}

export function ImageWithFallback(props: ImageWithFallbackProps) {
  return <ImageWithFallbackInner key={String(props.src)} {...props} />;
}
