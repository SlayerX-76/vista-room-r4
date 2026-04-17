import Image from "next/image"
import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section className="px-6 pb-24 md:px-8">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between overflow-hidden rounded-[32px] bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
        <div className="relative z-10 md:w-2/3">
          <span className="mb-6 inline-block rounded-full bg-secondary px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
            Offre Spéciale
          </span>
          <h2 className="mb-4 text-balance font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight md:text-5xl">
            Célébrez la Fête Nationale
          </h2>
          <p className="mb-8 max-w-md text-lg leading-relaxed text-primary-foreground/85">
            Profitez de -25% sur toutes vos réservations dans les 10 régions du pays. Vivez
            l&apos;unité dans le luxe.
          </p>
          <Button
            size="lg"
            className="rounded-xl bg-background px-8 text-primary shadow-[0_12px_32px_-4px_rgba(0,0,0,0.2)] hover:bg-muted"
          >
            Réserver maintenant
          </Button>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 overflow-hidden md:block"
        >
          <Image
            src="/images/promo-hotel-lobby.jpg"
            alt=""
            fill
            sizes="33vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
        </div>
      </div>
    </section>
  )
}
