'use client'

import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false })

// Only import Leaflet CSS
import 'leaflet/dist/leaflet.css'

// Icons
const iconMedical = "https://i.pinimg.com/736x/fa/7d/80/fa7d80088efacdcf1037048918c515c0.jpg"
const iconIncidents = "https://i.pinimg.com/736x/5d/d1/9d/5dd19d9bf629c89d187042a8c28e33e1.jpg"
const iconResponseTime = "https://i.pinimg.com/736x/ee/77/b7/ee77b750511aefb10093105207d69eb1.jpg"
const iconAlert = "https://i.pinimg.com/736x/34/aa/28/34aa287d7d805fff530e4e0de6c7482d.jpg"
const iconLayers = "https://i.pinimg.com/736x/7f/95/dc/7f95dc8da07dc1f160e617f16afcb841.jpg"

type Incident = {
  id: string
  type: 'medical' | 'fire' | 'accident' | 'crime' | 'natural'
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  position: [number, number]
  location: string
  title: string
  description: string
  time: string
  status: 'active' | 'responding' | 'resolved'
  responders: number
  eta: string
  updatedAt: number
}

type Resource = {
  id: string
  type: 'ambulance' | 'fire_truck' | 'police' | 'rescue'
  status: 'available' | 'en_route' | 'busy'
  position: [number, number]
}

const severityColor: Record<string, string> = {
  Low: '#10B981',
  Medium: '#F59E0B',
  High: '#F97316',
  Critical: '#EF4444',
}

const statusColor: Record<string, string> = {
  active: '#EF4444',
  responding: '#3B82F6',
  resolved: '#10B981',
}

// Only show layers that currently have working data/views
const layers = ['Incidents', 'Resources']

