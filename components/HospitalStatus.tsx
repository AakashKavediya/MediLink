'use client'

import { useState, useEffect } from 'react'
import { 
  FaSearch, 
  FaHospital, 
  FaProcedures, 
  FaAmbulance, 
  FaBed,
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaPhone,
  FaDirections,
  FaExclamationTriangle,
  FaPlus,
  FaFilter,
  FaSync,
  FaChevronRight,
  FaMapMarkedAlt
} from 'react-icons/fa'
import { 
  MdEmergency,
  MdLocalHospital,
  MdAccessTime
} from 'react-icons/md'
import { 
  HiOutlineStatusOnline,
  HiOutlineStatusOffline
} from 'react-icons/hi'
import { MdFamilyRestroom } from 'react-icons/md'

type BedType = 'all' | 'icu' | 'general' | 'emergency' | 'pediatric'
type HospitalStatus = 'open' | 'busy' | 'critical'

interface Hospital {
  id: string
  name: string
  distance: string
  waitTime: string
  status: HospitalStatus
  specialties: string[]
  beds: {
    icu: { available: number; total: number }
    general: { available: number; total: number }
    emergency: { available: number; total: number }
    pediatric: { available: number; total: number }
  }
  contact: string
  address: string
  rating: number
  lastUpdated: string
}

