import { Reveal } from '@/components/landing/reveal'

const STEPS = [
  {
    number: '01',
    title: 'Create your identity',
    body: 'Get a randomly generated username. Your real name is not displayed publicly — not on your posts, not on your replies, not anywhere in the community.',
  },
  {
    number: '02',
    title: 'Join the conversation',
    body: 'Read posts and share what is happening in your life. Ask a question, say the thing you have been carrying, or just listen for a while.',
  },
  {
    number: '03',
    title: 'Connect and grow',
    body: 'Engage with different perspectives, reply to people who understand, and explore peer and strategic mentorship when you are ready.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            How it works
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
            Three steps in. No performance required.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.1}>
              <li className="flex flex-col">
                <div className="flex items-center gap-4" aria-hidden="true">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-surface text-sm font-extrabold tracking-tight text-primary">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
