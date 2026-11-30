import type { Metadata } from 'next'
import { NotificationsCenter } from '@/components/company/notifications-center'

export const metadata: Metadata = { title: 'Notifications' }

export default function Page() {
  return <NotificationsCenter />
}
