'use client'

import { useState, useEffect } from 'react'
import { 
  FaAmbulance, 
  FaPhoneAlt, 
  FaUserMd, 
  FaMapMarkerAlt, 
  FaClock,
  FaHistory,
  FaFilter,
  FaCheckCircle,
  FaTachometerAlt,
  FaFirstAid,
  FaHeartbeat,
  FaPhone,
  FaMapMarkedAlt,
  FaStethoscope,
  FaCross,
  FaHospital,
  FaShieldAlt,
  FaExclamationTriangle,
  FaSync,
  FaCar,
  FaStar,
  FaUsers
} from 'react-icons/fa'
import { 
  MdEmergency,
  MdLocalHospital,
  MdAccessTime,
  MdDirections,
  MdLocationOn,
  MdWarning,
  MdCheckCircle,
  MdCancel
} from 'react-icons/md'
import { 
  HiOutlineStatusOnline,
  HiOutlineStatusOffline,
  HiOutlineFire,
  HiOutlineUserGroup
} from 'react-icons/hi'

type AmbulanceStatus = 'available' | 'on_duty' | 'dispatched' | 'maintenance'
type EquipmentType = 'ALS' | 'BLS' | 'Defibrillator' | 'Oxygen' | 'Stretcher' | 'Ventilator' | 'First_Aid'

interface Ambulance {
  id: string
  unitNumber: string
  status: AmbulanceStatus
  driver: {
    name: string
    experience: string
    rating: number
  }
  distance: string
  eta: string
  lastUpdated: string
  equipment: EquipmentType[]
  capacity: number
  currentLocation: string
  responseTime: string
  hospitalAffiliation: string
  contact: string
}

interface EmergencyRequest {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  location: string
  eta: string
  status: 'pending' | 'dispatched' | 'arrived'
}

