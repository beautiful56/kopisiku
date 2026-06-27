"use client";

import { Coffee, Wifi, Sparkles, Sofa } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FeatureCard } from "@/components/cards/feature-card";

const FEATURES = [
  {
    icon: Coffee,
    title: "Fresh Beans",
    description:
      "We dial in fresh specialty beans daily and pull every shot to order, so your cup always tastes alive.",
  },
  {
    icon: Sparkles,
    title: "Premium Milk",
    description:
      "Creamy, high-quality milk steamed to silky microfoam — the backbone of every latte and cappuccino.",
  },
  {
    icon: Sofa,
    title: "Cozy Place",
    description:
      "Warm lighting, comfortable seating and a calm Japanese-Scandi feel made for lingering.",
  },
  {
    icon: Wifi,
    title: "Fast WiFi",
    description:
      "Reliable, fast internet and plenty of power outlets — your favourite spot to work and study.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-section py-24 sm:py-28">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Why Kopi Siku"
            title={
              <>
                Little details that make a{" "}
                <span className="text-coffee-600">big difference</span>
              </>
            }
            description="We obsess over the small things so your visit feels effortless, warm and worth repeating."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
