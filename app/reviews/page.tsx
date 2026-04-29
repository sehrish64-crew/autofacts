import { Metadata } from 'next'
import { Suspense } from 'react'
// import ReviewsClient from './reviews-client'

export const metadata: Metadata = {
  title: 'Submit Your Review - Quick Transportation LLC',
  description:
    'Share your experience with Quick Transportation LLC. Leave a review and help us improve our vehicle transport services.',
  openGraph: {
    title: 'Submit Your Review - Quick Transportation LLC',
    description:
      'Share your experience with Quick Transportation LLC. Leave a review and help us improve our vehicle transport services.',
    url: 'https://quicktransportation.com/reviews',
    type: 'website',
  },
}

export default function Reviews() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
      {/* <ReviewsClient /> */}
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-600 text-lg">Reviews section coming soon...</p>
      </div>
    </Suspense>
  )
}
