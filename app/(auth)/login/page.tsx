import Image from "next/image"
import Link from "next/link"
import { Leaf } from "lucide-react"

import { LoginForm } from "@/components/vista/login-form"

export const metadata = {
  title: "Connexion — VistaRoom",
  description:
    "Connectez-vous à votre compte VistaRoom pour gérer vos réservations d'hôtels à travers le Cameroun.",
}

export default function LoginPage() {
  return (
    <main className="w-full min-h-screen flex bg-background">
      {/* Image Side (Left) */}
      <aside
        aria-hidden="true"
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent z-10" />
        <Image
          src="/images/auth-eco-lodge.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover z-0"
        />

        <div className="absolute bottom-16 left-16 right-16 z-20 text-primary-foreground">
          <Link href="/" className="mb-6 flex items-center gap-3 w-fit" aria-hidden="false">
            <Leaf className="h-8 w-8 text-accent" aria-hidden="true" />
            <span className="font-[family-name:var(--font-display)] font-bold text-3xl tracking-tight">
              VistaRoom
            </span>
          </Link>
          <blockquote className="font-[family-name:var(--font-display)] text-2xl lg:text-3xl font-medium leading-tight mb-4 text-balance">
            &ldquo;L&apos;excellence de l&apos;hospitalité camerounaise, au bout de vos doigts.&rdquo;
          </blockquote>
          <p className="text-lg text-primary-foreground/80">
            Gérez vos espaces avec élégance et efficacité.
          </p>
        </div>
      </aside>

      {/* Form Side (Right) */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-background relative overflow-y-auto">
        {/* Subtle background accents */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/4 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-60 translate-y-1/3 -translate-x-1/4 pointer-events-none"
        />

        <div className="relative z-10 w-full">
          <LoginForm />
        </div>
      </section>
    </main>
  )
}
