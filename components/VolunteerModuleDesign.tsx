'use client'

// Volunteer Incident Tasks module layout generated from Figma.
// Uses standard React + Tailwind, matching the existing project stack.

export default function VolunteerModuleDesign() {
  const imgIcon = "https://www.figma.com/api/mcp/asset/5f1687a7-7395-4449-b20f-9621726390f8";
  const imgIcon1 = "https://www.figma.com/api/mcp/asset/5bde63c3-8e4c-4e16-b544-3306dbec1207";
  const imgIcon2 = "https://www.figma.com/api/mcp/asset/4643ff15-e407-4a19-a9c1-9885746b883c";
  const imgIcon3 = "https://www.figma.com/api/mcp/asset/a8ceba8c-3789-4b68-931a-7b5b13f486c9";
  const imgIcon4 = "https://www.figma.com/api/mcp/asset/3fda83e8-c1bf-48eb-9986-fdb120b96b93";
  const imgIcon5 = "https://www.figma.com/api/mcp/asset/378142cf-c0a5-46b0-a49a-38a932d684e0";
  const imgIcon6 = "https://www.figma.com/api/mcp/asset/ebc01ce1-7abb-417b-a053-869092cb464a";
  const imgIcon7 = "https://www.figma.com/api/mcp/asset/e211208b-78e4-4f1f-819c-10c2271ef714";
  const imgIcon8 = "https://www.figma.com/api/mcp/asset/9c8ad6c4-6cf6-4421-baf7-c27d775e3184";
  const imgIcon9 = "https://www.figma.com/api/mcp/asset/6a64d2e3-642f-4aa8-951e-86179e04a398";
  const imgIcon10 = "https://www.figma.com/api/mcp/asset/e6796b40-4e58-4274-a0bf-77661b40a22d";
  const imgIcon11 = "https://www.figma.com/api/mcp/asset/3944daa9-8c43-46a3-b1cd-479f10ff3339";
  const imgIcon12 = "https://www.figma.com/api/mcp/asset/63608e9d-ec73-4696-9605-b1f713779b43";
  const imgIcon13 = "https://www.figma.com/api/mcp/asset/7063a5db-c5c7-4c27-aa4b-82f92ccbdbcc";

  return (
    <div className="bg-white flex flex-col items-start min-h-screen" data-name="Volunteer Module Design">
      <div className="bg-[#f9fafb] flex w-full items-start">
        {/* Sidebar */}
        <aside className="bg-white border-r border-[#e5e7eb] w-[256px]">
          <div className="border-b border-[#e5e7eb] px-6 pt-6 pb-4">
            <p className="font-bold text-[20px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
              MedResponse
            </p>
            <p className="mt-1 text-[14px] text-[#6a7282]" style={{ fontFamily: 'Arial, sans-serif' }}>
              Volunteer Portal
            </p>
          </div>

          <nav className="mt-7 px-4 space-y-2">
            <button className="flex w-full items-center gap-3 rounded-[10px] px-4 py-3 text-left text-[16px] text-[#364153]">
              <img src={imgIcon} alt="" className="h-5 w-5" />
              <span>Dashboard</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-[10px] bg-[#eff6ff] px-4 py-3 text-left text-[16px] text-[#155dfc]">
              <img src={imgIcon1} alt="" className="h-5 w-5" />
              <span>Incident Tasks</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-[10px] px-4 py-3 text-left text-[16px] text-[#364153]">
              <img src={imgIcon2} alt="" className="h-5 w-5" />
              <span>Live Navigation</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-[10px] px-4 py-3 text-left text-[16px] text-[#364153]">
              <img src={imgIcon3} alt="" className="h-5 w-5" />
              <span>Update Status</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-[10px] px-4 py-3 text-left text-[16px] text-[#364153]">
              <img src={imgIcon4} alt="" className="h-5 w-5" />
              <span>Alerts &amp; Notifications</span>
            </button>
          </nav>

          <div className="border-t border-[#e5e7eb] mt-auto px-4 pt-4 pb-6">
            <div className="flex items-center gap-3 rounded-[10px] px-4 py-3">
              <div className="h-10 w-10 rounded-full bg-[#dbeafe] flex items-center justify-center">
                <span className="text-[16px] text-[#155dfc]" style={{ fontFamily: 'Arial, sans-serif' }}>
                  JD
                </span>
              </div>
              <div>
                <p className="text-[14px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                  John Doe
                </p>
                <p className="text-[12px] text-[#6a7282]" style={{ fontFamily: 'Arial, sans-serif' }}>
                  Volunteer
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 rounded-[20px] overflow-hidden pl-8 pr-6 py-8">
          <div className="max-w-[1400px] mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-[24px] font-bold text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                Incident Tasks
              </h1>
              <p className="mt-1 text-[16px] text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                Manage and respond to assigned emergency incidents
              </p>
            </div>

            <div className="grid grid-cols-[minmax(0,520px)_minmax(0,1fr)] gap-8 items-start">
              {/* Left column: Active assignments list */}
              <section>
                <h2 className="text-[16px] font-bold text-[#101828] mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>
                  Active Assignments
                </h2>

                {/* Primary active card */}
                <div className="mb-4 rounded-[10px] border border-[#2b7fff] bg-[#eff6ff] shadow-sm p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[16px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      INC-2847
                    </p>
                    <span className="rounded-full border border-[#ffc9c9] bg-[#ffe2e2] px-3 py-1 text-[12px] text-[#c10007]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      CRITICAL
                    </span>
                  </div>
                  <p className="text-[14px] text-[#364153] mb-3" style={{ fontFamily: 'Arial, sans-serif' }}>
                    Medical Emergency
                  </p>
                  <div className="flex items-center gap-4 text-[12px] text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <span className="flex items-center gap-1">
                      <img src={imgIcon5} alt="" className="h-3 w-3" />
                      1.2 km
                    </span>
                    <span className="flex items-center gap-1">
                      <img src={imgIcon6} alt="" className="h-3 w-3" />
                      15 mins ago
                    </span>
                  </div>
                </div>

                {/* Secondary cards */}
                <div className="space-y-4">
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[16px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        INC-2849
                      </p>
                      <span className="rounded-full border border-[#ffd6a7] bg-[#ffedd4] px-3 py-1 text-[12px] text-[#ca3500]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        HIGH
                      </span>
                    </div>
                    <p className="text-[14px] text-[#364153] mb-3" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Traffic Accident
                    </p>
                    <div className="flex items-center gap-4 text-[12px] text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      <span className="flex items-center gap-1">
                        <img src={imgIcon5} alt="" className="h-3 w-3" />
                        3.5 km
                      </span>
                      <span className="flex items-center gap-1">
                        <img src={imgIcon6} alt="" className="h-3 w-3" />
                        22 mins ago
                      </span>
                    </div>
                  </div>

                  <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[16px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        INC-2851
                      </p>
                      <span className="rounded-full border border-[#ffc9c9] bg-[#ffe2e2] px-3 py-1 text-[12px] text-[#c10007]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        CRITICAL
                      </span>
                    </div>
                    <p className="text-[14px] text-[#364153] mb-3" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Fire Emergency
                    </p>
                    <div className="flex items-center gap-4 text-[12px] text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      <span className="flex items-center gap-1">
                        <img src={imgIcon5} alt="" className="h-3 w-3" />
                        2.8 km
                      </span>
                      <span className="flex items-center gap-1">
                        <img src={imgIcon6} alt="" className="h-3 w-3" />
                        5 mins ago
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Right column: Detail + actions */}
              <section className="space-y-6">
                {/* Incident overview */}
                <div className="rounded-[10px] bg-white shadow-sm p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[20px] font-bold text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        INC-2847
                      </p>
                      <p className="mt-1 text-[16px] text-[#364153]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Medical Emergency
                      </p>
                    </div>
                    <span className="rounded-full border border-[#ffc9c9] bg-[#ffe2e2] px-4 py-1 text-[14px] text-[#c10007]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      CRITICAL
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-[12px] text-[#4a5565] mb-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Time Reported
                      </p>
                      <p className="text-[14px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        15 mins ago
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] text-[#4a5565] mb-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Assigned By
                      </p>
                      <p className="text-[14px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        City Emergency Services
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location & navigation */}
                <div className="rounded-[10px] bg-white shadow-sm p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <img src={imgIcon7} alt="" className="h-5 w-5" />
                    <p className="text-[16px] font-bold text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Location &amp; Navigation
                    </p>
                  </div>

                  <div className="relative h-[192px] rounded-[10px] bg-[#f3f4f6] overflow-hidden mb-3">
                    {/* Simple grid background */}
                    <div className="absolute inset-0 opacity-60">
                      <div className="grid grid-cols-8 grid-rows-6 h-full">
                        {Array.from({ length: 48 }).map((_, i) => (
                          <div key={i} className="border border-[#e5e7eb]" />
                        ))}
                      </div>
                    </div>
                    {/* Current incident marker + route CTA */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-12 w-12 rounded-full bg-[#fb2c36] opacity-70 flex items-center justify-center shadow-lg">
                        <img src={imgIcon8} alt="" className="h-6 w-6" />
                      </div>
                    </div>
                    <button className="absolute right-4 top-4 rounded-full bg-[#155dfc] px-4 py-1 text-[14px] text-white shadow" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Route Preview
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-[12px] text-[#4a5565] mb-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Address
                      </p>
                      <p className="text-[14px] text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        123 Main St, Downtown
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] text-[#4a5565] mb-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Estimated Time
                      </p>
                      <p className="text-[14px] text-[#00a63e]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        8 mins
                      </p>
                    </div>
                  </div>
                </div>

                {/* Victim info */}
                <div className="rounded-[10px] bg-white shadow-sm p-6 space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <img src={imgIcon9} alt="" className="h-5 w-5" />
                    <p className="text-[16px] font-bold text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Victim Information
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[14px]">
                      <span className="text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Age
                      </span>
                      <span className="text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        45
                      </span>
                    </div>
                    <div className="flex justify-between text-[14px]">
                      <span className="text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Condition
                      </span>
                      <span className="text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Chest pain, breathing difficulty
                      </span>
                    </div>
                    <div className="flex justify-between text-[14px]">
                      <span className="text-[#4a5565]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Additional Notes
                      </span>
                      <span className="text-[#364153]" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Patient is conscious but in distress
                      </span>
                    </div>
                  </div>
                </div>

                {/* Notes from agency */}
                <div className="rounded-[10px] border border-[#bedbff] bg-[#eff6ff] p-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <img src={imgIcon10} alt="" className="h-5 w-5" />
                    <p className="text-[16px] font-bold text-[#101828]" style={{ fontFamily: 'Arial, sans-serif' }}>
                      Notes from Agency
                    </p>
                  </div>
                  <p className="text-[14px] text-[#364153]" style={{ fontFamily: 'Arial, sans-serif' }}>
                    First responder needed urgently. Ambulance dispatched but 15 mins away. Please provide immediate assistance.
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3">
                    <button
                      className="w-1/2 rounded-[10px] border border-[#ffa2a2] bg-white py-3 text-[16px] text-[#c10007]"
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Reject Task
                    </button>
                    <button
                      className="w-1/2 rounded-[10px] bg-[#00a63e] py-3 text-[16px] text-white"
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Accept Task
                    </button>
                  </div>
                  <button
                    className="w-full rounded-[10px] bg-[#155dfc] py-3 text-[16px] text-white"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >
                    Start Navigation
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

