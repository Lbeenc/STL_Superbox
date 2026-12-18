"use client"

import * as React from "react"
import { Lock, Minus, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-provider"
import { InstallPicker } from "@/components/install-picker"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { postJson } from "@/lib/post-json"
import { priceOrder } from "@/lib/pricing"
import { formatPrice, fulfillments, getModel } from "@/lib/products"
import { site } from "@/lib/site"

const fulfillmentNotes: Record<string, string> = {
  ship: `Arrives in ${site.shippingDays} business days`,
  pickup: `${site.pickupLocation}, St. Louis`,
  install: "We set it up in your home",
}

export function CartSheet() {
  const cart = useCart()
  const order = priceOrder(cart.items, cart.fulfillment)
  const [busy, setBusy] = React.useState(false)
  const [reserving, setReserving] = React.useState(false)
  const needsInstallSlot = cart.fulfillment === "install" && (!cart.installDate || !cart.installWindow)
  const empty = cart.items.length === 0

  async function checkout() {
    if (needsInstallSlot) return toast.error("Pick an install date and time window first.")
    setBusy(true)
    try {
      const { url } = await postJson<{ url: string }>("/api/checkout", {
        items: cart.items,
        fulfillment: cart.fulfillment,
        install:
          cart.fulfillment === "install"
            ? { date: cart.installDate, window: cart.installWindow }
            : undefined,
      })
      window.location.href = url
    } catch (e) {
      toast.error((e as Error).message)
      setBusy(false)
    }
  }

  return (
    <Sheet open={cart.open} onOpenChange={cart.setOpen}>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="font-heading text-xl">Your cart</SheetTitle>
          <SheetDescription className="sr-only">Review your order and choose how to get it.</SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
          {empty ? (
            <div className="text-muted-foreground flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
              <p>Your cart is empty. Pick a SuperBox to get started.</p>
              <Button asChild variant="secondary" onClick={() => cart.setOpen(false)}>
                <a href="#models">See models</a>
              </Button>
            </div>
          ) : (
            <>
              <ul className="flex flex-col gap-4">
                {cart.items.map((item) => {
                  const m = getModel(item.modelId)
                  if (!m) return null
                  return (
                    <li key={item.modelId} className="flex gap-3">
                      <div className="bg-soft text-muted-foreground grid size-16 shrink-0 place-items-center rounded-lg text-xs">Photo</div>
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="flex justify-between gap-2">
                          <span className="font-semibold">{m.name}</span>
                          <span className="font-semibold">{formatPrice(m.priceCents) ?? "Call for price"}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center rounded-lg border">
                            <Button variant="ghost" size="icon-sm" aria-label="Decrease quantity" onClick={() => cart.setQuantity(m.id, item.quantity - 1)}>
                              <Minus />
                            </Button>
                            <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{item.quantity}</span>
                            <Button variant="ghost" size="icon-sm" aria-label="Increase quantity" onClick={() => cart.setQuantity(m.id, item.quantity + 1)}>
                              <Plus />
                            </Button>
                          </div>
                          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => cart.remove(m.id)}>
                            <Trash2 /> Remove
                          </Button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <Separator />

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 font-semibold">How do you want to get it?</legend>
                <RadioGroup
                  value={cart.fulfillment}
                  onValueChange={(v) => cart.setFulfillment(v as typeof cart.fulfillment)}
                  className="gap-2"
                >
                  {fulfillments.map((f) => (
                    <Label
                      key={f.id}
                      htmlFor={`cart-${f.id}`}
                      className="has-[[data-state=checked]]:border-brand flex cursor-pointer items-center gap-3 rounded-lg border-2 p-3 font-normal"
                    >
                      <RadioGroupItem id={`cart-${f.id}`} value={f.id} />
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="font-semibold">{f.title}</span>
                        <span className="text-muted-foreground text-xs">{fulfillmentNotes[f.id]}</span>
                      </span>
                      <span className="text-sm font-semibold">
                        {formatPrice(f.feeCents, { free: "Free" }) ?? "TBD"}
                      </span>
                    </Label>
                  ))}
                </RadioGroup>
              </fieldset>

              {cart.fulfillment === "install" && (
                <InstallPicker
                  compact
                  date={cart.installDate}
                  window={cart.installWindow}
                  onChange={cart.setInstall}
                />
              )}

              {reserving && (
                <ReserveForm onDone={() => setReserving(false)} />
              )}
            </>
          )}
        </div>

        {!empty && (
          <SheetFooter className="bg-soft gap-3 border-t">
            <dl className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal ({cart.count} item{cart.count === 1 ? "" : "s"})</dt>
                <dd>{formatPrice(order.subtotal) ?? "TBD"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">{order.fulfillment.feeLabel}</dt>
                <dd>{formatPrice(order.fee, { free: "Free" }) ?? "TBD"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax</dt>
                <dd>Calculated at checkout</dd>
              </div>
              <div className="font-heading flex justify-between text-lg font-bold">
                <dt>Total</dt>
                <dd>{formatPrice(order.total) ?? "TBD"}</dd>
              </div>
            </dl>
            <Button size="lg" className="h-12 text-base font-semibold" disabled={busy} onClick={checkout}>
              <Lock /> {busy ? "Opening checkout…" : "Secure checkout"}
            </Button>
            {order.fulfillment.payInPerson && !reserving && (
              <Button variant="outline" size="lg" className="h-11" onClick={() => setReserving(true)}>
                Reserve now, pay in person
              </Button>
            )}
            <p className="text-muted-foreground text-center text-xs">
              Card, Apple Pay and Google Pay, processed by Stripe.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

function ReserveForm({ onDone }: { onDone: () => void }) {
  const cart = useCart()
  const [busy, setBusy] = React.useState(false)
  const install = cart.fulfillment === "install"
  const ref = React.useRef<HTMLFormElement>(null)
  React.useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    ref.current?.querySelector("input")?.focus({ preventScroll: true })
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (install && (!cart.installDate || !cart.installWindow)) {
      return toast.error("Pick an install date and time window first.")
    }
    const form = new FormData(e.currentTarget)
    setBusy(true)
    try {
      await postJson("/api/reserve", {
        items: cart.items,
        fulfillment: cart.fulfillment,
        install: install ? { date: cart.installDate, window: cart.installWindow } : undefined,
        name: form.get("name"),
        phone: form.get("phone"),
        address: install ? form.get("address") : undefined,
      })
      toast.success("Order received! We'll call or text within one business day to confirm.")
      cart.clear()
      cart.setOpen(false)
      onDone()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form ref={ref} onSubmit={submit} className="bg-soft flex flex-col gap-3 rounded-lg p-4">
      <p className="font-semibold">Reserve now, pay {install ? "at install" : "at pickup"}</p>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="r-name">Full name</Label>
        <Input id="r-name" name="name" required autoComplete="name" className="bg-white" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="r-phone">Phone</Label>
        <Input id="r-phone" name="phone" type="tel" required autoComplete="tel" className="bg-white" />
      </div>
      {install && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="r-address">Install address</Label>
          <Input id="r-address" name="address" required autoComplete="street-address" className="bg-white" />
        </div>
      )}
      <div className="flex gap-2">
        <Button type="submit" variant="secondary" disabled={busy} className="flex-1">
          {busy ? "Sending…" : "Send order"}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  )
}
