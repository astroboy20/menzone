'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'

export function SignInForm() {
  const router = useRouter()
  const { signIn, hydrated, authPending, profile } = useApp()
  const [username, setUsername] = React.useState('')
  const [accessCode, setAccessCode] = React.useState('')
  const [error, setError] = React.useState('')
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    // Wait for authPending too: right after signup or sign-in, the profile is
    // still settling, and redirecting early is what caused the page bounce.
    if (hydrated && !authPending && profile) router.replace('/feed')
  }, [hydrated, authPending, profile, router])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setError('')
    if (!username.trim() || !accessCode.trim()) {
      setError('Enter your username and access code.')
      return
    }
    setSubmitting(true)
    try {
      await signIn(username, accessCode)
      toast.success('Welcome back')
      router.push('/feed')
    } catch (signInError) {
      setSubmitting(false)
      setError(
        signInError instanceof Error ? signInError.message : 'Incorrect username or access code.'
      )
    }
  }

  return (
    <div className="w-full max-w-[440px]">
      <h1 className="mb-6 text-3xl leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
        Sign in
      </h1>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-background p-5 sm:p-8"
        aria-label="Sign in to Menzone"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="signin-username" className="text-sm font-bold text-foreground">
              Username
            </label>
            <Input
              id="signin-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="QuietOak_284"
              aria-invalid={Boolean(error) || undefined}
              className="h-12 rounded-xl px-3.5 text-[0.95rem]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="signin-access-code" className="text-sm font-bold text-foreground">
              Access code
            </label>
            <Input
              id="signin-access-code"
              value={accessCode}
              onChange={(event) => setAccessCode(event.target.value)}
              autoComplete="current-password"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              placeholder="ABCD-EFGH-JKLM"
              aria-invalid={Boolean(error) || undefined}
              aria-describedby={error ? 'signin-error' : undefined}
              className="h-12 rounded-xl px-3.5 font-mono text-[0.95rem] tracking-[0.14em] uppercase"
            />
          </div>

          {error ? (
            <p
              id="signin-error"
              role="alert"
              className="flex items-start gap-1.5 text-xs font-medium text-destructive"
            >
              <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-full text-[0.95rem] font-semibold"
          >
            {submitting ? (
              <>
                <Spinner data-icon="inline-start" />
                Signing in…
              </>
            ) : (
              'Sign in'
            )}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            New to Menzone?{' '}
            <Link
              href="/join"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Join
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}
