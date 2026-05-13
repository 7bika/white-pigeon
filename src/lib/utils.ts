import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names with conflict resolution.
 *
 *   cn("px-4", condition && "px-6") → "px-6"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a price in Tunisian Dinars.
 *
 *   formatPrice(189) → "189 TND"
 *   formatPrice(189.5) → "189,50 TND"
 */
export function formatPrice(value: number | string, withSymbol = true): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (Number.isNaN(num)) return withSymbol ? "— TND" : "—";
  const formatted = new Intl.NumberFormat("fr-TN", {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(num);
  return withSymbol ? `${formatted} TND` : formatted;
}

/**
 * Strip HTML tags — useful for WP product descriptions in card previews.
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}
