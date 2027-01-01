import * as React from 'react'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'

export function ContentPage({
  kicker,
  title,
  intro,
  updated,
  children,
}: {
  kicker: string
  title: string
  intro: string
  updated?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:py-20">
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            {kicker}
          </p>
          <h1 className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl lg:text-[2.65rem]">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">{intro}</p>
          {updated ? (
            <p className="mt-5 text-xs text-muted-foreground">Last updated: {updated}</p>
          ) : null}
          <div className="mt-12 flex flex-col gap-10">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export function ContentSection({
  id,
  title,
  children,
}: {
  id?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-[0.95rem] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  )
}

export function ContentList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
