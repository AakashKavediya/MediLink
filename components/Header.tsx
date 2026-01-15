'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const imgGroup = "https://www.figma.com/api/mcp/asset/9d4acc0a-82e4-4a5a-a57e-dae2de373b3d"

export default function Header() {
  const pathname = usePathname()

  // Hide on dashboard as requested
  if (pathname === '/dashboard') return null

  return (
    <div className="absolute top-[43px] right-[36px] z-10">
      <Link href="/report-emergency">
        <button className="bg-[#db3f4d] hover:bg-[#c02e3a] text-white font-semibold text-[18px] px-6 py-3 rounded-[15px] transition-colors flex items-center gap-2 shadow-sm hover:shadow-md">
          <div className="w-[24px] h-[24px] relative">
            <Image src={imgGroup} alt="" fill className="object-contain" unoptimized />
          </div>
          Report Emergency
        </button>
      </Link>
    </div>
  )
}
