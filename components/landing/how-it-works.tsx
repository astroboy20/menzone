import { Reveal } from '@/components/landing/reveal'

const STEPS = ['Get a username', 'Say it', 'Hear back']

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
            How it works
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((title, index) => (
            <Reveal key={title} delay={index * 0.1}>
              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-surface text-sm font-extrabold tracking-tight text-primary"
                >
                  {index + 1}
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  <span className="sr-only">Step {index + 1}: </span>
                  {title}
                </h3>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
