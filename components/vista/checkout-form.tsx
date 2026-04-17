"use client"

import { useState } from "react"
import { CreditCard, Info, PlusCircle, Plane, User, Utensils, Wallet } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

type ExtraOption = {
  id: string
  icon: typeof Utensils
  title: string
  description: string
  price: string
  defaultChecked?: boolean
}

const EXTRAS: ExtraOption[] = [
  {
    id: "breakfast",
    icon: Utensils,
    title: "Petit-déjeuner Buffet",
    description: "Saveurs locales et internationales chaque matin.",
    price: "+8,500 XAF / jour",
    defaultChecked: true,
  },
  {
    id: "shuttle",
    icon: Plane,
    title: "Transfert Aéroport",
    description: "Accueil VIP à l'arrivée (Douala/Yaoundé).",
    price: "+15,000 XAF / trajet",
  },
]

type PaymentMethod = "mobile" | "card" | "paypal"

export function CheckoutForm() {
  const [method, setMethod] = useState<PaymentMethod>("mobile")

  return (
    <div className="space-y-12">
      <SectionContact />
      <SectionExtras />
      <SectionPayment method={method} onMethodChange={setMethod} />
    </div>
  )
}

function SectionHeading({
  icon: Icon,
  children,
}: {
  icon: typeof User
  children: React.ReactNode
}) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
      {children}
    </h2>
  )
}

function SectionContact() {
  return (
    <section aria-labelledby="contact-heading">
      <h2
        id="contact-heading"
        className="mb-6 flex items-center gap-3 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground"
      >
        <User className="h-6 w-6 text-primary" aria-hidden="true" />
        Informations de contact
      </h2>
      <div className="rounded-2xl bg-muted/60 p-8">
        <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="first-name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Prénom
            </FieldLabel>
            <Input
              id="first-name"
              placeholder="Ex: Samuel"
              className="h-12 rounded-xl border-0 bg-card focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="last-name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Nom
            </FieldLabel>
            <Input
              id="last-name"
              placeholder="Ex: Eto'o"
              className="h-12 rounded-xl border-0 bg-card focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Email
            </FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="samuel.etoo@example.cm"
              className="h-12 rounded-xl border-0 bg-card focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Téléphone
            </FieldLabel>
            <InputGroup className="h-12 rounded-xl border-0 bg-card">
              <InputGroupAddon className="rounded-l-xl bg-primary/10 px-4 font-bold text-primary">
                +237
              </InputGroupAddon>
              <InputGroupInput id="phone" type="tel" placeholder="6XX XXX XXX" />
            </InputGroup>
          </Field>
        </FieldGroup>
      </div>
    </section>
  )
}

function SectionExtras() {
  return (
    <section aria-labelledby="extras-heading">
      <h2
        id="extras-heading"
        className="mb-6 flex items-center gap-3 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground"
      >
        <PlusCircle className="h-6 w-6 text-primary" aria-hidden="true" />
        Options Supplémentaires
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {EXTRAS.map((extra) => {
          const Icon = extra.icon
          return (
            <label
              key={extra.id}
              htmlFor={`extra-${extra.id}`}
              className="group relative block cursor-pointer rounded-2xl border-2 border-transparent bg-muted/60 p-6 transition-all hover:border-primary/20 has-[:checked]:border-primary/30"
            >
              <Checkbox
                id={`extra-${extra.id}`}
                defaultChecked={extra.defaultChecked}
                className="absolute right-4 top-4 h-5 w-5 rounded-full"
              />
              <div className="flex gap-4 pr-10">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{extra.title}</h3>
                  <p className="text-sm text-muted-foreground">{extra.description}</p>
                  <span className="mt-2 block text-sm font-bold text-secondary">{extra.price}</span>
                </div>
              </div>
            </label>
          )
        })}
      </div>
    </section>
  )
}

type OperatorOption = {
  id: "mtn" | "orange"
  label: string
  badgeClass: string
}

const OPERATORS: OperatorOption[] = [
  { id: "mtn", label: "MTN MoMo", badgeClass: "bg-yellow-400 text-black" },
  { id: "orange", label: "Orange Money", badgeClass: "bg-orange-500 text-white" },
]

function SectionPayment({
  method,
  onMethodChange,
}: {
  method: PaymentMethod
  onMethodChange: (method: PaymentMethod) => void
}) {
  const [operator, setOperator] = useState<OperatorOption["id"]>("mtn")

  return (
    <section aria-labelledby="payment-heading">
      <h2
        id="payment-heading"
        className="mb-6 flex items-center gap-3 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground"
      >
        <Wallet className="h-6 w-6 text-primary" aria-hidden="true" />
        Méthode de Paiement
      </h2>
      <div className="space-y-8 rounded-2xl bg-muted/60 p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Type de paiement">
          <MethodTile
            active={method === "mobile"}
            onSelect={() => onMethodChange("mobile")}
            label="Mobile Money"
            icon={
              <div className="flex gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-400 text-[10px] font-bold text-black">
                  MTN
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-[10px] font-bold text-white">
                  OR
                </span>
              </div>
            }
          />
          <MethodTile
            active={method === "card"}
            onSelect={() => onMethodChange("card")}
            label="Carte Bancaire"
            icon={<CreditCard className="h-7 w-7" aria-hidden="true" />}
          />
          <MethodTile
            active={method === "paypal"}
            onSelect={() => onMethodChange("paypal")}
            label="PayPal"
            icon={<Wallet className="h-7 w-7" aria-hidden="true" />}
          />
        </div>

        {method === "mobile" ? (
          <div className="space-y-6 border-t border-border/60 pt-6">
            <RadioGroup
              value={operator}
              onValueChange={(value) => setOperator(value as OperatorOption["id"])}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {OPERATORS.map((op) => (
                <Label
                  key={op.id}
                  htmlFor={`op-${op.id}`}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border-2 bg-card p-4 transition-all",
                    operator === op.id ? "border-primary bg-primary/5" : "border-transparent",
                  )}
                >
                  <RadioGroupItem id={`op-${op.id}`} value={op.id} className="sr-only" />
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold",
                      op.badgeClass,
                    )}
                    aria-hidden="true"
                  >
                    {op.id === "mtn" ? "MTN" : "OR"}
                  </span>
                  <span className="font-bold text-foreground">{op.label}</span>
                </Label>
              ))}
            </RadioGroup>

            <Field>
              <FieldLabel htmlFor="momo-number" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Numéro Mobile Money
              </FieldLabel>
              <InputGroup className="h-14 rounded-xl border-0 bg-card">
                <InputGroupAddon className="rounded-l-xl bg-primary/10 px-4 font-bold text-primary">
                  +237
                </InputGroupAddon>
                <InputGroupInput
                  id="momo-number"
                  type="tel"
                  placeholder="6XX XXX XXX"
                  className="font-mono text-lg tracking-widest"
                />
              </InputGroup>
            </Field>

            <div className="flex gap-3 rounded-xl border border-primary/10 bg-primary/5 p-4">
              <Info className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Après avoir cliqué sur payer, vous recevrez une demande de confirmation sur votre téléphone. Saisissez
                votre code PIN secret pour valider la transaction.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function MethodTile({
  active,
  onSelect,
  label,
  icon,
}: {
  active: boolean
  onSelect: () => void
  label: string
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onSelect}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border bg-card p-4 transition-all",
        active
          ? "border-2 border-primary text-primary shadow-sm"
          : "border-border text-muted-foreground opacity-60 hover:opacity-100",
      )}
    >
      {icon}
      <span className="text-xs font-bold">{label}</span>
    </button>
  )
}
