"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Decorative floating coffee beans scattered around a section.
 * Purely ornamental; pointer-events disabled and hidden on small
 * screens to avoid clutter.
 */
const BEANS = [
  { top: "12%", left: "6%", size: 26, delay: 0, dur: 7, rotate: -18 },
  { top: "26%", left: "88%", size: 20, delay: 1.2, dur: 9, rotate: 22 },
  { top: "68%", left: "10%", size: 22, delay: 0.6, dur: 8, rotate: 12 },
  { top: "78%", left: "82%", size: 28, delay: 1.8, dur: 10, rotate: -8 },
  { top: "44%", left: "94%", size: 16, delay: 0.9, dur: 7.5, rotate: 30 },
] as const;

export function FloatingBeans({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 hidden overflow-hidden md:block",
        className
      )}
    >
      {BEANS.map((b, i) => (
        <motion.span
          key={i}
          className="absolute text-coffee-300/50"
          style={{ top: b.top, left: b.left }}
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: 1,
            y: [0, -16, 0],
            rotate: [b.rotate, b.rotate + 10, b.rotate],
          }}
          transition={{
            opacity: { duration: 0.6, delay: b.delay },
            y: { duration: b.dur, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: b.dur, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <CoffeeBeanShape width={b.size} height={b.size} />
        </motion.span>
      ))}
    </div>
  );
}

function CoffeeBeanShape({ width, height }: { width: number; height: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="6.5"
        ry="9.5"
        transform="rotate(35 12 12)"
        fill="currentColor"
      />
      <path
        d="M12 4c2.5 3 2.5 13 0 16"
        stroke="#FFFDF9"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform="rotate(35 12 12)"
        opacity="0.85"
      />
    </svg>
  );
}
