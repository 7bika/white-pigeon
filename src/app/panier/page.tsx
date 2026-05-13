"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";

/**
 * /panier — when users navigate directly to /panier (e.g. from a saved bookmark),
 * we open the cart drawer and send them to the homepage. The drawer IS the cart UI;
 * a full page would just duplicate.
 */
export default function PanierPage() {
  const open = useCart((s) => s.open);
  const router = useRouter();

  useEffect(() => {
    open();
    router.replace("/");
  }, [open, router]);

  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <p className="text-fg-muted text-[14px]">Ouverture du panier…</p>
    </div>
  );
}
