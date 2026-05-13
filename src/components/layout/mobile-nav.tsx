"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

const primaryLinks = [
  { href: "/femme", label: "Femme" },
  { href: "/homme", label: "Homme" },
  { href: "/garcon", label: "Garçon" },
  { href: "/fillette", label: "Fillette" },
  { href: "/nouveautes", label: "Nouveautés", accent: true },
];

const secondaryLinks = [
  { href: "/compte", label: "Mon compte" },
  { href: "/favoris", label: "Liste de souhaits" },
  { href: "/suivi", label: "Suivre ma commande" },
  { href: "/contact", label: "Nous contacter" },
];

export function MobileNav({ open, onClose }: MobileNavProps) {
  // Lock body scroll while the drawer is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 left-0 w-[88%] max-w-[380px] bg-bg flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-divider">
          <span
            className="font-serif text-[22px]"
            style={{ color: "#1A4FAB", letterSpacing: "-0.03em" }}
          >
            white pigeon
          </span>
          <button onClick={onClose} aria-label="Fermer le menu" className="p-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between py-3.5 border-b border-divider"
                  style={link.accent ? { color: "#1A4FAB" } : undefined}
                >
                  <span className="font-serif text-2xl">{link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={link.accent ? "" : "text-fg-muted"}>
                    <path d="M9 6l6 6-6 6" strokeLinecap="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-divider space-y-3 text-[14px] text-fg-muted">
            {secondaryLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={onClose} className="block">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
