import React, { useState } from "react"
import { Link } from "react-router-dom"
import { GitCompareArrows, Clock, Radio, Gauge, Weight, ArrowRight, Trophy } from "lucide-react"

interface DroneSpec {
  id: string
  name: string
  category: string
  image: string
  price: number
  camera: string
  flightMin: number
  rangeKm: number
  speedKmh: number
  payloadKg: number
}

const COMPARE_DRONES: DroneSpec[] = [
  {
    id: "mini",
    name: "Mini Scout 4K",
    category: "Travel · <250g",
    image: "/drone-mini-scout.png",
    price: 1200,
    camera: "4K 60fps HDR",
    flightMin: 35,
    rangeKm: 10,
    speedKmh: 58,
    payloadKg: 0.25,
  },
  {
    id: "phantom",
    name: "Phantom Pro 8K",
    category: "Cinema · Dual Cam",
    image: "/drone-phantom-top.png",
    price: 2800,
    camera: "8K ProRes RAW",
    flightMin: 45,
    rangeKm: 15,
    speedKmh: 72,
    payloadKg: 1.8,
  },
  {
    id: "aero",
    name: "Aero X4 Survey",
    category: "RTK · Thermal",
    image: "/drone-aero-x4-front.png",
    price: 4800,
    camera: "Thermal + 4K",
    flightMin: 42,
    rangeKm: 18,
    speedKmh: 68,
    payloadKg: 3.5,
  },
  {
    id: "raptor",
    name: "Raptor Heavy-Lift",
    category: "Industrial · 6-Motor",
    image: "/drone-red-top.jpg",
    price: 7500,
    camera: "Dual Gimbal 6K",
    flightMin: 50,
    rangeKm: 22,
    speedKmh: 85,
    payloadKg: 10.0,
  },
]

const METRICS: {
  key: keyof Pick<DroneSpec, "flightMin" | "rangeKm" | "speedKmh" | "payloadKg">
  label: string
  unit: string
  max: number
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { key: "flightMin", label: "Flight Endurance", unit: "min", max: 55, icon: Clock },
  { key: "rangeKm", label: "Control Range", unit: "km", max: 25, icon: Radio },
  { key: "speedKmh", label: "Top Speed", unit: "km/h", max: 95, icon: Gauge },
  { key: "payloadKg", label: "Max Payload", unit: "kg", max: 10, icon: Weight },
]

export function DroneComparator() {
  const [leftId, setLeftId] = useState("phantom")
  const [rightId, setRightId] = useState("raptor")

  const left = COMPARE_DRONES.find((d) => d.id === leftId) ?? COMPARE_DRONES[1]
  const right = COMPARE_DRONES.find((d) => d.id === rightId) ?? COMPARE_DRONES[3]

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
            <GitCompareArrows className="w-3.5 h-3.5" />
            Head-to-Head Spec Bench
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Compare{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Two Drones
            </span>
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Pick any two aircraft below to compare endurance, transmission range, speed, and lift capacity side by side.
          </p>
        </div>

        {/* Main Card */}
        <div
          className="rounded-3xl border border-white/10 p-5 sm:p-8 space-y-7"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.92) 0%, rgba(7,9,14,0.96) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Two Drone Cards + Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { side: "Aircraft A", drone: left, setId: setLeftId, accent: "#00f0ff" },
              { side: "Aircraft B", drone: right, setId: setRightId, accent: "#4ae176" },
            ].map(({ side, drone, setId, accent }) => (
              <div
                key={side}
                className="rounded-2xl border border-white/10 bg-black/45 p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ fontFamily: "JetBrains Mono, monospace", color: accent }}
                  >
                    {side}
                  </span>
                  <select
                    value={drone.id}
                    onChange={(e) => setId(e.target.value)}
                    aria-label={`Select ${side}`}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-white/[0.06] border border-white/15 focus:outline-none focus:border-[#00f0ff]/60 cursor-pointer"
                  >
                    {COMPARE_DRONES.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-[#0d1117] text-white">
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-24 h-20 rounded-xl bg-[#0a0f17] border border-white/10 flex items-center justify-center p-2 flex-shrink-0">
                    <img
                      src={drone.image}
                      alt={drone.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[10px] text-white/45 uppercase"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {drone.category}
                    </div>
                    <h3
                      className="text-lg font-bold text-white truncate"
                      style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                      {drone.name}
                    </h3>
                    <div className="text-xs text-white/60 mt-0.5">{drone.camera}</div>
                    <div className="mt-1.5 text-sm font-bold" style={{ color: accent }}>
                      ₹{drone.price.toLocaleString("en-IN")}
                      <span className="text-[11px] text-white/40 font-normal"> / day</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Animated Comparison Bars */}
          <div className="space-y-4 pt-2 border-t border-white/[0.08]">
            {METRICS.map((m) => {
              const Icon = m.icon
              const lv = left[m.key]
              const rv = right[m.key]
              const lp = Math.min(100, Math.round((lv / m.max) * 100))
              const rp = Math.min(100, Math.round((rv / m.max) * 100))
              const leftLeads = lv > rv
              const rightLeads = rv > lv

              return (
                <div key={m.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <span className="text-[#00f0ff]">
                        {lv} {m.unit}
                      </span>
                      {leftLeads && (
                        <Trophy className="w-3.5 h-3.5 text-amber-400" aria-label="Leader" />
                      )}
                    </span>

                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      <Icon className="w-3.5 h-3.5 text-white/45" />
                      {m.label}
                    </span>

                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      {rightLeads && (
                        <Trophy className="w-3.5 h-3.5 text-amber-400" aria-label="Leader" />
                      )}
                      <span className="text-[#4ae176]">
                        {rv} {m.unit}
                      </span>
                    </span>
                  </div>

                  {/* Dual Bars */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden flex justify-end">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${lp}%`,
                          background: "linear-gradient(90deg, #0066ff, #00f0ff)",
                        }}
                      />
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${rp}%`,
                          background: "linear-gradient(90deg, #4ae176, #00f0ff)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom Action */}
          <div className="flex justify-center pt-1">
            <Link
              to="/drones"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#001a2e] transition-all hover:opacity-90 hover:scale-[1.02] active:scale-95"
              style={{
                background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                boxShadow: "0 0 24px rgba(0,240,255,0.28)",
              }}
            >
              Browse Full Fleet &amp; Book
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DroneComparator
