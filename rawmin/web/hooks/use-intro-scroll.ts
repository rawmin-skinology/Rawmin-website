"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export const DEFAULT_INTRO_SCROLL_DISTANCE = 320;

export function useIntroScroll() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // When returning to home page, cleanly reset scroll and intro progress
  useEffect(() => {
    if (isHomePage && typeof window !== "undefined") {
      if (window.scrollY > 0) {
        window.scrollTo(0, 0);
      }
      setProgress(0);
      setScrollY(0);
    }
  }, [pathname, isHomePage]);

  useEffect(() => {
    if (!isHomePage) {
      setProgress(1);
      return;
    }

    let ticking = false;

    const getScrollDistance = () => {
      if (typeof window === "undefined") return DEFAULT_INTRO_SCROLL_DISTANCE;
      const vh = window.innerHeight;
      // Responsive bounded distance: ~220px on mobile, ~340px on desktop
      return Math.round(Math.min(360, Math.max(220, vh * 0.38)));
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const distance = getScrollDistance();
          const p = Math.min(1, Math.max(0, currentY / distance));
          setProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Run on initial mount
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomePage]);

  return {
    isHomePage,
    progress: isHomePage ? progress : 1,
    scrollY,
    isDocked: !isHomePage || progress >= 0.98,
    isIntroVisible: isHomePage && progress < 1,
  };
}

