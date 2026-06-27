import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely (handles conditional + conflicting classes).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number into Indonesian Rupiah currency string.
 * e.g. 18000 -> "Rp18.000"
 */
export function formatIDR(value: number): string {
  return `Rp${value.toLocaleString("id-ID")}`;
}

/**
 * Smoothly scroll to an element id, accounting for the fixed navbar height.
 */
export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: "smooth" });
}
