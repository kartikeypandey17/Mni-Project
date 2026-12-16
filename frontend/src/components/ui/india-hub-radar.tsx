import React, { useState } from "react"
import { Link } from "react-router-dom"
import { MapPin, Radar, Clock, Store, Plane, ArrowRight, Wind, Sun } from "lucide-react"

const HUBS = [
  {
    id: "delhi",
    city: "Delhi NCR",
    region: "North Hub",
    x: 46,
    y: 26,
    shops: 14,
    drones: 132,
    eta: "2–3 hrs",
    wind: "9 km/h",
    visibility: "10 km",
    safety: "SAFE TO FLY",
    highlight: "Cinema 8K, LiDAR Survey & Thermal",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    region: "West Hub",
    x: 28,
    y: 56,
    shops: 16,
    drones: 158,
    eta: "90 mins",
    wind: "12 km/h",
    visibility: "12 km",
    safety: "SAFE TO FLY",
    highlight: "Film Production, Real Estate & FPV",
  },
  {
    id: "pune",
    city: "Pune",
    region: "Deccan Hub",
    x: 34,
    y: 62,
    shops: 9,
    drones: 74,
    eta: "2 hrs",
    wind: "8 km/h",
    visibility: "14 km",
    safety: "OPTIMAL",
    highlight: "Agri Spraying & Industrial Inspection",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    region: "Central Hub",
    x: 50,
    y: 65,
    shops: 8,
    drones: 68,
    eta: "2–4 hrs",
    wind: "10 km/h",
    visibility: "12 km",
    safety: "SAFE TO FLY",
    highlight: "Enterprise Mapping & Heavy-Lift 10kg",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "South Hub",
    x: 45,
    y: 80,
    shops: 12,
    drones: 118,
    eta: "2 hrs",
    wind: "7 km/h",
    visibility: "15 km",
    safety: "OPTIMAL",
    highlight: "Autonomous R&D, RTK & Cinema Rigs",
  },
]

