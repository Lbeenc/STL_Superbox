"use client"

import * as React from "react"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { postJson } from "@/lib/post-json"
import { site } from "@/lib/site"

export function Contact() {
  const [busy, setBusy] = React.useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setBusy(true)
    try {
      await postJson("/api/contact", {
        name: data.get("name"),
        contact: data.get("contact"),
        message: data.get("message"),
      })
      toast.success("Message sent! We'll get back to you soon.")
      form.reset()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const details = [
    { icon: Phone, label: "Call or text", value: site.phoneDisplay, href: `tel:${site.phoneHref}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Hours", value: site.hours },
    { icon: MapPin, label: "Service area", value: site.serviceArea },
  ]

  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
      <div className="grid gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-brand text-sm font-semibold tracking-[0.12em] uppercase">Contact</span>
            <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Questions? Talk to a real person.</h2>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-3">
                <span className="bg-brand-soft text-brand grid size-11 shrink-0 place-items-center rounded-lg">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-muted-foreground text-sm">{label}</dt>
                  <dd className="text-lg font-semibold">
                    {href ? <a href={href} className="hover:text-brand">{value}</a> : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <form onSubmit={submit} className="bg-soft flex flex-col gap-4 rounded-2xl p-6 md:p-8">
          <h3 className="text-xl font-bold">Send us a message</h3>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="c-name">Name</Label>
            <Input id="c-name" name="name" required autoComplete="name" className="h-11 bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="c-contact">Email or phone</Label>
            <Input id="c-contact" name="contact" required className="h-11 bg-white" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="c-message">Message</Label>
            <Textarea id="c-message" name="message" required rows={5} className="bg-white" />
          </div>
          <Button type="submit" variant="secondary" size="lg" disabled={busy} className="h-12 text-base font-semibold">
            {busy ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  )
}
