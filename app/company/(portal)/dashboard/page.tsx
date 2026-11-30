import type { Metadata } from 'next'
import { CompanyDashboard } from '@/components/company/company-dashboard'

export const metadata: Metadata = { title: 'Company Dashboard' }

export default function Page() {
  return <CompanyDashboard />
}
