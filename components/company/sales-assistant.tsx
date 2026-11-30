'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Bot, Copy, HelpCircle, Lightbulb, Mail, PhoneCall } from 'lucide-react'
import { toast } from 'sonner'
import { PriorityBadge } from '@/components/common/badges'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { buildAssistantBrief } from '@/lib/assistant'
import { leadsForEmployee } from '@/lib/lead-utils'
import { scoreLead } from '@/lib/scoring'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

function CopyBlock({ title, icon: Icon, text }: { title: string; icon: typeof Mail; text: string }) {
  return (
    <section className="flex flex-col gap-2 rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold">
          <Icon className="size-4 text-teal" aria-hidden="true" />
          {title}
        </h3>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            navigator.clipboard?.writeText(text)
            toast.success(`${title} copied`)
          }}
        >
          <Copy data-icon="inline-start" aria-hidden="true" />
          Copy
        </Button>
      </div>
      <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">{text}</pre>
    </section>
  )
}

export function SalesAssistant() {
  const { leads, reps, currentEmployee } = useStore()
  const params = useSearchParams()
  const visible = useMemo(() => leadsForEmployee(currentEmployee, leads).filter((l) => l.status !== 'Closed'), [currentEmployee, leads])
  const [leadId, setLeadId] = useState(params.get('lead') ?? visible[0]?.id ?? '')
  const [tab, setTab] = useState<'email' | 'call'>('email')
  const lead = visible.find((l) => l.id === leadId) ?? visible[0]

  if (!lead) {
    return (
      <>
        <PageHeader title="Sales assistant" />
        <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No open leads available.</p>
      </>
    )
  }

  const score = scoreLead(lead)
  const repName = reps.find((r) => r.id === lead.assignedRepId)?.name ?? currentEmployee?.name ?? 'Your representative'
  const brief = buildAssistantBrief(lead, score, repName)

  return (
    <>
      <PageHeader
        title="Sales assistant"
        description="Prepare for outreach with a lead summary, discovery questions and ready-to-send drafts."
        actions={
          <NativeSelect
            aria-label="Select lead"
            value={lead.id}
            onChange={(e) => setLeadId(e.target.value)}
            options={visible.map((l) => ({ value: l.id, label: `${l.hospitalName} · ${l.productInterest}` }))}
            className="w-full sm:w-80"
          />
        }
      />
      <p className="flex items-center gap-2 rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
        <Bot className="size-4 shrink-0" aria-hidden="true" />
        Prototype assistant: drafts are generated from templates and lead data. Connecting an LLM via the AI SDK is a planned enhancement. Always review before sending.
      </p>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-4">
          <section className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">Lead summary</h2>
              <PriorityBadge priority={score.priority} />
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">{brief.summary}</p>
          </section>
          <section className="flex items-start gap-2 rounded-xl bg-teal-soft p-4 text-sm">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
            <p>
              <span className="font-semibold">Next best action: </span>
              {brief.nextAction}
            </p>
          </section>
          <section className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <h2 className="flex items-center gap-2 font-semibold">
              <HelpCircle className="size-4 text-teal" aria-hidden="true" />
              Discovery questions
            </h2>
            <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm">
              {brief.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </section>
          <section className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <h2 className="font-semibold">Key talking points</h2>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
              {brief.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>
        <div className="flex flex-col gap-3">
          <div role="tablist" aria-label="Draft type" className="flex w-fit gap-1 rounded-lg bg-muted p-1">
            {(
              [
                ['email', 'Email draft', Mail],
                ['call', 'Call script', PhoneCall],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn('inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium', tab === key ? 'bg-card shadow-xs' : 'text-muted-foreground')}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          {tab === 'email' ? <CopyBlock title="Email draft" icon={Mail} text={brief.email} /> : <CopyBlock title="Call script" icon={PhoneCall} text={brief.call} />}
        </div>
      </div>
    </>
  )
}
