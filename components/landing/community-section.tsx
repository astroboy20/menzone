import Link from 'next/link'
import { ArrowUpRight, Check, HeartHandshake, LifeBuoy } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'
import { siteConfig } from '@/lib/site-config'

const PRINCIPLES = [
  {
    title: 'Honest conversations',
    body: 'Say what you actually think and feel. Nobody is here to be impressed.',
  },
  {
    title: 'Respectful disagreement',
    body: 'You can push back on an idea without making it personal.',
  },
  {
    title: 'Constructive feedback',
    body: 'When someone asks for perspective, offer it with care — not as a verdict.',
  },
  {
    title: 'Respect for privacy',
    body: 'What is shared here stays here. Never share or ask for identifying details.',
  },
  {
    title: 'Support without judgment',
    body: 'People arrive at different points. Meet them where they are.',
  },
]

export function CommunitySection() {
  return (
    <section id="community" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="editorial-kicker flex items-center gap-3 text-primary">
              <span aria-hidden="true" className="h-px w-7 bg-gold" />
              Community and trust
            </p>
            <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
              Honest doesn&apos;t mean careless.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted-foreground">
              Anonymity works when everyone agrees what it is for. Public anonymity means other members
              cannot see who you are — it does not make what you say consequence-free. Menzone is built
              around a few simple commitments.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/guidelines"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:bg-surface"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-primary">
                    <HeartHandshake aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-foreground">
                      Community guidelines
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      What belongs here and what does not
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                />
              </Link>
              <Link
                href="/privacy"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:bg-surface"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-primary">
                    <LifeBuoy aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-foreground">Privacy explained</span>
                    <span className="block text-xs text-muted-foreground">
                      What stays private — and what anonymity does not promise
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-surface p-6 lg:p-8">
              <p className="editorial-kicker text-muted-foreground">What we ask of each other</p>
              <ul className="mt-5 flex flex-col gap-5">
                {PRINCIPLES.map((principle) => (
                  <li key={principle.title} className="flex gap-3.5">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{principle.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {principle.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-background p-5">
              <h3 className="text-sm font-bold text-foreground">{siteConfig.supportNotice.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {siteConfig.supportNotice.body}{' '}
                <a
                  href={siteConfig.supportNotice.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {siteConfig.supportNotice.linkLabel}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
