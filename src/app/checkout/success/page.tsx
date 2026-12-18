import Link from "next/link"
import { CircleCheck } from "lucide-react"

import { ClearCart } from "@/components/cart/clear-cart"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export const metadata = { title: `Order confirmed | ${site.name}` }

export default function CheckoutSuccess() {
  return (
    <main className="bg-soft grid min-h-dvh place-items-center px-5">
      <ClearCart />
      <div className="flex max-w-md flex-col items-center gap-5 rounded-2xl bg-white p-10 text-center shadow-sm">
        <CircleCheck className="text-brand size-14" aria-hidden="true" />
        <h1 className="text-3xl font-bold">Thanks for your order!</h1>
        <p className="text-muted-foreground leading-relaxed">
          Your payment went through and a receipt is on its way to your email. We&apos;ll call or text within one business
          day to confirm shipping, pickup or your install time.
        </p>
        <p className="text-sm">
          Questions? Call or text <a className="text-brand font-semibold" href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
        </p>
        <Button asChild size="lg"><Link href="/">Back to home</Link></Button>
      </div>
    </main>
  )
}
