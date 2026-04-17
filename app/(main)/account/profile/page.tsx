import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { AccountSidebar } from "@/components/vista/account-sidebar"

export default function ProfilePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-24 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar activeHref="/account/profile" />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-6">Mon Profil</h1>
            <p>Gérez vos informations personnelles ici.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
