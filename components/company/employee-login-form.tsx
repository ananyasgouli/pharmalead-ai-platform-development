'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'
import { DemoNotice } from '@/components/common/demo-notice'
import { FormField } from '@/components/common/form-field'
import { ForgotPasswordDialog } from '@/components/common/forgot-password-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useStore } from '@/lib/store'

const DEMO = [
  { role: 'Administrator', email: 'admin@pharmalead.demo', password: 'Admin@123' },
  { role: 'Sales Manager', email: 'manager@pharmalead.demo', password: 'Manager@123' },
  { role: 'Sales Representative', email: 'priya@pharmalead.demo', password: 'Rep@123' },
]

export function EmployeeLoginForm() {
  const { loginEmployee } = useStore()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter your work email.'
    if (!password) next.password = 'Enter your password.'
    setErrors(next)
    if (Object.keys(next).length) return
    const res = loginEmployee(email, password)
    if (!res.ok) {
      setErrors({ form: res.error })
      return
    }
    router.push(res.data?.role === 'Sales Representative' ? '/company/leads' : '/company/dashboard')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="flex size-11 items-center justify-center rounded-xl bg-navy-soft text-navy" aria-hidden="true">
          <Lock className="size-5" />
        </span>
        <h1 className="text-2xl font-bold">Employee login</h1>
        <p className="text-sm text-muted-foreground">For PharmaLead company staff only.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <FormField id="email" label="Email" error={errors.email}>
          <Input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} className="h-10" />
        </FormField>
        <FormField id="password" label="Password" error={errors.password}>
          <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} className="h-10" />
        </FormField>
        <div className="flex justify-end">
          <ForgotPasswordDialog audience="employee" />
        </div>
        {errors.form && (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {errors.form}
          </p>
        )}
        <Button type="submit" size="lg" className="h-10">
          Login
        </Button>
      </form>
      <p className="text-center text-xs text-muted-foreground">No self-registration. Ask your administrator for an account.</p>
      <DemoNotice>
        <p className="font-semibold">Demo accounts — select to fill in:</p>
        <ul className="mt-1.5 flex flex-col gap-1">
          {DEMO.map((d) => (
            <li key={d.role}>
              <button
                type="button"
                className="text-left underline-offset-2 hover:underline"
                onClick={() => {
                  setEmail(d.email)
                  setPassword(d.password)
                  setErrors({})
                }}
              >
                <span className="font-medium">{d.role}:</span> {d.email} / {d.password}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-1.5">Sessions are held in browser memory only. Supabase Auth is not yet connected.</p>
      </DemoNotice>
    </div>
  )
}
