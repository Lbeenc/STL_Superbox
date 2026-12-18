import { Clock, Grid2x2, Mic, Shield, Tv, Zap } from "lucide-react"

const features = [
  { icon: Tv, title: "6K picture at 60fps", body: "Crisp, smooth video on any modern TV, from the big game to movie night." },
  { icon: Grid2x2, title: "Multi-view", body: "Watch up to four channels on one screen at the same time." },
  { icon: Mic, title: "Voice remote", body: "Backlit remote with voice search. Just say what you want to watch." },
  { icon: Clock, title: "Record & time shift", body: "Built-in recording plus a 7-day time shift, so you never miss a show." },
  { icon: Shield, title: "Parental controls", body: "Lock channels and content so the kids only see what you allow." },
  { icon: Zap, title: "Fast & roomy", body: "4GB of RAM with up to 128GB of storage for quick, stutter-free streaming." },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
      <div className="mb-12 flex max-w-2xl flex-col gap-3">
        <span className="text-brand text-sm font-semibold tracking-[0.12em] uppercase">What&apos;s inside</span>
        <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Everything you need in one small box</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex flex-col gap-3 rounded-2xl border p-7">
            <span className="bg-brand-soft text-brand grid size-11 place-items-center rounded-lg">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
