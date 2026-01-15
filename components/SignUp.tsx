'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// Image URLs from Figma
const imgIcon = "https://www.figma.com/api/mcp/asset/713390a7-3175-4ef8-8de7-7f99b930f33e"
const imgIcon1 = "https://www.figma.com/api/mcp/asset/67f7f71a-9f12-423c-8177-36fecf3cf739"
const imgIcon2 = "https://www.figma.com/api/mcp/asset/ebfa101c-0b05-48cf-8c4e-d0c359a165ed"
const imgGroup3361 = "https://www.figma.com/api/mcp/asset/6825168f-1a13-4df8-85c4-16ec26a187a5"
const imgTeenyiconsTickCircleSolid = "https://www.figma.com/api/mcp/asset/25f87e8b-1dc9-4427-aa04-88e356477200"
const imgRectangle4774 = "https://www.figma.com/api/mcp/asset/cf969451-d07f-4124-a319-174f0575aa38"
const imgEllipse7 = "https://www.figma.com/api/mcp/asset/6906bdce-7041-43bb-adc7-0edb070c9c46"
const imgEllipse6 = "https://www.figma.com/api/mcp/asset/96fc8430-818b-4ae7-993a-1bdc11db590f"
const imgRectangle4775 = "https://www.figma.com/api/mcp/asset/75f996b9-5ba0-4d60-9f7e-eb6e04b77ed4"

type Role = 'community' | 'volunteer' | 'agency'

