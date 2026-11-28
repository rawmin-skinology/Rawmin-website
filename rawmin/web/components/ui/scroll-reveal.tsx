"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxItemProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // negative moves opposite, positive moves with scroll
  direction?: "up" | "down";
}

/**
 * ParallaxItem: Translates directly tied to scroll progress.
 * If user stops scrolling, the animation stops at the current scroll position.
 */
export function ParallaxItem({
  children,
  className,
  speed = 40,
  direction = "up",
}: ParallaxItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "up" ? [speed, -speed] : [-speed, speed]
  );

  const smoothY = useSpring(rawY, { stiffness: 120, damping: 30, mass: 0.2 });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={cn("will-change-transform", className)}>
      {children}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * ScrollReveal: Elegant section entrance with smooth rise and subtle opacity fade.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 24,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
