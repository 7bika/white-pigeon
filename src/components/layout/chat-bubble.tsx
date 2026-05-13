"use client";

import { useEffect } from "react";

/**
 * Crisp chat integration.
 *
 * Set NEXT_PUBLIC_CRISP_WEBSITE_ID in .env.local to enable the real Crisp widget.
 * Until then this component renders a styled placeholder bubble that matches
 * the brand colors so the design is reviewable before the integration is live.
 */
export function ChatBubble() {
  const websiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

  useEffect(() => {
    if (!websiteId) return;
    // Crisp install snippet (https://help.crisp.chat/en/article/how-to-install-crisp-on-your-website-dkrg1d/)
    // Stripped of the inline script tag injection — done declaratively here.
    if (typeof window === "undefined") return;
    const w = window as typeof window & {
      $crisp?: unknown[];
      CRISP_WEBSITE_ID?: string;
    };
    w.$crisp = [];
    w.CRISP_WEBSITE_ID = websiteId;
    const s = document.createElement("script");
    s.src = "https://client.crisp.chat/l.js";
    s.async = true;
    document.head.appendChild(s);
    return () => {
      // Crisp doesn't expose a clean teardown — this only matters for hot reload in dev
      try {
        document.head.removeChild(s);
      } catch {
        /* already removed */
      }
    };
  }, [websiteId]);

  // When real Crisp is connected, hide our placeholder — Crisp injects its own.
  if (websiteId) return null;

  return (
    <button
      aria-label="Ouvrir le chat"
      className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      style={{
        background: "#1A4FAB",
        boxShadow: "0 8px 24px rgba(26, 79, 171, 0.32)",
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M21 15a4 4 0 0 1-4 4H7l-4 3V6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
