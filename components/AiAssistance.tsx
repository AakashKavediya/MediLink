'use client'

import { useState, useRef, useEffect } from 'react'
import { FiSend, FiUpload, FiAlertTriangle, FiMapPin, FiActivity, FiAlertCircle, FiMessageSquare, FiChevronRight, FiCheckCircle } from 'react-icons/fi'
import { HiOutlineLightningBolt, HiOutlineChatAlt2, HiOutlineShieldCheck } from 'react-icons/hi'
import { MdOutlineHealthAndSafety, MdLocationOn, MdEmergency } from 'react-icons/md'

type Message = {
  id: number
  text: string
  sender: 'user' | 'ai'
  timestamp: string
}

type QuickAction = {
  label: string
  icon: React.ReactNode
  color: string
  bgColor: string
  prompt: string
}

// Static responses for each quick action
const staticResponses: Record<string, string> = {
  'Report Emergency': `🚨 **EMERGENCY ACTION REQUIRED**

**Immediate Steps:**
1. **CALL 112 or your local emergency number** immediately
2. **State clearly:** "This is a medical emergency"
3. **Provide your exact location** with address/landmarks
4. **Describe the situation:** Patient's condition, age, symptoms
5. **Follow dispatcher instructions** - don't hang up first

**While waiting for help:**
• Keep the patient calm and still
• Check breathing and pulse
• Do NOT give food or drink
• Have someone wait outside to guide responders
• Gather medications/medical history if available

**⚠️ DO NOT DELAY - Every second counts in emergencies.**`,

  'Nearest Hospital': `🏥 **FINDING NEAREST MEDICAL FACILITY**

**Recommended actions:**
1. **Use Google Maps/Apple Maps** and search "hospital emergency" or "urgent care"
2. **Call 102** for ambulance dispatch - they know nearest facilities
3. **Ask voice assistant:** "Hey Google/Siri, find nearest hospital"

**What to do when you arrive:**
• Go directly to EMERGENCY/RECEPTION
• State: "This is a medical emergency"
• Provide patient details immediately
• Have insurance/ID ready but don't delay treatment

**Emergency Transport Options:**
• Ambulance: Call 102 (most recommended)
• Personal vehicle: Only if safe and faster
• Never drive yourself if experiencing symptoms

**Key emergency numbers:**
• Ambulance: 102
• Police: 100
• Fire: 101
• General Emergency: 112`,

  'First Aid Steps': `🩹 **BASIC FIRST AID GUIDELINES**

**For BLEEDING:**
1. Apply direct pressure with clean cloth
2. Elevate wound above heart level
3. Continue pressure for 10-15 minutes
4. If bleeding soaks through, add more layers
5. **Seek medical help** for deep wounds

**For BURNS:**
1. Cool under running water for 20 minutes
2. Remove jewelry/clothing near burn
3. Cover with sterile dressing
4. **NEVER** use ice, butter, or ointments
5. Seek help for large or deep burns

**For CHOKING:**
1. Ask "Are you choking?" - if can't speak, act
2. Perform Heimlich maneuver (abdominal thrusts)
3. Continue until object dislodges or person unconscious
4. Call 112 if object not cleared quickly

**For FAINTING:**
1. Lay person flat, elevate legs
2. Loosen tight clothing
3. Ensure clear airway
4. Call 112 if not waking quickly

**Remember:** First aid is temporary. Always seek professional medical evaluation.`,

  'Symptom Check': `🤒 **CHEST PAIN & SHORTNESS OF BREATH ASSESSMENT**

**🚨 **RED FLAGS - CALL 112 IMMEDIATELY**:
• Crushing chest pressure or pain
• Pain radiating to arm/jaw/back
• Severe shortness of breath
• Dizziness or fainting
• Cold sweat, nausea
• Rapid or irregular heartbeat

**Possible causes requiring URGENT care:**
1. **Heart Attack** - Immediate emergency
2. **Pulmonary Embolism** - Life-threatening
3. **Pneumonia** - Needs medical attention
4. **Panic Attack** - Still needs evaluation

**What to do NOW:**
1. **STOP all activity** - sit or lie down
2. **Call 112** if any red flags present
3. **Chew 1 regular aspirin** (if no allergies)
4. **Stay calm** - anxiety worsens symptoms
5. **Have someone stay with you**

**⚠️ NEVER IGNORE:** Chest pain with shortness of breath is ALWAYS serious until proven otherwise by a doctor.`,

  'Burn Treatment': `🔥 **BURN INJURY TREATMENT**

**IMMEDIATE ACTIONS:**
1. **Cool the burn** under cool (not cold) running water for 20 minutes
2. **Remove jewelry/clothing** near burned area (unless stuck)
3. **Cover loosely** with sterile, non-fluffy dressing
4. **Take pain relief** like paracetamol if needed

**🚫 **NEVER DO THIS**:**
• Apply ice directly to burn
• Use butter, oil, or toothpaste
• Pop blisters
• Remove stuck clothing
• Apply adhesive bandages directly

**When to SEEK EMERGENCY CARE:**
• Burns larger than your palm
• Burns on face, hands, feet, or genitals
• Chemical or electrical burns
• Difficulty breathing (from smoke inhalation)
• Signs of infection (pus, redness spreading)

**Burn severity guide:**
• **1st degree:** Red, painful, no blisters
• **2nd degree:** Blisters, severe pain
• **3rd degree:** White/charred, may be painless (nerve damage)

**For all serious burns, go to emergency department immediately.**`,

  // Default response for general queries
  'default': `Hello! I'm MedLink AI Assistant. I'm here to provide emergency medical guidance.

For accurate medical advice, please:
1. **Call emergency services** (112) for life-threatening situations
2. **Consult a healthcare professional** for proper diagnosis
3. **Use this as general guidance only**

How else can I assist you today?`
}

