/**
 * Placeholder data — used by the homepage until the WP backend is connected.
 *
 * Once `WC_CONSUMER_KEY` and `WC_CONSUMER_SECRET` are set in .env.local,
 * swap the `import` in src/app/page.tsx from this file to live `wc.products()` calls.
 *
 * IMPORTANT: image URLs here use Unsplash for prototyping. Real product photos
 * will come from wp-content/uploads via the WP REST API and don't need to be
 * hard-coded.
 */

import type { WCProduct } from "@/lib/types";

export interface MockCategory {
  slug: string;
  label: string;
  href: string;
  image: string;
}

export const heroCampaign = {
  eyebrow: "Collection · Printemps · Été 26",
  edition: "Édition №26",
  headlineLine1: "L'élégance prend",
  headlineLine2: "son envol.",
  subtitle:
    "Des pièces essentielles, taillées pour durer. Une collection qui célèbre la lumière, le mouvement, et le silence du beau geste.",
  primaryCta: { label: "Découvrir la collection", href: "/femme" },
  secondaryCta: { label: "Voir le lookbook", href: "/lookbook" },
  image:
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80",
};

export const homeCategories: MockCategory[] = [
  {
    slug: "femme",
    label: "Femme",
    href: "/femme",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "homme",
    label: "Homme",
    href: "/homme",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "garcon",
    label: "Garçon",
    href: "/garcon",
    image:
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "fillette",
    label: "Fillette",
    href: "/fillette",
    image:
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80",
  },
];

/**
 * Mock featured products. Shape mirrors the fields of WCProduct that
 * <ProductCard /> reads — when wired to live WC, the same component renders both.
 */
export const mockFeaturedProducts: Array<
  Pick<WCProduct, "id" | "name" | "slug" | "price" | "images"> & {
    categoryLabel: string;
    badge?: { label: string; tone: "neutral" | "brand" };
  }
> = [
  {
    id: 1,
    name: "Chemise en lin Maïa",
    slug: "chemise-lin-maia",
    price: "189",
    categoryLabel: "Femme · Hauts",
    badge: { label: "Nouveau", tone: "neutral" },
    images: [
      {
        id: 1,
        alt: "Chemise en lin Maïa",
        src: "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=700&q=80",
      },
    ],
  },
  {
    id: 2,
    name: "Pantalon Tailleur Léon",
    slug: "pantalon-tailleur-leon",
    price: "249",
    categoryLabel: "Homme · Bas",
    images: [
      {
        id: 2,
        alt: "Pantalon Tailleur Léon",
        src: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
      },
    ],
  },
  {
    id: 3,
    name: "Robe Soie Adèle",
    slug: "robe-soie-adele",
    price: "329",
    categoryLabel: "Femme · Robes",
    badge: { label: "Édition limitée", tone: "brand" },
    images: [
      {
        id: 3,
        alt: "Robe Soie Adèle",
        src: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80",
      },
    ],
  },
  {
    id: 4,
    name: "Pull en coton Émile",
    slug: "pull-coton-emile",
    price: "79",
    categoryLabel: "Garçon · Hauts",
    images: [
      {
        id: 4,
        alt: "Pull en coton Émile",
        src: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=700&q=80",
      },
    ],
  },
];

export const mockBestsellers: Array<
  Pick<WCProduct, "id" | "name" | "slug" | "price" | "images"> & { categoryLabel: string }
> = [
  {
    id: 11,
    name: "T-shirt Coton Origine",
    slug: "tshirt-coton-origine",
    price: "59",
    categoryLabel: "Femme · T-shirts",
    images: [
      {
        id: 11,
        alt: "",
        src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    id: 12,
    name: "Chemise Oxford Albert",
    slug: "chemise-oxford-albert",
    price: "169",
    categoryLabel: "Homme · Chemises",
    images: [
      {
        id: 12,
        alt: "",
        src: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    id: 13,
    name: "Veste Trench Camille",
    slug: "veste-trench-camille",
    price: "449",
    categoryLabel: "Femme · Vestes",
    images: [
      {
        id: 13,
        alt: "",
        src: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    id: 14,
    name: "Pantalon Sport Antoine",
    slug: "pantalon-sport-antoine",
    price: "89",
    categoryLabel: "Garçon · Bas",
    images: [
      {
        id: 14,
        alt: "",
        src: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    id: 15,
    name: "Robe d'été Lila",
    slug: "robe-ete-lila",
    price: "95",
    categoryLabel: "Fillette · Robes",
    images: [
      {
        id: 15,
        alt: "",
        src: "https://images.unsplash.com/photo-1503944168849-8bf86875b08c?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];

export const lookbookImage =
  "https://images.unsplash.com/photo-1485518882345-15568b007407?auto=format&fit=crop&w=1400&q=80";

export const instagramFeed = [
  "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1485518882345-15568b007407?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
];
