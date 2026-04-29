import type { Metadata } from 'next'
import SecurityPageClient from './security-client'

export const metadata: Metadata = {
  title: 'Security - AutoFactsCheck',
  description: 'Learn about AutoFactsCheck security measures protecting your Quick Transportation LLC data with industry-leading encryption and privacy standards.',
  openGraph: {
    title: 'Security - AutoFactsCheck',
    description: 'Our commitment to data security and privacy.',
    url: 'https://AutoFactsCheck.com/security',
    type: 'website',
  },
}

export default function SecurityPage() {
  return <SecurityPageClient />
}
