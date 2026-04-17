import { BadgeCheck, CalendarDays, Headset, Info, ShieldCheck, ThumbsUp, User } from "lucide-react"
import { Button } from "@/components/ui/button"

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Paiement Sécurisé" },
  { icon: BadgeCheck, label: "Meilleur Prix" },
  { icon: Headset, label: "Support 24/7" },
] as const

export function BookingWidget() {
  return (
    <aside className="w-full md:w-[35%] md:sticky md:top-24">
      <div className="bg-card rounded-2xl shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] p-8 border border-border/60">
        {/* Price + rating */}
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <span className="block text-sm text-muted-foreground uppercase tracking-widest mb-1">
              À partir de
            </span>
            <span className="text-3xl font-[family-name:var(--font-display)] font-extrabold text-secondary">
              145 000 FCFA
            </span>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-primary font-bold justify-end">
              <ThumbsUp className="size-4" aria-hidden="true" />
              <span>9.2</span>
            </div>
            <span className="text-xs text-muted-foreground">Superbe</span>
          </div>
        </div>

        <form className="space-y-4 mb-8" aria-label="Formulaire de réservation">
          {/* Dates */}
          <div>
            <span className="text-xs font-bold text-foreground uppercase mb-2 block">
              Dates du séjour
            </span>
            <button
              type="button"
              className="w-full bg-muted/60 p-4 rounded-xl flex items-center justify-between cursor-pointer border border-transparent hover:border-primary/30 transition-all text-left"
            >
              <span className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase">Check-in</span>
                <span className="text-sm font-bold text-foreground">12 Mai 2024</span>
              </span>
              <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
              <span className="flex flex-col text-right">
                <span className="text-[10px] text-muted-foreground uppercase">Check-out</span>
                <span className="text-sm font-bold text-foreground">19 Mai 2024</span>
              </span>
            </button>
          </div>

          {/* Travelers */}
          <div>
            <span className="text-xs font-bold text-foreground uppercase mb-2 block">Voyageurs</span>
            <button
              type="button"
              className="w-full bg-muted/60 p-4 rounded-xl flex items-center justify-between cursor-pointer border border-transparent hover:border-primary/30 transition-all text-left"
            >
              <span className="text-sm font-bold text-foreground">2 Adultes, 1 Enfant</span>
              <User className="size-5 text-muted-foreground" aria-hidden="true" />
            </button>
          </div>

          {/* Price breakdown */}
          <div className="pt-4 border-t border-border/60 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">145 000 FCFA x 7 nuits</span>
              <span className="font-medium text-foreground">1 015 000 FCFA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxes et frais de service</span>
              <span className="font-medium text-foreground">45 000 FCFA</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-4 text-foreground">
              <span>Total</span>
              <span>1 060 000 FCFA</span>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            className="w-full py-6 rounded-xl font-[family-name:var(--font-display)] font-bold text-lg shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Réserver maintenant
          </Button>
        </form>

        {/* Trust badges */}
        <ul className="flex flex-wrap justify-center gap-6 pt-4">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-1 text-muted-foreground">
              <Icon className="size-6" aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-wide">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Social proof */}
      <div className="mt-6 p-4 bg-primary/5 rounded-xl flex items-start gap-4 border border-primary/10">
        <Info className="size-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-xs text-primary leading-relaxed">
          <span className="font-bold">Dernière minute :</span> 3 voyageurs ont consulté cet hôtel au
          cours de l&apos;heure passée.
        </p>
      </div>
    </aside>
  )
}
