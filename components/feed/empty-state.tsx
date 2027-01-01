import type { LucideIcon } from 'lucide-react'

export function EmptyState({
  icon: Icon,
  title,
  action,
}: {
  icon: LucideIcon
  title: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-surface px-6 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-background text-primary ring-1 ring-border">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="mt-4 text-base font-bold tracking-tight text-foreground">{title}</h3>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
