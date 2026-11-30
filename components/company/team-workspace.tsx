'use client'

import { useState } from 'react'
import { ShieldCheck, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { AvailabilityBadge } from '@/components/common/badges'
import { FormField } from '@/components/common/form-field'
import { NativeSelect } from '@/components/common/native-select'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { ROLES } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import { useStore } from '@/lib/store'
import type { EmployeeRole } from '@/lib/types'
import { cn } from '@/lib/utils'

const EMPTY = { name: '', email: '', password: '', role: 'Sales Representative', repId: '' }

export function TeamWorkspace() {
  const { employees, reps, currentEmployee, addEmployee, toggleEmployeeActive } = useStore()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const isAdmin = currentEmployee?.role === 'Administrator'

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = 'Enter a full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email.'
    if (form.password.length < 8) next.password = 'Use at least 8 characters.'
    if (form.role === 'Sales Representative' && !form.repId) next.repId = 'Link a representative profile.'
    setErrors(next)
    if (Object.keys(next).length) return
    const res = addEmployee({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role as EmployeeRole,
      repId: form.role === 'Sales Representative' ? form.repId : undefined,
    })
    if (!res.ok) {
      setErrors({ email: res.error })
      return
    }
    toast.success('Employee account created')
    setForm(EMPTY)
    setOpen(false)
  }

  return (
    <>
      <PageHeader
        title="Team & access"
        description="Role-based access: administrators manage accounts, managers oversee all leads, representatives see their own."
        actions={
          isAdmin && (
            <Button onClick={() => setOpen(true)}>
              <UserPlus data-icon="inline-start" aria-hidden="true" />
              Add employee
            </Button>
          )
        }
      />
      {!isAdmin && (
        <p className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-muted-foreground">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Only administrators can create or deactivate accounts.
        </p>
      )}
      <section aria-labelledby="emp-h" className="flex flex-col gap-3">
        <h2 id="emp-h" className="font-semibold">Employee accounts</h2>
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Name</th>
                <th scope="col" className="px-4 py-3 font-medium">Role</th>
                <th scope="col" className="px-4 py-3 font-medium">Created</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {employees.map((e) => (
                <tr key={e.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium">{e.name}</p>
                    <p className="text-xs text-muted-foreground">{e.email}</p>
                  </td>
                  <td className="px-4 py-3">{e.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(e.createdAt)}</td>
                  <td className="px-4 py-3">
                    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', e.active ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground')}>
                      {e.active ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {isAdmin && e.id !== currentEmployee?.id && (
                      <Button size="sm" variant="ghost" onClick={() => toggleEmployeeActive(e.id)}>
                        {e.active ? 'Deactivate' : 'Reactivate'}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="reps-h" className="flex flex-col gap-3">
        <h2 id="reps-h" className="font-semibold">Sales representative profiles</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reps.map((r) => (
            <div key={r.id} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{r.name}</p>
                <AvailabilityBadge availability={r.availability} />
              </div>
              <p className="text-xs text-muted-foreground">
                {r.city}, {r.state} · Capacity {r.capacity}
              </p>
              <p className="text-xs">
                <span className="text-muted-foreground">Products: </span>
                {r.products.join(', ')}
              </p>
              <p className="text-xs">
                <span className="text-muted-foreground">Segments: </span>
                {r.segments.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add employee</DialogTitle>
            <DialogDescription>Demo accounts are stored in this browser only.</DialogDescription>
          </DialogHeader>
          <form id="emp-form" onSubmit={submit} noValidate className="grid gap-4">
            <FormField id="emp-name" label="Full name" error={errors.name}>
              <Input id="emp-name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </FormField>
            <FormField id="emp-email" label="Work email" error={errors.email}>
              <Input id="emp-email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </FormField>
            <FormField id="emp-pass" label="Temporary password" error={errors.password}>
              <Input id="emp-pass" type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
            </FormField>
            <FormField id="emp-role" label="Role">
              <NativeSelect id="emp-role" value={form.role} options={ROLES} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} />
            </FormField>
            {form.role === 'Sales Representative' && (
              <FormField id="emp-rep" label="Representative profile" error={errors.repId}>
                <NativeSelect
                  id="emp-rep"
                  value={form.repId}
                  placeholder="Select a profile"
                  options={reps.map((r) => ({ value: r.id, label: `${r.name} · ${r.city}` }))}
                  onChange={(e) => setForm((p) => ({ ...p, repId: e.target.value }))}
                />
              </FormField>
            )}
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="emp-form">
              Create account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
