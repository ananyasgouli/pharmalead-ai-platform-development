import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { HospitalRegisterForm } from '@/components/hospital/hospital-register-form'

export const metadata: Metadata = { title: 'Hospital Registration' }

export default function HospitalRegisterPage() {
  return (
    <AuthShell
      eyebrow="Hospital Portal"
      title="Register your organisation in under two minutes."
      points={[
        'Open to hospitals, clinics, diagnostic labs and pharmacies.',
        'Our team reviews every inquiry and assigns a specialist representative.',
        'Your data is never shared with other hospitals.',
      ]}
    >
      <HospitalRegisterForm />
    </AuthShell>
  )
}
