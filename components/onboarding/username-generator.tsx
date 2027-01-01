'use client'

import { LockKeyhole, RefreshCw } from 'lucide-react'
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
      aria-label="Your generated identity"
      className="rounded-2xl border border-primary/20 bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="editorial-kicker text-primary">Your Menzone identity</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-[0.7rem] font-semibold text-primary ring-1 ring-border">
          <LockKeyhole aria-hidden="true" className="size-3" />
          Private by default
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
          >
            {initialsFor(username)}
          </span>
          <div className="min-w-0">
            <div className="h-7 overflow-hidden" aria-live="polite">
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
            <p className="text-xs text-muted-foreground">Menzone Member · Anonymous member</p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onRegenerate}
          className="h-10 shrink-0 rounded-full border-border bg-background px-4 text-sm font-semibold text-foreground hover:bg-surface"
        >
          <RefreshCw data-icon="inline-start" />
          Generate another username
        </Button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        This is how other people will identify you on Menzone. Your real identity is not displayed
        publicly.
      </p>
    </section>
  )
}
