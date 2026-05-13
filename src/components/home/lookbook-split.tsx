import Link from "next/link"
import Image from "next/image"
import { lookbookImage } from "@/data/mock"

const points = [
  {
    num: "01",
    title: "Matières naturelles",
    subtitle: "Lin, coton, soie tissés en Tunisie.",
  },
  {
    num: "02",
    title: "Coupes intemporelles",
    subtitle: "Pensées pour traverser les saisons.",
  },
  {
    num: "03",
    title: "Atelier local",
    subtitle: "Confection en Tunisie, savoir-faire artisanal.",
  },
]

export function LookbookSplit() {
  return (
    <section className="bg-cream ">
      <div className="max-w-site mx-auto pt-16 lg:pt-24">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[640px]">
            <Image
              src={lookbookImage}
              alt="Lookbook Saison 26"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
            <div className="max-w-[480px]">
              <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-5">
                Lookbook · Saison 26
              </p>
              <h2 className="font-serif tracking-editorial leading-[0.95] text-display-md">
                L&apos;art de la <em className="italic">légèreté.</em>
              </h2>
              <p className="text-fg-muted text-[15px] leading-relaxed mt-6">
                Une collection pensée comme un voyage. Lin, soie, cotons à grain
                fin — des matières qui respirent et accompagnent le mouvement.
                Découvrez les pièces qui définissent la saison.
              </p>
              <div className="mt-10 space-y-4">
                {points.map((point, i) => (
                  <div
                    key={point.num}
                    className={`flex gap-4 ${i < points.length - 1 ? "pb-4 border-b border-divider" : ""}`}
                  >
                    <span className="font-serif text-2xl tabular text-fg-muted">
                      {point.num}
                    </span>
                    <div>
                      <p className="text-[13px] font-medium">{point.title}</p>
                      <p className="text-[12px] text-fg-muted">
                        {point.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/lookbook"
                className="inline-flex items-center gap-2 mt-10 text-[12px] tracking-[0.18em] uppercase font-medium border-b border-current pb-1 hover:opacity-60 transition-opacity"
              >
                Voir le lookbook complet
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
