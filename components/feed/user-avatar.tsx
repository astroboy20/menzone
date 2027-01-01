import { cn, initialsFor } from '@/lib/utils'

const SIZES = {
  xs: 'size-7 text-[0.6rem]',
  sm: 'size-8 text-[0.65rem]',
  md: 'size-9 text-[0.7rem]',
  lg: 'size-11 text-xs',
  xl: 'size-12 text-sm',
}

export function UserAvatar({
  username,
  size = 'md',
  highlight = false,
  className,
}: {
  username: string
  size?: keyof typeof SIZES
  highlight?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full font-bold ring-1 ring-border',
        highlight
          ? 'bg-primary text-primary-foreground ring-primary'
          : 'bg-secondary text-primary',
        SIZES[size],
        className
      )}
    >
      {initialsFor(username)}
    </span>
  )
}
