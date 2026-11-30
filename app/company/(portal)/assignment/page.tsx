import { Suspense } from 'react'
import type { Metadata } from 'next'
import { AssignmentWorkspace } from '@/components/company/assignment-workspace'

export const metadata: Metadata = { title: 'Smart Lead Assignment' }

export default function Page() {
  return (
    <Suspense>
      <AssignmentWorkspace />
    </Suspense>
  )
}
