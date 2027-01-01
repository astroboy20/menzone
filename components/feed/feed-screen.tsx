'use client'

import * as React from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Bookmark, LockKeyhole, MessagesSquare, PenLine } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import { AppSidebar, type SidebarActive } from '@/components/feed/app-sidebar'
import { EmptyState } from '@/components/feed/empty-state'
import { MobileNav } from '@/components/feed/mobile-nav'
import { PostCard, RepostCard } from '@/components/feed/post-card'
import { RightRail } from '@/components/feed/right-rail'
import { ThreadCard } from '@/components/feed/thread-card'
import { UserAvatar } from '@/components/feed/user-avatar'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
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
          <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
            <Link href="/feed" aria-label="Menzone feed" className="inline-flex rounded-md">
              <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-lg" />
            </Link>
            <span className="inline-flex max-w-[55%] items-center gap-2 rounded-full border border-border bg-background py-1 pr-3 pl-1 text-xs font-semibold text-foreground">
              <UserAvatar username={username} size="xs" highlight />
              <span className="truncate">{username}</span>
            </span>
          </div>

          <div className="px-4 sm:px-6">
            {view === 'feed' ? (
              <>
                <header className="pt-6 sm:pt-8">
                  <h1 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                    The Zone
                  </h1>
                  <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                    What&apos;s happening? What are people talking about?
                  </p>
                </header>

                <Tabs
                  value={tab}
                  onValueChange={(value) => setTab(value as FeedTab)}
                  className="mt-5 gap-0"
                >
                  <TabsList
                    variant="line"
                    className="h-auto w-full justify-start gap-7 rounded-none border-b border-border p-0"
                  >
                    {TABS.map((item) => (
                      <TabsTrigger
                        key={item.value}
                        value={item.value}
                        className="h-auto flex-none rounded-none px-0 pt-1 pb-3 text-sm font-semibold text-muted-foreground after:-bottom-px after:h-[2px] after:bg-primary hover:text-foreground data-active:text-foreground"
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

                <section
                  aria-label="Create a post"
                  className="mt-4 rounded-2xl border border-border bg-background p-4"
                >
                  <div className="flex items-center gap-3">
                    <UserAvatar username={username} highlight />
                    <button
                      type="button"
                      onClick={() => openComposer({ topic: topic === 'all' ? undefined : topic })}
                      className="h-11 flex-1 rounded-full bg-surface px-4 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                    >
                      What has been on your mind lately?
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <LockKeyhole aria-hidden="true" className="size-3.5 text-primary" />
                      Posting anonymously as{' '}
                      <span className="max-w-36 truncate font-semibold text-primary">{username}</span>
                    </span>
                    <Button
                      size="sm"
                      onClick={() => openComposer({ topic: topic === 'all' ? undefined : topic })}
                      className="ml-auto h-9 rounded-full px-4 font-semibold"
                    >
                      <PenLine data-icon="inline-start" />
                      Share with the Zone
                    </Button>
                  </div>
                </section>

                <FeedList
                  items={items}
                  emptyTitle="Nothing here yet"
                  emptyDescription="No posts match this filter. Try another topic, or start the conversation yourself."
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
                  <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                    Longer thoughts, told in connected posts.
                  </p>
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
                      description="A thread connects several posts into one longer story. Turn on “Create a thread” in the composer to start one."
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
                    Saved Posts
                  </h1>
                  <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                    Posts you kept to come back to.
                  </p>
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
                      description="Use the three-dot menu on any post and choose “Save post” to keep it here."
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
  emptyDescription,
  emptyAction,
}: {
  items: ReturnType<typeof buildFeedItems>
  emptyTitle: string
  emptyDescription: string
  emptyAction?: React.ReactNode
}) {
  if (items.length === 0) {
    return (
      <div className="mt-5">
        <EmptyState
          icon={MessagesSquare}
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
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
