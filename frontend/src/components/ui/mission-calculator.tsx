import React, { useState } from "react"
import { Link } from "react-router-dom"
import { Calculator, BatteryCharging, ShieldCheck, UserCheck, ArrowRight, Sparkles } from "lucide-react"

const TIERS = [
  {
    id: "mini",
    name: "Mini Scout 4K",
    tag: "Compact · <250g",
    rate: 1200,
    flightPerDay: 35,
    image: "/drone-mini-scout.png",
    spec: "4K 60fps · No License Needed",
  },
  {
    id: "cinema",
    name: "Phantom Pro 8K",
    tag: "Cinema · Dual Cam",
    rate: 2800,
    flightPerDay: 45,
    image: "/drone-phantom-top.png",
    spec: "8K RAW · 3-Axis Gimbal",
  },
  {
    id: "thermal",
    name: "Aero Thermal RTK",
    tag: "Survey · 2cm GPS",
    rate: 4800,
    flightPerDay: 42,
    image: "/drone-aero-x4-front.png",
    spec: "Thermal + LiDAR · RTK",
  },
  {
    id: "heavy",
    name: "Raptor Heavy-Lift",
    tag: "Industrial · 10 kg",
    rate: 7500,
    flightPerDay: 50,
    image: "/drone-red-top.jpg",
    spec: "10 kg Payload · 6-Motor",
  },
]

const ADDONS = [
  { id: "pilot", label: "Certified DGCA Pilot", pricePerDay: 1500, icon: UserCheck },
  { id: "batteries", label: "Extra Battery Kit (2×)", pricePerDay: 450, icon: BatteryCharging },
  { id: "insurance", label: "Full Damage Waiver", pricePerDay: 350, icon: ShieldCheck },
]

