"use client";

import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";
import { REVIEWS } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { StarRating } from "@/components/shared/star-rating";
import { StatCountUp } from "@/components/shared/count-up";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export function Reviews() {
  return (
    <section id="reviews" className="relative bg-section py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Reviews"
            title={
              <>
                Loved by coffee lovers{" "}
                <span className="text-coffee-600">across Bekasi</span>
              </>
            }
            description="Real words from real guests who made Kopi Siku their daily ritual."
          />
        </Reveal>

        {/* Rating summary */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-6 rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="text-center">
              <p className="font-heading text-4xl font-semibold text-coffee-700">
                <StatCountUp end={siteConfig.rating} decimals={1} />
              </p>
              <StarRating rating={5} className="mt-1 justify-center" size={14} />
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-left">
              <p className="font-heading text-lg font-semibold">
                {siteConfig.reviewCount} Reviews
              </p>
              <p className="text-xs text-muted-foreground">Verified on Google</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[
              Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-5">
              {REVIEWS.map((r) => (
                <CarouselItem
                  key={r.id}
                  className="basis-full pl-5 md:basis-1/2 lg:basis-1/3"
                >
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-card">
                    <div className="flex items-center justify-between">
                      <Quote className="h-8 w-8 text-cream" />
                      <StarRating rating={r.rating} size={14} />
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                      “{r.text}”
                    </p>
                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                      <Avatar>
                        <AvatarFallback style={{ backgroundColor: r.accent }}>
                          {r.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="leading-tight">
                        <p className="font-heading text-sm font-semibold">
                          {r.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {r.location} · {r.date}
                        </p>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
