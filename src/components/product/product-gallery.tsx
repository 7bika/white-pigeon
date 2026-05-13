"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: { src: string; alt: string }[];
  badges?: { label: string; tone: "neutral" | "brand" | "danger" }[];
}

export function ProductGallery({ images, badges = [] }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:flex lg:gap-4">
      {/* Thumbnails — desktop only */}
      <div className="hidden lg:flex flex-col gap-2 w-20 shrink-0 sticky top-[88px] h-fit">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="relative aspect-[3/4] bg-elevated overflow-hidden transition-opacity"
            style={{ opacity: i === active ? 1 : 0.55 }}
            aria-label={`Voir l'image ${i + 1}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
            {i === active && (
              <span className="absolute inset-0 ring-2 ring-fg ring-inset pointer-events-none" />
            )}
          </button>
        ))}
      </div>

      {/* Main image — desktop */}
      <div className="hidden lg:block flex-1 relative aspect-[4/5] bg-elevated overflow-hidden">
        <Image
          src={images[active].src}
          alt={images[active].alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {badges.length > 0 && (
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {badges.map((b) => (
              <span
                key={b.label}
                className="text-[10px] tracking-[0.18em] uppercase px-3 py-1.5"
                style={
                  b.tone === "brand"
                    ? { background: "#1A4FAB", color: "white" }
                    : b.tone === "danger"
                    ? { background: "#C2410C", color: "white" }
                    : { background: "rgb(var(--bg))", color: "rgb(var(--fg))" }
                }
              >
                {b.label}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Mobile — horizontal scroll snap rail */}
      <div className="lg:hidden -mx-5">
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {images.map((img, i) => (
            <div key={i} className="relative w-screen aspect-[4/5] shrink-0 snap-start bg-elevated">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
              {i === 0 && badges.length > 0 && (
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {badges.map((b) => (
                    <span
                      key={b.label}
                      className="text-[10px] tracking-[0.18em] uppercase px-3 py-1.5"
                      style={
                        b.tone === "brand"
                          ? { background: "#1A4FAB", color: "white" }
                          : { background: "rgb(var(--bg))", color: "rgb(var(--fg))" }
                      }
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Pager dots */}
        <div className="flex justify-center gap-1.5 mt-3">
          {images.map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-fg/30" />
          ))}
        </div>
      </div>
    </div>
  );
}
