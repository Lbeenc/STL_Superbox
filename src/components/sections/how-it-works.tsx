const steps = [
  ["01", "Choose your box", "Compare models above and order online, or call us and we will help you pick."],
  ["02", "Ship, pick up or install", "Have it shipped to your door, pick it up in St. Louis, or book an in-home installation."],
  ["03", "Start watching", "Plug it in and go, or let a local tech set everything up and walk you through it."],
]

export function HowItWorks() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
        <div className="mb-12 flex flex-col gap-3">
          <span className="text-brand-light text-sm font-semibold tracking-[0.12em] uppercase">How it works</span>
          <h2 className="text-3xl leading-tight font-bold md:text-[42px]">Watching in three easy steps</h2>
        </div>
        <ol className="grid gap-10 md:grid-cols-3">
          {steps.map(([n, t, b]) => (
            <li key={n} className="border-navy-line flex flex-col gap-3 border-t-2 pt-6">
              <span className="font-heading text-brand-light text-4xl font-bold">{n}</span>
              <h3 className="text-[22px] font-bold">{t}</h3>
              <p className="leading-relaxed text-[#C3CBDB]">{b}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
