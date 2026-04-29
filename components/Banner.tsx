"use client"

import Image from 'next/image'
import Link from 'next/link'
import { Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Banner() {

  return (
    <section className="relative py-12 sm:py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/banner-vedio.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-blue-900/40 to-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30"></div>
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">

            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-2 sm:space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.2] sm:leading-tight drop-shadow-lg">
                  Your Trusted Car Transport Partner
                </h1>
                <p className="text-xs sm:text-base md:text-lg lg:text-xl text-white/95 drop-shadow-md leading-relaxed">
                  Quick Transportation LLC is a reliable car transport company specializing in safe, efficient, and affordable vehicle shipping. We offer door-to-door service, flexible scheduling, and both open and enclosed carriers to ensure your car arrives on time and in excellent condition.
                </p>
              </div>

              <div className="space-y-4">
                <Link href="/contact-us">
                  <Button
                    className="bg-[#B1A7A6] hover:bg-[#9c9493] text-white font-bold h-12 px-8 w-full sm:w-auto"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-sm font-bold text-white">Expertise in Vehicle Transportation</p>

                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="flex flex-col items-center text-center">
                    <p className="text-2xl font-bold text-[#B1A7A6]">2.5k</p>
                    <p className="text-xs text-white/80 mt-1">Vehicles Transported</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <p className="text-2xl font-bold text-[#B1A7A6]">10</p>
                    <p className="text-xs text-white/80 mt-1">Years of Experience</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <p className="text-2xl font-bold text-[#B1A7A6]">98%</p>
                    <p className="text-xs text-white/80 mt-1">Satisfaction Rate</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>


    </section>
  )
}