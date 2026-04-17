import Image from "next/image"
import { Lock, MapPin, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"

type LineItem = {
  label: string
  amount: string
}

const LINE_ITEMS: LineItem[] = [
  { label: "2 nuits (Jan 12 - Jan 14)", amount: "170,000 XAF" },
  { label: "Petit-déjeuner (x2)", amount: "17,000 XAF" },
  { label: "Taxes de séjour", amount: "5,000 XAF" },
]

export function OrderSummary() {
  return (
    <aside aria-label="Récapitulatif de la commande" className="sticky top-24 space-y-6">
      <article className="overflow-hidden rounded-2xl border border-border/40 bg-card shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]">
        <div className="relative h-48 w-full">
          <Image
            src="/images/hotel-bafoussam.jpg"
            alt="Suite royale avec vue sur le paysage verdoyant et décoration camerounaise"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
          <span className="absolute bottom-4 left-4 rounded-lg bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-md">
            Suite Royale
          </span>
        </div>

        <div className="space-y-6 p-6">
          <header>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
              Hôtel de la Falaise
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Douala, Cameroun
            </p>
          </header>

          <ul className="space-y-3 border-y border-border/60 py-4">
            {LINE_ITEMS.map((item) => (
              <li key={item.label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-bold text-foreground">{item.amount}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">Total</span>
            <div className="text-right">
              <span className="block font-[family-name:var(--font-display)] text-2xl font-extrabold text-secondary">
                192,000 XAF
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">TVA incluse</span>
            </div>
          </div>

          <Button
            variant="secondary"
            size="lg"
            className="h-14 w-full gap-3 rounded-2xl text-base font-bold shadow-lg shadow-secondary/20 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Lock className="h-5 w-5" aria-hidden="true" />
            Payer 192,000 XAF
          </Button>

          <p className="px-4 text-center text-[10px] text-muted-foreground">
            {
              "En cliquant sur \"Payer\", vous acceptez nos conditions générales de vente et notre politique de confidentialité."
            }
          </p>
        </div>
      </article>

      <div className="flex items-center gap-4 rounded-2xl border-l-4 border-accent bg-muted/60 p-6">
        <ShieldCheck className="h-8 w-8 flex-shrink-0 text-secondary" aria-hidden="true" />
        <div>
          <h4 className="text-sm font-bold text-foreground">Paiement 100% Sécurisé</h4>
          <p className="text-xs text-muted-foreground">Cryptage SSL 256 bits conforme aux normes bancaires.</p>
        </div>
      </div>
    </aside>
  )
}
