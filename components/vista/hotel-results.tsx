import Image from "next/image"
import {
  AirVent,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Heart,
  List,
  MapPin,
  Martini,
  Map as MapIcon,
  ShieldCheck,
  Star,
  Utensils,
  Waves,
  Wifi,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Amenity = {
  icon: typeof Wifi
  label: string
  tone?: "default" | "primary"
}

type Hotel = {
  id: string
  name: string
  neighborhood: string
  stars: number
  pricePerNight: number
  rating: number
  ratingLabel: string
  reviewCount: number
  image: string
  imageAlt: string
  amenities: Amenity[]
}

const hotels: Hotel[] = [
  {
    id: "cristal-palace",
    name: "Le Cristal Palace Douala",
    neighborhood: "Akwa, Douala",
    stars: 5,
    pricePerNight: 85000,
    rating: 4.8,
    ratingLabel: "Excellent",
    reviewCount: 412,
    image: "/images/hotel-douala.jpg",
    imageAlt:
      "Façade d'un hôtel de luxe à Douala avec palmiers tropicaux au coucher du soleil",
    amenities: [
      { icon: Waves, label: "Piscine Olympique" },
      { icon: Wifi, label: "Wifi Haut-Débit" },
      { icon: ShieldCheck, label: "Annulation gratuite", tone: "primary" },
    ],
  },
  {
    id: "la-falaise",
    name: "Hôtel Résidence La Falaise",
    neighborhood: "Bonanjo, Douala",
    stars: 4,
    pricePerNight: 62000,
    rating: 4.5,
    ratingLabel: "Très bien",
    reviewCount: 856,
    image: "/images/hotel-bafoussam.jpg",
    imageAlt:
      "Architecture moderne en verre d'un hôtel à Bonapriso, Douala, reflétant le ciel bleu",
    amenities: [
      { icon: Utensils, label: "Restaurant Gastronomique" },
      { icon: Dumbbell, label: "Salle de sport" },
    ],
  },
  {
    id: "star-land",
    name: "Star Land Hotel",
    neighborhood: "Bonapriso, Douala",
    stars: 4,
    pricePerNight: 55000,
    rating: 4.2,
    ratingLabel: "Bien",
    reviewCount: 229,
    image: "/images/hotel-kribi.jpg",
    imageAlt:
      "Intérieur de chambre d'hôtel boutique avec art africain et éclairage chaleureux à Douala",
    amenities: [
      { icon: Martini, label: "Bar Lounge" },
      { icon: AirVent, label: "Navette gratuite" },
    ],
  },
]

function formatFcfa(value: number) {
  return `${value.toLocaleString("fr-FR")} FCFA`
}

export function HotelResults() {
  return (
    <section aria-label="Résultats de recherche" className="flex-1 space-y-8">
      <ResultsHeader count={127} city="Douala" dates="Du 12 Oct au 18 Oct" guests="2 Adultes" />

      <div className="grid grid-cols-1 gap-6">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>

      <ResultsPagination current={1} total={12} />
    </section>
  )
}

function ResultsHeader({
  count,
  city,
  dates,
  guests,
}: {
  count: number
  city: string
  dates: string
  guests: string
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
          {count} hôtels trouvés à {city}
        </h1>
        <p className="text-sm text-muted-foreground">
          {dates} • {guests}
        </p>
      </div>

      <div className="flex items-center gap-1 rounded-xl bg-muted/60 p-1">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="gap-2 rounded-lg bg-card font-bold text-foreground shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] hover:bg-card"
          aria-pressed="true"
        >
          <List className="size-4" aria-hidden />
          Liste
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="gap-2 rounded-lg text-muted-foreground hover:bg-muted"
          aria-pressed="false"
        >
          <MapIcon className="size-4" aria-hidden />
          Carte
        </Button>

        <span aria-hidden className="mx-2 h-5 w-px bg-border" />

        <Select defaultValue="price-asc">
          <SelectTrigger
            size="sm"
            aria-label="Trier les résultats"
            className="w-[180px] border-0 bg-transparent font-bold shadow-none focus-visible:ring-0"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-asc">Prix: Croissant</SelectItem>
            <SelectItem value="price-desc">Prix: Décroissant</SelectItem>
            <SelectItem value="rating">Mieux notés</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] transition-transform duration-300 hover:translate-x-1 md:flex-row">
      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:w-[320px]">
        <Image
          src={hotel.image}
          alt={hotel.imageAlt}
          fill
          sizes="(min-width: 768px) 320px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Ajouter ${hotel.name} aux favoris`}
          className="absolute right-4 top-4 size-10 rounded-full bg-card/30 text-card backdrop-blur-md hover:bg-card/40 hover:text-secondary"
        >
          <Heart className="size-5" aria-hidden />
        </Button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div
                className="flex gap-0.5 text-accent"
                aria-label={`${hotel.stars} étoiles`}
              >
                {Array.from({ length: hotel.stars }).map((_, index) => (
                  <Star key={index} className="size-4 fill-accent" aria-hidden />
                ))}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
                {hotel.name}
              </h3>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden />
                {hotel.neighborhood}
              </p>
            </div>
            <div className="text-right">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-secondary">
                {formatFcfa(hotel.pricePerNight)}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Par nuit
              </div>
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
            {hotel.amenities.map((amenity) => {
              const Icon = amenity.icon
              return (
                <li
                  key={amenity.label}
                  className={`flex items-center gap-1.5 rounded-md bg-muted/70 px-2 py-1 ${
                    amenity.tone === "primary" ? "text-primary" : ""
                  }`}
                >
                  <Icon className="size-4" aria-hidden />
                  {amenity.label}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className="rounded bg-primary px-2 py-1 text-sm font-bold text-primary-foreground hover:bg-primary">
              {hotel.rating.toFixed(1)}
            </Badge>
            <span className="text-sm font-bold text-foreground">
              {hotel.ratingLabel}
            </span>
            <span className="text-xs text-muted-foreground">
              ({hotel.reviewCount} avis)
            </span>
          </div>
          <Button
            type="button"
            className="rounded-xl bg-primary/10 px-6 py-3 font-bold text-primary hover:bg-primary/15"
          >
            Voir les chambres
          </Button>
        </div>
      </div>
    </article>
  )
}

function ResultsPagination({ current, total }: { current: number; total: number }) {
  const pages = [1, 2, 3]

  return (
    <nav
      aria-label="Pagination des résultats"
      className="flex items-center justify-center gap-2 pt-8"
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Page précédente"
        className="size-10 rounded-xl text-muted-foreground hover:bg-muted"
        disabled={current === 1}
      >
        <ChevronLeft className="size-5" aria-hidden />
      </Button>

      {pages.map((page) => {
        const isActive = page === current
        return (
          <Button
            key={page}
            variant={isActive ? "default" : "ghost"}
            size="icon"
            aria-label={`Page ${page}`}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "size-10 rounded-xl bg-primary font-bold text-primary-foreground hover:bg-primary"
                : "size-10 rounded-xl font-bold text-muted-foreground hover:bg-muted"
            }
          >
            {page}
          </Button>
        )
      })}

      <span className="px-2 text-muted-foreground" aria-hidden>
        …
      </span>

      <Button
        variant="ghost"
        size="icon"
        aria-label={`Page ${total}`}
        className="size-10 rounded-xl font-bold text-muted-foreground hover:bg-muted"
      >
        {total}
      </Button>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Page suivante"
        className="size-10 rounded-xl text-muted-foreground hover:bg-muted"
      >
        <ChevronRight className="size-5" aria-hidden />
      </Button>
    </nav>
  )
}
