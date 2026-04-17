import { Calendar, MapPin, Search, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

type SearchField = {
  id: string
  icon: typeof MapPin
  defaultValue: string
  ariaLabel: string
  minWidthClass: string
}

const fields: SearchField[] = [
  {
    id: "destination",
    icon: MapPin,
    defaultValue: "Douala, Cameroun",
    ariaLabel: "Destination",
    minWidthClass: "min-w-[200px]",
  },
  {
    id: "dates",
    icon: Calendar,
    defaultValue: "12 Oct - 18 Oct",
    ariaLabel: "Dates du séjour",
    minWidthClass: "min-w-[200px]",
  },
  {
    id: "travelers",
    icon: Users,
    defaultValue: "2 Adultes, 1 Chambre",
    ariaLabel: "Voyageurs et chambres",
    minWidthClass: "min-w-[150px]",
  },
]

export function SearchBar() {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-12 pt-24 md:px-8">
      <form
        role="search"
        aria-label="Rechercher un hôtel"
        className="flex flex-wrap items-center gap-4 rounded-2xl bg-card p-4 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] md:flex-nowrap"
      >
        {fields.map(({ id, icon: Icon, defaultValue, ariaLabel, minWidthClass }) => (
          <InputGroup
            key={id}
            className={`flex-1 ${minWidthClass} bg-muted/60`}
          >
            <InputGroupAddon>
              <Icon className="size-4 text-primary" aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              id={id}
              type="text"
              defaultValue={defaultValue}
              aria-label={ariaLabel}
              className="bg-transparent text-sm font-medium"
            />
          </InputGroup>
        ))}

        <Button
          type="submit"
          size="lg"
          className="h-[52px] gap-2 rounded-xl bg-secondary px-8 font-semibold text-secondary-foreground shadow-[0_12px_32px_-4px_rgba(192,57,43,0.35)] hover:bg-secondary/90"
        >
          <Search className="size-4" aria-hidden />
          Rechercher
        </Button>
      </form>
    </header>
  )
}
