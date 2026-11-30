import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { HospitalLoginForm } from '@/components/hospital/hospital-login-form'

export const metadata: Metadata = { title: 'Hospital Login' }

export default function HospitalLoginPage() {
  return (
    <AuthShell
      eyebrow="Hospital Portal"
      title="Raise product inquiries and track every step."
      points={[
        'Submit inquiries for oncology, cardiology, critical care and more.',
        'Get a reference number instantly for every request.',
        'See only your own organisation’s inquiries — always private.',
      ]}
    >
      <HospitalLoginForm />
    </AuthShell>
  )
}
