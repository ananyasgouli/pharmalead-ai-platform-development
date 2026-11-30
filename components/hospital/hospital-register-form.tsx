'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { DemoNotice } from '@/components/common/demo-notice'
import { FormField } from '@/components/common/form-field'
import { NativeSelect } from '@/components/common/native-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CITIES, CITY_STATE, DEPARTMENTS, HOSPITAL_TYPES, STATES } from '@/lib/constants'
import { useStore } from '@/lib/store'
import type { HospitalType } from '@/lib/types'

const EMPTY = {
  name: '',
  contactPerson: '',
  email: '',
  phone: '',
  city: '',
  state: '',
  type: '',
  department: '',
  password: '',
  confirm: '',
}

type Fields = typeof EMPTY

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields | 'form', string>> = {}
  if (f.name.trim().length < 3) e.name = 'Enter the hospital name.'
  if (f.contactPerson.trim().length < 2) e.contactPerson = 'Enter the contact person’s name.'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid official email.'
  if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
  if (!f.city) e.city = 'Select a city.'
  if (!f.state) e.state = 'Select a state.'
  if (!f.type) e.type = 'Select a hospital type.'
  if (!f.department) e.department = 'Select a department.'
  if (f.password.length < 8 || !/\d/.test(f.password) || !/[A-Za-z]/.test(f.password))
    e.password = 'At least 8 characters with letters and a number.'
  if (f.confirm !== f.password) e.confirm = 'Passwords do not match.'
  return e
}

export function HospitalRegisterForm() {
  const { registerHospital } = useStore()
  const router = useRouter()
  const [f, setF] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = k === 'phone' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value
    setF((p) => ({ ...p, [k]: value, ...(k === 'city' && CITY_STATE[value] ? { state: CITY_STATE[value] } : {}) }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = validate(f)
    setErrors(next)
    if (Object.keys(next).length) return
    const res = registerHospital({
      name: f.name.trim(),
      contactPerson: f.contactPerson.trim(),
      email: f.email,
      phone: `+91 ${f.phone.slice(0, 5)} ${f.phone.slice(5)}`,
      city: f.city,
      state: f.state,
      type: f.type as HospitalType,
      department: f.department,
      password: f.password,
    })
    if (!res.ok) {
      setErrors({ email: res.error })
      return
    }
    toast.success('Registration complete', { description: 'You can now log in with your email and password.' })
    router.push('/hospital/login')
  }

  const err = (k: keyof Fields) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <div className="flex flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Hospital registration</h1>
        <p className="text-sm text-muted-foreground">Create an account to submit product inquiries.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Hospital name" error={errors.name} className="sm:col-span-2">
          <Input id="name" value={f.name} onChange={set('name')} {...err('name')} placeholder="e.g. Green Valley Hospital" />
        </FormField>
        <FormField id="contactPerson" label="Contact person" error={errors.contactPerson}>
          <Input id="contactPerson" value={f.contactPerson} onChange={set('contactPerson')} {...err('contactPerson')} autoComplete="name" />
        </FormField>
        <FormField id="email" label="Official email" error={errors.email}>
          <Input id="email" type="email" value={f.email} onChange={set('email')} {...err('email')} autoComplete="email" />
        </FormField>
        <FormField id="phone" label="Phone number" error={errors.phone} className="sm:col-span-2">
          <div className="flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 bg-muted px-3 text-sm text-muted-foreground">+91</span>
            <Input
              id="phone"
              inputMode="numeric"
              value={f.phone}
              onChange={set('phone')}
              {...err('phone')}
              placeholder="98450 12345"
              className="rounded-l-none"
              autoComplete="tel-national"
            />
          </div>
        </FormField>
        <FormField id="city" label="City" error={errors.city}>
          <NativeSelect id="city" value={f.city} onChange={set('city')} options={CITIES} placeholder="Select city" {...err('city')} />
        </FormField>
        <FormField id="state" label="State" error={errors.state}>
          <NativeSelect id="state" value={f.state} onChange={set('state')} options={STATES} placeholder="Select state" {...err('state')} />
        </FormField>
        <FormField id="type" label="Hospital type" error={errors.type}>
          <NativeSelect id="type" value={f.type} onChange={set('type')} options={HOSPITAL_TYPES} placeholder="Select type" {...err('type')} />
        </FormField>
        <FormField id="department" label="Department" error={errors.department}>
          <NativeSelect id="department" value={f.department} onChange={set('department')} options={DEPARTMENTS} placeholder="Select department" {...err('department')} />
        </FormField>
        <FormField id="password" label="Password" error={errors.password} hint="At least 8 characters with letters and a number.">
          <Input id="password" type="password" value={f.password} onChange={set('password')} {...err('password')} autoComplete="new-password" />
        </FormField>
        <FormField id="confirm" label="Confirm password" error={errors.confirm}>
          <Input id="confirm" type="password" value={f.confirm} onChange={set('confirm')} {...err('confirm')} autoComplete="new-password" />
        </FormField>
        <Button type="submit" size="lg" className="h-10 sm:col-span-2">
          Create hospital account
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link href="/hospital/login" className="font-medium text-teal hover:underline">
          Log in
        </Link>
      </p>
      <DemoNotice>Demo mode: the account is kept in browser memory for this session only and is not saved to a database.</DemoNotice>
    </div>
  )
}
