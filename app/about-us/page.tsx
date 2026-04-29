import { Metadata } from 'next'
import AboutUsClient from './about-us-client'

export const metadata: Metadata = {
  title: 'About Quick Transportation LLC - Reliable Vehicle Transport Services',
  description:
    'Learn about Quick Transportation LLC, a trusted vehicle transport company with years of experience providing safe, reliable, and timely car shipping services nationwide.',
  openGraph: {
    title: 'About Quick Transportation LLC - Reliable Vehicle Transport Services',
    description:
      'Learn about Quick Transportation LLC, a trusted vehicle transport company with years of experience providing safe, reliable, and timely car shipping services nationwide.',
    url: 'https://quicktransportation.com/about-us',
    type: 'website',
  },
}

export default function AboutUs() {
  return <AboutUsClient />
}
