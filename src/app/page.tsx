import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Booking } from "@/components/sections/booking"
import { Contact } from "@/components/sections/contact"
import { Faq } from "@/components/sections/faq"
import { Features } from "@/components/sections/features"
import { Hero } from "@/components/sections/hero"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Models } from "@/components/sections/models"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Features />
        <Models />
        <HowItWorks />
        <Booking />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
