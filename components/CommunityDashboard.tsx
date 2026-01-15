'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

// Image URLs from Figma
const imgMaterialSymbolsEmergencyHomeOutline = "https://www.figma.com/api/mcp/asset/fa51212b-6c69-4b9e-b9a1-ead7e33a49de"
const imgSiAlertLine = "https://www.figma.com/api/mcp/asset/c70befac-68f9-46ed-b70f-cba6d284fdff"
const imgVector = "https://www.figma.com/api/mcp/asset/27af7915-a248-430e-824e-39c14ee9be3f"
const imgBasilClockOutline = "https://www.figma.com/api/mcp/asset/616e10f8-f76a-4c3f-8563-70e7cf99df46"
const imgBasilClockOutline1 = "https://www.figma.com/api/mcp/asset/a4f85722-1731-4b33-bd7c-314998484071"
const imgOcticonPerson24 = "https://www.figma.com/api/mcp/asset/7c668ee7-4a0c-4585-a7e5-1bd197e600d0"
const imgOcticonPerson25 = "https://www.figma.com/api/mcp/asset/dd1adbe0-3c0a-4568-87c2-8e72c8cf2d38"
const imgBasilClockOutline2 = "https://www.figma.com/api/mcp/asset/ada0ceb4-3a7b-4ebf-a3e6-6a9831179d29"

// Mock data generator
// Mock data generator
const generateMockData = (timeFilter: string, alertType: string, staticMode = false) => {
  const baseData = {
    activeIncidents: 10,
    criticalAlerts: 3,
    myReports: 15,
    avgResponseTime: 5.5
  };

  if (staticMode) return baseData;

  // Simulate data changes based on filters
  switch (timeFilter) {
    case 'today':
      return {
        ...baseData,
        activeIncidents: Math.floor(Math.random() * 5) + 8,
        criticalAlerts: Math.floor(Math.random() * 2) + 2,
        myReports: Math.floor(Math.random() * 5) + 12,
        avgResponseTime: 4.8 + Math.random() * 1.5
      };
    case 'week':
      return {
        ...baseData,
        activeIncidents: Math.floor(Math.random() * 10) + 15,
        criticalAlerts: Math.floor(Math.random() * 4) + 4,
        myReports: Math.floor(Math.random() * 10) + 20,
        avgResponseTime: 6.2 + Math.random() * 2
      };
    case 'month':
      return {
        ...baseData,
        activeIncidents: Math.floor(Math.random() * 20) + 30,
        criticalAlerts: Math.floor(Math.random() * 8) + 8,
        myReports: Math.floor(Math.random() * 20) + 40,
        avgResponseTime: 8.5 + Math.random() * 3
      };
    default:
      return baseData;
  }
};

