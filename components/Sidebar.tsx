'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  FiHome,
  FiAlertTriangle,
  FiMap,
  FiActivity,
  FiTruck,
  FiMessageSquare,
  FiBell,
  FiUser,
  FiLogOut,
  FiHelpCircle,
  FiBarChart2,
  FiShield
} from 'react-icons/fi'

interface SidebarProps {
  activeItem?: string
}

export default function Sidebar({ activeItem }: SidebarProps) {
  const pathname = usePathname()

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/report-emergency', label: 'Report Emergency', icon: FiAlertTriangle },
    { path: '/live-map', label: 'Live Map', icon: FiMap },
    { path: '/hospital-status', label: 'Hospital Status', icon: FiActivity },
    { path: '/ambulance', label: 'Ambulance', icon: FiTruck },
    { path: '/ai-assistance', label: 'AI Assistance', icon: FiMessageSquare },
    { path: '/alerts', label: 'Alerts', icon: FiBell },
  ]

  const isActive = (path: string) => {
    if (path === '/dashboard') return pathname === '/dashboard' || pathname === '/'
    return pathname?.startsWith(path)
  }

  return (
    <div className="bg-[#3156A7] h-screen fixed left-0 top-0 w-64 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-[#2A4A94]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <FiShield className="w-6 h-6 text-[#3156A7]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">MedResponse</h1>
            <p className="text-xs text-[#A0B6E8]">Emergency Response</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const active = isActive(item.path)
            const Icon = item.icon

            return (
              <Link key={item.path} href={item.path}>
                <div className={`
                  flex items-center px-4 py-3 rounded-lg
                  transition-all duration-200
                  ${active
                    ? 'bg-white/10 text-white'
                    : 'text-[#A0B6E8] hover:bg-white/5 hover:text-white'
                  }
                `}>
                  <Icon className={`w-5 h-5 mr-3 ${active ? 'text-white' : 'text-[#A0B6E8]'}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#2A4A94]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <FiUser className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-white font-medium">Admin</p>
              <p className="text-xs text-[#A0B6E8]">Online</p>
            </div>
          </div>
          <Link href="/sign-up">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Sign Out">
              <FiLogOut className="w-4 h-4 text-white" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}