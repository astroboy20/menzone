'use client'

import * as React from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MessagesSquare } from 'lucide-react'
import { CommentSection } from '@/components/feed/comment-section'
import { InteractionBar } from '@/components/feed/interaction-bar'
import { PostMenu } from '@/components/feed/post-menu'
import { TopicBadge } from '@/components/feed/topic-badge'
import { UserAvatar } from '@/components/feed/user-avatar'
import { getTopic } from '@/lib/topics'
import type { Post } from '@/lib/types'
import { formatRelativeTime } from '@/lib/utils'

export function ThreadCard({
  threadId,
  posts,
  showOpenLink = true,
}: {
  threadId: string
  posts: Post[]
  showOpenLink?: boolean
}) {
  const [commentsOpen, setCommentsOpen] = React.useState(false)
  const [focusTick, setFocusTick] = React.useState(0)
  const first = posts[0]
  const topic = getTopic(first.topic)

  if (!first) return null

  function openForReply() {
    setCommentsOpen(true)
    setFocusTick((tick) => tick + 1)
  }

  return (
    <article
      id={`post-${first.id}`}
      aria-label={`Thread started by ${first.author}`}
      className="scroll-mt-24 rounded-2xl border border-border bg-background p-4 sm:p-5"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-primary">
            <MessagesSquare aria-hidden="true" className="size-3.5" />
            Thread · {posts.length} connected posts
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {showOpenLink ? (
              <>
                <span>
                  Started by{' '}
                  <span className="font-bold text-foreground">{first.author}</span> · Anonymous
                  member
                </span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <time dateTime={first.createdAt}>{formatRelativeTime(first.createdAt)}</time>
            <TopicBadge topic={topic} />
          </div>
        </div>
        <PostMenu post={first} />
      </header>

      <ol className="mt-5 flex flex-col">
        {posts.map((post, index) => (
          <li
            key={post.id}
            id={`post-${post.id}`}
            className="relative flex scroll-mt-24 gap-3.5 pb-5 last:pb-0"
          >
            {index < posts.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-9 bottom-0 left-[17px] w-px bg-border"
              />
            ) : null}
            <UserAvatar username={post.author} size="md" className="relative z-10" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-sm font-bold text-foreground">{post.author}</span>
                <span>{formatRelativeTime(post.createdAt)}</span>
                <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-[0.65rem] font-semibold">
                  {index + 1} / {posts.length}
                </span>
              </div>
              <p className="mt-1.5 text-[0.975rem] leading-relaxed whitespace-pre-wrap text-pretty text-foreground">
                {post.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {showOpenLink ? (
        <Link
          href={`/threads/${threadId}`}
          className="group mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
        >
          <span>Open the full thread</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      ) : null}

      <InteractionBar
        post={first}
        commentsOpen={commentsOpen}
        onToggleComments={() => setCommentsOpen((open) => !open)}
        onReply={openForReply}
        className="mt-4 border-t border-border pt-2"
      />

      <AnimatePresence initial={false}>
        {commentsOpen ? (
          <motion.div
            key="comments"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-1 border-t border-border pt-4">
              <CommentSection postId={first.id} comments={first.comments} focusTick={focusTick} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}
