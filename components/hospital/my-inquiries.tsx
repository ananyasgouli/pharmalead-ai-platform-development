'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FilePlus2, Search } from 'lucide-react'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { InquiryList } from '@/components/hospital/inquiry-list'
import { buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { INQUIRY_STATUSES } from '@/lib/constants'
import { useStore } from '@/lib/store'

export function MyInquiries() {
  const { currentHospital, leads } = useStore()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  if (!currentHospital) return null

  const term = q.trim().toLowerCase()
  const mine = leads
    .filter((l) => l.hospitalId === currentHospital.id)
    .filter((l) => !status || l.status === status)
    .filter((l) => !term || `${l.reference} ${l.productInterest} ${l.department}`.toLowerCase().includes(term))

  return (
    <>
      <PageHeader
        title="My inquiries"
        description="Track the status of every inquiry your organisation has submitted."
        actions={
          <Link href="/hospital/inquiries/new" className={buttonVariants({ size: 'lg' })}>
            <FilePlus2 data-icon="inline-start" aria-hidden="true" />
            New inquiry
          </Link>
        }
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by reference or product" className="pl-9" aria-label="Search inquiries" />
        </div>
        <NativeSelect
          aria-label="Filter by status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={INQUIRY_STATUSES}
          placeholder="All statuses"
          className="sm:w-48"
        />
      </div>
      <InquiryList inquiries={mine} emptyText="No inquiries match your filters." />
    </>
  )
}
