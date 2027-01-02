'use client'

import * as React from 'react'
import { Check, Copy, Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getTopic } from '@/lib/topics'
import type { Post } from '@/lib/types'
import { copyToClipboard, postShareUrl } from '@/lib/utils'

export function ShareDialog({
  open,
  onOpenChange,
  post,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: Post
}) {
  const [copied, setCopied] = React.useState(false)
  const [canNativeShare, setCanNativeShare] = React.useState(false)
  const url = open ? postShareUrl(post) : ''

  React.useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
  }, [])

  React.useEffect(() => {
    if (open) setCopied(false)
  }, [open])

  async function handleCopy() {
    const ok = await copyToClipboard(url)
    if (ok) {
      setCopied(true)
      toast.success('Link copied')
    } else {
      toast.error('Could not copy the link')
    }
  }

  async function handleNativeShare() {
    try {
      await navigator.share({
        title: `Menzone — ${getTopic(post.topic).label}`,
        text: post.body.slice(0, 160),
        url,
      })
    } catch {
      // The person dismissed the share sheet; nothing to report.
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold tracking-tight">Share</DialogTitle>
          <DialogDescription className="sr-only">Copy this post&apos;s link</DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-border bg-surface p-3.5">
          <p className="truncate text-sm font-medium text-foreground">{url}</p>
        </div>

        <blockquote className="rounded-xl border border-border p-3.5">
          <p className="text-xs font-semibold text-muted-foreground">{post.author}</p>
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed break-words text-foreground">{post.body}</p>
        </blockquote>

        <DialogFooter showCloseButton={false}>
          {canNativeShare ? (
            <Button
              variant="outline"
              onClick={handleNativeShare}
              className="h-10 rounded-full px-4 font-semibold"
            >
              <Share2 data-icon="inline-start" />
              Share via…
            </Button>
          ) : null}
          <Button onClick={handleCopy} className="h-10 rounded-full px-5 font-semibold">
            {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
            {copied ? 'Copied' : 'Copy link'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
