import { ArrowRight } from 'lucide-react'
import { FeedPreview } from '@/components/landing/feed-preview'
import { LinkButton } from '@/components/ui/link-button'

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-[3.65rem]">
            Some things are easier to say when{' '}
            <span className="text-primary">nobody knows your name.</span>
          </h1>
          <LinkButton
            href="/join"
            className="mt-8 h-12 w-full rounded-full px-6 text-[0.95rem] font-semibold sm:mt-9 sm:w-auto"
          >
            Join Menzone
            <ArrowRight data-icon="inline-end" />
          </LinkButton>
        </div>

        <div className="mx-auto mt-12 max-w-xl sm:mt-16 lg:mt-20">
          <FeedPreview />
        </div>
      </div>
    </section>
  )
}
