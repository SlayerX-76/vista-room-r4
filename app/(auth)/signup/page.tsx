import { Leaf } from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-background">
      <Leaf className="h-12 w-12 text-primary mb-4" />
      <h1 className="text-4xl font-bold mb-8">Sign Up</h1>
      <Link href="/" className="text-primary hover:underline">Back to Home</Link>
    </div>
  )
}
