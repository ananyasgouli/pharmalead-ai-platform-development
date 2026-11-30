'use client'

import { useState } from 'react'
import { CheckCircle2, Info } from 'lucide-react'
import { toast } from 'sonner'
import { PriorityBadge, ScorePill } from '@/components/common/badges'
import { PageHeader } from '@/components/common/page-header'
import { ScoreBreakdown } from '@/components/company/score-breakdown'
import { Button } from '@/components/ui/button'
import { SCORING_RULES } from '@/lib/scoring'
import { useScoredLeads, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function QualificationWorkspace() {
  const { leads, qualifyLead } = useStore()
  const scored = useScoredLeads(leads)
  const [tab, setTab] = useState<'pending' | 'qualified'>('pending')
  const list = scored
    .filter((s) => (tab === 'pending' ? !s.lead.qualified : s.lead.qualified))
    .filter((s) => s.lead.status !== 'Closed' || tab === 'qualified')
    .sort((a, b) => b.score.total - a.score.total)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = list.find((s) => s.lead.id === selectedId) ?? list[0]

  return (
    <>
      <PageHeader title="AI lead qualification" description="Every lead is scored 0–100 using transparent prototype rules so the team can focus on the best opportunities first." />
      <details className="group rounded-xl border bg-card p-4 text-sm">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-medium">
          <Info className="size-4 text-teal" aria-hidden="true" />
          How the prototype score works
          <span className="ml-auto text-xs text-muted-foreground group-open:hidden">Show</span>
        </summary>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SCORING_RULES.map((r) => (
            <li key={r.label} className="rounded-lg bg-muted/50 p-3">
              <p className="font-medium">
                {r.label} <span className="font-mono text-xs text-muted-foreground">· up to {r.max}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{r.rule}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">High ≥ 75 · Medium 50–74 · Low &lt; 50. This is a rule-based prototype, not a trained machine-learning model.</p>
      </details>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <section aria-label="Lead queue" className="flex flex-col gap-3">
          <div role="tablist" aria-label="Qualification state" className="flex w-fit gap-1 rounded-lg bg-muted p-1">
            {(['pending', 'qualified'] as const).map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                onClick={() => {
                  setTab(t)
                  setSelectedId(null)
                }}
                className={cn('rounded-md px-3 py-1.5 text-sm font-medium capitalize', tab === t ? 'bg-card shadow-xs' : 'text-muted-foreground')}
              >
                {t === 'pending' ? 'Awaiting review' : 'Qualified'} ({scored.filter((s) => (t === 'pending' ? !s.lead.qualified && s.lead.status !== 'Closed' : s.lead.qualified)).length})
              </button>
            ))}
          </div>
          <ul className="flex flex-col gap-2">
            {list.map(({ lead, score }) => (
              <li key={lead.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  aria-pressed={selected?.lead.id === lead.id}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border bg-card p-3 text-left transition-colors hover:border-teal/50',
                    selected?.lead.id === lead.id && 'border-teal ring-2 ring-teal/20',
                  )}
                >
                  <ScorePill score={score.total} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{lead.hospitalName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {lead.productInterest} · {lead.hospitalType} · {lead.city}
                    </p>
                  </div>
                  <PriorityBadge priority={score.priority} />
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No leads in this queue.</li>}
          </ul>
        </section>
        {selected && (
          <aside aria-label="Score explanation" className="h-fit rounded-xl border bg-card p-5 lg:sticky lg:top-20">
            <p className="text-xs text-muted-foreground">{selected.lead.reference}</p>
            <h2 className="mb-4 font-semibold">{selected.lead.hospitalName}</h2>
            <ScoreBreakdown score={selected.score} />
            {!selected.lead.qualified ? (
              <Button
                className="mt-4 w-full"
                size="lg"
                onClick={() => {
                  qualifyLead(selected.lead.id)
                  toast.success(`${selected.lead.hospitalName} qualified`)
                  setSelectedId(null)
                }}
              >
                Confirm qualification
              </Button>
            ) : (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-success">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Qualified
              </p>
            )}
          </aside>
        )}
      </div>
    </>
  )
}
