import { ArrowRight } from 'lucide-react'
import { FeedPreview } from '@/components/landing/feed-preview'
import { LinkButton } from '@/components/ui/link-button'

const ASSURANCES = ['No real names', 'Generated usernames', 'You choose what to share']

export function Hero() {
  return (
    <section className="relative border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-14 pb-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pt-24 lg:pb-28">
        <div>
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            A space to say it
          </p>

          <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-[3.65rem]">
            Some things are easier to say when{' '}
            <span className="text-primary">nobody knows your name.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Menzone is a space for men to talk about life, work, relationships, money, pressure and
            everything in between. Share what&apos;s on your mind, hear different perspectives and
            realise you&apos;re not the only one figuring things out.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href="/join"
              className="h-12 rounded-full px-6 text-[0.95rem] font-semibold"
            >
              Enter Menzone
              <ArrowRight data-icon="inline-end" />
            </LinkButton>
            <LinkButton
              href="#how-it-works"
              variant="outline"
              className="h-12 rounded-full border-border px-6 text-[0.95rem] font-semibold text-foreground hover:bg-surface"
            >
              See how it works
            </LinkButton>
          </div>

          <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {ASSURANCES.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pl-2">
          <FeedPreview />
        </div>
      </div>
    </section>
  )
}
