"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram as IgIcon } from "lucide-react";
import { INSTAGRAM_IMAGES } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function InstagramSection() {
  return (
    <section id="instagram" className="relative bg-section py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow={
              <span className="inline-flex items-center gap-1">
                <IgIcon className="h-3.5 w-3.5" /> Instagram
              </span>
            }
            title={
              <>
                Follow our daily brews{" "}
                <span className="text-coffee-600">@{siteConfig.name.replace(/\s/g, "").toLowerCase()}</span>
              </>
            }
            description="Behind the bar, latte art, new drinks and little moments — catch it all on our feed."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {INSTAGRAM_IMAGES.map((src, i) => (
              <motion.a
                key={src}
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View on Instagram"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-border shadow-card"
              >
                <Image
                  src={src}
                  alt="Kopi Siku on Instagram"
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-coffee-700/0 opacity-0 transition-all duration-300 group-hover:bg-coffee-700/50 group-hover:opacity-100">
                  <IgIcon className="h-6 w-6 text-white" />
                </div>
              </motion.a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" variant="cream" className="group">
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
                <IgIcon className="transition-transform group-hover:rotate-12" />
                Follow Us
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
