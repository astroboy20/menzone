import Link from 'next/link'
import { MenzoneLogo } from '@/components/brand/menzone-logo'
import { LinkButton } from '@/components/ui/link-button'

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-16 text-center">
      <Link href="/" aria-label="Menzone home" className="rounded-md">
        <MenzoneLogo />
      </Link>
      <p className="editorial-kicker mt-10 text-primary">Page not found</p>
      <h1 className="mt-4 max-w-md text-3xl leading-tight font-extrabold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
        This conversation isn&apos;t here.
      </h1>
      <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
        The page may have moved, or the link may be out of date. The Zone is still open.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/feed" className="h-11 rounded-full px-5 font-semibold">
          Go to the feed
        </LinkButton>
        <LinkButton href="/" variant="outline" className="h-11 rounded-full px-5 font-semibold">
          Back to home
        </LinkButton>
      </div>
    </div>
  )
}
