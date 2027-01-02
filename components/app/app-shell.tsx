'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { motion, MotionConfig } from 'motion/react'
import { AppProvider, useApp } from '@/components/app/app-provider'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { PostComposer } from '@/components/feed/post-composer'
import { Skeleton } from '@/components/ui/skeleton'
import { Toaster } from '@/components/ui/sonner'

function LoadingState() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-6">
      <MenzoneLogo />
      <div className="flex w-full max-w-sm flex-col items-center gap-3">
        <Skeleton className="h-3 w-40 rounded-full" />
        <p className="text-sm text-muted-foreground">Opening the Zone…</p>
      </div>
    </div>
  )
}

function ShellFrame({
  children,
  requireProfile,
}: {
  children: React.ReactNode
  requireProfile: boolean
}) {
  const { hydrated, hasSession, profile, authPending, retryProfile, settings } = useApp()
  const router = useRouter()

  // Redirect only on a definitive sign-out: a session exists but the profile
  // row is missing or temporarily unreadable. Redirecting in that window is
  // what made the feed and sign-in pages bounce back and forth.
  const blocked =
    requireProfile && hydrated && !authPending && !profile && !hasSession
  const profileMissing = requireProfile && hydrated && hasSession && !profile

  React.useEffect(() => {
    if (blocked) router.replace('/signin')
  }, [blocked, router])

  if (requireProfile && hydrated && profileMissing) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-background px-6 text-center">
        <MenzoneLogo />
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">
            Your account was created, but we could not load your profile.
          </p>
          <button
            type="button"
            onClick={retryProfile}
            className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <MotionConfig reducedMotion={settings.reduceMotion ? 'always' : 'user'}>
      {requireProfile && (!hydrated || !profile) ? (
        <LoadingState />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      )}
    </MotionConfig>
  )
}

function ComposerMount() {
  const { composerOpen, composerSeed, closeComposer, hydrated } = useApp()
  if (!hydrated) return null
  return (
    <PostComposer
      open={composerOpen}
      onOpenChange={(open) => {
        if (!open) closeComposer()
      }}
      seed={composerSeed}
    />
  )
}

/**
 * Wraps every in-app route: provides the Redux/Supabase state, keeps
 * signed-out visitors out of the community pages, and mounts the composer.
 */
export function AppShell({
  children,
  requireProfile = true,
}: {
  children: React.ReactNode
  requireProfile?: boolean
}) {
  return (
    <AppProvider>
      <ShellFrame requireProfile={requireProfile}>{children}</ShellFrame>
      <ComposerMount />
      <Toaster position="top-center" theme="light" />
    </AppProvider>
  )
}
