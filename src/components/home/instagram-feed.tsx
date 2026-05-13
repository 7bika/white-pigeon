import Image from "next/image"
import { instagramFeed } from "@/data/mock"

export function InstagramFeed() {
  return (
    <section className="border-t border-divider py-20 lg:py-24">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="text-center mb-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">
            @whitepigeon.tn
          </p>
          <h2
            className="font-serif tracking-editorial leading-[0.95]"
            style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
          >
            Portée par notre communauté
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {instagramFeed.map((src, i) => (
            <a
              key={src}
              href="https://www.instagram.com/whitepigeon_tn/"
              className="lift block aspect-square overflow-hidden bg-elevated relative"
              aria-label={`Photo Instagram ${i + 1}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover lift-img"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
