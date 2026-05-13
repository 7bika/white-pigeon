import type { Metadata } from "next";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductDetailPanel } from "@/components/product/product-detail-panel";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductCard } from "@/components/product/product-card";
import { getProductDetail } from "@/data/product-detail";
import { mockBestsellers } from "@/data/mock";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductDetail(slug);
  return {
    title: p.name,
    description: p.description,
    openGraph: {
      title: p.name,
      description: p.description,
      images: p.images.slice(0, 1).map((i) => ({ url: i.src })),
      type: "website",
    },
  };
}

export default async function ProduitPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductDetail(slug);

  // JSON-LD structured data for Google rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => i.src),
    description: product.description,
    sku: product.productCode,
    brand: { "@type": "Brand", name: "White Pigeon" },
    offers: {
      "@type": "Offer",
      url: `https://www.white-pigeon.tn/produit/${product.slug}`,
      priceCurrency: "TND",
      price: product.price,
      availability:
        product.stock === "outofstock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="py-6 lg:py-10">
        <div className="max-w-site mx-auto px-0 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-0 lg:gap-12">
            <ProductGallery images={product.images} badges={product.badges} />
            <div className="px-5 lg:px-0 mt-8 lg:mt-0">
              <ProductDetailPanel product={product} />
            </div>
          </div>
        </div>
      </section>

      <ProductReviews product={product} />

      {/* Related */}
      <section className="border-t border-divider py-16 lg:py-20">
        <div className="max-w-site mx-auto px-5 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">À découvrir</p>
          <h2 className="font-serif tracking-editorial leading-[0.95] text-display-sm mb-10">
            Vous aimerez aussi
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
            {mockBestsellers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
