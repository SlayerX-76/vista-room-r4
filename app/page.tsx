import { Destinations } from "@/components/vista/destinations"
import { FeaturedHotels } from "@/components/vista/featured-hotels"
import { HeroSearch } from "@/components/vista/hero-search"
import { HowItWorks } from "@/components/vista/how-it-works"
import { PromoBanner } from "@/components/vista/promo-banner"
import { SiteFooter } from "@/components/vista/site-footer"
import { SiteHeader } from "@/components/vista/site-header"
import { TrustBar } from "@/components/vista/trust-bar"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSearch />
        <TrustBar />
        <Destinations />
        <PromoBanner />
        <FeaturedHotels />
        <HowItWorks />
      </main>
      <SiteFooter />
    </div>
  )
}
