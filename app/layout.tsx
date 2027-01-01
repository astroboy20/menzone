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
    default: 'Menzone',
    template: '%s · Menzone',
  },
  description:
    'A pseudonymous community where men talk honestly about life, work, relationships and money — without their real name attached.',
  applicationName: 'Menzone',
  keywords: ['men', 'community', 'peer support'],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Menzone',
    description:
      'Some things are easier to say when nobody knows your name.',
    siteName: 'Menzone',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Menzone',
    description: 'Some things are easier to say when nobody knows your name.',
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
