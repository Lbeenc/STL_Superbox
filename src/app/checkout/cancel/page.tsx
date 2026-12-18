import Link from "next/link"

import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export const metadata = { title: `Checkout canceled | ${site.name}` }

export default function CheckoutCancel() {
  return (
    <main className="bg-soft grid min-h-dvh place-items-center px-5">
      <div className="flex max-w-md flex-col items-center gap-5 rounded-2xl bg-white p-10 text-center shadow-sm">
        <h1 className="text-3xl font-bold">Checkout canceled</h1>
        <p className="text-muted-foreground leading-relaxed">
          No charge was made. Your cart is still saved, so you can pick up right where you left off.
        </p>
        <Button asChild size="lg"><Link href="/#models">Return to the store</Link></Button>
      </div>
    </main>
  )
}
