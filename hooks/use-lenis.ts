"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Initialise Lenis smooth scrolling for the whole page and wire it
 * into the GSAP ticker so any ScrollTrigger-based animation stays
 * perfectly in sync with the smoothed scroll position.
 */
export function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      touchMultiplier: 1.6,
    });

    // Drive Lenis from the GSAP ticker (single rAF source of truth).
    const tickerCb = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger in lock-step with Lenis.
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    // In-page anchor smoothing.
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -84 });
    }
    document.addEventListener("click", handleClick);

    // Refresh once everything is laid out.
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(refresh);
      gsap.ticker.remove(tickerCb);
      lenis.off("scroll", onScroll);
      document.removeEventListener("click", handleClick);
      lenis.destroy();
    };
  }, []);
}
