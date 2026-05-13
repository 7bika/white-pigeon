"use client"

import Link from "next/link"
import Image from "next/image"
import { formatPrice } from "@/lib/utils"

export interface ProductCardData {
  id: number
  name: string
  slug: string
  price: string
  categoryLabel: string
  badge?: { label: string; tone: "neutral" | "brand" }
  images: { src: string; alt: string }[]
}

interface ProductCardProps {
  product: ProductCardData
  /** Use a different image aspect — defaults to 3:4 for fashion */
  aspect?: "3/4" | "4/5" | "1/1"
  /** Sizes attr passed to next/image */
  sizes?: string
}

export function ProductCard({
  product,
  aspect = "3/4",
  sizes = "(min-width: 1024px) 25vw, 50vw",
}: ProductCardProps) {
  const href = `/produit/${product.slug}`
  const img = product.images[0]

  return (
    <Link href={href} className="lift group block">
      <div
        className="relative overflow-hidden bg-elevated mb-3"
        style={{ aspectRatio: aspect.replace("/", " / ") }}
      >
        {img && (
          <Image
            src={img.src}
            alt={img.alt || product.name}
            fill
            sizes={sizes}
            className="object-cover lift-img"
          />
        )}
        {product.badge && (
          <span
            className="absolute top-3 left-3 text-[10px] tracking-[0.18em] uppercase px-2 py-1"
            style={
              product.badge.tone === "brand"
                ? { background: "#1A4FAB", color: "white" }
                : { background: "rgb(var(--bg))", color: "rgb(var(--fg))" }
            }
          >
            {product.badge.label}
          </span>
        )}
        <button
          aria-label={`Ajouter ${product.name} aux favoris`}
          onClick={(e) => {
            // Stop the parent <Link> from navigating
            e.preventDefault()
            // TODO: wire to wishlist store
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-bg/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <p className="text-[10px] tracking-[0.18em] uppercase text-fg-muted mb-1">
        {product.categoryLabel}
      </p>
      <h3 className="text-[14px] font-medium leading-snug">{product.name}</h3>
      <p className="text-[14px] tabular mt-1">
        {formatPrice(product.price, false)}{" "}
        <span className="text-fg-muted text-[12px]">TND</span>
      </p>
    </Link>
  )
}
