"use client";

import { motion } from "framer-motion";

export function ScrollIndicator({ target = "#about" }: { target?: string }) {
  return (
    <motion.a
      href={target}
      aria-label="Scroll to content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-coffee-600 md:flex"
    >
      <span className="text-[11px] font-medium uppercase tracking-[0.3em]">
        Scroll
      </span>
      <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-coffee-400/60 p-1">
        <motion.span
          animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-1.5 w-1.5 rounded-full bg-coffee-500"
        />
      </span>
    </motion.a>
  );
}
