"use client";

import { motion } from "framer-motion";
import { StatCountUp } from "@/components/shared/count-up";
import { useParallax } from "@/hooks/use-parallax";

const STATS = [
  { end: 25, suffix: "+", label: "Drinks on the menu", sub: "Coffee & beyond" },
  { end: 207, suffix: "", label: "Google reviews", sub: "and counting" },
  { end: 4.7, suffix: "", decimals: 1, label: "Average rating", sub: "out of 5" },
  { end: 5, suffix: "+", label: "Years brewing", sub: "Since 2020" },
] as const;

export function Experience() {
  const blobA = useParallax<HTMLDivElement>({ y: 40, x: -20 });
  const blobB = useParallax<HTMLDivElement>({ y: -50, x: 25 });

  return (
    <section className="relative py-16 sm:py-20">
      <div className="container-px">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-coffee-700 via-coffee-500 to-latte p-8 text-white shadow-warm sm:p-12">
          {/* decorative blobs (GSAP parallax) */}
          <div
            ref={blobA}
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cream/20 blur-3xl"
          />
          <div
            ref={blobB}
            className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                  <StatCountUp
                    end={s.end}
                    suffix={s.suffix}
                    decimals={"decimals" in s ? s.decimals : 0}
                  />
                </p>
                <p className="mt-2 text-sm font-medium text-cream">{s.label}</p>
                <p className="text-xs text-white/70">{s.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
