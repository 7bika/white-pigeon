import Link from "next/link";
import Image from "next/image";
import { homeCategories } from "@/data/mock";

export function CategoryShowcase() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">Explorer</p>
            <h2 className="font-serif tracking-editorial leading-[0.95] text-display-md">
              L&apos;univers <em className="italic">White Pigeon</em>
            </h2>
          </div>
          <p className="text-fg-muted text-[14px] leading-relaxed max-w-md">
            Quatre univers, une même attention au détail. Sélectionnez le vôtre.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {homeCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="lift group relative block aspect-[3/4] overflow-hidden bg-elevated"
            >
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover lift-img"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.5) 100%)" }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 text-white">
                <p className="text-[10px] tracking-[0.22em] uppercase opacity-80 mb-1">Collection</p>
                <h3 className="font-serif text-3xl lg:text-4xl tracking-editorial">{cat.label}</h3>
                <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] tracking-[0.18em] uppercase">
                  <span>Découvrir</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
