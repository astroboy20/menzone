import { Reveal } from '@/components/landing/reveal'
import { TOPICS } from '@/lib/topics'

const LANDING_TOPICS = TOPICS.filter((topic) => topic.id !== 'other')

export function TopicsSection() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="editorial-kicker flex items-center gap-3 text-primary">
              <span aria-hidden="true" className="h-px w-7 bg-gold" />
              What can you talk about?
            </p>
            <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
              Whatever is actually on your mind.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground">
            Some conversations are big. Some are just a Tuesday annoyance. Every one of these is a
            reason to start or join a thread.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {LANDING_TOPICS.map((topic, index) => (
            <Reveal key={topic.id} delay={Math.min(index, 5) * 0.04}>
              <li className="flex h-full flex-col rounded-xl border border-border bg-background p-4">
                <span className="flex size-9 items-center justify-center rounded-lg bg-surface text-primary">
                  <topic.icon aria-hidden="true" className="size-[1.15rem]" />
                </span>
                <h3 className="mt-4 text-sm leading-snug font-bold tracking-tight text-foreground">
                  {topic.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {topic.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
