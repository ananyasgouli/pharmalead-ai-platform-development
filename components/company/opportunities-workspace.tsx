'use client'

import { useMemo, useState } from 'react'
import { CalendarPlus, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { HealthBadge, StageBadge } from '@/components/common/badges'
import { FormField } from '@/components/common/form-field'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { StatCard } from '@/components/common/stat-card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FOLLOW_UP_TYPES, STAGES } from '@/lib/constants'
import { formatDate, formatLakh, toDateInput } from '@/lib/format'
import { opportunitiesForEmployee, opportunityHealth } from '@/lib/lead-utils'
import { useStore } from '@/lib/store'
import type { FollowUpType, OpportunityStage } from '@/lib/types'
import { AlarmClock, IndianRupee, Trophy, TrendingUp } from 'lucide-react'

export function OpportunitiesWorkspace() {
  const { opportunities, leads, reps, currentEmployee, setOpportunityStage, scheduleFollowUp, completeFollowUp } = useStore()
  const mine = useMemo(() => opportunitiesForEmployee(currentEmployee, opportunities), [currentEmployee, opportunities])
  const [stageFilter, setStageFilter] = useState('')
  const [followUpFor, setFollowUpFor] = useState<string | null>(null)
  const [fu, setFu] = useState({ date: toDateInput(new Date(Date.now() + 2 * 86400000)), type: 'Call', notes: '' })
  const [fuError, setFuError] = useState('')

  const rows = mine
    .filter((o) => !stageFilter || o.stage === stageFilter)
    .map((o) => ({ o, lead: leads.find((l) => l.id === o.leadId), rep: reps.find((r) => r.id === o.repId), health: opportunityHealth(o) }))
    .sort((a, b) => (a.o.nextFollowUp ?? '9').localeCompare(b.o.nextFollowUp ?? '9'))

  const open = mine.filter((o) => o.stage !== 'Converted' && o.stage !== 'Lost')
  const dueCount = open.filter((o) => ['Overdue', 'Follow-up Due'].includes(opportunityHealth(o))).length
  const activeOpp = mine.find((o) => o.id === followUpFor)

  function submitFollowUp(e: React.FormEvent) {
    e.preventDefault()
    if (!followUpFor) return
    if (!fu.date || fu.date < toDateInput(new Date())) {
      setFuError('Choose today or a future date.')
      return
    }
    scheduleFollowUp(followUpFor, { date: fu.date, type: fu.type as FollowUpType, notes: fu.notes.trim() })
    toast.success('Follow-up scheduled')
    setFollowUpFor(null)
    setFu({ date: toDateInput(new Date(Date.now() + 2 * 86400000)), type: 'Call', notes: '' })
    setFuError('')
  }

  return (
    <>
      <PageHeader title="Opportunity tracking" description="Move deals through the pipeline, schedule follow-ups, and catch stalled opportunities early." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Open opportunities" value={open.length} icon={TrendingUp} />
        <StatCard label="Pipeline value" value={formatLakh(open.reduce((s, o) => s + o.estimatedValue, 0))} icon={IndianRupee} tone="teal" hint="Estimated (demo)" />
        <StatCard label="Follow-ups due" value={dueCount} icon={AlarmClock} tone="warning" />
        <StatCard label="Converted" value={mine.filter((o) => o.stage === 'Converted').length} icon={Trophy} tone="success" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <NativeSelect aria-label="Filter by stage" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} options={STAGES} placeholder="All stages" className="w-48" />
        <p className="text-xs text-muted-foreground">{rows.length} opportunities</p>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Hospital</th>
              <th scope="col" className="px-4 py-3 font-medium">Stage</th>
              <th scope="col" className="px-4 py-3 font-medium">Health</th>
              <th scope="col" className="px-4 py-3 font-medium">Value</th>
              <th scope="col" className="px-4 py-3 font-medium">Representative</th>
              <th scope="col" className="px-4 py-3 font-medium">Last contact</th>
              <th scope="col" className="px-4 py-3 font-medium">Next follow-up</th>
              <th scope="col" className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(({ o, lead, rep, health }) => {
              const pending = o.followUps.filter((f) => !f.completed).sort((a, b) => a.date.localeCompare(b.date))[0]
              return (
                <tr key={o.id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium">{lead?.hospitalName}</p>
                    <p className="text-xs text-muted-foreground">
                      {lead?.productInterest} · {lead?.city}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <label className="sr-only" htmlFor={`stage-${o.id}`}>
                      Stage for {lead?.hospitalName}
                    </label>
                    <NativeSelect
                      id={`stage-${o.id}`}
                      value={o.stage}
                      options={STAGES}
                      className="h-8 w-40 text-xs"
                      onChange={(e) => {
                        setOpportunityStage(o.id, e.target.value as OpportunityStage)
                        toast.success(`Moved to ${e.target.value}`)
                      }}
                    />
                    <StageBadge stage={o.stage} className="mt-1.5" />
                  </td>
                  <td className="px-4 py-3">
                    <HealthBadge health={health} />
                  </td>
                  <td className="px-4 py-3 font-medium">{formatLakh(o.estimatedValue)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{rep?.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(o.lastContact)}</td>
                  <td className="px-4 py-3">
                    {pending ? (
                      <div className="flex flex-col gap-1">
                        <span>
                          {formatDate(pending.date)} · {pending.type}
                        </span>
                        <button
                          type="button"
                          className="inline-flex w-fit items-center gap-1 text-xs font-medium text-success hover:underline"
                          onClick={() => {
                            completeFollowUp(o.id, pending.id)
                            toast.success('Follow-up marked complete')
                          }}
                        >
                          <CheckCircle2 className="size-3" aria-hidden="true" />
                          Mark done
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {o.stage !== 'Converted' && o.stage !== 'Lost' && (
                      <Button size="sm" variant="outline" onClick={() => setFollowUpFor(o.id)}>
                        <CalendarPlus data-icon="inline-start" aria-hidden="true" />
                        Follow-up
                      </Button>
                    )}
                  </td>
                </tr>
              )
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                  No opportunities yet. Assign a lead to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!followUpFor} onOpenChange={(o) => !o && setFollowUpFor(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule follow-up</DialogTitle>
            <DialogDescription>{leads.find((l) => l.id === activeOpp?.leadId)?.hospitalName}</DialogDescription>
          </DialogHeader>
          <form id="fu-form" onSubmit={submitFollowUp} noValidate className="grid gap-4 sm:grid-cols-2">
            <FormField id="fu-date" label="Date" error={fuError}>
              <Input id="fu-date" type="date" value={fu.date} min={toDateInput(new Date())} onChange={(e) => setFu((p) => ({ ...p, date: e.target.value }))} />
            </FormField>
            <FormField id="fu-type" label="Type">
              <NativeSelect id="fu-type" value={fu.type} options={FOLLOW_UP_TYPES} onChange={(e) => setFu((p) => ({ ...p, type: e.target.value }))} />
            </FormField>
            <FormField id="fu-notes" label="Notes" optional className="sm:col-span-2">
              <Textarea id="fu-notes" rows={3} value={fu.notes} onChange={(e) => setFu((p) => ({ ...p, notes: e.target.value }))} placeholder="Agenda, documents to share…" />
            </FormField>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFollowUpFor(null)}>
              Cancel
            </Button>
            <Button type="submit" form="fu-form">
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
