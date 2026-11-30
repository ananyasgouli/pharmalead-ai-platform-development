'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Building2 } from 'lucide-react'
import { DemoNotice } from '@/components/common/demo-notice'
import { FormField } from '@/components/common/form-field'
import { ForgotPasswordDialog } from '@/components/common/forgot-password-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useStore } from '@/lib/store'

export function HospitalLoginForm() {
  const { loginHospital } = useStore()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter your registered email address.'
    if (!password) next.password = 'Enter your password.'
    setErrors(next)
    if (Object.keys(next).length) return
    const res = loginHospital(email, password)
    if (!res.ok) {
      setErrors({ form: res.error })
      return
    }
    router.push('/hospital/dashboard')
  }

  function fillDemo() {
    setEmail('procurement@abcmultispecialty.demo')
    setPassword('Hospital@123')
    setErrors({})
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="flex size-11 items-center justify-center rounded-xl bg-teal-soft text-teal" aria-hidden="true">
          <Building2 className="size-5" />
        </span>
        <h1 className="text-2xl font-bold">Hospital login</h1>
        <p className="text-sm text-muted-foreground">Sign in to submit and track product inquiries.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <FormField id="email" label="Registered email" error={errors.email}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            placeholder="procurement@hospital.in"
            className="h-10"
          />
        </FormField>
        <FormField id="password" label="Password" error={errors.password}>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            className="h-10"
          />
        </FormField>
        <div className="flex justify-end">
          <ForgotPasswordDialog audience="hospital" />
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

      <p className="text-center text-sm text-muted-foreground">
        New to PharmaLead?{' '}
        <Link href="/hospital/register" className="font-medium text-teal hover:underline">
          Register your hospital
        </Link>
      </p>

      <DemoNotice>
        <p>
          <span className="font-semibold">Demo account:</span> procurement@abcmultispecialty.demo / Hospital@123.{' '}
          <button type="button" onClick={fillDemo} className="font-semibold underline underline-offset-2">
            Fill in
          </button>
        </p>
        <p className="mt-1">Sessions are held in browser memory only. Supabase Auth is not yet connected.</p>
      </DemoNotice>
    </div>
  )
}
