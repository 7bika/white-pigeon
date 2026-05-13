"use client"

import Image from "next/image"
import { useRef, useState } from "react"

export function VideoFeature() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  const toggle = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setPlaying(!playing)
  }

  return (
    <section className="bg-cream border-t border-divider py-16 lg:py-24">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        {/* Editorial header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">
              Campagne · Saison 26
            </p>
            <h2
              className="font-serif tracking-editorial leading-[0.95]"
              style={{ fontSize: "clamp(32px, 4vw, 60px)" }}
            >
              La collection <em className="italic">en mouvement.</em>
            </h2>
          </div>
          {/* Decorative rule */}
          <div className="hidden lg:block w-48 h-px bg-divider mb-3" />
        </div>

        {/* Video card — image backdrop + video on top */}
        <div
          className="relative rounded-sm overflow-hidden"
          style={{ aspectRatio: "16/7" }}
        >
          {/* Background image — faint, blurred */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=60"
              alt=""
              fill
              sizes="100vw"
              className="object-cover scale-105 blur-sm"
              style={{ opacity: 0.35 }}
            />
            {/* Cream overlay so it blends with page bg */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(245,240,232,0.7) 0%, rgba(220,210,195,0.4) 100%)",
              }}
            />
          </div>

          {/* Video — centred, narrower than container for editorial framing */}
          <div className="absolute inset-0 flex items-center justify-center px-6 lg:px-20 py-6 lg:py-10">
            <div className="relative w-full h-full max-w-4xl">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-sm shadow-2xl"
                style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.28)" }}
              >
                <source src="/video.mp4" type="video/mp4" />
              </video>

              {/* Play/pause button */}
              <button
                onClick={toggle}
                aria-label={playing ? "Pause" : "Lecture"}
                className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
              >
                {playing ? (
                  <svg
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="currentColor"
                  >
                    <rect x="0" y="0" width="4" height="14" rx="1" />
                    <rect x="8" y="0" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="currentColor"
                  >
                    <path d="M0 0l12 7-12 7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Bottom-left label */}
          <div className="absolute bottom-6 left-6 lg:bottom-8 lg:left-8 text-[10px] tracking-[0.25em] uppercase text-fg-muted flex items-center gap-2">
            <span className="w-5 h-px bg-current opacity-50" />
            <span>White Pigeon · SS26</span>
          </div>
        </div>

        {/* Caption row */}
        <div className="flex justify-between items-start mt-6">
          <p className="text-fg-muted text-[13px] leading-relaxed max-w-[420px]">
            Découvrez les silhouettes de la saison à travers notre film de
            campagne — tourné entre Tunis et la méditerranée.
          </p>
          <p className="hidden lg:block text-[11px] tracking-[0.18em] uppercase text-fg-muted">
            Réalisation : Studio WP
          </p>
        </div>
      </div>
    </section>
  )
}
