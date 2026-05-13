/**
 * Mock single-product data — used until WC is wired.
 * Shape mirrors the fields the product page actually needs.
 */

export interface ProductDetail {
  id: number;
  slug: string;
  name: string;
  categoryLabel: string;
  category: { label: string; href: string }[];
  price: number;
  regularPrice?: number;
  description: string;
  features: { title: string; body: string }[];
  fabric: string;
  care: string;
  origin: string;
  images: { src: string; alt: string }[];
  colors: { code: string; label: string; hex: string }[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  badges?: { label: string; tone: "neutral" | "brand" | "danger" }[];
  productCode: string;
  stock: "instock" | "lowstock" | "outofstock";
}

export const mockProductDetails: Record<string, ProductDetail> = {
  "chemise-lin-maia": {
    id: 1,
    slug: "chemise-lin-maia",
    name: "Chemise en lin Maïa",
    categoryLabel: "Femme · Hauts",
    category: [
      { label: "Femme", href: "/femme" },
      { label: "Hauts", href: "/femme/hauts" },
    ],
    price: 189,
    description:
      "Une chemise sculptée dans un lin tunisien à la texture vivante. Coupe ample, col droit, manches relevables — l'essentielle de la garde-robe estivale.",
    features: [
      { title: "Lin lavé", body: "Texture souple, tombé naturel, plus belle au fil des lavages." },
      { title: "Coupe ample", body: "Pensée pour respirer, à porter rentrée ou ouverte sur un débardeur." },
      { title: "Détails couture", body: "Boutons en nacre, ourlet arrondi, surpiqûres ton sur ton." },
    ],
    fabric: "100% lin lavé",
    care: "Lavage machine 30°C · Repassage doux · Ne pas sécher en machine",
    origin: "Tissé et confectionné en Tunisie",
    images: [
      { src: "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80", alt: "Chemise en lin Maïa" },
      { src: "https://images.unsplash.com/photo-1492447166138-50c3889fccb1?auto=format&fit=crop&w=900&q=80", alt: "Chemise lin face" },
      { src: "https://images.unsplash.com/photo-1485518882345-15568b007407?auto=format&fit=crop&w=900&q=80", alt: "Chemise lin portée" },
      { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80", alt: "Détail tissu" },
    ],
    colors: [
      { code: "ivoire", label: "Ivoire", hex: "#F5F2EC" },
      { code: "sable", label: "Sable", hex: "#D9C9A8" },
      { code: "ardoise", label: "Ardoise", hex: "#5A6573" },
      { code: "noir", label: "Noir", hex: "#0E0E10" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.7,
    reviewCount: 142,
    badges: [{ label: "Nouveau", tone: "neutral" }],
    productCode: "WP-CH-MAIA-26",
    stock: "instock",
  },
  "robe-soie-adele": {
    id: 3,
    slug: "robe-soie-adele",
    name: "Robe Soie Adèle",
    categoryLabel: "Femme · Robes",
    category: [
      { label: "Femme", href: "/femme" },
      { label: "Robes", href: "/femme/robes" },
    ],
    price: 329,
    regularPrice: 389,
    description:
      "Une robe fluide en soie tunisienne. Bretelles fines réglables, biais à l'encolure, dos drapé. La pièce à glisser dans toutes vos évasions.",
    features: [
      { title: "Soie naturelle", body: "Drapé fluide, doux contre la peau, températures été." },
      { title: "Coupe slip", body: "Bretelles fines réglables, ajustement délicat." },
      { title: "Édition limitée", body: "Tirage de 200 pièces, numérotées à la main." },
    ],
    fabric: "100% soie de mûrier",
    care: "Lavage à la main · Ne pas tordre · Repassage à froid",
    origin: "Tissée et confectionnée en Tunisie",
    images: [
      { src: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80", alt: "Robe Soie Adèle" },
      { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80", alt: "Robe portée" },
      { src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80", alt: "Détail" },
    ],
    colors: [
      { code: "champagne", label: "Champagne", hex: "#E8D9B8" },
      { code: "noir", label: "Noir", hex: "#0E0E10" },
      { code: "bleu-nuit", label: "Bleu nuit", hex: "#1B2A4E" },
    ],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.9,
    reviewCount: 87,
    badges: [{ label: "Édition limitée", tone: "brand" }],
    productCode: "WP-RB-ADELE-26",
    stock: "lowstock",
  },
};

// Default for any slug we don't have explicit data for
export function getProductDetail(slug: string): ProductDetail {
  return mockProductDetails[slug] || {
    ...mockProductDetails["chemise-lin-maia"],
    slug,
    name: "Article White Pigeon",
  };
}
