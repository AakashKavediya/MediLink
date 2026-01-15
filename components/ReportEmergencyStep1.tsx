'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const imgIcon = "https://www.figma.com/api/mcp/asset/4f71d634-7f98-427f-9321-90312ed0e0d0"
const imgIcon1 = "https://www.figma.com/api/mcp/asset/3801d8b0-797e-4ab9-9f47-babadd6cd45d"
const imgIcon2 = "https://www.figma.com/api/mcp/asset/79722784-0c5d-43ac-a359-68571dc707e8"
const imgIcon3 = "https://www.figma.com/api/mcp/asset/dad6d44f-a4cd-479a-996d-1edc76a90a89"
const imgIcon4 = "https://www.figma.com/api/mcp/asset/25e97c79-4032-454d-b13d-a41bf0df9508"
const imgIcon5 = "https://www.figma.com/api/mcp/asset/282c5406-74b3-4502-aec5-b6fe548f0961"

type EmergencyType = 'medical' | 'road' | 'fire' | 'crime' | 'other' | null

export default function ReportEmergencyStep1() {
  const [selectedType, setSelectedType] = useState<EmergencyType>(null)

  const emergencyTypes = [
    { id: 'medical' as EmergencyType, label: 'Medical', icon: imgIcon, description: 'Injury, illness, medical emergency' },
    { id: 'road' as EmergencyType, label: 'Road Accident', icon: imgIcon1, description: 'Vehicle collision, traffic incident' },
    { id: 'fire' as EmergencyType, label: 'Fire', icon: imgIcon2, description: 'Fire outbreak, smoke, explosion' },
    { id: 'crime' as EmergencyType, label: 'Crime', icon: imgIcon3, description: 'Violence, theft, suspicious activity' },
    { id: 'other' as EmergencyType, label: 'Other', icon: imgIcon4, description: 'Other emergency situations' },
  ]

  return (
    <div className="bg-white min-h-screen">
      {/* Top Navigation Bar */}
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-[#101828] font-semibold hover:text-[#db3f4d] transition-colors">
              ← Back to Dashboard
            </Link>
          </div>
          <div className="text-sm text-gray-500">
            Step 1 of 3
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="font-bold text-2xl md:text-3xl text-[#101828] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Report an Emergency
          </h1>
          <p className="text-gray-600 max-w-md mx-auto leading-relaxed" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Select the type of emergency to help us dispatch the right assistance quickly
          </p>
        </div>

        {/* Step Indicator - Minimal */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`
                rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium transition-all
                ${step === 1
                  ? 'bg-[#db3f4d] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-400'
                }
              `}>
                {step}
              </div>
              {step < 3 && (
                <div className={`
                  w-12 h-0.5 mx-2 transition-colors
                  ${step === 1 ? 'bg-[#db3f4d]/30' : 'bg-gray-200'}
                `} />
              )}
            </div>
          ))}
        </div>

        {/* Emergency Type Selection */}
        <div className="mb-10">
          <h2 className="font-semibold text-lg text-[#101828] mb-6 text-center" style={{ fontFamily: 'Arial, sans-serif' }}>
            What type of emergency?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {emergencyTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`
                  group p-5 rounded-xl border transition-all duration-200
                  flex flex-col items-center justify-center text-center
                  hover:shadow-sm hover:border-gray-300
                  ${selectedType === type.id
                    ? 'border-[#db3f4d] bg-[#db3f4d]/5 shadow-sm'
                    : 'border-gray-200 bg-white'
                  }
                `}
              >
                {/* Icon Container */}
                <div className={`
                  w-14 h-14 mb-4 rounded-full flex items-center justify-center transition-colors
                  ${selectedType === type.id
                    ? 'bg-[#db3f4d]/10'
                    : 'bg-gray-100 group-hover:bg-gray-200'
                  }
                `}>
                  <div className="w-7 h-7 relative">
                    <Image
                      src={type.icon}
                      alt={type.label}
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                </div>

                {/* Label */}
                <p className={`
                  font-semibold text-base mb-1 transition-colors
                  ${selectedType === type.id ? 'text-[#db3f4d]' : 'text-[#101828]'}
                `} style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {type.label}
                </p>

                {/* Description */}
                <p className="text-xs text-gray-500 leading-tight">
                  {type.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mb-12">
          <Link
            href={selectedType ? "/report-emergency/step2" : "#"}
            onClick={(e) => !selectedType && e.preventDefault()}
          >
            <button
              disabled={!selectedType}
              className={`
                px-8 py-3.5 rounded-xl font-medium text-base transition-all duration-200
                flex items-center gap-2 mx-auto
                ${selectedType
                  ? 'bg-[#db3f4d] text-white hover:bg-[#c02e3a] shadow-sm hover:shadow'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }
              `}
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Continue to Details
              <svg
                className={`w-4 h-4 transition-transform ${selectedType ? 'group-hover:translate-x-1' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </Link>

          {!selectedType && (
            <p className="text-sm text-gray-500 mt-3">
              Please select an emergency type to continue
            </p>
          )}
        </div>

        {/* Emergency Notice - Minimal */}
        <div className="bg-gradient-to-r from-red-50/50 to-red-50/30 border border-red-200 rounded-xl p-5 max-w-lg mx-auto">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800 mb-1">Critical Emergency?</h3>
              <p className="text-sm text-gray-600 mb-3">
                If this is a life-threatening situation requiring immediate response
              </p>
              <a
                href="tel:911"
                className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call 911 immediately
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            This system helps coordinate community response. For direct emergency services, always call 911 first.
          </p>
        </div>
      </div>
    </div>
  )
}