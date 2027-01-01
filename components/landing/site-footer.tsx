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

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Menzone home" className="inline-flex rounded-md">
              <MenzoneLogo />
            </Link>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-muted-foreground">
              {siteConfig.supportNotice.title}: {siteConfig.supportNotice.body}{' '}
              <a
                href={siteConfig.supportNotice.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-primary hover:underline"
              >
                {siteConfig.supportNotice.linkLabel}
              </a>
              .
            </p>
          </div>

          <nav aria-label="Platform">
            <ul className="flex flex-col gap-3">
              {PLATFORM_LINKS.map((link) => (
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
          </nav>

          <nav aria-label="Company">
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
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
          </nav>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Menzone
        </p>
      </div>
    </footer>
  )
}
