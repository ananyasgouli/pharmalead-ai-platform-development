import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-6 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-teal/25 bg-teal-soft px-3 py-1 text-xs font-medium text-[oklch(0.38_0.07_195)]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Built for pharmaceutical B2B sales teams
          </span>
          <h1 className="text-4xl leading-[1.08] font-extrabold text-foreground md:text-5xl lg:text-[3.4rem]">
            Smarter Pharmaceutical Lead Management with <span className="text-teal">AI</span>.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            PharmaLead AI helps your company spot the most promising hospitals, clinics, laboratories and pharmacies. Every inquiry is
            scored transparently, routed to the right representative and tracked until it converts.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/hospital/login" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5 text-sm')}>
              <Building2 data-icon="inline-start" aria-hidden="true" />
              Hospital Portal
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link href="/company/login" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5 text-sm')}>
              <UserRound data-icon="inline-start" aria-hidden="true" />
              Company Employee Login
            </Link>
          </div>
          <dl className="mt-4 grid max-w-lg grid-cols-3 gap-4 border-t pt-6">
            {[
              ['92', 'Top lead score'],
              ['< 24h', 'High-priority response'],
              ['7', 'Pipeline stages'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-xs text-muted-foreground">{l}</dt>
                <dd className="font-heading text-2xl font-bold text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border shadow-xl">
            <Image
              src="/images/hero-hospital.png"
              alt="A pharmaceutical sales representative reviewing a product inquiry with a hospital doctor"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 w-64 rounded-xl border bg-card p-4 shadow-lg sm:left-[-1.5rem]">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Lead score</p>
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[11px] font-semibold text-destructive">High</span>
            </div>
            <p className="mt-1 font-heading text-3xl font-bold text-navy">
              92<span className="text-base font-medium text-muted-foreground">/100</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">ABC Multispecialty · Oncology Diagnostics</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <div className="h-full w-[92%] rounded-full bg-teal" />
            </div>
          </div>
          <div className="absolute -top-4 right-4 hidden items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-lg sm:flex">
            <ShieldCheck className="size-4 text-teal" aria-hidden="true" />
            <span className="text-xs font-medium">Separate hospital &amp; company portals</span>
          </div>
        </div>
      </div>
    </section>
  )
}
