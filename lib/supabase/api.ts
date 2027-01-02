import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { requireSupabase, supabase } from '@/lib/supabase/client'
import type {
  AnonymousProfile,
  Comment,
  NewPostInput,
  Post,
  Repost,
  Report,
  ReportReason,
} from '@/lib/types'

/**
 * All server data goes through this API. Each query runs its PostgREST calls
 * in parallel and selects only the columns the UI renders; mutations patch
 * the cache optimistically and roll back on error instead of refetching.
 */

export type PostRecord = Post & { authorId: string }

export interface CommentRecord {
  id: string
  postId: string
  author: string
  authorId: string
  parentId: string | null
  body: string
  createdAt: string
  likes: number
  likedByMe: boolean
}

export interface ProfileRecord extends AnonymousProfile {
  id: string
}

interface PostRow {
  id: string
  author_id: string
  body: string
  topic: Post['topic']
  thread_id: string | null
  thread_index: number | null
  thread_total: number | null
  created_at: string
  author: { username: string } | null
}

interface CommentRow {
  id: string
  post_id: string
  author_id: string
  parent_id: string | null
  body: string
  created_at: string
  author: { username: string } | null
}

/** PostgREST embeds come back as an object or a one-item array; normalize. */
function embedUsername(value: unknown): string | undefined {
  const item = Array.isArray(value) ? value[0] : value
  const username = (item as { username?: unknown } | null)?.username
  return typeof username === 'string' ? username : undefined
}

function fail(error: { message: string; code?: string }) {
  return { error: { status: error.code ?? 400, data: error.message } as const }
}

const PROFILE_POSTS_LIMIT = 100

