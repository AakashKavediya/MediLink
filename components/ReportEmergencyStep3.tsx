'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'

const imgCheck = "https://www.figma.com/api/mcp/asset/97354c16-8b2c-4f54-8bd1-66f3a40488bc"
const imgMapPin = "https://www.figma.com/api/mcp/asset/3a6aca6e-a8c4-4c8b-8b7b-92e9ca3462e1"
const imgLocation = "https://www.figma.com/api/mcp/asset/610cad88-bb5d-4ec0-a943-43535fabc555"
const imgCall = "https://www.figma.com/api/mcp/asset/6fae4eab-85fb-403d-bd37-09309ba348a1"
const imgBack = "https://www.figma.com/api/mcp/asset/8aa4551f-0d56-4554-bed4-cd9154b27b51"

// Google Maps API Key
const GOOGLE_MAPS_API_KEY = 'AIzaSyCnhKebAHmW0ge3n9bw3GmOcHafA9bB6Uc'

interface Location {
  address: string
  latitude: number | null
  longitude: number | null
  accuracy: number | null
  isLoading: boolean
  error: string | null
}

declare global {
  interface Window {
    google: any
    initMap: () => void
  }
}

export default function ReportEmergencyStep3() {
  const [location, setLocation] = useState<Location>({
    address: '',
    latitude: null,
    longitude: null,
    accuracy: null,
    isLoading: false,
    error: null
  })

  const [emergencySummary, setEmergencySummary] = useState({
    type: 'Medical Emergency',
    severity: 'Critical',
    description: 'Severe chest pain, difficulty breathing'
  })

  const [map, setMap] = useState<any>(null)
  const [marker, setMarker] = useState<any>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  // Get location from localStorage on mount (simulating previous steps)
  useEffect(() => {
    // Simulate getting data from previous steps
    const storedType = localStorage.getItem('emergencyType') || 'Medical Emergency'
    const storedSeverity = localStorage.getItem('emergencySeverity') || 'Critical'
    const storedDesc = localStorage.getItem('emergencyDescription') || 'Severe chest pain, difficulty breathing'
    
    setEmergencySummary({
      type: storedType,
      severity: storedSeverity,
      description: storedDesc
    })
  }, [])

  // Initialize map when Google Maps loads
  useEffect(() => {
    if (window.google && mapRef.current && !map) {
      const defaultCenter = { lat: 40.7128, lng: -74.0060 } // New York as fallback
      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center: defaultCenter,
        zoom: 12,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: [
          {
            featureType: "all",
            elementType: "labels.text.fill",
            stylers: [{ saturation: 36 }, { color: "#000000" }, { lightness: 40 }]
          },
          {
            featureType: "all",
            elementType: "labels.text.stroke",
            stylers: [{ visibility: "on" }, { color: "#000000" }, { lightness: 16 }]
          },
          {
            featureType: "all",
            elementType: "labels.icon",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "administrative",
            elementType: "geometry.fill",
            stylers: [{ color: "#000000" }, { lightness: 20 }]
          },
          {
            featureType: "administrative",
            elementType: "geometry.stroke",
            stylers: [{ color: "#000000" }, { lightness: 17 }, { weight: 1.2 }]
          },
          {
            featureType: "landscape",
            elementType: "geometry",
            stylers: [{ color: "#f0f4f8" }, { lightness: 20 }]
          },
          {
            featureType: "poi",
            elementType: "geometry",
            stylers: [{ color: "#e8f4fd" }, { lightness: 21 }]
          },
          {
            featureType: "road.highway",
            elementType: "geometry.fill",
            stylers: [{ color: "#ffffff" }, { lightness: 17 }]
          },
          {
            featureType: "road.highway",
            elementType: "geometry.stroke",
            stylers: [{ color: "#ffffff" }, { lightness: 29 }, { weight: 0.2 }]
          },
          {
            featureType: "road.arterial",
            elementType: "geometry",
            stylers: [{ color: "#ffffff" }, { lightness: 18 }]
          },
          {
            featureType: "road.local",
            elementType: "geometry",
            stylers: [{ color: "#ffffff" }, { lightness: 16 }]
          },
          {
            featureType: "transit",
            elementType: "geometry",
            stylers: [{ color: "#f2f2f2" }, { lightness: 19 }]
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#e9e9e9" }, { lightness: 17 }]
          }
        ]
      })

      setMap(mapInstance)
    }
  }, [])

  // Update map when location changes
  useEffect(() => {
    if (map && location.latitude && location.longitude) {
      const position = { lat: location.latitude, lng: location.longitude }
      
      // Center map on location
      map.setCenter(position)
      map.setZoom(16) // Zoom in for better detail

      // Remove previous marker if exists
      if (marker) {
        marker.setMap(null)
      }

      // Create new marker with custom icon
      const newMarker = new window.google.maps.Marker({
        position,
        map,
        title: 'Your Location',
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          fillColor: '#db3f4d',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
          scale: 10
        },
        animation: window.google.maps.Animation.DROP
      })

      // Add accuracy circle
      if (location.accuracy) {
        const accuracyCircle = new window.google.maps.Circle({
          strokeColor: '#db3f4d',
          strokeOpacity: 0.2,
          strokeWeight: 1,
          fillColor: '#db3f4d',
          fillOpacity: 0.1,
          map,
          center: position,
          radius: location.accuracy
        })
      }

      setMarker(newMarker)

      // Add info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; font-family: Arial, sans-serif;">
            <strong style="color: #db3f4d;">📍 Emergency Location</strong><br>
            <span style="font-size: 12px;">${location.address}</span><br>
            <small style="color: #666; font-size: 11px;">Accuracy: ${location.accuracy?.toFixed(0)} meters</small>
          </div>
        `
      })

      newMarker.addListener('click', () => {
        infoWindow.open(map, newMarker)
      })

      // Auto-open info window
      setTimeout(() => {
        infoWindow.open(map, newMarker)
      }, 500)
    }
  }, [map, location.latitude, location.longitude, location.accuracy])

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocation(prev => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
        isLoading: false
      }))
      return
    }

    setLocation(prev => ({ ...prev, isLoading: true, error: null }))

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords
        
        try {
          // Use Google Geocoding API for reverse geocoding
          const address = await reverseGeocodeGoogle(latitude, longitude)
          
          setLocation({
            address: address || `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}`,
            latitude,
            longitude,
            accuracy,
            isLoading: false,
            error: null
          })
        } catch (error) {
          // If reverse geocoding fails, use coordinates
          setLocation({
            address: `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}`,
            latitude,
            longitude,
            accuracy,
            isLoading: false,
            error: null
          })
        }
      },
      (error) => {
        let errorMessage = 'Unable to retrieve your location'
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Please enable location services in your browser settings.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is currently unavailable.'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.'
            break
        }
        
        setLocation(prev => ({
          ...prev,
          error: errorMessage,
          isLoading: false
        }))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )
  }

  const reverseGeocodeGoogle = async (lat: number, lng: number): Promise<string> => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
      )
      
      if (!response.ok) throw new Error('Geocoding failed')
      
      const data = await response.json()
      
      if (data.status === 'OK' && data.results[0]) {
        return data.results[0].formatted_address
      }
      
      return ''
    } catch (error) {
      console.error('Google Geocoding error:', error)
      
      // Fallback to OpenStreetMap if Google fails
      try {
        const osmResponse = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
        )
        
        if (osmResponse.ok) {
          const osmData = await osmResponse.json()
          if (osmData.display_name) {
            return osmData.display_name.split(',').slice(0, 3).join(', ')
          }
        }
      } catch (osmError) {
        console.error('OSM fallback error:', osmError)
      }
      
      return ''
    }
  }

  const handleAddressChange = (value: string) => {
    setLocation(prev => ({ ...prev, address: value }))
    
    // Geocode the entered address
    if (value.trim().length > 3) {
      geocodeAddress(value)
    }
  }

  const geocodeAddress = async (address: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_MAPS_API_KEY}`
      )
      
      if (!response.ok) return
      
      const data = await response.json()
      
      if (data.status === 'OK' && data.results[0]) {
        const location = data.results[0].geometry.location
        setLocation(prev => ({
          ...prev,
          latitude: location.lat,
          longitude: location.lng,
          accuracy: 100 // Default accuracy for geocoded addresses
        }))
      }
    } catch (error) {
      console.error('Address geocoding error:', error)
    }
  }

  const handleSubmitEmergency = () => {
    if (!location.address.trim()) {
      alert('Please provide a location or use current location')
      return
    }

    // Simulate API call
    const emergencyData = {
      ...emergencySummary,
      location: {
        address: location.address,
        coordinates: location.latitude && location.longitude 
          ? { lat: location.latitude, lng: location.longitude }
          : null,
        accuracy: location.accuracy
      },
      timestamp: new Date().toISOString(),
      reportId: `EMG-${Date.now().toString().slice(-6)}`
    }

    console.log('Submitting emergency:', emergencyData)
    
    // In a real app, you would send this to your API
    const confirmationMessage = `🚨 Emergency Reported Successfully!\n\n🔢 Report ID: ${emergencyData.reportId}\n📋 Type: ${emergencyData.type}\n⚠️ Severity: ${emergencyData.severity}\n📍 Location: ${emergencyData.location.address.substring(0, 50)}...\n\nHelp is on the way! Estimated arrival: 5-8 minutes.`
    
    alert(confirmationMessage)
    
    // Clear localStorage and redirect
    localStorage.clear()
    window.location.href = '/dashboard'
  }

  const isSubmitDisabled = !location.address.trim()

  return (
    <>
      {/* Load Google Maps API */}
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`}
        strategy="afterInteractive"
      />
      
      <div className="bg-white min-h-screen">
        {/* Top Navigation Bar */}
        <div className="border-b border-gray-100 px-6 py-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/report-emergency/step2" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Details
            </Link>
            <div className="text-sm text-gray-500">
              Step 3 of 3
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="font-bold text-2xl md:text-3xl text-[#101828] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Location Details
            </h1>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Provide your location so responders can reach you quickly
            </p>
          </div>

          {/* Step Indicator - Minimal */}
          <div className="flex items-center justify-center gap-3 mb-10">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`
                  rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium transition-all
                  ${step === 3 
                    ? 'bg-[#db3f4d] text-white shadow-sm' 
                    : 'bg-green-100 text-green-700 border border-green-200'
                  }
                `}>
                  {step < 3 ? (
                    <div className="w-4 h-4 relative">
                      <Image src={imgCheck} alt="Completed" fill className="object-contain" unoptimized />
                    </div>
                  ) : step}
                </div>
                {step < 3 && (
                  <div className={`
                    w-12 h-0.5 mx-2 transition-colors
                    ${step === 1 ? 'bg-green-200' : 'bg-green-200'}
                  `} />
                )}
              </div>
            ))}
          </div>

          {/* Google Map Container */}
          <div className="mb-6 border border-gray-200 rounded-xl overflow-hidden h-64 relative">
            <div 
              ref={mapRef} 
              className="w-full h-full"
            />
            
            {/* Loading overlay */}
            {location.isLoading && (
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/95 rounded-lg p-4 flex flex-col items-center gap-3 shadow-lg">
                  <div className="relative">
                    <div className="animate-ping absolute inset-0 rounded-full bg-blue-500/30"></div>
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700">Getting your location...</p>
                    <p className="text-xs text-gray-500 mt-1">Please allow location access</p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Map controls overlay */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button
                onClick={getCurrentLocation}
                className="bg-white rounded-lg p-2 shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
                title="Center on my location"
              >
                <div className="w-5 h-5 relative">
                  <Image src={imgLocation} alt="My location" fill className="object-contain" unoptimized />
                </div>
              </button>
            </div>
            
            {/* Location accuracy indicator */}
            {location.accuracy && (
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <p className="text-xs text-gray-700">
                    Accuracy: <span className="font-semibold">{location.accuracy.toFixed(0)} meters</span>
                  </p>
                </div>
              </div>
            )}
            
            {/* Coordinates display */}
            {location.latitude && location.longitude && (
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-gray-200">
                <p className="text-xs text-gray-700 font-mono">
                  {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </p>
              </div>
            )}
          </div>

          {/* Location Status */}
          {location.error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-red-700 font-medium">{location.error}</p>
                  <p className="text-xs text-red-600 mt-1">
                    Please enter your address manually below
                  </p>
                </div>
              </div>
            </div>
          )}

          {location.latitude && location.longitude && !location.error && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-green-700 font-medium">
                    Location detected with {location.accuracy?.toFixed(0) || 'unknown'} meter accuracy
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    This location will be shared with emergency responders
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Current Location Button */}
          <button
            onClick={getCurrentLocation}
            disabled={location.isLoading}
            className="w-full mb-6 p-4 border border-blue-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${location.isLoading ? 'bg-blue-100' : 'bg-blue-50 group-hover:bg-blue-100'}`}>
              {location.isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
              ) : (
                <div className="w-5 h-5 relative">
                  <Image src={imgLocation} alt="Location" fill className="object-contain" unoptimized />
                </div>
              )}
            </div>
            <div className="text-left flex-1">
              <p className="font-medium text-blue-700">
                {location.isLoading ? 'Detecting your location...' : 'Use Current Location'}
              </p>
              <p className="text-xs text-blue-600">
                {location.isLoading ? 'Please wait while we get your precise location...' : 'Automatically detect your position using GPS'}
              </p>
            </div>
            {location.latitude && location.longitude && !location.isLoading && (
              <div className="flex items-center gap-1 text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-lg">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Located
              </div>
            )}
          </button>

          {/* Manual Address Input */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-lg text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                Or enter address manually
              </h2>
              {location.address && (
                <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                  ✓ Address provided
                </span>
              )}
            </div>
            
            <div className="relative">
              <input
                type="text"
                value={location.address}
                onChange={(e) => handleAddressChange(e.target.value)}
                placeholder="Enter street address, building name, or nearby landmark..."
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#db3f4d]/20 focus:border-[#db3f4d] focus:outline-none transition-all pr-12"
                style={{ fontFamily: 'Arial, sans-serif' }}
              />
              <button
                onClick={() => {
                  if (location.address.trim() && map) {
                    geocodeAddress(location.address)
                  }
                }}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors p-1 hover:bg-blue-50 rounded-lg"
                title="Search this address on map"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">
                Be specific: Include floor, apartment number, or room if applicable.
              </p>
              {location.address.length > 0 && (
                <p className="text-xs text-gray-400">
                  {location.address.length} characters
                </p>
              )}
            </div>
          </div>

          {/* Emergency Summary */}
          <div className="mb-8 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              Emergency Summary
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-100">
                <span className="text-sm text-gray-600">Emergency Type</span>
                <span className="font-medium text-gray-800">{emergencySummary.type}</span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-100">
                <span className="text-sm text-gray-600">Severity Level</span>
                <span className={`
                  font-medium px-3 py-1 rounded-full text-sm
                  ${emergencySummary.severity === 'Critical' ? 'bg-red-100 text-red-700 border border-red-200' :
                    emergencySummary.severity === 'Serious' ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                    emergencySummary.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                    'bg-green-100 text-green-700 border border-green-200'}
                `}>
                  {emergencySummary.severity}
                </span>
              </div>
              
              {emergencySummary.description && (
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <span className="text-sm text-gray-600 block mb-1">Description</span>
                  <p className="text-sm text-gray-800">{emergencySummary.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-12">
            <Link href="/report-emergency/step2" className="flex-1">
              <button className="w-full py-3.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 group">
                <div className="w-4 h-4 relative">
                  <Image src={imgBack} alt="Back" fill className="object-contain" unoptimized />
                </div>
                <span className="font-medium text-gray-700">Back to Details</span>
              </button>
            </Link>
            
            <button
              onClick={handleSubmitEmergency}
              disabled={isSubmitDisabled}
              className={`
                flex-1 py-3.5 rounded-xl font-medium text-base transition-all duration-200
                flex items-center justify-center gap-2 group relative overflow-hidden
                ${!isSubmitDisabled
                  ? 'bg-gradient-to-r from-[#db3f4d] via-[#e53935] to-[#ff5252] text-white hover:shadow-lg hover:shadow-red-200/50'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Emergency
              </span>
              {!isSubmitDisabled && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              )}
            </button>
          </div>

          {/* Emergency Notice */}
          <div className="bg-gradient-to-r from-red-50 via-red-50/80 to-red-50 border border-red-200 rounded-xl p-5 max-w-lg mx-auto shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">Immediate Danger?</h3>
                <p className="text-sm text-gray-600 mb-3">
                  If this is a life-threatening emergency with immediate danger, call 911 immediately.
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <a 
                    href="tel:911" 
                    className="inline-flex items-center justify-center gap-2 text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <div className="w-4 h-4 relative">
                      <Image src={imgCall} alt="Call" fill className="object-contain" unoptimized />
                    </div>
                    Call 911 Now
                  </a>
                  <span className="text-xs text-gray-500 text-center sm:text-left">
                    Direct emergency services line
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Help Text */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Your precise location helps emergency responders reach you faster. Every second counts.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}