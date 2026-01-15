'use client'

import { useState, useRef, ChangeEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const imgContainer = "https://www.figma.com/api/mcp/asset/f1ad9286-7b6a-47f4-97ae-7ea33b34e284"
const imgContainer1 = "https://www.figma.com/api/mcp/asset/8c88fca7-0be2-434a-b222-d55eab3defb3"
const imgContainer2 = "https://www.figma.com/api/mcp/asset/3490e5a2-fb2a-42fe-b3cf-1836bacf5d9f"
const imgContainer3 = "https://www.figma.com/api/mcp/asset/0ec69ceb-7fac-4504-91e1-d6eae050eeb1"
const imgCamera = "https://www.figma.com/api/mcp/asset/918ea005-0a70-451b-9732-ff5f72e98916"
const imgUpload = "https://www.figma.com/api/mcp/asset/77501aae-89bf-40a6-a891-638f1ab23105"
const imgBack = "https://www.figma.com/api/mcp/asset/9d19d295-e8f9-46d9-95a4-a0cf689bdeeb"
const imgCheck = "https://www.figma.com/api/mcp/asset/4fef7f5a-feb5-42df-a45e-cc1c0bb81d05"

type Severity = 'critical' | 'serious' | 'moderate' | 'minor' | null

interface UploadedFile {
  id: string
  file: File
  preview: string
  name: string
  size: string
}

export default function ReportEmergencyStep2() {
  const [selectedSeverity, setSelectedSeverity] = useState<Severity>(null)
  const [description, setDescription] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const severityOptions = [
    { 
      id: 'critical' as Severity, 
      label: 'Critical', 
      sublabel: 'Life-threatening, immediate danger',
      color: 'bg-red-500',
      borderColor: 'border-red-500',
      icon: imgContainer 
    },
    { 
      id: 'serious' as Severity, 
      label: 'Serious', 
      sublabel: 'Needs urgent medical attention',
      color: 'bg-orange-500',
      borderColor: 'border-orange-500',
      icon: imgContainer1 
    },
    { 
      id: 'moderate' as Severity, 
      label: 'Moderate', 
      sublabel: 'Stable but requires assistance',
      color: 'bg-yellow-500',
      borderColor: 'border-yellow-500',
      icon: imgContainer2 
    },
    { 
      id: 'minor' as Severity, 
      label: 'Minor', 
      sublabel: 'Non-urgent situation',
      color: 'bg-green-500',
      borderColor: 'border-green-500',
      icon: imgContainer3 
    },
  ]

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    setIsUploading(true)
    
    Array.from(files).forEach((file) => {
      // Check file type
      if (!file.type.match('image.*')) {
        alert('Please upload image files only')
        return
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const newFile: UploadedFile = {
          id: Date.now().toString(),
          file,
          preview: e.target?.result as string,
          name: file.name.length > 15 ? file.name.substring(0, 12) + '...' : file.name,
          size: formatFileSize(file.size)
        }
        
        setUploadedFiles(prev => [...prev, newFile])
        setIsUploading(false)
      }
      reader.readAsDataURL(file)
    })
  }

  const handleCameraClick = () => {
    if (cameraInputRef.current) {
      cameraInputRef.current.click()
    }
  }

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' bytes'
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
    else return (bytes / 1048576).toFixed(1) + ' MB'
  }

  const isContinueDisabled = !selectedSeverity || description.trim().length < 10

  return (
    <div className="bg-white min-h-screen">
      {/* Top Navigation Bar */}
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link href="/report-emergency" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Step 1
          </Link>
          <div className="text-sm text-gray-500">
            Step 2 of 3
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="font-bold text-2xl md:text-3xl text-[#101828] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Emergency Details
          </h1>
          <p className="text-gray-600 max-w-md mx-auto leading-relaxed" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Provide specific information to help responders understand the situation
          </p>
        </div>

        {/* Step Indicator - Minimal */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`
                rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium transition-all
                ${step === 1 
                  ? 'bg-green-100 text-green-700 border border-green-200' 
                  : step === 2
                  ? 'bg-[#db3f4d] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-400'
                }
              `}>
                {step === 1 ? (
                  <div className="w-4 h-4 relative">
                    <Image src={imgCheck} alt="Completed" fill className="object-contain" unoptimized />
                  </div>
                ) : step}
              </div>
              {step < 3 && (
                <div className={`
                  w-12 h-0.5 mx-2 transition-colors
                  ${step === 1 ? 'bg-green-200' : 'bg-gray-200'}
                `} />
              )}
            </div>
          ))}
        </div>

        {/* Severity Selection */}
        <div className="mb-10">
          <h2 className="font-semibold text-lg text-[#101828] mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>
            How severe is the emergency?
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {severityOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedSeverity(option.id)}
                className={`
                  group p-4 rounded-xl border transition-all duration-200
                  flex items-center gap-3
                  hover:shadow-sm
                  ${selectedSeverity === option.id
                    ? `${option.borderColor} border-2 bg-${option.color.replace('bg-', '')}/5`
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                  }
                `}
              >
                {/* Icon */}
                <div className={`
                  w-8 h-8 rounded-lg flex items-center justify-center
                  ${selectedSeverity === option.id ? option.color : 'bg-gray-100 group-hover:bg-gray-200'}
                `}>
                  <div className="w-4 h-4 relative">
                    <Image 
                      src={option.icon} 
                      alt={option.label} 
                      fill 
                      className="object-contain" 
                      unoptimized 
                    />
                  </div>
                </div>

                {/* Label */}
                <div className="text-left">
                  <p className={`
                    font-semibold text-sm transition-colors
                    ${selectedSeverity === option.id 
                      ? `${option.color.replace('bg-', 'text-')}` 
                      : 'text-gray-800'
                    }
                  `}>
                    {option.label}
                  </p>
                  <p className="text-xs text-gray-500 leading-tight">
                    {option.sublabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-lg text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
              Describe the situation
            </h2>
            <span className={`text-xs ${description.length < 10 ? 'text-gray-400' : 'text-green-600'}`}>
              {description.length}/10 characters minimum
            </span>
          </div>
          
          <div className="relative">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please provide details about what happened, number of people involved, any visible injuries, immediate dangers, and location specifics..."
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#db3f4d]/20 focus:border-[#db3f4d] focus:outline-none transition-all resize-none"
              rows={4}
              style={{ fontFamily: 'Arial, sans-serif' }}
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-400">
              {description.length}/500
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="mb-10">
          <h2 className="font-semibold text-lg text-[#101828] mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>
            Add photos (Optional)
          </h2>
          
          {/* Hidden Inputs */}
          <input
            type="file"
            ref={cameraInputRef}
            className="hidden"
            accept="image/*"
            capture="environment"
            onChange={handleFileUpload}
          />
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
          />
          
          {/* Upload Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <button
              onClick={handleCameraClick}
              disabled={isUploading}
              className="p-4 border border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 relative">
                  <Image src={imgCamera} alt="Camera" fill className="object-contain" unoptimized />
                </div>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-800">Take Photo</p>
                <p className="text-xs text-gray-500">Use camera</p>
              </div>
            </button>
            
            <button
              onClick={handleUploadClick}
              disabled={isUploading}
              className="p-4 border border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 relative">
                  <Image src={imgUpload} alt="Upload" fill className="object-contain" unoptimized />
                </div>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-800">Upload Files</p>
                <p className="text-xs text-gray-500">From device</p>
              </div>
            </button>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              Uploading photos...
            </div>
          )}

          {/* Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-3">
                Uploaded photos ({uploadedFiles.length})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="relative group">
                    <div className="aspect-square rounded-lg overflow-hidden border border-gray-200">
                      <Image
                        src={file.preview}
                        alt={file.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => removeFile(file.id)}
                        className="bg-white/90 hover:bg-white text-red-600 rounded-full w-8 h-8 flex items-center justify-center"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="mt-1">
                      <p className="text-xs text-gray-600 truncate">{file.name}</p>
                      <p className="text-xs text-gray-400">{file.size}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-12">
          <Link href="/report-emergency" className="flex-1">
            <button className="w-full py-3.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              <div className="w-4 h-4 relative">
                <Image src={imgBack} alt="Back" fill className="object-contain" unoptimized />
              </div>
              <span className="font-medium text-gray-700">Back</span>
            </button>
          </Link>
          
          <Link 
            href={!isContinueDisabled ? "/report-emergency/step3" : "#"}
            onClick={(e) => isContinueDisabled && e.preventDefault()}
            className="flex-1"
          >
            <button
              disabled={isContinueDisabled}
              className={`
                w-full py-3.5 rounded-xl font-medium text-base transition-all duration-200
                flex items-center justify-center gap-2
                ${!isContinueDisabled
                  ? 'bg-[#db3f4d] text-white hover:bg-[#c02e3a] shadow-sm hover:shadow'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              Continue to Location
              <svg 
                className={`w-4 h-4 transition-transform ${!isContinueDisabled ? 'group-hover:translate-x-1' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </Link>
        </div>

        {/* Emergency Notice */}
        <div className="bg-gradient-to-r from-red-50/50 to-red-50/30 border border-red-200 rounded-xl p-5 max-w-lg mx-auto">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800 mb-1">Immediate Danger?</h3>
              <p className="text-sm text-gray-600 mb-3">
                If there is immediate threat to life or ongoing violence
              </p>
              <a 
                href="tel:911" 
                className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call 911 immediately
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Photos help responders assess the situation. Upload clear images of the location, injuries, or hazards.
          </p>
        </div>
      </div>
    </div>
  )
}