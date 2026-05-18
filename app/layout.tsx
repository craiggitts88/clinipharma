import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CliniPharma — Independent Prescribing & Clinical Pharmacy Services',
  description:
    'Get assessed, diagnosed and prescribed treatment in one pharmacy visit — no GP referral needed. Five clinics across West Wales. Walk in or book online.',
  keywords:
    'pharmacist prescriber Wales, pharmacy without GP, same day prescription Wales, independent prescribing, travel clinic pharmacy Wales, weight loss clinic pharmacy',
  openGraph: {
    title: 'CliniPharma — Come to us first.',
    description:
      'Independent prescribing, walk-in clinical services, and full pharmacy care across West Wales.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-cloud-white text-deep-navy antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
