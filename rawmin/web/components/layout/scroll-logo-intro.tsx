"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useIntroScroll } from "@/hooks/use-intro-scroll";
import { SITE } from "@/lib/constants";

export default function ScrollLogoIntro() {
  const pathname = usePathname();
  const { isHomePage, progress } = useIntroScroll();
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [anchors, setAnchors] = useState<{
    heroCenterX: number;
    heroCenterY: number;
    heroW: number;
    heroH: number;
    navCenterX: number;
    navCenterY: number;
    navW: number;
    navH: number;
  } | null>(null);

  const measure = useCallback(() => {
    if (typeof window === "undefined" || pathname !== "/") return;

    const heroEl = document.getElementById("hero-logo-anchor");
    const navEl = document.getElementById("navbar-logo-anchor");

    if (heroEl && navEl) {
      const heroRect = heroEl.getBoundingClientRect();
      const navRect = navEl.getBoundingClientRect();

      if (heroRect.width > 0 && navRect.width > 0) {
        // Calculate true resting position at scrollY = 0
        const currentScrollY = window.scrollY || 0;
        const currentScrollX = window.scrollX || 0;

        const restingHeroCenterX = heroRect.left + currentScrollX + heroRect.width / 2;
        const restingHeroCenterY = heroRect.top + currentScrollY + heroRect.height / 2;

        // Navbar is fixed/sticky at the top of the viewport
        const navCenterX = navRect.left + navRect.width / 2;
        const navCenterY = navRect.top + navRect.height / 2;

        setAnchors({
          heroCenterX: restingHeroCenterX,
          heroCenterY: restingHeroCenterY,
          heroW: heroRect.width,
          heroH: heroRect.height,
          navCenterX: navCenterX,
          navCenterY: navCenterY,
          navW: navRect.width,
          navH: navRect.height,
        });

        document.body.classList.add("scroll-logo-active");
      }
    }
  }, [pathname]);

  // Initial client mount and motion preference
  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Route-change and resize handler: always re-measure whenever route becomes "/"
  useEffect(() => {
    if (pathname !== "/") {
      document.body.classList.remove("scroll-logo-active");
      setAnchors(null);
      return;
    }

    // When arriving at home page, cleanly reset scroll position first
    if (typeof window !== "undefined" && window.scrollY > 0) {
      window.scrollTo(0, 0);
    }

    // On home page: re-measure across layout stabilization ticks
    measure();
    const raf1 = requestAnimationFrame(measure);
    const t1 = setTimeout(measure, 50);
    const t2 = setTimeout(measure, 150);
    const t3 = setTimeout(measure, 350);
    const t4 = setTimeout(measure, 600);

    const onResize = () => measure();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      document.body.classList.remove("scroll-logo-active");
    };
  }, [pathname, measure]);

  // If not on the homepage or not mounted yet, render nothing
  if (!isHomePage || !mounted || pathname !== "/") {
    return null;
  }

  // If anchors have not been measured from the real DOM yet, do not render floating clone
  if (!anchors) {
    return null;
  }

  // Once safely docked at the top-left in the sticky navbar, unmount floating copy
  if (progress >= 0.98) {
    return null;
  }

  const { heroW, heroH, heroCenterX, heroCenterY, navW, navCenterX, navCenterY } = anchors;

  // Apple HIG cubic ease-out curve for natural deceleration
  const eased = prefersReducedMotion
    ? (progress > 0.05 ? 1 : 0)
    : 1 - Math.pow(1 - progress, 3);

  // Smoothly glide from screen center (first page) to top-left (docked navbar)
  const currentCenterX = heroCenterX + (navCenterX - heroCenterX) * eased;
  const currentCenterY = heroCenterY + (navCenterY - heroCenterY) * eased;

  // Scale down from hero scale (1.0) to navbar target scale
  const targetScale = navW / heroW;
  const currentScale = 1 + (targetScale - 1) * eased;

  const currentX = currentCenterX - heroW / 2;
  const currentY = currentCenterY - heroH / 2;

  return (
    <div
      className="fixed z-[60] pointer-events-none select-none"
      style={{
        left: 0,
        top: 0,
        width: Math.round(heroW),
        height: Math.round(heroH),
        transform: `translate3d(${Math.round(currentX)}px, ${Math.round(currentY)}px, 0) scale(${currentScale.toFixed(4)})`,
        transformOrigin: "center center",
        willChange: "transform, opacity",
        opacity: progress >= 0.98 ? 0 : 1,
        transition: prefersReducedMotion ? "opacity 0.2s ease" : "opacity 0.15s ease",
      }}
    >
      <Link
        href="/"
        className="block w-full h-full relative pointer-events-auto focus:outline-none focus:ring-2 focus:ring-[#2CB6C4] rounded-lg"
        aria-label="RAWMIN Skinology Home"
        onClick={(e) => {
          if (typeof window !== "undefined" && window.scrollY > 0) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={SITE.logoSrc}
            alt={SITE.logoAlt}
            width={755}
            height={320}
            priority
            className="w-full h-full object-contain object-center"
          />
        </div>
      </Link>
    </div>
  );
}

