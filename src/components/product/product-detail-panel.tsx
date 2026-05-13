"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { formatPrice } from "@/lib/utils";
import type { ProductDetail } from "@/data/product-detail";

interface ProductDetailPanelProps {
  product: ProductDetail;
}

export function ProductDetailPanel({ product }: ProductDetailPanelProps) {
  const [color, setColor] = useState(product.colors[0]?.code ?? "");
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>("description");

  const addToCart = useCart((s) => s.add);
  const { toggle: toggleWish, has: hasWish, hydrated } = useWishlist();
  const isFav = hydrated && hasWish(product.id);

  const onAdd = () => {
    if (!size) {
      // Auto-open size feedback
      const el = document.getElementById("size-section");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.classList.add("ring-2", "ring-red-400", "ring-offset-2");
      setTimeout(() => el?.classList.remove("ring-2", "ring-red-400", "ring-offset-2"), 1500);
      return;
    }
    addToCart({
      productId: product.id,
      variationId: `${color}-${size}`,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0]?.src ?? "",
      size,
      color: product.colors.find((c) => c.code === color)?.label,
      quantity: qty,
    });
  };

  const onWish = () => {
    toggleWish({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0]?.src ?? "",
      categoryLabel: product.categoryLabel,
    });
  };

  const onSale = product.regularPrice && product.regularPrice > product.price;

  return (
    <div className="lg:sticky lg:top-[88px] lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto lg:pr-2">
      {/* Breadcrumbs */}
      <nav className="text-[11px] tracking-[0.16em] uppercase text-fg-muted mb-4 flex flex-wrap items-center gap-2">
        {product.category.map((c, i) => (
          <span key={c.href} className="flex items-center gap-2">
            <a href={c.href} className="hover:text-fg transition-colors">{c.label}</a>
            {i < product.category.length - 1 && <span>/</span>}
          </span>
        ))}
      </nav>

      {/* Title + rating */}
      <h1 className="font-serif tracking-editorial leading-[1.05] mb-3" style={{ fontSize: "clamp(28px, 3.6vw, 44px)" }}>
        {product.name}
      </h1>
      <div className="flex items-center gap-3 text-[12px] mb-5">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <svg
              key={n}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={n <= Math.round(product.rating) ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7L12 2z" strokeLinejoin="round" />
            </svg>
          ))}
        </div>
        <span className="tabular text-fg-muted">
          {product.rating.toFixed(1)} ({product.reviewCount} avis)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3 mb-7 pb-7 border-b border-divider">
        <p className="text-2xl tabular font-medium" style={onSale ? { color: "#C2410C" } : undefined}>
          {formatPrice(product.price, false)} <span className="text-fg-muted text-[14px]">TND</span>
        </p>
        {onSale && (
          <p className="text-[15px] text-fg-subtle line-through tabular">
            {formatPrice(product.regularPrice!, false)} TND
          </p>
        )}
        {onSale && (
          <span className="text-[10px] tracking-[0.16em] uppercase px-2 py-1 rounded-full" style={{ background: "#C2410C", color: "white" }}>
            Promo
          </span>
        )}
      </div>

      {/* Color picker */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] tracking-[0.18em] uppercase">
            Couleur : <span className="text-fg-muted normal-case tracking-normal text-[13px]">
              {product.colors.find((c) => c.code === color)?.label}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c.code}
              onClick={() => setColor(c.code)}
              aria-label={c.label}
              className="relative w-9 h-9 rounded-full transition-transform hover:scale-110"
              style={{
                background: c.hex,
                outline: c.code === color ? "2px solid currentColor" : "1px solid rgb(var(--border-strong))",
                outlineOffset: c.code === color ? "2px" : "0",
              }}
            />
          ))}
        </div>
      </div>

      {/* Size picker */}
      <div id="size-section" className="mb-7 rounded-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] tracking-[0.18em] uppercase">
            Taille {size && <span className="text-fg-muted normal-case tracking-normal text-[13px]">: {size}</span>}
          </p>
          <button className="text-[11px] tracking-[0.1em] uppercase text-fg-muted hover:text-fg flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="9" width="18" height="6" rx="1" />
              <path d="M7 9v3M11 9v3M15 9v3M19 9v3" />
            </svg>
            Guide
          </button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className="py-3 text-[13px] font-medium border transition-all"
              style={{
                background: s === size ? "rgb(var(--fg))" : "transparent",
                color: s === size ? "rgb(var(--bg))" : "rgb(var(--fg))",
                borderColor: s === size ? "rgb(var(--fg))" : "rgb(var(--border-strong))",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stock indicator */}
      {product.stock === "lowstock" && (
        <p className="text-[12px] mb-4 flex items-center gap-2" style={{ color: "#C2410C" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#C2410C" }} />
          Bientôt épuisé
        </p>
      )}
      {product.stock === "instock" && (
        <p className="text-[12px] mb-4 flex items-center gap-2 text-fg-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
          En stock
        </p>
      )}

      {/* Qty + CTA row */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center border border-divider-strong rounded-full overflow-hidden">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Diminuer"
            className="w-10 h-12 flex items-center justify-center hover:bg-elevated transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14" strokeLinecap="round" />
            </svg>
          </button>
          <span className="w-10 text-center tabular font-medium">{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            aria-label="Augmenter"
            className="w-10 h-12 flex items-center justify-center hover:bg-elevated transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <button
          onClick={onAdd}
          className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 text-[12px] tracking-[0.12em] uppercase font-medium text-white rounded-full transition-colors active:scale-[0.99]"
          style={{ background: "#1A4FAB" }}
        >
          Ajouter au panier
        </button>
      </div>

      {/* Wishlist */}
      <button
        onClick={onWish}
        className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 text-[12px] tracking-[0.12em] uppercase font-medium border rounded-full transition-colors hover:bg-fg hover:text-bg hover:border-fg"
        style={{ borderColor: "rgb(var(--border-strong))" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill={isFav ? "#1A4FAB" : "none"} stroke={isFav ? "#1A4FAB" : "currentColor"} strokeWidth="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        {isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
      </button>

      {/* Reassurance strip */}
      <div className="grid grid-cols-3 gap-3 mt-7 pt-7 border-t border-divider text-[11px]">
        <div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="mb-2">
            <path d="M3 7h13v10H3z" /><path d="M16 10h4l2 3v4h-6V10z" />
          </svg>
          <p className="font-medium">Livraison 24–72h</p>
          <p className="text-fg-muted">Partout en Tunisie</p>
        </div>
        <div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="mb-2">
            <rect x="2" y="6" width="20" height="13" rx="2" /><path d="M2 10h20" />
          </svg>
          <p className="font-medium">À la livraison</p>
          <p className="text-fg-muted">Paiement en espèces</p>
        </div>
        <div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="mb-2">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" />
          </svg>
          <p className="font-medium">Retours 14j</p>
          <p className="text-fg-muted">Sans frais</p>
        </div>
      </div>

      {/* Accordion sections */}
      <div className="mt-8 border-t border-divider">
        {[
          { id: "description", label: "Description", body: product.description },
          {
            id: "features",
            label: "Caractéristiques",
            body: (
              <ul className="space-y-3">
                {product.features.map((f) => (
                  <li key={f.title}>
                    <p className="text-[13px] font-medium mb-0.5">{f.title}</p>
                    <p className="text-[13px] text-fg-muted">{f.body}</p>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: "materials",
            label: "Matières & entretien",
            body: (
              <div className="space-y-3 text-[13px]">
                <div>
                  <p className="font-medium mb-0.5">Composition</p>
                  <p className="text-fg-muted">{product.fabric}</p>
                </div>
                <div>
                  <p className="font-medium mb-0.5">Entretien</p>
                  <p className="text-fg-muted">{product.care}</p>
                </div>
                <div>
                  <p className="font-medium mb-0.5">Origine</p>
                  <p className="text-fg-muted">{product.origin}</p>
                </div>
                <p className="text-[11px] text-fg-subtle">Réf : {product.productCode}</p>
              </div>
            ),
          },
          {
            id: "delivery",
            label: "Livraison & retours",
            body: (
              <div className="space-y-2 text-[13px] text-fg-muted">
                <p>Livraison standard sous 24–72h partout en Tunisie.</p>
                <p>Paiement en espèces à la livraison.</p>
                <p>Retours acceptés sous 14 jours, articles non portés et étiquetés.</p>
              </div>
            ),
          },
        ].map((sec) => (
          <details
            key={sec.id}
            open={openSection === sec.id}
            onToggle={(e) => {
              if ((e.target as HTMLDetailsElement).open) setOpenSection(sec.id);
            }}
            className="border-b border-divider group"
          >
            <summary className="flex items-center justify-between py-4 cursor-pointer list-none text-[13px] tracking-[0.06em] uppercase font-medium">
              {sec.label}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-transform group-open:rotate-45"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="pb-5 text-[13px] text-fg leading-relaxed">{sec.body}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
