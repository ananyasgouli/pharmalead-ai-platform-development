'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { AlarmClock, Flame, IndianRupee, Inbox, TrendingUp, UserX } from 'lucide-react'
import { HealthBadge, PriorityBadge, ScorePill } from '@/components/common/badges'
import { PageHeader } from '@/components/common/page-header'
import { StatCard } from '@/components/common/stat-card'
import { PipelineChart } from '@/components/company/charts'
import { formatDate, formatLakh } from '@/lib/format'
import { leadsForEmployee, opportunitiesForEmployee, opportunityHealth } from '@/lib/lead-utils'
import { useScoredLeads, useStore } from '@/lib/store'

export function CompanyDashboard() {
  const { leads, opportunities, currentEmployee } = useStore()
  const myLeads = useMemo(() => leadsForEmployee(currentEmployee, leads), [currentEmployee, leads])
  const myOpps = useMemo(() => opportunitiesForEmployee(currentEmployee, opportunities), [currentEmployee, opportunities])
  const scored = useScoredLeads(myLeads)
  if (!currentEmployee) return null

  const open = myOpps.filter((o) => o.stage !== 'Converted' && o.stage !== 'Lost')
  const won = myOpps.filter((o) => o.stage === 'Converted')
  const closed = won.length + myOpps.filter((o) => o.stage === 'Lost').length
  const pipeline = open.reduce((s, o) => s + o.estimatedValue, 0)
  const unassigned = myLeads.filter((l) => !l.assignedRepId).length
  const attention = myOpps
    .map((o) => ({ o, h: opportunityHealth(o), lead: leads.find((l) => l.id === o.leadId) }))
    .filter((x) => x.h === 'Overdue' || x.h === 'Stalled' || x.h === 'Follow-up Due')
    .slice(0, 5)
  const hot = scored
    .filter((s) => s.score.priority === 'High' && s.lead.status !== 'Closed')
    .sort((a, b) => b.score.total - a.score.total)
    .slice(0, 5)

  return (
    <>
      <PageHeader title={`Good day, ${currentEmployee.name.split(' ')[0]}`} description={`${currentEmployee.role} overview · ${formatDate(new Date().toISOString())}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total leads" value={myLeads.length} icon={Inbox} />
        <StatCard label="High priority" value={scored.filter((s) => s.score.priority === 'High').length} icon={Flame} tone="destructive" />
        <StatCard label="Open pipeline" value={formatLakh(pipeline)} icon={IndianRupee} tone="teal" hint={`${open.length} opportunities`} />
        <StatCard label="Win rate" value={closed ? `${Math.round((won.length / closed) * 100)}%` : '—'} icon={TrendingUp} tone="success" hint={`${won.length} converted`} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="pipe-h" className="rounded-xl border bg-card p-5">
          <h2 id="pipe-h" className="font-semibold">Pipeline by stage</h2>
          <p className="text-xs text-muted-foreground">Number of opportunities in each stage</p>
          <PipelineChart opportunities={myOpps} />
        </section>
        <section aria-labelledby="att-h" className="flex flex-col gap-3 rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 id="att-h" className="flex items-center gap-2 font-semibold">
              <AlarmClock className="size-4 text-warning" aria-hidden="true" />
              Needs attention
            </h2>
            <Link href="/company/opportunities" className="text-sm font-medium text-teal hover:underline">
              Pipeline
            </Link>
          </div>
          {unassigned > 0 && currentEmployee.role !== 'Sales Representative' && (
            <Link href="/company/assignment" className="flex items-center gap-3 rounded-lg border border-dashed p-3 text-sm hover:bg-muted/50">
              <UserX className="size-4 text-destructive" aria-hidden="true" />
              <span className="flex-1">
                <span className="font-semibold">{unassigned}</span> leads awaiting assignment
              </span>
            </Link>
          )}
          <ul className="flex flex-col divide-y">
            {attention.map(({ o, h, lead }) => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{lead?.hospitalName}</p>
                  <p className="text-xs text-muted-foreground">
                    {o.stage} · next {formatDate(o.nextFollowUp)}
                  </p>
                </div>
                <HealthBadge health={h} />
              </li>
            ))}
            {attention.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">Everything is on track.</li>}
          </ul>
        </section>
      </div>
      <section aria-labelledby="hot-h" className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="hot-h" className="font-semibold">Top high-priority leads</h2>
          <Link href="/company/leads" className="text-sm font-medium text-teal hover:underline">
            All leads
          </Link>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {hot.map(({ lead, score }) => (
            <li key={lead.id} className="flex flex-col gap-2 rounded-lg border p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium leading-tight">{lead.hospitalName}</p>
                <ScorePill score={score.total} />
              </div>
              <p className="text-xs text-muted-foreground">
                {lead.productInterest} · {lead.city}
              </p>
              <PriorityBadge priority={score.priority} className="w-fit" />
            </li>
          ))}
          {hot.length === 0 && <li className="text-sm text-muted-foreground">No open high-priority leads.</li>}
        </ul>
      </section>
    </>
  )
}
