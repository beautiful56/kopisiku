"use client";

/**
 * Call To Action
 * ---------------------------------------------------------------
 * Reusable, self-contained CTA section with a warm coffee gradient
 * panel, eyebrow, headline, supporting copy and primary/secondary
 * actions. Colour-variants are exposed so the same component can be
 * reused across the page (the prompt asks to reuse it with the
 * coffee palette and a different headline in the CTA section).
 */
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type CTAProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
  tone?: "coffee" | "cream";
};

export function CallToAction({
  eyebrow = "Kopi Siku",
  title,
  description,
  primaryLabel = "Order Now",
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className,
  tone = "coffee",
}: CTAProps) {
  const isCoffee = tone === "coffee";

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-warm sm:px-12 md:py-20",
        isCoffee
          ? "bg-gradient-to-br from-coffee-700 via-coffee-500 to-latte text-white"
          : "bg-gradient-to-br from-cream via-section to-cream/70 text-coffee-800",
        className
      )}
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-cream/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl">
        {eyebrow && (
          <span
            className={cn(
              "mb-4 inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]",
              isCoffee ? "bg-white/15 text-cream" : "bg-coffee-500/15 text-coffee-700"
            )}
          >
            {eyebrow}
          </span>
        )}

        <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>

        {description && (
          <p
            className={cn(
              "mx-auto mt-5 max-w-xl text-base leading-relaxed text-balance sm:text-lg",
              isCoffee ? "text-white/85" : "text-coffee-700/80"
            )}
          >
            {description}
          </p>
        )}

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {primaryLabel && (
            <Button
              asChild
              size="lg"
              variant={isCoffee ? "cream" : "default"}
              className="group w-full sm:w-auto"
            >
              <a href={primaryHref}>
                {primaryLabel}
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          )}
          {secondaryLabel && (
            <Button
              asChild
              size="lg"
              variant={isCoffee ? "outline" : "outline"}
              className={cn(
                "w-full border-current/40 sm:w-auto",
                isCoffee && "border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              )}
            >
              <a href={secondaryHref}>{secondaryLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </motion.section>
  );
}
