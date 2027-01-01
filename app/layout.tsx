import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Menzone — A space to say it.',
    template: '%s · Menzone',
  },
  description:
    'Menzone is a pseudonymous community where men can talk honestly about life, work, relationships, money and everything in between — without their real name attached.',
  applicationName: 'Menzone',
  keywords: ['anonymous community', 'men', 'mentorship', 'peer support', 'honest conversations'],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Menzone — A space to say it.',
    description:
      'Some things are easier to say when nobody knows your name. Join honest conversations with other men under a generated username.',
    siteName: 'Menzone',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Menzone — A space to say it.',
    description: 'A pseudonymous space for men to say what they usually keep to themselves.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} bg-background`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <TooltipProvider delay={300}>{children}</TooltipProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
