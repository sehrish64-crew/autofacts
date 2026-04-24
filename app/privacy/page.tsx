import type { Metadata } from 'next'
import PrivacyPageClient from './privacy-client'

export const metadata: Metadata = {
  title: 'Privacy Policy - AutoFactsCheck',
  description: 'Read our privacy policy to understand how AutoFactsCheckcollects, uses, and protects your personal information.',
  openGraph: {
    title: 'Privacy Policy - AutoFactsCheck',
    description: 'Our commitment to protecting your personal information and privacy.',
    url: 'https://AutoFactsCheck.com/privacy',
    type: 'website',
  },
}

export default function PrivacyPage() {
  return <PrivacyPageClient />
}
