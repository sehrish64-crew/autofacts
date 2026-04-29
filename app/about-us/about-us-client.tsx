'use client'

import { useState, useEffect } from 'react'
import {
  Shield, Users, Globe2, CheckCircle2, Truck, Clock,
  Award, Heart, Zap, MapPin
} from 'lucide-react'
import Image from 'next/image'

const PRIMARY = "#b1a7a6"

const stats = [
  { value: 5000, suffix: '+', label: 'Vehicles Transported', icon: Truck },
  { value: 98, suffix: '%', label: 'On-Time Delivery Rate', icon: CheckCircle2 },
  { value: 50, suffix: '+', label: 'States & Regions Covered', icon: MapPin },
  { value: 24, suffix: '/7', label: 'Customer Support', icon: Clock }
]

const values = [
  {
    icon: Shield,
    title: 'Safe & Secure Transport',
    description:
      'Your vehicle is your investment. We ensure every car is handled with the utmost care, fully insured, and protected throughout the entire journey to its destination.'
  },
  {
    icon: Users,
    title: 'Reliable Professional Team',
    description:
      'Our experienced drivers and logistics team are dedicated to providing excellent service with transparent communication at every step of the transport process.'
  },
  {
    icon: Zap,
    title: 'Fast & Efficient Delivery',
    description:
      'We offer quick turnaround times with flexible scheduling options. Your vehicle arrives on time, every time, in perfect condition.'
  },
  {
    icon: Award,
    title: 'Industry Leading Service',
    description:
      'With years of experience in vehicle transportation, we maintain the highest standards of quality and professionalism in the industry.'
  }
]

export default function AboutUsClient() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState([0, 0, 0, 0])

  useEffect(() => {
    setIsVisible(true)

    const duration = 1800
    const steps = 60
    const interval = duration / steps

    stats.forEach((stat, index) => {
      let current = 0
      const inc = stat.value / steps

      const timer = setInterval(() => {
        current += inc
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timer)
        }

        setCounters(prev => {
          const updated = [...prev]
          updated[index] = Math.floor(current)
          return updated
        })
      }, interval)
    })
  }, [])

  return (
    <div className="bg-white">

      {/* HERO */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#b1a7a6]/10 via-white to-gray-50">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#b1a7a615,transparent_60%)]" />

        <div className="container mx-auto px-4 py-20 text-center max-w-4xl">

          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#b1a7a6]/10 text-[#b1a7a6] font-semibold border border-[#b1a7a6]/20">
            <Truck size={16} /> Quick Transportation LLC
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 leading-tight">
            Reliable Car <span className="text-[#b1a7a6]">Transport</span> Services
          </h1>

          <p className="text-gray-600 mt-5 text-lg">
           AutoFactsCheck Quick Transportation LLC is dedicated to providing the most reliable car transport services available. With years of experience in the industry, we understand the importance of safe and timely vehicle shipping.
          </p>

        </div>
      </div>

      {/* STATS */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {stats.map((s, i) => (
            <div
              key={i}
              className="group bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl hover:border-[#b1a7a6]/30 transition-all"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#b1a7a6]/10 flex items-center justify-center group-hover:scale-110 transition">
                <s.icon className="text-[#b1a7a6]" />
              </div>

              <h2 className="text-3xl font-bold mt-3 text-gray-900">
                {counters[i]}{s.suffix}
              </h2>

              <p className="text-sm text-gray-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STORY */}
      <div className="bg-gradient-to-b from-white to-gray-50 py-16">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">

          <div className="space-y-5">

            <h2 className="text-3xl md:text-5xl font-bold">
              Our <span className="text-[#b1a7a6]">Commitment</span> to You
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Quick Transportation LLC is dedicated to providing the most reliable car transport services available. With years of experience in the industry, we understand the importance of safe and timely vehicle shipping.
            </p>

            <p className="text-gray-600">
              Our team is passionate about ensuring that your vehicle reaches its destination in perfect condition. Whether you're relocating, buying a car from a distance, or need professional vehicle shipping, we've got you covered.
            </p>

            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-2 text-gray-700">
                <Award className="text-[#b1a7a6]" /> Trusted Service
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Heart className="text-[#b1a7a6]" /> Customer Focused
              </div>
            </div>

          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#b1a7a6]/10 rounded-3xl blur-2xl"></div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border">
              <Image
                src="/about-car.jpg"
                alt="About"
                width={800}
                height={500}
                className="object-cover"
              />

              <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 p-6 text-white">
                <h3 className="text-xl font-bold">Safe & Reliable Transport</h3>
                <p className="text-sm text-white/80">
                  Professional drivers • Full insurance • On-time delivery
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* VALUES */}
      <div className="container mx-auto px-4 py-20">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Why Choose <span className="text-[#b1a7a6]">Quick Transportation</span>
          </h2>
          <p className="text-gray-600 mt-3">
            The values and standards that make us your trusted transport partner
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {values.map((v, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border bg-white hover:shadow-xl hover:border-[#b1a7a6]/30 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-[#b1a7a6]/10 flex items-center justify-center mb-4">
                <v.icon className="text-[#b1a7a6]" />
              </div>

              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="text-gray-600 mt-2">{v.description}</p>
            </div>
          ))}

        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-[#b1a7a6] to-black py-16 text-center text-white">

        <h2 className="text-3xl md:text-5xl font-bold">
          Ready to Transport Your Vehicle?
        </h2>

        <p className="text-white/80 mt-3">
          Contact us today to learn more about our vehicle transport services and get the best quote for your needs.
        </p>

        <button className="mt-6 bg-white text-[#b1a7a6] hover:bg-gray-200 font-bold px-8 py-3 rounded-xl">
          Get Quote Now
        </button>

      </div>

    </div>
  )
}