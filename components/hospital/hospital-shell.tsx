'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FilePlus2, LayoutDashboard, ListChecks, LogOut } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { initials } from '@/lib/format'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/hospital/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/hospital/inquiries/new', label: 'New Inquiry', icon: FilePlus2 },
  { href: '/hospital/inquiries', label: 'My Inquiries', icon: ListChecks },
]

export function HospitalShell({ children }: { children: React.ReactNode }) {
  const { currentHospital, logoutHospital } = useStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!currentHospital) router.replace('/hospital/login')
  }, [currentHospital, router])

  if (!currentHospital) {
    return <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">Redirecting to login…</div>
  }

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <Logo href="/hospital/dashboard" subtitle="Hospital Portal" />
          <nav aria-label="Hospital portal" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => {
              const active = pathname === n.href
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active ? 'bg-navy-soft text-navy' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  <n.icon className="size-4" aria-hidden="true" />
                  {n.label}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium leading-tight">{currentHospital.contactPerson}</p>
              <p className="text-xs text-muted-foreground">{currentHospital.name}</p>
            </div>
            <span className="flex size-9 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white" aria-hidden="true">
              {initials(currentHospital.name)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Log out"
              onClick={() => {
                logoutHospital()
                router.push('/hospital/login')
              }}
            >
              <LogOut />
            </Button>
          </div>
        </div>
        <nav aria-label="Hospital portal mobile" className="flex gap-1 overflow-x-auto border-t px-4 py-2 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? 'page' : undefined}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium',
                pathname === n.href ? 'bg-navy-soft text-navy' : 'text-muted-foreground',
              )}
            >
              <n.icon className="size-4" aria-hidden="true" />
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-6">{children}</main>
    </div>
  )
}
