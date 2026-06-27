"use client";

/**
 * Aurora Background
 * ---------------------------------------------------------------
 * Adapted from the shadcn/aceteernity "aurora-background" pattern,
 * retuned to Kopi Siku's warm coffee palette (cream, latte, brown)
 * instead of the default cool blues/purples.
 *
 * It renders a soft animated aurora glow behind its children and is
 * used as the hero backdrop. Requires the `aurora` keyframe + the
 * `.aurora-gradient-warm` utility defined in tailwind.config.ts /
 * globals.css.
 */
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type AuroraBackgroundProps = {
  children?: React.ReactNode;
  className?: string;
  /** how far the aurora sheet drifts in on enter */
  showRadialGradient?: boolean;
};

export function AuroraBackground({
  children,
  className,
  showRadialGradient = true,
}: AuroraBackgroundProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background text-foreground",
        className
      )}
    >
      {/* Animated aurora sheet */}
      <motion.div
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
        className="pointer-events-none absolute -inset-[10px] opacity-60 will-change-transform"
      >
        <div
          className={cn(
            "aurora-gradient-warm animate-aurora absolute -inset-[10px] blur-[40px] will-change-transform",
            showRadialGradient &&
              "[mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          )}
        />
      </motion.div>

      {/* Soft top + bottom vignette so content reads clearly */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="relative z-10 w-full">{children}</div>
    </motion.div>
  );
}
