import type { Metadata } from "next"

import { ForgotPasswordForm } from "@/components/vista/forgot-password-form"

export const metadata: Metadata = {
  title: "Mot de passe oublié ? — VistaRoom",
  description:
    "Réinitialisez votre mot de passe VistaRoom. Nous vous enverrons un lien sécurisé par e-mail pour regagner l'accès à votre compte.",
}

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <ForgotPasswordForm />
    </main>
  )
}
