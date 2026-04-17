"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const roomTypes = [
  { id: "suite-junior", label: "Suite Junior", defaultChecked: true },
  { id: "chambre-luxe", label: "Chambre Luxe", defaultChecked: false },
  { id: "appartement", label: "Appartement", defaultChecked: false },
]

const amenities = [
  { id: "piscine", label: "Piscine", defaultChecked: true },
  { id: "navette", label: "Navette Aéroport", defaultChecked: false },
  { id: "wifi", label: "Wifi Gratuit", defaultChecked: true },
]

const policies = [{ id: "annulation", label: "Annulation Gratuite", defaultChecked: false }]

function formatFcfa(value: number) {
  if (value >= 1000) return `${Math.round(value / 1000)}k`
  return `${value}`
}

export function SearchFilters() {
  const [budget, setBudget] = useState<number[]>([150000])

  return (
    <aside
      aria-label="Filtres de recherche"
      className="w-full shrink-0 space-y-10 md:w-[280px]"
    >
      <div className="space-y-6">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
          Filtres
        </h2>

        {/* Price Range */}
        <FilterGroup title="Budget (FCFA)">
          <div className="flex items-center justify-between">
            <span className="sr-only">Plage de budget</span>
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary hover:bg-primary/10"
            >
              Max {formatFcfa(budget[0] ?? 0)}
            </Badge>
          </div>
          <Slider
            value={budget}
            onValueChange={setBudget}
            min={20000}
            max={500000}
            step={5000}
            aria-label="Budget maximum par nuit en FCFA"
            className="[&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:border-primary"
          />
          <div className="flex justify-between text-xs font-medium text-muted-foreground">
            <span>20k</span>
            <span>500k+</span>
          </div>
        </FilterGroup>

        {/* Stars Rating */}
        <FilterGroup title="Étoiles">
          <ToggleGroup
            type="multiple"
            defaultValue={["4"]}
            aria-label="Filtrer par nombre d'étoiles"
            className="flex flex-wrap justify-start gap-2"
          >
            {["5", "4", "3", "2"].map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={`${value} étoiles`}
                className="rounded-lg border-0 bg-muted px-4 py-2 text-sm font-medium text-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                {value} ★
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FilterGroup>

        {/* Room Type */}
        <FilterGroup title="Type de Chambre">
          <CheckboxList items={roomTypes} name="room-type" />
        </FilterGroup>

        {/* Amenities */}
        <FilterGroup title="Équipements">
          <CheckboxList items={amenities} name="amenities" />
        </FilterGroup>

        {/* Policy */}
        <FilterGroup title="Politique">
          <CheckboxList items={policies} name="policy" />
        </FilterGroup>
      </div>
    </aside>
  )
}

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4">
      <h3 className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
        {title}
      </h3>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function CheckboxList({
  items,
  name,
}: {
  items: { id: string; label: string; defaultChecked: boolean }[]
  name: string
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const inputId = `${name}-${item.id}`
        return (
          <div key={item.id} className="flex items-center gap-3">
            <Checkbox
              id={inputId}
              defaultChecked={item.defaultChecked}
              className="size-5 rounded border-border data-[state=checked]:border-primary data-[state=checked]:bg-primary"
            />
            <Label
              htmlFor={inputId}
              className="cursor-pointer text-sm font-normal text-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Label>
          </div>
        )
      })}
    </div>
  )
}
