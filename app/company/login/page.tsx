import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { EmployeeLoginForm } from '@/components/company/employee-login-form'

export const metadata: Metadata = { title: 'Employee Login' }

export default function CompanyLoginPage() {
  return (
    <AuthShell
      eyebrow="Internal Company Portal"
      title="Qualify, assign and accelerate every hospital opportunity."
      points={[
        'Role-based access for Administrators, Sales Managers and Representatives.',
        'Transparent prototype scoring with clear explanations.',
        'Accounts are created by your administrator — no public sign-up.',
      ]}
    >
      <EmployeeLoginForm />
    </AuthShell>
  )
}
