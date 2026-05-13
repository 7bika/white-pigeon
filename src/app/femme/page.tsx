import type { Metadata } from "next";
import { CategoryPage } from "@/components/product/category-page";
import { mockFeaturedProducts, mockBestsellers } from "@/data/mock";

export const metadata: Metadata = {
  title: "Femme — Collection Printemps · Été 26",
  description:
    "Découvrez la collection Femme White Pigeon : robes, hauts, bas, vêtements d'extérieur et accessoires. Mode contemporaine, fabrication tunisienne.",
};

const subCategoryCards = [
  { label: "Hauts", href: "/femme/hauts", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=500&q=80" },
  { label: "T-shirts", href: "/femme/hauts", image: "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=500&q=80" },
  { label: "Robes", href: "/femme/robes", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80" },
  { label: "Bas", href: "/femme/bas", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
  { label: "Vestes", href: "/femme/vetements-exterieur", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80" },
  { label: "Accessoires", href: "/femme/accessoires", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" },
  { label: "Soldes", href: "/femme/soldes", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80" },
];

export default async function FemmePage() {
  const products = [...mockFeaturedProducts, ...mockBestsellers].filter((p) =>
    p.categoryLabel.startsWith("Femme"),
  );

  return (
    <CategoryPage
      slug="femme"
      title="Femme"
      description="Pièces essentielles aux coupes contemporaines, taillées dans des matières naturelles."
      bannerImage="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80"
      subCategoryCards={subCategoryCards}
      products={products}
    />
  );
}
