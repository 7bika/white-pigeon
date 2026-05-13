"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Logo } from "@/components/ui/logo"

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

const COLUMNS: FooterColumn[] = [
  {
    title: "Boutique",
    links: [
      { label: "Femme", href: "/femme" },
      { label: "Homme", href: "/homme" },
      { label: "Garçon", href: "/garcon" },
      { label: "Fillette", href: "/fillette" },
      { label: "Nouveautés", href: "/nouveautes" },
      { label: "Soldes", href: "/soldes" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Livraison", href: "/aide/livraison" },
      { label: "Retours", href: "/aide/retours" },
      { label: "Guide des tailles", href: "/aide/tailles" },
      { label: "Suivre ma commande", href: "/aide/suivi" },
      { label: "FAQ", href: "/aide/faq" },
      { label: "Nous contacter", href: "/contact" },
    ],
  },
  {
    title: "Maison",
    links: [
      { label: "Notre histoire", href: "/notre-histoire" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Boutiques", href: "/boutiques" },
      { label: "Carrières", href: "/carrieres" },
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "CGV", href: "/cgv" },
    ],
  },
]

/**
 * Hook: trigger animation when the element enters the viewport.
 * Triggers ONCE — once visible, we stop observing to save cycles.
 */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return { ref, inView }
}

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/** Single footer link with hover arrow slide-in */
function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[13px] text-fg-muted hover:text-fg transition-colors"
    >
      <span
        aria-hidden="true"
        className="inline-block w-0 overflow-hidden opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300"
      >
        <svg
          width="10"
          height="10"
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
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
        {label}
      </span>
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-divider pt-16 pb-8 bg-bg overflow-hidden">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-divider">
          {/* Brand column — fades up first */}
          <FadeUp delay={0} className="col-span-2">
            <div className="mb-5">
              <Logo height={32} />
            </div>
            <p className="text-fg-muted text-[14px] leading-relaxed max-w-[380px]">
              Maison de prêt-à-porter contemporaine. Tunisie, depuis 2018.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[
                {
                  href: "https://www.instagram.com/whitepigeon_tn/",
                  label: "Instagram",
                  hoverColor: "#E1306C",
                  icon: (
                    <>
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                    </>
                  ),
                },
                {
                  href: "https://www.facebook.com/profile.php?id=61580165734488",
                  label: "Facebook",
                  hoverColor: "#1877F2",
                  icon: (
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  ),
                },
                {
                  href: "https://www.tiktok.com/@whitepigeontn",
                  label: "TikTok",
                  hoverColor: "#000000",
                  icon: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
                },
                {
                  href: "https://pinterest.com/whitepigeon",
                  label: "Pinterest",
                  icon: (
                    <>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M11 8s-2 6-3 12M11 8c0-1 1-2 3-2s3 1 3 3-2 4-4 4-3-1-3-2" />
                    </>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group relative w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-fg hover:text-bg"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  >
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </FadeUp>

          {/* Link columns — fade up one after another */}
          {COLUMNS.map((col, i) => (
            <FadeUp key={col.title} delay={150 + i * 100}>
              <p className="text-[11px] tracking-[0.18em] uppercase font-medium mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <FooterLink href={l.href} label={l.label} />
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>

        {/* Bottom strip */}
        <FadeUp delay={500}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pt-8 text-[12px] text-fg-muted">
            <p>
              © {new Date().getFullYear()} White Pigeon. Tous droits réservés.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[11px] tracking-[0.18em] uppercase">
                Paiement
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="px-2 py-1 border text-[11px] tracking-[0.1em]"
                  style={{ borderColor: "rgb(var(--border-strong))" }}
                >
                  Espèces
                </span>
                <span
                  className="px-2 py-1 border text-[11px] tracking-[0.1em]"
                  style={{ borderColor: "rgb(var(--border-strong))" }}
                >
                  À la livraison
                </span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </footer>
  )
}
