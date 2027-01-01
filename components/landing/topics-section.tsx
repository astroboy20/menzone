import Link from 'next/link'
import { Reveal } from '@/components/landing/reveal'
import { TOPICS } from '@/lib/topics'

const LANDING_TOPICS = TOPICS.filter((topic) => topic.id !== 'other')

export function TopicsSection() {
  return (
    <section id="topics" className="scroll-mt-24 border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
            Whatever is actually on your mind.
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {LANDING_TOPICS.map((topic, index) => (
            <Reveal key={topic.id} delay={Math.min(index, 5) * 0.04} className="h-full">
              <li className="h-full">
                <Link
                  href="/join"
                  className="flex h-full flex-col rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-surface text-primary">
                    <topic.icon aria-hidden="true" className="size-[1.15rem]" />
                  </span>
                  <h3 className="mt-4 text-sm leading-snug font-bold tracking-tight text-foreground">
                    {topic.label}
                  </h3>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
