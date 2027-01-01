import * as React from 'react'
import Link from 'next/link'
import type { VariantProps } from 'class-variance-authority'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * A navigational link that looks like a button. Renders a real anchor so
 * assistive technology and middle-click behave the way a link should.
 */
export function LinkButton({
  variant = 'default',
  size = 'default',
  className,
  ...props
}: React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant, size }),
        variant === 'default' && 'hover:bg-forest',
        className
      )}
      {...props}
    />
  )
}
