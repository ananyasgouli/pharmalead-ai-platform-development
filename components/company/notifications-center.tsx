'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlarmClock, Bell, Flame, Inbox, PauseCircle, UserPlus } from 'lucide-react'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/lib/format'
import { useStore } from '@/lib/store'
import type { NotificationType } from '@/lib/types'
import { cn } from '@/lib/utils'

const ICONS: Record<NotificationType, typeof Bell> = {
  'New Inquiry': Inbox,
  'Lead Assignment': UserPlus,
  'Follow-up Reminder': AlarmClock,
  'High Priority': Flame,
  'Stalled Opportunity': PauseCircle,
}

const TYPES = Object.keys(ICONS) as NotificationType[]

export function NotificationsCenter() {
  const { notifications, currentEmployee, markNotificationRead, markAllNotificationsRead } = useStore()
  const [filter, setFilter] = useState<NotificationType | 'All' | 'Unread'>('All')
  const isRep = currentEmployee?.role === 'Sales Representative'
  const visible = notifications
    .filter((n) => (isRep ? n.repId === currentEmployee?.repId : true))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const rows = visible.filter((n) => (filter === 'All' ? true : filter === 'Unread' ? !n.read : n.type === filter))

  return (
    <>
      <PageHeader
        title="Notifications"
        description="New inquiries, assignments, reminders and stalled deals. Email/SMS delivery is simulated in this prototype."
        actions={
          <Button variant="outline" onClick={markAllNotificationsRead} disabled={!visible.some((n) => !n.read)}>
            Mark all as read
          </Button>
        }
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notifications">
        {(['All', 'Unread', ...TYPES] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
            className={cn('rounded-full border px-3 py-1 text-xs font-medium', filter === t ? 'border-navy bg-navy text-white' : 'bg-card text-muted-foreground hover:text-foreground')}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="flex flex-col divide-y rounded-xl border bg-card">
        {rows.map((n) => {
          const Icon = ICONS[n.type]
          return (
            <li key={n.id} className={cn('flex items-start gap-3 p-4', !n.read && 'bg-teal-soft/30')}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-soft text-navy">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                  {n.title}
                  {!n.read && <span className="size-2 rounded-full bg-teal" aria-label="Unread" />}
                </p>
                <p className="text-sm text-muted-foreground">{n.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {n.type} · {formatDateTime(n.createdAt)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                {n.leadId && (
                  <Link href={`/company/leads?lead=${n.leadId}`} className="text-xs font-medium text-teal hover:underline" onClick={() => markNotificationRead(n.id)}>
                    View lead
                  </Link>
                )}
                {!n.read && (
                  <button type="button" className="text-xs text-muted-foreground hover:text-foreground" onClick={() => markNotificationRead(n.id)}>
                    Mark read
                  </button>
                )}
              </div>
            </li>
          )
        })}
        {rows.length === 0 && <li className="p-10 text-center text-sm text-muted-foreground">No notifications here.</li>}
      </ul>
    </>
  )
}
