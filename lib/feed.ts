import type { AppState, Comment, FeedTab, Post, Repost, TopicId } from '@/lib/types'

export interface FeedPostItem {
  kind: 'post'
  post: Post
}

export interface FeedRepostItem {
  kind: 'repost'
  repost: Repost
  post: Post
}

export type FeedItem = FeedPostItem | FeedRepostItem

export function countComments(comments: Comment[]): number {
  return comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0)
}

export function repostCount(state: AppState, post: Post) {
  return post.reposts + state.reposts.filter((repost) => repost.postId === post.id).length
}

function isVisible(state: AppState, author: string) {
  return !state.blocked.includes(author)
}

export function visibleComments(state: AppState, comments: Comment[]): Comment[] {
  return comments
    .filter((comment) => isVisible(state, comment.author))
    .map((comment) => ({ ...comment, replies: visibleComments(state, comment.replies) }))
}

export function threadPosts(state: AppState, threadId: string): Post[] {
  return state.posts
    .filter((post) => post.thread?.id === threadId)
    .sort((a, b) => (a.thread?.index ?? 0) - (b.thread?.index ?? 0))
}

/**
 * Groups the flat post list into conversation units: single posts stay single,
 * connected thread posts collapse behind their first entry.
 */
function toUnits(posts: Post[]): Post[] {
  return posts
    .filter((post) => !post.thread || post.thread.index === 0)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

function score(state: AppState, post: Post, boost = 0) {
  const ageHours = (Date.now() - new Date(post.createdAt).getTime()) / 3_600_000
  const freshness = Math.max(0, 36 - ageHours * 3)
  return post.likes + countComments(post.comments) * 4 + freshness + boost
}

/**
 * The feed mixes originals and community reposts. Seeded reposts are clearly
 * labelled as reposts of seeded content — no live analytics are implied.
 */
export function buildFeedItems(
  state: AppState,
  { tab, topic }: { tab: FeedTab; topic: TopicId | 'all' }
): FeedItem[] {
  const posts = state.posts.filter((post) => isVisible(state, post.author) && !post.hiddenByMe)
  const units = toUnits(posts).filter((post) => topic === 'all' || post.topic === topic)

  const items: FeedItem[] = units.map((post) => ({ kind: 'post', post }))

  for (const repost of state.reposts) {
    const post = posts.find((candidate) => candidate.id === repost.postId)
    if (!post || !isVisible(state, repost.by)) continue
    if (topic !== 'all' && post.topic !== topic) continue
    items.push({ kind: 'repost', repost, post })
  }

  if (tab === 'latest') {
    return items.sort(
      (a, b) =>
        new Date(b.kind === 'repost' ? b.repost.createdAt : b.post.createdAt).getTime() -
        new Date(a.kind === 'repost' ? a.repost.createdAt : a.post.createdAt).getTime()
    )
  }

  if (tab === 'discussed') {
    return items.sort(
      (a, b) =>
        countComments(b.post.comments) - countComments(a.post.comments) ||
        b.post.likes - a.post.likes
    )
  }

  // In For You, a post that someone reposted appears once — through its repost —
  // so the same words never show up twice in one screenful.
  const repostedIds = new Set(
    items.filter((item) => item.kind === 'repost').map((item) => item.post.id)
  )
  const curated = items.filter(
    (item) => item.kind === 'repost' || !repostedIds.has(item.post.id)
  )

  return curated.sort((a, b) => {
    const scoreA =
      score(state, a.post, a.kind === 'repost' ? (a.repost.quote ? 30 : 12) : 0) +
      (a.kind === 'repost' ? 4 : 0)
    const scoreB =
      score(state, b.post, b.kind === 'repost' ? (b.repost.quote ? 30 : 12) : 0) +
      (b.kind === 'repost' ? 4 : 0)
    return scoreB - scoreA
  })
}

export function savedPosts(state: AppState): Post[] {
  return state.posts
    .filter(
      (post) =>
        post.savedByMe &&
        isVisible(state, post.author) &&
        !post.hiddenByMe &&
        (!post.thread || post.thread.index === 0)
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function allThreads(state: AppState) {
  const grouped = new Map<string, Post[]>()
  for (const post of state.posts) {
    if (!post.thread || !isVisible(state, post.author) || post.hiddenByMe) continue
    const existing = grouped.get(post.thread.id) ?? []
    existing.push(post)
    grouped.set(post.thread.id, existing)
  }
  return [...grouped.entries()]
    .map(([id, parts]) => ({
      id,
      posts: parts.sort((a, b) => (a.thread?.index ?? 0) - (b.thread?.index ?? 0)),
    }))
    .filter((thread) => thread.posts.length > 0)
    .sort(
      (a, b) =>
        new Date(b.posts[0].createdAt).getTime() - new Date(a.posts[0].createdAt).getTime()
    )
}

export function trendingTopics(state: AppState, limit = 3) {
  const totals = new Map<TopicId, { replies: number; posts: number }>()
  for (const post of state.posts) {
    if (!isVisible(state, post.author) || post.hiddenByMe) continue
    const entry = totals.get(post.topic) ?? { replies: 0, posts: 0 }
    entry.posts += 1
    entry.replies += countComments(post.comments)
    totals.set(post.topic, entry)
  }
  return [...totals.entries()]
    .map(([topic, value]) => ({ topic, ...value }))
    .filter((entry) => entry.replies > 0)
    .sort((a, b) => b.replies - a.replies)
    .slice(0, limit)
}

export function trendingDiscussions(state: AppState, limit = 3) {
  return state.posts
    .filter(
      (post) =>
        isVisible(state, post.author) &&
        !post.hiddenByMe &&
        (!post.thread || post.thread.index === 0) &&
        countComments(post.comments) > 0
    )
    .sort((a, b) => countComments(b.comments) - countComments(a.comments))
    .slice(0, limit)
}
