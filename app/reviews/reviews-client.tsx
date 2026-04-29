'use client'

import { useState } from 'react'
import { Star, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const PRIMARY = "#b1a7a6"

export default function ReviewsClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: 'in-state',
    rating: 5,
    reviewText: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setIsSubmitted(true)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          serviceType: 'in-state',
          rating: 5,
          reviewText: '',
        })
        setIsSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error('Error submitting review:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white via-gray-50 to-white py-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gray-200/20 blur-3xl rounded-full"></div>

      <div className="relative container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Share Your Experience
          </h1>
          <p className="text-gray-600 text-lg">
            Your feedback helps us improve our vehicle transport services. We'd love to hear from you!
          </p>
        </div>

        {/* Success Message */}
        {isSubmitted && (
          <div className="mb-8 p-6 bg-green-50 border-2 border-green-500 rounded-2xl flex items-center gap-4">
            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-green-900">Thank you for your review!</h3>
              <p className="text-green-700 text-sm mt-1">Your feedback has been submitted successfully and will help other customers.</p>
            </div>
          </div>
        )}

        {/* Review Form */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Your Name
              </label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
                className="h-12 border-gray-300 focus:border-[#b1a7a6]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
                className="h-12 border-gray-300 focus:border-[#b1a7a6]"
              />
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Service Used
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleInputChange}
                className="w-full h-12 px-4 border-2 border-gray-300 rounded-xl focus:border-[#b1a7a6] focus:outline-none bg-white"
              >
                <option value="in-state">In-State Transport</option>
                <option value="out-state">Out-of-State Transport</option>
                <option value="enclosed">Enclosed Carrier Service</option>
                <option value="open">Open Carrier Service</option>
              </select>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Rate Your Experience
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={32}
                      fill={star <= formData.rating ? PRIMARY : 'none'}
                      color={star <= formData.rating ? PRIMARY : '#d1d5db'}
                    />
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {formData.rating} / 5 stars
              </p>
            </div>

            {/* Review Text */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Your Review
              </label>
              <textarea
                name="reviewText"
                value={formData.reviewText}
                onChange={handleInputChange}
                placeholder="Share your experience with our vehicle transport service. What did you like most? Any suggestions for improvement?"
                required
                rows={6}
                className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-[#b1a7a6] focus:outline-none resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                Minimum 10 characters • Maximum 500 characters
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#b1a7a6] hover:bg-[#9f9695] text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Review
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#b1a7a6]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Star className="text-[#b1a7a6]" />
            </div>
            <h3 className="font-bold text-gray-900">Your Voice Matters</h3>
            <p className="text-sm text-gray-600 mt-1">
              Help us improve by sharing your honest feedback
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-[#b1a7a6]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="text-[#b1a7a6]" />
            </div>
            <h3 className="font-bold text-gray-900">Verified Reviews</h3>
            <p className="text-sm text-gray-600 mt-1">
              Only verified customers can submit reviews
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-[#b1a7a6]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Send className="text-[#b1a7a6]" />
            </div>
            <h3 className="font-bold text-gray-900">Quick & Easy</h3>
            <p className="text-sm text-gray-600 mt-1">
              Takes just 2 minutes to share your experience
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
