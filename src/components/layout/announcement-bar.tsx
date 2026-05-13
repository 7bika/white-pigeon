/**
 * Top announcement bar with horizontally-scrolling marquee.
 * Server component — pure presentational.
 */

const messages = [
  "Livraison gratuite dès 300 TND",
  "Paiement à la livraison partout en Tunisie",
  "Nouveautés Printemps · Été 26 en ligne",
  "Retours faciles sous 14 jours",
]

export function AnnouncementBar() {
  // We render the message list twice back-to-back so the marquee can loop seamlessly.
  // Animating to translateX(-50%) lands precisely where the second copy begins.
  return (
    <div
      className="bg-[#0E0E10] text-white text-[11px] tracking-[0.18em] uppercase overflow-hidden border-b border-black/20"
      style={{ height: "36px", lineHeight: "36px" }}
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-12 pr-12"
            aria-hidden={dup === 1}
          >
            {messages.map((msg, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{msg}</span>
                <span className="opacity-40">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