export function MissionCalculator() {
  const [tierIdx, setTierIdx] = useState(1)
  const [days, setDays] = useState(3)
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    pilot: false,
    batteries: true,
    insurance: true,
  })

  const tier = TIERS[tierIdx]
  const toggleAddon = (id: string) =>
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }))

  const discountPct = days >= 7 ? 18 : days >= 3 ? 10 : 0
  const droneSubtotal = tier.rate * days
  const discountAmt = Math.round((droneSubtotal * discountPct) / 100)
  const addonsPerDay = ADDONS.reduce(
    (sum, a) => (selectedAddons[a.id] ? sum + a.pricePerDay : sum),
    0
  )
  const addonsTotal = addonsPerDay * days
  const grandTotal = droneSubtotal - discountAmt + addonsTotal
  const flightMins = tier.flightPerDay * (selectedAddons.batteries ? 3 : 1)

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
            <Calculator className="w-3.5 h-3.5" />
            Instant Quote Estimator
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Plan Your{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mission Budget
            </span>
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Select a drone tier, slide your rental duration, and toggle add-ons for live pricing with automatic multi-day discounts.
          </p>
        </div>

        {/* Interactive Calculator Card */}
        <div
          className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 rounded-3xl border border-white/10 p-5 sm:p-8"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.9) 0%, rgba(7,9,14,0.95) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Left Controls */}
          <div className="space-y-6">
            {/* 1. Tier Selection */}
            <div>
              <label
                className="block text-[11px] uppercase tracking-widest text-white/55 mb-2.5"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                1. Choose Drone Class
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TIERS.map((t, idx) => {
                  const active = idx === tierIdx
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierIdx(idx)}
                      className={`flex items-center justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#00f0ff]/60 bg-[#00f0ff]/[0.09] shadow-[0_0_24px_rgba(0,240,255,0.12)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-sm font-bold text-white truncate">{t.name}</div>
                        <div
                          className="text-[10px] text-white/45 mt-0.5"
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {t.tag}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-bold text-[#00f0ff]">
                          ₹{t.rate.toLocaleString("en-IN")}
                        </div>
                        <div className="text-[10px] text-white/40">/day</div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Duration Slider */}
            <div className="pt-2 border-t border-white/[0.08]">
              <div className="flex items-center justify-between mb-2">
                <label
                  className="text-[11px] uppercase tracking-widest text-white/55"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  2. Rental Duration
                </label>
                <div className="flex items-center gap-2">
                  {discountPct > 0 && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#4ae176]/15 text-[#4ae176] border border-[#4ae176]/30"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {discountPct}% OFF
                    </span>
                  )}
                  <span
                    className="text-base font-bold text-white"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {days} {days === 1 ? "Day" : "Days"}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={14}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                aria-label="Rental duration in days"
                className="w-full accent-[#00f0ff] cursor-pointer"
              />
              <div
                className="flex justify-between text-[10px] text-white/35 mt-1"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                <span>1 day</span>
                <span>3+ days (10% off)</span>
                <span>7+ days (18% off)</span>
                <span>14 days</span>
              </div>
            </div>

            {/* 3. Mission Add-Ons */}
            <div className="pt-2 border-t border-white/[0.08]">
              <label
                className="block text-[11px] uppercase tracking-widest text-white/55 mb-2.5"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                3. Optional Add-Ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ADDONS.map((addon) => {
                  const Icon = addon.icon
                  const on = !!selectedAddons[addon.id]
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex flex-col justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        on
                          ? "border-[#4ae176]/55 bg-[#4ae176]/[0.08]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <Icon className={`w-4 h-4 ${on ? "text-[#4ae176]" : "text-white/45"}`} />
                        <span
                          className={`w-2 h-2 rounded-full ${
                            on ? "bg-[#4ae176] shadow-[0_0_8px_#4ae176]" : "bg-white/20"
                          }`}
                        />
                      </div>
                      <div className="text-xs font-semibold text-white leading-snug">
                        {addon.label}
                      </div>
                      <div
                        className="text-[10px] text-white/45 mt-1"
                        style={{ fontFamily: "JetBrains Mono, monospace" }}
                      >
                        +₹{addon.pricePerDay.toLocaleString("en-IN")}/day
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="rounded-2xl border border-white/10 bg-black/45 p-5 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                <div className="w-20 h-16 rounded-xl bg-[#0b1018] border border-white/10 flex items-center justify-center p-1.5 flex-shrink-0">
                  <img
                    src={tier.image}
                    alt={tier.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div
                    className="text-[10px] uppercase tracking-widest text-[#00f0ff]"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Selected Setup
                  </div>
                  <div
                    className="text-lg font-bold text-white truncate"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {tier.name}
                  </div>
                  <div className="text-xs text-white/50">{tier.spec}</div>
                </div>
              </div>

              {/* Itemized Breakdown */}
              <div className="space-y-2.5 pt-4 text-xs">
                <div className="flex justify-between text-white/70">
                  <span>
                    Base rental ({days} {days === 1 ? "day" : "days"} × ₹{tier.rate.toLocaleString("en-IN")})
                  </span>
                  <span className="font-semibold text-white">
                    ₹{droneSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                {discountAmt > 0 && (
                  <div className="flex justify-between text-[#4ae176]">
                    <span>Multi-day discount ({discountPct}%)</span>
                    <span className="font-semibold">−₹{discountAmt.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/70">
                  <span>Mission add-ons ({days}d)</span>
                  <span className="font-semibold text-white">
                    ₹{addonsTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-white/55 pt-2 border-t border-white/10">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#00f0ff]" />
                    Estimated flight endurance/day
                  </span>
                  <span className="font-semibold text-[#00f0ff]">~{flightMins} mins</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <div
                    className="text-[10px] uppercase tracking-widest text-white/40"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    Estimated Total
                  </div>
                  <div
                    className="text-3xl font-bold text-[#00f0ff] leading-none mt-1"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="text-right text-[11px] text-white/45">
                  ₹{Math.round(grandTotal / days).toLocaleString("en-IN")} / day avg
                </div>
              </div>

              <Link
                to="/drones"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-[#001a2e] transition-all hover:opacity-90 hover:scale-[1.01] active:scale-95"
                style={{
                  background: "linear-gradient(90deg, #00f0ff, #0066ff)",
                  boxShadow: "0 0 24px rgba(0,240,255,0.3)",
                }}
              >
                Browse &amp; Book This Tier
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionCalculator
