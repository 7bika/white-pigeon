import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Geist } from "next/font/google"
import { ThemeProvider } from "@/providers/theme-provider"
import { AnnouncementBar } from "@/components/layout/announcement-bar"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatBubble } from "@/components/layout/chat-bubble"
import { CartDrawer } from "@/components/layout/cart-drawer"
import { MetaPixel } from "@/components/analytics/meta-pixel"
import "../../src/app/globals.css"

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const sans = Geist({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.white-pigeon.tn",
  ),
  title: {
    default: "White Pigeon — Mode contemporaine",
    template: "%s · White Pigeon",
  },
  description:
    "Maison de prêt-à-porter contemporaine. Femme, homme, garçon, fillette. Tunisie, depuis 2018.",
  openGraph: {
    title: "White Pigeon — Mode contemporaine",
    description: "Maison de prêt-à-porter contemporaine. Tunis, depuis 2018.",
    type: "website",
    locale: "fr_FR",
    siteName: "White Pigeon",
  },
  icons: { icon: "/logo.webp" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fr"
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <ChatBubble />
          <CartDrawer />
          <MetaPixel />
        </ThemeProvider>
      </body>
    </html>
  )
}
