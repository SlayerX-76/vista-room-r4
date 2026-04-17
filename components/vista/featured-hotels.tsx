import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Dumbbell,
  MapPin,
  Snowflake,
  Star,
  UtensilsCrossed,
  Waves,
  Wifi,
  Umbrella,
  Flower2,
  Wine,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type Hotel = {
  name: string
  location: string
  price: string
  rating: string
  image: string
  alt: string
  amenities: { icon: LucideIcon; label: string }[]
}

const hotels: Hotel[] = [
  {
    name: "Palais des Rois Bamiléké",
    location: "Bafoussam, Cameroun",
    price: "75.000 FCFA",
    rating: "4.9",
    image: "/images/hotel-bafoussam.jpg",
    alt: "Elegant luxury hotel suite with floor-to-ceiling windows onto a tropical garden",
    amenities: [
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Waves, label: "Piscine" },
      { icon: Dumbbell, label: "Salle de sport" },
    ],
  },
  {
    name: "Hôtel de la Marine",
    location: "Douala, Akwa",
    price: "55.000 FCFA",
    rating: "4.7",
    image: "/images/hotel-douala.jpg",
    alt: "Serene infinity pool overlooking forest canopy at sunrise",
    amenities: [
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Snowflake, label: "Climatisation" },
      { icon: UtensilsCrossed, label: "Restaurant" },
    ],
  },
  {
    name: "Eden Rock Resort",
    location: "Kribi, Cameroun",
    price: "90.000 FCFA",
    rating: "4.8",
    image: "/images/hotel-kribi.jpg",
    alt: "Sun-drenched wooden terrace overlooking the ocean in Kribi",
    amenities: [
      { icon: Flower2, label: "Spa" },
      { icon: Umbrella, label: "Plage" },
      { icon: Wine, label: "Bar" },
    ],
  },
]

export function FeaturedHotels() {
  return (
    <section className="bg-muted/60 px-6 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Notre Sélection
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
            Établissements d&apos;Exception
          </h2>
        </header>

        <ul className="grid gap-8 md:grid-cols-3">
          {hotels.map((hotel) => (
            <li key={hotel.name}>
              <Card className="group h-full overflow-hidden rounded-3xl border-border/60 bg-card p-0 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.1)] transition-shadow hover:shadow-[0_24px_48px_-8px_rgba(27,107,58,0.18)]">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={hotel.image}
                    alt={hotel.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-card/90 px-3 py-1 backdrop-blur-sm">
                    <Star className="size-3.5 fill-accent text-accent" aria-hidden />
                    <span className="text-xs font-bold">{hotel.rating}</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="mb-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
                    {hotel.name}
                  </h3>
                  <p className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden />
                    {hotel.location}
                  </p>

                  <ul className="mb-6 flex gap-4">
                    {hotel.amenities.map(({ icon: Icon, label }) => (
                      <li key={label}>
                        <span className="sr-only">{label}</span>
                        <Icon className="size-5 text-primary" aria-hidden />
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-primary">
                        {hotel.price}
                      </span>
                      <span className="ml-1 text-xs text-muted-foreground">/ nuit</span>
                    </div>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="size-11 rounded-xl bg-muted text-primary hover:bg-primary hover:text-primary-foreground"
                      aria-label={`Voir ${hotel.name}`}
                      asChild
                    >
                      <Link href="/room-detail">
                        <ArrowRight className="size-5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
