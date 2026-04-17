import { Headphones, ShieldCheck, Smartphone, Zap } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type TrustItem = { icon: LucideIcon; label: string }

const trust: TrustItem[] = [
  { icon: Zap, label: "Réservation instantanée" },
  { icon: Smartphone, label: "Mobile Money" },
  { icon: ShieldCheck, label: "Sécurité Garantie" },
  { icon: Headphones, label: "Support 24/7 Local" },
]

export function TrustBar() {
  return (
    <section className="bg-muted/60 px-6 py-12 md:px-8">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {trust.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-4">
            <div
              aria-hidden
              className="flex size-12 items-center justify-center rounded-full bg-card text-primary shadow-[0_12px_32px_-4px_rgba(27,107,58,0.12)]"
            >
              <Icon className="size-5" />
            </div>
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold leading-tight">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
