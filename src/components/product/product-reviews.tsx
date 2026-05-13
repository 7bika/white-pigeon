import type { ProductDetail } from "@/data/product-detail";

interface ReviewsProps {
  product: ProductDetail;
}

const mockReviews = [
  {
    author: "Sarra",
    location: "Tunis",
    date: "12 mars 2026",
    rating: 5,
    title: "Coupe parfaite",
    body: "Le tombé du lin est sublime, la coupe est exactement comme sur les photos. Je porte habituellement du M et la taille est juste.",
    fit: "Conforme à la taille",
  },
  {
    author: "Yasmine",
    location: "Sousse",
    date: "28 février 2026",
    rating: 5,
    title: "Mon coup de cœur de la saison",
    body: "J'ai pris en deux couleurs. La matière respire, parfait pour les journées chaudes. Livraison rapide, emballage soigné.",
    fit: "Conforme à la taille",
  },
  {
    author: "Lamia",
    location: "Sfax",
    date: "15 février 2026",
    rating: 4,
    title: "Très belle qualité",
    body: "Belle pièce, qualité au rendez-vous. Un peu ample sur les épaules pour moi, j'aurais peut-être pris une taille en dessous.",
    fit: "Légèrement grand",
  },
];

export function ProductReviews({ product }: ReviewsProps) {
  return (
    <section className="border-t border-divider py-16 lg:py-20">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Summary */}
          <div className="lg:sticky lg:top-[88px] lg:h-fit">
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">Avis clients</p>
            <h2 className="font-serif tracking-editorial leading-[0.98]" style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}>
              {product.rating.toFixed(1)} <span className="text-fg-muted">/ 5</span>
            </h2>
            <div className="flex items-center gap-2 mt-3 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill={n <= Math.round(product.rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7L12 2z" strokeLinejoin="round" />
                </svg>
              ))}
            </div>
            <p className="text-[13px] text-fg-muted mb-6">
              Basé sur <span className="tabular">{product.reviewCount}</span> avis vérifiés
            </p>

            {/* Distribution bars */}
            <div className="space-y-2">
              {[
                { stars: 5, pct: 78 },
                { stars: 4, pct: 17 },
                { stars: 3, pct: 4 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 0 },
              ].map((d) => (
                <div key={d.stars} className="flex items-center gap-3 text-[12px]">
                  <span className="tabular w-3">{d.stars}</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="shrink-0"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7L12 2z" /></svg>
                  <div className="flex-1 h-1 bg-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-fg" style={{ width: `${d.pct}%` }} />
                  </div>
                  <span className="tabular text-fg-muted w-8 text-right">{d.pct}%</span>
                </div>
              ))}
            </div>

            <button className="mt-8 w-full lg:w-auto inline-flex items-center gap-2 px-6 py-3 text-[12px] tracking-[0.12em] uppercase font-medium border rounded-full hover:bg-fg hover:text-bg hover:border-fg transition-colors" style={{ borderColor: "rgb(var(--border-strong))" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Donner mon avis
            </button>
          </div>

          {/* Reviews list */}
          <div className="lg:col-span-2 space-y-6">
            {mockReviews.map((r) => (
              <article key={r.author + r.date} className="border border-divider p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <svg key={n} width="13" height="13" viewBox="0 0 24 24" fill={n <= r.rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7L12 2z" strokeLinejoin="round" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-[14px] font-medium">{r.title}</p>
                  </div>
                  <p className="text-[11px] text-fg-muted shrink-0">{r.date}</p>
                </div>
                <p className="text-[13px] leading-relaxed text-fg mb-4">{r.body}</p>
                <div className="flex items-center justify-between text-[11px] text-fg-muted pt-3 border-t border-divider">
                  <span>{r.author} · {r.location}</span>
                  <span>{r.fit}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
