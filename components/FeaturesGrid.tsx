"use client"

import { ChevronRight, Truck, Clock, Shield } from 'lucide-react'
import { useTranslations } from '@/lib/translations'

export default function FeaturesGrid() {
  const { t } = useTranslations()

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12 md:mb-16 animate-fade-in px-2 sm:px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 leading-[1.2]">
            Why Choose AutoFactsCheck Quick Transportation
          </h2>

          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
            Professional vehicle transport services with reliable scheduling and comprehensive coverage
          </p>
        </div>

        {/* Content */}
        <div className="mt-10 grid md:grid-cols-3 gap-8">

          {/* DOOR-TO-DOOR SERVICE */}
          <div className="p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-[#b1a7a6]/10 flex items-center justify-center rounded-xl">
                <Truck className="text-[#b1a7a6] w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Door-to-Door Service</h3>
              <p className="text-gray-600">
                We ensure the convenience of having your vehicle picked up and delivered straight to your door.
              </p>
              <button className="bg-[#b1a7a6] hover:bg-[#8f8685] text-white px-6 py-2 rounded-full inline-flex items-center gap-2 text-sm">
                Contact Us <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* FLEXIBLE SCHEDULING */}
          <div className="p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-[#b1a7a6]/10 flex items-center justify-center rounded-xl">
                <Clock className="text-[#b1a7a6] w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Flexible Scheduling</h3>
              <p className="text-gray-600">
                Our adaptable scheduling options accommodate your timeline for vehicle transport.
              </p>
              <button className="bg-[#b1a7a6] hover:bg-[#8f8685] text-white px-6 py-2 rounded-full inline-flex items-center gap-2 text-sm">
                Contact Us <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* OPEN & ENCLOSED CARRIERS */}
          <div className="p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-[#b1a7a6]/10 flex items-center justify-center rounded-xl">
                <Shield className="text-[#b1a7a6] w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Open & Enclosed Carriers</h3>
              <p className="text-gray-600">
                Choose between open or enclosed carriers based on your specific needs for vehicle protection.
              </p>
              <button className="bg-[#b1a7a6] hover:bg-[#8f8685] text-white px-6 py-2 rounded-full inline-flex items-center gap-2 text-sm">
                Contact Us <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Badge */}
        <div className="mt-16 p-6 bg-[#b1a7a6]/10 border border-[#b1a7a6]/20 rounded-xl flex gap-4">
          <div className="w-12 h-12 bg-[#b1a7a6]/20 rounded-full flex items-center justify-center">
            ✓
          </div>
          <div>
            <h4 className="font-bold">Professional Vehicle Transport</h4>
            <p className="text-gray-600 text-sm">
              Quick Transportation LLC provides safe, reliable, and efficient vehicle shipping services with comprehensive insurance coverage.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}