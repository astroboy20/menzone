'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { UserAvatar } from '@/components/feed/user-avatar'
import { getTopic } from '@/lib/topics'
import type { Post } from '@/lib/types'

const MAX_LENGTH = 500

export function QuoteDialog({
  open,
  onOpenChange,
  post,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: Post
}) {
  const { quoteRepost, profile } = useApp()
  const [quote, setQuote] = React.useState('')

  React.useEffect(() => {
    if (open) setQuote('')
  }, [open])

  function handleSubmit() {
    const trimmed = quote.trim()
    if (!trimmed) return
    quoteRepost(post.id, trimmed)
    onOpenChange(false)
    toast.success('Quote repost shared', { description: 'Your thoughts now sit above the original post.' })
  }

  const remaining = MAX_LENGTH - quote.length
  const topic = getTopic(post.topic)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold tracking-tight">Quote repost</DialogTitle>
          <DialogDescription className="leading-relaxed">
            Add your own perspective, then share the original post underneath it.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-3">
          <UserAvatar username={profile?.username ?? 'MenzoneMember_000'} highlight />
          <Textarea
            value={quote}
            onChange={(event) => setQuote(event.target.value.slice(0, MAX_LENGTH))}
            placeholder="What do you want to add?"
            aria-label="Your thoughts about this post"
            className="min-h-28 rounded-xl"
            autoFocus
          />
        </div>

        <div className="rounded-xl border border-border p-3.5">
          <div className="flex items-center gap-2">
            <UserAvatar username={post.author} size="xs" />
            <span className="truncate text-xs font-bold text-foreground">{post.author}</span>
            <span className="text-xs text-muted-foreground">· {topic.short}</span>
          </div>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground">{post.body}</p>
        </div>

        <DialogFooter showCloseButton={false} className="sm:items-center">
          <span
            aria-live="polite"
            className="mr-auto hidden text-xs text-muted-foreground sm:block"
          >
            {remaining} characters left
          </span>
          <DialogClose render={<Button variant="outline" className="h-10 rounded-full px-4" />}>
            Cancel
          </DialogClose>
          <Button
            onClick={handleSubmit}
            disabled={!quote.trim()}
            className="h-10 rounded-full px-5 font-semibold"
          >
            Share quote
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
