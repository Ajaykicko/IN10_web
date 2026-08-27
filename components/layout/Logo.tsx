"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

function LogoWordmark() {
  return (
    <span className="logo-wordmark-gradient text-xl font-extrabold tracking-tight md:text-2xl">
      IN10
    </span>
  );
}

export function Logo({ className, onClick }: LogoProps) {
  const [imageError, setImageError] = useState(false);
  const { src, alt, width, height } = siteConfig.logo;

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("relative inline-flex shrink-0 items-center", className)}
      aria-label={alt}
    >
      {!imageError ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-8 w-auto max-w-[140px] object-contain object-left md:h-9 md:max-w-[160px]"
          priority
          onError={() => setImageError(true)}
        />
      ) : (
        <LogoWordmark />
      )}
    </Link>
  );
}
