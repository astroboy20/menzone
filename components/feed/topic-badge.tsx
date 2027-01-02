import type { Topic } from '@/lib/topics'
import { cn } from '@/lib/utils'

export function TopicBadge({ topic, className }: { topic: Topic; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold-soft px-2.5 py-0.5 text-[0.68rem] font-semibold whitespace-nowrap text-foreground',
        className
      )}
    >
      <topic.icon aria-hidden="true" className="size-3 text-gold" />
      {topic.short}
    </span>
  )
}
