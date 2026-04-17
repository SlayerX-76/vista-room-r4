import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = {
  id: number
  label: string
}

const STEPS: Step[] = [
  { id: 1, label: "Vos informations" },
  { id: 2, label: "Paiement" },
  { id: 3, label: "Confirmation" },
]

export function CheckoutStepper({ currentStep = 1 }: { currentStep?: number }) {
  return (
    <nav aria-label="Progression du paiement" className="mb-12 flex justify-center">
      <ol className="flex items-center gap-4">
        {STEPS.map((step, index) => {
          const isActive = step.id === currentStep
          const isComplete = step.id < currentStep
          return (
            <li key={step.id} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                    isActive || isComplete
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {isComplete ? <Check className="h-4 w-4" aria-hidden="true" /> : step.id}
                </span>
                <span
                  className={cn(
                    "font-[family-name:var(--font-display)] text-sm font-semibold",
                    isActive || isComplete ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < STEPS.length - 1 ? (
                <span aria-hidden="true" className="h-[2px] w-12 bg-border" />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
