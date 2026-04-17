import Link from "next/link"
import { Button } from "@/components/ui/button"

const navigation = [
  { label: "Hôtels", href: "/search" },
  { label: "Expériences", href: "#" },
  { label: "Régions", href: "#" },
  { label: "À propos", href: "#" },
]

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 h-16 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 md:px-8"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-primary"
        >
          VistaRoom
        </Link>

        <ul className="hidden items-center gap-8 font-[family-name:var(--font-display)] text-sm font-medium tracking-tight md:flex">
          {navigation.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-foreground/70 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            variant="ghost"
            asChild
            className="text-primary hover:bg-primary/5 hover:text-primary font-bold"
          >
            <Link href="/login">Connexion</Link>
          </Button>
          <Button asChild className="bg-secondary text-secondary-foreground shadow-[0_12px_32px_-4px_rgba(27,107,58,0.18)] hover:bg-secondary/90 font-bold">
            <Link href="/signup">S'inscrire</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}
