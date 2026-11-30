import { Check } from 'lucide-react'
import { INQUIRY_STATUSES } from '@/lib/constants'
import type { InquiryStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

export function InquiryTimeline({ status }: { status: InquiryStatus }) {
  const current = INQUIRY_STATUSES.indexOf(status)
  return (
    <ol className="flex items-start" aria-label={`Inquiry status: ${status}`}>
      {INQUIRY_STATUSES.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={s} className="flex flex-1 flex-col items-center gap-2 text-center" aria-current={active ? 'step' : undefined}>
            <div className="flex w-full items-center">
              <span className={cn('h-0.5 flex-1', i === 0 ? 'opacity-0' : i <= current ? 'bg-teal' : 'bg-border')} />
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-semibold',
                  done && 'border-teal bg-teal text-white',
                  active && 'border-teal bg-teal-soft text-teal',
                  !done && !active && 'border-border bg-card text-muted-foreground',
                )}
              >
                {done ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
              </span>
              <span className={cn('h-0.5 flex-1', i === INQUIRY_STATUSES.length - 1 ? 'opacity-0' : i < current ? 'bg-teal' : 'bg-border')} />
            </div>
            <span className={cn('text-[11px] leading-tight', active ? 'font-semibold text-foreground' : 'text-muted-foreground')}>{s}</span>
          </li>
        )
      })}
    </ol>
  )
}
