"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Eye, EyeOff, Hotel, Lock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="w-full max-w-[480px] mx-auto">
      {/* Logo & Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary text-primary-foreground mb-6 shadow-sm border border-border/40">
          <Hotel className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight text-balance">
          Bon retour !
        </h1>
        <p className="text-muted-foreground text-base">Connectez-vous pour gérer vos réservations</p>
      </div>

      {/* Form */}
      <form action="#" method="POST" className="space-y-6">
        <Field>
          <FieldLabel htmlFor="email" className="text-sm font-semibold text-foreground">
            Adresse e-mail
          </FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <Mail className="h-4 w-4" aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="nom@exemple.com"
            />
          </InputGroup>
        </Field>

        <Field>
          <FieldLabel htmlFor="password" className="text-sm font-semibold text-foreground">
            Mot de passe
          </FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <Lock className="h-4 w-4" aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="••••••••"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                type="button"
                size="icon-xs"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Field>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <Checkbox id="remember-me" name="remember-me" />
            <label
              htmlFor="remember-me"
              className="text-sm font-medium text-muted-foreground cursor-pointer select-none"
            >
              Se souvenir de moi
            </label>
          </div>
          <Link
            href="#"
            className="text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors"
          >
            Mot de passe oublié&nbsp;?
          </Link>
        </div>

        <Button type="submit" className="w-full h-14 text-base font-bold gap-2" size="lg">
          <span>Se connecter</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>

      {/* Divider */}
      <div className="mt-8 mb-6 relative">
        <div aria-hidden="true" className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border/60" />
        </div>
        <div className="relative flex justify-center text-sm font-medium">
          <span className="px-4 bg-background text-muted-foreground">— ou continuer avec —</span>
        </div>
      </div>

      {/* Social Logins */}
      <div className="grid grid-cols-2 gap-4">
        <Button type="button" variant="outline" className="h-12 gap-2 bg-card">
          <GoogleIcon className="h-5 w-5" />
          <span className="text-sm font-semibold">Google</span>
        </Button>
        <Button type="button" variant="outline" className="h-12 gap-2 bg-card">
          <FacebookIcon className="h-5 w-5" />
          <span className="text-sm font-semibold">Facebook</span>
        </Button>
      </div>

      <p className="mt-10 text-center text-sm text-muted-foreground font-medium">
        Pas encore de compte&nbsp;?
        <Link href="#" className="font-semibold text-primary hover:text-primary/80 transition-colors ml-1">
          S&apos;inscrire
        </Link>
      </p>
    </div>
  )
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.5 14.7 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12s4.2 9.5 9.4 9.5c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12z"
      />
    </svg>
  )
}
