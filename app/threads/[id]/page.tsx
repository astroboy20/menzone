import type { Metadata } from 'next'
import { AppShell } from '@/components/app/app-shell'
import { ThreadView } from '@/components/feed/thread-view'

export const metadata: Metadata = {
  title: 'Thread',
  description: 'A connected conversation from the Menzone community.',
}

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <AppShell>
      <ThreadView threadId={id} />
    </AppShell>
  )
}