export function IndiaHubRadar() {
  const [selectedId, setSelectedId] = useState("mumbai")
  const active = HUBS.find((h) => h.id === selectedId) ?? HUBS[0]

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
        {/* Header */}
        <div className="text-center mb-8">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05] mb-3"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <Radar className="w-3.5 h-3.5" />
            Live Dispatch Network
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Pan-India{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Flight Hubs
            </span>
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Click any city pin on the radar to inspect verified local rental shops, ready drones, and same-day dispatch times.
          </p>
        </div>

        {/* Radar + Hub Details Grid */}
        <div
          className="grid lg:grid-cols-[1fr_1.05fr] gap-6 items-center rounded-3xl border border-white/10 p-5 sm:p-8"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.92) 0%, rgba(7,9,14,0.96) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Left: Interactive Radar */}
          <div className="relative mx-auto w-full max-w-[360px] aspect-square rounded-full border border-[#00f0ff]/20 bg-[#05080f] overflow-hidden flex items-center justify-center">
            {/* Concentric rings */}
            <div className="absolute inset-[14%] rounded-full border border-[#00f0ff]/12 pointer-events-none" />
            <div className="absolute inset-[30%] rounded-full border border-[#00f0ff]/15 pointer-events-none" />
            <div className="absolute inset-[46%] rounded-full border border-[#00f0ff]/20 pointer-events-none" />
            {/* Crosshair axes */}
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#00f0ff]/10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#00f0ff]/10 pointer-events-none" />

            {/* Rotating sweep beam */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none animate-spin"
              style={{
                animationDuration: "7s",
                background:
                  "conic-gradient(from 0deg, rgba(0,240,255,0.22) 0deg, rgba(0,240,255,0.04) 45deg, transparent 70deg)",
              }}
            />

            {/* Stylized India silhouette / grid dots */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage: "radial-gradient(rgba(0,240,255,0.45) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            {/* City Pins */}
            {HUBS.map((hub) => {
              const isSelected = hub.id === active.id
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedId(hub.id)}
                  aria-label={`Select ${hub.city} hub`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer focus:outline-none"
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                >
                  <span className="relative flex items-center justify-center">
                    {isSelected && (
                      <span className="live-ping absolute inline-flex h-7 w-7 rounded-full bg-[#00f0ff] opacity-55" />
                    )}
                    <span
                      className={`w-3.5 h-3.5 rounded-full border transition-all ${
                        isSelected
                          ? "bg-[#00f0ff] border-white scale-125 shadow-[0_0_16px_#00f0ff]"
                          : "bg-[#0d1624] border-[#4ae176] group-hover:scale-125 group-hover:bg-[#4ae176]"
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-1 block px-1.5 py-0.5 rounded text-[9px] font-bold whitespace-nowrap transition-all ${
                      isSelected
                        ? "bg-[#00f0ff] text-[#001a2e]"
                        : "bg-black/75 text-white/75 group-hover:text-white"
                    }`}
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    {hub.city}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right: City Switcher Pills + Active Hub Card */}
          <div className="space-y-5">
            {/* Quick city selector */}
            <div className="flex flex-wrap gap-2">
              {HUBS.map((hub) => {
                const isSelected = hub.id === active.id
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedId(hub.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? "border-transparent text-[#001a2e] font-bold shadow-[0_0_16px_rgba(0,240,255,0.35)]"
                        : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white hover:border-white/25"
                    }`}
                    style={
                      isSelected
                        ? { background: "linear-gradient(90deg, #00f0ff, #0066ff)" }
                        : {}
                    }
                  >
                    <MapPin className="w-3 h-3" />
                    {hub.city}
                  </button>
                )
              })}
            </div>

            {/* Active Hub Details */}
            <div className="rounded-2xl border border-white/10 bg-black/45 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div
                    className="text-[10px] uppercase tracking-widest text-[#4ae176]"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    {active.region} · Active
                  </div>
                  <h3
                    className="text-2xl font-bold text-white mt-0.5"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {active.city}
                  </h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#4ae176]/10 text-[#4ae176] border border-[#4ae176]/25"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ae176] animate-pulse" />
                  LIVE HUB
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                  <Store className="w-4 h-4 text-[#00f0ff] mb-1" />
                  <div className="text-lg font-bold text-white">{active.shops}</div>
                  <div
                    className="text-[10px] text-white/45 uppercase"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Verified Shops
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                  <Plane className="w-4 h-4 text-[#4ae176] mb-1" />
                  <div className="text-lg font-bold text-white">{active.drones}</div>
                  <div
                    className="text-[10px] text-white/45 uppercase"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Ready Drones
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                  <Clock className="w-4 h-4 text-[#00f0ff] mb-1" />
                  <div className="text-lg font-bold text-[#00f0ff]">{active.eta}</div>
                  <div
                    className="text-[10px] text-white/45 uppercase"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Dispatch ETA
                  </div>
                </div>
              </div>

              <div className="text-xs text-white/60 pt-1">
                <span className="text-white/40">Top demand: </span>
                <span className="text-white/85 font-medium">{active.highlight}</span>
              </div>

              {/* Live Weather & Flight Safety Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4ae176]/25 bg-[#4ae176]/[0.06] px-3.5 py-2.5 text-[11px]">
                <span
                  className="inline-flex items-center gap-1.5 font-bold text-[#4ae176]"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <Sun className="w-3.5 h-3.5" />
                  {active.safety}
                </span>
                <div
                  className="flex items-center gap-3 text-white/70"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-[#00f0ff]" />
                    {active.wind}
                  </span>
                  <span>Vis {active.visibility}</span>
                </div>
              </div>

              <Link
                to="/drones"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#001a2e] transition-all hover:opacity-90 hover:scale-[1.01] active:scale-95"
                style={{
                  background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                  boxShadow: "0 0 22px rgba(0,240,255,0.28)",
                }}
              >
                Browse {active.city} Fleet
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IndiaHubRadar
