'use client'

import Link from 'next/link'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from '@/components/landing/reveal'

const FAQS = [
  {
    question: 'What is Menzone?',
    answer:
      'A pseudonymous community where men can talk openly about life, work, relationships, money and everything in between. You take part under a generated username, so the conversation matters more than who you are.',
  },
  {
    question: 'Do I need to use my real name?',
    answer:
      'No. Your real name is never requested and is never shown in the community. Other members only see your generated username and the label "Anonymous member".',
  },
  {
    question: 'How does the random username work?',
    answer:
      'We combine a plain, neutral word pair with a three-digit number — something like QuietOak_284. You can regenerate it as many times as you like before entering. It contains no real details about you.',
  },
  {
    question: 'What can I post?',
    answer:
      'Questions, experiences, frustrations, opinions and things you are working through. Posts can be a single thought or a connected thread of several parts. Harassment, hate speech, threats, doxxing and scams are not allowed — the community guidelines explain where the line is.',
  },
  {
    question: 'Can I reply to another person\u2019s post?',
    answer:
      'Yes. You can comment on any post, reply to individual comments, like posts and comments, repost something worth more attention, or quote repost it with your own thoughts added.',
  },
  {
    question: 'How does mentorship work?',
    answer:
      'Today you can tell us whether you are open to peer mentorship, strategic mentorship, both, or neither. That helps shape the community, but there is no automatic matching service yet and no private one-to-one messaging. Anything we build later will follow clear age-eligibility and safeguarding rules.',
  },
  {
    question: 'How is harmful content reported?',
    answer:
      'Every post and comment has a report option with a short list of reasons. In this version, reports are saved on your device only — there is no live moderation team behind the prototype yet. A real launch would need an established moderation and escalation process.',
  },
]

export function FaqSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-28">
        <Reveal>
          <p className="editorial-kicker flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            Frequently asked
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
            Questions, answered plainly.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-pretty text-muted-foreground">
            Still unsure about something? The community guidelines go into more detail about how
            Menzone is meant to work.
          </p>
          <Link
            href="/guidelines"
            className="mt-5 inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Read the community guidelines
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion className="w-full">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left text-base font-bold tracking-tight text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pr-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
