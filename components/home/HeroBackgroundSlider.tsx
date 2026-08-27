"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { HeroSlide } from "@/data/images";
import { FALLBACK_IMAGE } from "@/data/images";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { cn } from "@/lib/utils";

const SLIDE_DURATION = 3000;
const TRANSITION_DURATION = 1;

type HeroBackgroundSliderProps = {
  slides: HeroSlide[];
  contained?: boolean;
  overlay?: "dark" | "light" | "rich" | "none";
  className?: string;
  onSlideChange?: (index: number) => void;
};

export function HeroBackgroundSlider({
  slides,
  contained = false,
  overlay = "dark",
  className,
  onSlideChange,
}: HeroBackgroundSliderProps) {
  const [current, setCurrent] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Set<string>>(new Set());
  const prefersReducedMotion = useReducedMotion();

  const goTo = useCallback(
    (index: number) => {
      setCurrent(index);
      onSlideChange?.(index);
    },
    [onSlideChange]
  );

  useEffect(() => {
    slides.forEach((s) => {
      const img = new window.Image();
      img.src = s.src;
      img.onerror = () => {
        setFailedSrcs((prev) => new Set(prev).add(s.src));
      };
    });
  }, [slides]);

  useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) return;

    let timer: ReturnType<typeof setInterval>;

    const startTimer = () => {
      timer = setInterval(() => {
        setCurrent((prev) => {
          const next = (prev + 1) % slides.length;
          onSlideChange?.(next);
          return next;
        });
      }, SLIDE_DURATION);
    };

    const handleVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) startTimer();
    };

    startTimer();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [slides.length, prefersReducedMotion, onSlideChange]);

  const slide = slides[current];
  const slideSrc = failedSrcs.has(slide.src) ? FALLBACK_IMAGE : slide.src;

  return (
    <div
      className={cn(
        contained
          ? "relative mx-auto aspect-[4/5] w-full max-w-[700px] overflow-hidden rounded-2xl bg-surface-alt shadow-soft"
          : "absolute inset-0 z-0 overflow-hidden",
        className
      )}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1 }}
          animate={{
            opacity: 1,
            scale: prefersReducedMotion ? 1 : 1.04,
          }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
          transition={{
            opacity: {
              duration: prefersReducedMotion ? 0 : TRANSITION_DURATION,
              ease: "easeInOut",
            },
            scale: {
              duration: SLIDE_DURATION / 1000 + TRANSITION_DURATION,
              ease: "linear",
            },
          }}
          style={
            contained
              ? undefined
              : {
                  backgroundImage: `url("${slideSrc}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }
          }
        >
          {contained && (
            <ImageWithFallback
              src={slideSrc}
              alt={slide.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 700px"
              priority={current === 0}
              quality={85}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {!contained && overlay === "dark" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/20 md:from-black/55 md:via-black/30 md:to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 md:hidden" />
        </>
      )}

      {!contained && overlay === "light" && (
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#fafaff]/92 via-[#fafaff]/78 to-[#fafaff]/25 md:from-[#fafaff]/88 md:via-[#fafaff]/65 md:to-transparent" />
      )}

      {!contained && overlay === "rich" && (
        <>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/50 to-black/28" />
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/55 via-black/40 to-black/15" />
        </>
      )}

      {contained && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      )}

      <div
        className={cn(
          "absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2",
          !contained && "md:bottom-8"
        )}
      >
        {slides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => goTo(i)}
            className="group flex items-center gap-1.5"
            aria-label={`Go to slide ${i + 1}: ${s.label}`}
          >
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                overlay === "light"
                  ? i === current
                    ? "size-2 bg-primary"
                    : "size-1.5 bg-primary/40 group-hover:bg-primary/70"
                  : i === current
                    ? "size-2 bg-white"
                    : "size-1.5 bg-white/50 group-hover:bg-white/80"
              )}
            />
          </button>
        ))}
        <span
          className={cn(
            "ml-1 text-[11px] font-medium",
            overlay === "light" ? "text-muted" : "text-white/80"
          )}
        >
          {current + 1} / {slides.length}
        </span>
      </div>
    </div>
  );
}
