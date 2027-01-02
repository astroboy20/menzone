'use client'

import * as React from 'react'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { makeStore, type AppDispatch, type RootState } from '@/lib/store'
import {
  closeComposer as closeComposerAction,
  openComposer as openComposerAction,
  setProfile,
  setSession,
  setSettings,
} from '@/lib/store/app-slice'
import type { ComposerSeed } from '@/lib/store/types'
import {
  buildCommentTree,
  supabaseApi,
  useGetCommentsQuery,
  useGetMyBlocksQuery,
  useGetMyReportsQuery,
  useGetPostsQuery,
  useGetProfileByAuthIdQuery,
  useGetRepostsQuery,
} from '@/lib/supabase/api'
import { normalizeAccessCode, usernameToEmail } from '@/lib/access-code'
import { requireSupabase, supabase } from '@/lib/supabase/client'
import type {
  AnonymousProfile,
  AppState,
  NewPostInput,
  Report,
} from '@/lib/types'

export type { ComposerSeed }

interface AppContextValue {
  state: AppState
  hydrated: boolean
  /** True once a Supabase session exists, before/after the profile loads. */
  hasSession: boolean
  /** True while a registration or sign-in is finishing its data setup. */
  authPending: boolean
  profile: AnonymousProfile | null
  settings: AppState['settings']
  composerOpen: boolean
  composerSeed: ComposerSeed | null
  openComposer: (seed?: ComposerSeed) => void
  closeComposer: () => void
  retryProfile: () => void
  registerAccount: (profile: AnonymousProfile, accessCode: string) => Promise<void>
  signIn: (username: string, accessCode: string) => Promise<void>
  signOut: () => Promise<void>
  publishPost: (input: NewPostInput) => Promise<{ postId: string; threadId?: string }>
  toggleLike: (postId: string) => void
  toggleCommentLike: (postId: string, commentId: string) => void
  addComment: (postId: string, body: string, parentCommentId?: string) => void
  toggleBookmark: (postId: string) => void
  hidePost: (postId: string) => void
  toggleRepost: (postId: string) => Promise<boolean>
  quoteRepost: (postId: string, quote: string) => void
  blockUser: (username: string) => void
  unblockUser: (username: string) => void
  reportContent: (report: Omit<Report, 'id' | 'createdAt'>) => void
  updateSettings: (patch: Partial<AppState['settings']>) => void
}

const AppContext = React.createContext<AppContextValue | null>(null)

function fail(message: string) {
  toast.error(message)
}

