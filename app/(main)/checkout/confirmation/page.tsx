import { BookingConfirmation } from "@/components/vista/booking-confirmation"
import { SiteFooter } from "@/components/vista/site-footer"

export const metadata = {
  title: "Réservation confirmée — VistaRoom",
  description:
    "Votre réservation VistaRoom est confirmée. Retrouvez votre code, les détails de votre séjour et vos prochaines étapes.",
}

export default function ConfirmationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <BookingConfirmation />
      <SiteFooter />
    </div>
  )
}
