import Image from "next/image"
import Link from "next/link"
import {
  Bed,
  ChevronRight,
  Coffee,
  Heart,
  LayoutGrid,
  Lock,
  MapPin,
  Monitor,
  Square,
  Users,
  Wifi,
  Wind,
  XCircle,
} from "lucide-react"
import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"

export default function RoomDetailPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6 font-medium">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/search?destination=douala" className="hover:text-primary transition-colors">Douala</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="#" className="hover:text-primary transition-colors">Hôtel X</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-foreground font-bold">Chambre Standard</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Image Gallery (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-10 h-[512px] min-h-[400px] rounded-2xl overflow-hidden shadow-sm">
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200"
              alt="Chambre Standard - Lit spacieux et moderne"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="hidden md:block relative group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600"
              alt="Salle de bain moderne"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="hidden md:block relative group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=600"
              alt="Espace salon confortable"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="hidden md:block relative group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600"
              alt="Détails de la literie"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="hidden md:block relative group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1449156001931-82d161c20e0c?auto=format&fit=crop&q=80&w=600"
              alt="Vue de la ville depuis la chambre"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-lg font-medium text-sm hover:bg-white transition-colors shadow-sm flex items-center gap-2">
              <LayoutGrid className="size-4" />
              Voir toutes les photos
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* LEFT COLUMN (65%) */}
          <div className="lg:w-[65%] space-y-10">
            {/* Header & Specs */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground">Chambre Standard</h1>
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground font-bold px-3 py-1 uppercase tracking-wider">
                      Populaire
                    </Badge>
                  </div>
                  <p className="text-muted-foreground flex items-center gap-1">
                    <MapPin className="size-4" />
                    Hôtel X, Centre Ville, Douala
                  </p>
                </div>
                <Button variant="outline" size="icon" className="rounded-full bg-white hover:text-secondary hover:border-secondary transition-colors">
                  <Heart className="size-5" />
                </Button>
              </div>

              {/* Specs Row */}
              <div className="flex flex-wrap gap-4 mt-6">
                {[
                  { icon: Users, label: "2 pers" },
                  { icon: Square, label: "28m²" },
                  { icon: Bed, label: "Lit double" },
                  { icon: ChevronRight, label: "3ème étage", rotated: true },
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 bg-muted/50 px-4 py-3 rounded-xl border border-border/30">
                    <spec.icon className={`size-4 text-primary ${spec.rotated ? 'rotate-90' : ''}`} />
                    <span className="font-medium text-sm">{spec.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold font-display mb-4">Description de la chambre</h2>
              <div className="prose prose-sm text-muted-foreground max-w-none space-y-4">
                <p>
                  Profitez d&apos;un séjour inoubliable dans notre Chambre Standard, conçue pour vous offrir un confort optimal au cœur de Douala. Spacieuse avec ses 28m², elle est décorée avec soin dans des tons chauds et apaisants.
                </p>
                <p>
                  La chambre dispose d&apos;un grand lit double avec un matelas haut de gamme, vous garantissant des nuits réparatrices après une journée de découverte ou de travail. De grandes fenêtres inondent l&apos;espace de lumière naturelle tout en offrant une vue agréable sur la ville.
                </p>
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Amenities Grid */}
            <div>
              <h2 className="text-xl font-bold font-display mb-6">Équipements</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                {[
                  { icon: Wifi, label: "Wi-Fi haut débit gratuit" },
                  { icon: Wind, label: "Climatisation" },
                  { icon: Monitor, label: "TV Écran plat 43\"" },
                  { icon: Square, label: "Espace de travail" },
                  { icon: Coffee, label: "Machine à café" },
                  { icon: Lock, label: "Coffre-fort" },
                ].map((amenity, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <amenity.icon className="size-5 text-primary" />
                    <span className="text-sm text-foreground">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Cancellation Policy Card */}
            <div className="bg-accent/10 rounded-xl p-6 border border-accent/20">
              <div className="flex items-start gap-4">
                <div className="bg-secondary/10 p-2 rounded-full">
                  <XCircle className="size-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-foreground mb-2">Politique d&apos;annulation flexible</h3>
                  <p className="text-sm text-muted-foreground">
                    Annulation gratuite jusqu&apos;à 48h avant votre arrivée. En cas d&apos;annulation tardive ou de non-présentation, la première nuit sera facturée.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (35%) - Sticky Booking Widget */}
          <div className="lg:w-[35%]">
            <div className="sticky top-24 bg-card rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-border/30 p-6">
              <div className="flex items-end gap-2 mb-6">
                <span className="text-3xl font-bold font-display text-foreground">55 000 FCFA</span>
                <span className="text-muted-foreground text-sm mb-1">/ nuit</span>
              </div>

              <div className="border border-border/50 rounded-xl overflow-hidden mb-6">
                <div className="flex border-b border-border/50">
                  <div className="w-1/2 p-3 border-r border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                    <label className="block text-xs font-bold text-foreground uppercase mb-1">Arrivée</label>
                    <div className="text-sm text-muted-foreground">Ajouter une date</div>
                  </div>
                  <div className="w-1/2 p-3 hover:bg-muted/50 transition-colors cursor-pointer">
                    <label className="block text-xs font-bold text-foreground uppercase mb-1">Départ</label>
                    <div className="text-sm text-muted-foreground">Ajouter une date</div>
                  </div>
                </div>
                <div className="p-3 hover:bg-muted/50 transition-colors cursor-pointer flex justify-between items-center">
                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase mb-1">Voyageurs</label>
                    <div className="text-sm text-muted-foreground">1 voyageur</div>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground rotate-90" />
                </div>
              </div>

              <Button className="w-full bg-secondary text-secondary-foreground font-bold py-7 rounded-xl hover:bg-secondary/90 transition-colors shadow-md hover:shadow-lg active:scale-[0.98] flex justify-center items-center gap-2 mb-4">
                Réserver cette chambre
              </Button>
              <p className="text-center text-xs text-muted-foreground mb-6">Aucun montant ne vous sera débité pour le moment</p>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-foreground">
                  <span className="underline decoration-border underline-offset-4">55 000 FCFA x 3 nuits</span>
                  <span>165 000 FCFA</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span className="underline decoration-border underline-offset-4">Frais de service</span>
                  <span>5 000 FCFA</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span className="underline decoration-border underline-offset-4">Taxes de séjour</span>
                  <span>1 500 FCFA</span>
                </div>
                <Separator className="bg-border/50 my-4" />
                <div className="flex justify-between font-bold text-base text-foreground">
                  <span>Total</span>
                  <span>171 500 FCFA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
