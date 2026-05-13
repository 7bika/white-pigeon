import type { Metadata } from "next";
import { CategoryPage } from "@/components/product/category-page";
import { mockFeaturedProducts, mockBestsellers } from "@/data/mock";

export const metadata: Metadata = {
  title: "Homme — Collection Printemps · Été 26",
  description:
    "Découvrez la collection Homme White Pigeon : chemises, pantalons, vêtements d'extérieur. Coupes intemporelles et matières nobles.",
};

const subCategoryCards = [
  { label: "Chemises", href: "/homme/hauts", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" },
  { label: "T-shirts", href: "/homme/hauts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
  { label: "Pulls", href: "/homme/hauts", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80" },
  { label: "Pantalons", href: "/homme/bas", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
  { label: "Vestes", href: "/homme/vetements-exterieur", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80" },
  { label: "Accessoires", href: "/homme/accessoires", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=500&q=80" },
];

export default async function HommePage() {
  const products = [...mockFeaturedProducts, ...mockBestsellers].filter((p) =>
    p.categoryLabel.startsWith("Homme"),
  );

  return (
    <CategoryPage
      slug="homme"
      title="Homme"
      description="Le vestiaire masculin White Pigeon : essentiels intemporels et pièces d'exception."
      bannerImage="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=80"
      subCategoryCards={subCategoryCards}
      products={products}
    />
  );
}
