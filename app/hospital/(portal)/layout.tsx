import { HospitalShell } from '@/components/hospital/hospital-shell'

export default function HospitalPortalLayout({ children }: { children: React.ReactNode }) {
  return <HospitalShell>{children}</HospitalShell>
}
