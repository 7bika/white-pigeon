"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fbq?: (...args: any[]) => void;
  }
}

/**
 * Fire `track('PageView')` on every route change.
 * Wrapped in Suspense because useSearchParams() suspends during SSR.
 */
function PageViewTracker() {
  const pathname = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [pathname, search]);

  return null;
}

/**
 * Meta Pixel — injects the base code once, then fires PageView on every
 * client-side navigation (Next.js App Router doesn't reload between routes,
 * so we have to fire it ourselves).
 *
 * Other events to fire from app code (use helpers below):
 *   - ViewContent  → product detail page
 *   - AddToCart    → cart store .add()
 *   - InitiateCheckout → cart drawer "Passer la commande" click
 *   - Search       → search overlay submit
 *   - AddToWishlist → wishlist store .toggle() (when adding)
 *   - Purchase     → fires from WP checkout, no work here
 */
export function MetaPixel() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!pixelId) return null;

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `,
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}

// ───────────────────────────────────────────────────────────────────────
// Helper functions — call these from anywhere in client code
// ───────────────────────────────────────────────────────────────────────

type Currency = "TND" | "EUR" | "USD";

export function trackViewContent(args: {
  contentId: string | number;
  contentName: string;
  value: number;
  currency?: Currency;
  contentCategory?: string;
}) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "ViewContent", {
    content_ids: [String(args.contentId)],
    content_name: args.contentName,
    content_type: "product",
    content_category: args.contentCategory,
    value: args.value,
    currency: args.currency ?? "TND",
  });
}

export function trackAddToCart(args: {
  contentId: string | number;
  contentName: string;
  value: number;
  currency?: Currency;
  quantity?: number;
}) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "AddToCart", {
    content_ids: [String(args.contentId)],
    content_name: args.contentName,
    content_type: "product",
    value: args.value * (args.quantity ?? 1),
    currency: args.currency ?? "TND",
    num_items: args.quantity ?? 1,
  });
}

export function trackInitiateCheckout(args: {
  value: number;
  currency?: Currency;
  numItems: number;
  contentIds: (string | number)[];
}) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "InitiateCheckout", {
    value: args.value,
    currency: args.currency ?? "TND",
    num_items: args.numItems,
    content_ids: args.contentIds.map(String),
    content_type: "product",
  });
}

export function trackSearch(query: string) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "Search", { search_string: query });
}

export function trackAddToWishlist(args: {
  contentId: string | number;
  contentName: string;
  value: number;
  currency?: Currency;
}) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "AddToWishlist", {
    content_ids: [String(args.contentId)],
    content_name: args.contentName,
    value: args.value,
    currency: args.currency ?? "TND",
  });
}
