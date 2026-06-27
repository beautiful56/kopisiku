"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/lib/data";
import { MENU_CATEGORIES } from "@/lib/data";
import { cn, formatIDR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function MenuCard({ item }: { item: MenuItem }) {
  const category = MENU_CATEGORIES.find((c) => c.id === item.category);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:shadow-warm"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />

        {item.bestseller && (
          <Badge
            variant="default"
            className="absolute left-3 top-3 bg-amber-500/90 text-white shadow"
          >
            ★ Best Seller
          </Badge>
        )}
        {category && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-coffee-700 backdrop-blur">
            {category.label}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold leading-snug">
          {item.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        {/* Variants / prices */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {item.variants.map((v) => (
              <span
                key={v.label}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium",
                  v.label === "Ice"
                    ? "border-sky-200 bg-sky-50 text-sky-700"
                    : "border-orange-200 bg-orange-50 text-orange-700"
                )}
              >
                {v.label} · {formatIDR(v.price)}
              </span>
            ))}
          </div>

          <button
            aria-label={`Order ${item.name}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-warm transition-all hover:scale-110 hover:bg-coffee-600 active:scale-95"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
