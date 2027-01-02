import Link from 'next/link'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { siteConfig } from '@/lib/site-config'

const PLATFORM_LINKS = [
  { label: 'Topics', href: '/#topics' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'The feed', href: '/feed' },
]

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Community Guidelines', href: '/guidelines' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Contact', href: '/contact' },
]

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <Link href="/" aria-label="Menzone home" className="inline-flex h-fit rounded-md">
            <MenzoneLogo />
          </Link>
          <nav aria-label="Platform">
            <LinkList links={PLATFORM_LINKS} />
          </nav>
          <nav aria-label="Company">
            <LinkList links={COMPANY_LINKS} />
          </nav>
        </div>

        <p className="mt-12 max-w-xl text-xs leading-relaxed text-muted-foreground">
          {siteConfig.supportNotice.title}: {siteConfig.supportNotice.body}{' '}
          <a
            href={siteConfig.supportNotice.href}
            target="_blank"
            rel="noreferrer noopener"
            className="font-semibold whitespace-nowrap text-primary hover:underline"
          >
            {siteConfig.supportNotice.linkLabel}
          </a>
          .
        </p>

        <p className="mt-6 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Menzone
        </p>
      </div>
    </footer>
  )
}
