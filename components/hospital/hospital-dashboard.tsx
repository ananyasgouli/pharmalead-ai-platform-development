'use client'

import Link from 'next/link'
import { CheckCircle2, Clock3, FilePlus2, FileText, Mail, MapPin, Phone, Stethoscope } from 'lucide-react'
import { SampleTag } from '@/components/common/badges'
import { PageHeader } from '@/components/common/page-header'
import { StatCard } from '@/components/common/stat-card'
import { InquiryList } from '@/components/hospital/inquiry-list'
import { buttonVariants } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function HospitalDashboard() {
  const { currentHospital: h, leads } = useStore()
  if (!h) return null
  const mine = leads.filter((l) => l.hospitalId === h.id)
  const completed = mine.filter((l) => l.status === 'Closed').length

  return (
    <>
      <PageHeader
        title={`Welcome back, ${h.contactPerson.split(' ')[0]}`}
        description={`Here's the latest on inquiries from ${h.name}.`}
        actions={
          <Link href="/hospital/inquiries/new" className={cn(buttonVariants({ size: 'lg' }), 'h-10 px-4')}>
            <FilePlus2 data-icon="inline-start" aria-hidden="true" />
            Submit New Inquiry
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total inquiries" value={mine.length} icon={FileText} />
            <StatCard label="Pending" value={mine.length - completed} icon={Clock3} tone="warning" hint="Awaiting completion" />
            <StatCard label="Completed" value={completed} icon={CheckCircle2} tone="success" />
          </div>
          <section aria-labelledby="recent-heading" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 id="recent-heading" className="text-lg font-semibold">Recent inquiries</h2>
              <Link href="/hospital/inquiries" className="text-sm font-medium text-teal hover:underline">
                View all
              </Link>
            </div>
            <InquiryList inquiries={mine.slice(0, 5)} emptyText="You haven't submitted any inquiries yet." />
          </section>
        </div>
        <aside aria-labelledby="profile-heading" className="h-fit rounded-xl border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 id="profile-heading" className="font-semibold">Hospital profile</h2>
            {h.isSample && <SampleTag />}
          </div>
          <p className="mt-3 font-heading text-lg font-semibold text-navy">{h.name}</p>
          <p className="text-sm text-muted-foreground">{h.type}</p>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Stethoscope className="size-4 text-muted-foreground" aria-hidden="true" />
              {h.department}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />
              {h.city}, {h.state}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-muted-foreground" aria-hidden="true" />
              {h.phone}
            </li>
            <li className="flex items-center gap-2.5 break-all">
              <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {h.email}
            </li>
          </ul>
        </aside>
      </div>
    </>
  )
}
