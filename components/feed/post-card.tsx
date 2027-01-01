'use client'

import * as React from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, MessagesSquare, Repeat2 } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import { CommentSection } from '@/components/feed/comment-section'
import { InteractionBar } from '@/components/feed/interaction-bar'
import { PostMenu } from '@/components/feed/post-menu'
import { TopicBadge } from '@/components/feed/topic-badge'
import { UserAvatar } from '@/components/feed/user-avatar'
import { getTopic } from '@/lib/topics'
import type { Post, Repost } from '@/lib/types'
import { cn, formatRelativeTime } from '@/lib/utils'

export function PostCard({
  post,
  embedded = false,
  className,
}: {
  post: Post
  embedded?: boolean
  className?: string
}) {
  const [commentsOpen, setCommentsOpen] = React.useState(false)
  const [focusTick, setFocusTick] = React.useState(0)
  const topic = getTopic(post.topic)
  const thread = post.thread && post.thread.total > 1 ? post.thread : null

  function openForReply() {
    setCommentsOpen(true)
    setFocusTick((tick) => tick + 1)
  }

  return (
    <article
      id={embedded ? undefined : `post-${post.id}`}
      aria-label={`Post by ${post.author}`}
      className={cn(
        'scroll-mt-24',
        !embedded && 'rounded-2xl border border-border bg-background p-4 sm:p-5',
        className
      )}
    >
      <header className="flex items-start gap-3">
        <UserAvatar username={post.author} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 pt-0.5 text-sm leading-snug font-bold text-foreground">
              <span className="break-words">{post.author}</span>
              <span className="font-medium text-muted-foreground"> · Anonymous member</span>
            </p>
            <PostMenu post={post} />
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <time dateTime={post.createdAt}>{formatRelativeTime(post.createdAt)}</time>
            <TopicBadge topic={topic} />
            {thread ? (
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <MessagesSquare aria-hidden="true" className="size-3.5" />
                Part {thread.index + 1} of {thread.total}
              </span>
            ) : null}
          </div>
        </div>
      </header>

      <p className="mt-3.5 text-[0.975rem] leading-relaxed whitespace-pre-wrap text-pretty text-foreground">
        {post.body}
      </p>

      {thread ? (
        <Link
          href={`/threads/${thread.id}`}
          className="group mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
        >
          <span className="inline-flex items-center gap-2">
            <MessagesSquare aria-hidden="true" className="size-4 text-primary" />
            A thread of {thread.total} connected posts
          </span>
          <span className="inline-flex items-center gap-1 text-primary">
            Read the thread
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      ) : null}

      <InteractionBar
        post={post}
        commentsOpen={commentsOpen}
        onToggleComments={() => setCommentsOpen((open) => !open)}
        onReply={openForReply}
        className="mt-3.5 border-t border-border pt-2"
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
              <CommentSection postId={post.id} comments={post.comments} focusTick={focusTick} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}

export function RepostCard({ repost, post }: { repost: Repost; post: Post }) {
  const { profile } = useApp()
  const isMine = repost.by === profile?.username

  return (
    <article className="rounded-2xl border border-border bg-background p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        <Repeat2 aria-hidden="true" className="size-3.5 text-primary" />
        <span>{isMine ? 'You reposted this' : `${repost.by} reposted this`}</span>
        <span className="font-normal">· {formatRelativeTime(repost.createdAt)}</span>
      </div>

      {repost.quote ? (
        <p className="mt-3 text-[0.975rem] leading-relaxed whitespace-pre-wrap text-pretty text-foreground">
          {repost.quote}
        </p>
      ) : null}

      <div className="mt-3 rounded-xl border border-border p-4">
        <PostCard post={post} embedded />
      </div>
    </article>
  )
}
