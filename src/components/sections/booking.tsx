"use client"

import * as React from "react"
import { CalendarClock, Check, MapPin, Package } from "lucide-react"
import { toast } from "sonner"

import { InstallPicker } from "@/components/install-picker"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { postJson } from "@/lib/post-json"
import { models } from "@/lib/products"
import type { TimeWindow } from "@/lib/schedule"

export function Booking() {
  const [date, setDate] = React.useState<string>()
  const [window, setWindow] = React.useState<TimeWindow>()
  const [model, setModel] = React.useState<string>("s8-ultra")
  const [busy, setBusy] = React.useState(false)
  const [done, setDone] = React.useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!date || !window) return toast.error("Pick a date and a time window.")
    const form = e.currentTarget
    const data = new FormData(form)
    setBusy(true)
    try {
      await postJson("/api/booking", {
        name: data.get("name"),
        phone: data.get("phone"),
        address: data.get("address"),
        model,
        date,
        window,
        notes: data.get("notes") || undefined,
      })
      toast.success("Request sent! We'll call or text within one business day to confirm.")
      form.reset()
      setDate(undefined)
      setWindow(undefined)
      setDone(true)
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="install" className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
      <div className="grid gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-brand text-sm font-semibold tracking-[0.12em] uppercase">Installation</span>
          <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Book your in-home setup</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We connect your SuperBox to your TV and Wi-Fi, sign you in, set up your favorite channels and show the whole
            family how to use the remote. Most visits take under an hour.
          </p>
          <ul className="flex flex-col gap-3">
            {[
              { icon: MapPin, text: "Serving St. Louis City & County" },
              { icon: CalendarClock, text: "Evening and Saturday slots" },
              { icon: Package, text: "Already have a box? We'll still set it up" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-medium">
                <span className="bg-brand-soft text-brand grid size-9 place-items-center rounded-lg">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-5 rounded-2xl border p-6 shadow-sm md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="b-name">Full name</Label>
              <Input id="b-name" name="name" required autoComplete="name" className="h-11" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="b-phone">Phone</Label>
              <Input id="b-phone" name="phone" type="tel" required autoComplete="tel" className="h-11" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="b-address">Install address</Label>
            <Input id="b-address" name="address" required autoComplete="street-address" className="h-11" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="b-model">SuperBox model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="b-model" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {models.map((m) => (
                  <SelectItem key={m.id} value={m.id}>{m.name.replace("SuperBox ", "")}</SelectItem>
                ))}
                <SelectItem value="own">I already have one</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <InstallPicker
            date={date}
            window={window}
            onChange={(d, w) => {
              setDate(d)
              setWindow(w)
            }}
          />
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="b-notes">Notes (optional)</Label>
            <Textarea id="b-notes" name="notes" rows={3} placeholder="Gate code, which TV, anything we should know" />
          </div>
          <Button type="submit" size="lg" disabled={busy} className="h-12 text-base font-semibold">
            {busy ? "Sending…" : "Request appointment"}
          </Button>
          <p className="text-muted-foreground flex items-center gap-2 text-sm" aria-live="polite">
            {done && <Check className="text-brand size-4" aria-hidden="true" />}
            {done ? "Request received. " : ""}We&apos;ll call or text within one business day to confirm.
          </p>
        </form>
      </div>
    </section>
  )
}
