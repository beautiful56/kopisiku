"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, HeartHandshake, Leaf, Wifi } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site";

const PILLARS = [
  { icon: HeartHandshake, label: "Warm atmosphere" },
  { icon: Coffee, label: "Fresh coffee" },
  { icon: Leaf, label: "Friendly barista" },
  { icon: Wifi, label: "Comfortable workspace" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <Reveal className="relative">
          <div className="relative aspect-[5/6] w-full max-w-md overflow-hidden rounded-[2rem] border border-border shadow-warm lg:max-w-none">
            <Image
              src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=900&q=80"
              alt="The cozy interior of Kopi Siku coffee shop"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          {/* Floating secondary image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute -bottom-8 -right-4 hidden aspect-square w-40 overflow-hidden rounded-3xl border-4 border-background shadow-card sm:block lg:-right-8 lg:w-52"
          >
            <Image
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=500&q=80"
              alt="Espresso pouring from the machine"
              fill
              sizes="200px"
              className="object-cover"
            />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="absolute -left-4 top-8 flex items-center gap-2 rounded-2xl bg-card px-4 py-2.5 shadow-card lg:-left-8"
          >
            <span className="text-2xl">☕</span>
            <div className="leading-tight">
              <p className="font-heading text-sm font-semibold">
                Since {siteConfig.established}
              </p>
              <p className="text-[11px] text-muted-foreground">Brewing in Bekasi</p>
            </div>
          </motion.div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title={
                <>
                  A cozy corner where every{" "}
                  <span className="text-coffee-600">cup feels like home</span>
                </>
              }
              description="Kopi Siku started with a simple belief — that great coffee should feel warm, honest and unhurried. From our first brew, we have poured that care into every cup and every corner of the cafe."
            />
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              We pull each shot fresh, steam every milk to order, and craft our
              signature drinks with house-made touches — like authentic
              Indonesian palm sugar in our beloved Kopi Susu Siku. Whether you
              come for a quick espresso, a long work session, or a catch-up with
              friends, there is always a seat and a warm welcome waiting.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.label} delay={0.1 + i * 0.08}>
                <div className="flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center transition-colors hover:border-primary/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream/50 text-coffee-600">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium leading-tight">
                    {p.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
