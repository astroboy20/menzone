import { Heart, MessageCircle, Repeat2 } from 'lucide-react'
import { getTopic } from '@/lib/topics'

/** A static, illustrative preview of the community feed. */
export function FeedPreview() {
  const topic = getTopic('frustrations')

  return (
    <div className="rounded-2xl border border-border bg-background p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary"
        >
          SN
        </span>
        <p className="min-w-0 truncate text-sm font-bold text-foreground">SteadyNorth_410</p>
        <span className="shrink-0 text-xs text-muted-foreground">12m ago</span>
        <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-gold-soft px-2.5 py-1 text-[0.7rem] font-semibold text-foreground sm:inline-flex">
          <topic.icon aria-hidden="true" className="size-3.5 text-gold" />
          {topic.short}
        </span>
      </div>

      <p className="mt-4 text-[0.95rem] leading-relaxed break-words text-foreground text-pretty">
        I&apos;m honestly getting tired of being the person everyone expects to have everything
        figured out. Sometimes I just want to say I don&apos;t know what I&apos;m doing either.
      </p>

      <div className="mt-4 flex items-center gap-5 text-xs font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Heart aria-hidden="true" className="size-4" />
          128
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle aria-hidden="true" className="size-4" />
          3
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Repeat2 aria-hidden="true" className="size-4" />
          14
        </span>
      </div>

      <div className="mt-4 border-t border-border pt-4">
        <div className="flex gap-3">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-[0.7rem] font-bold text-primary"
          >
            CH
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground">
              CalmHarbor_163 <span className="font-medium text-muted-foreground">· 30m ago</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-foreground text-pretty">
              I&apos;ve been the steady one in my family for years and nobody ever asks how I&apos;m
              doing.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
