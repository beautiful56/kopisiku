"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-7 shadow-card transition-shadow hover:shadow-warm"
    >
      <span className="absolute right-5 top-5 text-6xl font-heading font-bold text-section opacity-100 transition-colors group-hover:text-cream/60">
        {String(Math.round(delay * 10) + 1).padStart(2, "0")}
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-coffee-500 to-coffee-400 text-cream shadow-warm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <Icon className="h-7 w-7" />
      </span>
      <div className="relative">
        <h3 className="font-heading text-xl font-semibold tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
