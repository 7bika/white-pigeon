import { ProductCard, type ProductCardData } from "@/components/product/product-card";
import Image from "next/image";

interface CategoryPageProps {
  slug: string;
  title: string;
  description: string;
  bannerImage: string;
  /** Sub-category visual cards — like Uniqlo's "Search by category" rail */
  subCategoryCards?: { label: string; href: string; image: string }[];
  products: ProductCardData[];
}

export function CategoryPage({
  title,
  description,
  bannerImage,
  subCategoryCards = [],
  products,
}: CategoryPageProps) {
  return (
    <>
      {/* Banner */}
      <section
        className="relative h-[44vh] min-h-[320px] overflow-hidden bg-elevated"
        style={{
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%)" }}
        />
        <div className="relative max-w-site mx-auto px-5 lg:px-10 h-full flex items-end pb-12 lg:pb-16">
          <div>
            <p className="text-white/80 text-[11px] tracking-[0.22em] uppercase mb-3">Collection</p>
            <h1
              className="font-serif text-white leading-[0.95] tracking-editorial"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              {title}
            </h1>
            <p className="text-white/85 text-[14px] lg:text-[15px] leading-relaxed max-w-[480px] mt-4">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Sub-category VISUAL RAIL (Uniqlo-style) — round photo cards */}
      {subCategoryCards.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="max-w-site mx-auto px-5 lg:px-10">
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-6 lg:mb-8">
              Explorer par catégorie
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-6">
              {subCategoryCards.map((c) => (
                <a key={c.href} href={c.href} className="group block text-center">
                  <div className="relative aspect-square bg-elevated overflow-hidden mb-3">
                    <Image
                      src={c.image}
                      alt={c.label}
                      fill
                      sizes="(min-width: 1024px) 14vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[12px] font-medium leading-tight group-hover:text-fg-muted transition-colors">
                    {c.label}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter pill bar — sticky */}
      <nav className="border-y border-divider sticky top-[72px] bg-bg/95 backdrop-blur-md z-30">
        <div className="max-w-site mx-auto px-5 lg:px-10">
          <div className="flex items-center gap-2 lg:gap-3 overflow-x-auto no-scrollbar py-3.5">
            <button className="shrink-0 inline-flex items-center gap-2 px-4 py-2 text-[12px] tracking-[0.06em] uppercase border border-divider-strong rounded-full hover:bg-fg hover:text-bg hover:border-fg transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
              </svg>
              Filtres
            </button>
            {["Tout", "Catégorie", "Taille", "Couleur", "Prix"].map((f) => (
              <button
                key={f}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 text-[12px] tracking-[0.06em] uppercase border border-divider-strong rounded-full hover:bg-fg hover:text-bg hover:border-fg transition-colors"
              >
                {f}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Product grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-site mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[12px] text-fg-muted">
              <span className="tabular">{products.length}</span> articles
            </p>
            <button className="text-[12px] tracking-[0.08em] uppercase border-b border-current pb-0.5 hover:opacity-60 transition-opacity">
              Trier
            </button>
          </div>
          {products.length === 0 ? (
            <p className="text-fg-muted text-[14px] py-12 text-center">
              Aucun article disponible pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
