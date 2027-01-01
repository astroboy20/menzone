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
  label: string
  short: string
  icon: LucideIcon
}

export const TOPICS: Topic[] = [
  { id: 'work', label: 'Work & Career', short: 'Work', icon: Briefcase },
  { id: 'money', label: 'Money & Finances', short: 'Money', icon: Wallet },
  { id: 'relationships', label: 'Relationships', short: 'Relationships', icon: Heart },
  { id: 'family', label: 'Family', short: 'Family', icon: Users },
  { id: 'fatherhood', label: 'Fatherhood', short: 'Fatherhood', icon: Baby },
  { id: 'growth', label: 'Personal Growth', short: 'Growth', icon: Sprout },
  { id: 'wellbeing', label: 'Mental Wellbeing', short: 'Wellbeing', icon: Brain },
  { id: 'purpose', label: 'Purpose & Direction', short: 'Purpose', icon: Compass },
  { id: 'experiences', label: 'Life Experiences', short: 'Life', icon: Milestone },
  { id: 'frustrations', label: 'Everyday Frustrations', short: 'Frustrations', icon: CloudRain },
  { id: 'other', label: 'Something Else', short: 'Other', icon: MessageCircle },
]

export function getTopic(id: TopicId): Topic {
  return TOPICS.find((topic) => topic.id === id) ?? TOPICS[TOPICS.length - 1]
}