export default function HospitalStatus() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<BedType>('all')
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const hospitals: Hospital[] = [
    {
      id: 'hosp-001',
      name: 'City General Hospital',
      distance: '1.2 km',
      waitTime: '15 min',
      status: 'open',
      specialties: ['Cardiology', 'Trauma', 'Neurology', 'ICU'],
      beds: {
        icu: { available: 5, total: 20 },
        general: { available: 23, total: 100 },
        emergency: { available: 8, total: 15 },
        pediatric: { available: 12, total: 30 }
      },
      contact: '+1 (555) 123-4567',
      address: '123 Medical Center Dr, City',
      rating: 4.7,
      lastUpdated: '2 min ago'
    },
    {
      id: 'hosp-002',
      name: 'St. Mary Medical Center',
      distance: '2.8 km',
      waitTime: '35 min',
      status: 'busy',
      specialties: ['Oncology', 'Orthopedics', 'Pediatrics'],
      beds: {
        icu: { available: 2, total: 15 },
        general: { available: 8, total: 80 },
        emergency: { available: 3, total: 12 },
        pediatric: { available: 5, total: 20 }
      },
      contact: '+1 (555) 987-6543',
      address: '456 Health Ave, Suburb',
      rating: 4.3,
      lastUpdated: '5 min ago'
    },
    {
      id: 'hosp-003',
      name: 'Metro Trauma Center',
      distance: '3.5 km',
      waitTime: '10 min',
      status: 'open',
      specialties: ['Trauma', 'Emergency', 'Surgery'],
      beds: {
        icu: { available: 8, total: 25 },
        general: { available: 45, total: 120 },
        emergency: { available: 10, total: 20 },
        pediatric: { available: 8, total: 25 }
      },
      contact: '+1 (555) 456-7890',
      address: '789 Emergency Rd, Downtown',
      rating: 4.8,
      lastUpdated: '1 min ago'
    },
    {
      id: 'hosp-004',
      name: 'Children\'s Medical Institute',
      distance: '4.2 km',
      waitTime: '25 min',
      status: 'busy',
      specialties: ['Pediatrics', 'Neonatal', 'Surgery'],
      beds: {
        icu: { available: 3, total: 18 },
        general: { available: 32, total: 90 },
        emergency: { available: 6, total: 15 },
        pediatric: { available: 15, total: 40 }
      },
      contact: '+1 (555) 321-0987',
      address: '321 Care Blvd, Westside',
      rating: 4.6,
      lastUpdated: '8 min ago'
    }
  ]

  const filters: { id: BedType; label: string; icon: React.ReactNode; color: string }[] = [
    { 
      id: 'all', 
      label: 'All Beds', 
      icon: <FaHospital className="w-5 h-5" />, 
      color: '#6ee196' 
    },
    { 
      id: 'icu', 
      label: 'ICU', 
      icon: <FaProcedures className="w-5 h-5" />, 
      color: '#db3f4d' 
    },
    { 
      id: 'general', 
      label: 'General', 
      icon: <FaBed className="w-5 h-5" />, 
      color: '#f5cd7f' 
    },
    { 
      id: 'emergency', 
      label: 'Emergency', 
      icon: <MdEmergency className="w-5 h-5" />, 
      color: '#a4e6f5' 
    },
    { 
      id: 'pediatric', 
      label: 'Pediatric', 
      icon: <MdFamilyRestroom className="w-5 h-5" />, 
      color: '#8b5cf6' 
    }
  ]

  // Calculate total stats
  const totalStats = {
    hospitals: hospitals.length,
    icuAvailable: hospitals.reduce((sum, hosp) => sum + hosp.beds.icu.available, 0),
    emergencyBeds: hospitals.reduce((sum, hosp) => sum + hosp.beds.emergency.available, 0),
    generalBeds: hospitals.reduce((sum, hosp) => sum + hosp.beds.general.available, 0)
  }

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    
    if (activeFilter === 'all') return matchesSearch
    
    // Filter by bed availability
    const bedType = activeFilter as keyof Hospital['beds']
    return matchesSearch && hospital.beds[bedType].available > 0
  })

  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1500)
  }

  const handleFilterChange = (filter: BedType) => {
    setActiveFilter(filter)
    // Add animation effect
    const button = document.querySelector(`button[data-filter="${filter}"]`)
    button?.classList.add('scale-105')
    setTimeout(() => button?.classList.remove('scale-105'), 200)
  }

  const handleHospitalSelect = (hospital: Hospital) => {
    setSelectedHospital(hospital)
  }

  const getBedPercentage = (available: number, total: number) => {
    return total > 0 ? (available / total) * 100 : 0
  }

  const getBedStatusColor = (percentage: number) => {
    if (percentage > 50) return '#10B981' // Green
    if (percentage > 20) return '#F59E0B' // Yellow
    return '#EF4444' // Red
  }

  const getStatusColor = (status: HospitalStatus) => {
    switch(status) {
      case 'open': return 'bg-green-100 text-green-800 border-green-200'
      case 'busy': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: HospitalStatus) => {
    switch(status) {
      case 'open': return <HiOutlineStatusOnline className="w-4 h-4" />
      case 'busy': return <HiOutlineStatusOffline className="w-4 h-4" />
      case 'critical': return <FaExclamationTriangle className="w-4 h-4" />
      default: return <HiOutlineStatusOnline className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <MdLocalHospital className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Hospital Bed Availability</h1>
                <p className="text-gray-600">Real-time bed tracking across nearby hospitals</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isRefreshing ? (
                  <>
                    <FaSync className="w-4 h-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <FaSync className="w-4 h-4" />
                    <span>Refresh</span>
                  </>
                )}
              </button>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <MdAccessTime className="w-4 h-4" />
                Updated {hospitals[0]?.lastUpdated}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <FaSearch className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search hospitals by name or specialty..."
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-gray-700 font-medium flex items-center gap-2">
                <FaFilter className="w-4 h-4" />
                Filter by:
              </span>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                data-filter={filter.id}
                onClick={() => handleFilterChange(filter.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 rounded-xl transition-all
                  ${activeFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }
                `}
              >
                <div className={`${activeFilter === filter.id ? 'text-white' : 'text-gray-600'}`}>
                  {filter.icon}
                </div>
                <span className="font-medium">{filter.label}</span>
                {activeFilter === filter.id && (
                  <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                    {filter.id === 'all' ? totalStats.hospitals :
                     filter.id === 'icu' ? totalStats.icuAvailable :
                     filter.id === 'emergency' ? totalStats.emergencyBeds :
                     totalStats.generalBeds}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg transform transition-all hover:scale-105 stats-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <FaHospital className="w-6 h-6" />
              </div>
            </div>
            <p className="text-3xl font-bold">{totalStats.hospitals}</p>
            <p className="text-emerald-100 mt-1">Total Hospitals</p>
            <div className="mt-3 text-xs opacity-90">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                {filteredHospitals.length} matching
              </span>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg transform transition-all hover:scale-105 stats-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <FaProcedures className="w-6 h-6" />
              </div>
            </div>
            <p className="text-3xl font-bold">{totalStats.icuAvailable}</p>
            <p className="text-red-100 mt-1">ICU Beds Available</p>
            <div className="mt-3 text-xs opacity-90">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                Critical resource
              </span>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg transform transition-all hover:scale-105 stats-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <MdEmergency className="w-6 h-6" />
              </div>
            </div>
            <p className="text-3xl font-bold">{totalStats.emergencyBeds}</p>
            <p className="text-amber-100 mt-1">Emergency Beds</p>
            <div className="mt-3 text-xs opacity-90">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                Immediate care
              </span>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white shadow-lg transform transition-all hover:scale-105 stats-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <FaBed className="w-6 h-6" />
              </div>
            </div>
            <p className="text-3xl font-bold">{totalStats.generalBeds}</p>
            <p className="text-cyan-100 mt-1">General Beds</p>
            <div className="mt-3 text-xs opacity-90">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                In-patient care
              </span>
            </div>
          </div>
        </div>

        {/* Hospital List */}
        <div className="space-y-6">
          {filteredHospitals.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
                <MdLocalHospital className="w-full h-full" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No hospitals found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            filteredHospitals.map((hospital) => (
              <div
                key={hospital.id}
                className={`bg-white rounded-xl border transition-all hover:shadow-lg cursor-pointer ${
                  selectedHospital?.id === hospital.id 
                    ? 'border-blue-500 shadow-lg ring-1 ring-blue-500' 
                    : 'border-gray-200'
                }`}
                onClick={() => handleHospitalSelect(hospital)}
              >
                <div className="p-6">
                  {/* Hospital Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <MdLocalHospital className="w-7 h-7 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-xl font-bold text-gray-900">{hospital.name}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(hospital.status)} flex items-center gap-1`}>
                              {getStatusIcon(hospital.status)}
                              {hospital.status.toUpperCase()}
                            </span>
                            <div className="flex items-center gap-1 text-amber-600">
                              {[...Array(5)].map((_, i) => (
                                <FaStar 
                                  key={i} 
                                  className={`w-4 h-4 ${i < Math.floor(hospital.rating) ? 'fill-amber-400' : 'fill-gray-300'}`}
                                />
                              ))}
                              <span className="text-gray-600 text-sm ml-1">{hospital.rating}</span>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mt-1">{hospital.address}</p>
                        </div>
                      </div>

                      {/* Hospital Info */}
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700">{hospital.distance}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaClock className="w-4 h-4 text-gray-400" />
                          <span className={`font-medium ${
                            parseInt(hospital.waitTime) < 20 ? 'text-green-600' :
                            parseInt(hospital.waitTime) < 30 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {hospital.waitTime} wait
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <FaSync className="w-3 h-3" />
                          Updated {hospital.lastUpdated}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
                        <span>View Details</span>
                        <FaChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {hospital.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium flex items-center gap-1"
                        >
                          <FaPlus className="w-3 h-3" />
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bed Availability */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {(['icu', 'general', 'emergency', 'pediatric'] as const).map((bedType) => {
                      const bed = hospital.beds[bedType]
                      const percentage = getBedPercentage(bed.available, bed.total)
                      const color = getBedStatusColor(percentage)
                      
                      return (
                        <div key={bedType} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-700 capitalize flex items-center gap-2">
                              {bedType === 'icu' && <FaProcedures className="w-4 h-4" />}
                              {bedType === 'general' && <FaBed className="w-4 h-4" />}
                              {bedType === 'emergency' && <FaAmbulance className="w-4 h-4" />}
                              {bedType === 'pediatric' && <MdFamilyRestroom className="w-4 h-4" />}
                              {bedType}
                            </span>
                            <span className="font-bold text-gray-900">
                              {bed.available}/{bed.total}
                            </span>
                          </div>
                          <div className="relative pt-1">
                            <div className="overflow-hidden h-2 text-xs flex rounded-full bg-gray-200">
                              <div
                                style={{ width: `${percentage}%`, backgroundColor: color }}
                                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500"
                              ></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              <span>{bed.available} available</span>
                              <span>{Math.round(percentage)}% capacity</span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors group">
                      <FaPhone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-medium group-hover:underline">Call</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors group">
                      <FaDirections className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-medium group-hover:underline">Directions</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors group">
                      <FaMapMarkedAlt className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-medium group-hover:underline">Emergency Route</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Hospital Details Modal */}
        {selectedHospital && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
              {/* Background overlay */}
              <div 
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={() => setSelectedHospital(null)}
              ></div>

              {/* Modal panel */}
              <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <MdLocalHospital className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedHospital.name}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedHospital(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <FaPhone className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Contact</p>
                        <p className="font-medium">{selectedHospital.contact}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium">{selectedHospital.address}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1 flex items-center justify-center gap-1">
                          <FaMapMarkerAlt className="w-3 h-3" />
                          Distance
                        </p>
                        <p className="text-lg font-bold text-gray-900">{selectedHospital.distance}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1 flex items-center justify-center gap-1">
                          <FaClock className="w-3 h-3" />
                          Wait Time
                        </p>
                        <p className="text-lg font-bold text-gray-900">{selectedHospital.waitTime}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <h4 className="font-medium text-gray-900 mb-2">Bed Availability</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {(['icu', 'general'] as const).map((bedType) => {
                          const bed = selectedHospital.beds[bedType]
                          return (
                            <div key={bedType} className="bg-gray-50 rounded-lg p-3">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm text-gray-600 capitalize">{bedType}</span>
                                <span className="font-bold">{bed.available}/{bed.total}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                                  style={{ width: `${(bed.available / bed.total) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2">
                      <FaPhone className="w-5 h-5" />
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        
        .stats-card:hover {
          animation: pulse 2s infinite;
        }
      `}</style>
    </div>
  )
}