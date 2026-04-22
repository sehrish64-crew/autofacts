'use client'

import { useState, useEffect, useRef } from 'react'
import { Check, Sparkles, Zap, Crown } from 'lucide-react'
import Image from 'next/image'
import { useCountry } from '@/contexts/CountryContext'
import { useTranslations } from '@/lib/translations'
import GetReportForm from '@/components/GetReportForm'

import { PRICING_MAP, CURRENCY_SYMBOLS, formatCurrency } from '@/lib/prices'

const PRIMARY = "#b1a7a6"

const basePricingPlans = [
  {
    name: 'Premium',
    badge: 'GOLD',
    badgeColor: `bg-[${PRIMARY}]`,
    priceKey: 'premium' as const,
    icon: Crown,
    popular: false,
    borderColor: `border-[${PRIMARY}]`,
    iconBg: 'bg-gray-100',
    iconColor: `text-[${PRIMARY}]`,
    features: [
      'All Premium Features',
      'Accident Records',
      'Theft Records',
      'Salvage Records',
      'Open Recalls',
      'Odometer Readings',
      'Loan Details',
      'Market Value',
      'Specifications',
    ],
    buttonText: 'Select Plan',
  },
  {
    name: 'Basic',
    badge: 'MOST POPULAR',
    badgeColor: 'bg-gray-600',
    priceKey: 'basic' as const,
    icon: Zap,
    popular: true,
    borderColor: 'border-gray-500',
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-700',
    features: [
      'Accident Records',
      'Theft Records',
      'Salvage Records',
      'Open Recalls',
      'Lease Records',
    ],
    buttonText: 'Select Plan',
  },
  {
    name: 'Standard',
    badge: 'DIAMOND',
    badgeColor: 'bg-gray-500',
    priceKey: 'standard' as const,
    icon: Sparkles,
    popular: false,
    borderColor: 'border-gray-400',
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-600',
    features: [
      'Accident Records',
      'Theft Records',
      'Salvage Records',
      'Open Recalls',
      'Odometer Readings',
      'Loan Details',
      'Market Value',
    ],
    buttonText: 'Select Plan',
  },
]

export default function PricingClient() {
  const { selectedCountry } = useCountry()
  const { t } = useTranslations()
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const sectionRef = useRef<HTMLDivElement>(null)

  const currencySymbol = CURRENCY_SYMBOLS[selectedCountry.currency] || '$'
  const pricing = PRICING_MAP[selectedCountry.currency] || PRICING_MAP['USD']

  const pricingPlans = basePricingPlans.map(plan => ({
    ...plan,
    price: formatCurrency(pricing[plan.priceKey], selectedCountry.currency, `${selectedCountry.language}-${selectedCountry.code}`),
    currency: currencySymbol,
  }))

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true)
    }, { threshold: 0.1 })

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [])

  const handleSelectPlan = (planKey: string) => {
    setSelectedPlan(planKey)
    setIsFormOpen(true)
  }

  return (
    <>
      <div ref={sectionRef} className="relative bg-gradient-to-b from-white via-gray-100/30 to-white overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gray-300/30 blur-3xl rounded-full"></div>

        <div className="relative container mx-auto px-4 py-20">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-full mb-4">
              <Sparkles className={`w-4 h-4 text-[${PRIMARY}]`} />
              <span className="text-sm font-semibold text-gray-700">
                Simple & Transparent Pricing
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Choose Your Plan
            </h1>

            <p className="mt-4 text-gray-600 text-lg">
              Get instant vehicle history reports with trusted data sources.
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">

            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredPlan(i)}
                onMouseLeave={() => setHoveredPlan(null)}
                className={`relative rounded-2xl border-2 bg-white transition-all duration-300
                ${hoveredPlan === i ? 'shadow-2xl scale-105' : 'shadow-md'}
                ${plan.borderColor}`}
              >

                <div className={`absolute top-0 left-0 px-3 py-1 text-xs font-bold text-white ${plan.badgeColor}`}>
                  {plan.badge}
                </div>

                <div className="p-8 text-center">

                  <div className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 ${plan.iconBg}`}>
                    <plan.icon className={`w-7 h-7 ${plan.iconColor}`} />
                  </div>

                  <h3 className="text-2xl font-bold">{plan.name}</h3>

                  <div className="mt-4">
                    <span className="text-xl font-semibold">{plan.currency}</span>
                    <span className="text-5xl font-bold">{plan.price}</span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">One-time payment</p>

                  <div className="mt-6 space-y-2 text-left">
                    {plan.features.map((f, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className={`w-4 h-4 text-[${PRIMARY}]`} />
                        <span className="text-sm text-gray-700">{f}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleSelectPlan(plan.priceKey)}
                    className={`mt-6 w-full py-3 rounded-xl font-semibold text-white transition-all
                    ${plan.popular ? 'bg-gray-600 hover:bg-gray-700' : 'bg-[#b1a7a6] hover:bg-[#9f9695]'}`}
                  >
                    {plan.buttonText}
                  </button>

                </div>
              </div>
            ))}

          </div>

          {/* Note */}
          <div className="text-center mt-12 text-gray-600 text-sm space-y-2">
            <p>✔ One-time payment only — no subscriptions</p>
            <p>✔ 14-day money-back guarantee</p>
            <p>✔ Instant digital delivery</p>
          </div>

        </div>
      </div>

      <GetReportForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        preselectedPackage={selectedPlan}
      />
    </>
  )
}