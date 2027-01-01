import type { AppState, Comment, Post, Repost } from '@/lib/types'
import { minutesAgo } from '@/lib/utils'

function reply(
  id: string,
  author: string,
  body: string,
  minutes: number,
  likes: number,
  replies: Comment[] = []
): Comment {
  return { id, author, body, createdAt: minutesAgo(minutes), likes, likedByMe: false, replies }
}

/**
 * Seeded demo content. Everything here stands in for a future API response —
 * the UI never presents it as live platform data.
 */
export const SEED_POSTS: Post[] = [
  {
    id: 'p1',
    author: 'SteadyNorth_410',
    topic: 'frustrations',
    body: "I'm honestly getting tired of being the person everyone expects to have everything figured out. Sometimes I just want to say I don't know what I'm doing either.",
    createdAt: minutesAgo(42),
    likes: 128,
    likedByMe: false,
    reposts: 14,
    savedByMe: false,
    comments: [
      reply(
        'c1',
        'CalmHarbor_163',
        "This hit me harder than I expected. I've been the steady one in my family for years and nobody ever asks how I'm doing.",
        30,
        24,
        [
          reply(
            'r1',
            'OpenMind_721',
            'People rarely ask the ones who seem fine. How are you doing today, honestly?',
            24,
            9
          ),
          reply(
            'r2',
            'SteadyNorth_410',
            'Tired, but better for saying it out loud. Thanks for asking.',
            18,
            11
          ),
        ]
      ),
      reply(
        'c2',
        'KindLedger_590',
        "I started saying \"I'm working on it\" instead of pretending I have the answer. Small change, big relief.",
        20,
        17
      ),
      reply(
        'c3',
        'StillWaters_472',
        "Someone told me once that being dependable and being fine are two different things. That stuck with me.",
        12,
        8
      ),
    ],
  },
  {
    id: 'p2',
    author: 'OpenMind_721',
    topic: 'work',
    body: 'Does anyone else feel like career growth becomes more complicated the older you get? The responsibilities keep increasing, but so do the expectations.',
    createdAt: minutesAgo(132),
    likes: 86,
    likedByMe: false,
    reposts: 9,
    savedByMe: false,
    comments: [
      reply(
        'c4',
        'ClearTrail_336',
        'Yes. Early on, growth was about learning. Now it is about deciding what to carry and what to put down.',
        110,
        21,
        [
          reply('r3', 'OpenMind_721', 'What did you put down?', 96, 3),
          reply('r4', 'ClearTrail_336', 'Comparison, mostly. And the need to be in every room.', 84, 14),
        ]
      ),
      reply(
        'c5',
        'GroundedPine_915',
        'The expectations grow faster than the title does. I stopped measuring growth by promotions and started measuring it by how much of my week I actually control.',
        75,
        19
      ),
    ],
  },
  {
    id: 'p3',
    author: 'SilentPioneer_302',
    topic: 'wellbeing',
    body: "Sometimes you need advice, but you're not necessarily looking for someone to tell you what to do. You just want someone to listen.",
    createdAt: minutesAgo(310),
    likes: 154,
    likedByMe: false,
    reposts: 23,
    savedByMe: false,
    comments: [
      reply(
        'c6',
        'NorthStar_528',
        'This is the whole reason I joined. Most people jump straight to fixing. Listening is rarer than advice.',
        290,
        32
      ),
      reply(
        'c7',
        'TrueCompass_608',
        'A friend of mine asks "do you want ideas or do you want me to just hear it?" before he says anything. I have started doing it too.',
        240,
        27
      ),
    ],
  },
  {
    id: 'p4',
    author: 'NorthStar_528',
    topic: 'relationships',
    body: 'How do you maintain meaningful friendships when everyone is busy building their own lives?',
    createdAt: minutesAgo(480),
    likes: 72,
    likedByMe: false,
    reposts: 6,
    savedByMe: false,
    comments: [
      reply(
        'c8',
        'SlowRiver_047',
        'We stopped trying to plan big nights out and started doing small, boring things. A coffee at 7am. A walk. It is less impressive and it actually happens.',
        450,
        19
      ),
      reply(
        'c9',
        'CalmHarbor_163',
        'Someone has to go first. I decided I would be the one who sends the message even if it is three weeks late.',
        420,
        15,
        [reply('r5', 'NorthStar_528', 'Does it ever feel one-sided?', 400, 4), reply('r6', 'CalmHarbor_163', 'Sometimes. But most of the time people are just relieved someone reached out.', 380, 12)]
      ),
    ],
  },
  {
    id: 'p5',
    author: 'CalmHarbor_163',
    topic: 'fatherhood',
    body: "My daughter asked me what I wanted to be when I grew up. I'm 43 and I still don't have a good answer. Anyone else find that question harder than it should be?",
    createdAt: minutesAgo(60 * 26),
    likes: 97,
    likedByMe: false,
    reposts: 8,
    savedByMe: false,
    comments: [
      reply(
        'c10',
        'KindLedger_590',
        'I told my son "a good dad, hopefully". He looked at me like I had said something obvious. Maybe we are further along than we think.',
        60 * 24,
        26
      ),
      reply(
        'c11',
        'SteadyNorth_410',
        'Kids ask the questions we have learned not to ask ourselves. It is uncomfortable, but I think it is a good kind of uncomfortable.',
        60 * 20,
        18
      ),
    ],
  },
  {
    id: 'p6',
    author: 'SlowRiver_047',
    topic: 'money',
    body: "Nobody talks about how stressful it is to be the first one in your family to build any real savings. You're not just managing money, you're changing a pattern.",
    createdAt: minutesAgo(60 * 29),
    likes: 119,
    likedByMe: false,
    reposts: 12,
    savedByMe: false,
    comments: [
      reply(
        'c12',
        'TrueCompass_608',
        'Changing a pattern is heavier than people realise. You are carrying the weight of a whole family line with every sensible decision.',
        60 * 27,
        24
      ),
      reply(
        'c13',
        'OpenMind_721',
        'The guilt surprised me the most. Every time I saved something, I felt like I was doing something wrong.',
        60 * 25,
        14
      ),
    ],
  },
  {
    id: 'p7',
    author: 'GroundedPine_915',
    topic: 'experiences',
    body: "I spent 12 years in a job I didn't love because it was safe. Last month I left. Not sure what's next, but I don't regret it.",
    createdAt: minutesAgo(60 * 48),
    likes: 143,
    likedByMe: false,
    reposts: 11,
    savedByMe: false,
    comments: [
      reply(
        'c14',
        'SilentPioneer_302',
        'What did the first week feel like? I am about two years away from doing the same.',
        60 * 46,
        12,
        [reply('r7', 'GroundedPine_915', 'Quiet, in a good way. My shoulders dropped. Still figuring out the money side of it.', 60 * 44, 15)]
      ),
    ],
  },
  {
    id: 'p8',
    author: 'ClearTrail_336',
    topic: 'growth',
    body: 'A small thing that changed my week: I stopped opening my phone for the first thirty minutes after waking up. The mornings feel like mine again.',
    createdAt: minutesAgo(60 * 52),
    likes: 64,
    likedByMe: false,
    reposts: 5,
    savedByMe: false,
    comments: [
      reply(
        'c15',
        'StillWaters_472',
        'Tried this after reading your post. Three days in. The biggest difference is that I get to choose what I think about first.',
        60 * 49,
        11
      ),
    ],
  },
  {
    id: 'p9',
    author: 'TrueCompass_608',
    topic: 'purpose',
    body: "Am I the only one who feels like there's supposed to be more to this than paying bills and waiting for the weekend?",
    createdAt: minutesAgo(60 * 73),
    likes: 101,
    likedByMe: false,
    reposts: 7,
    savedByMe: false,
    comments: [
      reply(
        'c16',
        'NorthStar_528',
        'No. I have started asking a smaller question: what did I do this week that I would happily do again? It is more answerable than "what is my purpose".',
        60 * 70,
        22
      ),
      reply(
        'c17',
        'KindLedger_590',
        'For what it is worth, most men I know feel this and almost none of us say it out loud.',
        60 * 68,
        16
      ),
    ],
  },
  {
    id: 'p10',
    author: 'StillWaters_472',
    topic: 'family',
    body: "My brother and I haven't spoken properly in two years. Not because of a fight, just because nobody made the first call. Thinking about being the one who does.",
    createdAt: minutesAgo(60 * 78),
    likes: 88,
    likedByMe: false,
    reposts: 4,
    savedByMe: false,
    comments: [
      reply(
        'c18',
        'SlowRiver_047',
        'I made that call last spring. It was awkward for about ten minutes, then it was just my brother.',
        60 * 75,
        28
      ),
    ],
  },
  {
    id: 'p11',
    author: 'KindLedger_590',
    topic: 'frustrations',
    body: "Meetings that could have been one message. That's it. That's the whole post.",
    createdAt: minutesAgo(60 * 22),
    likes: 57,
    likedByMe: false,
    reposts: 3,
    savedByMe: false,
    comments: [
      reply(
        'c19',
        'OpenMind_721',
        'And the meeting to plan the meeting.',
        60 * 21,
        19
      ),
    ],
  },
  {
    id: 'p12',
    author: 'SilentPioneer_302',
    topic: 'wellbeing',
    body: "I've been sleeping badly for a month and telling everyone I'm just busy. Writing it here feels more honest than any conversation I've had this week.",
    createdAt: minutesAgo(60 * 4),
    likes: 46,
    likedByMe: false,
    reposts: 2,
    savedByMe: false,
    comments: [
      reply(
        'c20',
        'SteadyNorth_410',
        'Been there. The "just busy" line is exhausting to keep up. Hope you get a proper night soon.',
        60 * 3,
        9
      ),
    ],
  },
]

