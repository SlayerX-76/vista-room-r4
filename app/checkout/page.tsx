import { CheckoutForm } from "@/components/vista/checkout-form"
import { CheckoutStepper } from "@/components/vista/checkout-stepper"
import { OrderSummary } from "@/components/vista/order-summary"
import { SiteFooter } from "@/components/vista/site-footer"
import { SiteHeader } from "@/components/vista/site-header"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-24 md:px-8">
        <CheckoutStepper currentStep={1} />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <CheckoutForm />
          </div>
          <div className="lg:col-span-4">
            <OrderSummary />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
