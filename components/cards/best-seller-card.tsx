"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { MenuItem } from "@/lib/data";
import { MENU_CATEGORIES } from "@/lib/data";
import { formatIDR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/shared/star-rating";
import { siteConfig } from "@/lib/site";

export function BestSellerCard({ item }: { item: MenuItem }) {
  const category = MENU_CATEGORIES.find((c) => c.id === item.category);
  const price = item.variants[0]?.price ?? 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:shadow-warm sm:flex-row"
    >
      {/* Image */}
      <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-auto sm:w-2/5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, 40vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <Badge className="bg-amber-500/90 text-white shadow">
            ★ Best Seller
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {category && (
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee-500">
            {category.label}
          </span>
        )}
        <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
          {item.name}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <StarRating rating={5} size={14} />
          <span className="text-xs text-muted-foreground">
            Guest favourite
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <div className="flex items-baseline gap-1">
            <span className="font-heading text-2xl font-semibold text-coffee-700">
              {formatIDR(price)}
            </span>
            {item.variants.length > 1 && (
              <span className="text-xs text-muted-foreground">+</span>
            )}
          </div>
          <Button asChild size="sm" className="group/btn">
            <a href={siteConfig.orderUrl}>
              Order Now
              <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
