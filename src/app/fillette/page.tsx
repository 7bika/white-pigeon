import type { Metadata } from "next";
import { CategoryPage } from "@/components/product/category-page";
import { mockFeaturedProducts, mockBestsellers } from "@/data/mock";

export const metadata: Metadata = {
  title: "Fillette — Mode enfant",
  description: "Vêtements pour filles signés White Pigeon : robes, hauts, bas. Coupes douces et matières naturelles.",
};

const subCategoryCards = [
  { label: "Robes", href: "/fillette/robes", image: "https://images.unsplash.com/photo-1503944168849-8bf86875b08c?auto=format&fit=crop&w=500&q=80" },
  { label: "T-shirts", href: "/fillette/hauts", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=500&q=80" },
  { label: "Pulls", href: "/fillette/hauts", image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=500&q=80" },
  { label: "Pantalons", href: "/fillette/bas", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=500&q=80" },
  { label: "Accessoires", href: "/fillette/accessoires", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=500&q=80" },
];

export default async function FillettePage() {
  const products = [...mockFeaturedProducts, ...mockBestsellers].filter((p) =>
    p.categoryLabel.startsWith("Fillette"),
  );

  return (
    <CategoryPage
      slug="fillette"
      title="Fillette"
      description="Des vêtements pleins de douceur et de caractère, pensés pour les jeunes filles d'aujourd'hui."
      bannerImage="https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=2000&q=80"
      subCategoryCards={subCategoryCards}
      products={products}
    />
  );
}
