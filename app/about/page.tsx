import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentList, ContentPage, ContentSection } from '@/components/legal/content-page'

export const metadata: Metadata = {
  title: 'About',
  description: 'Why Menzone exists and what it is designed to be — and not to be.',
}

export default function AboutPage() {
  return (
    <ContentPage
      kicker="About"
      title="A place for the things men usually keep to themselves."
      intro="Menzone is a pseudonymous community where men can speak honestly about their lives. Not a highlight reel, not a performance — a space to say what is actually going on."
    >
      <ContentSection title="Why we built Menzone">
        <p>
          Most men have things they do not say out loud: that work feels heavier than it should, that
          money is stressful, that a friendship has drifted, that fatherhood is equal parts love and
          fear, or simply that they are tired of being the one who is supposed to have it all
          figured out.
        </p>
        <p>
          Those things are easier to say when nobody knows your name. Menzone uses generated
          usernames so the conversation is about the words, not the person who said them.
        </p>
      </ContentSection>

      <ContentSection title="What Menzone is — and isn&apos;t">
        <ContentList
          items={[
            'It is a place for honest conversation under a generated identity.',
            'It is a place to find perspective from men in similar situations.',
            'It is a place where mentorship — peer and strategic — is meant to make growth less lonely.',
            'It is not a place for harassment, hate, doxxing, threats, scams or targeted abuse.',
            'It is not a substitute for professional mental health support or emergency services.',
            'It is not a promise of complete untraceability. Public anonymity means other members cannot see who you are — see our Privacy Policy for the honest version.',
          ]}
        />
      </ContentSection>

      <ContentSection title="Where the product is today">
        <p>
          This site is a working front-end prototype. The posts, comments and conversations you see
          are seeded sample content, and everything you do lives in your own browser. Nothing is
          published to a server, there is no live moderation team, and mentorship is a direction we
          are building toward rather than a live matching service.
        </p>
        <p>
          That honesty matters. A real launch would need a reviewed privacy policy, an established
          moderation and escalation process, age-eligibility rules, and a clear policy for how
          mentorship could operate safely.
        </p>
      </ContentSection>

      <ContentSection title="The principles behind the design">
        <ContentList
          items={[
            'Anonymous by default. Your real name is never requested and never displayed.',
            'Honest, not careless. Respectful disagreement is welcome; cruelty is not.',
            'Private by default. Onboarding details are never attached to your posts.',
            'Calm by design. No noise, no performance metrics, no pressure to impress.',
            'Clear about limits. We would rather explain what Menzone is not than overpromise.',
          ]}
        />
        <p>
          Read our{' '}
          <Link href="/guidelines" className="font-semibold text-primary underline-offset-4 hover:underline">
            Community Guidelines
          </Link>{' '}
          for the behaviour we ask of each other, or{' '}
          <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{' '}
          for how information is handled.
        </p>
      </ContentSection>
    </ContentPage>
  )
}
