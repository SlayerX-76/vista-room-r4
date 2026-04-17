import Link from "next/link"
import { Camera, Instagram, MessageCircle } from "lucide-react"

const serviceLinks = [
  { label: "Hôtels à Yaoundé", href: "#" },
  { label: "Resorts à Kribi", href: "#" },
  { label: "Business à Douala", href: "#" },
  { label: "Circuits Touristiques", href: "#" },
]

const companyLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Partner with Us", href: "#" },
  { label: "Contact Support", href: "#" },
]

const partnerLinks = [
  { label: "Cameroon Tourism Board", href: "#" },
  { label: "Air Cameroun", href: "#" },
  { label: "SNCM", href: "#" },
]

export function SiteFooter() {
  return (
    <footer
      className="w-full border-t-4 border-secondary bg-primary pb-8 pt-16 text-primary-foreground"
      style={{ background: "oklch(0.26 0.07 148)" }}
    >
      <div className="mx-auto mb-16 grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-4 md:px-8">
        <div>
          <span className="mb-4 block font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight">
            VistaRoom
          </span>
          <p className="mb-6 text-sm leading-relaxed text-primary-foreground/75">
            Curating the Equatorial Experience. La plateforme de référence pour
            l&apos;hôtellerie au Cameroun.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              aria-label="Instagram"
              className="text-primary-foreground transition-colors hover:text-accent"
            >
              <Instagram className="size-5" />
            </Link>
            <Link
              href="#"
              aria-label="WhatsApp"
              className="text-primary-foreground transition-colors hover:text-accent"
            >
              <MessageCircle className="size-5" />
            </Link>
            <Link
              href="#"
              aria-label="Photos"
              className="text-primary-foreground transition-colors hover:text-accent"
            >
              <Camera className="size-5" />
            </Link>
          </div>
        </div>

        <FooterColumn title="Services" links={serviceLinks} />
        <FooterColumn title="Société" links={companyLinks} />
        <FooterColumn title="Partenaires" links={partnerLinks} />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 px-6 pt-8 md:flex-row md:px-8">
        <p className="text-xs text-primary-foreground/60">
          © 2024 VistaRoom Cameroon. Curating the Equatorial Experience.
        </p>
        <div className="flex items-center gap-3">
          <div
            aria-hidden
            className="flex h-4 w-6 overflow-hidden rounded-sm"
            role="presentation"
          >
            <div className="w-1/3" style={{ background: "#007a5e" }} />
            <div
              className="flex w-1/3 items-center justify-center"
              style={{ background: "#ce1126" }}
            >
              <div
                className="size-1 rounded-full"
                style={{ background: "#fcd116" }}
              />
            </div>
            <div className="w-1/3" style={{ background: "#fcd116" }} />
          </div>
          <span className="text-xs font-medium text-primary-foreground/70">
            Fier d&apos;être Camerounais
          </span>
        </div>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string
  links: { label: string; href: string }[]
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-accent">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
