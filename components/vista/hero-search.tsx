"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Calendar, CalendarDays, MapPin, Search, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const searchFields = [
  {
    id: "destination",
    label: "Destination",
    icon: MapPin,
    placeholder: "Où allez-vous ?",
    type: "text",
  },
  {
    id: "check-in",
    label: "Arrivée",
    icon: Calendar,
    placeholder: "Date",
    type: "text",
  },
  {
    id: "check-out",
    label: "Départ",
    icon: CalendarDays,
    placeholder: "Date",
    type: "text",
  },
  {
    id: "travelers",
    label: "Voyageurs",
    icon: Users,
    placeholder: "2 Voyageurs",
    type: "text",
  },
]

export function HeroSearch() {
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/search")
  }

  return (
    <section className="relative flex min-h-[780px] w-full items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-mount-cameroon.jpg"
          alt="Mount Cameroon shrouded in mist with lush equatorial greenery"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/80"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 text-center md:px-8">
        <h1 className="mb-10 text-balance font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[1.05] tracking-tight text-primary-foreground md:text-7xl">
          Votre hôtel idéal, partout au Cameroun
        </h1>

        <form
          role="search"
          aria-label="Rechercher un hôtel"
          onSubmit={handleSubmit}
          className="flex w-full flex-col items-stretch gap-4 rounded-2xl bg-card p-4 text-left shadow-[0_24px_48px_-12px_rgba(27,107,58,0.25)] md:flex-row md:items-end md:p-6"
        >
          {searchFields.map(({ id, label, icon: Icon, placeholder, type }) => (
            <Field key={id} className="flex-1">
              <FieldLabel
                htmlFor={id}
                className="ml-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
              >
                {label}
              </FieldLabel>
              <InputGroup className="bg-muted/60">
                <InputGroupAddon>
                  <Icon className="size-4 text-primary" aria-hidden />
                </InputGroupAddon>
                <InputGroupInput
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  className="bg-transparent text-sm font-medium"
                />
              </InputGroup>
            </Field>
          ))}

          <Button
            type="submit"
            size="lg"
            className="h-[52px] gap-2 rounded-xl bg-secondary px-8 font-semibold text-secondary-foreground shadow-[0_12px_32px_-4px_rgba(192,57,43,0.35)] hover:bg-secondary/90"
          >
            <Search className="size-5" aria-hidden />
            Rechercher
          </Button>
        </form>
      </div>
    </section>
  )
}
