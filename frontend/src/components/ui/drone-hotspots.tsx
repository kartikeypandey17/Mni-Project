import React, { useState } from "react"
import { Crosshair, Camera, Satellite, BatteryCharging, Wind } from "lucide-react"

const HOTSPOTS = [
  {
    id: "gimbal",
    title: "3-Axis Stabilized Gimbal",
    subtitle: "8K Cinema + Thermal Optics",
    detail:
      "Dual-sensor stabilized payload with 0.005° angular vibration precision for shake-free 8K cinema and radiometric thermal scans.",
    spec: "8K 60fps · 14-Stop DR",
    x: 50,
    y: 58,
    icon: Camera,
  },
  {
    id: "rtk",
    title: "Dual-Band RTK GPS Module",
    subtitle: "Centimeter-Level Positioning",
    detail:
      "Multi-constellation RTK GNSS receiver locking onto GPS, GLONASS, and Galileo for 2 cm repeatable survey accuracy.",
    spec: "±2 cm RTK Accuracy",
    x: 50,
    y: 34,
    icon: Satellite,
  },
  {
    id: "rotors",
    title: "Carbon-Fiber Propellers",
    subtitle: "Low-Noise High-Thrust Blades",
    detail:
      "Quick-release aerodynamic carbon composite rotors engineered to sustain Level-6 winds up to 45 km/h with minimal acoustic signature.",
    spec: "45 km/h Wind Rating",
    x: 22,
    y: 36,
    icon: Wind,
  },
  {
    id: "battery",
    title: "Hot-Swap Smart Battery",
    subtitle: "Self-Heating LiPo Array",
    detail:
      "Intelligent BMS pack with real-time cell telemetry, 50-minute endurance, and fast-swap bay for zero downtime between flights.",
    spec: "50 min · 65W Fast Charge",
    x: 78,
    y: 38,
    icon: BatteryCharging,
  },
]

export function DroneHotspots() {
  const [activeId, setActiveId] = useState("gimbal")
  const active = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0]
  const ActiveIcon = active.icon

  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06] py-10 sm:py-14"
      style={{ background: "linear-gradient(180deg, #050508 0%, #070a10 50%, #050508 100%)" }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.35), transparent)" }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05] mb-3"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <Crosshair className="w-3.5 h-3.5" />
            Interactive Hardware Breakdown
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Tap Any{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Subsystem
            </span>
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Click any glowing node on the airframe to inspect the camera gimbal, RTK GPS, rotors, and smart battery architecture.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center rounded-3xl border border-white/10 p-5 sm:p-8"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.92) 0%, rgba(7,9,14,0.96) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Left: Drone Diagram with Interactive Hotspots */}
          <div className="relative rounded-2xl border border-white/10 bg-[#05080f] overflow-hidden p-4 sm:p-8 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage: "radial-gradient(rgba(0,240,255,0.4) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <img
              src="/drone-aero-x4-front.png"
              alt="Aero X4 hardware breakdown"
              className="relative z-0 w-full max-w-[440px] h-auto object-contain select-none pointer-events-none"
            />

            {HOTSPOTS.map((spot) => {
              const selected = spot.id === active.id
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  aria-label={`Inspect ${spot.title}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group focus:outline-none"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                >
                  <span className="relative flex items-center justify-center">
                    <span
                      className={`live-ping absolute inline-flex h-8 w-8 rounded-full ${
                        selected ? "bg-[#4ae176] opacity-70" : "bg-[#00f0ff] opacity-45"
                      }`}
                    />
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        selected
                          ? "bg-[#4ae176] border-white scale-125 shadow-[0_0_20px_#4ae176]"
                          : "bg-[#0a121e] border-[#00f0ff] group-hover:scale-110"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right: Subsystem Tabs + Active Spec Card */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {HOTSPOTS.map((spot) => {
                const Icon = spot.icon
                const selected = spot.id === active.id
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      selected
                        ? "border-[#00f0ff]/60 bg-[#00f0ff]/[0.1] text-white"
                        : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/25"
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${selected ? "text-[#00f0ff]" : "text-white/45"}`} />
                    <span className="truncate">{spot.title}</span>
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/45 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#00f0ff]/10 border border-[#00f0ff]/25 flex items-center justify-center">
                  <ActiveIcon className="w-5 h-5 text-[#00f0ff]" />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold text-[#4ae176] bg-[#4ae176]/10 border border-[#4ae176]/25"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  {active.spec}
                </span>
              </div>

              <div>
                <div
                  className="text-[10px] uppercase tracking-widest text-[#00f0ff]"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  {active.subtitle}
                </div>
                <h3
                  className="text-xl font-bold text-white mt-0.5"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {active.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                {active.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DroneHotspots
