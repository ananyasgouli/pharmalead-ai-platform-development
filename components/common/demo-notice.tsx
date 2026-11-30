import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoNotice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-start gap-2.5 rounded-lg border border-teal/25 bg-teal-soft px-3 py-2.5 text-xs leading-relaxed text-[oklch(0.36_0.07_195)]', className)}>
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
