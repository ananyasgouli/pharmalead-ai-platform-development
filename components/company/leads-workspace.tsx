'use client'

import { useMemo, useState } from 'react'
import { Copy, Search } from 'lucide-react'
import { PriorityBadge, SampleTag, ScorePill, StatusBadge } from '@/components/common/badges'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { AddLeadDialog } from '@/components/company/add-lead-dialog'
import { LeadDetailSheet } from '@/components/company/lead-detail-sheet'
import { Input } from '@/components/ui/input'
import { CITIES, HOSPITAL_TYPES, INQUIRY_STATUSES, PRIORITIES, PRODUCTS } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import { canManageLeads, findDuplicateIds, leadsForEmployee } from '@/lib/lead-utils'
import { useScoredLeads, useStore } from '@/lib/store'

const FILTERS = [
  { key: 'city', label: 'City', options: CITIES },
  { key: 'type', label: 'Type', options: HOSPITAL_TYPES },
  { key: 'product', label: 'Product', options: PRODUCTS },
  { key: 'status', label: 'Status', options: INQUIRY_STATUSES },
  { key: 'priority', label: 'Priority', options: PRIORITIES },
] as const

type FilterKey = (typeof FILTERS)[number]['key']

export function LeadsWorkspace() {
  const { leads, reps, currentEmployee } = useStore()
  const visible = useMemo(() => leadsForEmployee(currentEmployee, leads), [currentEmployee, leads])
  const scored = useScoredLeads(visible)
  const duplicates = useMemo(() => findDuplicateIds(leads), [leads])
  const [q, setQ] = useState('')
  const [filters, setFilters] = useState<Record<FilterKey, string>>({ city: '', type: '', product: '', status: '', priority: '' })
  const [selected, setSelected] = useState<string | null>(null)
  const manage = currentEmployee ? canManageLeads(currentEmployee.role) : false

  const term = q.trim().toLowerCase()
  const rows = scored
    .filter(({ lead: l, score: s }) => {
      if (filters.city && l.city !== filters.city) return false
      if (filters.type && l.hospitalType !== filters.type) return false
      if (filters.product && l.productInterest !== filters.product) return false
      if (filters.status && l.status !== filters.status) return false
      if (filters.priority && s.priority !== filters.priority) return false
      return !term || `${l.hospitalName} ${l.contactPerson} ${l.reference} ${l.email}`.toLowerCase().includes(term)
    })
    .sort((a, b) => b.lead.createdAt.localeCompare(a.lead.createdAt))

  const activeFilters = Object.values(filters).filter(Boolean).length

  return (
    <>
      <PageHeader
        title={manage ? 'All leads' : 'My assigned leads'}
        description={manage ? 'Every inquiry from the hospital portal, conferences, referrals and manual entry.' : 'Leads assigned to you by your sales manager.'}
        actions={manage ? <AddLeadDialog /> : undefined}
      />
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hospital, contact, email or reference" className="pl-9" aria-label="Search leads" />
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {FILTERS.map((f) => (
            <NativeSelect
              key={f.key}
              aria-label={`Filter by ${f.label}`}
              value={filters[f.key]}
              onChange={(e) => setFilters((p) => ({ ...p, [f.key]: e.target.value }))}
              options={f.options}
              placeholder={`All ${f.label.toLowerCase()}`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span aria-live="polite">
            Showing {rows.length} of {visible.length} leads
          </span>
          {activeFilters > 0 && (
            <button type="button" className="font-medium text-teal hover:underline" onClick={() => setFilters({ city: '', type: '', product: '', status: '', priority: '' })}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Hospital</th>
              <th scope="col" className="px-4 py-3 font-medium">Product</th>
              <th scope="col" className="px-4 py-3 font-medium">City</th>
              <th scope="col" className="px-4 py-3 font-medium">Score</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium">Representative</th>
              <th scope="col" className="px-4 py-3 font-medium">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(({ lead: l, score: s }) => (
              <tr key={l.id} className="cursor-pointer transition-colors hover:bg-muted/40" onClick={() => setSelected(l.id)}>
                <td className="px-4 py-3">
                  <button type="button" className="text-left font-medium hover:text-teal focus-visible:underline focus-visible:outline-none" onClick={() => setSelected(l.id)}>
                    {l.hospitalName}
                  </button>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="font-mono">{l.reference}</span>
                    {duplicates.has(l.id) && (
                      <span className="inline-flex items-center gap-1 rounded bg-warning/15 px-1.5 py-0.5 font-medium text-warning-foreground">
                        <Copy className="size-3" aria-hidden="true" />
                        Possible duplicate
                      </span>
                    )}
                    {l.isSample && <SampleTag />}
                  </div>
                </td>
                <td className="px-4 py-3">{l.productInterest}</td>
                <td className="px-4 py-3 text-muted-foreground">{l.city}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <ScorePill score={s.total} />
                    <PriorityBadge priority={s.priority} />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={l.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">{reps.find((r) => r.id === l.assignedRepId)?.name ?? '—'}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(l.createdAt)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No leads match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <LeadDetailSheet leadId={selected} onClose={() => setSelected(null)} />
    </>
  )
}
