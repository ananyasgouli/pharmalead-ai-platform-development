import type { Metadata } from 'next'
import { TeamWorkspace } from '@/components/company/team-workspace'

export const metadata: Metadata = { title: 'Team & Access' }

export default function Page() {
  return <TeamWorkspace />
}
