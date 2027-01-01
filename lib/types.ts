export type TopicId =
  | 'work'
  | 'money'
  | 'relationships'
  | 'family'
  | 'fatherhood'
  | 'growth'
  | 'wellbeing'
  | 'purpose'
  | 'experiences'
  | 'frustrations'
  | 'other'

export type CareerLevel = 'intermediate' | 'mid' | 'senior'
export type MentorshipPreference = 'peer' | 'strategic' | 'both' | 'none'

/**
 * What other members see. Personal onboarding details live on the same object
 * but are never rendered alongside posts or comments.
 */
export interface AnonymousProfile {
  username: string
  ageRange: string
  sector: string
  careerLevel: CareerLevel
  experience: string
  mentorship: MentorshipPreference
  joinedAt: string
}

export interface Comment {
  id: string
  author: string
  body: string
  createdAt: string
  likes: number
  likedByMe: boolean
  replies: Comment[]
}

export interface ThreadRef {
  id: string
  index: number
  total: number
}

export interface Post {
  id: string
  author: string
  body: string
  topic: TopicId
  createdAt: string
  likes: number
  likedByMe: boolean
  reposts: number
  savedByMe: boolean
  hiddenByMe?: boolean
  comments: Comment[]
  thread?: ThreadRef
}

export interface Repost {
  id: string
  postId: string
  by: string
  quote?: string
  createdAt: string
}

export type ReportReason = 'harassment' | 'hate' | 'privacy' | 'spam' | 'other'

export interface Report {
  id: string
  targetType: 'post' | 'comment'
  targetId: string
  targetAuthor: string
  reason: ReportReason
  note?: string
  createdAt: string
}

export interface AppSettings {
  showMemberSince: boolean
  reduceMotion: boolean
}

export interface AppState {
  profile: AnonymousProfile | null
  posts: Post[]
  reposts: Repost[]
  reports: Report[]
  blocked: string[]
  settings: AppSettings
}

export type FeedView = 'feed' | 'threads' | 'saved'
export type FeedTab = 'foryou' | 'latest' | 'discussed'

export interface NewPostInput {
  body: string
  topic: TopicId
  threadParts?: string[]
}