export default function LiveMap() {
  const [activeLayer, setActiveLayer] = useState('Incidents')
  const [leafletL, setLeafletL] = useState<typeof import('leaflet') | null>(null)

  // Import Leaflet dynamically on client side
  useEffect(() => {
    import('leaflet').then((L) => {
      setLeafletL(L)
    })
  }, [])

  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: 'INC-001',
      type: 'medical',
      severity: 'Critical',
      position: [19.076, 72.8777],
      location: 'Malad East, Mumbai',
      title: 'Cardiac Emergency',
      description: 'Patient experiencing severe chest pain and difficulty breathing',
      time: '2 min ago',
      status: 'active',
      responders: 3,
      eta: '5 min',
      updatedAt: 1705234567890
    },
    {
      id: 'INC-002',
      type: 'fire',
      severity: 'High',
      position: [19.0896, 72.8656],
      location: 'Andheri West, Mumbai',
      title: 'Building Fire',
      description: 'Commercial building fire, multiple people trapped',
      time: '5 min ago',
      status: 'responding',
      responders: 5,
      eta: '3 min',
      updatedAt: 1705234567890
    },
    {
      id: 'INC-003',
      type: 'accident',
      severity: 'Medium',
      position: [19.072, 72.882],
      location: 'Goregaon East, Mumbai',
      title: 'Traffic Accident',
      description: 'Two-vehicle collision, minor injuries reported',
      time: '10 min ago',
      status: 'responding',
      responders: 2,
      eta: '7 min',
      updatedAt: 1705234567890
    },
    {
      id: 'INC-004',
      type: 'crime',
      severity: 'Low',
      position: [19.082, 72.872],
      location: 'Kandivali East, Mumbai',
      title: 'Suspicious Activity',
      description: 'Report of suspicious package near residential area',
      time: '15 min ago',
      status: 'active',
      responders: 1,
      eta: '12 min',
      updatedAt: 1705234567890
    }
  ])

  const [resources, setResources] = useState<Resource[]>([
    { id: 'AMB-001', type: 'ambulance', status: 'en_route', position: [19.078, 72.875] },
    { id: 'AMB-002', type: 'ambulance', status: 'available', position: [19.095, 72.860] },
    { id: 'FT-001', type: 'fire_truck', status: 'en_route', position: [19.086, 72.868] },
    { id: 'POL-001', type: 'police', status: 'available', position: [19.080, 72.870] },
    { id: 'RES-001', type: 'rescue', status: 'available', position: [19.085, 72.882] }
  ])

  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(incidents[0])
  const [activeIncidents, setActiveIncidents] = useState(4)
  const [avgResponseTime, setAvgResponseTime] = useState(5.2)
  const [isLoading, setIsLoading] = useState(false)
  const [showMobilePanel, setShowMobilePanel] = useState(false)

  const mapRef = useRef<any>(null)

  // Custom icon creator function
  const createIncidentIcon = (severity: string, isPulsing = false) => {
    const color = severityColor[severity] || '#000'
    const size = 32

    if (!leafletL) return undefined

    return leafletL.divIcon({
      html: `
        <div style="
          position: relative;
          width: ${size}px;
          height: ${size}px;
        ">
          ${isPulsing ? `
            <div style="
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 48px;
              height: 48px;
              background: ${color}20;
              border-radius: 50%;
              animation: pulse 2s infinite;
            "></div>
          ` : ''}
          <div style="
            position: relative;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 14px;
            z-index: 10;
            cursor: pointer;
          ">
            ${severity === 'Critical' ? '🚨' :
          severity === 'High' ? '⚠️' :
            severity === 'Medium' ? '⚠️' : 'ℹ️'}
          </div>
        </div>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      className: 'incident-marker'
    })
  }

  const createResourceIcon = (type: string, status: string) => {
    const color = status === 'available' ? '#10B981' : status === 'en_route' ? '#3B82F6' : '#EF4444'
    const icon = {
      ambulance: '🚑',
      fire_truck: '🚒',
      police: '🚓',
      rescue: '🛟'
    }[type] || '📍'

    if (!leafletL) return undefined

    return leafletL.divIcon({
      html: `
        <div style="
          width: 36px;
          height: 36px;
          background: ${color};
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          cursor: pointer;
          animation: ${status === 'en_route' ? 'pulse 1.5s infinite' : 'none'};
        ">
          ${icon}
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      className: 'resource-marker'
    })
  }

  // Simulate live updates
  const simulateLiveUpdate = () => {
    setIsLoading(true)

    // Update incidents randomly
    setIncidents(prev => prev.map(incident => {
      if (incident.status === 'active' && Math.random() > 0.7) {
        return {
          ...incident,
          status: 'responding',
          updatedAt: Date.now(),
          responders: incident.responders + 1,
          eta: Math.max(1, parseInt(incident.eta) - 1) + ' min'
        }
      }
      if (incident.status === 'responding' && Math.random() > 0.8) {
        return {
          ...incident,
          status: 'resolved',
          updatedAt: Date.now(),
          eta: 'Arrived'
        }
      }
      return incident
    }))

    // Update resources movement
    setResources(prev => prev.map(resource => {
      if (resource.status === 'en_route') {
        const newLat = resource.position[0] + (Math.random() - 0.5) * 0.001
        const newLng = resource.position[1] + (Math.random() - 0.5) * 0.001
        return { ...resource, position: [newLat, newLng] as [number, number] }
      }
      return resource
    }))

    // Update stats
    const activeCount = incidents.filter(i => i.status !== 'resolved').length
    setActiveIncidents(prev => Math.max(2, Math.min(6, activeCount + (Math.random() > 0.5 ? -1 : 1))))
    setAvgResponseTime(prev => Math.max(3.5, Math.min(8.5, prev + (Math.random() - 0.5) * 0.3)))

    setIsLoading(false)
  }

  useEffect(() => {
    const interval = setInterval(simulateLiveUpdate, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleIncidentClick = (incident: Incident) => {
    setSelectedIncident(incident)
    if (mapRef.current) {
      mapRef.current.flyTo(incident.position, 15)
    }
    setShowMobilePanel(true)
  }

  const handleLayerChange = (layer: string) => {
    setActiveLayer(layer)
  }

  const handleCenterMap = () => {
    if (selectedIncident && mapRef.current) {
      mapRef.current.flyTo(selectedIncident.position, 15)
    }
  }

  const handleRefresh = () => {
    setIsLoading(true)
    simulateLiveUpdate()
    setTimeout(() => setIsLoading(false), 1000)
  }

  const handleEmergencyReport = () => {
    const newIncident: Incident = {
      id: `INC-${Date.now().toString().slice(-4)}`,
      type: 'medical',
      severity: Math.random() > 0.5 ? 'High' : 'Medium',
      position: [19.076 + (Math.random() - 0.5) * 0.02, 72.8777 + (Math.random() - 0.5) * 0.02] as [number, number],
      location: 'User Reported Location',
      title: 'New Emergency Reported',
      description: 'Emergency reported via mobile app',
      time: 'Just now',
      status: 'active',
      responders: 1,
      eta: '8 min',
      updatedAt: Date.now()
    }

    setIncidents(prev => [newIncident, ...prev])
    setSelectedIncident(newIncident)

    // Show notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-[1000] animate-slideIn'
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <span>🚨</span>
        <span>Emergency reported! Responders notified.</span>
      </div>
    `
    document.body.appendChild(notification)
    setTimeout(() => notification.remove(), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-3 sm:px-6 sm:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">Live Emergency Map</h1>
              <p className="text-gray-600 text-sm sm:text-base mt-0.5">Real-time incident awareness and resource tracking</p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2 text-sm sm:text-base"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white"></div>
                    <span className="hidden sm:inline">Updating...</span>
                  </>
                ) : '🔄'}
              </button>
              <button
                onClick={handleEmergencyReport}
                className="px-3 sm:px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <span>🚨</span>
                <span className="hidden sm:inline">Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Layer Controls */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 relative">
              <Image src={iconLayers} alt="Layers" width={20} height={20} className="object-contain" />
            </div>
            <h2 className="font-semibold text-gray-900">Map Layers</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {layers.map((layer) => (
              <button
                key={layer}
                onClick={() => handleLayerChange(layer)}
                className={`
                  px-3 sm:px-4 py-2 rounded-lg transition-all font-medium text-sm sm:text-base
                  flex items-center gap-2 whitespace-nowrap
                  ${activeLayer === layer
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }
                `}
              >
                {layer}
                {layer === 'Incidents' && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${activeLayer === layer ? 'bg-white/20' : 'bg-gray-100'
                    }`}>
                    {incidents.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Left Panel - Stats & Controls */}
          <div className="lg:w-1/3 xl:w-1/4 space-y-4 sm:space-y-6">
            {/* Live Stats */}
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-lg w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                    <Image src={iconIncidents} alt="Incidents" width={24} height={24} className="object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-600">Active Incidents</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{activeIncidents}</p>
                      <span className={`text-xs font-medium ${activeIncidents > 5 ? 'text-red-600' : 'text-green-600'
                        }`}>
                        {activeIncidents > 5 ? 'High' : 'Normal'}
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(activeIncidents / 8) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 rounded-lg w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                    <Image src={iconResponseTime} alt="Response Time" width={24} height={24} className="object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-600">Avg Response Time</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{avgResponseTime.toFixed(1)} min</p>
                      <span className={`text-xs font-medium ${avgResponseTime < 5 ? 'text-green-600' :
                        avgResponseTime < 7 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                        {avgResponseTime < 5 ? 'Excellent' :
                          avgResponseTime < 7 ? 'Good' : 'Needs Attention'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Incident List */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Active Incidents</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {incidents.filter(i => i.status !== 'resolved').length} active
                  </span>
                </div>
              </div>

              <div className="overflow-y-auto max-h-96">
                {incidents.filter(i => i.status !== 'resolved').map((incident) => (
                  <div
                    key={incident.id}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${selectedIncident?.id === incident.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                      }`}
                    onClick={() => handleIncidentClick(incident)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm truncate">{incident.title}</h4>
                        <p className="text-xs text-gray-600 mt-1 truncate">{incident.location}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${incident.severity === 'Critical' ? 'bg-red-500' :
                        incident.severity === 'High' ? 'bg-orange-500' :
                          incident.severity === 'Medium' ? 'bg-yellow-500' :
                            'bg-green-500'
                        }`}></div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-medium ${incident.status === 'active' ? 'text-red-600' :
                        incident.status === 'responding' ? 'text-blue-600' :
                          'text-green-600'
                        }`}>
                        {incident.status.toUpperCase()}
                      </span>
                      <span className="text-gray-500">{incident.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <p className="text-sm text-gray-600">Resources</p>
                <p className="text-xl font-bold text-gray-900">{resources.length}</p>
                <div className="mt-1 text-xs text-green-600">2 available</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <p className="text-sm text-gray-600">Coverage</p>
                <p className="text-xl font-bold text-gray-900">94%</p>
                <div className="mt-1 text-xs text-green-600">Good coverage</div>
              </div>
            </div>
          </div>

          {/* Right Panel - Map */}
          <div className="lg:w-2/3 xl:w-3/4">
            <div className="relative h-[500px] sm:h-[600px] rounded-xl overflow-hidden shadow-xl border border-gray-300 bg-gray-100">
              {/* Map Container */}
              {typeof window !== 'undefined' && leafletL && (
                <MapContainer
                  center={[19.076, 72.8777]}
                  zoom={12}
                  className="h-full w-full"
                  ref={mapRef}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {/* Incident Markers */}
                  {activeLayer === 'Incidents' && incidents.map((incident) => (
                    <Marker
                      key={incident.id}
                      position={incident.position}
                      icon={createIncidentIcon(incident.severity, incident.status === 'active')}
                      eventHandlers={{
                        click: () => handleIncidentClick(incident)
                      }}
                    >
                      <Popup>
                        <div className="p-3 min-w-[250px]">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-gray-900 text-sm">{incident.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${incident.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                              incident.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                                incident.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-green-100 text-green-700'
                              }`}>
                              {incident.severity}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{incident.description}</p>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-500">Location:</span>
                              <span className="text-gray-800 font-medium">{incident.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">Status:</span>
                              <span className={`font-medium ${incident.status === 'active' ? 'text-red-600' :
                                incident.status === 'responding' ? 'text-blue-600' :
                                  'text-green-600'
                                }`}>
                                {incident.status.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">ETA:</span>
                              <span className="text-gray-800 font-bold">{incident.eta}</span>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  {/* Resource Markers */}
                  {activeLayer === 'Resources' && resources.map((resource) => (
                    <Marker
                      key={resource.id}
                      position={resource.position}
                      icon={createResourceIcon(resource.type, resource.status)}
                    >
                      <Popup>
                        <div className="p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xl">
                              {resource.type === 'ambulance' ? '🚑' :
                                resource.type === 'fire_truck' ? '🚒' :
                                  resource.type === 'police' ? '🚓' : '🛟'}
                            </span>
                            <div>
                              <h3 className="font-bold text-gray-900 text-sm">{resource.id}</h3>
                              <p className="text-xs text-gray-600 capitalize">{resource.type.replace('_', ' ')}</p>
                            </div>
                          </div>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-500">Status:</span>
                              <span className={`font-medium ${resource.status === 'available' ? 'text-green-600' :
                                resource.status === 'en_route' ? 'text-blue-600' :
                                  'text-red-600'
                                }`}>
                                {resource.status.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              )}

              {/* Map Controls Overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-[1000]">
                <button
                  onClick={handleCenterMap}
                  className="bg-white rounded-lg p-2 shadow-md hover:shadow-lg transition-all hover:scale-105"
                  title="Center on selected incident"
                >
                  <span className="text-lg">📍</span>
                </button>
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-gray-200 z-[1000] hidden sm:block">
                <p className="font-semibold text-sm text-gray-900 mb-2">Legend</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(severityColor).map(([severity, color]) => (
                    <div key={severity} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
                      <span className="text-gray-600">{severity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Incident Details Button */}
              <button
                onClick={() => setShowMobilePanel(!showMobilePanel)}
                className="absolute bottom-4 right-4 sm:hidden bg-blue-600 text-white rounded-lg px-4 py-2 shadow-lg z-[1000]"
              >
                {showMobilePanel ? 'Hide Details' : 'Show Details'}
              </button>
            </div>

            {/* Active Alerts */}
            <div className="mt-4 sm:mt-6 bg-orange-50 border-l-4 border-orange-500 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 relative mt-0.5">
                  <Image src={iconAlert} alt="Alert" width={20} height={20} className="object-contain" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-orange-900 mb-2">Live Alerts</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 mt-2 rounded-full bg-orange-500 animate-pulse flex-shrink-0"></div>
                      <p className="text-xs text-orange-800">Traffic congestion on Western Express Highway</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 mt-2 rounded-full bg-red-500 animate-pulse flex-shrink-0"></div>
                      <p className="text-xs text-orange-800">Emergency lane blocked at Malad underpass</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Incident Details Panel */}
        {showMobilePanel && (
          <div className="fixed inset-x-0 bottom-0 z-50 sm:hidden animate-slideUp">
            <div className="bg-white rounded-t-xl shadow-2xl border-t border-gray-200 max-h-[60vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Incident Details</h3>
                  <button
                    onClick={() => setShowMobilePanel(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {selectedIncident && (
                <div className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 text-lg">{selectedIncident.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{selectedIncident.description}</p>
                    </div>
                    <div className={`w-3 h-3 rounded-full animate-pulse ${selectedIncident.severity === 'Critical' ? 'bg-red-500' :
                      selectedIncident.severity === 'High' ? 'bg-orange-500' :
                        selectedIncident.severity === 'Medium' ? 'bg-yellow-500' :
                          'bg-green-500'
                      }`}></div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Severity</p>
                        <p className="font-semibold" style={{ color: severityColor[selectedIncident.severity] }}>
                          {selectedIncident.severity}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Status</p>
                        <p className="font-semibold" style={{ color: statusColor[selectedIncident.status] }}>
                          {selectedIncident.status.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <InfoRow label="Location" value={selectedIncident.location} />
                      <InfoRow label="Reported" value={selectedIncident.time} />
                      <InfoRow label="Responders" value={`${selectedIncident.responders} units`} />
                      <InfoRow label="ETA" value={selectedIncident.eta} />
                    </div>

                    <button
                      onClick={handleCenterMap}
                      className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>📍</span>
                      Center on Map
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
        
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        .incident-marker:hover {
          transform: scale(1.2);
          transition: transform 0.2s ease;
          z-index: 1000 !important;
        }
        
        .resource-marker:hover {
          transform: scale(1.2);
          transition: transform 0.2s ease;
          z-index: 1000 !important;
        }
        
        .leaflet-control-zoom {
          border-radius: 8px !important;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
          margin: 10px !important;
        }
        
        .leaflet-popup-content {
          margin: 0 !important;
        }
        
        .leaflet-popup-content-wrapper {
          border-radius: 8px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
        }
        
        .leaflet-container {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
      `}</style>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900 text-right">{value}</span>
    </div>
  )
}