export default function Ambulance() {
  const [selectedAmbulance, setSelectedAmbulance] = useState<Ambulance | null>(null)
  const [isRequesting, setIsRequesting] = useState(false)
  const [emergencyRequests, setEmergencyRequests] = useState<EmergencyRequest[]>([])
  const [filterStatus, setFilterStatus] = useState<AmbulanceStatus | 'all'>('all')

  const ambulances: Ambulance[] = [
    {
      id: 'amb-001',
      unitNumber: 'A-12',
      status: 'available',
      driver: {
        name: 'Dr. John Smith',
        experience: '8 years',
        rating: 4.8
      },
      distance: '0.8 km',
      eta: '3 min',
      lastUpdated: '30 sec ago',
      equipment: ['ALS', 'Defibrillator', 'Oxygen', 'Ventilator'],
      capacity: 2,
      currentLocation: 'City Central',
      responseTime: '2.5 min avg',
      hospitalAffiliation: 'City General Hospital',
      contact: '+1 (555) 123-4567'
    },
    {
      id: 'amb-002',
      unitNumber: 'A-15',
      status: 'available',
      driver: {
        name: 'Sarah Johnson, RN',
        experience: '5 years',
        rating: 4.6
      },
      distance: '1.2 km',
      eta: '5 min',
      lastUpdated: '1 min ago',
      equipment: ['BLS', 'First_Aid', 'Oxygen'],
      capacity: 3,
      currentLocation: 'Downtown',
      responseTime: '3.1 min avg',
      hospitalAffiliation: 'St. Mary Medical Center',
      contact: '+1 (555) 987-6543'
    },
    {
      id: 'amb-003',
      unitNumber: 'A-08',
      status: 'on_duty',
      driver: {
        name: 'Mike Wilson, EMT',
        experience: '10 years',
        rating: 4.9
      },
      distance: '2.1 km',
      eta: '8 min',
      lastUpdated: '2 min ago',
      equipment: ['ALS', 'Defibrillator', 'Oxygen', 'Stretcher', 'Ventilator'],
      capacity: 4,
      currentLocation: 'West Suburb',
      responseTime: '2.8 min avg',
      hospitalAffiliation: 'Metro Trauma Center',
      contact: '+1 (555) 456-7890'
    },
    {
      id: 'amb-004',
      unitNumber: 'B-03',
      status: 'dispatched',
      driver: {
        name: 'Dr. Lisa Chen',
        experience: '12 years',
        rating: 4.7
      },
      distance: '3.5 km',
      eta: '12 min',
      lastUpdated: '5 min ago',
      equipment: ['ALS', 'Defibrillator', 'Oxygen', 'Stretcher'],
      capacity: 3,
      currentLocation: 'Emergency at 123 Main St',
      responseTime: '3.5 min avg',
      hospitalAffiliation: 'Children\'s Medical Institute',
      contact: '+1 (555) 321-0987'
    }
  ]

  const stats = {
    available: ambulances.filter(a => a.status === 'available').length,
    onDuty: ambulances.filter(a => a.status === 'on_duty').length,
    dispatched: ambulances.filter(a => a.status === 'dispatched').length,
    avgEta: '4 min',
    totalResponseTime: '2.9 min avg',
    coverageArea: '15 km radius'
  }

  const filterOptions: { id: AmbulanceStatus | 'all'; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'all', label: 'All Units', icon: <FaAmbulance className="w-4 h-4" />, count: ambulances.length },
    { id: 'available', label: 'Available', icon: <HiOutlineStatusOnline className="w-4 h-4" />, count: stats.available },
    { id: 'on_duty', label: 'On Duty', icon: <FaTachometerAlt className="w-4 h-4" />, count: stats.onDuty },
    { id: 'dispatched', label: 'Dispatched', icon: <MdDirections className="w-4 h-4" />, count: stats.dispatched }
  ]

  const filteredAmbulances = filterStatus === 'all' 
    ? ambulances 
    : ambulances.filter(amb => amb.status === filterStatus)

  const handleRequestAmbulance = (ambulance: Ambulance) => {
    setIsRequesting(true)
    
    // Simulate API call
    setTimeout(() => {
      const newRequest: EmergencyRequest = {
        id: `req-${Date.now()}`,
        type: 'Medical Emergency',
        severity: 'high',
        location: 'User Location',
        eta: ambulance.eta,
        status: 'dispatched'
      }
      
      setEmergencyRequests(prev => [newRequest, ...prev.slice(0, 4)])
      setIsRequesting(false)
      
      // Show success notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-slideIn flex items-center gap-2'
      notification.innerHTML = `
        <span>🚑</span>
        <span>Ambulance ${ambulance.unitNumber} dispatched! ETA: ${ambulance.eta}</span>
      `
      document.body.appendChild(notification)
      setTimeout(() => notification.remove(), 3000)
    }, 2000)
  }

  const handleEmergencyCall = () => {
    window.open('tel:102', '_blank')
  }

  const getStatusColor = (status: AmbulanceStatus) => {
    switch(status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-200'
      case 'on_duty': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'dispatched': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'maintenance': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: AmbulanceStatus) => {
    switch(status) {
      case 'available': return <HiOutlineStatusOnline className="w-4 h-4" />
      case 'on_duty': return <FaTachometerAlt className="w-4 h-4" />
      case 'dispatched': return <MdDirections className="w-4 h-4" />
      case 'maintenance': return <MdWarning className="w-4 h-4" />
      default: return <HiOutlineStatusOnline className="w-4 h-4" />
    }
  }

  const getEquipmentIcon = (equipment: EquipmentType) => {
    switch(equipment) {
      case 'ALS': return <FaHeartbeat className="w-4 h-4" />
      case 'BLS': return <FaFirstAid className="w-4 h-4" />
      case 'Defibrillator': return <FaHeartbeat className="w-4 h-4" />
      case 'Oxygen': return <FaCross className="w-4 h-4" />
      case 'Stretcher': return <FaStethoscope className="w-4 h-4" />
      case 'Ventilator': return <FaShieldAlt className="w-4 h-4" />
      default: return <FaFirstAid className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50/20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <FaAmbulance className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Ambulance Dispatch System</h1>
                <p className="text-gray-600">Real-time emergency medical services tracking</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                <FaSync className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Emergency Action Card */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MdEmergency className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2">Need Emergency Ambulance?</h2>
                <p className="text-red-100">3 ambulances available in your area with average 4 min ETA</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setSelectedAmbulance(ambulances[0])}
                disabled={isRequesting}
                className="px-6 py-3 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2 font-bold"
              >
                {isRequesting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                    <span>Dispatching...</span>
                  </>
                ) : (
                  <>
                    <FaAmbulance className="w-5 h-5" />
                    <span>Request Ambulance</span>
                  </>
                )}
              </button>
              <button
                onClick={handleEmergencyCall}
                className="px-6 py-3 bg-white/20 border border-white/30 text-white rounded-lg hover:bg-white/30 transition-all flex items-center justify-center gap-2"
              >
                <FaPhoneAlt className="w-5 h-5" />
                <span>Emergency Call: 102</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <FaAmbulance className="w-8 h-8 opacity-90" />
              <span className="text-emerald-100 text-sm font-medium">Available</span>
            </div>
            <p className="text-3xl font-bold">{stats.available}</p>
            <p className="text-emerald-100 text-sm mt-1">Immediate dispatch</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <FaTachometerAlt className="w-8 h-8 opacity-90" />
              <span className="text-blue-100 text-sm font-medium">On Duty</span>
            </div>
            <p className="text-3xl font-bold">{stats.onDuty}</p>
            <p className="text-blue-100 text-sm mt-1">Currently active</p>
          </div>
          
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <FaClock className="w-8 h-8 opacity-90" />
              <span className="text-amber-100 text-sm font-medium">Avg ETA</span>
            </div>
            <p className="text-3xl font-bold">{stats.avgEta}</p>
            <p className="text-amber-100 text-sm mt-1">Response time</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <FaMapMarkedAlt className="w-8 h-8 opacity-90" />
              <span className="text-purple-100 text-sm font-medium">Coverage</span>
            </div>
            <p className="text-3xl font-bold">{stats.coverageArea}</p>
            <p className="text-purple-100 text-sm mt-1">Service area</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaFilter className="w-4 h-4" />
            Filter Ambulances
          </h3>
          <div className="flex flex-wrap gap-3">
            {filterOptions.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setFilterStatus(filter.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 rounded-xl transition-all
                  ${filterStatus === filter.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }
                `}
              >
                <div className={filterStatus === filter.id ? 'text-white' : 'text-gray-600'}>
                  {filter.icon}
                </div>
                <span className="font-medium">{filter.label}</span>
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  filterStatus === filter.id ? 'bg-white/20' : 'bg-gray-100 text-gray-700'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Ambulance List */}
        <div className="space-y-6">
          {filteredAmbulances.map((ambulance) => (
            <div
              key={ambulance.id}
              className={`bg-white rounded-xl border transition-all hover:shadow-lg ${
                selectedAmbulance?.id === ambulance.id 
                  ? 'border-blue-500 shadow-lg ring-1 ring-blue-500' 
                  : 'border-gray-200'
              }`}
            >
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  {/* Left Column - Basic Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        ambulance.status === 'available' ? 'bg-green-100 text-green-600' :
                        ambulance.status === 'on_duty' ? 'bg-blue-100 text-blue-600' :
                        ambulance.status === 'dispatched' ? 'bg-orange-100 text-orange-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        <FaAmbulance className="w-7 h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{ambulance.unitNumber}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(ambulance.status)} flex items-center gap-1`}>
                            {getStatusIcon(ambulance.status)}
                            {ambulance.status.replace('_', ' ').toUpperCase()}
                          </span>
                          <div className="flex items-center gap-1 text-amber-600">
                            {[...Array(5)].map((_, i) => (
                              <FaStar 
                                key={i} 
                                className={`w-4 h-4 ${i < Math.floor(ambulance.driver.rating) ? 'fill-amber-400' : 'fill-gray-300'}`}
                              />
                            ))}
                            <span className="text-gray-600 text-sm ml-1">{ambulance.driver.rating}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-2">
                            <FaUserMd className="w-4 h-4" />
                            <span className="font-medium">{ambulance.driver.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FaHistory className="w-4 h-4" />
                            <span>{ambulance.driver.experience}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <HiOutlineUserGroup className="w-4 h-4" />
                            <span>{ambulance.capacity} patients</span>
                          </div>
                        </div>

                        {/* Equipment Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {ambulance.equipment.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium flex items-center gap-1"
                            >
                              {getEquipmentIcon(item)}
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Status & Actions */}
                  <div className="lg:w-1/3 xl:w-1/4">
                    <div className="space-y-4">
                      {/* Location Info */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <FaMapMarkerAlt className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">Distance</span>
                            </div>
                            <span className="font-medium text-gray-900">{ambulance.distance}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <FaClock className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">ETA</span>
                            </div>
                            <span className="font-bold text-green-600 text-lg">{ambulance.eta}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <FaTachometerAlt className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">Response Time</span>
                            </div>
                            <span className="font-medium text-gray-900">{ambulance.responseTime}</span>
                          </div>
                        </div>
                      </div>

                      {/* Hospital Affiliation */}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaHospital className="w-4 h-4" />
                        <span className="truncate">{ambulance.hospitalAffiliation}</span>
                      </div>

                      {/* Last Updated */}
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <FaSync className="w-3 h-3" />
                        Updated {ambulance.lastUpdated}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleRequestAmbulance(ambulance)}
                          disabled={ambulance.status !== 'available' || isRequesting}
                          className={`
                            flex-1 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2
                            ${ambulance.status === 'available'
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            }
                          `}
                        >
                          {ambulance.status === 'available' ? (
                            <>
                              <FaAmbulance className="w-4 h-4" />
                              Request Now
                            </>
                          ) : (
                            'Not Available'
                          )}
                        </button>
                        <button
                          onClick={() => setSelectedAmbulance(ambulance)}
                          className="w-12 h-12 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                          title="View Details"
                        >
                          <FaPhone className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Emergency Requests */}
        {emergencyRequests.length > 0 && (
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FaHistory className="w-4 h-4" />
              Recent Emergency Requests
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">Request ID</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">Type</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">Severity</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">ETA</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {emergencyRequests.map((request) => (
                    <tr key={request.id} className="border-b border-gray-100 last:border-0">
                      <td className="py-3 px-4">
                        <span className="font-medium text-gray-900">{request.id}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-700">{request.type}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          request.severity === 'critical' ? 'bg-red-100 text-red-700' :
                          request.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                          request.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {request.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-700">{request.eta}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`flex items-center gap-1 ${
                          request.status === 'dispatched' ? 'text-blue-600' :
                          request.status === 'arrived' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {request.status === 'dispatched' ? <MdDirections className="w-4 h-4" /> :
                           request.status === 'arrived' ? <MdCheckCircle className="w-4 h-4" /> :
                           <MdAccessTime className="w-4 h-4" />}
                          <span className="capitalize">{request.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Emergency Tips */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaExclamationTriangle className="w-5 h-5 text-blue-600" />
            Emergency Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <FaPhoneAlt className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-gray-900">Call 102 Immediately</h4>
              </div>
              <p className="text-sm text-gray-600">For life-threatening emergencies, call emergency services first</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <FaMapMarkerAlt className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-gray-900">Share Location</h4>
              </div>
              <p className="text-sm text-gray-600">Enable location services for faster ambulance dispatch</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <FaFirstAid className="w-5 h-5 text-red-600" />
                <h4 className="font-medium text-gray-900">First Aid</h4>
              </div>
              <p className="text-sm text-gray-600">Provide basic first aid while waiting for ambulance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ambulance Details Modal */}
      {selectedAmbulance && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 bg-black/50 transition-opacity"
              onClick={() => setSelectedAmbulance(null)}
            ></div>

            {/* Modal panel */}
            <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                      <FaAmbulance className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedAmbulance.unitNumber}</h3>
                      <p className="text-sm text-gray-600">{selectedAmbulance.status.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAmbulance(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Driver</p>
                      <p className="font-medium">{selectedAmbulance.driver.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Experience</p>
                      <p className="font-medium">{selectedAmbulance.driver.experience}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Contact</p>
                    <p className="font-medium">{selectedAmbulance.contact}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Current Location</p>
                    <p className="font-medium">{selectedAmbulance.currentLocation}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-2">Equipment</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedAmbulance.equipment.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRequestAmbulance(selectedAmbulance)}
                    disabled={selectedAmbulance.status !== 'available' || isRequesting}
                    className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      selectedAmbulance.status === 'available'
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {selectedAmbulance.status === 'available' ? (
                      <>
                        <FaAmbulance className="w-5 h-5" />
                        Dispatch Ambulance
                      </>
                    ) : (
                      'Ambulance Not Available'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .stats-card {
          transition: all 0.3s ease;
        }
        
        .stats-card:hover {
          transform: translateY(-4px);
        }
      `}</style>
    </div>
  )
}