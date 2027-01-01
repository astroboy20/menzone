import type { Metadata } from 'next'
import Link from 'next/link'
import { AlertCircle, LifeBuoy } from 'lucide-react'
import { ContentList, ContentPage, ContentSection } from '@/components/legal/content-page'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Community Guidelines',
  description:
    'How Menzone expects members to behave: honest conversations, respectful disagreement, constructive feedback and respect for privacy.',
}

export default function GuidelinesPage() {
  return (
    <ContentPage
      kicker="Community"
      title="Community Guidelines"
      intro="Menzone only works if people feel safe being honest here. These guidelines protect that — for you and for everyone else in the Zone."
    >
      <ContentSection title="How we treat each other">
        <ContentList
          items={[
            'Speak honestly. Say what you actually think and feel — nobody is here to be impressed.',
            'Disagree respectfully. You can push back on an idea without making it personal.',
            'Give constructive feedback. When someone asks for perspective, offer it with care, not as a verdict.',
            'Support without judgment. People arrive at different points in their lives; meet them where they are.',
            'Protect each other’s privacy. What is shared here stays here.',
          ]}
        />
      </ContentSection>

      <ContentSection title="What is not allowed">
        <p>Content and behaviour that breaks these rules may be reported and removed. Specifically, Menzone prohibits:</p>
        <ContentList
          items={[
            'Harassment — targeted insults, intimidation, pile-ons or repeated unwanted contact.',
            'Bullying and targeted abuse directed at any person or group.',
            'Hate speech and discriminatory content.',
            'Doxxing, or sharing private information about anyone without their consent.',
            'Sharing your own identifying details or asking others for theirs.',
            'Threats of violence, self-harm encouragement or intimidation.',
            'Scams, fraud, misleading links or repeated spam.',
          ]}
        />
      </ContentSection>

      <ContentSection title="Anonymity and privacy">
        <p>
          Public anonymity means other community members cannot see your real identity. It does not
          mean your actions have no consequences, and it is not a promise that the service cannot
          retain technical account information. Never share identifying details about yourself or
          anyone else — and never ask another member to reveal theirs.
        </p>
        <p>
          Read the full{' '}
          <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{' '}
          for what is public, what stays private and what the prototype stores.
        </p>
      </ContentSection>

      <ContentSection title="Reporting and blocking">
        <p>
          Every post and comment has a report option in its three-dot menu, with reasons such as
          harassment, hate or discriminatory content, sharing private information, and spam or scam.
          You can also block any member so you no longer see their posts or comments. They are never
          told that you blocked them, and you can unblock them in Settings.
        </p>
        <div className="flex gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            <span className="font-semibold text-foreground">In this prototype,</span> reports are saved
            on your device only — no moderation team receives them. A real launch would need an
            established moderation and escalation process before anyone joins.
          </p>
        </div>
      </ContentSection>

      <ContentSection id="support" title="If you need urgent help">
        <div className="flex gap-3 rounded-2xl border border-border bg-surface p-5 text-sm">
          <LifeBuoy aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="font-bold text-foreground">{siteConfig.supportNotice.title}</p>
            <p className="mt-1.5 leading-relaxed">{siteConfig.supportNotice.body}</p>
            <a
              href={siteConfig.supportNotice.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-2 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
            >
              {siteConfig.supportNotice.linkLabel}
            </a>
          </div>
        </div>
        <p>
          Menzone is a peer community, not a substitute for professional mental health support, and
          the platform does not claim 24/7 monitoring.
        </p>
      </ContentSection>
    </ContentPage>
  )
}
