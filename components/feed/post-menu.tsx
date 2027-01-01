'use client'

import * as React from 'react'
import { Bookmark, BookmarkCheck, EyeOff, Flag, Link2, MoreHorizontal, UserX } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { ConfirmBlockDialog } from '@/components/feed/confirm-block-dialog'
import { ReportDialog } from '@/components/feed/report-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Post } from '@/lib/types'
import { copyToClipboard, postShareUrl } from '@/lib/utils'

export function PostMenu({ post }: { post: Post }) {
  const { profile, toggleBookmark, hidePost } = useApp()
  const [reportOpen, setReportOpen] = React.useState(false)
  const [blockOpen, setBlockOpen] = React.useState(false)
  const isOwnPost = post.author === profile?.username

  async function handleCopy() {
    const ok = await copyToClipboard(postShareUrl(post))
    if (ok) {
      toast.success('Link copied', { description: 'The post link is on your clipboard.' })
    } else {
      toast.error('Could not copy the link')
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Options for the post by ${post.author}`}
              className="-mt-1 -mr-1.5 rounded-full text-muted-foreground hover:bg-surface hover:text-foreground"
            />
          }
        >
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={() => {
                toggleBookmark(post.id)
                toast.success(post.savedByMe ? 'Removed from saved posts' : 'Saved for later', {
                  description: post.savedByMe
                    ? 'It is no longer in your saved list.'
                    : 'Find it any time under Saved Posts.',
                })
              }}
            >
              {post.savedByMe ? <BookmarkCheck /> : <Bookmark />}
              {post.savedByMe ? 'Remove from saved' : 'Save post'}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                hidePost(post.id)
                toast('Post hidden', {
                  description: 'It has been removed from your feed. Reset demo data in Settings to bring it back.',
                })
              }}
            >
              <EyeOff />
              Hide post
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleCopy}>
              <Link2 />
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setReportOpen(true)}>
              <Flag />
              Report post
            </DropdownMenuItem>
            {!isOwnPost ? (
              <DropdownMenuItem variant="destructive" onClick={() => setBlockOpen(true)}>
                <UserX />
                Block {post.author}
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <ReportDialog
        open={reportOpen}
        onOpenChange={setReportOpen}
        target={{ type: 'post', id: post.id, author: post.author }}
      />
      <ConfirmBlockDialog open={blockOpen} onOpenChange={setBlockOpen} username={post.author} />
    </>
  )
}
