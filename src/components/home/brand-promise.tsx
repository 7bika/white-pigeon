import type { ReactNode } from "react"

interface Promise {
  icon: ReactNode
  title: string
  subtitle: string
}

const promises: Promise[] = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M3 7h13v10H3z" />
        <path d="M16 10h4l2 3v4h-6V10z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
    title: "Livraison Tunisie",
    subtitle: "24–72h, partout en Tunisie",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <rect x="2" y="6" width="20" height="13" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </svg>
    ),
    title: "Paiement à la livraison",
    subtitle: "En toute confiance",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" />
        <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Retours faciles",
    subtitle: "Sous 14 jours, sans question",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path
          d="M21 15a4 4 0 0 1-4 4H7l-4 3V6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Service client",
    subtitle: "7j/7 par chat & email",
  },
]

export function BrandPromise() {
  return (
    <section className="border-b border-divider bg-cream">
      <div className="max-w-site mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-divider divide-y lg:divide-y-0">
          {promises.map((p) => (
            <div
              key={p.title}
              className="group flex flex-col items-center text-center gap-4 py-10 px-6 lg:py-12 lg:px-8 transition-colors duration-200 hover:bg-white/60"
            >
              {/* Icon in a soft circle */}
              <div
                className="flex items-center justify-center w-14 h-14 rounded-full transition-transform duration-300 group-hover:-translate-y-1"
                style={{
                  background: "rgba(26, 79, 171, 0.07)",
                  color: "#1A4FAB",
                }}
              >
                {p.icon}
              </div>

              <div className="leading-snug">
                <p className="text-[13px] font-semibold tracking-wide mb-1">
                  {p.title}
                </p>
                <p className="text-[12px] text-fg-muted leading-relaxed">
                  {p.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
