/**
 * WooCommerce REST API client.
 *
 * Used server-side in React Server Components and route handlers.
 * Authenticates with consumer key/secret (Basic auth over HTTPS).
 * Caches responses with Next.js revalidation tags so we can selectively
 * invalidate when products/categories change.
 *
 * Usage:
 *   const products = await wc.get<WCProduct[]>("products", { per_page: "12" });
 *   const product  = await wc.get<WCProduct>(`products/${slug}`);
 */

import type { WCCategory, WCProduct } from "./types";

const WP_URL = process.env.WP_URL ?? process.env.NEXT_PUBLIC_WP_URL ?? "";
const KEY = process.env.WC_CONSUMER_KEY ?? "";
const SECRET = process.env.WC_CONSUMER_SECRET ?? "";

if (!WP_URL && typeof window === "undefined" && process.env.NODE_ENV === "production") {
  // Don't crash dev when env isn't set yet; just warn.
  console.warn("[woocommerce] WP_URL is not set — API calls will fail.");
}

const authHeader =
  KEY && SECRET ? "Basic " + Buffer.from(`${KEY}:${SECRET}`).toString("base64") : "";

interface WCFetchOptions {
  /** Query parameters appended as ?key=value */
  query?: Record<string, string | number | undefined>;
  /** Cache revalidation tags — pass ["products"] etc. */
  tags?: string[];
  /** Override revalidation seconds (default 60) */
  revalidate?: number;
}

async function wcFetch<T>(path: string, opts: WCFetchOptions = {}): Promise<T> {
  if (!WP_URL) {
    throw new Error(
      "WP_URL is not configured. Set it in .env.local — see .env.local.example.",
    );
  }
  const url = new URL(`${WP_URL.replace(/\/$/, "")}/wp-json/wc/v3/${path}`);
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, String(v));
    }
  }
  const res = await fetch(url.toString(), {
    headers: {
      "Content-Type": "application/json",
      ...(authHeader ? { Authorization: authHeader } : {}),
    },
    next: {
      revalidate: opts.revalidate ?? 60,
      tags: opts.tags,
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`WC fetch failed: ${res.status} ${res.statusText} — ${body.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}

export const wc = {
  /** Generic GET — escape hatch for custom endpoints */
  get: wcFetch,

  /** List products with common filters */
  products: (params: {
    category?: string;
    per_page?: number;
    page?: number;
    featured?: boolean;
    on_sale?: boolean;
    orderby?: "date" | "popularity" | "rating" | "price";
    order?: "asc" | "desc";
    search?: string;
  } = {}) =>
    wcFetch<WCProduct[]>("products", {
      query: {
        status: "publish",
        per_page: params.per_page ?? 12,
        page: params.page,
        category: params.category,
        featured: params.featured ? "true" : undefined,
        on_sale: params.on_sale ? "true" : undefined,
        orderby: params.orderby,
        order: params.order,
        search: params.search,
      },
      tags: ["products"],
    }),

  /** Single product by slug */
  productBySlug: async (slug: string) => {
    const list = await wcFetch<WCProduct[]>("products", {
      query: { slug, status: "publish" },
      tags: [`product:${slug}`, "products"],
    });
    return list[0] ?? null;
  },

  /** All categories (paginated WP returns up to 100 per call) */
  categories: () =>
    wcFetch<WCCategory[]>("products/categories", {
      query: { per_page: 100, hide_empty: "true", orderby: "menu_order" },
      tags: ["categories"],
      revalidate: 300,
    }),

  /** Direct children of a parent category (e.g. Femme → Hauts, Bas, Robes) */
  categoryChildren: (parentId: number) =>
    wcFetch<WCCategory[]>("products/categories", {
      query: { per_page: 100, parent: parentId, hide_empty: "true" },
      tags: ["categories", `category:${parentId}:children`],
      revalidate: 300,
    }),
};
