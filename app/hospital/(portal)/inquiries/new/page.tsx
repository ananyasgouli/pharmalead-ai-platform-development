import type { Metadata } from 'next'
import { NewInquiryForm } from '@/components/hospital/new-inquiry-form'

export const metadata: Metadata = { title: 'Submit Inquiry' }

export default function Page() {
  return <NewInquiryForm />
}
