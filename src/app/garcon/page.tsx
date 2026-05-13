import type { Metadata } from "next";
import { CategoryPage } from "@/components/product/category-page";
import { mockFeaturedProducts, mockBestsellers } from "@/data/mock";

export const metadata: Metadata = {
  title: "Garçon — Mode enfant",
  description: "Vêtements pour garçons signés White Pigeon : confort, durabilité et style pour tous les jours.",
};

const subCategoryCards = [
  { label: "T-shirts", href: "/garcon/hauts", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=500&q=80" },
  { label: "Sweats", href: "/garcon/hauts", image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=500&q=80" },
  { label: "Pantalons", href: "/garcon/bas", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=500&q=80" },
  { label: "Vestes", href: "/garcon/vetements-exterieur", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=500&q=80" },
];

export default async function GarconPage() {
  const products = [...mockFeaturedProducts, ...mockBestsellers].filter((p) =>
    p.categoryLabel.startsWith("Garçon"),
  );

  return (
    <CategoryPage
      slug="garcon"
      title="Garçon"
      description="Une mode pour grandir : pièces robustes, confortables, faites pour bouger."
      bannerImage="https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=2000&q=80"
      subCategoryCards={subCategoryCards}
      products={products}
    />
  );
}
