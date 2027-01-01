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
import type { ReportReason } from '@/lib/types'
import { cn } from '@/lib/utils'

export const REPORT_REASONS: { value: ReportReason; label: string }[] = [
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'hate', label: 'Hate or discriminatory content' },
  { value: 'privacy', label: 'Sharing private information' },
  { value: 'spam', label: 'Spam or scam' },
  { value: 'other', label: 'Something else' },
]

export interface ReportTarget {
  type: 'post' | 'comment'
  id: string
  author: string
}

export function ReportDialog({
  open,
  onOpenChange,
  target,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  target: ReportTarget
}) {
  const { reportContent } = useApp()
  const [reason, setReason] = React.useState<ReportReason | ''>('')
  const [note, setNote] = React.useState('')
  const [error, setError] = React.useState('')

  React.useEffect(() => {
    if (open) {
      setReason('')
      setNote('')
      setError('')
    }
  }, [open])

  function handleSubmit() {
    if (!reason) {
      setError('Choose a reason.')
      return
    }
    reportContent({
      targetType: target.type,
      targetId: target.id,
      targetAuthor: target.author,
      reason,
      note: note.trim() || undefined,
    })
    toast.success('Report saved')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="zone-scroll max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold tracking-tight">
            Report {target.type}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Report this {target.type} by {target.author}
          </DialogDescription>
        </DialogHeader>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-bold text-foreground">Reason</legend>
          {REPORT_REASONS.map((option, index) => (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer gap-3 rounded-xl border border-border bg-background p-3 transition-colors hover:bg-surface focus-within:ring-3 focus-within:ring-ring/40',
                reason === option.value && 'border-primary bg-primary/[0.04] ring-1 ring-primary'
              )}
            >
              <input
                type="radio"
                name="report-reason"
                value={option.value}
                checked={reason === option.value}
                onChange={() => {
                  setReason(option.value)
                  setError('')
                }}
                className="sr-only"
                autoFocus={index === 0}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border',
                  reason === option.value
                    ? 'border-primary bg-primary'
                    : 'border-input bg-background'
                )}
              >
                {reason === option.value ? (
                  <span className="size-1.5 rounded-full bg-primary-foreground" />
                ) : null}
              </span>
              <span className="text-sm font-semibold text-foreground">{option.label}</span>
            </label>
          ))}
          {error ? (
            <p role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          ) : null}
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor="report-note" className="text-sm font-bold text-foreground">
            Note <span className="font-medium text-muted-foreground">(optional)</span>
          </label>
          <Textarea
            id="report-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={300}
            className="min-h-20 rounded-xl"
          />
        </div>

        <DialogFooter showCloseButton={false}>
          <DialogClose render={<Button variant="outline" className="h-10 rounded-full px-4" />}>
            Cancel
          </DialogClose>
          <Button onClick={handleSubmit} className="h-10 rounded-full px-5 font-semibold">
            Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
