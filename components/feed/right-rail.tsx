'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Lightbulb } from 'lucide-react'
import { useApp } from '@/components/app/app-provider'
import {
  countComments,
  trendingDiscussions,
  trendingTopics,
} from '@/lib/feed'
import { CONVERSATION_STARTERS, siteConfig } from '@/lib/site-config'
import { getTopic } from '@/lib/topics'
import { cn } from '@/lib/utils'

export function RightRail() {
  const { state, openComposer } = useApp()
  const discussions = trendingDiscussions(state, 3)
  const topics = trendingTopics(state, 4)

  return (
    <aside
      aria-label="Community context"
      className="zone-scroll sticky top-0 hidden h-dvh w-[288px] shrink-0 overflow-y-auto py-6 pl-4 xl:block"
    >
      <div className="flex flex-col gap-4">
        <section className="rounded-2xl border border-border bg-background p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Lightbulb aria-hidden="true" className="size-4 text-gold" />
            Conversation starters
          </h2>
          <ul className="mt-2 flex flex-col">
            {CONVERSATION_STARTERS.map((prompt, index) => (
              <li key={prompt} className={cn(index > 0 && 'border-t border-border')}>
                <button
                  type="button"
                  onClick={() => openComposer({ draft: prompt })}
                  className="group flex w-full items-start justify-between gap-3 py-3 text-left text-sm leading-snug font-medium text-foreground transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  <span>{prompt}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-background p-5">
          <h2 className="text-sm font-bold text-foreground">Trending conversations</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Seeded sample data from the demo feed
          </p>

          <ul className="mt-3 flex flex-col gap-4">
            {discussions.map((post) => {
              const topic = getTopic(post.topic)
              return (
                <li key={post.id}>
                  <Link
                    href={post.thread ? `/threads/${post.thread.id}` : `/feed#post-${post.id}`}
                    className="group block rounded-md focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-primary">
                      <topic.icon aria-hidden="true" className="size-3" />
                      {topic.short}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-snug font-medium text-foreground transition-colors group-hover:text-primary">
                      {post.body}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {countComments(post.comments)} replies
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          {topics.length > 0 ? (
            <div className="mt-4 border-t border-border pt-3.5">
              <p className="editorial-kicker text-muted-foreground">Active topics</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {topics.map(({ topic, replies }) => (
                  <Link
                    key={topic}
                    href={`/feed?topic=${topic}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {getTopic(topic).short}
                    <span className="font-normal text-muted-foreground">{replies}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-bold text-foreground">Menzone community principles</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            &ldquo;{siteConfig.guidelinesSummary}&rdquo;
          </p>
          <Link
            href="/guidelines"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Read the Community Guidelines
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
          <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
            Going through something urgent?{' '}
            <Link
              href="/guidelines#support"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Find support
            </Link>
          </p>
        </section>
      </div>
    </aside>
  )
}
