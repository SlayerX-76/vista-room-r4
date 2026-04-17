import { CheckCircle2, XCircle, AlertTriangle, Bell, CheckCheck } from "lucide-react"
import { SiteHeader } from "@/components/vista/site-header"
import { SiteFooter } from "@/components/vista/site-footer"
import { AccountSidebar } from "@/components/vista/account-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const notifications = {
  today: [
    {
      id: 1,
      title: "Nouvelle Réservation Confirmée",
      time: "Il y a 10 min",
      description: "Jean Dupont a confirmé la réservation pour la Suite Océan du 12 au 15 Août. Le dépôt a été reçu.",
      type: "success",
      unread: true,
      action: "Voir les détails",
    },
    {
      id: 2,
      title: "Annulation de Réservation",
      time: "Il y a 2 h",
      description: "Marie Martin a annulé sa réservation pour la Chambre Standard (Réf: #A892B). Les frais d'annulation s'appliquent.",
      type: "error",
      unread: false,
    },
  ],
  yesterday: [
    {
      id: 3,
      title: "Paiement en Attente",
      time: "Hier, 14:30",
      description: "Le solde de 450€ pour la réservation de M. Dubois (Chambre Familiale) est dû dans 48 heures.",
      type: "warning",
      unread: true,
      action: "Envoyer un rappel",
    },
    {
      id: 4,
      title: "Mise à jour Système",
      time: "Hier, 09:00",
      description: "De nouvelles fonctionnalités ont été ajoutées au module de rapports financiers. Découvrez les nouveautés.",
      type: "neutral",
      unread: false,
    },
  ],
}

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row">
          <AccountSidebar activeHref="/account/notifications" />

          <div className="flex-1">
            <header className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground">Notifications</h2>
                <p className="mt-1 text-sm text-muted-foreground">Gérez vos alertes et activités récentes.</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <CheckCheck className="h-4 w-4" />
                Tout marquer comme lu
              </Button>
            </header>

            <Tabs defaultValue="all" className="mb-8">
              <TabsList className="h-auto bg-transparent p-0 border-b border-border rounded-none w-full justify-start gap-6">
                <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 font-semibold">Toutes</TabsTrigger>
                <TabsTrigger value="bookings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 font-semibold">Réservations</TabsTrigger>
                <TabsTrigger value="payments" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 font-semibold gap-2">
                  Paiements
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] px-1.5 py-0">1</Badge>
                </TabsTrigger>
                <TabsTrigger value="promotions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 font-semibold">Promotions</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-10">
              <section>
                <h3 className="mb-4 px-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Aujourd&apos;hui</h3>
                <div className="flex flex-col gap-3">
                  {notifications.today.map((notif) => (
                    <NotificationItem key={notif.id} {...notif} />
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-4 px-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Hier</h3>
                <div className="flex flex-col gap-3">
                  {notifications.yesterday.map((notif) => (
                    <NotificationItem key={notif.id} {...notif} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

function NotificationItem({ title, time, description, type, unread, action }: any) {
  const icons = {
    success: <CheckCircle2 className="h-6 w-6" />,
    error: <XCircle className="h-6 w-6" />,
    warning: <AlertTriangle className="h-6 w-6" />,
    neutral: <Bell className="h-6 w-6" />,
  }

  const colors = {
    success: "bg-primary/10 text-primary border-primary/20",
    error: "bg-destructive/10 text-destructive border-destructive/20",
    warning: "bg-accent/10 text-accent-foreground border-accent/20",
    neutral: "bg-muted text-foreground border-border",
  }

  return (
    <div className={cn(
      "group relative flex items-start p-4 rounded-2xl border transition-all cursor-pointer hover:shadow-md",
      unread ? "bg-muted/50 border-primary/10" : "bg-card border-border/40"
    )}>
      {unread && (
        <div className="absolute top-1/2 -left-1 w-2 h-2 bg-primary rounded-full -translate-y-1/2 border-2 border-background" />
      )}
      <div className="mr-4 shrink-0">
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-full", colors[type as keyof typeof colors])}>
          {icons[type as keyof typeof icons]}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-start justify-between">
          <p className={cn("truncate text-sm font-bold", unread ? "text-foreground" : "text-foreground/80")}>{title}</p>
          <span className="ml-4 whitespace-nowrap text-xs text-muted-foreground">{time}</span>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{description}</p>
        {action && (
          <div className="mt-3 flex gap-2">
            <Button variant="secondary" size="sm" className="h-8 px-3 text-xs font-bold">
              {action}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
