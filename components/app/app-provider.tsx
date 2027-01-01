'use client'

import * as React from 'react'
import { createSeedState } from '@/lib/mock-data'
import type {
  AnonymousProfile,
  AppSettings,
  AppState,
  Comment,
  NewPostInput,
  Post,
  Report,
  TopicId,
} from '@/lib/types'
import { createId } from '@/lib/utils'

const STORAGE_KEY = 'menzone:prototype:v1'

export interface ComposerSeed {
  draft?: string
  topic?: TopicId
}

interface AppContextValue {
  state: AppState
  hydrated: boolean
  profile: AnonymousProfile | null
  settings: AppSettings
  composerOpen: boolean
  composerSeed: ComposerSeed | null
  openComposer: (seed?: ComposerSeed) => void
  closeComposer: () => void
  completeOnboarding: (profile: AnonymousProfile) => void
  publishPost: (input: NewPostInput) => { postId: string; threadId?: string }
  toggleLike: (postId: string) => void
  toggleCommentLike: (postId: string, commentId: string) => void
  addComment: (postId: string, body: string, parentCommentId?: string) => void
  toggleBookmark: (postId: string) => void
  hidePost: (postId: string) => void
  toggleRepost: (postId: string) => boolean
  quoteRepost: (postId: string, quote: string) => void
  blockUser: (username: string) => void
  unblockUser: (username: string) => void
  reportContent: (report: Omit<Report, 'id' | 'createdAt'>) => void
  updateSettings: (patch: Partial<AppSettings>) => void
  resetDemo: () => void
  signOut: () => void
}

const AppContext = React.createContext<AppContextValue | null>(null)

function readStoredState(): AppState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<AppState>
    const seed = createSeedState()
    if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length === 0) return null
    return {
      ...seed,
      ...parsed,
      settings: { ...seed.settings, ...parsed.settings },
    }
  } catch {
    return null
  }
}

/**
 * Writes the profile straight to storage as well as state, so the guard on
 * /feed sees the new member even before React flushes its effects.
 */
export function persistProfile(profile: AnonymousProfile) {
  try {
    const current = readStoredState() ?? createSeedState()
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, profile }))
  } catch {
    // Storage can be unavailable (private mode); state still carries the profile.
  }
}

function mapComments(
  comments: Comment[],
  targetId: string,
  updater: (comment: Comment) => Comment
): Comment[] {
  return comments.map((comment) => {
    if (comment.id === targetId) return updater(comment)
    return { ...comment, replies: mapComments(comment.replies, targetId, updater) }
  })
}

