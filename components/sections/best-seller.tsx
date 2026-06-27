"use client";

import Autoplay from "embla-carousel-autoplay";
import { Flame } from "lucide-react";
import { BEST_SELLERS } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { BestSellerCard } from "@/components/cards/best-seller-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function BestSeller() {
  return (
    <section id="best-seller" className="relative py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow={
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5" /> Best Seller
              </span>
            }
            title={
              <>
                The cups our guests{" "}
                <span className="text-coffee-600">keep coming back for</span>
              </>
            }
            description="These are the drinks that put Kopi Siku on the map — tried, loved and reordered again and again."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {BEST_SELLERS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-full pl-4 md:basis-1/2 lg:basis-[48%]"
                >
                  <BestSellerCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
