import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { mockFeaturedProducts } from "@/data/mock";

export function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 border-t border-divider">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="flex items-end justify-between mb-12 lg:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">Sélection</p>
            <h2 className="font-serif tracking-editorial leading-[0.95] text-display-sm">Nouveautés</h2>
          </div>
          <Link
            href="/nouveautes"
            className="hidden sm:flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-medium border-b border-current pb-1 hover:opacity-60 transition-opacity"
          >
            Tout voir
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {mockFeaturedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="sm:hidden mt-8 text-center">
          <Link
            href="/nouveautes"
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-medium border-b border-current pb-1"
          >
            Tout voir
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
