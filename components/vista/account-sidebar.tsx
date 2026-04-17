import Image from "next/image"
import Link from "next/link"
import { LayoutDashboard, Ticket, Heart, User, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

type NavItem = {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { href: "/account", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/account/bookings", label: "Mes réservations", icon: Ticket },
  { href: "/account/favorites", label: "Favoris", icon: Heart },
  { href: "/account/profile", label: "Profil", icon: User },
]

export function AccountSidebar({ activeHref }: { activeHref: string }) {
  return (
    <aside className="w-full flex-shrink-0 md:w-64">
      <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]">
        <div className="mb-8 flex items-center gap-4 px-2">
          <div className="relative h-12 w-12 overflow-hidden rounded-full bg-primary/15">
            <Image
              src="/images/avatar-jean-luc.jpg"
              alt="Portrait of Jean-Luc N."
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-widest text-primary/60">
              Bienvenue
            </p>
            <p className="font-[family-name:var(--font-display)] font-bold text-foreground">Jean-Luc N.</p>
          </div>
        </div>

        <nav aria-label="Navigation du compte">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = item.href === activeHref
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-[0_12px_32px_-4px_rgba(27,107,58,0.08)]"
                        : "text-foreground hover:bg-muted",
                    )}
                  >
                    <Icon
                      className={cn("h-5 w-5 shrink-0", isActive ? "text-primary-foreground" : "text-primary")}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-12 border-t border-border/40 pt-8">
          <Link
            href="/logout"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Déconnexion</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}
