"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon } from "lucide-react";
import {
  MENU,
  MENU_CATEGORIES,
  type MenuCategoryId,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { MenuCard } from "@/components/cards/menu-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

type Filter = "all" | MenuCategoryId;

export function Menu() {
  const [filter, setFilter] = useState<Filter>("all");

  const items = useMemo(() => {
    if (filter === "all") return MENU;
    return MENU.filter((m) => m.category === filter);
  }, [filter]);

  return (
    <section id="menu" className="relative scroll-mt-20 bg-section py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Our Menu"
            title={
              <>
                Crafted with care,{" "}
                <span className="text-coffee-600">brewed to order</span>
              </>
            }
            description="From bold espresso classics to house signatures and refreshing non-coffee drinks — every cup is made fresh, just the way you like it."
          />
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <FilterButton
              active={filter === "all"}
              onClick={() => setFilter("all")}
            >
              <MenuIcon className="h-4 w-4" />
              All ({MENU.length})
            </FilterButton>
            {MENU_CATEGORIES.map((cat) => {
              const count = MENU.filter((m) => m.category === cat.id).length;
              const Icon = cat.icon;
              return (
                <FilterButton
                  key={cat.id}
                  active={filter === cat.id}
                  onClick={() => setFilter(cat.id)}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label} ({count})
                </FilterButton>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-muted-foreground">
              Prices are in Indonesian Rupiah. Hot &amp; iced variants shown where
              available.
            </p>
            <Button asChild size="lg" variant="cream">
              <a href={siteConfig.orderUrl}>Order on WhatsApp</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-warm"
          : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}
