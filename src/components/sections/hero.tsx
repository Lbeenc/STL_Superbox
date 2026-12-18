import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-brand-light text-sm font-semibold tracking-[0.12em] uppercase">{site.tagline}</span>
          <h1 className="text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            Cut the cable bill. Keep everything you watch.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[#C3CBDB]">
            The new SuperBox S8 Ultra streams live TV, movies and sports in up to 6K, with no monthly fees. Order online
            and have it shipped, pick it up in St. Louis, or let us install it for you.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-lg px-6 text-base font-semibold">
              <a href="#models">Shop SuperBox</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-lg border-[#4A5672] bg-transparent px-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#install">Book an installation</a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#C3CBDB]">
            {["No monthly fees", "Local in-home setup", "Ship, pick up or install"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="text-brand-light size-4" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
        {/* TODO(owner): replace with a real product photo in /public. */}
        <div className="bg-navy-line/40 border-navy-line grid aspect-[4/3] place-items-center rounded-2xl border text-sm text-[#8A96AE]">
          SuperBox S8 Ultra product photo
        </div>
      </div>
    </section>
  )
}