export default function AiAssistance() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm MedLink AI Assistant. I'm here to help you with emergency guidance, incident reporting, and finding nearby resources. I can assist with:\n• Medical emergency guidance\n• First aid instructions\n• Symptom assessment\n• Finding nearby medical facilities\n• General health inquiries\n\nHow can I assist you today?",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [emergencyContacts] = useState([
    { name: 'Ambulance', number: '102', active: true },
    { name: 'Police', number: '100', active: true },
    { name: 'Fire', number: '101', active: true },
    { name: 'Emergency', number: '112', active: true }
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const quickActions: QuickAction[] = [
    {
      label: 'Report Emergency',
      icon: <MdEmergency className="w-4 h-4" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100',
      prompt: 'Report Emergency'
    },
    {
      label: 'Nearest Hospital',
      icon: <MdLocationOn className="w-4 h-4" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      prompt: 'Nearest Hospital'
    },
    {
      label: 'First Aid Steps',
      icon: <HiOutlineShieldCheck className="w-4 h-4" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100',
      prompt: 'First Aid Steps'
    },
    {
      label: 'Symptom Check',
      icon: <FiActivity className="w-4 h-4" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      prompt: 'Symptom Check'
    },
    {
      label: 'Burn Treatment',
      icon: <FiAlertCircle className="w-4 h-4" />,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 hover:bg-amber-100',
      prompt: 'Burn Treatment'
    }
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const callEmergency = (number: string, name: string) => {
    if (confirm(`Call ${name} at ${number}?`)) {
      window.open(`tel:${number}`, '_blank')
    }
  }

  // Function to get static response based on query
  const getStaticResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Check for quick action prompts
    if (userMessage === 'Report Emergency' || lowerMessage.includes('emergency') || lowerMessage.includes('report')) {
      return staticResponses['Report Emergency']
    }
    if (userMessage === 'Nearest Hospital' || lowerMessage.includes('hospital') || lowerMessage.includes('nearest')) {
      return staticResponses['Nearest Hospital']
    }
    if (userMessage === 'First Aid Steps' || lowerMessage.includes('first aid') || lowerMessage.includes('aid steps')) {
      return staticResponses['First Aid Steps']
    }
    if (userMessage === 'Symptom Check' || lowerMessage.includes('symptom') || lowerMessage.includes('chest pain')) {
      return staticResponses['Symptom Check']
    }
    if (userMessage === 'Burn Treatment' || lowerMessage.includes('burn') || lowerMessage.includes('treatment')) {
      return staticResponses['Burn Treatment']
    }
    
    // Default responses for other queries
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello! I'm MedLink AI Assistant. Please select one of the quick action buttons above for specific medical guidance, or type your question about emergency medical situations."
    }
    if (lowerMessage.includes('cpr') || lowerMessage.includes('resuscitation')) {
      return `**CPR Instructions (Adults):**
1. Check responsiveness - tap and shout
2. Call 112 for emergency help
3. Position hands: center of chest
4. Push hard and fast: 100-120 compressions/minute
5. Depth: 2 inches (5 cm)
6. Give 30 compressions then 2 breaths
7. Continue until help arrives or person recovers

**Note:** If untrained, do hands-only CPR (compressions only).`
    }
    if (lowerMessage.includes('bleed') || lowerMessage.includes('cut') || lowerMessage.includes('wound')) {
      return `**Bleeding Control:**
1. Apply direct pressure with clean cloth
2. Elevate wound above heart level
3. Maintain pressure for 10-15 minutes
4. If bleeding soaks through, add more layers (don't remove first)
5. For severe bleeding, call 112 immediately
6. Tourniquets only for life-threatening limb bleeding`
    }
    
    return staticResponses['default']
  }

  const handleQuickAction = async (prompt: string) => {
    setMessage(prompt)
    await handleSend(prompt)
  }

  const handleSend = async (customMessage?: string) => {
    const userMessage = customMessage || message
    if (!userMessage.trim()) return

    const newUserMessage: Message = {
      id: messages.length + 1,
      text: userMessage,
      sender: 'user',
      timestamp: getCurrentTime()
    }

    setMessages(prev => [...prev, newUserMessage])
    
    if (!customMessage) {
      setMessage('')
    }
    
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      const aiResponseText = getStaticResponse(userMessage)
      
      const aiResponse: Message = {
        id: messages.length + 2,
        text: aiResponseText,
        sender: 'ai',
        timestamp: getCurrentTime()
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 800) // 0.8 second delay for realistic feel
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const medicalTips = [
    "For cuts: Clean with soap and water, apply pressure to stop bleeding",
    "For burns: Cool under running water for 20 minutes, don't use ice",
    "CPR: 30 chest compressions then 2 rescue breaths",
    "Choking: Perform Heimlich maneuver, call emergency if unconscious",
    "Stroke: Remember FAST - Face, Arms, Speech, Time",
    "Heart attack: Call emergency immediately, chew aspirin if advised"
  ]

  const [currentTip, setCurrentTip] = useState(medicalTips[0])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip(prev => {
        const currentIndex = medicalTips.indexOf(prev)
        const nextIndex = (currentIndex + 1) % medicalTips.length
        return medicalTips[nextIndex]
      })
    }, 8000)
    
    return () => clearInterval(interval)
  }, [])

  // Rest of the UI remains exactly the same...
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              <span className="flex items-center gap-2">
                <HiOutlineLightningBolt className="text-green-500 animate-pulse" />
                MedLink AI Assistant
              </span>
            </h1>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full absolute top-0 opacity-75 animate-ping"></div>
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                Static Emergency Guidance System • Always Available
              </p>
            </div>
          </div>
          
          {/* Quick Tip Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 max-w-md">
            <div className="flex items-center gap-2 mb-1">
              <FiCheckCircle className="text-blue-500 w-4 h-4" />
              <span className="text-sm font-medium text-blue-800">Quick Tip:</span>
            </div>
            <p className="text-sm text-blue-700">{currentTip}</p>
          </div>
        </div>

        {/* Emergency Contacts Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FiAlertTriangle className="text-red-500 w-5 h-5" />
              <div>
                <span className="font-semibold text-gray-900">Emergency Hotlines</span>
                <p className="text-xs text-gray-500">Click to call immediately</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {emergencyContacts.map((contact) => (
                <button
                  key={contact.name}
                  onClick={() => callEmergency(contact.number, contact.name)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 ${
                    contact.name === 'Emergency' 
                      ? 'bg-red-100 hover:bg-red-200 text-red-700 border border-red-300 shadow-sm' 
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                  }`}
                >
                  <div className="font-bold text-lg">{contact.number}</div>
                  <div className="text-left">
                    <div className="font-medium text-sm">{contact.name}</div>
                    <div className="text-xs text-gray-500">24/7 Service</div>
                  </div>
                  <FiChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Chat Section */}
          <div className="md:col-span-2">
            {/* Quick Actions */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineChatAlt2 className="text-gray-600 w-5 h-5" />
                <h2 className="text-lg font-semibold text-gray-900">Quick Medical Assistance</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.prompt)}
                    disabled={isLoading}
                    className={`${action.bgColor} border border-gray-200 px-4 py-3 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <span className={action.color}>{action.icon}</span>
                    <span className="font-medium text-gray-800">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[500px] overflow-hidden flex flex-col">
              {/* Chat Header */}
              <div className="border-b border-gray-200 p-4 bg-gradient-to-r from-green-50 to-blue-50">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                      <MdOutlineHealthAndSafety className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">MedLink AI Assistant</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-sm text-gray-600">Static Guidance • Always Online</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-blue-500 text-white rounded-br-none'
                          : 'bg-green-50 border border-green-100 rounded-bl-none'
                      }`}
                    >
                      <div className="whitespace-pre-wrap text-sm md:text-base leading-relaxed">
                        {msg.text}
                      </div>
                      <div className={`text-xs mt-2 flex items-center gap-2 ${
                        msg.sender === 'user' ? 'text-blue-100' : 'text-green-600'
                      }`}>
                        {msg.sender === 'ai' ? (
                          <>
                            <span>MedLink AI</span>
                            <span>•</span>
                          </>
                        ) : null}
                        <span>{msg.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-green-50 border border-green-100 rounded-2xl rounded-bl-none p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                        <div>
                          <span className="text-sm text-green-600 font-medium">Processing your query...</span>
                          <p className="text-xs text-green-500">Accessing medical guidelines</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your medical question or use quick actions above..."
                      className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-sm md:text-base"
                      rows={2}
                      disabled={isLoading}
                    />
                    <div className="absolute left-4 top-3">
                      <FiMessageSquare className="text-gray-400 w-5 h-5" />
                    </div>
                    <div className="absolute right-3 bottom-3 text-xs text-gray-400">
                      {message.length}/500
                    </div>
                  </div>
                  <button
                    onClick={() => handleSend()}
                    disabled={isLoading || !message.trim()}
                    className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white p-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center shadow-md"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <FiSend className="w-6 h-6" />
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3 px-1">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleQuickAction("Report Emergency")}
                      className="text-xs text-gray-600 hover:text-red-600 hover:underline"
                    >
                      Report Emergency
                    </button>
                    <button 
                      onClick={() => handleQuickAction("First Aid Steps")}
                      className="text-xs text-gray-600 hover:text-green-600 hover:underline"
                    >
                      First Aid
                    </button>
                    <button 
                      onClick={() => handleQuickAction("Symptom Check")}
                      className="text-xs text-gray-600 hover:text-purple-600 hover:underline"
                    >
                      Symptom Check
                    </button>
                  </div>
                  <div className="text-xs text-gray-500">
                    Press Enter to send • Click quick actions for instant help
                  </div>
                </div>
              </div>
            </div>

            {/* Warning Banner */}
            <div className="mt-4 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <FiAlertTriangle className="text-red-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-red-800 font-semibold mb-1">
                    ⚠️ Important Medical Disclaimer
                  </p>
                  <p className="text-xs text-red-700">
                    This system provides general emergency guidance only. For life-threatening emergencies, 
                    CALL 112 or your local emergency number immediately. Always consult with qualified 
                    healthcare professionals for medical advice. Do not delay seeking professional 
                    medical care based on information provided here.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* System Status */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">System Status</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-green-600">Always Available</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Response System</span>
                  <span className="text-sm font-medium text-gray-900">Static Guidance</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <span className="text-sm font-medium text-green-600">100%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Response Time</span>
                  <span className="text-sm font-medium text-green-600">Instant</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Medical Topics</span>
                  <span className="text-sm font-medium text-gray-900">5 Key Areas</span>
                </div>
              </div>
            </div>

            {/* Quick Access Topics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FiMapPin className="text-blue-500" />
                Quick Access Topics
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                  <div className="font-medium text-red-800 mb-1">🚨 Emergency Response</div>
                  <p className="text-xs text-red-700">Step-by-step emergency protocols</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                  <div className="font-medium text-green-800 mb-1">🩹 First Aid Procedures</div>
                  <p className="text-xs text-green-700">Essential first aid techniques</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="font-medium text-blue-800 mb-1">🏥 Facility Locator</div>
                  <p className="text-xs text-blue-700">Finding medical help nearby</p>
                </div>
              </div>
            </div>

            {/* Recent Guidance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Available Guidance</h3>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                  <p className="text-sm text-gray-800">Emergency reporting protocols</p>
                  <span className="text-xs text-green-600 mt-1 block">Click "Report Emergency"</span>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-gray-800">Hospital location guidance</p>
                  <span className="text-xs text-blue-600 mt-1 block">Click "Nearest Hospital"</span>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                  <p className="text-sm text-gray-800">Burn treatment procedures</p>
                  <span className="text-xs text-amber-600 mt-1 block">Click "Burn Treatment"</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-3">System Features</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-xs text-gray-600">Emergency Topics</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">24/7</div>
                  <div className="text-xs text-gray-600">Availability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">0s</div>
                  <div className="text-xs text-gray-600">API Delay</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">100%</div>
                  <div className="text-xs text-gray-600">Reliability</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}