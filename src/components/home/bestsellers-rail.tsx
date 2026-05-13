import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { mockBestsellers } from "@/data/mock";

export function BestsellersRail() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">
              Les essentiels
            </p>
            <h2 className="font-serif tracking-editorial leading-[0.95] text-display-sm">
              Bestsellers
            </h2>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div
          className="flex gap-4 lg:gap-6 px-5 lg:px-10 pb-2"
          style={{ width: "max-content" }}
        >
          {mockBestsellers.map((p) => {
            const img = p.images[0];
            return (
              <Link
                key={p.id}
                href={`/produit/${p.slug}`}
                className="lift block w-[260px] lg:w-[300px]"
              >
                <div className="aspect-[3/4] overflow-hidden bg-elevated mb-3 relative">
                  {img && (
                    <Image
                      src={img.src}
                      alt={img.alt || p.name}
                      fill
                      sizes="300px"
                      className="object-cover lift-img"
                    />
                  )}
                </div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-fg-muted mb-1">
                  {p.categoryLabel}
                </p>
                <h3 className="text-[14px] font-medium">{p.name}</h3>
                <p className="text-[14px] tabular mt-1">
                  {formatPrice(p.price, false)}{" "}
                  <span className="text-fg-muted text-[12px]">TND</span>
                </p>
              </Link>
            );
          })}
          <div className="w-5 lg:w-10" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
