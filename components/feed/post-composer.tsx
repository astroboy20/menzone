'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, Lock, Plus, X } from 'lucide-react'
import { toast } from 'sonner'
import { useApp, type ComposerSeed } from '@/components/app/app-provider'
import { UserAvatar } from '@/components/feed/user-avatar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { useIsMobile } from '@/hooks/use-is-mobile'
import { TOPICS } from '@/lib/topics'
import type { TopicId } from '@/lib/types'
import { cn } from '@/lib/utils'

const MAX_LENGTH = 1000

function ComposerFields({ seed, onClose }: { seed: ComposerSeed | null; onClose: () => void }) {
  const router = useRouter()
  const { profile, publishPost } = useApp()
  const username = profile?.username ?? 'MenzoneMember_000'

  const [body, setBody] = React.useState(seed?.draft ?? '')
  const [topic, setTopic] = React.useState(seed?.topic ?? '')
  const [isThread, setIsThread] = React.useState(false)
  const [parts, setParts] = React.useState<string[]>([''])
  const [attempted, setAttempted] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const bodyRef = React.useRef<HTMLTextAreaElement>(null)
  const partRefs = React.useRef<(HTMLTextAreaElement | null)[]>([])

  React.useEffect(() => {
    const timer = window.setTimeout(() => bodyRef.current?.focus(), 60)
    return () => window.clearTimeout(timer)
  }, [])

  const bodyError = attempted && !body.trim() ? 'Write something before sharing.' : ''
  const topicError = attempted && !topic ? 'Choose a topic for your post.' : ''
  const threadError =
    attempted && isThread && parts.every((part) => !part.trim())
      ? 'Add at least one more post, or switch off “Create a thread”.'
      : ''

  function addPart() {
    setParts((current) => [...current, ''])
    window.setTimeout(() => {
      partRefs.current[parts.length]?.focus()
    }, 40)
  }

  function removePart(index: number) {
    setParts((current) => current.filter((_, partIndex) => partIndex !== index))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    if (submitting) return
    if (!body.trim() || !topic) {
      if (!body.trim()) bodyRef.current?.focus()
      return
    }
    if (isThread && parts.every((part) => !part.trim())) return

    setSubmitting(true)
    const extraParts = isThread ? parts.map((part) => part.trim()).filter(Boolean) : []
    const result = publishPost({
      body: body.trim(),
      topic: topic as TopicId,
      threadParts: extraParts.length > 0 ? extraParts : undefined,
    })

    const isRealThread = extraParts.length > 0
    toast.success(isRealThread ? 'Thread shared with the Zone' : 'Post shared with the Zone', {
      description: isRealThread
        ? `${extraParts.length + 1} connected posts are now live under your username.`
        : 'It appears at the top of Latest.',
    })
    onClose()

    if (result.threadId) {
      router.push(`/threads/${result.threadId}`)
    } else {
      router.push('/feed?tab=latest')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 rounded-xl bg-surface px-3.5 py-2.5">
        <span className="inline-flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
          <UserAvatar username={username} size="xs" highlight />
          <span className="truncate">
            Posting as <span className="font-bold text-primary">{username}</span>
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.7rem] font-semibold text-muted-foreground">
          <Lock aria-hidden="true" className="size-3 text-primary" />
          Anonymous
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="composer-body" className="text-sm font-bold text-foreground">
          What&apos;s on your mind?
        </label>
        <Textarea
          id="composer-body"
          ref={bodyRef}
          value={body}
          onChange={(event) => setBody(event.target.value.slice(0, MAX_LENGTH))}
          placeholder="What has been on your mind lately?"
          rows={5}
          aria-invalid={Boolean(bodyError) || undefined}
          aria-describedby={bodyError ? 'composer-body-error' : undefined}
          className={cn('min-h-32 rounded-xl text-[0.95rem]', bodyError && 'border-destructive')}
        />
        {bodyError ? (
          <p id="composer-body-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
            <AlertCircle aria-hidden="true" className="size-3.5" />
            {bodyError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="composer-topic" className="text-sm font-bold text-foreground">
          Topic
        </label>
        <Select
          value={topic || null}
          onValueChange={(value) => setTopic(value as string)}
        >
          <SelectTrigger
            id="composer-topic"
            aria-invalid={Boolean(topicError) || undefined}
            aria-describedby={topicError ? 'composer-topic-error' : undefined}
            className={cn(
              'h-11! w-full rounded-xl border-input bg-background px-3.5 text-left text-sm font-medium',
              !topic && 'text-muted-foreground',
              topicError && 'border-destructive ring-3 ring-destructive/20'
            )}
          >
            <span className={cn('flex-1 truncate text-sm', !topic && 'font-normal text-muted-foreground')}>
              {TOPICS.find((item) => item.id === topic)?.label ?? 'Choose a topic'}
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {TOPICS.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {topicError ? (
          <p id="composer-topic-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
            <AlertCircle aria-hidden="true" className="size-3.5" />
            {topicError}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-3.5">
        <div>
          <label htmlFor="composer-thread" className="block text-sm font-bold text-foreground">
            Create a thread
          </label>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Connect several posts into one longer thought.
          </p>
        </div>
        <Switch id="composer-thread" checked={isThread} onCheckedChange={setIsThread} />
      </div>

      {isThread ? (
        <div className="flex flex-col gap-3 rounded-xl bg-surface p-3.5">
          {parts.map((part, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`composer-part-${index}`}
                  className="text-xs font-bold text-foreground"
                >
                  Part {index + 2}
                </label>
                <button
                  type="button"
                  onClick={() => removePart(index)}
                  aria-label={`Remove part ${index + 2}`}
                  className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              </div>
              <Textarea
                id={`composer-part-${index}`}
                ref={(element) => {
                  partRefs.current[index] = element
                }}
                value={part}
                onChange={(event) =>
                  setParts((current) =>
                    current.map((value, partIndex) =>
                      partIndex === index
                        ? event.target.value.slice(0, MAX_LENGTH)
                        : value
                    )
                  )
                }
                placeholder="Continue the thread…"
                rows={3}
                className="min-h-20 rounded-xl bg-background"
              />
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={addPart}
            className="h-10 self-start rounded-full border-border bg-background px-4 text-sm font-semibold"
          >
            <Plus data-icon="inline-start" />
            Add another post
          </Button>
          {threadError ? (
            <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
              <AlertCircle aria-hidden="true" className="size-3.5" />
              {threadError}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Your private details are never attached to a post.
        </p>
        <Button
          type="submit"
          disabled={submitting}
          className="h-11 w-full rounded-full px-5 text-sm font-semibold sm:w-auto"
        >
          {submitting ? (
            <>
              <Spinner data-icon="inline-start" />
              Sharing…
            </>
          ) : (
            'Share with the Zone'
          )}
        </Button>
      </div>
    </form>
  )
}

export function PostComposer({
  open,
  onOpenChange,
  seed,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  seed: ComposerSeed | null
}) {
  const isMobile = useIsMobile()
  const title = 'Start a conversation'
  const description = 'Whatever it is, someone here has probably felt it too.'

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
        <DrawerContent className="max-h-[92dvh]">
          <DrawerHeader className="px-5 pt-2 text-left">
            <DrawerTitle className="text-lg font-extrabold tracking-tight">{title}</DrawerTitle>
            <DrawerDescription>{description}</DrawerDescription>
          </DrawerHeader>
          <div className="zone-scroll overflow-y-auto px-5 pb-8">
            <ComposerFields seed={seed} onClose={() => onOpenChange(false)} />
          </div>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="zone-scroll max-h-[90dvh] overflow-y-auto sm:max-w-lg sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-extrabold tracking-tight">{title}</DialogTitle>
          <DialogDescription className="leading-relaxed">{description}</DialogDescription>
        </DialogHeader>
        <ComposerFields seed={seed} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}
