"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export default function StatCounter({
  end,
  prefix = "",
  suffix = "",
  duration = 1200,
}: StatCounterProps) {
  // Render the real end value during SSR and initial hydration so HTML never displays "0".
  const [count, setCount] = useState<number>(end);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(end);
      hasAnimatedRef.current = true;
      return;
    }

    const node = elementRef.current;
    if (!node || end <= 1) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();

          const startValue = Math.max(1, Math.floor(end * 0.5));
          let startTime: number | null = null;

          const step = (now: number) => {
            if (startTime === null) startTime = now;
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startValue + easeOut * (end - startValue));
            setCount(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [end, duration]);

  const formattedCount = prefix.trim() === "ISO" ? count.toString() : count.toLocaleString();

  return (
    <span ref={elementRef}>
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
}
