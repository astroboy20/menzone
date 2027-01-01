'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Flag, Heart, MoreHorizontal, Send, UserX } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import { ConfirmBlockDialog } from '@/components/feed/confirm-block-dialog'
import { ReportDialog } from '@/components/feed/report-dialog'
import { UserAvatar } from '@/components/feed/user-avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Textarea } from '@/components/ui/textarea'
import { countComments, visibleComments } from '@/lib/feed'
import type { Comment } from '@/lib/types'
import { cn, formatCount, formatRelativeTime } from '@/lib/utils'

const MAX_LENGTH = 600

function CommentMenu({
  comment,
  isOwnComment,
  onReport,
  onBlock,
}: {
  comment: Comment
  isOwnComment: boolean
  onReport: (comment: Comment) => void
  onBlock: (username: string) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Options for the comment by ${comment.author}`}
            className="rounded-full text-muted-foreground hover:bg-surface hover:text-foreground"
          />
        }
      >
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => onReport(comment)}>
            <Flag />
            Report comment
          </DropdownMenuItem>
          {!isOwnComment ? (
            <DropdownMenuItem variant="destructive" onClick={() => onBlock(comment.author)}>
              <UserX />
              Block {comment.author}
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface CommentItemProps {
  comment: Comment
  depth: number
  me: string
  replyingToId: string | null
  replyBody: string
  replyInputRef: React.RefObject<HTMLTextAreaElement | null>
  collapsedMap: Record<string, boolean>
  onReplyBodyChange: (value: string) => void
  onStartReply: (id: string) => void
  onCancelReply: () => void
  onSubmitReply: (parentId: string) => void
  onToggleCollapsed: (id: string) => void
  onToggleLike: (commentId: string) => void
  onReport: (comment: Comment) => void
  onBlock: (username: string) => void
}

function CommentItem({
  comment,
  depth,
  me,
  replyingToId,
  replyBody,
  replyInputRef,
  collapsedMap,
  onReplyBodyChange,
  onStartReply,
  onCancelReply,
  onSubmitReply,
  onToggleCollapsed,
  onToggleLike,
  onReport,
  onBlock,
}: CommentItemProps) {
  const isReplying = replyingToId === comment.id
  const collapsed = Boolean(collapsedMap[comment.id])
  const replyCount = countComments(comment.replies)

  return (
    <div className="flex gap-3">
      <UserAvatar username={comment.author} size={depth === 0 ? 'sm' : 'xs'} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-xs font-bold text-foreground">{comment.author}</p>
          <span className="shrink-0 text-xs text-muted-foreground">
            · {formatRelativeTime(comment.createdAt)}
          </span>
          <span className="ml-auto">
            <CommentMenu
              comment={comment}
              isOwnComment={comment.author === me}
              onReport={onReport}
              onBlock={onBlock}
            />
          </span>
        </div>

        <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap text-pretty text-foreground">
          {comment.body}
        </p>

        <div className="mt-1.5 flex items-center gap-1">
          <button
            type="button"
            aria-pressed={comment.likedByMe}
            aria-label={comment.likedByMe ? 'Unlike this comment' : 'Like this comment'}
            onClick={() => onToggleLike(comment.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
              comment.likedByMe && 'text-primary'
            )}
          >
            <Heart
              aria-hidden="true"
              className={cn('size-3.5', comment.likedByMe && 'fill-current')}
            />
            {formatCount(comment.likes)}
          </button>
          <button
            type="button"
            onClick={() => (isReplying ? onCancelReply() : onStartReply(comment.id))}
            aria-expanded={isReplying}
            className="rounded-full px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            Reply
          </button>
        </div>

        {isReplying ? (
          <form
            className="mt-2 flex flex-col gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              onSubmitReply(comment.id)
            }}
          >
            <label htmlFor={`reply-${comment.id}`} className="sr-only">
              Reply to {comment.author}
            </label>
            <Textarea
              id={`reply-${comment.id}`}
              ref={replyInputRef}
              value={replyBody}
              onChange={(event) => onReplyBodyChange(event.target.value.slice(0, MAX_LENGTH))}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  if (event.nativeEvent.isComposing || event.keyCode === 229) return
                  event.preventDefault()
                  onSubmitReply(comment.id)
                }
                if (event.key === 'Escape') onCancelReply()
              }}
              placeholder={`Reply to ${comment.author}…`}
              rows={2}
              className="min-h-16 rounded-xl"
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onCancelReply}
                className="h-9 rounded-full px-3.5 font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={!replyBody.trim()}
                className="h-9 rounded-full px-4 font-semibold"
              >
                <Send data-icon="inline-start" />
                Reply
              </Button>
            </div>
          </form>
        ) : null}

        {comment.replies.length > 0 ? (
          <div className="mt-2.5">
            <button
              type="button"
              aria-expanded={!collapsed}
              onClick={() => onToggleCollapsed(comment.id)}
              className="rounded-md text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              {collapsed
                ? `Show ${replyCount} ${replyCount === 1 ? 'reply' : 'replies'}`
                : `Hide ${replyCount === 1 ? 'reply' : 'replies'}`}
            </button>
            <AnimatePresence initial={false}>
              {collapsed ? null : (
                <motion.div
                  key="replies"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      'mt-3 flex flex-col gap-4',
                      depth < 2 ? 'ml-0.5 border-l border-border pl-4' : 'gap-3'
                    )}
                  >
                    {comment.replies.map((reply) => (
                      <CommentItem
                        key={reply.id}
                        comment={reply}
                        depth={depth + 1}
                        me={me}
                        replyingToId={replyingToId}
                        replyBody={replyBody}
                        replyInputRef={replyInputRef}
                        collapsedMap={collapsedMap}
                        onReplyBodyChange={onReplyBodyChange}
                        onStartReply={onStartReply}
                        onCancelReply={onCancelReply}
                        onSubmitReply={onSubmitReply}
                        onToggleCollapsed={onToggleCollapsed}
                        onToggleLike={onToggleLike}
                        onReport={onReport}
                        onBlock={onBlock}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function CommentSection({
  postId,
  comments,
  focusTick = 0,
}: {
  postId: string
  comments: Comment[]
  focusTick?: number
}) {
  const { state, profile, addComment, toggleCommentLike } = useApp()
  const me = profile?.username ?? 'MenzoneMember_000'
  const visible = React.useMemo(() => visibleComments(state, comments), [state, comments])
  const total = countComments(visible)

  const [body, setBody] = React.useState('')
  const [replyingTo, setReplyingTo] = React.useState<{ id: string; author: string } | null>(null)
  const [replyBody, setReplyBody] = React.useState('')
  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({})
  const [reportTarget, setReportTarget] = React.useState<Comment | null>(null)
  const [blockTarget, setBlockTarget] = React.useState<string | null>(null)
  const mainInputRef = React.useRef<HTMLTextAreaElement>(null)
  const replyInputRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    if (focusTick > 0) mainInputRef.current?.focus()
  }, [focusTick])

  React.useEffect(() => {
    if (replyingTo) replyInputRef.current?.focus()
  }, [replyingTo])

  function submitComment(event?: React.FormEvent) {
    event?.preventDefault()
    const text = body.trim()
    if (!text) return
    addComment(postId, text)
    setBody('')
    toast.success('Comment posted', { description: 'Your comment appears under the post.' })
  }

  function submitReply(parentId: string) {
    const text = replyBody.trim()
    if (!text) return
    addComment(postId, text, parentId)
    setReplyBody('')
    setReplyingTo(null)
    toast.success('Reply posted', { description: 'It is threaded under the original comment.' })
  }

  function toggleCollapsed(id: string) {
    setCollapsed((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <section aria-label="Comments" className="flex flex-col">
      <p className="text-xs font-semibold text-muted-foreground">
        {total === 0
          ? 'No comments yet'
          : `${total} ${total === 1 ? 'comment' : 'comments'}`}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 flex flex-col gap-5">
          {visible.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              depth={0}
              me={me}
              replyingToId={replyingTo?.id ?? null}
              replyBody={replyBody}
              replyInputRef={replyInputRef}
              collapsedMap={collapsed}
              onReplyBodyChange={setReplyBody}
              onStartReply={(id) => {
                setReplyingTo({ id, author: findAuthor(visible, id) ?? 'member' })
                setReplyBody('')
              }}
              onCancelReply={() => {
                setReplyingTo(null)
                setReplyBody('')
              }}
              onSubmitReply={submitReply}
              onToggleCollapsed={toggleCollapsed}
              onToggleLike={(commentId) => toggleCommentLike(postId, commentId)}
              onReport={(comment) => setReportTarget(comment)}
              onBlock={(username) => setBlockTarget(username)}
            />
          ))}
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Be the first to say something. Short, honest replies are welcome.
        </p>
      )}

      <form onSubmit={submitComment} className="mt-5 flex gap-3">
        <UserAvatar username={me} highlight size="sm" />
        <div className="min-w-0 flex-1">
          <label htmlFor={`comment-${postId}`} className="sr-only">
            Add a comment
          </label>
          <Textarea
            id={`comment-${postId}`}
            ref={mainInputRef}
            value={body}
            onChange={(event) => setBody(event.target.value.slice(0, MAX_LENGTH))}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                if (event.nativeEvent.isComposing || event.keyCode === 229) return
                event.preventDefault()
                submitComment()
              }
            }}
            placeholder="Add a thought…"
            rows={2}
            className="min-h-16 rounded-xl"
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Commenting as <span className="font-semibold text-primary">{me}</span>
            </p>
            <Button
              type="submit"
              size="sm"
              disabled={!body.trim()}
              className="h-9 rounded-full px-4 font-semibold"
            >
              <Send data-icon="inline-start" />
              Post comment
            </Button>
          </div>
        </div>
      </form>

      <ReportDialog
        open={Boolean(reportTarget)}
        onOpenChange={(open) => !open && setReportTarget(null)}
        target={{
          type: 'comment',
          id: reportTarget?.id ?? '',
          author: reportTarget?.author ?? '',
        }}
      />
      <ConfirmBlockDialog
        open={Boolean(blockTarget)}
        onOpenChange={(open) => !open && setBlockTarget(null)}
        username={blockTarget ?? ''}
      />
    </section>
  )
}

function findAuthor(comments: Comment[], id: string): string | null {
  for (const comment of comments) {
    if (comment.id === id) return comment.author
    const nested = findAuthor(comment.replies, id)
    if (nested) return nested
  }
  return null
}