/** A three-part conversation about deciding whether to change career. */
export const SEED_THREADS: Post[] = [
  {
    id: 'th1_1',
    author: 'SteadyNorth_410',
    topic: 'work',
    body: "I've been in the same role for four years. I'm good at it. I'm also bored out of my mind. Here's what I've worked out so far about deciding whether to leave.",
    createdAt: minutesAgo(185),
    likes: 64,
    likedByMe: false,
    reposts: 6,
    savedByMe: false,
    comments: [
      reply(
        'ct1',
        'ClearTrail_336',
        'The "good at it" trap is real. Being competent makes it easy to stay somewhere that stopped fitting a while ago.',
        170,
        15,
        [reply('rt1', 'SteadyNorth_410', 'That is exactly it. Hard to explain to people who see it as a good situation.', 160, 7)]
      ),
      reply(
        'ct2',
        'GroundedPine_915',
        'What finally tipped it for you, or are you still deciding?',
        150,
        5,
        [reply('rt2', 'SteadyNorth_410', 'Still deciding. Writing the third post helped more than I expected.', 140, 9)]
      ),
    ],
    thread: { id: 'th1', index: 0, total: 3 },
  },
  {
    id: 'th1_2',
    author: 'SteadyNorth_410',
    topic: 'growth',
    body: "The thing that stopped me from leaving was identity. I'd been \"the person who does X\" for so long that I didn't know who I was outside of it.",
    createdAt: minutesAgo(180),
    likes: 39,
    likedByMe: false,
    reposts: 2,
    savedByMe: false,
    comments: [],
    thread: { id: 'th1', index: 1, total: 3 },
  },
  {
    id: 'th1_3',
    author: 'SteadyNorth_410',
    topic: 'purpose',
    body: "Where I've landed: I'm not looking for a new identity. I'm looking for work that lets me be the same person, just less tired at the end of the day. Still deciding what that means. Open to how others thought about this.",
    createdAt: minutesAgo(175),
    likes: 31,
    likedByMe: false,
    reposts: 1,
    savedByMe: false,
    comments: [],
    thread: { id: 'th1', index: 2, total: 3 },
  },
  {
    id: 'th2_1',
    author: 'CalmHarbor_163',
    topic: 'family',
    body: "My father never told me he was proud of me. He showed it in ways I didn't recognise until after he passed. I'm trying to say it out loud with my kids.",
    createdAt: minutesAgo(60 * 32),
    likes: 82,
    likedByMe: false,
    reposts: 5,
    savedByMe: false,
    comments: [
      reply(
        'ct3',
        'NorthStar_528',
        'He will remember that. My dad said it once, at a kitchen table, and I can still tell you what the room looked like.',
        60 * 30,
        31
      ),
    ],
    thread: { id: 'th2', index: 0, total: 2 },
  },
  {
    id: 'th2_2',
    author: 'CalmHarbor_163',
    topic: 'fatherhood',
    body: "So I've started telling my son \"I'm proud of you\" when I actually feel it, even when it feels awkward. Last week he told me it meant a lot. I had to leave the room for a minute.",
    createdAt: minutesAgo(60 * 31),
    likes: 91,
    likedByMe: false,
    reposts: 7,
    savedByMe: false,
    comments: [],
    thread: { id: 'th2', index: 1, total: 2 },
  },
]

export const SEED_REPOSTS: Repost[] = [
  {
    id: 'rp1',
    postId: 'p3',
    by: 'TrueCompass_608',
    quote: 'This is why the comments matter more than the likes.',
    createdAt: minutesAgo(265),
  },
  {
    id: 'rp2',
    postId: 'p4',
    by: 'StillWaters_472',
    createdAt: minutesAgo(365),
  },
]

export const SEED_AUTHORS = Array.from(
  new Set([...SEED_POSTS, ...SEED_THREADS].map((post) => post.author))
)

export const SEED_POSTS_WITH_THREADS: Post[] = [...SEED_POSTS, ...SEED_THREADS]

export function createSeedState(): AppState {
  return {
    profile: null,
    posts: structuredClone(SEED_POSTS_WITH_THREADS),
    reposts: structuredClone(SEED_REPOSTS),
    reports: [],
    blocked: [],
    settings: { showMemberSince: true, reduceMotion: false },
  }
}
