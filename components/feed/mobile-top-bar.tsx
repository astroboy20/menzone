'use client'

import Link from 'next/link'
import { useApp } from '@/components/app/app-provider'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { UserAvatar } from '@/components/feed/user-avatar'

export function MobileTopBar() {
  const { profile } = useApp()
  const username = profile?.username ?? 'MenzoneMember_000'

  return (
    <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
      <Link href="/feed" aria-label="Menzone feed" className="inline-flex rounded-md">
        <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-lg" />
      </Link>
      <span className="inline-flex max-w-[55%] items-center gap-2 rounded-full border border-border bg-background py-1 pr-3 pl-1 text-xs font-semibold text-foreground">
        <UserAvatar username={username} size="xs" highlight />
        <span className="truncate">{username}</span>
      </span>
    </div>
  )
}
