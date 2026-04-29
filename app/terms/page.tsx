import type { Metadata } from 'next'
import TermsPageClient from './terms-client'

export const metadata: Metadata = {
  title: 'Terms and Conditions - AutoFactsCheck',
  description: 'Read the terms and conditions for using AutoFactsCheckservices. Understand your rights and responsibilities.',
  openGraph: {
    title: 'Terms and Conditions - AutoFactsCheck',
    description: 'Our terms explain the rules for using AutoFactsCheck Quick Transportation LLC services.',
    url: 'https://AutoFactsCheck.com/terms',
    type: 'website',
  },
}

export default function TermsPage() {
  return <TermsPageClient />
}
