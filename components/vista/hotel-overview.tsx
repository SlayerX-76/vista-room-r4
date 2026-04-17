import Image from "next/image"
import {
  AirVent,
  Bed,
  Car,
  Check,
  Dumbbell,
  MapPin,
  Plane,
  Ruler,
  Sparkles,
  Star,
  UtensilsCrossed,
  Waves,
  Wifi,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const TABS = [
  { id: "overview", label: "Vue d'ensemble" },
  { id: "rooms", label: "Chambres" },
  { id: "reviews", label: "Avis (124)" },
  { id: "location", label: "Emplacement" },
] as const

const HIGHLIGHTS = [
  { icon: Waves, title: "Accès Plage", body: "Accès direct à une plage privée de sable blanc." },
  { icon: Sparkles, title: "Spa Premium", body: "Soins inspirés des rituels ancestraux locaux." },
  { icon: UtensilsCrossed, title: "Haute Cuisine", body: "3 restaurants gastronomiques étoilés." },
] as const

const AMENITIES = [
  { icon: Wifi, label: "Wi-Fi gratuit" },
  { icon: Waves, label: "Piscine extérieure" },
  { icon: AirVent, label: "Climatisation" },
  { icon: Dumbbell, label: "Salle de sport" },
  { icon: Car, label: "Parking gratuit" },
  { icon: Plane, label: "Navette aéroport" },
] as const

type Room = {
  name: string
  price: string
  image: string
  imageAlt: string
  size: string
  bed: string
  perks: string[]
}

const ROOMS: Room[] = [
  {
    name: "Suite Junior Vue Forêt",
    price: "145 000 FCFA",
    image: "/images/hotel-bafoussam.jpg",
    imageAlt: "Chambre deluxe avec accents en bois chaud, lit king size et linge premium",
    size: "45 m²",
    bed: "1 lit King Size",
    perks: ["Petit-déjeuner inclus", "Annulation gratuite"],
  },
  {
    name: "Suite Executive Vue Océan",
    price: "210 000 FCFA",
    image: "/images/room-ocean-suite.jpg",
    imageAlt: "Suite de luxe avec vue panoramique sur l'océan et balcon privé surplombant la côte",
    size: "65 m²",
    bed: "1 lit King Size Extra",
    perks: ["Petit-déjeuner inclus", "Accès Lounge VIP"],
  },
]

export function HotelOverview() {
  return (
    <div className="w-full md:w-[65%]">
      {/* Title block */}
      <div className="mb-8">
        <div className="flex items-center gap-1 text-accent mb-4" aria-label="Classement 5 étoiles">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-current" aria-hidden="true" />
          ))}
          <span className="text-muted-foreground text-sm font-medium ml-2 uppercase tracking-widest">
            Resort de luxe 5 étoiles
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-display)] font-extrabold tracking-tight text-foreground mb-2 text-balance">
          The Ocean View Resort
        </h1>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="size-5 text-primary" aria-hidden="true" />
          <span className="italic">Km 12, Route de Lobé, Kribi, Cameroun</span>
        </div>
      </div>

      {/* Tabs */}
      <nav
        aria-label="Sections de l'hôtel"
        className="flex gap-10 border-b border-border mb-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((tab, i) => {
          const active = i === 0
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "pb-4 text-primary font-bold border-b-2 border-primary whitespace-nowrap"
                  : "pb-4 text-muted-foreground font-medium hover:text-primary transition-colors whitespace-nowrap"
              }
            >
              {tab.label}
            </button>
          )
        })}
      </nav>

      {/* Tab content */}
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold text-foreground mb-4">
            À propos de l&apos;établissement
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {
              "Nichée au cœur d'un écrin de verdure luxuriante et bordée par les eaux cristallines de l'océan Atlantique, The Ocean View Resort redéfinit le luxe équatorial. Notre établissement marie l'architecture traditionnelle camerounaise au confort moderne le plus sophistiqué. Chaque détail a été pensé pour offrir une expérience sensorielle unique, entre les arômes des forêts de la Lobé et la brise marine rafraîchissante."
            }
          </p>
        </section>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="p-6 bg-muted/60 rounded-2xl flex flex-col items-center text-center">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Icon className="size-6" aria-hidden="true" />
              </div>
              <h3 className="font-bold mb-1 text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <section>
          <h3 className="text-xl font-[family-name:var(--font-display)] font-bold text-foreground mb-6">
            Équipements populaires
          </h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
            {AMENITIES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <span className="text-muted-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Rooms */}
        <section className="pt-8">
          <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold text-foreground mb-8">
            Chambres disponibles
          </h2>
          <div className="space-y-6">
            {ROOMS.map((room) => (
              <article
                key={room.name}
                className="bg-card rounded-2xl overflow-hidden flex flex-col sm:flex-row border border-border/60 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]"
              >
                <div className="relative w-full sm:w-64 h-48 sm:h-auto shrink-0">
                  <Image
                    src={room.image || "/placeholder.svg"}
                    alt={room.imageAlt}
                    fill
                    sizes="(min-width: 640px) 16rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h4 className="text-xl font-bold text-foreground">{room.name}</h4>
                      <span className="text-primary font-bold whitespace-nowrap">
                        {room.price}{" "}
                        <span className="text-xs text-muted-foreground font-normal">/nuit</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mb-4">
                      <span className="inline-flex items-center gap-1">
                        <Ruler className="size-4" aria-hidden="true" /> {room.size}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bed className="size-4" aria-hidden="true" /> {room.bed}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                    <ul className="text-xs space-y-1 text-primary">
                      {room.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-1">
                          <Check className="size-4" aria-hidden="true" />
                          {perk}
                        </li>
                      ))}
                    </ul>
                    <Button variant="secondary" size="sm" className="font-semibold">
                      Sélectionner
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
