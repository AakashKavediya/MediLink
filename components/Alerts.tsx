'use client'

import Image from 'next/image'

const imgIcon = "https://www.figma.com/api/mcp/asset/6038a269-91c7-474e-8736-d2a7197d4846"
const imgIcon1 = "https://www.figma.com/api/mcp/asset/b9f180aa-8059-4dea-a871-212f2b95fb8c"
const imgIcon2 = "https://www.figma.com/api/mcp/asset/b1884aa5-090f-477f-9ae4-baa6836dc7a4"

export default function Alerts() {
  return (
    <div className="bg-white p-8 min-h-screen">
      <div className="mb-8">
        <h1 className="font-bold text-[30px] text-[#101828] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
          Alerts & Notifications
        </h1>
        <p className="font-normal text-[16px] text-[#6a7282]" style={{ fontFamily: 'Manrope, sans-serif' }}>
          Stay informed about emergencies and important updates
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-[#ebeff7] rounded-[10px] p-6 shadow-sm">
          <p className="font-normal text-[14px] text-[#6a7282] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Total Alerts
          </p>
          <p className="font-bold text-[30px] text-[#101828]" style={{ fontFamily: 'Manrope, sans-serif' }}>
            2
          </p>
        </div>
        <div className="bg-[#ebeff7] rounded-[10px] p-6 shadow-sm">
          <p className="font-normal text-[14px] text-[#6a7282] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Unread
          </p>
          <p className="font-bold text-[30px] text-[#2b7fff]" style={{ fontFamily: 'Manrope, sans-serif' }}>
            2
          </p>
        </div>
        <div className="bg-[#ebeff7] rounded-[10px] p-6 shadow-sm">
          <p className="font-normal text-[14px] text-[#6a7282] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Critical
          </p>
          <p className="font-bold text-[30px] text-[#fb2c36]" style={{ fontFamily: 'Manrope, sans-serif' }}>
            1
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Unread Alerts */}
        <div>
          <h2 className="font-bold text-[20px] text-[#101828] mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Unread Alerts
          </h2>
          <div className="space-y-4">
            {/* Critical Alert */}
            <div className="bg-[#fef2f2] border border-[#ffe2e2] rounded-[10px] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-[#ffe2e2] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
                  <div className="w-[24px] h-[24px] relative">
                    <Image src={imgIcon} alt="" fill className="object-contain" unoptimized />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-[16px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Critical Alert
                    </h3>
                    <div className="bg-[#6ee196] rounded-[4px] px-2 py-1">
                      <span className="font-normal text-[12px] text-white" style={{ fontFamily: 'Arial, sans-serif' }}>
                        New
                      </span>
                    </div>
                  </div>
                  <p className="font-normal text-[16px] text-[#364153] mb-2" style={{ fontFamily: 'Arial, sans-serif' }}>
                    Major fire incident in Sector 18
                  </p>
                  <div className="flex items-center gap-2 text-[14px] text-[#6a7282]" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <div className="w-[16px] h-[16px] relative">
                      <Image src={imgIcon} alt="" fill className="object-contain" unoptimized />
                    </div>
                    <span>1/12/2026, 11:50:10 AM</span>
                  </div>
                </div>
                <button className="w-[36px] h-[36px] rounded-[10px] flex items-center justify-center">
                  <div className="w-[20px] h-[20px] relative">
                    <Image src={imgIcon1} alt="" fill className="object-contain" unoptimized />
                  </div>
                </button>
              </div>
            </div>

            {/* Warning Alert */}
            <div className="bg-[#fffbeb] border border-[#fef3c6] rounded-[10px] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-[#fef3c6] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
                  <div className="w-[24px] h-[24px] relative">
                    <Image src={imgIcon2} alt="" fill className="object-contain" unoptimized />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-[16px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Warning
                    </h3>
                    <div className="bg-[#6ee196] rounded-[4px] px-2 py-1">
                      <span className="font-normal text-[12px] text-white" style={{ fontFamily: 'Arial, sans-serif' }}>
                        New
                      </span>
                    </div>
                  </div>
                  <p className="font-normal text-[16px] text-[#364153] mb-2" style={{ fontFamily: 'Arial, sans-serif' }}>
                    Heavy traffic on NH-24
                  </p>
                  <div className="flex items-center gap-2 text-[14px] text-[#6a7282]" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <div className="w-[16px] h-[16px] relative">
                      <Image src={imgIcon} alt="" fill className="object-contain" unoptimized />
                    </div>
                    <span>1/12/2026, 11:50:10 AM</span>
                  </div>
                </div>
                <button className="w-[36px] h-[36px] rounded-[10px] flex items-center justify-center">
                  <div className="w-[20px] h-[20px] relative">
                    <Image src={imgIcon1} alt="" fill className="object-contain" unoptimized />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Incident Status */}
        <div>
          <h2 className="font-bold text-[24px] text-[#101828] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Incident Status
          </h2>
          <p className="font-normal text-[14px] text-[#4a5565] mb-6" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Track your reported incident
          </p>

          <div className="bg-white rounded-[14px] p-6 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="font-normal text-[14px] text-[#4a5565] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Incident ID
                </p>
                <p className="font-bold text-[18px] text-[#101828]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  #INC-2026-0045
                </p>
              </div>
              <div className="bg-[#f5cd7f] rounded-full px-4 py-2">
                <span className="font-normal text-[14px] text-[#ca3500]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  In Progress
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4 mb-6">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="bg-[#00c950] rounded-full w-[40px] h-[40px] flex items-center justify-center mb-2">
                    <div className="w-[24px] h-[24px] relative">
                      <Image src={imgIcon1} alt="" fill className="object-contain" unoptimized />
                    </div>
                  </div>
                  <div className="bg-[#00c950] w-[2px] flex-1"></div>
                </div>
                <div className="flex-1">
                  <p className="font-normal text-[16px] text-[#101828] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Reported
                  </p>
                  <p className="font-normal text-[14px] text-[#4a5565]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Today at 2:45 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="bg-[#00c950] opacity-57 rounded-full w-[40px] h-[40px] flex items-center justify-center mb-2">
                    <div className="w-[24px] h-[24px] relative">
                      <Image src={imgIcon2} alt="" fill className="object-contain" unoptimized />
                    </div>
                  </div>
                  <div className="bg-[#d1d5dc] w-[2px] flex-1"></div>
                </div>
                <div className="flex-1">
                  <p className="font-normal text-[16px] text-[#101828] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    In Progress
                  </p>
                  <p className="font-normal text-[14px] text-[#4a5565] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Responder assigned - Arriving in 8 min
                  </p>
                  <p className="font-normal text-[14px] text-[#155dfc]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Volunteer: Sarah Johnson
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#d1d5dc] rounded-full w-[40px] h-[40px] flex items-center justify-center">
                  <div className="w-[24px] h-[24px] relative">
                    <Image src={imgIcon1} alt="" fill className="object-contain" unoptimized />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-normal text-[16px] text-[#99a1af] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Resolved
                  </p>
                  <p className="font-normal text-[14px] text-[#6a7282]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Awaiting completion
                  </p>
                </div>
              </div>
            </div>

            {/* Response Time Info */}
            <div className="bg-[#eff6ff] rounded-[10px] p-4">
              <p className="font-bold text-[14px] text-[#1c398e] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Estimated Response Time: 8 Minutes
              </p>
              <p className="font-normal text-[14px] text-[#193cb8]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                A volunteer responder is on their way to your location. Please stay safe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