export default function SignUp() {
  const [selectedRole, setSelectedRole] = useState<Role>('community')

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role)
  }

  const handleGetStarted = () => {
    // Handle navigation or form submission
    console.log('Selected role:', selectedRole)
  }

  return (
    <div className="bg-white relative min-h-screen w-full">
      {/* Left Sidebar */}
      <div className="absolute bg-[#338a9b] h-full left-0 top-0 w-[438px]">
        <div className="relative w-full h-full">
          <div className="absolute inset-0">
            <Image src={imgRectangle4775} alt="" fill className="object-cover" unoptimized />
          </div>
          <div className="absolute top-[185px] left-[44px] w-[371px]">
            <p className="font-semibold text-[30px] text-white leading-normal" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Join thousands of healthcare providers, volunteers, and citizens working together to create a faster, more efficient emergency response network.
            </p>
          </div>
          <div className="absolute top-[974px] left-1/2 -translate-x-1/2 w-[374px]">
            <p className="font-normal text-[20px] text-center text-white" style={{ fontFamily: 'Arial, sans-serif' }}>
              "Faster response. Safer communities."
            </p>
          </div>
          <div className="absolute left-[245px] top-[368px] w-[100px] h-[100px] relative">
            <Image src={imgRectangle4774} alt="" fill className="object-contain" unoptimized />
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="ml-[438px] min-h-screen flex items-center justify-center p-8">
        <div className="bg-white overflow-clip relative rounded-[20px] w-full max-w-[1200px] min-h-[800px] border border-gray-200">
          {/* Logo and Branding */}
          <div className="absolute left-[36px] top-[38px] flex items-center gap-3">
            <div className="relative w-[60px] h-[60px]">
              <Image
                src={imgGroup3361}
                alt="MedResponse Logo"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="font-bold text-[50px] leading-normal text-black font-[var(--font-poppins)]">
              MedResponse
            </p>
          </div>

          {/* Main Content */}
          <div className="absolute left-1/2 top-[288px] -translate-x-1/2 w-full max-w-[1100px] px-4">
            <p className="font-bold text-[36px] leading-[40px] text-[#101828] text-center mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>
              Select Your Role
            </p>
            <p className="font-normal text-[18px] leading-[28px] text-[#4a5565] text-center mb-12" style={{ fontFamily: 'Arial, sans-serif' }}>
              Choose how you want to contribute to the community
            </p>

            {/* Role Cards Container */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {/* Community User Card */}
              <div
                onClick={() => handleRoleSelect('community')}
                className={`relative rounded-[20px] w-[252px] h-[243px] cursor-pointer transition-all ${selectedRole === 'community'
                    ? 'bg-[#3156a7] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.25)]'
                    : 'bg-[#ebeaea]'
                  }`}
              >
                {selectedRole === 'community' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src={imgTeenyiconsTickCircleSolid}
                      alt="Selected"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                )}
                <div className="flex flex-col items-center pt-[53px] pb-4 px-4 h-full">
                  <div className="bg-[#dbeafe] rounded-full w-[54px] h-[54px] flex items-center justify-center mb-4">
                    <Image
                      src={imgIcon2}
                      alt="Community User Icon"
                      width={32}
                      height={32}
                      unoptimized
                    />
                  </div>
                  <h3 className={`font-bold text-[20px] leading-[28px] mb-2 text-center ${selectedRole === 'community' ? 'text-white' : 'text-[#101828]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Community User
                  </h3>
                  <p className={`text-[14px] leading-[20px] text-center px-2 ${selectedRole === 'community'
                      ? 'text-[rgba(255,255,255,0.75)]'
                      : 'text-[#4a5565]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Report incidents, get help, and stay informed about emergencies in your area
                  </p>
                </div>
              </div>

              {/* Volunteer Card */}
              <div
                onClick={() => handleRoleSelect('volunteer')}
                className={`relative rounded-[20px] w-[252px] h-[243px] cursor-pointer transition-all ${selectedRole === 'volunteer'
                    ? 'bg-[#3156a7] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.25)]'
                    : 'bg-[#ebeaea]'
                  }`}
              >
                {selectedRole === 'volunteer' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src={imgTeenyiconsTickCircleSolid}
                      alt="Selected"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                )}
                <div className="flex flex-col items-center pt-[53px] pb-4 px-4 h-full">
                  <div className="bg-[#dcfce7] rounded-full w-[54px] h-[54px] flex items-center justify-center mb-4">
                    <Image
                      src={imgIcon1}
                      alt="Volunteer Icon"
                      width={32}
                      height={32}
                      unoptimized
                    />
                  </div>
                  <h3 className={`font-bold text-[20px] leading-[28px] mb-2 text-center ${selectedRole === 'volunteer' ? 'text-white' : 'text-[#101828]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Volunteer
                  </h3>
                  <p className={`text-[14px] leading-[20px] text-center px-2 ${selectedRole === 'volunteer'
                      ? 'text-[rgba(255,255,255,0.75)]'
                      : 'text-[#4a5565]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Respond to incidents, assist community members, and coordinate relief efforts
                  </p>
                </div>
              </div>

              {/* Agency / Authority Card */}
              <div
                onClick={() => handleRoleSelect('agency')}
                className={`relative rounded-[20px] w-[252px] h-[243px] cursor-pointer transition-all ${selectedRole === 'agency'
                    ? 'bg-[#3156a7] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.25)]'
                    : 'bg-[#ebeaea]'
                  }`}
              >
                {selectedRole === 'agency' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src={imgTeenyiconsTickCircleSolid}
                      alt="Selected"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                )}
                <div className="flex flex-col items-center pt-[53px] pb-4 px-4 h-full">
                  <div className="bg-[#f3e8ff] rounded-full w-[54px] h-[54px] flex items-center justify-center mb-4">
                    <Image
                      src={imgIcon}
                      alt="Agency Icon"
                      width={32}
                      height={32}
                      unoptimized
                    />
                  </div>
                  <h3 className={`font-bold text-[20px] leading-[28px] mb-2 text-center ${selectedRole === 'agency' ? 'text-white' : 'text-[#101828]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Agency / Authority
                  </h3>
                  <p className={`text-[14px] leading-[20px] text-center px-2 ${selectedRole === 'agency'
                      ? 'text-[rgba(255,255,255,0.75)]'
                      : 'text-[#4a5565]'
                    }`} style={{ fontFamily: 'Arial, sans-serif' }}>
                    Manage resources, coordinate responses, and monitor crisis situations
                  </p>
                </div>
              </div>
            </div>

            {/* Email and Password Fields */}
            <div className="space-y-6 mb-8">
              <div>
                <p className="font-medium text-[16px] text-[rgba(0,0,0,0.6)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  EMAIL ADDRESS
                </p>
                <div className="bg-white border border-[rgba(0,0,0,0.1)] h-[54px] rounded-[24px] px-6 flex items-center">
                  <a href="mailto:salmanansari@company.com" className="font-normal text-[16px] text-black" style={{ fontFamily: 'Inter, sans-serif' }}>
                    salmanansari@company.com
                  </a>
                </div>
              </div>

              <div>
                <p className="font-medium text-[16px] text-[rgba(0,0,0,0.6)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  PASSWORD
                </p>
                <div className="bg-white border border-[rgba(0,0,0,0.1)] h-[54px] rounded-[24px] px-6 flex items-center">
                  <p className="font-normal text-[14px] text-black" style={{ fontFamily: 'Inter, sans-serif' }}>
                    *************
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 relative">
                  <div className="relative w-[24px] h-[24px]">
                    <Image src={imgEllipse7} alt="" fill className="object-contain" unoptimized />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[16px] h-[16px] relative">
                        <Image src={imgEllipse6} alt="" fill className="object-contain" unoptimized />
                      </div>
                    </div>
                  </div>
                  <p className="font-normal text-[14px] text-[rgba(0,0,0,0.6)]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Remember me
                  </p>
                </div>
                <p className="font-normal text-[14px] text-black cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Forgot Password?
                </p>
              </div>
            </div>

            {/* Get Started Button */}
            <div className="flex justify-center mb-8">
              <Link href="/dashboard">
                <button className="bg-[#338a9b] hover:bg-[#2a7280] text-white font-normal text-[20px] leading-normal px-8 py-[15px] rounded-[15px] transition-colors w-[236px] h-[60px] font-[var(--font-poppins)]">
                  Sign Up
                </button>
              </Link>
            </div>

            <p className="text-center font-medium text-[16px] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Already have an account? <Link href="/sign-in" className="text-[#36a592]">Sign in</Link>
            </p>

            <p className="text-center font-normal text-[16px] text-[#101828] mt-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Having troubles? <Link href="#" className="text-[#36a592] font-semibold">Get Help</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
