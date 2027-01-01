'use client'

import * as React from 'react'
import Link from 'next/link'
import { Bookmark, Clock, MessagesSquare, Newspaper, PenLine, Settings } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { UserAvatar } from '@/components/feed/user-avatar'
import { Button } from '@/components/ui/button'
import { cn, formatMemberSince } from '@/lib/utils'

export type SidebarActive = 'feed' | 'latest' | 'threads' | 'saved' | 'settings'

const PRIMARY_NAV: { key: SidebarActive; label: string; href: string; icon: typeof Newspaper }[] = [
  { key: 'feed', label: 'The Feed', href: '/feed', icon: Newspaper },
  { key: 'latest', label: 'Latest', href: '/feed?tab=latest', icon: Clock },
  { key: 'threads', label: 'Threads', href: '/feed?view=threads', icon: MessagesSquare },
  { key: 'saved', label: 'Saved Posts', href: '/feed?view=saved', icon: Bookmark },
]

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string
  label: string
  icon: typeof Newspaper
  active: boolean
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        active
          ? 'bg-surface font-bold text-primary'
          : 'font-medium text-muted-foreground hover:bg-surface hover:text-foreground'
      )}
    >
      <Icon aria-hidden="true" className="size-[1.15rem]" />
      {label}
    </Link>
  )
}

export function AppSidebar({ active }: { active: SidebarActive }) {
  const { profile, openComposer, state, settings } = useApp()
  const username = profile?.username ?? 'MenzoneMember_000'
  const savedCount = state.posts.filter((post) => post.savedByMe).length

  return (
    <aside
      aria-label="Community navigation"
      className="zone-scroll sticky top-0 hidden h-dvh w-[240px] shrink-0 flex-col overflow-y-auto py-6 pr-3 lg:flex"
    >
      <Link href="/feed" aria-label="Menzone feed" className="mx-3 rounded-lg">
        <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-xl" />
      </Link>

      <Button
        onClick={() => openComposer()}
        className="mt-7 h-11 w-full rounded-full text-sm font-semibold"
      >
        <PenLine data-icon="inline-start" />
        Create a Post
      </Button>

      <nav aria-label="Feed views" className="mt-6 flex flex-col gap-1">
        {PRIMARY_NAV.map((item) => (
          <NavLink
            key={item.key}
            href={item.href}
            label={item.key === 'saved' && savedCount > 0 ? `${item.label} (${savedCount})` : item.label}
            icon={item.icon}
            active={active === item.key}
          />
        ))}
      </nav>

      <nav aria-label="Account" className="mt-4 border-t border-border pt-4">
        <NavLink
          href="/settings"
          label="Settings"
          icon={Settings}
          active={active === 'settings'}
        />
      </nav>

      <div className="mt-auto px-3 pt-6">
        <div className="flex items-center gap-3 border-t border-border pt-5">
          <UserAvatar username={username} highlight />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight text-foreground">{username}</p>
            <p className="text-xs text-muted-foreground">Menzone Member</p>
            {settings.showMemberSince && profile ? (
              <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                Since {formatMemberSince(profile.joinedAt)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  )
}
