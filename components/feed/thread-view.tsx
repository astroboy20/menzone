'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowLeft, MessagesSquare } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import { AppSidebar } from '@/components/feed/app-sidebar'
import { EmptyState } from '@/components/feed/empty-state'
import { MobileNav } from '@/components/feed/mobile-nav'
import { MobileTopBar } from '@/components/feed/mobile-top-bar'
import { RightRail } from '@/components/feed/right-rail'
import { ThreadCard } from '@/components/feed/thread-card'
import { threadPosts } from '@/lib/feed'
import { LinkButton } from '@/components/ui/link-button'

export function ThreadView({ threadId }: { threadId: string }) {
  const { state } = useApp()

  const posts = React.useMemo(
    () =>
      threadPosts(state, threadId).filter(
        (post) => !state.blocked.includes(post.author) && !post.hiddenByMe
      ),
    [state, threadId]
  )

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto flex w-full max-w-[1320px] justify-center">
        <AppSidebar active="threads" />

        <main className="min-h-dvh w-full min-w-0 max-w-[680px] border-border pb-24 lg:border-x lg:pb-12">
          <MobileTopBar />

          <div className="px-4 sm:px-6">
            <div className="pt-6 sm:pt-8">
              <Link
                href="/feed"
                className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to the feed
              </Link>
            </div>

            {posts.length > 0 ? (
              <>
                <header className="mt-5">
                  <p className="editorial-kicker flex items-center gap-3 text-primary">
                    <span aria-hidden="true" className="h-px w-7 bg-gold" />
                    Conversation
                  </p>
                  <h1 className="mt-4 text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-3xl">
                    A thread by {posts[0].author}
                  </h1>
                </header>

                <div className="mt-6">
                  <ThreadCard threadId={threadId} posts={posts} showOpenLink={false} />
                </div>

                <p className="mt-6 rounded-2xl bg-surface p-4 text-xs leading-relaxed text-muted-foreground">
                  Everyone in this thread is posting under a generated username. Please keep replies
                  respectful and never share identifying details. See the{' '}
                  <Link
                    href="/guidelines"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Community Guidelines
                  </Link>
                  .
                </p>
              </>
            ) : (
              <div className="mt-6">
                <EmptyState
                  icon={MessagesSquare}
                  title="This thread isn't here"
                  description="It may have been hidden, or the link may be out of date. Head back to the feed to find the conversation."
                  action={
                    <LinkButton href="/feed" className="h-10 rounded-full px-5 font-semibold">
                      Back to the feed
                    </LinkButton>
                  }
                />
              </div>
            )}
          </div>
        </main>

        <RightRail />
      </div>

      <MobileNav active="threads" />
    </div>
  )
}
