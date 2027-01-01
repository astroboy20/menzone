import { Heart, MessageCircle, Repeat2, ShieldCheck } from 'lucide-react'
import { getTopic } from '@/lib/topics'

/** A static, illustrative preview of the community feed — clearly labelled as a sample. */
export function FeedPreview() {
  const topic = getTopic('frustrations')

  return (
    <div>
      <div className="rounded-[1.75rem] border border-border bg-surface p-3 sm:p-5">
        <div className="flex items-center justify-between px-2 pt-1 pb-3">
          <span className="text-sm font-bold tracking-tight text-foreground">The Zone</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            Sample preview
          </span>
        </div>

        <div className="rounded-2xl border border-border bg-background">
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary"
              >
                SN
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">SteadyNorth_410</p>
                <p className="text-xs text-muted-foreground">Anonymous member · 12m ago</p>
              </div>
              <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-gold-soft px-2.5 py-1 text-[0.7rem] font-semibold text-foreground sm:inline-flex">
                <topic.icon aria-hidden="true" className="size-3.5 text-gold" />
                {topic.short}
              </span>
            </div>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground text-pretty">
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
          </div>

          <div className="border-t border-border bg-surface/60 p-4 sm:p-5">
            <p className="editorial-kicker text-muted-foreground">In the conversation</p>

            <div className="mt-3 flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-[0.7rem] font-bold text-primary ring-1 ring-border"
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

            <div className="relative mt-3 ml-11 border-l border-border pl-4">
              <div className="flex gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground">
                    OpenMind_721 <span className="font-medium text-muted-foreground">· 24m ago</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground text-pretty">
                    People rarely ask the ones who seem fine. How are you doing today, honestly?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-2 pt-3 pb-1 text-xs text-muted-foreground">
          <ShieldCheck aria-hidden="true" className="size-3.5 text-primary" />
          No real names. No profile photos. Just the conversation.
        </div>
      </div>

      <div className="ml-5 hidden w-fit items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-[0_10px_30px_-12px_rgba(32,42,37,0.25)] sm:flex">
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
        >
          QO
        </span>
        <div>
          <p className="text-sm font-bold leading-tight text-foreground">QuietOak_284</p>
          <p className="text-xs text-muted-foreground">Your generated identity</p>
        </div>
      </div>
    </div>
  )
}
