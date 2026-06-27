"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { GALLERY_IMAGES } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Gallery() {
  return (
    <section id="gallery" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title={
              <>
                Moments brewed at{" "}
                <span className="text-coffee-600">Kopi Siku</span>
              </>
            }
            description="A glimpse of the atmosphere, the craft and the cups that fill our days."
          />
        </Reveal>

        {/* Masonry-style columns */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={cn(
                "group relative w-full overflow-hidden rounded-3xl border border-border shadow-card",
                img.span ? "aspect-[4/5]" : "aspect-square"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="translate-y-3 text-sm font-medium text-white transition-transform duration-300 group-hover:translate-y-0">
                  {img.alt}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
