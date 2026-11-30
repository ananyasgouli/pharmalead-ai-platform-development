import { cn } from '@/lib/utils'
import type { OpportunityHealth } from '@/lib/lead-utils'
import type { Availability, InquiryStatus, OpportunityStage, Priority } from '@/lib/types'

const base = 'inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium whitespace-nowrap'

const STATUS: Record<InquiryStatus, string> = {
  Submitted: 'border-navy/15 bg-navy-soft text-navy',
  'Under Review': 'border-warning/30 bg-warning/10 text-[oklch(0.48_0.11_65)]',
  Contacted: 'border-teal/25 bg-teal-soft text-[oklch(0.42_0.08_195)]',
  'In Progress': 'border-chart-4/30 bg-chart-4/10 text-[oklch(0.4_0.08_255)]',
  Closed: 'border-border bg-muted text-muted-foreground',
}

export function StatusBadge({ status, className }: { status: InquiryStatus; className?: string }) {
  return <span className={cn(base, STATUS[status], className)}>{status}</span>
}

const PRIORITY: Record<Priority, string> = {
  High: 'border-destructive/25 bg-destructive/10 text-destructive',
  Medium: 'border-warning/30 bg-warning/10 text-[oklch(0.48_0.11_65)]',
  Low: 'border-border bg-muted text-muted-foreground',
}

const DOT: Record<Priority, string> = { High: 'bg-destructive', Medium: 'bg-warning', Low: 'bg-muted-foreground/60' }

export function PriorityBadge({ priority, className }: { priority: Priority; className?: string }) {
  return (
    <span className={cn(base, PRIORITY[priority], className)}>
      <span className={cn('size-1.5 rounded-full', DOT[priority])} aria-hidden="true" />
      {priority}
    </span>
  )
}

const STAGE: Record<OpportunityStage, string> = {
  New: 'border-navy/15 bg-navy-soft text-navy',
  Qualified: 'border-chart-4/30 bg-chart-4/10 text-[oklch(0.4_0.08_255)]',
  Contacted: 'border-teal/25 bg-teal-soft text-[oklch(0.42_0.08_195)]',
  'Demo Scheduled': 'border-teal/40 bg-teal/15 text-[oklch(0.38_0.08_195)]',
  Negotiation: 'border-warning/30 bg-warning/10 text-[oklch(0.48_0.11_65)]',
  Converted: 'border-success/30 bg-success/10 text-[oklch(0.42_0.1_165)]',
  Lost: 'border-destructive/25 bg-destructive/10 text-destructive',
}

export function StageBadge({ stage, className }: { stage: OpportunityStage; className?: string }) {
  return <span className={cn(base, STAGE[stage], className)}>{stage}</span>
}

const HEALTH: Record<OpportunityHealth, string> = {
  'On Track': 'border-success/30 bg-success/10 text-[oklch(0.42_0.1_165)]',
  'Follow-up Due': 'border-warning/30 bg-warning/10 text-[oklch(0.48_0.11_65)]',
  Overdue: 'border-destructive/25 bg-destructive/10 text-destructive',
  Stalled: 'border-destructive/25 bg-destructive/10 text-destructive',
  Won: 'border-success/30 bg-success/10 text-[oklch(0.42_0.1_165)]',
  Lost: 'border-border bg-muted text-muted-foreground',
}

export function HealthBadge({ health, className }: { health: OpportunityHealth; className?: string }) {
  return <span className={cn(base, HEALTH[health], className)}>{health}</span>
}

const AVAIL: Record<Availability, string> = {
  Available: 'border-success/30 bg-success/10 text-[oklch(0.42_0.1_165)]',
  Busy: 'border-warning/30 bg-warning/10 text-[oklch(0.48_0.11_65)]',
  'On Leave': 'border-border bg-muted text-muted-foreground',
}

export function AvailabilityBadge({ availability, className }: { availability: Availability; className?: string }) {
  return <span className={cn(base, AVAIL[availability], className)}>{availability}</span>
}

export function SampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn('inline-flex h-5 items-center rounded-md border border-dashed border-border px-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase', className)}
      title="Fictional demonstration record"
    >
      Demo
    </span>
  )
}

export function ScorePill({ score, className }: { score: number; className?: string }) {
  const tone = score >= 75 ? 'bg-destructive' : score >= 50 ? 'bg-warning' : 'bg-muted-foreground/50'
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="font-heading text-sm font-semibold tabular-nums text-foreground">{score}</span>
      <span className="h-1.5 w-12 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <span className={cn('block h-full rounded-full', tone)} style={{ width: `${score}%` }} />
      </span>
    </span>
  )
}
