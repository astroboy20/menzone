import { ArrowRight } from 'lucide-react'
import { MenzoneSymbol } from '@/components/brand/menzone-logo'
import { Reveal } from '@/components/landing/reveal'
import { LinkButton } from '@/components/ui/link-button'

export function FinalCta() {
  return (
    <section className="border-b border-border bg-forest">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/10">
                <MenzoneSymbol className="size-7 [&_path:first-child]:fill-white [&_path:last-child]:stroke-white [&_path:last-child]:fill-transparent" />
              </span>
              <p className="editorial-kicker text-white/70">A space to say it</p>
            </div>
            <h2 className="mt-6 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-4xl lg:text-[2.9rem]">
              You don&apos;t have to keep everything to yourself.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-white/70">
              Create a generated username, say what has been on your mind, and hear from men who have
              been there too.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <LinkButton
              href="/join"
              className="h-12 rounded-full bg-white px-6 text-[0.95rem] font-semibold text-primary hover:bg-white/90"
            >
              Join Menzone
              <ArrowRight data-icon="inline-end" />
            </LinkButton>
            <p className="text-center text-xs text-white/60 lg:text-right">
              Free to join. No real name required.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
