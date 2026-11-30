import { CircleAlert, CircleCheck, Lightbulb } from 'lucide-react'
import { PriorityBadge } from '@/components/common/badges'
import type { LeadScore } from '@/lib/scoring'

export function ScoreBreakdown({ score }: { score: LeadScore }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-navy text-white">
          <span className="text-2xl leading-none font-bold">{score.total}</span>
          <span className="text-[10px] opacity-75">/ 100</span>
        </div>
        <div className="flex flex-col gap-1">
          <PriorityBadge priority={score.priority} />
          <p className="text-xs text-muted-foreground">Prototype rule-based score — transparent and explainable, not a trained ML model.</p>
        </div>
      </div>
      <ul className="flex flex-col gap-2.5">
        {score.factors.map((f) => (
          <li key={f.key} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{f.label}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {f.points}/{f.max}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <div className="h-full rounded-full bg-teal" style={{ width: `${(f.points / f.max) * 100}%` }} />
            </div>
            <p className="text-xs text-muted-foreground">{f.detail}</p>
          </li>
        ))}
      </ul>
      {score.strengths.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Why this score</p>
          {score.strengths.map((s) => (
            <p key={s} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              {s}
            </p>
          ))}
          {score.gaps.map((s) => (
            <p key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
              {s}
            </p>
          ))}
        </div>
      )}
      <p className="flex items-start gap-2 rounded-lg bg-teal-soft p-3 text-sm">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
        <span>
          <span className="font-semibold">Recommended next action: </span>
          {score.nextAction}
        </span>
      </p>
    </div>
  )
}
