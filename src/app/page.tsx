"use client "

import { Hero } from "@/components/home/hero"
import { BrandPromise } from "@/components/home/brand-promise"
import { CategoryShowcase } from "@/components/home/category-showcase"
import { FeaturedProducts } from "@/components/home/featured-products"
import { CampaignCarousel } from "@/components/home/campaign-carousel"
import { LookbookSplit } from "@/components/home/lookbook-split"
import { BestsellersRail } from "@/components/home/bestsellers-rail"
import { BrandStory } from "@/components/home/brand-story"
import { InstagramFeed } from "@/components/home/instagram-feed"
import { Newsletter } from "@/components/home/newsletter"
import { VideoFeature } from "@/components/home/VideoFeature"

/**
 * Homepage.
 *
 * Right now featured/bestsellers are sourced from src/data/mock.ts so the
 * design renders standalone. To wire to live WooCommerce:
 *
 *   const featured = await wc.products({ featured: true, per_page: 4 });
 *   const bestsellers = await wc.products({ orderby: "popularity", per_page: 5 });
 *
 * and pass them into <FeaturedProducts /> / <BestsellersRail /> as props.
 *
 * This page intentionally stays a Server Component for SEO + initial paint.
 * Only the small interactive bits (theme toggle, mobile nav, newsletter form)
 * are client components.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandPromise />
      <CategoryShowcase />
      <FeaturedProducts />
      <CampaignCarousel />
      <LookbookSplit />
      <BestsellersRail />
      <VideoFeature />
      <BrandStory />
      <InstagramFeed />
      <Newsletter />
    </>
  )
}
