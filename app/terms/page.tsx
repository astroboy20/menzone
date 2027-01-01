import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentList, ContentPage, ContentSection } from '@/components/legal/content-page'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that apply to using the Menzone prototype.',
}

export default function TermsPage() {
  return (
    <ContentPage
      kicker="Legal"
      title="Terms of Use"
      intro="These terms describe how you may use Menzone. The short version: be honest, be respectful, protect other people’s privacy, and remember this site is a prototype."
      updated="January 2027"
    >
      <ContentSection title="Using Menzone">
        <ContentList
          items={[
            'You must follow the Community Guidelines whenever you post, comment, repost or reply.',
            'You are responsible for what you share under your generated username.',
            'You may not use Menzone to harass, threaten, defame, scam or impersonate anyone.',
            'You may not attempt to identify another member or encourage others to do so.',
          ]}
        />
      </ContentSection>

      <ContentSection title="Your identity and your content">
        <p>
          You take part under a generated username. You do not need to reveal your real name, and
          Menzone does not ask for it. You keep ownership of what you write. By sharing a post,
          comment or repost you allow it to be displayed to other members of the community.
        </p>
      </ContentSection>

      <ContentSection title="This is a prototype">
        <p>
          Menzone is currently a front-end prototype. The feed contains seeded sample content,
          nothing is published to a server, and no live moderation, account system or mentorship
          matching exists yet. Features described on this site describe the intended product; they
          are not a guarantee that a service is live.
        </p>
      </ContentSection>

      <ContentSection title="Limits of the service">
        <ContentList
          items={[
            'Menzone is not a crisis service and does not provide 24/7 monitoring.',
            'Menzone is not a substitute for professional mental health, legal or financial advice.',
            'Anonymity is public anonymity — it is not a guarantee of technical untraceability.',
          ]}
        />
      </ContentSection>

      <ContentSection title="Changes and contact">
        <p>
          Before a real launch, these terms would be reviewed and updated to reflect a live service,
          including moderation, data retention and account policies. Questions can be raised through
          the{' '}
          <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
            contact page
          </Link>
          .
        </p>
      </ContentSection>
    </ContentPage>
  )
}
