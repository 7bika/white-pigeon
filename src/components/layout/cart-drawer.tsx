"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart, useCartTotal } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, close, setQuantity, remove, hydrated } = useCart();
  const total = useCartTotal();

  // Lock body scroll
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Esc to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  // While Zustand persist is rehydrating, render the empty UI
  // (avoids briefly flashing items before localStorage loads)
  const list = hydrated ? items : [];
  const wpUrl = process.env.NEXT_PUBLIC_WP_URL || "https://wp.white-pigeon.tn";

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Panier">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={close} />
      <aside
        className="absolute inset-y-0 right-0 w-full sm:w-[440px] bg-bg flex flex-col shadow-2xl"
        style={{ animation: "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-divider">
          <div className="flex items-baseline gap-3">
            <h2 className="font-serif text-2xl">Panier</h2>
            <span className="text-[12px] text-fg-muted tabular">
              {list.length} {list.length === 1 ? "article" : "articles"}
            </span>
          </div>
          <button onClick={close} aria-label="Fermer" className="p-2 hover:bg-elevated rounded-full">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {list.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-8 text-center">
              <div className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-fg-muted">
                  <path d="M6 7h12l-1 13H7L6 7z" strokeLinejoin="round" />
                  <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl mb-2">Votre panier est vide</h3>
              <p className="text-fg-muted text-[14px] mb-6 max-w-[260px]">
                Découvrez nos collections et ajoutez vos pièces préférées.
              </p>
              <Link
                href="/femme"
                onClick={close}
                className="px-6 py-3 text-[12px] tracking-[0.1em] uppercase font-medium text-white rounded-full"
                style={{ background: "#1A4FAB" }}
              >
                Explorer la collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-divider">
              {list.map((item) => (
                <li
                  key={`${item.productId}-${item.variationId ?? ""}`}
                  className="flex gap-4 p-5"
                >
                  <Link
                    href={`/produit/${item.slug}`}
                    onClick={close}
                    className="relative w-[88px] h-[112px] shrink-0 bg-elevated overflow-hidden"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="88px" className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/produit/${item.slug}`}
                      onClick={close}
                      className="text-[14px] font-medium leading-snug line-clamp-2 hover:underline"
                    >
                      {item.name}
                    </Link>
                    {(item.size || item.color) && (
                      <p className="text-[11px] text-fg-muted mt-1">
                        {item.color && <span>{item.color}</span>}
                        {item.color && item.size && <span> · </span>}
                        {item.size && <span>Taille {item.size}</span>}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-divider-strong rounded-full overflow-hidden">
                        <button
                          onClick={() =>
                            setQuantity(item.productId, item.quantity - 1, item.variationId)
                          }
                          aria-label="Diminuer la quantité"
                          className="w-7 h-7 flex items-center justify-center hover:bg-elevated transition-colors"
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14" strokeLinecap="round" />
                          </svg>
                        </button>
                        <span className="w-7 text-center text-[12px] tabular">{item.quantity}</span>
                        <button
                          onClick={() =>
                            setQuantity(item.productId, item.quantity + 1, item.variationId)
                          }
                          aria-label="Augmenter la quantité"
                          className="w-7 h-7 flex items-center justify-center hover:bg-elevated transition-colors"
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-[14px] tabular font-medium">
                        {formatPrice(item.price * item.quantity, false)}{" "}
                        <span className="text-fg-muted text-[11px]">TND</span>
                      </p>
                    </div>
                    <button
                      onClick={() => remove(item.productId, item.variationId)}
                      className="text-[11px] text-fg-muted hover:text-fg underline-offset-2 hover:underline mt-2"
                    >
                      Retirer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {list.length > 0 && (
          <div className="border-t border-divider p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-fg-muted">Sous-total</p>
                <p className="text-[11px] text-fg-muted mt-0.5">Frais de livraison calculés au paiement</p>
              </div>
              <p className="text-xl tabular font-medium">
                {formatPrice(total, false)} <span className="text-fg-muted text-[12px]">TND</span>
              </p>
            </div>
            <a
              href={`${wpUrl}/checkout`}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-[12px] tracking-[0.12em] uppercase font-medium text-white rounded-full transition-colors active:scale-[0.99]"
              style={{ background: "#1A4FAB" }}
            >
              Passer la commande
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              onClick={close}
              className="w-full text-center text-[12px] tracking-[0.1em] uppercase text-fg-muted hover:text-fg transition-colors py-1"
            >
              Continuer mes achats
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
