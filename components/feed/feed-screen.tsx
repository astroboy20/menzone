'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bookmark, MessagesSquare, PenLine } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import { AppSidebar, type SidebarActive } from '@/components/feed/app-sidebar'
import { EmptyState } from '@/components/feed/empty-state'
import { MobileNav } from '@/components/feed/mobile-nav'
import { MobileTopBar } from '@/components/feed/mobile-top-bar'
import { PostCard, RepostCard } from '@/components/feed/post-card'
import { RightRail } from '@/components/feed/right-rail'
import { ThreadCard } from '@/components/feed/thread-card'
import { UserAvatar } from '@/components/feed/user-avatar'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { allThreads, buildFeedItems, savedPosts } from '@/lib/feed'
import { TOPICS } from '@/lib/topics'
import type { FeedTab, FeedView, TopicId } from '@/lib/types'
import { cn } from '@/lib/utils'
import { LinkButton } from '@/components/ui/link-button'

const TABS: { value: FeedTab; label: string }[] = [
  { value: 'foryou', label: 'For You' },
  { value: 'latest', label: 'Latest' },
  { value: 'discussed', label: 'Most Discussed' },
]

export function FeedScreen({
  initialView,
  initialTab,
  initialTopic,
}: {
  initialView: FeedView
  initialTab: FeedTab
  initialTopic: TopicId | 'all'
}) {
  const { state, profile, openComposer } = useApp()
  const username = profile?.username ?? 'MenzoneMember_000'

  const [view, setView] = React.useState<FeedView>(initialView)
  const [tab, setTab] = React.useState<FeedTab>(initialTab)
  const [topic, setTopic] = React.useState<TopicId | 'all'>(initialTopic)

  React.useEffect(() => setView(initialView), [initialView])
  React.useEffect(() => setTab(initialTab), [initialTab])
  React.useEffect(() => setTopic(initialTopic), [initialTopic])

  const items = React.useMemo(() => buildFeedItems(state, { tab, topic }), [state, tab, topic])
  const threads = React.useMemo(() => allThreads(state), [state])
  const saved = React.useMemo(() => savedPosts(state), [state])

  const sidebarActive: SidebarActive =
    view === 'threads' ? 'threads' : view === 'saved' ? 'saved' : tab === 'latest' ? 'latest' : 'feed'

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto flex w-full max-w-[1320px] justify-center">
        <AppSidebar active={sidebarActive} />

        <main className="min-h-dvh w-full min-w-0 max-w-[680px] border-border pb-24 lg:border-x lg:pb-12">
          <MobileTopBar />

          <div className="px-4 sm:px-6">
            {view === 'feed' ? (
              <>
                <header className="pt-6 sm:pt-8">
                  <h1 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                    The Zone
                  </h1>
                </header>

                <Tabs
                  value={tab}
                  onValueChange={(value) => setTab(value as FeedTab)}
                  className="mt-5 gap-0"
                >
                  <TabsList
                    variant="line"
                    className="h-auto w-full justify-start gap-5 rounded-none border-b border-border p-0 sm:gap-7"
                  >
                    {TABS.map((item) => (
                      <TabsTrigger
                        key={item.value}
                        value={item.value}
                        className="h-auto flex-none rounded-none px-0 pt-1 pb-3 text-[0.85rem] font-semibold whitespace-nowrap text-muted-foreground after:-bottom-px after:h-[2px] after:bg-primary hover:text-foreground data-active:text-foreground sm:text-sm"
                      >
                        {item.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>

                <div
                  role="group"
                  aria-label="Filter posts by topic"
                  className="zone-scroll -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6"
                >
                  <FilterChip active={topic === 'all'} onClick={() => setTopic('all')}>
                    All topics
                  </FilterChip>
                  {TOPICS.map((item) => (
                    <FilterChip
                      key={item.id}
                      active={topic === item.id}
                      onClick={() => setTopic(item.id)}
                    >
                      {item.short}
                    </FilterChip>
                  ))}
                </div>

                <section aria-label="Create a post" className="mt-4">
                  <div className="flex items-center gap-3">
                    <UserAvatar username={username} highlight />
                    <button
                      type="button"
                      onClick={() => openComposer({ topic: topic === 'all' ? undefined : topic })}
                      className="h-11 min-w-0 flex-1 truncate rounded-full bg-surface px-4 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                    >
                      What&apos;s on your mind?
                    </button>
                  </div>
                </section>

                <FeedList
                  items={items}
                  emptyTitle="Nothing here yet"
                  emptyAction={
                    <Button
                      onClick={() =>
                        openComposer({ topic: topic === 'all' ? undefined : topic })
                      }
                      className="h-10 rounded-full px-5 font-semibold"
                    >
                      <PenLine data-icon="inline-start" />
                      Start a post
                    </Button>
                  }
                />
              </>
            ) : null}

            {view === 'threads' ? (
              <>
                <header className="pt-6 sm:pt-8">
                  <h1 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                    Threads
                  </h1>
                </header>

                {threads.length > 0 ? (
                  <div className="mt-6 flex flex-col gap-4">
                    {threads.map((thread) => (
                      <ThreadCard key={thread.id} threadId={thread.id} posts={thread.posts} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <EmptyState
                      icon={MessagesSquare}
                      title="No threads yet"
                      action={
                        <Button
                          onClick={() => openComposer()}
                          className="h-10 rounded-full px-5 font-semibold"
                        >
                          <PenLine data-icon="inline-start" />
                          Start a thread
                        </Button>
                      }
                    />
                  </div>
                )}
              </>
            ) : null}

            {view === 'saved' ? (
              <>
                <header className="pt-6 sm:pt-8">
                  <h1 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                    Saved
                  </h1>
                </header>

                {saved.length > 0 ? (
                  <div className="mt-6 flex flex-col gap-4">
                    {saved.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <EmptyState
                      icon={Bookmark}
                      title="Nothing saved yet"
                      action={
                        <LinkButton href="/feed" className="h-10 rounded-full px-5 font-semibold">
                          Browse the feed
                        </LinkButton>
                      }
                    />
                  </div>
                )}
              </>
            ) : null}
          </div>
        </main>

        <RightRail />
      </div>

      <MobileNav active={sidebarActive} />
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background text-muted-foreground hover:bg-surface hover:text-foreground'
      )}
    >
      {children}
    </button>
  )
}

function FeedList({
  items,
  emptyTitle,
  emptyAction,
}: {
  items: ReturnType<typeof buildFeedItems>
  emptyTitle: string
  emptyAction?: React.ReactNode
}) {
  if (items.length === 0) {
    return (
      <div className="mt-5">
        <EmptyState icon={MessagesSquare} title={emptyTitle} action={emptyAction} />
      </div>
    )
  }

  return (
    <div className="mt-5 flex flex-col gap-4">
      <AnimatePresence initial={false}>
        {items.map((item) => {
          const key = item.kind === 'repost' ? `repost-${item.repost.id}` : `post-${item.post.id}`
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {item.kind === 'repost' ? (
                <RepostCard repost={item.repost} post={item.post} />
              ) : (
                <PostCard post={item.post} />
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
