import { Compass, MessageSquareText, Sprout } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'

const CARDS = [
  {
    icon: MessageSquareText,
    title: 'Speak Freely',
    body: 'Share experiences, frustrations, opinions and questions under a generated username. Your real name never appears next to what you say.',
  },
  {
    icon: Compass,
    title: 'Find Perspective',
    body: 'Read experiences from people navigating similar situations and contribute to meaningful discussions that go somewhere.',
  },
  {
    icon: Sprout,
    title: 'Grow Together',
    body: 'Connect through peer mentorship and strategic mentorship opportunities — conversations built on shared experience.',
  },
]

export function WhySection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            Why Menzone exists
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl lg:text-[2.75rem]">
            Not everything needs to stay in your head.
          </h2>
          <div className="mt-5 flex max-w-2xl flex-col gap-4 text-base leading-relaxed text-pretty text-muted-foreground">
            <p>
              Life brings different challenges at different ages — a job that stopped fitting, money
              that never stretches far enough, a relationship that changed, a role nobody prepared you
              for.
            </p>
            <p>
              Menzone exists so you can express those things honestly, without attaching your real
              identity to every conversation. You get a generated username. Everyone else gets the same
              deal. What is left is the conversation itself.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 lg:p-7">
                <span className="flex size-11 items-center justify-center rounded-xl bg-surface text-primary">
                  <card.icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
