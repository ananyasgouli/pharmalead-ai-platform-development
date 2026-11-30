'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { StatusBadge } from '@/components/common/badges'
import { DemoNotice } from '@/components/common/demo-notice'
import { FormField } from '@/components/common/form-field'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { InquiryTimeline } from '@/components/hospital/inquiry-timeline'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { DEPARTMENTS, PRODUCTS } from '@/lib/constants'
import { useStore } from '@/lib/store'
import type { Lead, ProductInterest } from '@/lib/types'

export function NewInquiryForm() {
  const { currentHospital, submitInquiry } = useStore()
  const [f, setF] = useState({
    productInterest: '',
    department: currentHospital?.department ?? '',
    requirements: '',
    expectedQuantity: '',
    additionalInfo: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState<Lead | null>(null)

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: k === 'expectedQuantity' ? e.target.value.replace(/\D/g, '').slice(0, 7) : e.target.value }))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!f.productInterest) next.productInterest = 'Select a product interest.'
    if (!f.department) next.department = 'Select a department.'
    if (f.requirements.trim().length < 20) next.requirements = 'Describe your requirements in at least 20 characters.'
    if (f.expectedQuantity && Number(f.expectedQuantity) <= 0) next.expectedQuantity = 'Enter a positive quantity.'
    setErrors(next)
    if (Object.keys(next).length) return
    const lead = submitInquiry({
      productInterest: f.productInterest as ProductInterest,
      department: f.department,
      requirements: f.requirements.trim(),
      expectedQuantity: f.expectedQuantity ? Number(f.expectedQuantity) : undefined,
      additionalInfo: f.additionalInfo.trim() || undefined,
    })
    if (lead) setSubmitted(lead)
  }

  if (submitted) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-success/12 text-success" aria-hidden="true">
            <CheckCircle2 className="size-7" />
          </span>
          <h1 className="text-2xl font-bold">Inquiry submitted</h1>
          <p className="text-sm text-muted-foreground">Our team will review it and assign a specialist representative.</p>
        </div>
        <div className="flex items-center justify-between rounded-xl border bg-muted/50 p-4">
          <div>
            <p className="text-xs text-muted-foreground">Reference number</p>
            <p className="font-mono text-lg font-semibold text-navy">{submitted.reference}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard?.writeText(submitted.reference)
              toast.success('Reference copied')
            }}
          >
            <Copy data-icon="inline-start" aria-hidden="true" />
            Copy
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Current status</p>
          <StatusBadge status={submitted.status} />
        </div>
        <InquiryTimeline status={submitted.status} />
        <div className="grid gap-2 sm:grid-cols-2">
          <Link href="/hospital/inquiries" className={buttonVariants({ size: 'lg' })}>
            Track my inquiries
          </Link>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              setSubmitted(null)
              setF({ productInterest: '', department: currentHospital?.department ?? '', requirements: '', expectedQuantity: '', additionalInfo: '' })
            }}
          >
            Submit another
          </Button>
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader title="Submit new inquiry" description="Tell us what your organisation needs. Clear details help us respond faster." />
      <form onSubmit={handleSubmit} noValidate className="grid max-w-3xl gap-5 rounded-2xl border bg-card p-5 shadow-xs md:grid-cols-2 md:p-6">
        <FormField id="productInterest" label="Product interest" error={errors.productInterest}>
          <NativeSelect
            id="productInterest"
            value={f.productInterest}
            onChange={set('productInterest')}
            options={PRODUCTS}
            placeholder="Select product"
            aria-invalid={!!errors.productInterest}
          />
        </FormField>
        <FormField id="department" label="Department" error={errors.department}>
          <NativeSelect id="department" value={f.department} onChange={set('department')} options={DEPARTMENTS} placeholder="Select department" aria-invalid={!!errors.department} />
        </FormField>
        <FormField id="requirements" label="Requirements" error={errors.requirements} className="md:col-span-2" hint="e.g. specific kits, dosage forms, timelines, tender or budget status.">
          <Textarea
            id="requirements"
            rows={4}
            value={f.requirements}
            onChange={set('requirements')}
            aria-invalid={!!errors.requirements}
            placeholder="We need immunohistochemistry panels for breast cancer screening, monthly supply from January…"
          />
        </FormField>
        <FormField id="expectedQuantity" label="Expected quantity" optional error={errors.expectedQuantity}>
          <Input id="expectedQuantity" inputMode="numeric" value={f.expectedQuantity} onChange={set('expectedQuantity')} placeholder="Units per month" />
        </FormField>
        <FormField id="additionalInfo" label="Additional information" optional className="md:col-span-2">
          <Textarea id="additionalInfo" rows={3} value={f.additionalInfo} onChange={set('additionalInfo')} placeholder="Preferred contact time, existing suppliers, etc." />
        </FormField>
        <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
          <DemoNotice className="md:max-w-md">Demo mode: the inquiry is stored in browser memory and appears instantly in the company portal.</DemoNotice>
          <Button type="submit" size="lg" className="h-10 px-5">
            Submit inquiry
          </Button>
        </div>
      </form>
    </>
  )
}
