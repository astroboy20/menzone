import type { Metadata } from 'next'
import Link from 'next/link'
import { LifeBuoy, Mail } from 'lucide-react'
import { ContentPage, ContentSection } from '@/components/legal/content-page'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to get in touch about Menzone, and where to find urgent support.',
}

export default function ContactPage() {
  return (
    <ContentPage
      kicker="Contact"
      title="Talk to us."
      intro="Questions, feedback or concerns about Menzone are welcome. Because this is a prototype, contact channels are not live yet — here is what will be available and where to go if you need support right now."
    >
      <ContentSection title="For product questions and feedback">
        <div className="flex gap-3 rounded-2xl border border-border bg-surface p-5 text-sm">
          <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="font-bold text-foreground">Contact details are published before launch</p>
            <p className="mt-1.5 leading-relaxed">
              Menzone is a front-end prototype, so there is no live inbox behind this page. A real
              launch would list a monitored address for general questions, privacy requests, press
              and partnership enquiries, along with expected response times.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection title="Safety, moderation and privacy">
        <p>
          In the prototype, you can report posts and comments or block members directly in the app.
          Reports are stored on your device only. Read the{' '}
          <Link href="/guidelines" className="font-semibold text-primary underline-offset-4 hover:underline">
            Community Guidelines
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{' '}
          for how these processes are meant to work.
        </p>
      </ContentSection>

      <ContentSection title={siteConfig.supportNotice.title} id="support">
        <div className="flex gap-3 rounded-2xl border border-border bg-surface p-5 text-sm">
          <LifeBuoy aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="mt-0.5 leading-relaxed">{siteConfig.supportNotice.body}</p>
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
      </ContentSection>
    </ContentPage>
  )
}
