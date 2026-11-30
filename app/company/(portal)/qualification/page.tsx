import type { Metadata } from 'next'
import { QualificationWorkspace } from '@/components/company/qualification-workspace'

export const metadata: Metadata = { title: 'AI Lead Qualification' }

export default function Page() {
  return <QualificationWorkspace />
}
