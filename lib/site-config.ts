/**
 * Product copy that should be easy for a real launch team to review and change
 * before Menzone goes live.
 */
export const siteConfig = {
  name: 'Menzone',
  tagline: 'A space to say it.',
  supportNotice: {
    title: 'If you need urgent help',
    body: 'Menzone is a peer community, not a crisis service, and nobody is watching it around the clock. If you are in immediate danger or need urgent support, please contact your local emergency number or a crisis line in your country.',
    linkLabel: 'Find a crisis line near you',
    href: 'https://findahelpline.com',
  },
  guidelinesSummary: 'Speak honestly. Respect everyone. Protect each other\u2019s privacy.',
} as const

export const CONVERSATION_STARTERS = [
  'What is one thing you wish people understood about your life right now?',
  'What is something you have learned the hard way?',
  'What is one responsibility people underestimate?',
  'What advice would you give your younger self?',
] as const
