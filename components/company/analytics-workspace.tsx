'use client'

import { useMemo } from 'react'
import { Clock, Percent, Target, Users } from 'lucide-react'
import { DonutChart, HorizontalBarChart, PipelineChart } from '@/components/company/charts'
import { PageHeader } from '@/components/common/page-header'
import { StatCard } from '@/components/common/stat-card'
import { formatLakh } from '@/lib/format'
import { useScoredLeads, useStore } from '@/lib/store'

function countBy<T>(items: T[], key: (t: T) => string) {
  const map = new Map<string, number>()
  items.forEach((i) => map.set(key(i), (map.get(key(i)) ?? 0) + 1))
  return [...map.entries()].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function AnalyticsWorkspace() {
  const { leads, opportunities, reps } = useStore()
  const scored = useScoredLeads(leads)

  const stats = useMemo(() => {
    const converted = opportunities.filter((o) => o.stage === 'Converted').length
    const closed = opportunities.filter((o) => o.stage === 'Converted' || o.stage === 'Lost').length
    const assignedPct = leads.length ? Math.round((leads.filter((l) => l.assignedRepId).length / leads.length) * 100) : 0
    const avgScore = scored.length ? Math.round(scored.reduce((s, x) => s + x.score.total, 0) / scored.length) : 0
    return { converted, winRate: closed ? Math.round((converted / closed) * 100) : 0, assignedPct, avgScore }
  }, [leads, opportunities, scored])

  const repPerf = reps
    .map((r) => {
      const opps = opportunities.filter((o) => o.repId === r.id)
      const won = opps.filter((o) => o.stage === 'Converted')
      return { rep: r, total: opps.length, won: won.length, value: won.reduce((s, o) => s + o.estimatedValue, 0) }
    })
    .sort((a, b) => b.value - a.value)

  return (
    <>
      <PageHeader title="Analytics" description="Lead flow, pipeline health and team performance. Figures reflect demonstration data." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total leads" value={leads.length} icon={Users} />
        <StatCard label="Win rate" value={`${stats.winRate}%`} icon={Percent} tone="success" hint={`${stats.converted} converted`} />
        <StatCard label="Avg. lead score" value={stats.avgScore} icon={Target} tone="teal" />
        <StatCard label="Leads assigned" value={`${stats.assignedPct}%`} icon={Clock} tone="warning" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Pipeline by stage">
          <PipelineChart opportunities={opportunities} />
        </Panel>
        <Panel title="Leads by priority">
          <DonutChart data={countBy(scored, (s) => s.score.priority)} />
        </Panel>
        <Panel title="Leads by product">
          <HorizontalBarChart data={countBy(leads, (l) => l.productInterest)} label="Leads" />
        </Panel>
        <Panel title="Leads by source">
          <HorizontalBarChart data={countBy(leads, (l) => l.source)} label="Leads" />
        </Panel>
        <Panel title="Leads by city">
          <HorizontalBarChart data={countBy(leads, (l) => l.city).slice(0, 8)} label="Leads" />
        </Panel>
        <Panel title="Representative performance">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="py-2 font-medium">Representative</th>
                  <th scope="col" className="py-2 text-right font-medium">Opportunities</th>
                  <th scope="col" className="py-2 text-right font-medium">Won</th>
                  <th scope="col" className="py-2 text-right font-medium">Won value</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {repPerf.map((r) => (
                  <tr key={r.rep.id}>
                    <td className="py-2">
                      <p className="font-medium">{r.rep.name}</p>
                      <p className="text-xs text-muted-foreground">{r.rep.city}</p>
                    </td>
                    <td className="py-2 text-right">{r.total}</td>
                    <td className="py-2 text-right">{r.won}</td>
                    <td className="py-2 text-right font-medium">{formatLakh(r.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  )
}
