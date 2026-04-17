import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { AccountSidebar } from "@/components/vista/account-sidebar"

export default function AccountDashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-24 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar activeHref="/account" />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-6">Tableau de bord</h1>
            <p>Bienvenue sur votre tableau de bord VistaRoom.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
