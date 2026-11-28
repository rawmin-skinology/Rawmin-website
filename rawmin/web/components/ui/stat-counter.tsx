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
  duration = 1800,
}: StatCounterProps) {
  const [count, setCount] = useState<number>(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    // If reduced motion is requested, immediately jump to final value
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(end);
      hasAnimatedRef.current = true;
      return;
    }

    const node = elementRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();

          let startTime: number | null = null;
          let animationFrameId: number;

          const step = (now: number) => {
            if (startTime === null) startTime = now;
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Apple-standard cubic ease-out for natural, smooth deceleration
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(easeOut * end);
            setCount(current);

            if (progress < 1) {
              animationFrameId = requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };

          animationFrameId = requestAnimationFrame(step);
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

