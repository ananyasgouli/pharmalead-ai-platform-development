import type { Metadata } from 'next'
import { MyInquiries } from '@/components/hospital/my-inquiries'

export const metadata: Metadata = { title: 'My Inquiries' }

export default function Page() {
  return <MyInquiries />
}
