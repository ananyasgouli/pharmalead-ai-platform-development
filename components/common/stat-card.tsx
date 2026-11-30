import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'navy',
}: {
  label: string
  value: React.ReactNode
  hint?: string
  icon: LucideIcon
  tone?: 'navy' | 'teal' | 'warning' | 'destructive' | 'success'
}) {
  const tones = {
    navy: 'bg-navy-soft text-navy',
    teal: 'bg-teal-soft text-teal',
    warning: 'bg-warning/12 text-[oklch(0.52_0.12_65)]',
    destructive: 'bg-destructive/10 text-destructive',
    success: 'bg-success/12 text-success',
  }
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className={cn('flex size-8 items-center justify-center rounded-lg', tones[tone])} aria-hidden="true">
          <Icon className="size-4" />
        </span>
      </div>
      <div className="flex flex-col gap-0.5">
        <p className="font-heading text-2xl font-bold tabular-nums text-foreground">{value}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}
