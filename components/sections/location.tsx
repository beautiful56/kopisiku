"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${siteConfig.address.line1}, ${siteConfig.address.line2}`
  )}&output=embed`;

  return (
    <section id="location" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Visit Us"
            title={
              <>
                Find your seat at{" "}
                <span className="text-coffee-600">Kopi Siku</span>
              </>
            }
            description="We are easy to find in Jaka Setia, Bekasi Selatan. Drop by for a cup — we will have the espresso ready."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Map */}
          <Reveal className="relative">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border shadow-warm lg:aspect-auto lg:min-h-[440px]"
            >
              <iframe
                title="Kopi Siku location map"
                src={mapSrc}
                className="h-full w-full"
                style={{ border: 0, filter: "sepia(0.12) saturate(1.05)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </motion.div>
          </Reveal>

          {/* Info card */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
              <div>
                <div className="flex items-center gap-2 text-coffee-600">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Address
                  </span>
                </div>
                <p className="mt-2 font-heading text-lg font-semibold leading-snug">
                  {siteConfig.address.line1}
                </p>
                <p className="text-sm text-muted-foreground">
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.city}
                </p>
              </div>

              <Separator />

              <div>
                <div className="flex items-center gap-2 text-coffee-600">
                  <Clock className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Opening Hours
                  </span>
                </div>
                <p className="mt-2 font-heading text-lg font-semibold">
                  Open Everyday
                </p>
                <p className="text-sm text-muted-foreground">
                  {siteConfig.address.hours.replace("Everyday · ", "")}
                </p>
              </div>

              <Separator />

              <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                <Button asChild className="group flex-1">
                  <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="transition-transform group-hover:translate-x-0.5" />
                    Google Maps
                  </a>
                </Button>
                <Button asChild variant="cream" className="group flex-1">
                  <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
                    <Instagram />
                    Instagram
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
