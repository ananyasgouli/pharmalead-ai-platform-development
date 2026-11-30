import type { Metadata } from 'next'
import { LeadsWorkspace } from '@/components/company/leads-workspace'

export const metadata: Metadata = { title: 'Leads' }

export default function Page() {
  return <LeadsWorkspace />
}
