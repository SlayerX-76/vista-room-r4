"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import {
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  ReceiptText,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const CONFIRMATION_CODE = "RES-2025-XKTZ"

export function BookingConfirmation() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONFIRMATION_CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // noop
    }
  }

  return (
    <main className="flex flex-grow items-center justify-center px-6 py-12">
      <div className="flex w-full max-w-2xl flex-col items-center">
        {/* Success Header */}
        <div className="mb-10 text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/15">
            <CheckCircle2 className="h-12 w-12 text-primary" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <h1 className="mb-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-primary text-balance md:text-5xl">
            Réservation confirmée !
          </h1>
          <p className="font-medium text-muted-foreground text-pretty">
            Préparez vos valises, votre aventure camerounaise commence bientôt.
          </p>
        </div>

        {/* Ref Card */}
        <div className="mb-6 flex w-full flex-col items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)] md:flex-row">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground/80">
              Code de confirmation
            </span>
            <div className="mt-1 flex items-center gap-3">
              <span className="font-[family-name:var(--font-display)] text-xl font-extrabold text-foreground md:text-2xl">
                {CONFIRMATION_CODE}
              </span>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={handleCopy}
                className="h-9 w-9 rounded-lg bg-muted text-primary hover:bg-muted/80"
                aria-label={copied ? "Code copié" : "Copier le code de confirmation"}
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Copié dans le presse-papiers" : ""}
              </span>
            </div>
          </div>

          <div className="h-px w-full bg-border md:h-12 md:w-px" aria-hidden="true" />

          <div className="flex flex-col items-center md:items-end">
            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground/80">
              Statut
            </span>
            <Badge className="mt-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-tight text-primary hover:bg-primary/10">
              Garanti
            </Badge>
          </div>
        </div>

        {/* Summary Card */}
        <div className="mb-10 w-full overflow-hidden rounded-2xl bg-muted/60 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]">
          <div className="flex flex-col md:flex-row">
            <div className="relative aspect-[4/5] md:w-1/3">
              <Image
                src="/images/hotel-kribi.jpg"
                alt="Vue panoramique de Kribi Sands Resort au lever du soleil avec terrasse en bois et canopée tropicale."
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:w-2/3">
              <h2 className="mb-2 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
                Kribi Sands Resort & Spa
              </h2>
              <div className="mb-6 flex items-center gap-2 text-sm font-medium text-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Kribi, Sud Cameroun</span>
              </div>

              <dl className="relative grid grid-cols-2 gap-8">
                <div
                  className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-secondary/15 md:block"
                  aria-hidden="true"
                />
                <div>
                  <dt className="mb-1 block text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground/80">
                    Séjour
                  </dt>
                  <dd>
                    <p className="font-bold leading-tight text-foreground">14 — 21 Juillet</p>
                    <p className="text-xs text-muted-foreground">7 nuits, 2 Adultes</p>
                  </dd>
                </div>
                <div className="md:pl-4">
                  <dt className="mb-1 block text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground/80">
                    Total Payé
                  </dt>
                  <dd>
                    <p className="font-bold leading-tight text-foreground">450,000 FCFA</p>
                    <p className="text-xs font-medium italic text-secondary">Payé via Orange Money</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Actions Cluster */}
        <div className="mb-12 flex w-full flex-col gap-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <Button
              type="button"
              variant="secondary"
              className="h-auto rounded-xl bg-muted py-4 font-semibold text-foreground hover:bg-muted/80"
            >
              <ReceiptText className="h-5 w-5" aria-hidden="true" />
              <span>Télécharger le reçu</span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="h-auto rounded-xl bg-muted py-4 font-semibold text-foreground hover:bg-muted/80"
            >
              <CalendarPlus className="h-5 w-5" aria-hidden="true" />
              <span>Ajouter au calendrier</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-auto rounded-xl border-2 border-primary/20 bg-muted py-4 font-bold text-primary hover:border-primary hover:bg-muted"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Recevoir sur WhatsApp</span>
            </Button>
          </div>

          {/* Main CTA */}
          <Button
            asChild
            size="lg"
            className="mt-4 h-auto w-full rounded-2xl bg-primary py-5 font-[family-name:var(--font-display)] text-lg font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.01] hover:bg-primary active:scale-100"
          >
            <Link href="/account/bookings">
              <span>Voir mes réservations</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Minimal Helper */}
        <p className="text-center text-sm text-muted-foreground/90">
          Un e-mail de confirmation a été envoyé à{" "}
          <span className="font-bold text-foreground">voyageur@example.cm</span>
        </p>
      </div>
    </main>
  )
}
