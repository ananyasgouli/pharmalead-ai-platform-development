'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { FormField } from '@/components/common/form-field'
import { NativeSelect } from '@/components/common/native-select'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CITIES, CITY_STATE, DEPARTMENTS, HOSPITAL_TYPES, LEAD_SOURCES, PRODUCTS } from '@/lib/constants'
import { useStore } from '@/lib/store'
import type { HospitalType, LeadSource, ProductInterest } from '@/lib/types'

const EMPTY = {
  hospitalName: '',
  contactPerson: '',
  email: '',
  phone: '',
  city: '',
  hospitalType: '',
  department: '',
  productInterest: '',
  source: 'Manual Entry',
  requirements: '',
  expectedQuantity: '',
}

export function AddLeadDialog() {
  const { addLead } = useStore()
  const [open, setOpen] = useState(false)
  const [f, setF] = useState(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: k === 'phone' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const n: Record<string, string> = {}
    if (f.hospitalName.trim().length < 3) n.hospitalName = 'Required.'
    if (f.contactPerson.trim().length < 2) n.contactPerson = 'Required.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) n.email = 'Enter a valid email.'
    if (!/^[6-9]\d{9}$/.test(f.phone)) n.phone = '10-digit mobile number.'
    if (!f.city) n.city = 'Required.'
    if (!f.hospitalType) n.hospitalType = 'Required.'
    if (!f.department) n.department = 'Required.'
    if (!f.productInterest) n.productInterest = 'Required.'
    if (f.requirements.trim().length < 10) n.requirements = 'At least 10 characters.'
    setErrors(n)
    if (Object.keys(n).length) return
    const lead = addLead({
      hospitalName: f.hospitalName.trim(),
      contactPerson: f.contactPerson.trim(),
      email: f.email.trim().toLowerCase(),
      phone: `+91 ${f.phone.slice(0, 5)} ${f.phone.slice(5)}`,
      city: f.city,
      state: CITY_STATE[f.city],
      hospitalType: f.hospitalType as HospitalType,
      department: f.department,
      productInterest: f.productInterest as ProductInterest,
      source: f.source as LeadSource,
      requirements: f.requirements.trim(),
      expectedQuantity: f.expectedQuantity ? Number(f.expectedQuantity) : undefined,
    })
    toast.success('Lead created', { description: lead.reference })
    setF(EMPTY)
    setOpen(false)
  }

  return (
    <>
      <Button size="lg" onClick={() => setOpen(true)}>
        <Plus data-icon="inline-start" aria-hidden="true" />
        Add lead
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add lead manually</DialogTitle>
            <DialogDescription>For leads from conferences, referrals or calls. Stored in browser memory (demo).</DialogDescription>
          </DialogHeader>
          <form id="add-lead" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            <FormField id="al-name" label="Hospital name" error={errors.hospitalName} className="sm:col-span-2">
              <Input id="al-name" value={f.hospitalName} onChange={set('hospitalName')} aria-invalid={!!errors.hospitalName} />
            </FormField>
            <FormField id="al-contact" label="Contact person" error={errors.contactPerson}>
              <Input id="al-contact" value={f.contactPerson} onChange={set('contactPerson')} aria-invalid={!!errors.contactPerson} />
            </FormField>
            <FormField id="al-email" label="Email" error={errors.email}>
              <Input id="al-email" type="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} />
            </FormField>
            <FormField id="al-phone" label="Phone (+91)" error={errors.phone}>
              <Input id="al-phone" inputMode="numeric" value={f.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
            </FormField>
            <FormField id="al-city" label="City" error={errors.city}>
              <NativeSelect id="al-city" value={f.city} onChange={set('city')} options={CITIES} placeholder="Select city" />
            </FormField>
            <FormField id="al-type" label="Hospital type" error={errors.hospitalType}>
              <NativeSelect id="al-type" value={f.hospitalType} onChange={set('hospitalType')} options={HOSPITAL_TYPES} placeholder="Select type" />
            </FormField>
            <FormField id="al-dept" label="Department" error={errors.department}>
              <NativeSelect id="al-dept" value={f.department} onChange={set('department')} options={DEPARTMENTS} placeholder="Select department" />
            </FormField>
            <FormField id="al-product" label="Product interest" error={errors.productInterest}>
              <NativeSelect id="al-product" value={f.productInterest} onChange={set('productInterest')} options={PRODUCTS} placeholder="Select product" />
            </FormField>
            <FormField id="al-source" label="Lead source">
              <NativeSelect id="al-source" value={f.source} onChange={set('source')} options={LEAD_SOURCES.filter((s) => s !== 'Hospital Portal')} />
            </FormField>
            <FormField id="al-req" label="Requirements" error={errors.requirements} className="sm:col-span-2">
              <Textarea id="al-req" rows={3} value={f.requirements} onChange={set('requirements')} aria-invalid={!!errors.requirements} />
            </FormField>
            <FormField id="al-qty" label="Expected quantity" optional>
              <Input id="al-qty" inputMode="numeric" value={f.expectedQuantity} onChange={(e) => setF((p) => ({ ...p, expectedQuantity: e.target.value.replace(/\D/g, '').slice(0, 7) }))} />
            </FormField>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-lead">
              Create lead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