function appendReply(comments: Comment[], parentId: string, entry: Comment): Comment[] {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return { ...comment, replies: [...comment.replies, entry] }
    }
    return { ...comment, replies: appendReply(comment.replies, parentId, entry) }
  })
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AppState>(() => createSeedState())
  const [hydrated, setHydrated] = React.useState(false)
  const [composerOpen, setComposerOpen] = React.useState(false)
  const [composerSeed, setComposerSeed] = React.useState<ComposerSeed | null>(null)

  React.useEffect(() => {
    const stored = readStoredState()
    if (stored) setState(stored)
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage can be unavailable (private mode); the prototype still works in memory.
    }
  }, [state, hydrated])

  const value = React.useMemo<AppContextValue>(() => {
    const updatePost = (postId: string, updater: (post: Post) => Post) =>
      setState((current) => ({
        ...current,
        posts: current.posts.map((post) => (post.id === postId ? updater(post) : post)),
      }))

    return {
      state,
      hydrated,
      profile: state.profile,
      settings: state.settings,
      composerOpen,
      composerSeed,
      openComposer: (seed) => {
        setComposerSeed(seed ?? null)
        setComposerOpen(true)
      },
      closeComposer: () => setComposerOpen(false),
      completeOnboarding: (profile) => {
        setState((current) => ({ ...current, profile }))
      },
      publishPost: (input) => {
        const username = state.profile?.username ?? 'MenzoneMember_000'
        const parts = [input.body.trim(), ...(input.threadParts ?? []).map((p) => p.trim())].filter(
          Boolean
        )
        const now = Date.now()
        const threadId = parts.length > 1 ? createId('th') : undefined

        const created = parts.map((body, index) => ({
          id: createId('p'),
          author: username,
          body,
          topic: input.topic,
          createdAt: new Date(now - index * 1000).toISOString(),
          likes: 0,
          likedByMe: false,
          reposts: 0,
          savedByMe: false,
          comments: [],
          thread: threadId
            ? { id: threadId, index, total: parts.length }
            : undefined,
        }))

        setState((current) => ({ ...current, posts: [...created, ...current.posts] }))
        return { postId: created[0].id, threadId }
      },
      toggleLike: (postId) =>
        updatePost(postId, (post) => ({
          ...post,
          likedByMe: !post.likedByMe,
          likes: Math.max(0, post.likes + (post.likedByMe ? -1 : 1)),
        })),
      toggleCommentLike: (postId, commentId) =>
        updatePost(postId, (post) => ({
          ...post,
          comments: mapComments(post.comments, commentId, (comment) => ({
            ...comment,
            likedByMe: !comment.likedByMe,
            likes: Math.max(0, comment.likes + (comment.likedByMe ? -1 : 1)),
          })),
        })),
      addComment: (postId, body, parentCommentId) => {
        const trimmed = body.trim()
        const author = state.profile?.username
        if (!trimmed || !author) return
        const entry: Comment = {
          id: createId('c'),
          author,
          body: trimmed,
          createdAt: new Date().toISOString(),
          likes: 0,
          likedByMe: false,
          replies: [],
        }
        updatePost(postId, (post) => ({
          ...post,
          comments: parentCommentId
            ? appendReply(post.comments, parentCommentId, entry)
            : [...post.comments, entry],
        }))
      },
      toggleBookmark: (postId) =>
        updatePost(postId, (post) => ({ ...post, savedByMe: !post.savedByMe })),
      hidePost: (postId) => updatePost(postId, (post) => ({ ...post, hiddenByMe: true })),
      toggleRepost: (postId) => {
        const author = state.profile?.username
        if (!author) return false
        const existing = state.reposts.find(
          (repost) => repost.postId === postId && repost.by === author && !repost.quote
        )
        if (existing) {
          setState((current) => ({
            ...current,
            reposts: current.reposts.filter((repost) => repost.id !== existing.id),
          }))
          return false
        }
        setState((current) => ({
          ...current,
          reposts: [
            { id: createId('rp'), postId, by: author, createdAt: new Date().toISOString() },
            ...current.reposts,
          ],
        }))
        return true
      },
      quoteRepost: (postId, quote) => {
        const author = state.profile?.username
        if (!author) return
        setState((current) => ({
          ...current,
          reposts: [
            {
              id: createId('rp'),
              postId,
              by: author,
              quote: quote.trim() || undefined,
              createdAt: new Date().toISOString(),
            },
            ...current.reposts,
          ],
        }))
      },
      blockUser: (username) =>
        setState((current) =>
          current.blocked.includes(username)
            ? current
            : { ...current, blocked: [...current.blocked, username] }
        ),
      unblockUser: (username) =>
        setState((current) => ({
          ...current,
          blocked: current.blocked.filter((name) => name !== username),
        })),
      reportContent: (report) =>
        setState((current) => ({
          ...current,
          reports: [
            { ...report, id: createId('report'), createdAt: new Date().toISOString() },
            ...current.reports,
          ],
        })),
      updateSettings: (patch) =>
        setState((current) => ({
          ...current,
          settings: { ...current.settings, ...patch },
        })),
      resetDemo: () =>
        setState((current) => {
          const seed = createSeedState()
          return {
            ...seed,
            profile: current.profile,
            settings: current.settings,
          }
        }),
      signOut: () => setState((current) => ({ ...current, profile: null })),
    }
  }, [state, hydrated, composerOpen, composerSeed])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = React.useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside <AppProvider>')
  }
  return context
}
