"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function FavorisPage() {
  const { items, remove, hydrated } = useWishlist();
  const addToCart = useCart((s) => s.add);
  const list = hydrated ? items : [];

  return (
    <section className="py-16 lg:py-20 min-h-[60vh]">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="mb-12 lg:mb-16">
          <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">Ma sélection</p>
          <h1 className="font-serif tracking-editorial leading-[0.95] text-display-md">
            Liste de souhaits
          </h1>
          {hydrated && list.length > 0 && (
            <p className="text-fg-muted text-[14px] mt-3">
              <span className="tabular">{list.length}</span> {list.length === 1 ? "article enregistré" : "articles enregistrés"}
            </p>
          )}
        </div>

        {!hydrated ? (
          // Skeleton while persist rehydrates
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-elevated animate-pulse" />
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center mx-auto mb-6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-fg-muted">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h2 className="font-serif text-2xl mb-2">Votre sélection est vide</h2>
            <p className="text-fg-muted text-[14px] mb-6 max-w-md mx-auto">
              Cliquez sur le cœur d&apos;un article pour l&apos;ajouter ici. Vos favoris vous suivront même après votre prochaine visite.
            </p>
            <Link
              href="/femme"
              className="inline-flex items-center gap-2 px-6 py-3 text-[12px] tracking-[0.1em] uppercase font-medium text-white rounded-full"
              style={{ background: "#1A4FAB" }}
            >
              Explorer la collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
            {list.map((it) => (
              <div key={it.productId} className="group">
                <div className="relative aspect-[3/4] bg-elevated overflow-hidden mb-3">
                  <Link href={`/produit/${it.slug}`}>
                    <Image
                      src={it.image}
                      alt={it.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <button
                    onClick={() => remove(it.productId)}
                    aria-label="Retirer des favoris"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-bg flex items-center justify-center hover:bg-fg hover:text-bg transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-fg-muted mb-1">
                  {it.categoryLabel}
                </p>
                <Link
                  href={`/produit/${it.slug}`}
                  className="text-[14px] font-medium leading-snug hover:underline"
                >
                  {it.name}
                </Link>
                <p className="text-[14px] tabular mt-1">
                  {formatPrice(it.price, false)} <span className="text-fg-muted text-[12px]">TND</span>
                </p>
                <button
                  onClick={() =>
                    addToCart({
                      productId: it.productId,
                      name: it.name,
                      slug: it.slug,
                      price: it.price,
                      image: it.image,
                    })
                  }
                  className="w-full mt-3 py-2.5 text-[11px] tracking-[0.12em] uppercase font-medium border border-fg rounded-full hover:bg-fg hover:text-bg transition-colors"
                >
                  Ajouter au panier
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
