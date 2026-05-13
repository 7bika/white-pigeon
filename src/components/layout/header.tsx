"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { SearchOverlay } from "./search-overlay";
import { useCart, useCartCount } from "@/store/cart";
import { useWishlistCount } from "@/store/wishlist";

const navLinks = [
  { href: "/femme", label: "Femme" },
  { href: "/homme", label: "Homme" },
  { href: "/garcon", label: "Garçon" },
  { href: "/fillette", label: "Fillette" },
  { href: "/nouveautes", label: "Nouveautés", accent: true },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = useCartCount();
  const wishCount = useWishlistCount();
  const openCart = useCart((s) => s.open);
  const cartHydrated = useCart((s) => s.hydrated);

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/85 backdrop-blur-md border-b border-divider">
        <div className="max-w-site mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between" style={{ height: "72px" }}>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden -ml-2 p-2 text-fg"
              aria-label="Ouvrir le menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
            </button>

            <Link href="/" aria-label="White Pigeon — Accueil" className="lg:absolute lg:left-10">
              <Logo height={28} />
            </Link>

            <nav className="hidden lg:flex items-center gap-9 mx-auto text-[13px] tracking-[0.08em] uppercase font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  style={link.accent ? { color: "#1A4FAB" } : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 lg:gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 hover:bg-elevated rounded-full transition-colors"
                aria-label="Rechercher"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
              </button>

              <ThemeToggle />

              <Link
                href="/compte"
                className="hidden sm:block p-2.5 hover:bg-elevated rounded-full transition-colors"
                aria-label="Mon compte"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" strokeLinecap="round" />
                </svg>
              </Link>

              <Link
                href="/favoris"
                className="hidden sm:block relative p-2.5 hover:bg-elevated rounded-full transition-colors"
                aria-label="Liste de souhaits"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {wishCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 text-white text-[10px] font-medium tabular rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ background: "#1A4FAB" }}
                  >
                    {wishCount}
                  </span>
                )}
              </Link>

              <button
                onClick={openCart}
                className="relative p-2.5 hover:bg-elevated rounded-full transition-colors"
                aria-label={`Panier (${cartCount} articles)`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 7h12l-1 13H7L6 7z" strokeLinejoin="round" />
                  <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" />
                </svg>
                {/* Only render the count once Zustand has rehydrated, otherwise SSR shows 0 and client shows real number → hydration mismatch */}
                {cartHydrated && cartCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 text-white text-[10px] font-medium tabular rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ background: "#1A4FAB" }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
