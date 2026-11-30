import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 rounded-3xl bg-navy p-8 text-primary-foreground md:p-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Ready to partner with us?</h2>
            <p className="max-w-md leading-relaxed text-primary-foreground/80">
              Hospitals, clinics, diagnostic labs and pharmacies can register on the Hospital Portal to raise product inquiries and
              follow their progress.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/hospital/register" className={cn(buttonVariants({ size: 'lg' }), 'h-11 bg-teal px-5 text-white hover:bg-teal/90')}>
                Register your hospital
              </Link>
              <Link
                href="/company/login"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 border-white/25 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white')}
              >
                Employee login
              </Link>
            </div>
          </div>
          <ul className="flex flex-col gap-4 text-sm lg:justify-center">
            <li className="flex items-center gap-3">
              <MapPin className="size-5 text-sidebar-primary" aria-hidden="true" />
              Demo Pharma Pvt. Ltd., Whitefield, Bengaluru 560066
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-sidebar-primary" aria-hidden="true" />
              +91 80 4000 0000 (fictional)
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-sidebar-primary" aria-hidden="true" />
              partnerships@pharmalead.demo
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="flex flex-col gap-3 md:col-span-2">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            AI-powered lead qualification, intelligent assignment and opportunity acceleration for pharmaceutical companies.
          </p>
        </div>
        <nav aria-label="Portals" className="flex flex-col gap-2 text-sm">
          <p className="font-semibold text-foreground">Portals</p>
          <Link href="/hospital/login" className="text-muted-foreground hover:text-foreground">Hospital login</Link>
          <Link href="/hospital/register" className="text-muted-foreground hover:text-foreground">Hospital registration</Link>
          <Link href="/company/login" className="text-muted-foreground hover:text-foreground">Employee login</Link>
        </nav>
        <nav aria-label="Product" className="flex flex-col gap-2 text-sm">
          <p className="font-semibold text-foreground">Product</p>
          <a href="#features" className="text-muted-foreground hover:text-foreground">Features</a>
          <a href="#about" className="text-muted-foreground hover:text-foreground">How it works</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground">Contact</a>
        </nav>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          © 2026 PharmaLead AI. Hackathon prototype — all organisations, people and figures shown are fictional demonstration data.
        </p>
      </div>
    </footer>
  )
}
