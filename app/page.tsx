import { Leaf, Sprout, TreePine, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
              Thornfield
            </span>
          </div>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            <a href="#values" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Values
            </a>
            <a href="#system" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              System
            </a>
            <a href="#work" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Our Work
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
            <Button size="sm">Get started</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-5 md:items-center">
          <div className="md:col-span-3">
            <Badge className="mb-6 bg-accent text-accent-foreground hover:bg-accent">
              <Sprout className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Rooted in craft since 1978
            </Badge>
            <h1 className="font-[family-name:var(--font-display)] text-balance text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Grounded work for a <span className="text-primary">growing</span> world.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              We partner with organizations building sustainable futures — combining traditional craftsmanship with
              modern systems thinking to deliver work that lasts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg">
                Start a project
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline">
                View our fieldbook
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                Carbon-neutral studio
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                B-Corp certified
              </div>
            </div>
          </div>

          {/* Decorative swatch panel */}
          <div className="md:col-span-2">
            <Card className="overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="flex h-28 items-end bg-primary p-4 text-primary-foreground">
                  <span className="text-xs font-medium uppercase tracking-wider">Forest</span>
                </div>
                <div className="flex h-28 items-end bg-secondary p-4 text-secondary-foreground">
                  <span className="text-xs font-medium uppercase tracking-wider">Clay</span>
                </div>
                <div className="flex h-28 items-end bg-accent p-4 text-accent-foreground">
                  <span className="text-xs font-medium uppercase tracking-wider">Harvest</span>
                </div>
                <div className="flex h-28 items-end bg-muted p-4 text-muted-foreground">
                  <span className="text-xs font-medium uppercase tracking-wider">Bark</span>
                </div>
              </div>
              <CardContent className="p-5">
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold">Palette</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Four tones, drawn from earth and canopy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Values */}
      <section id="values" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Principles</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Built with intention, tended with care.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: TreePine,
              title: "Deep roots",
              copy: "Decades of craftsmanship inform every decision. We build for longevity, not for trends.",
            },
            {
              icon: Sprout,
              title: "Measured growth",
              copy: "Thoughtful scale beats rushed expansion. We grow alongside our partners, not past them.",
            },
            {
              icon: Leaf,
              title: "Regenerative by default",
              copy: "Every project should leave the landscape — digital or otherwise — healthier than we found it.",
            },
          ].map(({ icon: Icon, title, copy }) => (
            <Card key={title} className="border-border/80">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="font-[family-name:var(--font-display)]">{title}</CardTitle>
                <CardDescription className="leading-relaxed">{copy}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* System showcase */}
      <section id="system" className="bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-wider text-primary">Design system</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
                Botanical & Earthy Professionalism
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                A grounded palette, high-utility type, and a moderate geometry — tuned for clarity across
                dashboards, editorial, and everything in between.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary">
              v1.0 · Stable
            </Badge>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Typography specimen */}
            <Card>
              <CardHeader>
                <CardDescription className="uppercase tracking-wider">Typography</CardDescription>
                <CardTitle className="font-[family-name:var(--font-display)]">Display & Body pairing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Plus Jakarta Sans</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
                    Seasons of practice.
                  </p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Inter</p>
                  <p className="mt-1 leading-relaxed text-foreground">
                    For maximum legibility, Inter carries all body text, labels, and interface elements. Its neutral
                    character keeps long-form content calm and ordered.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Components */}
            <Card>
              <CardHeader>
                <CardDescription className="uppercase tracking-wider">Components</CardDescription>
                <CardTitle className="font-[family-name:var(--font-display)]">Buttons & badges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Badge>Forest</Badge>
                  <Badge variant="secondary">Clay</Badge>
                  <Badge className="bg-accent text-accent-foreground hover:bg-accent">Harvest</Badge>
                  <Badge variant="outline">Bark</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Card className="overflow-hidden border-primary/20 bg-primary text-primary-foreground">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight md:text-3xl">
                Ready to plant something lasting?
              </h3>
              <p className="mt-2 leading-relaxed text-primary-foreground/80">
                Tell us about your work. We reply within two business days, and never with a form letter.
              </p>
            </div>
            <Button size="lg" variant="secondary" className="shrink-0">
              Start the conversation
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>© {new Date().getFullYear()} Thornfield Studio</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
