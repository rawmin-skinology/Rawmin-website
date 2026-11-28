"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const ASPECT = 422 / 854; // logo.png height / width

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => document.body.classList.toggle("scrolled", scrollY > innerHeight * 0.5);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (reduce) return () => removeEventListener("scroll", onScroll); // CSS places the logo; no animation

    const logo = document.getElementById("logo");
    const startW = () => Math.min(448, Math.max(240, innerWidth * 0.42));
    const padX = () => Math.min(72, Math.max(20, innerWidth * 0.05));
    const bar = () => document.getElementById("bar")?.offsetHeight ?? 67;
    const END_W = 112;
    if (logo) { // logo travels from the exact centre of the screen to the header's left edge, scrubbed by scroll
      gsap.set(logo, { transform: "none" });
      gsap.fromTo(logo,
        { width: startW, left: () => (innerWidth - startW()) / 2, top: () => (innerHeight - startW() * ASPECT) / 2 },
        { width: END_W, left: padX, top: () => (bar() - END_W * ASPECT) / 2, ease: "none",
          scrollTrigger: { trigger: "#intro", start: "top top", end: () => "+=" + innerHeight * 0.6, scrub: true, invalidateOnRefresh: true } });
    }

    const lenis = new Lenis({ lerp: 0.1 }); // keeps native scrolling, so keyboard/touch/trackpad still work
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => { // pinned step-wise process: desktop only
      const track = document.getElementById("track"); if (!track) return;
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      gsap.to(track, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: "#process", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: (s) => { const p = document.getElementById("prog"); if (p) p.style.width = s.progress * 100 + "%"; } } });
    });
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
      gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
    gsap.utils.toArray<HTMLElement>("img[data-par]").forEach((img) =>
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentElement, scrub: true } }));

    return () => {
      removeEventListener("scroll", onScroll); mm.revert(); gsap.ticker.remove(tick); lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill()); if (logo) gsap.set(logo, { clearProps: "all" });
    };
  }, []);
  return null;
}
