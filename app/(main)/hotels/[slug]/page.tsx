import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { HotelGallery } from "@/components/vista/hotel-gallery"
import { HotelOverview } from "@/components/vista/hotel-overview"
import { BookingWidget } from "@/components/vista/booking-widget"

const BREADCRUMBS = [
  { label: "Destinations", href: "/search" },
  { label: "Cameroun", href: "/search?country=cameroun" },
  { label: "Kribi", href: "/search?destination=kribi" },
] as const

export default function HotelDetailPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />

      <main className="pt-24 pb-20 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex flex-wrap items-center gap-2 mb-8 text-sm tracking-wider text-muted-foreground uppercase"
        >
          {BREADCRUMBS.map((crumb) => (
            <span key={crumb.href} className="flex items-center gap-2">
              <Link href={crumb.href} className="hover:text-primary transition-colors">
                {crumb.label}
              </Link>
              <ChevronRight className="size-3" aria-hidden="true" />
            </span>
          ))}
          <span aria-current="page" className="text-foreground font-bold normal-case tracking-normal">
            The Ocean View Resort
          </span>
        </nav>

        {/* Gallery */}
        <HotelGallery
          hero={{
            src: "/images/hotel-kribi.jpg",
            alt: "Resort balnéaire luxueux au Cameroun avec palmiers et eaux turquoise au coucher du soleil",
          }}
          thumbnails={[
            {
              src: "/images/hotel-bafoussam.jpg",
              alt: "Suite hôtelière spacieuse avec baies vitrées donnant sur la forêt équatoriale camerounaise",
            },
            {
              src: "/images/hotel-douala.jpg",
              alt: "Piscine à débordement reflétant la lumière dorée du soleil africain",
            },
            {
              src: "/images/hotel-breakfast.jpg",
              alt: "Petit-déjeuner gastronomique servi sur un balcon en bois avec vue sur la côte atlantique",
            },
            {
              src: "/images/hotel-spa.jpg",
              alt: "Salle de spa élégante aux textures de pierre locale et à la douce lumière des bougies",
            },
          ]}
          extraCount={18}
        />

        {/* Main two-column content */}
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <HotelOverview />
          <BookingWidget />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
