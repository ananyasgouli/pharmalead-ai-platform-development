import Link from 'next/link'
import { Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({
  href = '/',
  inverted = false,
  className,
  subtitle,
}: {
  href?: string
  inverted?: boolean
  className?: string
  subtitle?: string
}) {
  return (
    <Link href={href} className={cn('flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50', className)}>
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-lg',
          inverted ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'bg-primary text-primary-foreground',
        )}
        aria-hidden="true"
      >
        <Activity className="size-5" strokeWidth={2.5} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-base font-bold tracking-tight', inverted ? 'text-white' : 'text-foreground')}>
          PharmaLead <span className={inverted ? 'text-sidebar-primary' : 'text-teal'}>AI</span>
        </span>
        {subtitle && (
          <span className={cn('mt-1 text-[11px] font-medium', inverted ? 'text-sidebar-foreground/70' : 'text-muted-foreground')}>
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  )
}
