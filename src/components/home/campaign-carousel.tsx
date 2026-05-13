"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

const SLIDES: Slide[] = [
  {
    eyebrow: "Saison 26 · Édition femme",
    title: "Le lin retrouve sa lumière.",
    body: "Une collection sculptée dans des fibres naturelles. À porter aujourd'hui, à garder longtemps.",
    image: "https://images.unsplash.com/photo-1485518882345-15568b007407?auto=format&fit=crop&w=2000&q=80",
    ctaLabel: "Voir la collection femme",
    ctaHref: "/femme",
  },
  {
    eyebrow: "Saison 26 · Édition homme",
    title: "L'élégance, plus calme.",
    body: "Coupes nettes, matières nobles, palette retenue. Le vestiaire qui ne crie jamais.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=80",
    ctaLabel: "Voir la collection homme",
    ctaHref: "/homme",
  },
  {
    eyebrow: "Mini-collection · Enfant",
    title: "Faites pour grandir.",
    body: "Cotons doux, coupes amples, couleurs heureuses. Pour les jours qui jouent dehors.",
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=2000&q=80",
    ctaLabel: "Voir la mini-collection",
    ctaHref: "/garcon",
  },
];

const AUTOPLAY_MS = 7000;

export function CampaignCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Swipe — touch
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) {
      setActive((a) =>
        dx < 0 ? (a + 1) % SLIDES.length : (a - 1 + SLIDES.length) % SLIDES.length,
      );
    }
    touchStart.current = null;
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden"
      style={{ height: "min(78vh, 720px)", minHeight: "520px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
    >
      {/* Slides — stacked, only active visible */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
          aria-hidden={i !== active}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority={i === 0}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.05) 100%)" }}
          />
          <div className="relative max-w-site mx-auto px-5 lg:px-10 h-full flex items-center">
            <div className="max-w-[640px] text-white">
              <p
                className="text-[11px] tracking-[0.22em] uppercase mb-4 transition-all duration-700"
                style={{
                  opacity: i === active ? 0.85 : 0,
                  transform: i === active ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: i === active ? "200ms" : "0ms",
                }}
              >
                {slide.eyebrow}
              </p>
              <h2
                className="font-serif tracking-editorial leading-[0.95] transition-all duration-700"
                style={{
                  fontSize: "clamp(38px, 5.5vw, 76px)",
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: i === active ? "320ms" : "0ms",
                }}
              >
                {slide.title}
              </h2>
              <p
                className="text-[15px] leading-relaxed mt-6 max-w-[440px] transition-all duration-700"
                style={{
                  opacity: i === active ? 0.85 : 0,
                  transform: i === active ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: i === active ? "440ms" : "0ms",
                }}
              >
                {slide.body}
              </p>
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 text-[12px] tracking-[0.1em] uppercase font-medium rounded-full bg-white text-black hover:bg-white/90 transition-all duration-700 active:scale-[0.98]"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: i === active ? "560ms" : "0ms",
                }}
              >
                {slide.ctaLabel}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Pager — bottom */}
      <div className="absolute bottom-6 lg:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Aller au slide ${i + 1}`}
            className="group relative h-px w-10 lg:w-14 bg-white/30 overflow-hidden"
          >
            <span
              className="absolute inset-y-0 left-0 bg-white origin-left"
              style={{
                width: i === active ? "100%" : i < active ? "100%" : "0%",
                transition: i === active && !paused ? `width ${AUTOPLAY_MS}ms linear` : "width 0.3s ease",
              }}
            />
          </button>
        ))}
      </div>

      {/* Slide counter — bottom right */}
      <div className="hidden lg:flex absolute bottom-10 right-10 items-center gap-2 text-white/80 text-[11px] tracking-[0.18em] tabular z-10">
        <span>{String(active + 1).padStart(2, "0")}</span>
        <span className="opacity-50">/</span>
        <span className="opacity-60">{String(SLIDES.length).padStart(2, "0")}</span>
      </div>

      {/* Prev / next — desktop */}
      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-6 z-10">
        <button
          onClick={() => setActive((a) => (a - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="Slide précédent"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-6 z-10">
        <button
          onClick={() => setActive((a) => (a + 1) % SLIDES.length)}
          aria-label="Slide suivant"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
