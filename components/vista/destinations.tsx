import Image from "next/image"
import Link from "next/link"

type Destination = {
  name: string
  hotels: string
  image: string
  alt: string
}

const destinations: Destination[] = [
  {
    name: "Yaoundé",
    hotels: "142 Hôtels",
    image: "/images/destination-yaounde.jpg",
    alt: "Panoramic cityscape of Yaoundé at dusk with hilly green terrain",
  },
  {
    name: "Douala",
    hotels: "185 Hôtels",
    image: "/images/destination-douala.jpg",
    alt: "Bustling Douala port area with cargo ships under tropical sun",
  },
  {
    name: "Kribi",
    hotels: "64 Hôtels",
    image: "/images/destination-kribi.jpg",
    alt: "Pristine white sand beach in Kribi with palm trees and azure water",
  },
]

export function Destinations() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
      <header className="mb-12 flex items-end justify-between gap-6">
        <div>
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Exploration
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
            Villes Phares du Cameroun
          </h2>
        </div>
        <Link
          href="#"
          className="text-sm font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:decoration-primary"
        >
          Voir tout
        </Link>
      </header>

      <ul className="grid gap-6 md:grid-cols-3">
        {destinations.map((destination) => (
          <li key={destination.name}>
            <Link
              href="#"
              className="group relative block h-[400px] overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Image
                src={destination.image}
                alt={destination.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 text-primary-foreground">
                <h3 className="mb-2 font-[family-name:var(--font-display)] text-2xl font-bold">
                  {destination.name}
                </h3>
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                  {destination.hotels}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
