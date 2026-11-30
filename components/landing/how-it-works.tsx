const STEPS = [
  { title: 'Hospital submits inquiry', body: 'Registered hospitals describe the products, department and volumes they need.' },
  { title: 'AI evaluates the lead', body: 'The scoring engine produces a 0–100 score, a priority and a plain-language explanation.' },
  { title: 'Suitable representative is assigned', body: 'Territory, specialisation, segment and workload are matched to recommend the best rep.' },
  { title: 'Sales team follows up', body: 'Reps schedule calls, demos and meetings with reminders for anything overdue.' },
  { title: 'Company tracks opportunities', body: 'Managers monitor the pipeline, conversion and team performance in real time.' },
]

export function HowItWorks() {
  return (
    <section id="about" className="border-b bg-card py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold tracking-wide text-teal uppercase">How it works</p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">From inquiry to converted account in five steps</h2>
          <p className="leading-relaxed text-muted-foreground">
            PharmaLead AI belongs to your pharmaceutical company. Hospitals use a separate, secure portal to raise inquiries and track
            their status — they never see your internal dashboards, scores or other customers.
          </p>
        </div>
        <ol className="relative flex flex-col gap-6 border-l-2 border-dashed border-teal/30 pl-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute top-0 -left-[3.05rem] flex size-9 items-center justify-center rounded-full border-4 border-card bg-navy font-heading text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <div className="rounded-xl border bg-background p-4">
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
