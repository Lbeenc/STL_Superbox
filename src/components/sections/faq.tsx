import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { site } from "@/lib/site"

// TODO(owner): fill in internet speed and warranty terms.
const faqs = [
  ["Are there really no monthly fees?", "Right. You pay once for the box. There is no subscription or contract."],
  ["What do I need at home?", "A TV with an HDMI port and a home internet connection. We recommend at least [X] Mbps for 4K and 6K."],
  ["How long does installation take?", "Most installs take under an hour, including a walkthrough of the remote and apps."],
  ["Can I pick it up instead of shipping?", `Yes. Choose Local pickup at checkout and we will text you when it is ready at ${site.pickupLocation}.`],
  ["Can I pay cash?", "Yes. Choose Local pickup or Delivery + installation, then tap \"Reserve now, pay in person\" in your cart."],
  ["What if something stops working?", "Call or text us. Local customers get [SUPPORT / WARRANTY TERMS]."],
]

export function Faq() {
  return (
    <section id="faq" className="bg-soft">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-3">
          <span className="text-brand text-sm font-semibold tracking-[0.12em] uppercase">FAQ</span>
          <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Common questions</h2>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="rounded-2xl bg-white px-6">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`item-${i}`}>
              <AccordionTrigger className="py-5 text-lg font-semibold">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
