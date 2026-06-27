"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Options = {
  /** distance (px) the element travels as it scrolls through viewport */
  y?: number;
  /** optional horizontal drift */
  x?: number;
  /** rotation in degrees across the scroll */
  rotate?: number;
  /** scale range e.g. 0.9 -> 1 */
  scale?: number;
};

/**
 * Subtle GSAP ScrollTrigger parallax. Attach the returned ref to any
 * element and it will drift gently as it scrolls into view. This is
 * the "GSAP for subtle animation" touch requested in the brief.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  opts: Options = {}
) {
  const ref = useRef<T | null>(null);
  const { y = -60, x = 0, rotate = 0, scale } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const from: gsap.TweenVars = {};
    const to: gsap.TweenVars = { y, x, rotate, ease: "none" };
    if (scale !== undefined) {
      from.scale = scale;
      to.scale = 1;
    }

    const tween = gsap.fromTo(el, { ...from, y: 0 }, {
      ...to,
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [y, x, rotate, scale]);

  return ref;
}
