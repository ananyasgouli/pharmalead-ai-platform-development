import { CompanyShell } from '@/components/company/company-shell'

export default function CompanyPortalLayout({ children }: { children: React.ReactNode }) {
  return <CompanyShell>{children}</CompanyShell>
}
