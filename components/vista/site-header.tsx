import Link from "next/link"
import { Button } from "@/components/ui/button"

const navigation = [
  { label: "Hotels", href: "/search", active: true },
  { label: "Experiences", href: "#" },
  { label: "Regions", href: "#" },
  { label: "About Us", href: "#" },
]

export function SiteHeader() {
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
                className={
                  item.active
                    ? "border-b-2 border-primary pb-1 text-primary"
                    : "text-foreground/70 transition-colors hover:text-primary"
                }
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            variant="ghost"
            className="text-primary hover:bg-primary/5 hover:text-primary"
            asChild
          >
            <Link href="/login">Log In</Link>
          </Button>
          <Button className="bg-secondary text-secondary-foreground shadow-[0_12px_32px_-4px_rgba(27,107,58,0.18)] hover:bg-secondary/90" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}
