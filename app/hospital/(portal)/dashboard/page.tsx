import type { Metadata } from 'next'
import { HospitalDashboard } from '@/components/hospital/hospital-dashboard'

export const metadata: Metadata = { title: 'Hospital Dashboard' }

export default function Page() {
  return <HospitalDashboard />
}
