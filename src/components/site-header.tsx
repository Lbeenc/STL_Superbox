"use client"

import { Menu, Phone, ShoppingCart } from "lucide-react"

import { useCart } from "@/components/cart/cart-provider"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { site } from "@/lib/site"

const links = [
  { href: "#features", label: "Features" },
  { href: "#models", label: "Models & pricing" },
  { href: "#install", label: "Installation" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  const { count, setOpen } = useCart()
  return (
    <header className="bg-navy/95 sticky top-0 z-40 text-white backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[#D5DCEA] transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 text-sm font-semibold text-[#D5DCEA] hover:text-white md:flex">
            <Phone className="size-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Button
            onClick={() => setOpen(true)}
            className="relative h-11 rounded-lg px-4 text-[15px] font-semibold"
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <ShoppingCart className="size-5" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="text-brand absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-white text-xs font-bold">
                {count}
              </span>
            )}
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label="Open menu">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-navy border-navy-line w-72 text-white">
              <SheetHeader>
                <SheetTitle className="text-white">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {links.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a href={l.href} className="border-navy-line border-b py-4 text-lg font-medium">
                      {l.label}
                    </a>
                  </SheetClose>
                ))}
                <a href={`tel:${site.phoneHref}`} className="mt-6 flex items-center gap-2 font-semibold">
                  <Phone className="size-4" /> {site.phoneDisplay}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
