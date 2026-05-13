import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // WordPress backend (production: wp.white-pigeon.tn)
      { protocol: "https", hostname: "wp.white-pigeon.tn", pathname: "/wp-content/uploads/**" },
      // Current WP site during transition
      { protocol: "https", hostname: "white-pigeon.tn", pathname: "/wp-content/uploads/**" },
      // Placeholder photography (dev only — replace with real product imagery in production)
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
  // The new storefront serves www.white-pigeon.tn; WP-served pages live on wp.white-pigeon.tn.
  // We rewrite /wp-* paths so checkout/login/account look like they're on the same origin
  // even when they're actually served by WordPress.
  async rewrites() {
    return [
      {
        source: "/api/wc/:path*",
        destination: `${process.env.WP_URL || "https://wp.white-pigeon.tn"}/wp-json/wc/v3/:path*`,
      },
    ];
  },
};

export default config;
