"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

/**
 * react-countup wrapper that only starts counting once the element
 * scrolls into view. Keeps the page light (no needless re-runs).
 */
export function StatCountUp({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 2,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <span ref={ref}>
      {inView ? (
        <CountUp
          end={end}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          duration={duration}
          separator="."
        />
      ) : (
        <>{prefix}0{suffix}</>
      )}
    </span>
  );
}
