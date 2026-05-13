"use client"

import { useState, type FormEvent } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle")
  const [errorMsg, setErrorMsg] = useState(
    "Veuillez saisir une adresse e-mail valide.",
  )

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      setErrorMsg("Veuillez saisir une adresse e-mail valide.")
      setStatus("error")
      return
    }

    setStatus("submitting")

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error || "Une erreur est survenue. Réessayez.")
        setStatus("error")
        return
      }

      setStatus("success")
      setEmail("")
    } catch {
      setErrorMsg("Une erreur est survenue. Réessayez.")
      setStatus("error")
    }
  }

  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="max-w-[1080px] mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-4">
              Restez informé
            </p>
            <h2
              className="font-serif tracking-editorial leading-[0.95]"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            >
              La maison, en avant-première.
            </h2>
          </div>
          <div>
            <p className="text-fg-muted text-[14px] leading-relaxed mb-6">
              Nouveautés, accès anticipé aux soldes et coulisses des collections
              — directement dans votre boîte.
            </p>
            <form
              onSubmit={onSubmit}
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
                aria-label="Adresse e-mail"
                disabled={status === "submitting"}
                className="flex-1 px-5 py-3.5 bg-bg border text-[14px] focus:outline-none focus:border-fg disabled:opacity-60"
                style={{ borderColor: "rgb(var(--border-strong))" }}
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="px-7 py-3.5 text-[12px] tracking-[0.1em] uppercase font-medium text-white transition-colors active:scale-[0.98] disabled:opacity-60"
                style={{ background: "#1A4FAB" }}
              >
                {status === "submitting" ? "Envoi…" : "S'inscrire"}
              </button>
            </form>

            {status === "success" && (
              <p className="text-[12px] mt-3" style={{ color: "#1A4FAB" }}>
                Merci ! Votre inscription est confirmée.
              </p>
            )}
            {status === "error" && (
              <p className="text-[12px] text-red-600 mt-3">{errorMsg}</p>
            )}
            {status === "idle" && (
              <p className="text-[11px] text-fg-subtle mt-3">
                En vous inscrivant, vous acceptez notre politique de
                confidentialité.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
