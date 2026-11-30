import { Suspense } from 'react'
import type { Metadata } from 'next'
import { SalesAssistant } from '@/components/company/sales-assistant'

export const metadata: Metadata = { title: 'Sales Assistant' }

export default function Page() {
  return (
    <Suspense>
      <SalesAssistant />
    </Suspense>
  )
}
