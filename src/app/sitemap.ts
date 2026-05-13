import type { MetadataRoute } from "next";

/**
 * Dynamic sitemap.xml.
 *
 * Currently lists static routes only. Once WC is wired, extend this to fetch
 * all published products and category slugs and add them here so Google
 * indexes the entire catalog.
 *
 *   const products = await wc.products({ per_page: 100 });
 *   ...products.map(p => ({ url: `${base}/produit/${p.slug}`, ... }))
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.white-pigeon.tn";
  const now = new Date();

  const staticRoutes = [
    "",
    "/femme",
    "/homme",
    "/garcon",
    "/fillette",
    "/nouveautes",
    "/lookbook",
    "/notre-histoire",
    "/livraison",
    "/retours",
    "/guide-tailles",
    "/contact",
    "/cgv",
    "/mentions-legales",
  ];

  return staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
