import React, { useState } from "react"
import { Link } from "react-router-dom"
import { ShieldAlert, CheckCircle2, AlertTriangle, XCircle, Compass, ArrowRight } from "lucide-react"

const WEIGHT_CLASSES = [
  { id: "nano", label: "Nano (<250g)", example: "Mini Scout 4K", license: false, uinRequired: false },
  { id: "micro", label: "Micro (250g – 2kg)", example: "Phantom Pro 8K", license: true, uinRequired: true },
  { id: "small", label: "Small (2kg – 25kg)", example: "Raptor Heavy-Lift", license: true, uinRequired: true },
]

const ZONES = [
  {
    id: "green",
    label: "Open Farmland / Rural",
    zoneName: "GREEN ZONE",
    color: "#4ae176",
    icon: CheckCircle2,
    maxAlt: "120m (400 ft) AGL",
    clearance: "No prior ATC permission required",
    tip: "Ideal for agricultural spraying, mapping, and cinema shoots.",
  },
  {
    id: "yellow",
    label: "Urban / Near Airport (8–12 km)",
    zoneName: "YELLOW ZONE",
    color: "#fbbf24",
    icon: AlertTriangle,
    maxAlt: "60m (200 ft) AGL",
    clearance: "Requires Digital Sky / ATC clearance",
    tip: "Our verified hub owners assist with same-day Digital Sky filing.",
  },
  {
    id: "red",
    label: "Restricted / Airport (<5 km)",
    zoneName: "RED ZONE",
    color: "#f43f5e",
    icon: XCircle,
    maxAlt: "0m (No-Fly)",
    clearance: "Strictly prohibited without Central Govt permit",
    tip: "Operations banned unless authorized by MoCA / DGCA special exemption.",
  },
]

export function DgcaZoneChecker() {
  const [weightIdx, setWeightIdx] = useState(0)
  const [zoneIdx, setZoneIdx] = useState(0)

  const weight = WEIGHT_CLASSES[weightIdx]
  const zone = ZONES[zoneIdx]
  const ZoneIcon = zone.icon
  const needsPilot = weight.license && zone.id !== "red"

  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06] py-10 sm:py-14"
      style={{ background: "linear-gradient(180deg, #050508 0%, #070a10 50%, #050508 100%)" }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(74,225,118,0.35), transparent)" }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#4ae176] border border-[#4ae176]/25 bg-[#4ae176]/[0.05] mb-3"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <Compass className="w-3.5 h-3.5" />
            DGCA Compliance &amp; Airspace Tool
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Check{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #4ae176, #00f0ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Flight Rules
            </span>{" "}
            Before Takeoff
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Select your drone weight class and mission area to verify DGCA Digital Sky airspace clearance and pilot requirements.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 rounded-3xl border border-white/10 p-5 sm:p-8"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.92) 0%, rgba(7,9,14,0.96) 100%)",
            boxShadow: "0 0 50px rgba(74,225,118,0.05), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Left Selectors */}
          <div className="space-y-6">
            <div>
              <label
                className="block text-[11px] uppercase tracking-widest text-white/55 mb-2.5"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                1. Drone Weight Category
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {WEIGHT_CLASSES.map((w, i) => {
                  const active = i === weightIdx
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWeightIdx(i)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#00f0ff]/60 bg-[#00f0ff]/[0.09] shadow-[0_0_20px_rgba(0,240,255,0.12)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="text-xs font-bold text-white">{w.label}</div>
                      <div
                        className="text-[10px] text-white/45 mt-1"
                        style={{ fontFamily: "JetBrains Mono, monospace" }}
                      >
                        e.g. {w.example}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.08]">
              <label
                className="block text-[11px] uppercase tracking-widest text-white/55 mb-2.5"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                2. Mission Airspace Zone
              </label>
              <div className="space-y-2.5">
                {ZONES.map((z, i) => {
                  const Icon = z.icon
                  const active = i === zoneIdx
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneIdx(i)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? "bg-white/[0.06]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                      style={active ? { borderColor: `${z.color}88` } : {}}
                    >
                      <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
                        <Icon className="w-4 h-4 flex-shrink-0" style={{ color: z.color }} />
                        {z.label}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                        style={{
                          fontFamily: "JetBrains Mono, monospace",
                          color: z.color,
                          background: `${z.color}18`,
                          border: `1px solid ${z.color}40`,
                        }}
                      >
                        {z.zoneName}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Clearance Result */}
          <div
            className="rounded-2xl border bg-black/50 p-5 sm:p-6 flex flex-col justify-between space-y-5"
            style={{ borderColor: `${zone.color}44` }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2">
                  <ZoneIcon className="w-5 h-5" style={{ color: zone.color }} />
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ fontFamily: "JetBrains Mono, monospace", color: zone.color }}
                  >
                    {zone.zoneName} CLEARANCE
                  </span>
                </div>
                <ShieldAlert className="w-4 h-4 text-white/35" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                  <div
                    className="text-[10px] text-white/40 uppercase"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Max Altitude
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">{zone.maxAlt}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                  <div
                    className="text-[10px] text-white/40 uppercase"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Pilot License (RPC)
                  </div>
                  <div className="text-sm font-bold mt-0.5" style={{ color: needsPilot ? "#fbbf24" : "#4ae176" }}>
                    {zone.id === "red"
                      ? "Restricted"
                      : needsPilot
                      ? "Required (or Add Pilot)"
                      : "Not Required (Nano)"}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5 space-y-1">
                <div className="text-xs font-semibold text-white">{zone.clearance}</div>
                <p className="text-xs text-white/55 leading-relaxed">{zone.tip}</p>
              </div>
            </div>

            <Link
              to="/drones"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#001a2e] transition-all hover:opacity-90"
              style={{
                background: "linear-gradient(90deg, #4ae176, #00f0ff)",
                boxShadow: "0 0 20px rgba(74,225,118,0.22)",
              }}
            >
              Find Compliant Drones
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DgcaZoneChecker
