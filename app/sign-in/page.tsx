'use client'

import Image from 'next/image'
import Link from 'next/link'

const imgRectangle2 = "https://www.figma.com/api/mcp/asset/b7a3886f-e7a7-4d47-aaee-613d91314931"
const imgGroup3363 = "https://www.figma.com/api/mcp/asset/642fbcca-2c9c-4b35-a301-e7ae491356f6"
const imgEllipse8 = "https://www.figma.com/api/mcp/asset/4fea8768-e89e-4a22-bfe8-c97e81831c58"
const imgEllipse9 = "https://www.figma.com/api/mcp/asset/f0ef500b-2426-4ec8-ac38-add8842a27a5"

export default function SignIn() {
  return (
    <div className="bg-white relative min-h-screen w-full">
      <div className="absolute bg-[#338a9b] h-full left-0 top-0 w-[455px]">
        <div className="relative w-full h-full">
          <div className="absolute inset-[2.83%_94.1%_92.09%_2.29%]">
            <Image src={imgRectangle2} alt="" fill className="object-contain" unoptimized />
          </div>
          <p className="absolute font-bold text-[42px] text-center text-white top-[27px] left-1/2 -translate-x-1/2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            MedResponse
          </p>
          <div className="absolute inset-[3.95%_94.89%_93.35%_3.18%]">
            <div className="relative w-full h-full">
              <Image src={imgGroup3363} alt="" fill className="object-contain" unoptimized />
            </div>
          </div>
          <div className="absolute top-[198px] left-[33px] w-[390px]">
            <p className="font-semibold text-[30px] text-white leading-normal" style={{ fontFamily: 'Manrope, sans-serif' }}>
              You're part of a network working together to respond faster, share accurate information, and protect lives in real time.
            </p>
          </div>
          <p className="absolute font-normal text-[20px] text-center text-white top-[970px] left-1/2 -translate-x-1/2 w-[374px]" style={{ fontFamily: 'Arial, sans-serif' }}>
            "Faster response. Safer communities."
          </p>
        </div>
      </div>

      <div className="ml-[455px] min-h-screen flex items-center justify-center p-8">
        <div className="w-full max-w-[830px]">
          <p className="font-bold text-[36px] text-black text-center mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>
            Welcome back
          </p>
          <p className="font-normal text-[18px] text-black text-center mb-12" style={{ fontFamily: 'Arial, sans-serif' }}>
            Sign in to access your dashboard
          </p>

          <div className="space-y-6">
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
              <div className="flex items-center gap-2">
                <div className="relative w-[24px] h-[24px]">
                  <Image src={imgEllipse8} alt="" fill className="object-contain" unoptimized />
                </div>
                <div className="absolute left-[516px] w-[16px] h-[16px] relative">
                  <Image src={imgEllipse9} alt="" fill className="object-contain" unoptimized />
                </div>
                <p className="font-normal text-[14px] text-[rgba(0,0,0,0.6)]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Remember me
                </p>
              </div>
              <p className="font-normal text-[14px] text-black cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                Forgot Password?
              </p>
            </div>

            <Link href="/dashboard">
              <button className="bg-[#338a9b] hover:bg-[#2a7280] text-white font-medium text-[20px] px-8 py-3 rounded-[15px] transition-colors w-full h-[60px]">
                Sign In
              </button>
            </Link>

            <p className="text-center font-medium text-[16px] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Don't have an account? <Link href="/sign-up" className="text-[#36a592]">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
