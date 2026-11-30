'use client'

import { useState } from 'react'
import { MailCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ForgotPasswordDialog({ audience }: { audience: 'hospital' | 'employee' }) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-medium text-teal hover:underline">
        Forgot password?
      </button>
      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (!o) {
            setSubmitted(false)
            setEmail('')
            setError('')
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset your password</DialogTitle>
            <DialogDescription>
              {audience === 'employee'
                ? 'Employee passwords are managed by your administrator.'
                : 'Enter the email address registered for your hospital account.'}
            </DialogDescription>
          </DialogHeader>
          {submitted ? (
            <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-3 text-sm">
              <MailCheck className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
              <p className="leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Demo mode:</span> no email was sent. Password reset emails will be
                delivered once Supabase Auth is connected.{' '}
                {audience === 'employee' ? 'Ask your administrator to reset your access.' : 'Use the demo credentials shown on the login page.'}
              </p>
            </div>
          ) : (
            <form id="forgot-form" onSubmit={handleSubmit} className="flex flex-col gap-2" noValidate>
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? 'reset-error' : undefined}
                placeholder="name@organisation.in"
              />
              {error && (
                <p id="reset-error" className="text-xs text-destructive">
                  {error}
                </p>
              )}
            </form>
          )}
          <DialogFooter>
            {submitted ? (
              <Button onClick={() => setOpen(false)}>Done</Button>
            ) : (
              <Button type="submit" form="forgot-form">
                Send reset link
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
