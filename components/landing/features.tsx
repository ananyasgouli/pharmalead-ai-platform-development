import { BarChart3, Bot, Gauge, Route, TrendingUp } from 'lucide-react'

const FEATURES = [
  {
    icon: Gauge,
    title: 'AI Lead Qualification',
    body: 'Transparent rule-based scoring across hospital type, product fit, location, requirements, potential, engagement and purchase intent.',
  },
  {
    icon: Route,
    title: 'Intelligent Lead Assignment',
    body: 'Matches each lead to the representative with the right territory, product specialisation, segment expertise and capacity.',
  },
  {
    icon: TrendingUp,
    title: 'Opportunity Acceleration',
    body: 'A seven-stage pipeline with follow-up scheduling, overdue alerts and stalled-deal detection keeps deals moving.',
  },
  {
    icon: Bot,
    title: 'AI Sales Assistant',
    body: 'Summaries, next-best actions, meeting prep notes and draft emails generated from each lead’s context.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    body: 'Live dashboards for lead trends, city and segment mix, rep workload, conversion and source performance.',
  },
]

export function Features() {
  return (
    <section id="features" className="border-b bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-teal uppercase">Features</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Everything your field force needs to win hospital accounts</h2>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              className={`group flex flex-col gap-4 rounded-2xl border bg-card p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-md ${i === 0 ? 'lg:row-span-1' : ''}`}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-navy-soft text-navy transition-colors group-hover:bg-teal group-hover:text-white" aria-hidden="true">
                <f.icon className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-4 rounded-2xl bg-navy p-6 text-primary-foreground">
            <p className="font-heading text-lg font-semibold">Honest by design</p>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              Scores are explainable prototype rules, not a black box. Assistant responses are clearly labelled as simulated until an
              LLM is connected.
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
