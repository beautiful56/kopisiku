"use client";

import { CallToAction } from "@/components/ui/call-to-action";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site";

export function Cta() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="container-px">
        <Reveal>
          <CallToAction
            eyebrow="Kopi Siku"
            title="Ready for Your Next Coffee Break?"
            description="Drop by for a fresh brew, or order ahead and skip the wait. Your favourite cup is just around the corner."
            primaryLabel="Visit Kopi Siku"
            primaryHref={siteConfig.mapsUrl}
            secondaryLabel="Order Now"
            secondaryHref={siteConfig.orderUrl}
            tone="coffee"
          />
        </Reveal>
      </div>
    </section>
  );
}
