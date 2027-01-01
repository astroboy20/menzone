'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  Ban,
  Flag,
  LifeBuoy,
  Lock,
  LogOut,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { AppSidebar } from '@/components/feed/app-sidebar'
import { MobileNav } from '@/components/feed/mobile-nav'
import { MobileTopBar } from '@/components/feed/mobile-top-bar'
import { UserAvatar } from '@/components/feed/user-avatar'
import { REPORT_REASONS } from '@/components/feed/report-dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { CAREER_LEVEL_LABELS, MENTORSHIP_LABELS } from '@/lib/onboarding-config'
import { siteConfig } from '@/lib/site-config'
import { formatMemberSince, formatRelativeTime } from '@/lib/utils'

function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof UserRound
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-background p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold tracking-tight text-foreground">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function SettingsScreen() {
  const {
    state,
    profile,
    settings,
    updateSettings,
    unblockUser,
    resetDemo,
    signOut,
  } = useApp()
  const [resetOpen, setResetOpen] = React.useState(false)
  const [leaveOpen, setLeaveOpen] = React.useState(false)

  const username = profile?.username ?? 'MenzoneMember_000'

  const privateRows = [
    { label: 'Age range', value: profile?.ageRange ?? 'Not set' },
    { label: 'Sector', value: profile?.sector ?? 'Not set' },
    {
      label: 'Career level',
      value: profile ? CAREER_LEVEL_LABELS[profile.careerLevel] : 'Not set',
    },
    { label: 'Years of experience', value: profile?.experience ?? 'Not set' },
    {
      label: 'Mentorship preference',
      value: profile ? MENTORSHIP_LABELS[profile.mentorship] : 'Not set',
    },
  ]

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto flex w-full max-w-[1320px] justify-center">
        <AppSidebar active="settings" />

        <main className="min-h-dvh w-full min-w-0 max-w-[680px] border-border pb-24 lg:border-x lg:pb-12">
          <MobileTopBar />

          <div className="px-4 sm:px-6">
            <header className="pt-6 sm:pt-8">
              <h1 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                Settings
              </h1>
              <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                Your identity, privacy and what you see in the Zone.
              </p>
            </header>

            <div className="mt-6 flex flex-col gap-4">
              <SettingsSection
                icon={UserRound}
                title="Your identity"
                description="What the community sees — and what only you see."
              >
                <div className="flex items-center gap-4 rounded-2xl bg-surface p-4">
                  <UserAvatar username={username} highlight size="lg" />
                  <div className="min-w-0">
                    <p className="truncate text-lg font-extrabold tracking-tight text-foreground">
                      {username}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Menzone Member · shown on your posts, comments and reposts
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2">
                    <Lock aria-hidden="true" className="size-3.5 text-primary" />
                    <h3 className="text-sm font-bold text-foreground">Private details</h3>
                    <span className="ml-auto rounded-full bg-surface px-2.5 py-0.5 text-[0.65rem] font-semibold text-muted-foreground">
                      Only you
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    These stay on your private profile. They are never attached to your posts,
                    comments or public profile card.
                  </p>

                  <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    {privateRows.map((row) => (
                      <div key={row.label} className="border-t border-border pt-3">
                        <dt className="text-xs text-muted-foreground">{row.label}</dt>
                        <dd className="mt-0.5 text-sm font-semibold text-foreground">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                    {profile ? (
                      <div className="border-t border-border pt-3">
                        <dt className="text-xs text-muted-foreground">Member since</dt>
                        <dd className="mt-0.5 text-sm font-semibold text-foreground">
                          {formatMemberSince(profile.joinedAt)}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </SettingsSection>

              <SettingsSection
                icon={SlidersHorizontal}
                title="Preferences"
                description="Small adjustments to how Menzone feels."
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <label
                      htmlFor="setting-member-since"
                      className="text-sm font-bold text-foreground"
                    >
                      Show when you joined
                    </label>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      Adds a small “Since …” note under your username in the sidebar. Your
                      onboarding details stay private either way.
                    </p>
                  </div>
                  <Switch
                    id="setting-member-since"
                    checked={settings.showMemberSince}
                    onCheckedChange={(checked) => updateSettings({ showMemberSince: checked })}
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-5 border-t border-border pt-5">
                  <div>
                    <label
                      htmlFor="setting-reduce-motion"
                      className="text-sm font-bold text-foreground"
                    >
                      Reduce motion
                    </label>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      Turns off slide and fade animations across the app. Menzone also respects your
                      device&apos;s reduced-motion setting automatically.
                    </p>
                  </div>
                  <Switch
                    id="setting-reduce-motion"
                    checked={settings.reduceMotion}
                    onCheckedChange={(checked) => updateSettings({ reduceMotion: checked })}
                  />
                </div>
              </SettingsSection>

              <SettingsSection
                icon={Ban}
                title="Blocked accounts"
                description="People whose posts and comments you no longer see. They are never told."
              >
                {state.blocked.length > 0 ? (
                  <ul className="divide-y divide-border">
                    {state.blocked.map((name) => (
                      <li key={name} className="flex items-center justify-between gap-3 py-3">
                        <span className="flex min-w-0 items-center gap-3">
                          <UserAvatar username={name} size="sm" />
                          <span className="truncate text-sm font-semibold text-foreground">
                            {name}
                          </span>
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            unblockUser(name)
                            toast.success(`${name} unblocked`, {
                              description: 'Their posts and comments will appear in your feed again.',
                            })
                          }}
                          className="h-9 shrink-0 rounded-full px-4 font-semibold"
                        >
                          Unblock
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    You haven&apos;t blocked anyone. You can block someone from the three-dot menu on
                    any post, or from the menu on a comment.
                  </p>
                )}
              </SettingsSection>

              <SettingsSection
                icon={Flag}
                title="Your reports"
                description="Reports you have submitted from this browser."
              >
                {state.reports.length > 0 ? (
                  <ul className="divide-y divide-border">
                    {state.reports.map((report) => (
                      <li key={report.id} className="flex items-start justify-between gap-4 py-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">
                            {report.targetType === 'post' ? 'Post' : 'Comment'} by{' '}
                            {report.targetAuthor}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {REPORT_REASONS.find((reason) => reason.value === report.reason)?.label}
                            {report.note ? ` — “${report.note}”` : ''}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {formatRelativeTime(report.createdAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    You haven&apos;t reported anything. Every post and comment has a report option in
                    its menu.
                  </p>
                )}
                <p className="mt-4 rounded-xl bg-surface p-3 text-xs leading-relaxed text-muted-foreground">
                  Reports are stored on this device only. This prototype has no moderation team
                  connected — a real launch needs an established moderation and escalation process.
                </p>
              </SettingsSection>

              <SettingsSection
                icon={ShieldCheck}
                title="Demo data and session"
                description="Menzone is a front-end prototype. Everything you see lives in this browser."
              >
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    variant="outline"
                    onClick={() => setResetOpen(true)}
                    className="h-10 rounded-full px-4 font-semibold"
                  >
                    <RotateCcw data-icon="inline-start" />
                    Reset demo data
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setLeaveOpen(true)}
                    className="h-10 rounded-full border-destructive/30 px-4 font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <LogOut data-icon="inline-start" />
                    Leave Menzone
                  </Button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Resetting restores the seeded sample posts and clears anything you posted, liked,
                  saved, reported or blocked. Leaving removes your generated identity from this
                  browser and returns you to the landing page.
                </p>
              </SettingsSection>

              <section className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-background text-primary ring-1 ring-border">
                  <LifeBuoy aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold tracking-tight text-foreground">
                    {siteConfig.supportNotice.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {siteConfig.supportNotice.body}{' '}
                    <a
                      href={siteConfig.supportNotice.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {siteConfig.supportNotice.linkLabel}
                    </a>
                    .
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Menzone is not a substitute for professional mental health support. Read our{' '}
                    <Link
                      href="/guidelines#support"
                      className="font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      support guidance
                    </Link>
                    .
                  </p>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      <MobileNav active="settings" />

      <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold tracking-tight">
              Reset demo data?
            </AlertDialogTitle>
            <AlertDialogDescription className="leading-relaxed">
              This restores the seeded sample posts and clears everything you have posted, liked,
              saved, reported, hidden or blocked. Your identity and preferences are kept.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="h-10 rounded-full px-4 font-semibold">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                resetDemo()
                setResetOpen(false)
                toast.success('Demo feed restored', {
                  description: 'The sample conversations are back to how they started.',
                })
              }}
              className="h-10 rounded-full px-5 font-semibold"
            >
              Reset demo data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={leaveOpen} onOpenChange={setLeaveOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold tracking-tight">
              Leave Menzone?
            </AlertDialogTitle>
            <AlertDialogDescription className="leading-relaxed">
              Your generated username and private details will be removed from this browser. You
              will need to set up a new identity to rejoin the Zone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="h-10 rounded-full px-4 font-semibold">
              Stay
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                signOut()
                setLeaveOpen(false)
                toast('You have left the Zone', {
                  description: 'Your identity was removed from this browser.',
                })
                // Full navigation so the in-app guard cannot bounce back to /join.
                window.location.href = '/'
              }}
              className="h-10 rounded-full bg-destructive px-5 font-semibold text-white hover:bg-destructive/90"
            >
              Leave Menzone
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
