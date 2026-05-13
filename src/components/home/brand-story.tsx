import Link from "next/link"
import Image from "next/image"

export function BrandStory() {
  return (
    <section className="border-t border-divider py-24 lg:py-32 relative overflow-hidden">
      {/* Faint logo watermark — centred, behind content */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <div className="relative w-[520px] h-[520px] lg:w-[1000px] lg:h-[1000px]">
          <Image
            src="/logo.webp"
            alt=""
            fill
            sizes="1000px"
            className="object-contain"
            style={{ opacity: 0.045, filter: "grayscale(1)" }}
          />
        </div>
      </div>

      <div className="max-w-[1080px] mx-auto px-5 lg:px-10 relative">
        <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-6 text-center">
          — Notre maison —
        </p>
        <h2
          className="font-serif tracking-editorial leading-[0.98] text-center mx-auto max-w-[860px]"
          style={{ fontSize: "clamp(38px, 5.5vw, 76px)" }}
        >
          Une mode pensée pour <em className="italic">durer,</em> portée pour{" "}
          <em className="italic">vivre.</em>
        </h2>
        <p className="text-fg-muted text-[15px] leading-relaxed text-center max-w-[580px] mx-auto mt-8">
          Depuis Tunis, White Pigeon dessine des vêtements à la croisée du
          contemporain et du naturel. Des matières choisies, des coupes pensées,
          des gestes hérités. Une mode silencieuse, qui prend son temps.
        </p>
        <div className="flex justify-center mt-10">
          <Link
            href="/notre-histoire"
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-medium border-b border-current pb-1 hover:opacity-60 transition-opacity"
          >
            Notre histoire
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
    </section>
  )
}
