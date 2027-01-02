'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { CornerUpLeft, Heart, MessageCircle, Quote, Repeat2, Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { QuoteDialog } from '@/components/feed/quote-dialog'
import { ShareDialog } from '@/components/feed/share-dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { countComments, repostCount } from '@/lib/feed'
import type { Post } from '@/lib/types'
import { cn, formatCount } from '@/lib/utils'

export const ACTION_CLASS =
  'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none sm:gap-1.5 sm:px-2.5'

export function InteractionBar({
  post,
  commentsOpen,
  onToggleComments,
  onReply,
  className,
}: {
  post: Post
  commentsOpen: boolean
  onToggleComments: () => void
  onReply: () => void
  className?: string
}) {
  const { state, profile, toggleLike, toggleRepost } = useApp()
  const [shareOpen, setShareOpen] = React.useState(false)
  const [quoteOpen, setQuoteOpen] = React.useState(false)

  const liked = post.likedByMe
  const commentCount = countComments(post.comments)
  const reposts = repostCount(state, post)
  const repostedByMe = state.reposts.some(
    (repost) => repost.postId === post.id && repost.by === profile?.username && !repost.quote
  )

  return (
    <div className={cn('flex items-center justify-between gap-0 sm:gap-0.5', className)}>
      <motion.button
        type="button"
        aria-pressed={liked}
        aria-label={liked ? 'Unlike this post' : 'Like this post'}
        onClick={() => toggleLike(post.id)}
        whileTap={{ scale: 0.94 }}
        className={cn(ACTION_CLASS, liked && 'text-primary hover:text-primary')}
      >
        <motion.span
          key={String(liked)}
          initial={{ scale: liked ? 0.6 : 1 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 15 }}
          className="inline-flex"
        >
          <Heart aria-hidden="true" className={cn('size-4', liked && 'fill-current')} />
        </motion.span>
        <span>{formatCount(post.likes)}</span>
      </motion.button>

      <button
        type="button"
        aria-expanded={commentsOpen}
        onClick={onToggleComments}
        className={cn(ACTION_CLASS, commentsOpen && 'text-foreground')}
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        <span>{formatCount(commentCount)}</span>
        <span className="sr-only">comments</span>
      </button>

      <button type="button" onClick={onReply} aria-label="Reply" className={ACTION_CLASS}>
        <CornerUpLeft aria-hidden="true" className="size-4 shrink-0" />
        <span className="hidden sm:inline">Reply</span>
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label="Repost options"
              className={cn(ACTION_CLASS, repostedByMe && 'text-primary hover:text-primary')}
            />
          }
        >
          <Repeat2 aria-hidden="true" className="size-4" />
          <span>{formatCount(reposts)}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={async () => {
                try {
                  const added = await toggleRepost(post.id)
                  toast.success(added ? 'Reposted' : 'Repost removed')
                } catch {
                  // The provider already reported the failure.
                }
              }}
            >
              <Repeat2 />
              {repostedByMe ? 'Undo repost' : 'Repost'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setQuoteOpen(true)}>
              <Quote />
              Quote repost
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <button
        type="button"
        aria-label="Share this post"
        onClick={() => setShareOpen(true)}
        className={ACTION_CLASS}
      >
        <Share2 aria-hidden="true" className="size-4 shrink-0" />
        <span className="hidden sm:inline">Share</span>
      </button>

      <ShareDialog open={shareOpen} onOpenChange={setShareOpen} post={post} />
      <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} post={post} />
    </div>
  )
}
