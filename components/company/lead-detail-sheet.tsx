'use client'

import Link from 'next/link'
import { Bot, Mail, MapPin, Phone } from 'lucide-react'
import { toast } from 'sonner'
import { SampleTag, StatusBadge } from '@/components/common/badges'
import { NativeSelect } from '@/components/common/native-select'
import { ScoreBreakdown } from '@/components/company/score-breakdown'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { INQUIRY_STATUSES } from '@/lib/constants'
import { formatDate, formatDateTime } from '@/lib/format'
import { canManageLeads } from '@/lib/lead-utils'
import { scoreLead } from '@/lib/scoring'
import { useStore } from '@/lib/store'
import type { InquiryStatus } from '@/lib/types'

export function LeadDetailSheet({ leadId, onClose }: { leadId: string | null; onClose: () => void }) {
  const { leads, reps, currentEmployee, setLeadStatus, qualifyLead } = useStore()
  const lead = leads.find((l) => l.id === leadId)
  const rep = reps.find((r) => r.id === lead?.assignedRepId)
  const manage = currentEmployee ? canManageLeads(currentEmployee.role) : false

  return (
    <Sheet open={!!lead} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        {lead && (
          <>
            <SheetHeader className="border-b">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">{lead.reference}</span>
                <StatusBadge status={lead.status} />
                {lead.isSample && <SampleTag />}
              </div>
              <SheetTitle className="text-lg">{lead.hospitalName}</SheetTitle>
              <SheetDescription>
                {lead.hospitalType} · {lead.productInterest}
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-6 px-4 pb-6">
              <section aria-label="Contact" className="grid gap-2 text-sm sm:grid-cols-2">
                <p className="font-medium sm:col-span-2">{lead.contactPerson}</p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="size-4" aria-hidden="true" /> {lead.phone}
                </p>
                <p className="flex items-center gap-2 break-all text-muted-foreground">
                  <Mail className="size-4 shrink-0" aria-hidden="true" /> {lead.email}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4" aria-hidden="true" /> {lead.city}, {lead.state}
                </p>
                <p className="text-muted-foreground">Source: {lead.source}</p>
              </section>

              <section aria-labelledby="req-h" className="flex flex-col gap-2 rounded-xl bg-muted/50 p-4 text-sm">
                <h3 id="req-h" className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Requirements · {lead.department}
                </h3>
                <p className="leading-relaxed">{lead.requirements}</p>
                {lead.expectedQuantity ? <p className="text-muted-foreground">Expected quantity: {lead.expectedQuantity.toLocaleString('en-IN')} units</p> : null}
                {lead.additionalInfo && <p className="text-muted-foreground">Notes: {lead.additionalInfo}</p>}
              </section>

              <section aria-label="Management" className="grid gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Inquiry status</span>
                  <NativeSelect
                    value={lead.status}
                    options={INQUIRY_STATUSES}
                    onChange={(e) => {
                      setLeadStatus(lead.id, e.target.value as InquiryStatus)
                      toast.success(`Status updated to ${e.target.value}`)
                    }}
                  />
                </label>
                <div className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Assigned representative</span>
                  <p className="flex h-8 items-center">{rep ? `${rep.name} · ${rep.city}` : <span className="text-muted-foreground">Unassigned</span>}</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:col-span-2">
                  {manage && !lead.qualified && (
                    <Button
                      onClick={() => {
                        qualifyLead(lead.id)
                        toast.success('Lead qualified')
                      }}
                    >
                      Mark as qualified
                    </Button>
                  )}
                  {manage && (
                    <Link href={`/company/assignment?lead=${lead.id}`} className={buttonVariants({ variant: 'outline' })}>
                      {rep ? 'Reassign' : 'Assign representative'}
                    </Link>
                  )}
                  <Link href={`/company/assistant?lead=${lead.id}`} className={buttonVariants({ variant: 'outline' })}>
                    <Bot data-icon="inline-start" aria-hidden="true" />
                    Sales assistant
                  </Link>
                </div>
              </section>

              <section aria-labelledby="score-h" className="flex flex-col gap-3">
                <h3 id="score-h" className="font-semibold">
                  Qualification score
                </h3>
                <ScoreBreakdown score={scoreLead(lead)} />
              </section>

              <section aria-labelledby="act-h" className="flex flex-col gap-3">
                <h3 id="act-h" className="font-semibold">
                  Activity
                </h3>
                <ol className="flex flex-col gap-3 border-l pl-4">
                  {lead.activity.map((a) => (
                    <li key={a.id} className="relative text-sm">
                      <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-card bg-teal" aria-hidden="true" />
                      <p>{a.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.actor} · {formatDateTime(a.at)}
                      </p>
                    </li>
                  ))}
                </ol>
                <p className="text-xs text-muted-foreground">Created {formatDate(lead.createdAt)}</p>
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
