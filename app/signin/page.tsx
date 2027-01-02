import type { Metadata } from 'next'
import Link from 'next/link'
import { Toaster } from '@/components/ui/sonner'
import { AppProvider } from '@/components/app/app-provider'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { SignInForm } from '@/components/onboarding/sign-in-form'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to Menzone with your generated username and access code.',
}

export default function SignInPage() {
  return (
    <AppProvider>
      <div className="flex min-h-dvh flex-col bg-surface">
        <header className="border-b border-border bg-background">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
            <Link href="/" aria-label="Menzone home" className="inline-flex rounded-md">
              <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-xl" />
            </Link>
            <Link
              href="/join"
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Join Menzone
            </Link>
          </div>
        </header>

        <main className="flex flex-1 justify-center px-4 py-8 sm:px-6 sm:py-12">
          <SignInForm />
        </main>
      </div>
      <Toaster position="top-center" theme="light" />
    </AppProvider>
  )
}
