"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const TRENDING = ["Robe lin", "Chemise oxford", "T-shirt coton", "Pantalon tailleur", "Trench"];

const QUICK_CATEGORIES = [
  { label: "T-shirts", href: "/femme/hauts", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&q=80" },
  { label: "Chemises", href: "/femme/hauts", img: "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=400&q=80" },
  { label: "Robes", href: "/femme/robes", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=400&q=80" },
  { label: "Pantalons", href: "/homme/bas", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80" },
  { label: "Vestes", href: "/femme/vetements-exterieur", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80" },
  { label: "Enfants", href: "/garcon", img: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=400&q=80" },
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Lock body scroll, focus input, restore on close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => inputRef.current?.focus(), 80);
    const stored = localStorage.getItem("wp-recent-searches");
    if (stored) {
      try {
        setRecent(JSON.parse(stored));
      } catch {}
    }
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function commitSearch(term: string) {
    const t = term.trim();
    if (!t) return;
    const next = [t, ...recent.filter((r) => r !== t)].slice(0, 6);
    setRecent(next);
    localStorage.setItem("wp-recent-searches", JSON.stringify(next));
    // TODO: navigate to /recherche?q=...
    onClose();
  }

  function clearRecent() {
    setRecent([]);
    localStorage.removeItem("wp-recent-searches");
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Rechercher">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Panel — slides down from top */}
      <div
        className="absolute inset-x-0 top-0 bg-bg shadow-2xl"
        style={{ animation: "slideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <style>{`@keyframes slideDown { from { transform: translateY(-30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>

        {/* Search input row */}
        <div className="border-b border-divider">
          <div className="max-w-site mx-auto px-5 lg:px-10">
            <div className="flex items-center gap-4 py-5">
              <button
                onClick={onClose}
                aria-label="Fermer la recherche"
                className="p-2 -ml-2 hover:bg-elevated rounded-full transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="flex-1 relative">
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-fg-muted"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && commitSearch(query)}
                  placeholder="Que recherchez-vous ?"
                  className="w-full pl-12 pr-12 py-3.5 bg-elevated rounded-full text-[15px] focus:outline-none focus:ring-2 focus:ring-fg/10 transition-all"
                  aria-label="Champ de recherche"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Effacer"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-bg rounded-full transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="max-w-site mx-auto px-5 lg:px-10 py-8 lg:py-10 max-h-[calc(100vh-100px)] overflow-y-auto">
          {/* Trending */}
          <div className="mb-10">
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-4">Tendances</p>
            <div className="flex flex-wrap gap-2">
              {TRENDING.map((t) => (
                <button
                  key={t}
                  onClick={() => commitSearch(t)}
                  className="px-4 py-2 rounded-full border border-divider-strong text-[13px] hover:bg-fg hover:text-bg hover:border-fg transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Recent searches */}
          {recent.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted">
                  Recherches récentes
                </p>
                <button
                  onClick={clearRecent}
                  className="text-[11px] text-fg-muted hover:text-fg underline-offset-2 hover:underline"
                >
                  Effacer
                </button>
              </div>
              <ul className="space-y-1">
                {recent.map((r) => (
                  <li key={r}>
                    <button
                      onClick={() => commitSearch(r)}
                      className="flex items-center gap-3 w-full py-2 text-[14px] text-left hover:text-fg-muted transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-fg-subtle">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" strokeLinecap="round" />
                      </svg>
                      {r}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick category cards */}
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-fg-muted mb-4">
              Explorer par catégorie
            </p>
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
              {QUICK_CATEGORIES.map((c) => (
                <Link
                  key={c.label}
                  href={c.href}
                  onClick={onClose}
                  className="group block"
                >
                  <div className="relative aspect-square rounded-full overflow-hidden bg-elevated mb-2">
                    <Image
                      src={c.img}
                      alt={c.label}
                      fill
                      sizes="(min-width: 1024px) 16vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[12px] text-center font-medium">{c.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