function AppProviderInner({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>()
  const userId = useSelector((state: RootState) => state.app.userId)
  const authReady = useSelector((state: RootState) => state.app.authReady)
  const profile = useSelector((state: RootState) => state.app.profile)
  const settings = useSelector((state: RootState) => state.app.settings)
  const composerOpen = useSelector((state: RootState) => state.app.composerOpen)
  const composerSeed = useSelector((state: RootState) => state.app.composerSeed)

  const [createPost] = supabaseApi.useCreatePostMutation()
  const [togglePostLike] = supabaseApi.useTogglePostLikeMutation()
  const [toggleCommentLike] = supabaseApi.useToggleCommentLikeMutation()
  const [addCommentMutation] = supabaseApi.useAddCommentMutation()
  const [toggleSaved] = supabaseApi.useToggleSavedMutation()
  const [hidePostMutation] = supabaseApi.useHidePostMutation()
  const [toggleRepostMutation] = supabaseApi.useToggleRepostMutation()
  const [quoteRepostMutation] = supabaseApi.useQuoteRepostMutation()
  const [blockUserMutation] = supabaseApi.useBlockUserMutation()
  const [unblockUserMutation] = supabaseApi.useUnblockUserMutation()
  const [reportContentMutation] = supabaseApi.useReportContentMutation()

  const [authPending, setAuthPending] = React.useState(false)

  React.useEffect(() => {
    if (!supabase) {
      dispatch(setSession(null))
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      dispatch(setSession(data.session?.user.id ?? null))
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      dispatch(setSession(session?.user.id ?? null))
    })
    return () => listener.subscription.unsubscribe()
  }, [dispatch])

  const profileQuery = useGetProfileByAuthIdQuery(userId ?? '', { skip: !userId })
  const profileRecord = profileQuery.data ?? null
  const profileId = profileRecord?.id ?? null

  React.useEffect(() => {
    if (!profileRecord) return
    const { id: _id, ...rest } = profileRecord
    dispatch(setProfile(rest))
  }, [profileRecord, dispatch])

  const postsQuery = useGetPostsQuery(profileId ?? '', { skip: !profileId })
  const commentsQuery = useGetCommentsQuery(profileId ?? '', { skip: !profileId })
  const repostsQuery = useGetRepostsQuery(undefined, { skip: !profileId })
  const blocksQuery = useGetMyBlocksQuery(profileId ?? '', { skip: !profileId })
  const reportsQuery = useGetMyReportsQuery(profileId ?? '', { skip: !profileId })

  const posts = React.useMemo(() => {
    const records = postsQuery.data ?? []
    const comments = commentsQuery.data ?? []
    const reposts = repostsQuery.data ?? []
    return records.map(({ authorId: _authorId, ...post }) => ({
      ...post,
      reposts: post.reposts + reposts.filter((repost) => repost.postId === post.id).length,
      comments: buildCommentTree(comments, post.id),
    }))
  }, [postsQuery.data, commentsQuery.data, repostsQuery.data])

  const state: AppState = React.useMemo(
    () => ({
      profile,
      posts,
      reposts: repostsQuery.data ?? [],
      reports: reportsQuery.data ?? [],
      blocked: blocksQuery.data ?? [],
      settings,
    }),
    [profile, posts, repostsQuery.data, reportsQuery.data, blocksQuery.data, settings]
  )

  const hydrated = authReady && (!userId || profileQuery.isSuccess || profileQuery.isError)

  // A session whose profile row fails to load once gets a single retry:
  // transient errors must never bounce the user to the sign-in page.
  const profileRetryRef = React.useRef(false)
  React.useEffect(() => {
    if (!userId || !profileRetryRef.current) return
    if (profileQuery.isError || (profileQuery.isSuccess && !profileQuery.data)) {
      profileRetryRef.current = false
      void profileQuery.refetch()
    }
  }, [userId, profileQuery])

  const retryProfile = React.useCallback(() => {
    profileRetryRef.current = true
    void profileQuery.refetch()
  }, [profileQuery])

  const registerAccountInner = async (nextProfile: AnonymousProfile, accessCode: string) => {
    // Register through the server route, which uses the Auth admin API:
    // the user is created fully confirmed, so no confirmation email is
    // ever sent and the hosted signup rate limit cannot be hit.
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: usernameToEmail(nextProfile.username),
        password: accessCode,
      }),
    })
    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null
      throw new Error(payload?.error ?? 'Could not create your account. Try again.')
    }
    const { id: authId } = (await response.json()) as { id: string | null }
    if (!authId) throw new Error('Could not create your account. Try again.')

    const client = requireSupabase()
    const { error: signInError } = await client.auth.signInWithPassword({
      email: usernameToEmail(nextProfile.username),
      password: accessCode,
    })
    if (signInError) throw new Error('Could not create your account. Try again.')

    const { data: inserted, error: profileError } = await client
      .from('profiles')
      .insert({ username: nextProfile.username, auth_id: authId })
      .select('id,created_at')
      .single()
    if (profileError) {
      // Leave no half-registered session behind: sign the abandoned auth
      // user out so in-app guards cannot ping-pong between routes.
      await client.auth.signOut()
      throw new Error(profileError.message)
    }

    const { error: detailsError } = await client.from('profile_details').insert({
      profile_id: inserted.id,
      age_range: nextProfile.ageRange,
      sector: nextProfile.sector,
      career_level: nextProfile.careerLevel,
      experience: nextProfile.experience,
      mentorship: nextProfile.mentorship,
    })
    if (detailsError) {
      await client.from('profiles').delete().eq('id', inserted.id)
      // Leave no half-registered session behind: an auth user with no
      // profile row would make the route guards fight each other.
      await client.auth.signOut()
      throw new Error(detailsError.message)
    }
    dispatch(setSession(authId))
    dispatch(setProfile({ ...nextProfile, joinedAt: inserted.created_at }))
  }

  const signInInner = async (username: string, accessCode: string) => {
    const client = requireSupabase()
    const { error } = await client.auth.signInWithPassword({
      email: usernameToEmail(username),
      password: normalizeAccessCode(accessCode),
    })
    if (error) throw new Error('Incorrect username or access code.')
  }

  const value: AppContextValue = React.useMemo(
    () => ({
      state,
      hydrated,
      hasSession: Boolean(userId),
      authPending,
      profile,
      settings,
      composerOpen,
      composerSeed,
      openComposer: (seed) => dispatch(openComposerAction(seed ?? null)),
      closeComposer: () => dispatch(closeComposerAction()),
      retryProfile,

      registerAccount: async (nextProfile, accessCode) => {
        setAuthPending(true)
        try {
          await registerAccountInner(nextProfile, accessCode)
        } finally {
          setAuthPending(false)
        }
      },

      signIn: async (username, accessCode) => {
        setAuthPending(true)
        try {
          await signInInner(username, accessCode)
        } finally {
          setAuthPending(false)
        }
      },

      signOut: async () => {
        await supabase?.auth.signOut()
        dispatch(supabaseApi.util.resetApiState())
        dispatch(setSession(null))
        dispatch(setProfile(null))
      },

      publishPost: async (input) => {
        if (!profileId || !profile) throw new Error('You are signed out.')
        return createPost({ profileId, input }).unwrap()
      },

      toggleLike: (postId) => {
        if (!profileId) return
        const post = postsQuery.data?.find((item) => item.id === postId)
        if (!post) return
        togglePostLike({ profileId, postId, liked: post.likedByMe })
          .unwrap()
          .catch(() => fail('Could not update your like.'))
      },

      toggleCommentLike: (_postId, commentId) => {
        if (!profileId) return
        const comment = commentsQuery.data?.find((item) => item.id === commentId)
        if (!comment) return
        toggleCommentLike({ profileId, commentId, liked: comment.likedByMe })
          .unwrap()
          .catch(() => fail('Could not update your like.'))
      },

      addComment: (postId, body, parentCommentId) => {
        if (!profileId || !profile) return
        addCommentMutation({
          id: crypto.randomUUID(),
          profileId,
          username: profile.username,
          postId,
          body: body.trim(),
          parentId: parentCommentId,
        })
          .unwrap()
          .catch(() => fail('Could not post your comment.'))
      },

      toggleBookmark: (postId) => {
        if (!profileId) return
        const post = postsQuery.data?.find((item) => item.id === postId)
        if (!post) return
        toggleSaved({ profileId, postId, saved: post.savedByMe })
          .unwrap()
          .catch(() => fail('Could not update saved posts.'))
      },

      hidePost: (postId) => {
        if (!profileId) return
        hidePostMutation({ profileId, postId })
          .unwrap()
          .catch(() => fail('Could not hide this post.'))
      },

      toggleRepost: async (postId) => {
        if (!profileId || !profile) return false
        const reposted = (repostsQuery.data ?? []).some(
          (item) => item.postId === postId && item.by === profile.username && !item.quote
        )
        try {
          return await toggleRepostMutation({
            profileId,
            username: profile.username,
            postId,
            reposted,
          }).unwrap()
        } catch (error) {
          fail('Could not update your repost.')
          throw error
        }
      },

      quoteRepost: (postId, quote) => {
        if (!profileId || !profile) return
        quoteRepostMutation({
          id: crypto.randomUUID(),
          profileId,
          username: profile.username,
          postId,
          quote,
        })
          .unwrap()
          .catch(() => fail('Could not share your quote repost.'))
      },

      blockUser: (username) => {
        if (!profileId) return
        blockUserMutation({ blockerId: profileId, blockedUsername: username })
          .unwrap()
          .then(() => toast.success(`${username} blocked`))
          .catch(() => fail('Could not block this member.'))
      },

      unblockUser: (username) => {
        if (!profileId) return
        unblockUserMutation({ blockerId: profileId, blockedUsername: username })
          .unwrap()
          .then(() => toast.success(`${username} unblocked`))
          .catch(() => fail('Could not unblock this member.'))
      },

      reportContent: (report) => {
        if (!profileId) return
        reportContentMutation({
          reporterId: profileId,
          targetType: report.targetType,
          targetId: report.targetId,
          targetAuthor: report.targetAuthor,
          reason: report.reason,
          note: report.note,
        })
          .unwrap()
          .then(() => toast.success('Report saved'))
          .catch(() => fail('Could not save your report.'))
      },

      updateSettings: (patch) => dispatch(setSettings(patch)),
    }),
    [
      state,
      hydrated,
      authPending,
      profile,
      settings,
      composerOpen,
      composerSeed,
      dispatch,
      retryProfile,
      postsQuery.data,
      commentsQuery.data,
      repostsQuery.data,
      profileId,
      createPost,
      togglePostLike,
      toggleCommentLike,
      addCommentMutation,
      toggleSaved,
      hidePostMutation,
      toggleRepostMutation,
      quoteRepostMutation,
      blockUserMutation,
      unblockUserMutation,
      reportContentMutation,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [store] = React.useState(makeStore)
  return (
    <Provider store={store}>
      <AppProviderInner>{children}</AppProviderInner>
    </Provider>
  )
}

export function useApp() {
  const context = React.useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside <AppProvider>')
  }
  return context
}
