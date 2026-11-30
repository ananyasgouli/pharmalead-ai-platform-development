import type { Metadata } from 'next'
import { OpportunitiesWorkspace } from '@/components/company/opportunities-workspace'

export const metadata: Metadata = { title: 'Opportunity Tracking' }

export default function Page() {
  return <OpportunitiesWorkspace />
}
