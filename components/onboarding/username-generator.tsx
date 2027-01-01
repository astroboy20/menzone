'use client'

import { RefreshCw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { initialsFor } from '@/lib/utils'

export function IdentityCard({
  username,
  onRegenerate,
}: {
  username: string
  onRegenerate: () => void
}) {
  return (
    <section
      aria-label="Your username"
      className="flex flex-wrap items-center gap-4 rounded-2xl border border-primary/20 bg-surface p-5 sm:p-6"
    >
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
      <Button
        type="button"
        variant="outline"
        onClick={onRegenerate}
        className="h-10 shrink-0 rounded-full border-border bg-background px-4 text-sm font-semibold text-foreground hover:bg-surface"
      >
        <RefreshCw data-icon="inline-start" />
        Regenerate
      </Button>
    </section>
  )
}
