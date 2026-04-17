import { HotelResults } from "@/components/vista/hotel-results"
import { SearchBar } from "@/components/vista/search-bar"
import { SearchFilters } from "@/components/vista/search-filters"
import { SiteFooter } from "@/components/vista/site-footer"
import { SiteHeader } from "@/components/vista/site-header"

export const metadata = {
  title: "Recherche d'hôtels — VistaRoom",
  description:
    "Parcourez des hôtels à travers le Cameroun. Filtrez par budget, étoiles, équipements et politique d'annulation.",
}

export default function SearchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <SearchBar />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 pb-24 md:flex-row md:px-8">
        <SearchFilters />
        <HotelResults />
      </main>

      <SiteFooter />
    </div>
  )
}
