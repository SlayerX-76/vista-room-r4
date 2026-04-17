import Image from "next/image"
import { Filter, ListFilter, Star, MapPin } from "lucide-react"
import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { AccountSidebar } from "@/components/vista/account-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

const favorites = [
  {
    id: 1,
    title: "The Emerald Cove",
    location: "Bali, Indonesia",
    price: 350,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    tag: "Top Rated",
  },
  {
    id: 2,
    title: "Alpine Retreat Lodge",
    location: "Swiss Alps, Switzerland",
    price: 280,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Metropolis Grand",
    location: "Tokyo, Japan",
    price: 420,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
  },
]

export default function FavoritesPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row">
          <AccountSidebar activeHref="/account/favorites" />

          <div className="flex-1">
            <header className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Mes favoris</h2>
                <p className="mt-2 text-muted-foreground">Vous avez enregistré {favorites.length} établissements dans vos favoris.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filtrer
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <ListFilter className="h-4 w-4" />
                  Trier par
                </Button>
              </div>
            </header>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-border/40 shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 rounded-full bg-white/90 p-2 text-secondary shadow-sm backdrop-blur-sm transition-colors hover:bg-white">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                    {item.tag && (
                      <div className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow-sm">
                        {item.tag}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="line-clamp-1 font-display text-lg font-bold text-foreground">{item.title}</h3>
                      <div className="flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        {item.rating}
                      </div>
                    </div>
                    <p className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {item.location}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4">
                      <div>
                        <span className="text-xs text-muted-foreground">À partir de</span>
                        <div className="font-display text-lg font-bold text-foreground">
                          ${item.price}
                          <span className="text-sm font-normal text-muted-foreground">/nuit</span>
                        </div>
                      </div>
                      <Button variant="link" className="h-auto p-0 text-sm font-bold text-secondary hover:text-secondary/80">
                        Retirer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
