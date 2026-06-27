"use client";

import { Instagram, MapPin, MessageCircle, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/shared/logo";

export function Footer() {
  return (
    <footer id="contact" className="relative mt-24 overflow-hidden bg-section">
      <div className="pointer-events-none absolute -top-px left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-coffee-400/40 to-transparent" />

      <div className="container-px py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/50 px-3 py-1 text-xs font-medium text-coffee-700">
              ☕ Since {siteConfig.established}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-coffee-500" />
                {siteConfig.address.hours}
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coffee-500" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <SocialLink
                href={siteConfig.instagramUrl}
                icon={<Instagram className="h-4 w-4" />}
                label="Instagram"
                handle={siteConfig.instagramHandle}
              />
              <SocialLink
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                icon={<MessageCircle className="h-4 w-4" />}
                label="WhatsApp"
                handle={siteConfig.whatsapp}
              />
              <SocialLink
                href={siteConfig.mapsUrl}
                icon={<MapPin className="h-4 w-4" />}
                label="Google Maps"
                handle="Find us"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with <span className="text-rose-500">♥</span> in Bekasi
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
  handle,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  handle: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-coffee-500 to-coffee-400 text-cream">
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="text-xs font-semibold text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">{handle}</span>
      </span>
    </a>
  );
}
