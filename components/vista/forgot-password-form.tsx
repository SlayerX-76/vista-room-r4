"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowLeft, CheckCircle2, Lock, Mail, Timer } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (!sent || cooldown <= 0) return
    const id = window.setTimeout(() => setCooldown((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [sent, cooldown])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    setCooldown(60)
  }

  function handleResend() {
    if (cooldown > 0) return
    setCooldown(60)
  }

  return (
    <div className="w-full max-w-[440px] overflow-hidden rounded-xl border border-border/60 bg-card shadow-lg">
      <div className="h-2 w-full bg-primary" aria-hidden="true" />

      <div className="p-8">
        <Link
          href="/login"
          aria-label="Retour à la connexion"
          className="group mb-6 inline-flex items-center text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          <span className="text-sm font-medium">Retour</span>
        </Link>

        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Lock className="h-16 w-16" strokeWidth={1.75} aria-hidden="true" fill="currentColor" />
          </div>
        </div>

        <div className="mb-8 text-center">
          <h1 className="mb-3 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground text-balance">
            Mot de passe oublié ?
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            Ne vous inquiétez pas, cela arrive à tout le monde. Entrez l&apos;adresse e-mail associée à votre compte et
            nous vous enverrons un lien pour le réinitialiser.
          </p>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <Field>
              <FieldLabel htmlFor="email" className="text-sm font-semibold text-foreground">
                Adresse e-mail
              </FieldLabel>
              <InputGroup>
                <InputGroupAddon align="inline-start" className="text-muted-foreground">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </InputGroup>
            </Field>

            <Button type="submit" size="lg" className="h-12 w-full text-sm font-semibold">
              Envoyer le lien de réinitialisation
            </Button>
          </form>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-border/60 bg-muted/60 p-6 text-center"
          >
            <div className="mb-4 flex justify-center">
              <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" fill="currentColor" strokeWidth={1.5} />
            </div>
            <h2 className="mb-2 font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
              Email envoyé !
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Vérifiez votre boîte de réception. Un lien de réinitialisation a été envoyé à{" "}
              <strong className="font-semibold text-foreground">{email || "vous@exemple.com"}</strong>.
            </p>
            {cooldown > 0 ? (
              <div className="flex items-center justify-center gap-1 text-xs font-medium text-muted-foreground">
                <Timer className="h-4 w-4" aria-hidden="true" />
                <span>Renvoyer dans {cooldown}s</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
              >
                Renvoyer le lien
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
