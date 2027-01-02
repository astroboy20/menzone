'use client'

import { Check, Copy, RefreshCw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { toast } from 'sonner'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { formatAccessCode } from '@/lib/access-code'
import { copyToClipboard, initialsFor } from '@/lib/utils'

export function IdentityCard({
  username,
  accessCode,
  onRegenerate,
}: {
  username: string
  accessCode: string
  onRegenerate: () => void
}) {
  const [copied, setCopied] = React.useState(false)

  async function copyCode() {
    if (await copyToClipboard(formatAccessCode(accessCode))) {
      setCopied(true)
      toast.success('Access code copied')
      window.setTimeout(() => setCopied(false), 2000)
    } else {
      toast.error('Could not copy the access code')
    }
  }

  return (
    <section
      aria-label="Your username and access code"
      className="flex flex-col gap-4 rounded-2xl border border-primary/20 bg-surface p-5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
        >
          {initialsFor(username)}
        </span>
        <div className="h-7 min-w-0 flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={username}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="truncate text-xl leading-7 font-extrabold tracking-tight text-foreground sm:text-2xl"
            >
              {username}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <span className="sr-only">Access code</span>
          <span className="min-w-0 flex-1 truncate font-mono text-sm font-bold tracking-[0.18em] text-foreground">
            {formatAccessCode(accessCode)}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={copyCode}
            aria-label="Copy access code"
            className="shrink-0 rounded-full text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={onRegenerate}
          className="h-10 w-full shrink-0 rounded-full border-border bg-background px-4 text-sm font-semibold text-foreground hover:bg-surface sm:w-auto"
        >
          <RefreshCw data-icon="inline-start" />
          Regenerate
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Save this code — you&apos;ll need it to sign in.
      </p>
    </section>
  )
}
