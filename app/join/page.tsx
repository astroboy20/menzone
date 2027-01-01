import type { Metadata } from 'next'
import Link from 'next/link'
import { Toaster } from '@/components/ui/sonner'
import { AppProvider } from '@/components/app/app-provider'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { OnboardingForm } from '@/components/onboarding/onboarding-form'

export const metadata: Metadata = {
  title: 'Join Menzone',
  description:
    'Set up your Menzone identity in under a minute. No real names, no photos — just a generated username and a few private details.',
}

export default function JoinPage() {
  return (
    <AppProvider>
      <div className="flex min-h-dvh flex-col bg-surface">
        <header className="border-b border-border bg-background">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
            <Link href="/" aria-label="Menzone home" className="inline-flex rounded-md">
              <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-xl" />
            </Link>
            <Link
              href="/"
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to home
            </Link>
          </div>
        </header>

        <main className="flex flex-1 justify-center px-4 py-8 sm:px-6 sm:py-12">
          <OnboardingForm />
        </main>
      </div>
      <Toaster position="top-center" theme="light" />
    </AppProvider>
  )
}
