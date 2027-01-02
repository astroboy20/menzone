'use client'

import Link from 'next/link'
import { Bookmark, Clock, Newspaper, Plus, Settings } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import type { SidebarActive } from '@/components/feed/app-sidebar'
import { cn } from '@/lib/utils'

const ITEMS: {
  key: SidebarActive
  label: string
  href: string
  icon: typeof Newspaper
}[] = [
  { key: 'feed', label: 'Feed', href: '/feed', icon: Newspaper },
  { key: 'latest', label: 'Latest', href: '/feed?tab=latest', icon: Clock },
  { key: 'saved', label: 'Saved', href: '/feed?view=saved', icon: Bookmark },
  { key: 'settings', label: 'Settings', href: '/settings', icon: Settings },
]

export function MobileNav({ active }: { active: SidebarActive }) {
  const { openComposer } = useApp()

  return (
    <nav
      aria-label="Community navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-2">
        {ITEMS.slice(0, 2).map((item) => (
          <MobileLink key={item.key} item={item} active={active === item.key} />
        ))}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => openComposer()}
            aria-label="Create a post"
            className="-mt-5 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background transition-transform active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <Plus aria-hidden="true" className="size-5" />
          </button>
        </div>

        {ITEMS.slice(2).map((item) => (
          <MobileLink key={item.key} item={item} active={active === item.key} />
        ))}
      </div>
    </nav>
  )
}

function MobileLink({
  item,
  active,
}: {
  item: (typeof ITEMS)[number]
  active: boolean
}) {
  const Icon = item.icon
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[0.65rem] font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
      )}
    >
      <Icon aria-hidden="true" className="size-[1.15rem]" />
      {item.label}
    </Link>
  )
}
