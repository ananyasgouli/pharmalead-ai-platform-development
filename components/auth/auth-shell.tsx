import Link from 'next/link'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Logo } from '@/components/brand/logo'

export function AuthShell({
  eyebrow,
  title,
  points,
  children,
}: {
  eyebrow: string
  title: string
  points: string[]
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <Logo inverted />
        <div className="flex max-w-md flex-col gap-6">
          <p className="text-sm font-semibold tracking-wide text-sidebar-primary uppercase">{eyebrow}</p>
          <h2 className="text-3xl leading-tight font-bold text-white">{title}</h2>
          <ul className="flex flex-col gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm leading-relaxed">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sidebar-primary" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-sidebar-foreground/60">Hackathon prototype · demonstration data only</p>
      </aside>
      <main className="flex flex-col bg-background">
        <div className="flex items-center justify-between p-4 md:p-6">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link href="/" className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-12">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </main>
    </div>
  )
}
