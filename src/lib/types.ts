/**
 * Shapes returned by the WooCommerce REST API v3.
 * See: https://woocommerce.github.io/woocommerce-rest-api-docs/
 *
 * These are deliberately minimal — only the fields the storefront actually reads.
 * Extend as needed; full payloads include far more (meta_data, downloads, etc.).
 */

export interface WCImage {
  id: number;
  src: string;
  alt: string;
  name?: string;
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  image: WCImage | null;
  count: number;
}

export interface WCAttribute {
  id: number;
  name: string;
  slug: string;
  options: string[];
  variation: boolean;
}

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  type: "simple" | "variable" | "grouped" | "external";
  status: "draft" | "pending" | "private" | "publish";
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  short_description: string;
  description: string;
  categories: Pick<WCCategory, "id" | "name" | "slug">[];
  images: WCImage[];
  attributes: WCAttribute[];
  average_rating: string;
  rating_count: number;
}

export interface CartItem {
  productId: number;
  variationId?: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export type CategorySlug = "femme" | "homme" | "garcon" | "fillette";
