"use client";

import { useLenis } from "@/hooks/use-lenis";

/**
 * Mounts Lenis smooth scrolling once for the whole app.
 * Rendered high in the tree (in the root layout body) and renders nothing.
 */
export function SmoothScroll() {
  useLenis();
  return null;
}
