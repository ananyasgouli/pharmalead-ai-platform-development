import type { Metadata } from 'next'
import { AnalyticsWorkspace } from '@/components/company/analytics-workspace'

export const metadata: Metadata = { title: 'Analytics' }

export default function Page() {
  return <AnalyticsWorkspace />
}