// AI Analysis generator
const generateAIAnalysis = (timeFilter: string, alertType: string) => {
  const trends = [
    "Incident frequency is increasing by 12% compared to last period",
    "Response times have improved by 8% in your area",
    "Medical emergencies account for 65% of recent incidents",
    "Peak incident hours: 8-10 AM and 5-7 PM",
    "Volunteer availability is highest on weekends",
    "Most common incident type: Traffic accidents (42%)",
    "Average resolution time: 45 minutes",
    "Critical incidents have decreased by 15% this month"
  ];

  const recommendations = [
    "Consider deploying additional volunteers to the downtown area",
    "Hospital wait times are currently below average",
    "Weather conditions may increase accident rates by 20%",
    "Suggest checking ambulance availability before dispatch",
    "Nearby communities report similar incident patterns",
    "Response efficiency can be improved by 15% with better routing"
  ];

  const stats = {
    riskScore: Math.floor(Math.random() * 30) + 50, // 50-80
    predictionAccuracy: Math.floor(Math.random() * 15) + 80, // 80-95
    improvementRate: Math.floor(Math.random() * 20) + 5, // 5-25
    resourceUtilization: Math.floor(Math.random() * 40) + 60 // 60-100
  };

  return {
    trend: trends[Math.floor(Math.random() * trends.length)],
    recommendation: recommendations[Math.floor(Math.random() * recommendations.length)],
    stats,
    analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
};

// Dropdown Component
interface DropdownProps {
  options: { label: string; value: string }[]
  onSelect: (value: string) => void
  placeholder?: string
  className?: string
}

function Dropdown({ options, onSelect, placeholder = "Select", className = "" }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (option: { label: string; value: string }) => {
    setSelected(option.label)
    onSelect(option.value)
    setIsOpen(false)
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded-2xl hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3156a7]/20 shadow-sm"
      >
        <span className={selected ? "text-black" : "text-gray-500"}>
          {selected || placeholder}
        </span>
        <svg
          className={`w-4 h-4 ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option)}
              className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 transition-colors duration-150 focus:outline-none focus:bg-gray-50"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function CommunityDashboard() {
  const [timeFilter, setTimeFilter] = useState('today')
  const [alertType, setAlertType] = useState('all')
  const [showAI, setShowAI] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [dashboardData, setDashboardData] = useState(generateMockData('today', 'all', true))
  const [aiAnalysis, setAiAnalysis] = useState<any>(null)

  const timeOptions = [
    { label: 'Today', value: 'today' },
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'All Time', value: 'all' }
  ]

  const alertOptions = [
    { label: 'All Alerts', value: 'all' },
    { label: 'Critical Only', value: 'critical' },
    { label: 'Medical', value: 'medical' },
    { label: 'Natural Disasters', value: 'disaster' },
    { label: 'Traffic Incidents', value: 'traffic' },
    { label: 'Fire Hazards', value: 'fire' }
  ]

  // Simulate AI analysis
  const runAIAnalysis = () => {
    setIsAnalyzing(true)
    setShowAI(true)

    // Simulate API call delay
    setTimeout(() => {
      const analysis = generateAIAnalysis(timeFilter, alertType)
      setAiAnalysis(analysis)
      setIsAnalyzing(false)

      // Update dashboard with "analyzed" data
      const newData = generateMockData(timeFilter, alertType)
      setDashboardData(newData)
    }, 1500)
  }

  // Update data when filters change
  useEffect(() => {
    const newData = generateMockData(timeFilter, alertType)
    setDashboardData(newData)
  }, [timeFilter, alertType])

  return (
    <div className="bg-white p-6 md:p-8 min-h-screen">
      {/* Header with Filter */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="font-semibold text-2xl md:text-[32px] text-black mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Community Dashboard
            </h1>
            <div className="flex items-center gap-2">
              <p className="font-normal text-base md:text-[20px] text-gray-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Welcome back, User
              </p>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                {dashboardData.activeIncidents < 15 ? 'Low Risk' : 'High Alert'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Dropdown
              options={timeOptions}
              onSelect={setTimeFilter}
              placeholder="Time Filter"
              className="w-full sm:w-40"
            />
            <Dropdown
              options={alertOptions}
              onSelect={setAlertType}
              placeholder="Alert Type"
              className="w-full sm:w-40"
            />
          </div>
        </div>

        {/* Filter Summary */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Showing data for:</span>
          <span className="font-medium text-[#3156a7]">
            {timeOptions.find(t => t.value === timeFilter)?.label}
          </span>
          <span>•</span>
          <span className="font-medium text-[#3156a7]">
            {alertOptions.find(a => a.value === alertType)?.label}
          </span>
        </div>
      </div>

      {/* AI Analysis Panel */}
      {showAI && (
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-100 shadow-sm animate-fadeIn">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">AI</span>
                </div>
                <h3 className="font-semibold text-lg text-gray-800">AI Analysis Results</h3>
              </div>
              <p className="text-sm text-gray-600">Analyzed at {aiAnalysis?.analyzedAt || '--:--'}</p>
            </div>
            <button
              onClick={() => setShowAI(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {isAnalyzing ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-600">Analyzing community data patterns...</p>
              <p className="text-sm text-gray-500 mt-1">This may take a few seconds</p>
            </div>
          ) : aiAnalysis && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <div className="bg-white rounded-xl p-3 border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Risk Score</p>
                  <div className="flex items-center gap-2">
                    <div className={`text-lg font-bold ${aiAnalysis.stats.riskScore < 60 ? 'text-green-600' :
                        aiAnalysis.stats.riskScore < 70 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                      {aiAnalysis.stats.riskScore}/100
                    </div>
                    <span className={`text-xs ${aiAnalysis.stats.riskScore < 60 ? 'text-green-500' : 'text-amber-500'}`}>
                      {aiAnalysis.stats.riskScore < 60 ? 'Low' : 'Moderate'}
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-3 border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Prediction Accuracy</p>
                  <p className="text-lg font-bold text-blue-600">{aiAnalysis.stats.predictionAccuracy}%</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Improvement Rate</p>
                  <p className="text-lg font-bold text-green-600">+{aiAnalysis.stats.improvementRate}%</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Resource Utilization</p>
                  <p className="text-lg font-bold text-cyan-600">{aiAnalysis.stats.resourceUtilization}%</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <p className="font-medium text-gray-700 mb-1">📈 Key Trend</p>
                  <p className="text-gray-600">{aiAnalysis.trend}</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <p className="font-medium text-gray-700 mb-1">💡 Recommendation</p>
                  <p className="text-gray-600">{aiAnalysis.recommendation}</p>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-[#f5cd7f] to-[#f8d99a] h-[70px] rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer active:scale-[0.99]">
          <div>
            <p className="font-medium text-sm text-gray-700 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Active Incidents
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-bold text-xl text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {dashboardData.activeIncidents}
              </p>
              <span className={`text-xs font-medium ${dashboardData.activeIncidents > 12 ? 'text-red-600' : 'text-green-600'}`}>
                {dashboardData.activeIncidents > 12 ? '↑ High' : '↓ Low'}
              </span>
            </div>
          </div>
          <div className="w-8 h-8 relative">
            <Image src={imgSiAlertLine} alt="Active Incidents" fill className="object-contain" unoptimized />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[rgba(219,63,77,0.6)] to-[rgba(219,63,77,0.3)] h-[70px] rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer active:scale-[0.99]">
          <div>
            <p className="font-medium text-sm text-gray-700 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Critical Alerts
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-bold text-xl text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {dashboardData.criticalAlerts}
              </p>
              <span className="text-xs font-medium text-red-600">
                {dashboardData.criticalAlerts > 2 ? '⚠️ Urgent' : '✓ Stable'}
              </span>
            </div>
          </div>
          <div className="w-8 h-8 relative">
            <Image src={imgMaterialSymbolsEmergencyHomeOutline} alt="Critical Alerts" fill className="object-contain" unoptimized />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#6ee196] to-[#8fe7aa] h-[70px] rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer active:scale-[0.99]">
          <div>
            <p className="font-medium text-sm text-gray-700 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              My Reports
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-bold text-xl text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {dashboardData.myReports}
              </p>
              <span className="text-xs font-medium text-blue-600">
                +{Math.floor(dashboardData.myReports * 0.15)} this period
              </span>
            </div>
          </div>
          <div className="w-8 h-8 relative">
            <Image src={imgVector} alt="My Reports" fill className="object-contain" unoptimized />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#a4e6f5] to-[#b8ebf7] h-[70px] rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer active:scale-[0.99]">
          <div>
            <p className="font-medium text-sm text-gray-700 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Avg Response Time
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-bold text-xl text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {dashboardData.avgResponseTime.toFixed(1)} Mins
              </p>
              <span className={`text-xs font-medium ${dashboardData.avgResponseTime < 6 ? 'text-green-600' : 'text-amber-600'}`}>
                {dashboardData.avgResponseTime < 6 ? '✓ Fast' : '⚠️ Slow'}
              </span>
            </div>
          </div>
          <div className="w-8 h-8 relative">
            <Image src={imgBasilClockOutline} alt="Response Time" fill className="object-contain" unoptimized />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <p className="font-medium text-lg text-black mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Quick Actions
        </p>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 flex flex-wrap items-center gap-3 shadow-sm">
          <button className="bg-gradient-to-r from-[#3156a7] to-[#4a6bc2] text-white font-medium text-sm px-6 py-3 rounded-2xl shadow-md hover:shadow-lg hover:from-[#2a4a94] hover:to-[#3d5db0] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3156a7]/30">
            View Live Map
          </button>
          <button className="bg-white text-black font-medium text-sm px-6 py-3 rounded-2xl shadow-sm hover:shadow-md hover:bg-gray-50 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 border border-gray-200">
            Call Ambulance
          </button>
          <button className="bg-white text-black font-medium text-sm px-6 py-3 rounded-2xl shadow-sm hover:shadow-md hover:bg-gray-50 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 border border-gray-200">
            Hospital Status
          </button>
          <button
            onClick={runAIAnalysis}
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-[#6ee196] to-[#7ae3a2] text-black font-medium text-sm px-6 py-3 rounded-2xl shadow-sm hover:shadow-md hover:from-[#5cd88a] hover:to-[#6cdf97] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#6ee196]/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                Analyzing...
              </>
            ) : (
              <>
                <span>🤖</span>
                AI Assistant
              </>
            )}
          </button>
        </div>
      </div>

      {/* Data Summary */}
      <div className="mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-200">
        <div className="flex justify-between items-center mb-3">
          <p className="font-medium text-gray-700">Data Summary for Selected Filters</p>
          <span className="text-xs text-gray-500">
            Updated just now
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <p className="text-xs text-gray-500">Incident Trend</p>
            <p className="text-sm font-medium text-gray-800">
              {dashboardData.activeIncidents > 12 ? 'Increasing' : 'Decreasing'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Severity Index</p>
            <p className="text-sm font-medium text-gray-800">
              {dashboardData.criticalAlerts > 3 ? 'High' : 'Medium'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Coverage Area</p>
            <p className="text-sm font-medium text-gray-800">8.2 km²</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Volunteers Active</p>
            <p className="text-sm font-medium text-gray-800">
              {Math.floor(dashboardData.activeIncidents * 1.5)}/50
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <p className="font-semibold text-base text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Recent Alerts
            </p>
            <span className="bg-[#db3f4d]/10 text-[#db3f4d] text-xs font-medium px-3 py-1 rounded-full">
              {dashboardData.criticalAlerts} New
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                text: 'Accident at GB Road, Panjim',
                time: '2 min ago',
                urgent: true,
                type: 'Traffic',
                severity: 'High'
              },
              {
                text: 'Ambulance dispatched to your area',
                time: '15 min ago',
                urgent: false,
                type: 'Medical',
                severity: 'Medium'
              },
              {
                text: 'ICU beds available at City General',
                time: '1 hour ago',
                urgent: false,
                type: 'Hospital',
                severity: 'Low'
              }
            ].map((alert, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl border transition-all duration-200 hover:shadow-sm cursor-pointer ${alert.urgent
                    ? 'bg-red-50 border-red-200 hover:bg-red-100'
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <p className={`font-normal text-sm ${alert.urgent ? 'text-red-700' : 'text-gray-700'}`}>
                    {alert.text}
                  </p>
                  <p className="font-light text-xs text-gray-500">
                    {alert.time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-lg">
                    {alert.type}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-lg ${alert.severity === 'High' ? 'bg-red-100 text-red-700' :
                      alert.severity === 'Medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-green-100 text-green-700'
                    }`}>
                    {alert.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Recent Reports */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="font-medium text-lg text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
              My Recent Reports
            </p>
            <div className="text-sm text-gray-500">
              Total: {dashboardData.myReports}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#ebeff7] to-white rounded-2xl p-5 border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm text-[#3156a7] bg-[#3156a7]/10 px-2 py-1 rounded-lg">
                    INC-100{dashboardData.myReports % 10}
                  </span>
                  <span className="font-medium text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                    Natural Disaster
                  </span>
                </div>
                <p className="font-semibold text-sm text-black mb-2">
                  Landslide near Kalsubai Mountain
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-4">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Igatpuri
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 relative">
                  <Image src={imgBasilClockOutline1} alt="Time" fill className="object-contain" unoptimized />
                </div>
                11:12:23 AM
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 relative">
                  <Image src={imgOcticonPerson24} alt="Person" fill className="object-contain" unoptimized />
                </div>
                Volunteer {dashboardData.myReports % 10}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <div className="bg-gradient-to-r from-[#6ee196]/20 to-[#6ee196]/10 border border-[#6ee196]/30 rounded-xl px-3 py-1">
                <p className="font-medium text-xs text-gray-700">
                  {dashboardData.myReports > 10 ? 'In Progress' : 'Resolved'}
                </p>
              </div>
              <button className="text-xs text-[#3156a7] font-medium hover:text-[#2a4a94] transition-colors">
                View Details →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Active Incidents */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <p className="font-medium text-lg text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Nearby Active Incidents
          </p>
          <div className="text-sm text-gray-500">
            Showing {Math.min(2, dashboardData.activeIncidents)} of {dashboardData.activeIncidents}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              id: `INC-100${dashboardData.activeIncidents + 1}`,
              type: 'Medical Emergency',
              title: 'Emergency Incident at Birminghum Palace',
              location: 'Birminghum Palace',
              time: '10:12:22 AM',
              volunteer: 'Volunteer 3',
              priority: dashboardData.criticalAlerts > 2 ? 'high' : 'low',
              status: 'Reported'
            },
            {
              id: `INC-100${dashboardData.activeIncidents + 2}`,
              type: 'Natural Disaster',
              title: 'Landslide near Kalsubai Mountain',
              location: 'Igatpuri',
              time: '11:12:23 AM',
              volunteer: 'Volunteer 8',
              priority: 'medium',
              status: dashboardData.avgResponseTime < 6 ? 'Resolved' : 'In Progress'
            }
          ].map((incident, index) => (
            <div
              key={index}
              className={`rounded-2xl p-5 transition-all duration-300 hover:shadow-md cursor-pointer ${index === 0
                  ? 'bg-gradient-to-br from-[#3156a7]/10 to-white'
                  : 'bg-gradient-to-br from-[#ebeff7] to-white'
                } border ${index === 0 ? 'border-[#3156a7]/20' : 'border-gray-200'}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-sm text-black">{incident.id}</span>
                    <span className="font-medium text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                      {incident.type}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-black mb-2">{incident.title}</p>
                </div>
                <div className={`rounded-xl px-3 py-1 ${incident.priority === 'high' ? 'bg-red-100 text-red-700' :
                    incident.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-green-100 text-green-700'
                  }`}>
                  <p className="font-semibold text-xs uppercase">{incident.priority}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-4">
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {incident.location}
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-3 h-3 relative">
                    <Image src={index === 0 ? imgBasilClockOutline2 : imgBasilClockOutline1} alt="Time" fill className="object-contain" unoptimized />
                  </div>
                  {incident.time}
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-3 h-3 relative">
                    <Image src={index === 0 ? imgOcticonPerson25 : imgOcticonPerson24} alt="Person" fill className="object-contain" unoptimized />
                  </div>
                  {incident.volunteer}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <div className={`rounded-xl px-3 py-1 ${incident.status === 'Reported'
                    ? 'bg-gradient-to-r from-[#3156a7]/20 to-[#3156a7]/10 border border-[#3156a7]/30'
                    : 'bg-gradient-to-r from-[#6ee196]/20 to-[#6ee196]/10 border border-[#6ee196]/30'
                  }`}>
                  <p className="font-medium text-xs text-gray-700">{incident.status}</p>
                </div>
                <button className="text-xs text-[#3156a7] font-medium hover:text-[#2a4a94] transition-colors">
                  Track Status →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}