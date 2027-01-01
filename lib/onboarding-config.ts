import type { CareerLevel, MentorshipPreference } from '@/lib/types'

export const AGE_RANGES = ['18–24', '25–34', '35–44', '45–54', '55–64', '65+'] as const

export const SECTORS = [
  'Technology',
  'Engineering',
  'Finance',
  'Healthcare',
  'Education',
  'Construction',
  'Business & Entrepreneurship',
  'Media & Entertainment',
  'Government & Public Service',
  'Creative Industry',
  'Legal',
  'Manufacturing',
  'Other',
] as const

export const CAREER_LEVELS: { value: CareerLevel; label: string }[] = [
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'mid', label: 'Mid-level' },
  { value: 'senior', label: 'Senior' },
]

export const EXPERIENCE_OPTIONS = [
  'Less than 1 year',
  '1–3 years',
  '4–7 years',
  '8–12 years',
  '13–20 years',
  '20+ years',
] as const

export const MENTORSHIP_OPTIONS: { value: MentorshipPreference; label: string }[] = [
  { value: 'peer', label: 'Peer mentorship' },
  { value: 'strategic', label: 'Strategic mentorship' },
  { value: 'both', label: 'Both' },
  { value: 'none', label: 'Not right now' },
]

export const MENTORSHIP_LABELS: Record<MentorshipPreference, string> = {
  peer: 'Peer mentorship',
  strategic: 'Strategic mentorship',
  both: 'Both',
  none: 'Not right now',
}

export const CAREER_LEVEL_LABELS: Record<CareerLevel, string> = {
  intermediate: 'Intermediate',
  mid: 'Mid-level',
  senior: 'Senior',
}