export const supabaseApi = createApi({
  reducerPath: 'supabaseApi',
  baseQuery: fakeBaseQuery(),
  keepUnusedDataFor: 60,
  tagTypes: ['Post', 'Comment', 'Repost', 'MyBlocks', 'MyReports'],
  endpoints: (build) => ({
    getProfileByAuthId: build.query<ProfileRecord | null, string>({
      async queryFn(authId) {
        if (!supabase) return { data: null }
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('id,username,created_at')
          .eq('auth_id', authId)
          .maybeSingle()
        if (error) return fail(error)
        if (!profile) return { data: null }

        const { data: details, error: detailsError } = await supabase
          .from('profile_details')
          .select('age_range,sector,career_level,experience,mentorship')
          .eq('profile_id', profile.id)
          .maybeSingle()
        if (detailsError) return fail(detailsError)

        return {
          data: {
            id: profile.id,
            username: profile.username,
            joinedAt: profile.created_at,
            ageRange: details?.age_range ?? '',
            sector: details?.sector ?? '',
            careerLevel: details?.career_level ?? 'intermediate',
            experience: details?.experience ?? '',
            mentorship: details?.mentorship ?? 'none',
          },
        }
      },
    }),

    checkUsername: build.query<boolean, string>({
      async queryFn(username) {
        const { data, error } = await requireSupabase()
          .from('profiles')
          .select('id')
          .eq('username', username)
          .maybeSingle()
        if (error) return fail(error)
        return { data: Boolean(data) }
      },
    }),

    getPosts: build.query<PostRecord[], string>({
      async queryFn(profileId) {
        const client = requireSupabase()
        const [postsRes, likesRes, savedRes, hiddenRes] = await Promise.all([
          client
            .from('posts')
            .select(
              'id,author_id,body,topic,thread_id,thread_index,thread_total,created_at,author:profiles!author_id(username)'
            )
            .order('created_at', { ascending: false })
            .limit(PROFILE_POSTS_LIMIT),
          client.from('post_likes').select('post_id,user_id'),
          client.from('saved_posts').select('post_id').eq('user_id', profileId),
          client.from('hidden_posts').select('post_id').eq('user_id', profileId),
        ])
        if (postsRes.error) return fail(postsRes.error)
        if (likesRes.error) return fail(likesRes.error)
        if (savedRes.error) return fail(savedRes.error)
        if (hiddenRes.error) return fail(hiddenRes.error)

        const likeCounts = new Map<string, number>()
        const likedByMe = new Set<string>()
        for (const like of likesRes.data) {
          likeCounts.set(like.post_id, (likeCounts.get(like.post_id) ?? 0) + 1)
          if (like.user_id === profileId) likedByMe.add(like.post_id)
        }
        const saved = new Set(savedRes.data.map((row) => row.post_id))
        const hidden = new Set(hiddenRes.data.map((row) => row.post_id))

        const rows = postsRes.data as unknown as PostRow[]
        return {
          data: rows.map((row) => ({
            id: row.id,
            author: embedUsername(row.author) ?? 'Unknown',
            authorId: row.author_id,
            body: row.body,
            topic: row.topic,
            createdAt: row.created_at,
            likes: likeCounts.get(row.id) ?? 0,
            likedByMe: likedByMe.has(row.id),
            reposts: 0,
            savedByMe: saved.has(row.id),
            hiddenByMe: hidden.has(row.id),
            comments: [],
            thread: row.thread_id
              ? {
                  id: row.thread_id,
                  index: row.thread_index ?? 0,
                  total: row.thread_total ?? 1,
                }
              : undefined,
          })),
        }
      },
      providesTags: [{ type: 'Post', id: 'LIST' }],
    }),

    getComments: build.query<CommentRecord[], string>({
      async queryFn(profileId) {
        const client = requireSupabase()
        const [commentsRes, likesRes] = await Promise.all([
          client
            .from('comments')
            .select(
              'id,post_id,author_id,parent_id,body,created_at,author:profiles!author_id(username)'
            )
            .order('created_at', { ascending: true })
            .limit(500),
          client.from('comment_likes').select('comment_id,user_id'),
        ])
        if (commentsRes.error) return fail(commentsRes.error)
        if (likesRes.error) return fail(likesRes.error)

        const likeCounts = new Map<string, number>()
        const likedByMe = new Set<string>()
        for (const like of likesRes.data) {
          likeCounts.set(like.comment_id, (likeCounts.get(like.comment_id) ?? 0) + 1)
          if (like.user_id === profileId) likedByMe.add(like.comment_id)
        }

        const rows = commentsRes.data as unknown as CommentRow[]
        return {
          data: rows.map((row) => ({
            id: row.id,
            postId: row.post_id,
            author: embedUsername(row.author) ?? 'Unknown',
            authorId: row.author_id,
            parentId: row.parent_id,
            body: row.body,
            createdAt: row.created_at,
            likes: likeCounts.get(row.id) ?? 0,
            likedByMe: likedByMe.has(row.id),
          })),
        }
      },
      providesTags: [{ type: 'Comment', id: 'LIST' }],
    }),

    getReposts: build.query<Repost[], void>({
      async queryFn() {
        const { data, error } = await requireSupabase()
          .from('reposts')
          .select('id,post_id,quote,created_at,author:profiles!user_id(username)')
          .order('created_at', { ascending: false })
          .limit(100)
        if (error) return fail(error)
        return {
          data: (data ?? []).map((row) => ({
            id: row.id as string,
            postId: row.post_id as string,
            by: embedUsername(row.author) ?? 'Unknown',
            quote: (row.quote as string | null) ?? undefined,
            createdAt: row.created_at as string,
          })),
        }
      },
      providesTags: [{ type: 'Repost', id: 'LIST' }],
    }),

    getMyBlocks: build.query<string[], string>({
      async queryFn(profileId) {
        const { data, error } = await requireSupabase()
          .from('blocks')
          .select('blocked:profiles!blocked_id(username)')
          .eq('blocker_id', profileId)
        if (error) return fail(error)
        return {
          data: (data ?? [])
            .map((row) => embedUsername(row.blocked))
            .filter((name): name is string => Boolean(name)),
        }
      },
      providesTags: [{ type: 'MyBlocks', id: 'LIST' }],
    }),

    getMyReports: build.query<Report[], string>({
      async queryFn(profileId) {
        const { data, error } = await requireSupabase()
          .from('reports')
          .select(
            'id,target_type,target_id,reason,note,created_at,target_author:profiles!target_author_id(username)'
          )
          .eq('reporter_id', profileId)
          .order('created_at', { ascending: false })
        if (error) return fail(error)
        return {
          data: (data ?? []).map((row) => ({
            id: row.id as string,
            targetType: row.target_type as Report['targetType'],
            targetId: row.target_id as string,
            targetAuthor: embedUsername(row.target_author) ?? 'Unknown',
            reason: row.reason as ReportReason,
            note: (row.note as string | null) ?? undefined,
            createdAt: row.created_at as string,
          })),
        }
      },
      providesTags: [{ type: 'MyReports', id: 'LIST' }],
    }),

    createPost: build.mutation<
      { postId: string; threadId?: string },
      { profileId: string; input: NewPostInput }
    >({
      invalidatesTags: [{ type: 'Post', id: 'LIST' }],
      async queryFn({ profileId, input }) {
        const parts = [input.body.trim(), ...(input.threadParts ?? []).map((p) => p.trim())].filter(
          Boolean
        )
        const threadId = parts.length > 1 ? crypto.randomUUID() : null
        const now = Date.now()
        const rows = parts.map((body, index) => ({
          id: crypto.randomUUID(),
          author_id: profileId,
          body,
          topic: input.topic,
          thread_id: threadId,
          thread_index: threadId ? index : null,
          thread_total: threadId ? parts.length : null,
          created_at: new Date(now - index * 1000).toISOString(),
        }))
        const { error } = await requireSupabase().from('posts').insert(rows)
        if (error) return fail(error)
        return { data: { postId: rows[0].id, threadId: threadId ?? undefined } }
      },
    }),

    togglePostLike: build.mutation<
      void,
      { profileId: string; postId: string; liked: boolean }
    >({
      async queryFn({ profileId, postId, liked }) {
        const client = requireSupabase()
        const { error } = liked
          ? await client
              .from('post_likes')
              .delete()
              .eq('post_id', postId)
              .eq('user_id', profileId)
          : await client.from('post_likes').insert({ post_id: postId, user_id: profileId })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted({ profileId, postId, liked }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getPosts', profileId, (draft) => {
            const post = draft.find((item) => item.id === postId)
            if (!post) return
            post.likedByMe = !liked
            post.likes = Math.max(0, post.likes + (liked ? -1 : 1))
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    toggleCommentLike: build.mutation<
      void,
      { profileId: string; commentId: string; liked: boolean }
    >({
      async queryFn({ profileId, commentId, liked }) {
        const client = requireSupabase()
        const { error } = liked
          ? await client
              .from('comment_likes')
              .delete()
              .eq('comment_id', commentId)
              .eq('user_id', profileId)
          : await client.from('comment_likes').insert({ comment_id: commentId, user_id: profileId })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted({ profileId, commentId, liked }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getComments', profileId, (draft) => {
            const comment = draft.find((item) => item.id === commentId)
            if (!comment) return
            comment.likedByMe = !liked
            comment.likes = Math.max(0, comment.likes + (liked ? -1 : 1))
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    addComment: build.mutation<
      void,
      { id: string; profileId: string; username: string; postId: string; body: string; parentId?: string }
    >({
      async queryFn({ id, profileId, postId, body, parentId }) {
        const { error } = await requireSupabase()
          .from('comments')
          .insert({
            id,
            post_id: postId,
            author_id: profileId,
            parent_id: parentId ?? null,
            body,
          })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted(
        { id, profileId, username, postId, body, parentId },
        { dispatch, queryFulfilled }
      ) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getComments', profileId, (draft) => {
            draft.push({
              id,
              postId,
              author: username,
              authorId: profileId,
              parentId: parentId ?? null,
              body,
              createdAt: new Date().toISOString(),
              likes: 0,
              likedByMe: false,
            })
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    toggleSaved: build.mutation<void, { profileId: string; postId: string; saved: boolean }>({
      async queryFn({ profileId, postId, saved }) {
        const client = requireSupabase()
        const { error } = saved
          ? await client
              .from('saved_posts')
              .delete()
              .eq('post_id', postId)
              .eq('user_id', profileId)
          : await client
              .from('saved_posts')
              .upsert({ post_id: postId, user_id: profileId }, { ignoreDuplicates: true })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted({ profileId, postId, saved }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getPosts', profileId, (draft) => {
            const post = draft.find((item) => item.id === postId)
            if (post) post.savedByMe = !saved
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    hidePost: build.mutation<void, { profileId: string; postId: string }>({
      async queryFn({ profileId, postId }) {
        const { error } = await requireSupabase()
          .from('hidden_posts')
          .upsert({ post_id: postId, user_id: profileId }, { ignoreDuplicates: true })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted({ profileId, postId }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getPosts', profileId, (draft) => {
            const post = draft.find((item) => item.id === postId)
            if (post) post.hiddenByMe = true
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    toggleRepost: build.mutation<
      boolean,
      { profileId: string; username: string; postId: string; reposted: boolean }
    >({
      async queryFn({ profileId, postId, reposted }) {
        const client = requireSupabase()
        const { error } = reposted
          ? await client
              .from('reposts')
              .delete()
              .eq('post_id', postId)
              .eq('user_id', profileId)
              .is('quote', null)
          : await client.from('reposts').insert({ post_id: postId, user_id: profileId })
        if (error) return fail(error)
        return { data: !reposted }
      },
      async onQueryStarted({ username, postId, reposted }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getReposts', undefined, (draft) => {
            if (reposted) {
              const index = draft.findIndex(
                (item) => item.postId === postId && item.by === username && !item.quote
              )
              if (index >= 0) draft.splice(index, 1)
            } else {
              draft.unshift({
                id: crypto.randomUUID(),
                postId,
                by: username,
                createdAt: new Date().toISOString(),
              })
            }
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    quoteRepost: build.mutation<
      void,
      { id: string; profileId: string; username: string; postId: string; quote: string }
    >({
      async queryFn({ id, profileId, postId, quote }) {
        const { error } = await requireSupabase()
          .from('reposts')
          .insert({ id, post_id: postId, user_id: profileId, quote: quote.trim() })
        if (error) return fail(error)
        return { data: undefined }
      },
      async onQueryStarted(
        { id, username, postId, quote },
        { dispatch, queryFulfilled }
      ) {
        const patch = dispatch(
          supabaseApi.util.updateQueryData('getReposts', undefined, (draft) => {
            draft.unshift({
              id,
              postId,
              by: username,
              quote: quote.trim(),
              createdAt: new Date().toISOString(),
            })
          })
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),

    blockUser: build.mutation<void, { blockerId: string; blockedUsername: string }>({
      invalidatesTags: [{ type: 'MyBlocks', id: 'LIST' }],
      async queryFn({ blockerId, blockedUsername }) {
        const client = requireSupabase()
        const { data: target, error: findError } = await client
          .from('profiles')
          .select('id')
          .eq('username', blockedUsername)
          .maybeSingle()
        if (findError) return fail(findError)
        if (!target) return fail({ message: 'User not found' })
        const { error } = await client
          .from('blocks')
          .upsert(
            { blocker_id: blockerId, blocked_id: target.id },
            { onConflict: 'blocker_id,blocked_id', ignoreDuplicates: true }
          )
        if (error) return fail(error)
        return { data: undefined }
      },
    }),

    unblockUser: build.mutation<void, { blockerId: string; blockedUsername: string }>({
      invalidatesTags: [{ type: 'MyBlocks', id: 'LIST' }],
      async queryFn({ blockerId, blockedUsername }) {
        const client = requireSupabase()
        const { data: target, error: findError } = await client
          .from('profiles')
          .select('id')
          .eq('username', blockedUsername)
          .maybeSingle()
        if (findError) return fail(findError)
        if (!target) return fail({ message: 'User not found' })
        const { error } = await client
          .from('blocks')
          .delete()
          .eq('blocker_id', blockerId)
          .eq('blocked_id', target.id)
        if (error) return fail(error)
        return { data: undefined }
      },
    }),

    reportContent: build.mutation<
      void,
      {
        reporterId: string
        targetType: 'post' | 'comment'
        targetId: string
        targetAuthor: string
        reason: ReportReason
        note?: string
      }
    >({
      invalidatesTags: [{ type: 'MyReports', id: 'LIST' }],
      async queryFn({ reporterId, targetType, targetId, targetAuthor, reason, note }) {
        const client = requireSupabase()
        const { data: author, error: findError } = await client
          .from('profiles')
          .select('id')
          .eq('username', targetAuthor)
          .maybeSingle()
        if (findError) return fail(findError)
        const { error } = await client.from('reports').insert({
          reporter_id: reporterId,
          target_type: targetType,
          target_id: targetId,
          target_author_id: author?.id ?? null,
          reason,
          note: note ?? null,
        })
        if (error) return fail(error)
        return { data: undefined }
      },
    }),
  }),
})

export const {
  useGetProfileByAuthIdQuery,
  useCheckUsernameQuery,
  useGetPostsQuery,
  useGetCommentsQuery,
  useGetRepostsQuery,
  useGetMyBlocksQuery,
  useGetMyReportsQuery,
} = supabaseApi

/** Build the nested comment tree the UI expects from flat comment rows. */
export function buildCommentTree(records: CommentRecord[], postId: string): Comment[] {
  const byId = new Map<string, Comment>()
  const roots: Comment[] = []

  for (const record of records.filter((item) => item.postId === postId)) {
    byId.set(record.id, {
      id: record.id,
      author: record.author,
      body: record.body,
      createdAt: record.createdAt,
      likes: record.likes,
      likedByMe: record.likedByMe,
      replies: [],
    })
  }
  for (const record of records.filter((item) => item.postId === postId)) {
    const node = byId.get(record.id)!
    const parent = record.parentId ? byId.get(record.parentId) : undefined
    if (parent) parent.replies.push(node)
    else roots.push(node)
  }
  const sort = (list: Comment[]) => {
    list.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    list.forEach((comment) => sort(comment.replies))
  }
  sort(roots)
  return roots
}
