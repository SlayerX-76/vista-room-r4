"use client"

import Image from "next/image"
import { useState } from "react"
import {
  CalendarDays,
  FileText,
  Wifi,
  Waves,
  UtensilsCrossed,
  Luggage,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type BookingStatus = "upcoming" | "pending" | "ongoing" | "past"

type Booking = {
  id: string
  hotel: string
  image: string
  imageAlt: string
  dates: string
  travelers: string
  badge?: string
  status: BookingStatus
  amenities?: Array<{ icon: React.ComponentType<{ className?: string }>; label: string }>
}

const bookings: Booking[] = [
  {
    id: "b-001",
    hotel: "Le Phare du Kribi",
    image: "/images/hotel-kribi.jpg",
    imageAlt: "Luxury boutique hotel suite terrace overlooking Kribi beach at dawn",
    dates: "14 Juin — 21 Juin 2024",
    travelers: "2 Adultes",
    badge: "Premium Stay",
    status: "upcoming",
    amenities: [
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Waves, label: "Piscine" },
      { icon: UtensilsCrossed, label: "Restaurant" },
    ],
  },
  {
    id: "b-002",
    hotel: "Buea Mountain Lodge",
    image: "/images/hero-mount-cameroon.jpg",
    imageAlt: "Eco-lodge in Mount Cameroon foothills surrounded by lush tropical greenery",
    dates: "05 Juillet — 08 Juillet 2024",
    travelers: "1 Voyageur",
    status: "pending",
  },
]

const tabs: Array<{ value: "upcoming" | "ongoing" | "past"; label: string }> = [
  { value: "upcoming", label: "À venir" },
  { value: "ongoing", label: "En cours" },
  { value: "past", label: "Passées" },
]

export function BookingsList() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "ongoing" | "past">("upcoming")

  const visibleBookings = bookings.filter((b) =>
    activeTab === "upcoming" ? b.status === "upcoming" || b.status === "pending" : b.status === activeTab,
  )

  return (
    <section className="flex-grow">
      <header className="mb-10">
        <h1 className="mb-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-balance text-foreground">
          Mes réservations
        </h1>
        <p className="max-w-lg text-muted-foreground">
          Gérez vos séjours et découvrez les détails de vos prochaines aventures dans le triangle national.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Filtrer les réservations"
        className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-muted/60 p-1.5"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "rounded-xl px-6 py-2.5 text-sm transition-colors",
                isActive
                  ? "bg-card font-bold text-primary shadow-sm"
                  : "font-medium text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {visibleBookings.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="flex flex-col gap-6">
          {visibleBookings.map((booking) => (
            <li key={booking.id}>
              <BookingCard booking={booking} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function BookingCard({ booking }: { booking: Booking }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-card shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] transition-shadow hover:shadow-lg md:flex-row">
      <div className="relative h-48 w-full overflow-hidden md:h-auto md:w-64 md:flex-shrink-0">
        <Image
          src={booking.image || "/placeholder.svg"}
          alt={booking.imageAlt}
          fill
          sizes="(min-width: 768px) 256px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {booking.badge ? (
          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-primary/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground backdrop-blur-md">
              {booking.badge}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-grow flex-col justify-between p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <h3 className="mb-1 font-[family-name:var(--font-display)] text-xl font-bold">{booking.hotel}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{booking.dates}</span>
              <span className="h-1 w-1 rounded-full bg-border" aria-hidden="true" />
              <span>{booking.travelers}</span>
            </div>
          </div>
          <StatusPill status={booking.status} />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {booking.status === "upcoming" ? (
            <div className="flex -space-x-2 overflow-hidden" aria-label="Équipements inclus">
              {booking.amenities?.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  title={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-muted"
                >
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs font-medium italic text-accent-foreground">Confirmation attendue sous 24h</p>
          )}

          <div className="flex items-center gap-3">
            {booking.status === "upcoming" ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-muted-foreground hover:text-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Détails
                </Button>
                <Button variant="secondary" size="sm" className="font-bold shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]">
                  Télécharger
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="link"
                  size="sm"
                  className="font-semibold text-secondary decoration-2 underline-offset-4 hover:underline"
                >
                  Annuler la demande
                </Button>
                <Button variant="outline" size="sm" className="font-bold bg-transparent">
                  Voir détails
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function StatusPill({ status }: { status: BookingStatus }) {
  if (status === "upcoming") {
    return (
      <span className="inline-flex items-center self-start rounded-lg border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        À venir
      </span>
    )
  }
  if (status === "pending") {
    return (
      <span className="inline-flex items-center self-start rounded-lg border border-accent/30 bg-accent/20 px-3 py-1 text-xs font-bold text-accent-foreground">
        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        En attente
      </span>
    )
  }
  if (status === "ongoing") {
    return (
      <span className="inline-flex items-center self-start rounded-lg border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
        En cours
      </span>
    )
  }
  return (
    <span className="inline-flex items-center self-start rounded-lg border border-border bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-muted-foreground" aria-hidden="true" />
      Passée
    </span>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-border/60 bg-muted/40 py-24 text-center">
      <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-muted">
        <Luggage className="h-12 w-12 text-primary/40" aria-hidden="true" />
      </div>
      <h3 className="mb-2 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
        Aucune réservation à venir
      </h3>
      <p className="mb-8 max-w-sm text-muted-foreground">
        Votre valise semble un peu légère. Explorez nos destinations pour planifier votre prochain voyage.
      </p>
      <Button className="font-bold shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]">
        Explorer les destinations
      </Button>
    </div>
  )
}
