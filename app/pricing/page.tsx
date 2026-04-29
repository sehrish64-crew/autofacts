import { Metadata } from 'next'
import PricingClient from './pricing-client'

export const metadata: Metadata = {
  title: 'Pricing Plans - AutoFactsCheck Quick Transportation LLC Services',
  description:
    'Affordable Quick Transportation LLC service pricing plans. Premium services starting from $29. Find the perfect plan for your needs.',
  openGraph: {
    title: 'Pricing Plans - AutoFactsCheck Quick Transportation LLC Services',
    description:
      'Affordable Quick Transportation LLC service pricing plans. Premium services starting from $29. Find the perfect plan for your needs.',
    url: 'https://AutoFactsCheck.com/pricing',
    type: 'website',
  },
}

export default function Pricing() {
  return <PricingClient />
}
