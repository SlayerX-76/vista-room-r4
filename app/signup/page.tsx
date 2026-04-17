import Image from "next/image"
import Link from "next/link"
import { Trees as Forest, Mail, Lock, User, Eye, LockKeyhole, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background text-foreground font-sans antialiased">
      {/* Left Side: Image / Brand Overlay (Hidden on Mobile) */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 relative bg-muted overflow-hidden">
        {/* Background Image */}
        <Image
          src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=1200"
          alt="Vue aérienne des montagnes volcaniques luxuriantes au Cameroun"
          fill
          className="object-cover"
          priority
        />
        {/* Brand Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-12 lg:p-24">
          <div className="text-primary-foreground">
            <div className="flex items-center gap-3 mb-6">
              <span className="size-10 text-4xl"><Forest className="size-10 fill-current" /></span>
              <span className="font-display font-bold text-3xl tracking-tight">VistaRoom</span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Rejoignez l&apos;expérience<br />authentique.
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-md">
              Découvrez les plus beaux séjours et créez des souvenirs inoubliables au cœur de la nature.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center px-6 py-12 lg:px-16 xl:px-24 bg-background z-10 relative shadow-[-20px_0_40px_-15px_rgba(0,0,0,0.1)]">
        {/* Mobile Brand Header (Visible only on mobile) */}
        <div className="md:hidden flex items-center justify-center gap-2 mb-10">
          <Forest className="size-8 text-primary fill-current" />
          <span className="font-display font-bold text-2xl tracking-tight text-primary">VistaRoom</span>
        </div>

        <div className="max-w-md w-full mx-auto">
          <h2 className="font-display text-3xl lg:text-4xl font-extrabold text-foreground mb-2">Créer votre compte</h2>
          <p className="text-muted-foreground mb-8">Rejoignez-nous en quelques clics.</p>

          <form action="#" className="space-y-5" method="POST">
            {/* Names: Split Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="prenom">Prénom</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="size-5 text-muted-foreground" />
                  </div>
                  <Input
                    id="prenom"
                    name="prenom"
                    placeholder="Jean"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="nom">Nom</Label>
                <Input
                  id="nom"
                  name="nom"
                  placeholder="Dupont"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-muted-foreground" />
                </div>
                <Input
                  id="email"
                  name="email"
                  placeholder="jean.dupont@exemple.com"
                  required
                  type="email"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label htmlFor="telephone">Téléphone</Label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-input bg-muted text-muted-foreground sm:text-sm font-medium">
                  +237
                </span>
                <Input
                  id="telephone"
                  name="telephone"
                  placeholder="6XX XX XX XX"
                  required
                  type="tel"
                  className="rounded-l-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-muted-foreground" />
                </div>
                <Input
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type="password"
                  className="pl-10 pr-10"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                  <Eye className="size-5 text-muted-foreground hover:text-foreground transition-colors" />
                </div>
              </div>
              {/* Password Strength Bar */}
              <div className="pt-2">
                <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-muted">
                  <div className="w-1/3 bg-destructive h-full"></div>
                  <div className="w-1/3 bg-accent h-full opacity-30"></div>
                  <div className="w-1/3 bg-primary h-full opacity-30"></div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Niveau de sécurité: Faible</p>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label htmlFor="confirm_password">Confirmer le mot de passe</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockKeyhole className="size-5 text-muted-foreground" />
                </div>
                <Input
                  id="confirm_password"
                  name="confirm_password"
                  placeholder="••••••••"
                  required
                  type="password"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start pt-2 space-x-3">
              <Checkbox id="terms" required className="mt-1" />
              <Label
                htmlFor="terms"
                className="text-sm font-normal text-muted-foreground leading-snug"
              >
                J&apos;accepte les <Link href="#" className="text-primary font-medium hover:underline underline-offset-2">conditions d&apos;utilisation</Link> et la politique de confidentialité.
              </Label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button type="submit" className="w-full py-6 text-base font-bold">
                Créer mon compte
              </Button>
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground font-medium">
              Déjà un compte ?
              <Link href="/login" className="text-primary font-bold hover:underline ml-1">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
