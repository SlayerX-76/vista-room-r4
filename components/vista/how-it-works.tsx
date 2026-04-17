type Step = {
  number: string
  title: string
  description: string
  emphasis?: boolean
}

const steps: Step[] = [
  {
    number: "1",
    title: "Choisissez votre destination",
    description:
      "Parcourez des centaines d'hôtels vérifiés dans toutes les régions du Cameroun.",
  },
  {
    number: "2",
    title: "Réservez en un clic",
    description: "Sélectionnez vos dates et confirmez votre chambre instantanément.",
    emphasis: true,
  },
  {
    number: "3",
    title: "Payez via Mobile Money",
    description:
      "Réglez votre séjour en toute sécurité avec Orange Money ou MTN Mobile Money.",
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
      <header className="mb-16 text-center">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Simple &amp; Rapide
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
          Comment ça marche ?
        </h2>
      </header>

      <ol className="grid gap-12 md:grid-cols-3 md:gap-16">
        {steps.map((step) => (
          <li key={step.number} className="flex flex-col items-center text-center">
            <div
              aria-hidden
              className={
                "mb-8 flex size-20 items-center justify-center rounded-full font-[family-name:var(--font-display)] text-3xl font-bold shadow-[0_12px_32px_-4px_rgba(27,107,58,0.18)] " +
                (step.emphasis
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-accent-foreground")
              }
            >
              {step.number}
            </div>
            <h3 className="mb-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
              {step.title}
            </h3>
            <p className="max-w-xs leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
