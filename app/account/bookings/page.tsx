import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { AccountSidebar } from "@/components/vista/account-sidebar"
import { BookingsList } from "@/components/vista/bookings-list"

export const metadata = {
  title: "Mes réservations — VistaRoom",
  description:
    "Gérez vos séjours à venir, en cours et passés à travers les 10 régions du Cameroun.",
}

export default function BookingsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-24 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar activeHref="/account/bookings" />
          <BookingsList />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
