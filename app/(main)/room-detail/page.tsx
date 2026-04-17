import { SiteHeader } from "@/components/vista/site-header"

export default function RoomDetailPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24 px-8">
        <h1 className="text-4xl font-bold">Room Details</h1>
        <p className="mt-4 text-muted-foreground">Detailed information about the selected room will be displayed here.</p>
      </main>
    </div>
  )
}
