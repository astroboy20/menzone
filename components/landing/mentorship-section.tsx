import { Info, Users, Compass } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'

const TRACKS = [
  {
    icon: Users,
    title: 'Peer mentorship',
    description:
      'For sharing experiences, learning from others and growing together. Men at a similar stage talking plainly about what is working and what is not.',
  },
  {
    icon: Compass,
    title: 'Strategic mentorship',
    description:
      'For gaining direction, professional insight and guidance from experienced individuals who have navigated the decisions you are facing.',
  },
]

export function MentorshipSection() {
  return (
    <section id="mentorship" className="scroll-mt-24 border-b border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8 lg:py-28">
        <Reveal>
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            Mentorship
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
            Growth doesn&apos;t always have to happen alone.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted-foreground">
            Most men figure things out with one or two honest conversations. Menzone is designed to make
            those conversations easier to find — between people who have been there and people who are
            there now.
          </p>

          <div className="mt-8 flex gap-3 rounded-2xl border border-border bg-background p-5">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="text-sm leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">Where this is today</p>
              <p className="mt-1">
                Mentorship is a direction we are building toward, not a live matching service. Right
                now you can tell us what you are open to during onboarding. There is no automatic
                matching, no one-to-one private messaging, and any future mentorship service will come
                with clear age-eligibility and safeguarding rules.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          {TRACKS.map((track, index) => (
            <Reveal key={track.title} delay={index * 0.1}>
              <article className="rounded-2xl border border-border bg-background p-6 lg:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
                    <track.icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {track.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="px-1 text-sm leading-relaxed text-muted-foreground">
              The aim is simple: honest conversations, shared learning and fewer men figuring it out
              entirely on their own.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
