"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="container-px grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Questions?{" "}
                  <span className="text-coffee-600">We have answers</span>
                </>
              }
              description="Everything you might want to know before your visit. Still curious? Just message us."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <Button asChild variant="cream">
                <a href={siteConfig.orderUrl}>Ask on WhatsApp</a>
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Accordion */}
        <Reveal delay={0.05}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="flex flex-col gap-3">
              {FAQS.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
