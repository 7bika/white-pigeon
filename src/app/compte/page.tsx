import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Mon compte",
  description:
    "Connectez-vous à votre compte White Pigeon pour suivre vos commandes et gérer vos préférences.",
}

export default function ComptePage() {
  const wpUrl = process.env.NEXT_PUBLIC_WP_URL || "https://wp.white-pigeon.tn"
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-5 py-20">
      <div className="max-w-[480px] text-center">
        <div
          className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
          style={{ background: "rgb(var(--brand-soft))" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1A4FAB"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-3">
          Espace personnel
        </p>
        <h1 className="font-serif tracking-editorial leading-[0.98] text-display-sm mb-5">
          Mon compte
        </h1>
        <p className="text-fg-muted text-[15px] leading-relaxed mb-8">
          Connectez-vous ou créez un compte pour suivre vos commandes, gérer vos
          adresses et retrouver vos achats.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`https://www.white-pigeon.tn/mon-compte`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium text-white rounded-full transition-colors"
            style={{ background: "#1A4FAB" }}
          >
            Se connecter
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
          </a>
          <a
            href={`${wpUrl}/my-account/?action=register`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium border border-fg rounded-full hover:bg-fg hover:text-bg transition-colors"
          >
            Créer un compte
          </a>
        </div>
        <Link
          href="/"
          className="inline-block mt-8 text-[12px] text-fg-muted hover:text-fg transition-colors underline-offset-4 hover:underline"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  )
}
