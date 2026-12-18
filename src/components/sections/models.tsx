"use client"

import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatPrice, models } from "@/lib/products"

export function Models() {
  const cart = useCart()
  return (
    <section id="models" className="bg-soft">
      <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
        <div className="mb-12 flex max-w-2xl flex-col gap-3">
          <span className="text-brand text-sm font-semibold tracking-[0.12em] uppercase">Models &amp; pricing</span>
          <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Pick your SuperBox</h2>
          <p className="text-muted-foreground text-lg">One-time price. Then choose shipping, local pickup or installation.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => (
            <article
              key={m.id}
              className={cn(
                "relative flex flex-col gap-4 rounded-2xl border bg-white p-6",
                m.popular && "border-brand border-2"
              )}
            >
              {m.popular && (
                <Badge className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold tracking-wider">
                  MOST POPULAR
                </Badge>
              )}
              {/* TODO(owner): product photo */}
              <div className="bg-soft text-muted-foreground grid aspect-[4/3] place-items-center rounded-lg text-sm">
                {m.name.replace("SuperBox ", "")} photo
              </div>
              <h3 className="text-[22px] font-bold">{m.name}</h3>
              <p className="font-heading text-3xl font-bold">
                {formatPrice(m.priceCents) ?? <span className="text-xl">Call for price</span>}
              </p>
              <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
                {m.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <Button
                variant={m.popular ? "default" : "secondary"}
                className="mt-auto h-11 rounded-lg text-[15px] font-semibold"
                onClick={() => {
                  cart.add(m.id)
                  toast.success(`${m.name} added to cart`, {
                    action: { label: "View cart", onClick: () => cart.setOpen(true) },
                  })
                }}
              >
                Add to cart
              </Button>
            </article>
          ))}
        </div>
        <GetItYourWay />
      </div>
    </section>
  )
}

const ways = [
  {
    id: "ship" as const,
    title: "Ship to me",
    body: "Delivered to your door anywhere in the US.",
    next: "Enter your shipping address at checkout. We email tracking as soon as it ships.",
  },
  {
    id: "pickup" as const,
    title: "Local pickup",
    body: "Pick it up in St. Louis. Usually ready the same day.",
    next: "We text you when it is ready. Pay online now or pay at pickup.",
  },
  {
    id: "install" as const,
    title: "Delivery + installation",
    body: "We bring it to your home, hook it up to your TV and Wi-Fi, and show you how it works.",
    next: "Pick your install date and time window in the cart, or use the booking form below.",
  },
]

function GetItYourWay() {
  const cart = useCart()
  const current = ways.find((w) => w.id === cart.fulfillment) ?? ways[2]
  return (
    <div className="mt-16 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-bold">How do you want to get it?</h3>
        <p className="text-muted-foreground">Choose one at checkout. You can switch any time before you pay.</p>
      </div>
      <div role="radiogroup" aria-label="How do you want to get it?" className="grid gap-4 md:grid-cols-3">
        {ways.map((w) => {
          const checked = cart.fulfillment === w.id
          return (
            <button
              key={w.id}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => cart.setFulfillment(w.id)}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border-2 bg-white p-6 text-left transition-colors",
                checked ? "border-brand" : "hover:border-brand/50"
              )}
            >
              <span className="flex items-center justify-between">
                <span className="font-heading text-xl font-bold">{w.title}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-5 rounded-full border-2 shadow-[inset_0_0_0_3px_#fff]",
                    checked ? "border-brand bg-brand" : "bg-white"
                  )}
                />
              </span>
              <span className="text-muted-foreground leading-relaxed">{w.body}</span>
            </button>
          )
        })}
      </div>
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 md:flex-row md:items-center">
        <p>
          <strong>{current.title}:</strong> <span className="text-muted-foreground">{current.next}</span>
        </p>
        <Button className="h-11 shrink-0 rounded-lg px-6 font-semibold" onClick={() => cart.setOpen(true)}>
          Continue to checkout
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Secure checkout by card, Apple Pay or Google Pay. Prefer cash? Pay at pickup or at install.
      </p>
    </div>
  )
}
