'use client'

import { useState } from 'react'
import { StatusBadge } from '@/components/common/badges'
import { InquiryTimeline } from '@/components/hospital/inquiry-timeline'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { formatDate } from '@/lib/format'
import type { Lead } from '@/lib/types'

export function InquiryList({ inquiries, emptyText }: { inquiries: Lead[]; emptyText: string }) {
  const [selected, setSelected] = useState<Lead | null>(null)

  if (!inquiries.length) {
    return <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">{emptyText}</p>
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Reference</th>
              <th scope="col" className="px-4 py-3 font-medium">Product interest</th>
              <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Department</th>
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Submitted</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {inquiries.map((i) => (
              <tr key={i.id} className="transition-colors hover:bg-muted/40">
                <td className="px-4 py-3 font-mono text-xs font-medium text-navy">{i.reference}</td>
                <td className="px-4 py-3 font-medium">{i.productInterest}</td>
                <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">{i.department}</td>
                <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{formatDate(i.createdAt)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={i.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <button type="button" onClick={() => setSelected(i)} className="text-sm font-medium text-teal hover:underline">
                    Track
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.reference}</DialogTitle>
                <DialogDescription>
                  {selected.productInterest} · {selected.department}
                </DialogDescription>
              </DialogHeader>
              <InquiryTimeline status={selected.status} />
              <dl className="grid gap-3 rounded-lg bg-muted/50 p-3 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Requirements</dt>
                  <dd className="mt-0.5 leading-relaxed">{selected.requirements}</dd>
                </div>
                {selected.expectedQuantity ? (
                  <div>
                    <dt className="text-xs text-muted-foreground">Expected quantity</dt>
                    <dd className="mt-0.5">{selected.expectedQuantity.toLocaleString('en-IN')} units</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-xs text-muted-foreground">Last updated</dt>
                  <dd className="mt-0.5">{formatDate(selected.updatedAt)}</dd>
                </div>
              </dl>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
