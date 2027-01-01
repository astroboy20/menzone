import { cn } from '@/lib/utils'

/**
 * Two overlapping conversation bubbles. The filled bubble is the one speaking,
 * the outlined bubble the one listening — together they form the Menzone mark.
 */
export function MenzoneSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn('size-9 shrink-0', className)}
      fill="none"
    >
      <path
        d="M4 12.2C4 8.8 6.8 6 10.2 6h8.6C22 6 24.8 8.8 24.8 12.2v12.1c0 3.4-2.8 6.2-6.2 6.2h-4L8.9 35.5c-.7.6-1.7 0-1.7-.9v-4.5C5.4 29 4 26.9 4 24.3V12.2Z"
        fill="var(--primary)"
      />
      <path
        d="M36 19.1c0-3.4-2.8-6.2-6.2-6.2h-7.4c-3.4 0-6.2 2.8-6.2 6.2v8.5c0 3.4 2.8 6.2 6.2 6.2h5.2l4.6 3.9c.7.6 1.7 0 1.7-.9v-3.6c1.3-1.1 2.1-2.8 2.1-4.7v-9.4Z"
        fill="var(--background)"
        stroke="var(--primary)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MenzoneLogo({
  className,
  wordmark = true,
  symbolClassName,
  wordmarkClassName,
}: {
  className?: string
  wordmark?: boolean
  symbolClassName?: string
  wordmarkClassName?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-primary', className)}>
      <MenzoneSymbol className={symbolClassName} />
      {wordmark ? (
        <span
          className={cn(
            'text-[1.35rem] leading-none font-extrabold tracking-[-0.035em] text-foreground',
            wordmarkClassName
          )}
        >
          Menzone
        </span>
      ) : null}
    </span>
  )
}
