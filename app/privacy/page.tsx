import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentList, ContentPage, ContentSection } from '@/components/legal/content-page'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'A plain-language explanation of what Menzone keeps public, what stays private, and what this prototype stores in your browser.',
}

export default function PrivacyPage() {
  return (
    <ContentPage
      kicker="Privacy"
      title="Privacy, explained plainly."
      intro="Menzone asks for very little, and most of what you tell us is never shown to anyone. This page explains what is public, what stays private and how the prototype handles information today."
      updated="January 2027"
    >
      <ContentSection title="What Menzone asks for">
        <p>When you join, Menzone collects:</p>
        <ContentList
          items={[
            'A generated username — created for you, and changeable before you enter.',
            'An age range (never a full date of birth).',
            'Your sector, career level and years of professional experience.',
            'What kind of mentorship you are open to: peer, strategic, both or not right now.',
          ]}
        />
        <p>
          Menzone does not ask for your real name, a profile photograph, your phone number, your home
          address or your social media profiles.
        </p>
      </ContentSection>

      <ContentSection title="What is public">
        <ContentList
          items={[
            'Your generated username, shown as “Anonymous member” on your posts, comments and reposts.',
            'The posts, comments, threads and reposts you choose to share.',
            'The topic you attach to a post, and when it was posted.',
          ]}
        />
      </ContentSection>

      <ContentSection title="What stays private">
        <p>
          Your age range, sector, career level, years of experience and mentorship preference are
          private by default. They are never attached to your posts, comments or public profile card.
          They do not appear in the feed and are not shared with other members. Only you can see
          them, under Settings.
        </p>
      </ContentSection>

      <ContentSection title="Where information lives in this prototype">
        <p>
          This site is a working front-end prototype. There is no server-side account, no database
          and no publishing pipeline. Your generated identity, preferences and anything you do in
          the Zone are stored only in your browser&apos;s local storage on this device. Nothing is
          transmitted to Menzone.
        </p>
        <p>
          You can remove it at any time: choose “Leave Menzone” or “Reset demo data” in Settings, or
          clear this site&apos;s data in your browser settings.
        </p>
      </ContentSection>

      <ContentSection title="What anonymity means — and what it does not">
        <p>
          Public anonymity means other community members cannot see your real identity. It does not
          mean the service is untraceable, and we will not market it that way. Any real, launched
          version of Menzone would necessarily retain some technical account information (for
          example, basic security and abuse-prevention records). A production launch would publish a
          reviewed privacy policy describing exactly what is retained, why, and for how long.
        </p>
      </ContentSection>

      <ContentSection title="Safety and moderation">
        <p>
          You can report posts and comments and block members at any time. In this prototype,
          reports are stored on your device and are not sent to a moderation team. Menzone is not a
          substitute for professional mental health support and does not provide 24/7 monitoring.
          See the{' '}
          <Link href="/guidelines#support" className="font-semibold text-primary underline-offset-4 hover:underline">
            support guidance
          </Link>{' '}
          if you need urgent help.
        </p>
      </ContentSection>

      <ContentSection title="Eligibility">
        <p>
          Menzone asks for an age range rather than a date of birth, and age options are
          configurable so the product&apos;s eligibility policy can be set before launch. Any future
          mentorship feature would follow clear age-eligibility and safeguarding rules.
        </p>
        <p>
          Questions about this policy can be raised through our{' '}
          <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
            contact page
          </Link>
          .
        </p>
      </ContentSection>
    </ContentPage>
  )
}
