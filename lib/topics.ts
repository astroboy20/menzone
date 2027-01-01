import {
  Baby,
  Brain,
  Briefcase,
  CloudRain,
  Compass,
  Heart,
  MessageCircle,
  Milestone,
  Sprout,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { TopicId } from '@/lib/types'

export interface Topic {
  id: TopicId
  /** Full label used on the landing page and in the composer. */
  label: string
  /** Short label used on badges and filter chips. */
  short: string
  description: string
  icon: LucideIcon
}

export const TOPICS: Topic[] = [
  {
    id: 'work',
    label: 'Work & Career',
    short: 'Work',
    description: 'Pressure, ambition, managers and change.',
    icon: Briefcase,
  },
  {
    id: 'money',
    label: 'Money & Finances',
    short: 'Money',
    description: 'Earning, saving, debt and the pressure in between.',
    icon: Wallet,
  },
  {
    id: 'relationships',
    label: 'Relationships',
    short: 'Relationships',
    description: 'Partners, friendships and the people close to you.',
    icon: Heart,
  },
  {
    id: 'family',
    label: 'Family',
    short: 'Family',
    description: 'Parents, siblings, in-laws and the things left unsaid.',
    icon: Users,
  },
  {
    id: 'fatherhood',
    label: 'Fatherhood',
    short: 'Fatherhood',
    description: 'Showing up for your kids and figuring it out as you go.',
    icon: Baby,
  },
  {
    id: 'growth',
    label: 'Personal Growth',
    short: 'Growth',
    description: 'Habits, self-awareness and small changes that stick.',
    icon: Sprout,
  },
  {
    id: 'wellbeing',
    label: 'Mental Wellbeing',
    short: 'Wellbeing',
    description: 'Stress, burnout, heaviness and looking after your head.',
    icon: Brain,
  },
  {
    id: 'purpose',
    label: 'Purpose & Direction',
    short: 'Purpose',
    description: 'Meaning, identity and what comes next.',
    icon: Compass,
  },
  {
    id: 'experiences',
    label: 'Life Experiences',
    short: 'Life',
    description: 'Stories, turning points and what you learned along the way.',
    icon: Milestone,
  },
  {
    id: 'frustrations',
    label: 'Everyday Frustrations',
    short: 'Frustrations',
    description: 'The small stuff that builds up over a week.',
    icon: CloudRain,
  },
  {
    id: 'other',
    label: 'Something Else',
    short: 'Other',
    description: 'Anything that does not fit a neat label.',
    icon: MessageCircle,
  },
]

export function getTopic(id: TopicId): Topic {
  return TOPICS.find((topic) => topic.id === id) ?? TOPICS[TOPICS.length - 1]
}
