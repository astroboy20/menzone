import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'
import { LinkButton } from '@/components/ui/link-button'

export function FinalCta() {
  return (
    <section className="bg-forest">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="flex flex-col items-center gap-10 text-center">
          <h2 className="max-w-2xl text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-4xl lg:text-[2.9rem]">
            You don&apos;t have to keep everything to yourself.
          </h2>
          <LinkButton
            href="/join"
            className="h-12 rounded-full bg-white px-6 text-[0.95rem] font-semibold text-primary hover:bg-white/90"
          >
            Join Menzone
            <ArrowRight data-icon="inline-end" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  )
}
