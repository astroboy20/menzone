'use client'

import * as React from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { MenzoneLogo, MenzoneSymbol } from '@/components/brand/menzone-logo'
import { Button } from '@/components/ui/button'
import { LinkButton } from '@/components/ui/link-button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const NAV_LINKS = [
  { label: 'Topics', href: '/#topics' },
  { label: 'How it works', href: '/#how-it-works' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" aria-label="Menzone home" className="rounded-md">
          <MenzoneLogo symbolClassName="size-8" wordmarkClassName="text-xl" className="max-sm:hidden" />
          <MenzoneLogo className="sm:hidden" symbolClassName="size-8" wordmark={false} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/signin"
            className="hidden rounded-md px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary md:block"
          >
            Sign in
          </Link>
          <LinkButton
            href="/join"
            className="h-9 rounded-full px-4 text-sm font-semibold md:hidden"
          >
            Join
          </LinkButton>
          <LinkButton
            href="/join"
            className="hidden h-10 rounded-full px-5 text-sm font-semibold md:inline-flex"
          >
            Join Menzone
          </LinkButton>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon-lg" aria-label="Open menu" className="md:hidden" />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="right" className="w-[86%] max-w-sm gap-0 p-0">
            <SheetHeader className="border-b border-border p-5">
              <SheetTitle>
                <span className="flex items-center gap-2.5">
                  <MenzoneSymbol className="size-8" />
                  <span className="text-lg font-extrabold tracking-tight">Menzone</span>
                </span>
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col p-3">
              {NAV_LINKS.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <a
                      href={link.href}
                      className="rounded-xl px-4 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-surface"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
              <SheetClose
                render={
                  <Link
                    href="/signin"
                    className="rounded-xl px-4 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-surface"
                  />
                }
              >
                Sign in
              </SheetClose>
            </nav>
            <div className="mt-auto border-t border-border p-5">
              <SheetClose
                render={
                  <Link
                    href="/join"
                    className="flex h-12 w-full items-center justify-center rounded-full bg-primary px-5 text-[0.95rem] font-semibold text-primary-foreground transition-colors hover:bg-forest"
                  />
                }
              >
                Join Menzone
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
