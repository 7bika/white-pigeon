"use client"

import Link from "next/link"
import Image from "next/image"
import { heroCampaign } from "@/data/mock"

/**
 * Hero with optional video background.
 *
 * To enable video: drop a campaign clip at /public/hero.mp4 (and optionally
 * /public/hero.webm for better compression). The <video> tag below will pick
 * it up automatically. The poster image (also the fallback if video fails)
 * is always shown first so first paint is instant — the video fades in once
 * loaded. No CLS, no flash.
 */
export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ height: "min(88vh, 900px)", minHeight: "600px" }}
    >
      {/* Poster — instant first paint */}
      <div className="absolute inset-0 img-bg">
        <Image
          src={heroCampaign.image}
          alt="Collection Printemps · Été 26"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Video — fades in once it's ready. Falls back to the poster silently
          if the file is missing (no broken icon, no error). */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={heroCampaign.image}
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700"
        onLoadedData={(e) => {
          ;(e.currentTarget as HTMLVideoElement).style.opacity = "1"
        }}
        onError={(e) => {
          // Hide silently — poster image stays visible
          ;(e.currentTarget as HTMLVideoElement).style.display = "none"
        }}
      >
        {/* <source src="/video.mp4" type="video/webm" /> */}
        {/* <source src="/video.mp4" type="video/mp4" /> */}
      </video>

      <div className="absolute inset-0 hero-vignette" />

      {/* Floating editorial label top-right */}
      <div
        className="absolute top-8 right-6 lg:right-10 text-white/80 text-[11px] tracking-[0.2em] uppercase animate-rise"
        style={{ animationDelay: "0.1s" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-6 h-px bg-white/60" />
          <span>{heroCampaign.edition}</span>
        </div>
      </div>

      {/* Bottom-left composition */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="max-w-site mx-auto px-5 lg:px-10 pb-12 lg:pb-20">
          <div className="max-w-[760px]">
            <p
              className="text-white/85 text-[11px] tracking-[0.22em] uppercase mb-5 animate-rise"
              style={{ animationDelay: "0.1s" }}
            >
              {heroCampaign.eyebrow}
            </p>
            <h1
              className="font-serif text-white leading-[0.95] tracking-editorial animate-rise"
              style={{
                fontSize: "clamp(48px, 8vw, 112px)",
                animationDelay: "0.25s",
              }}
            >
              {heroCampaign.headlineLine1}
              <br />
              <em className="italic">{heroCampaign.headlineLine2}</em>
            </h1>
            <p
              className="text-white/85 text-[15px] lg:text-[16px] leading-relaxed max-w-[480px] mt-6 animate-rise"
              style={{ animationDelay: "0.4s" }}
            >
              {heroCampaign.subtitle}
            </p>
            <div
              className="flex flex-col sm:flex-row gap-3 mt-8 animate-rise"
              style={{ animationDelay: "0.55s" }}
            >
              <Link
                href={heroCampaign.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] tracking-[0.1em] uppercase font-medium rounded-full text-white transition-colors active:scale-[0.98]"
                style={{ background: "#1A4FAB" }}
              >
                {heroCampaign.primaryCta.label}
                <svg
                  width="14"
                  height="14"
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
              <Link
                href={heroCampaign.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] tracking-[0.1em] uppercase font-medium rounded-full text-white border border-white/40 hover:bg-white hover:text-black transition-colors"
              >
                {heroCampaign.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        className="hidden lg:flex absolute left-10 bottom-8 items-center gap-3 text-white/60 text-[10px] tracking-[0.3em] uppercase animate-rise"
        style={{ animationDelay: "0.55s" }}
      >
        <span>Faites défiler</span>
        <span className="block w-12 h-px bg-white/40" />
      </div>
    </section>
  )
}
