import type { CareerLevel, MentorshipPreference } from '@/lib/types'

/**
 * Eligibility policy has not been finalised. Age is collected as a band, never
 * a date of birth, and stays private. Update this list when the policy is set.
 */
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

export const CAREER_LEVELS: {
  value: CareerLevel
  label: string
  description: string
}[] = [
  {
    value: 'intermediate',
    label: 'Intermediate',
    description: 'Building a foundation and still finding a footing.',
  },
  {
    value: 'mid',
    label: 'Mid-level',
    description: 'Experienced, trusted with real responsibility.',
  },
  {
    value: 'senior',
    label: 'Senior',
    description: 'Leading people, projects or both.',
  },
]

export const EXPERIENCE_OPTIONS = [
  'Less than 1 year',
  '1–3 years',
  '4–7 years',
  '8–12 years',
  '13–20 years',
  '20+ years',
] as const

export const MENTORSHIP_OPTIONS: {
  value: MentorshipPreference
  label: string
  description?: string
}[] = [
  {
    value: 'peer',
    label: 'Peer Mentorship',
    description: 'For sharing experiences, learning from others and growing together.',
  },
  {
    value: 'strategic',
    label: 'Strategic Mentorship',
    description:
      'For gaining direction, professional insight and guidance from experienced individuals.',
  },
  {
    value: 'both',
    label: 'Both',
    description: 'Open to peer conversations and strategic guidance.',
  },
  {
    value: 'none',
    label: 'Not right now',
    description: 'Just here to read and take part in the community.',
  },
]

export const MENTORSHIP_LABELS: Record<MentorshipPreference, string> = {
  peer: 'Peer Mentorship',
  strategic: 'Strategic Mentorship',
  both: 'Both',
  none: 'Not right now',
}

export const CAREER_LEVEL_LABELS: Record<CareerLevel, string> = {
  intermediate: 'Intermediate',
  mid: 'Mid-level',
  senior: 'Senior',
}
