"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type StatsCounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

function Counter({ value, suffix = "", label }: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    let start = 0;
    const duration = 1500;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value, prefersReducedMotion]);

  const activeCount = prefersReducedMotion && isInView ? value : count;
  const display =
    value >= 1000
      ? `${(activeCount / 1000).toFixed(0)}K`
      : activeCount.toString();

  return (
    <div ref={ref} className="text-center">
      <p className="text-2xl font-bold text-primary md:text-3xl">
        {isInView ? display : "0"}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

export function StatsCounter({
  stats,
}: {
  stats: readonly { label: string; value: number; suffix: string }[];
}) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-6 shadow-soft md:grid-cols-4">
      {stats.map((stat) => (
        <Counter
          key={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
        />
      ))}
    </div>
  );
}
