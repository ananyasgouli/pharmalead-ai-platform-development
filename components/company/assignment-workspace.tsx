'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AlertTriangle, Check, MapPin, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { AvailabilityBadge, PriorityBadge, ScorePill } from '@/components/common/badges'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { activeLeadCount, rankReps } from '@/lib/assignment'
import { initials } from '@/lib/format'
import { useScoredLeads, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function AssignmentWorkspace() {
  const { leads, reps, assignLead } = useStore()
  const params = useSearchParams()
  const scored = useScoredLeads(leads)
  const [showAll, setShowAll] = useState(!!params.get('lead'))
  const queue = scored
    .filter((s) => s.lead.status !== 'Closed' && (showAll || !s.lead.assignedRepId))
    .sort((a, b) => b.score.total - a.score.total)
  const [selectedId, setSelectedId] = useState<string | null>(params.get('lead'))
  const selected = queue.find((s) => s.lead.id === selectedId) ?? queue[0]
  const ranked = useMemo(() => (selected ? rankReps(selected.lead, reps, leads) : []), [selected, reps, leads])

  return (
    <>
      <PageHeader
        title="Smart lead assignment"
        description="Representatives are ranked by territory, product expertise, hospital segment, workload and availability."
      />
      <section aria-label="Team workload" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {reps.map((r) => {
          const active = activeLeadCount(r.id, leads)
          const pct = Math.min(100, Math.round((active / r.capacity) * 100))
          return (
            <div key={r.id} className="flex flex-col gap-2 rounded-xl border bg-card p-3">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-navy-soft text-[10px] font-semibold text-navy" aria-hidden="true">
                  {initials(r.name)}
                </span>
                <p className="truncate text-sm font-medium">{r.name}</p>
              </div>
              <p className="text-xs text-muted-foreground">{r.city}</p>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="meter" aria-valuenow={active} aria-valuemin={0} aria-valuemax={r.capacity} aria-label={`${r.name} workload`}>
                <div className={cn('h-full rounded-full', pct >= 85 ? 'bg-destructive' : pct >= 60 ? 'bg-warning' : 'bg-teal')} style={{ width: `${pct}%` }} />
              </div>
              <p className="text-xs text-muted-foreground">
                {active}/{r.capacity} active
              </p>
            </div>
          )
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
        <section aria-labelledby="queue-h" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="queue-h" className="font-semibold">
              {showAll ? 'All open leads' : 'Unassigned leads'} ({queue.length})
            </h2>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} className="accent-teal" />
              Include assigned
            </label>
          </div>
          <ul className="flex flex-col gap-2">
            {queue.map(({ lead, score }) => (
              <li key={lead.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  aria-pressed={selected?.lead.id === lead.id}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border bg-card p-3 text-left hover:border-teal/50',
                    selected?.lead.id === lead.id && 'border-teal ring-2 ring-teal/20',
                  )}
                >
                  <ScorePill score={score.total} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{lead.hospitalName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {lead.productInterest} · {lead.city}
                      {lead.assignedRepId && ` · ${reps.find((r) => r.id === lead.assignedRepId)?.name}`}
                    </p>
                  </div>
                </button>
              </li>
            ))}
            {queue.length === 0 && <li className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">All leads are assigned.</li>}
          </ul>
        </section>

        {selected && (
          <section aria-labelledby="rec-h" className="flex flex-col gap-4">
            <div className="rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="rec-h" className="font-semibold">
                  {selected.lead.hospitalName}
                </h2>
                <PriorityBadge priority={selected.score.priority} />
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {selected.lead.city} · {selected.lead.hospitalType} · {selected.lead.productInterest}
              </p>
            </div>
            <ol className="flex flex-col gap-3">
              {ranked.map((m, i) => {
                const current = selected.lead.assignedRepId === m.rep.id
                return (
                  <li key={m.rep.id} className={cn('rounded-xl border bg-card p-4', i === 0 && m.eligible && 'border-teal/60 bg-teal-soft/40')}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white" aria-hidden="true">
                        {initials(m.rep.name)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-medium">
                          {m.rep.name}
                          {i === 0 && m.eligible && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-teal px-2 py-0.5 text-[10px] font-semibold text-white">
                              <Sparkles className="size-3" aria-hidden="true" />
                              Best match
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {m.rep.city} · {m.activeLeads}/{m.rep.capacity} active leads
                        </p>
                      </div>
                      <AvailabilityBadge availability={m.rep.availability} />
                      <div className="text-right">
                        <p className="text-lg leading-none font-bold text-navy">{m.score}</p>
                        <p className="text-[10px] text-muted-foreground">match</p>
                      </div>
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                      {m.reasons.map((r) => (
                        <li key={r} className="flex items-center gap-1 text-foreground/80">
                          <Check className="size-3 text-success" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                      {m.concerns.map((r) => (
                        <li key={r} className="flex items-center gap-1 text-muted-foreground">
                          <AlertTriangle className="size-3 text-warning" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-end">
                      <Button
                        size="sm"
                        variant={i === 0 && m.eligible ? 'default' : 'outline'}
                        disabled={current || !m.eligible}
                        onClick={() => {
                          assignLead(selected.lead.id, m.rep.id)
                          toast.success(`Assigned to ${m.rep.name}`, { description: `${m.rep.name} has been notified.` })
                          setSelectedId(null)
                        }}
                      >
                        {current ? 'Currently assigned' : !m.eligible ? 'Unavailable' : selected.lead.assignedRepId ? 'Reassign' : 'Assign'}
                      </Button>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        )}
      </div>
    </>
  )
}
