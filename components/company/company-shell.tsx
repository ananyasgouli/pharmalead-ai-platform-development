'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  BarChart3,
  Bell,
  Bot,
  Gauge,
  LayoutDashboard,
  LogOut,
  Menu,
  Route,
  ShieldAlert,
  TrendingUp,
  Users,
  UsersRound,
} from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { initials } from '@/lib/format'
import { canAccess, type CompanyPage } from '@/lib/lead-utils'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const NAV: { page: CompanyPage; href: string; label: string; icon: typeof Gauge }[] = [
  { page: 'dashboard', href: '/company/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'leads', href: '/company/leads', label: 'Leads', icon: Users },
  { page: 'qualification', href: '/company/qualification', label: 'AI Qualification', icon: Gauge },
  { page: 'assignment', href: '/company/assignment', label: 'Smart Assignment', icon: Route },
  { page: 'opportunities', href: '/company/opportunities', label: 'Opportunities', icon: TrendingUp },
  { page: 'assistant', href: '/company/assistant', label: 'Sales Assistant', icon: Bot },
  { page: 'analytics', href: '/company/analytics', label: 'Analytics', icon: BarChart3 },
  { page: 'notifications', href: '/company/notifications', label: 'Notifications', icon: Bell },
  { page: 'team', href: '/company/team', label: 'Team & Access', icon: UsersRound },
]

function useVisibleNotifications() {
  const { notifications, currentEmployee } = useStore()
  if (!currentEmployee) return []
  if (currentEmployee.role === 'Sales Representative') return notifications.filter((n) => n.repId === currentEmployee.repId)
  return notifications
}

export { useVisibleNotifications }

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { currentEmployee } = useStore()
  const pathname = usePathname()
  const unread = useVisibleNotifications().filter((n) => !n.read).length
  if (!currentEmployee) return null
  return (
    <ul className="flex flex-col gap-0.5">
      {NAV.filter((n) => canAccess(currentEmployee.role, n.page)).map((n) => {
        const active = pathname.startsWith(n.href)
        return (
          <li key={n.href}>
            <Link
              href={n.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active ? 'bg-sidebar-accent text-white' : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-white',
              )}
            >
              <n.icon className={cn('size-4', active && 'text-sidebar-primary')} aria-hidden="true" />
              <span className="flex-1">{n.label}</span>
              {n.page === 'notifications' && unread > 0 && (
                <span className="rounded-full bg-sidebar-primary px-1.5 py-0.5 text-[10px] font-semibold text-sidebar-primary-foreground">
                  {unread}
                  <span className="sr-only"> unread</span>
                </span>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { currentEmployee, logoutEmployee } = useStore()
  const router = useRouter()
  if (!currentEmployee) return null
  return (
    <div className="flex h-full flex-col gap-6 bg-sidebar p-4 text-sidebar-foreground">
      <Logo href="/company/dashboard" inverted subtitle="Company Portal" className="px-1" />
      <nav aria-label="Company portal" className="flex-1 overflow-y-auto">
        <NavList onNavigate={onNavigate} />
      </nav>
      <div className="flex items-center gap-3 rounded-xl bg-sidebar-accent/50 p-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground" aria-hidden="true">
          {initials(currentEmployee.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">{currentEmployee.name}</p>
          <p className="truncate text-xs text-sidebar-foreground/70">{currentEmployee.role}</p>
        </div>
        <button
          type="button"
          aria-label="Log out"
          className="rounded-md p-1.5 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white"
          onClick={() => {
            logoutEmployee()
            router.push('/company/login')
          }}
        >
          <LogOut className="size-4" />
        </button>
      </div>
    </div>
  )
}

export function CompanyShell({ children }: { children: React.ReactNode }) {
  const { currentEmployee } = useStore()
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const unread = useVisibleNotifications().filter((n) => !n.read).length

  useEffect(() => {
    if (!currentEmployee) router.replace('/company/login')
  }, [currentEmployee, router])

  if (!currentEmployee) {
    return <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">Redirecting to login…</div>
  }

  const page = NAV.find((n) => pathname.startsWith(n.href))
  const allowed = !page || canAccess(currentEmployee.role, page.page)

  return (
    <div className="flex min-h-svh bg-background">
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 lg:block">
        <SidebarBody />
      </aside>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 border-0 p-0" showCloseButton={false}>
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <SidebarBody onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur-md md:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" onClick={() => setMobileOpen(true)}>
            <Menu />
          </Button>
          <p className="text-sm font-medium text-muted-foreground">{page?.label ?? 'Company Portal'}</p>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden rounded-full border border-dashed px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:inline">
              Demo data · not connected to Supabase
            </span>
            <Link href="/company/notifications" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'relative')} aria-label={`Notifications, ${unread} unread`}>
              <Bell />
              {unread > 0 && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" aria-hidden="true" />}
            </Link>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
          {allowed ? (
            children
          ) : (
            <div className="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 text-center">
              <ShieldAlert className="size-10 text-destructive" aria-hidden="true" />
              <h1 className="text-xl font-bold">Access restricted</h1>
              <p className="text-sm text-muted-foreground">Your role ({currentEmployee.role}) does not have permission to view this page.</p>
              <Link href="/company/leads" className={buttonVariants()}>
                Go to my leads
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
