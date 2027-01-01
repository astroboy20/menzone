import type { Metadata } from 'next'
import { AppShell } from '@/components/app/app-shell'
import { FeedScreen } from '@/components/feed/feed-screen'
import { TOPICS } from '@/lib/topics'
import type { FeedTab, FeedView, TopicId } from '@/lib/types'

export const metadata: Metadata = {
  title: 'The Zone',
  description: 'Honest conversations from men across the Menzone community.',
}

type FeedSearchParams = {
  view?: string
  tab?: string
  topic?: string
}

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<FeedSearchParams>
}) {
  const params = await searchParams

  const view: FeedView =
    params.view === 'threads' || params.view === 'saved' ? params.view : 'feed'
  const tab: FeedTab =
    params.tab === 'latest' || params.tab === 'discussed' ? params.tab : 'foryou'
  const topic: TopicId | 'all' = TOPICS.some((item) => item.id === params.topic)
    ? (params.topic as TopicId)
    : 'all'

  return (
    <AppShell>
      <FeedScreen initialView={view} initialTab={tab} initialTopic={topic} />
    </AppShell>
  )
}
