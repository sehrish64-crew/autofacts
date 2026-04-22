"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Car, Truck, Bus, Ship, CheckCircle2, HelpCircle, Key, Hash, X, Loader, Bike } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import GetReportForm from './GetReportForm'
import { useTranslations } from '@/lib/translations'

export default function Banner() {
  const [vin, setVin] = useState('')
  const [vinError, setVinError] = useState('')
  const [vehicleIdType, setVehicleIdType] = useState<'vin' | 'plate' | null>(null)
  const [plateNumber, setPlateNumber] = useState('')
  const [plateError, setPlateError] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isBasicReportOpen, setIsBasicReportOpen] = useState(false)
  const [basicReportData, setBasicReportData] = useState<any>(null)
  const [isLoadingReport, setIsLoadingReport] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const { t } = useTranslations()

  useEffect(() => {
    setVehicleIdType('vin')
    setIsHydrated(true)
  }, [])

  const handleDecodeVIN = async () => {
    if (!vin.trim()) {
      setVinError(t('vin_no_vin_alert'))
      setTimeout(() => setVinError(''), 3000)
      return
    }
    setIsFormOpen(true)
  }

  const handleGetReport = () => {
    if (vehicleIdType === 'vin') {
      if (!vin.trim()) {
        setVinError(t('vin_no_vin_alert'))
        setTimeout(() => setVinError(''), 3000)
        return
      }
    } else {
      if (!plateNumber.trim()) {
        setPlateError('Please enter a plate number to continue')
        setTimeout(() => setPlateError(''), 3000)
        return
      }
    }
    setIsFormOpen(true)
  }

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
                  {t('banner_title')}
                </h1>
                <p className="text-xs sm:text-base md:text-lg lg:text-xl text-white/95 drop-shadow-md leading-relaxed">
                  {t('banner_subtitle')}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center bg-white/10 p-1 rounded-full gap-1">

                      <button 
                        type="button" 
                        onClick={() => setVehicleIdType('vin')} 
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${isHydrated && vehicleIdType === 'vin' ? 'bg-[#B1A7A6] text-white shadow' : 'text-black hover:bg-white/10'}`}
                      >
                        <Key className="w-4 h-4" />
                        VIN
                      </button>

                      <button 
                        type="button" 
                        onClick={() => setVehicleIdType('plate')} 
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${isHydrated && vehicleIdType === 'plate' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow' : 'text-black hover:bg-white/10'}`}
                      >
                        <Hash className="w-4 h-4" />
                        Plate
                      </button>

                    </div>
                  </div>

                  <div className="relative">

                    {vehicleIdType === 'vin' && (
                      <>
                        <Input
                          type="text"
                          placeholder={t('banner_input_placeholder')}
                          value={vin}
                          onChange={(e) => setVin(e.target.value.toUpperCase())}
                          className="h-12 pr-10 text-lg w-full bg-white"
                        />
                        {vinError && <p className="text-xs text-red-500 mt-1">{vinError}</p>}
                      </>
                    )}

                    {vehicleIdType === 'plate' && (
                      <>
                        <Input
                          type="text"
                          placeholder="Enter Plate Number"
                          value={plateNumber}
                          onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                          className="h-12 pr-10 text-lg w-full bg-white"
                        />
                        {plateError && <p className="text-xs text-red-500 mt-1">{plateError}</p>}
                      </>
                    )}

                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <HelpCircle className="w-5 h-5" />
                    </button>
                  </div>

                  <Button
                    onClick={vehicleIdType === 'vin' ? handleDecodeVIN : handleGetReport}
                    className="bg-[#B1A7A6] hover:bg-[#9c9493] text-white font-bold h-12 w-full"
                  >
                    {isLoadingReport ? (
                      <span className="flex items-center gap-2">
                        <Loader className="w-4 h-4 animate-spin" />
                        Loading...
                      </span>
                    ) : (
                      t('banner_get_report')
                    )}
                  </Button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-sm font-bold text-white">{t('banner_report_title')}</p>

                <div className="grid grid-cols-2 gap-3 mt-3">
                  {[
                    'banner_checks_damage',
                    'banner_checks_market_value',
                    'banner_checks_mileage',
                    'banner_checks_more',
                    'banner_checks_specs',
                    'banner_checks_title_check',
                    'banner_checks_safety_ratings',
                    'banner_checks_natural_disaster'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#B1A7A6]" />
                      <span>{t(item)}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <GetReportForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        prefilledIdentType={vehicleIdType || undefined}
        prefilledIdentValue={vehicleIdType === 'vin' ? vin : plateNumber}
      />
    </section>
  )
}