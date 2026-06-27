"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Star, Coffee } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { FloatingBeans } from "@/components/shared/floating-beans";
import { ScrollIndicator } from "@/components/shared/scroll-indicator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCountUp } from "@/components/shared/count-up";
import { StarRating } from "@/components/shared/star-rating";
import { siteConfig } from "@/lib/site";
import { STARTING_PRICE } from "@/lib/data";
import { formatIDR } from "@/lib/utils";

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <AuroraBackground>
      <FloatingBeans />

      <section
        id="home"
        ref={ref}
        className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:px-10"
      >
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          {/* ---- Copy column ---- */}
          <div className="relative z-10 text-center lg:text-left">
            {/* Badge cluster */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <Badge variant="glass" className="gap-1.5">
                <StarRating rating={siteConfig.rating} size={12} />
                <span className="font-semibold">{siteConfig.rating}</span>
                <span className="text-muted-foreground">
                  ({siteConfig.reviewCount})
                </span>
              </Badge>
              <Badge variant="glass" className="gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-coffee-600" />
                Bekasi Selatan
              </Badge>
              <Badge variant="glass" className="gap-1.5">
                <Coffee className="h-3.5 w-3.5 text-coffee-600" />
                Menu from {formatIDR(STARTING_PRICE)}
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              Every Cup Has{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-coffee-700 via-coffee-500 to-latte bg-clip-text text-transparent">
                  A Story.
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.9 }}
                  className="absolute -bottom-1 left-0 h-1.5 w-full origin-left rounded-full bg-cream"
                />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-balance sm:text-lg lg:mx-0"
            >
              Freshly brewed specialty coffee made with passion, served with
              warmth. A cozy corner in Bekasi for great coffee and good company.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <a href="#menu">
                  View Menu
                  <Coffee className="transition-transform group-hover:rotate-12" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="cream"
                className="w-full sm:w-auto"
              >
                <a href="#location">Visit Cafe</a>
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-10 flex items-center justify-center gap-8 lg:justify-start"
            >
              <Stat label="Rating" value={<StatCountUp end={4.7} decimals={1} />} sub={`${siteConfig.reviewCount} reviews`} />
              <span className="h-10 w-px bg-border" />
              <Stat label="Drinks" value={<StatCountUp end={25} suffix="+" />} sub="on the menu" />
              <span className="h-10 w-px bg-border" />
              <Stat label="Since" value={siteConfig.established} sub="brewing" />
            </motion.div>
          </div>

          {/* ---- Visual column ---- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cream/60 to-transparent blur-2xl" />

              {/* Main image */}
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/60 shadow-warm"
              >
                <Image
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80"
                  alt="A barista crafting a cup of coffee at Kopi Siku"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </motion.div>

              {/* Floating rating card */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="absolute -left-3 top-10 flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 pr-4 shadow-card backdrop-blur sm:-left-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-500">
                  <Star className="h-5 w-5 fill-current" />
                </span>
                <div className="leading-tight">
                  <p className="font-heading text-lg font-semibold">
                    {siteConfig.rating}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Google Rating
                  </p>
                </div>
              </motion.div>

              {/* Floating menu preview cards */}
              <FloatingMenuCard
                className="absolute -right-2 top-1/3 sm:-right-6"
                delay={1.05}
                emoji="☕"
                title="Kopi Susu Siku"
                meta="Best Seller"
                price="Rp18.000"
                stars={5}
              />
              <FloatingMenuCard
                className="absolute -bottom-4 left-6 sm:left-2"
                delay={1.2}
                emoji="🍓"
                title="Red Velvet Latte"
                meta="Hot · Rp25.000"
                price="Ice · Rp28.000"
                stars={5}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      <ScrollIndicator target="#about" />
    </AuroraBackground>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="flex flex-col">
      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="font-heading text-2xl font-semibold text-coffee-700">
        {value}
      </span>
      <span className="text-[11px] text-muted-foreground">{sub}</span>
    </div>
  );
}

function FloatingMenuCard({
  className,
  emoji,
  title,
  meta,
  price,
  stars,
  delay,
}: {
  className?: string;
  emoji: string;
  title: string;
  meta: string;
  price: string;
  stars: number;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay }}
      className={`${className} w-44 rounded-2xl border border-border bg-card/95 p-3 shadow-card backdrop-blur`}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-section text-lg">
          {emoji}
        </span>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold">{title}</p>
          <StarRating rating={stars} size={10} />
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2.5">
        <span className="text-[11px] text-muted-foreground">{meta}</span>
        <span className="rounded-full bg-coffee-500/10 px-2 py-0.5 text-[11px] font-semibold text-coffee-700">
          {price}
        </span>
      </div>
    </motion.div>
  );
}
