import React, { useState } from "react"
import { Gauge, Weight, Wind, BatteryCharging, AlertCircle, CheckCircle2 } from "lucide-react"

export function FlightSimulator() {
  const [payloadKg, setPayloadKg] = useState(2.5)
  const [windKmh, setWindKmh] = useState(14)

  // Base 52 min unloaded calm-air endurance, reduced smoothly by payload & headwind
  const payloadPenalty = payloadKg * 2.4
  const windPenalty = Math.max(0, (windKmh - 5) * 0.28)
  const flightMins = Math.max(14, Math.round(52 - payloadPenalty - windPenalty))
  const endurancePct = Math.round((flightMins / 52) * 100)
  const spareBatteries = flightMins < 25 ? 3 : flightMins < 38 ? 2 : 1
  const stability =
    windKmh <= 18 ? "ROCK STEADY" : windKmh <= 32 ? "ACTIVE COMP" : "HIGH WIND"
  const stabilityColor =
    windKmh <= 18 ? "#4ae176" : windKmh <= 32 ? "#00f0ff" : "#fbbf24"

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
            <Gauge className="w-3.5 h-3.5" />
            Live Flight Telemetry Simulator
          </span>
          <h2
            className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Payload &amp;{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Wind Simulator
            </span>
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] text-white/50 max-w-lg mx-auto">
            Drag the payload and wind sliders to preview real-time flight endurance and how many spare batteries to pack.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 rounded-3xl border border-white/10 p-5 sm:p-8"
          style={{
            background: "linear-gradient(155deg, rgba(13,17,24,0.92) 0%, rgba(7,9,14,0.96) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.06), 0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          {/* Left Sliders */}
          <div className="space-y-6 flex flex-col justify-center">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <Weight className="w-4 h-4 text-[#00f0ff]" />
                  Payload Weight
                </span>
                <span
                  className="text-base font-bold text-[#00f0ff]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {payloadKg.toFixed(1)} kg
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={payloadKg}
                onChange={(e) => setPayloadKg(Number(e.target.value))}
                aria-label="Payload weight in kg"
                className="w-full accent-[#00f0ff] cursor-pointer"
              />
              <div
                className="flex justify-between text-[10px] text-white/40"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                <span>0 kg (No Load)</span>
                <span>5 kg (LiDAR / Dual Cam)</span>
                <span>10 kg (Max Lift)</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <Wind className="w-4 h-4 text-[#4ae176]" />
                  Ambient Wind Speed
                </span>
                <span
                  className="text-base font-bold text-[#4ae176]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {windKmh} km/h
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={45}
                step={1}
                value={windKmh}
                onChange={(e) => setWindKmh(Number(e.target.value))}
                aria-label="Wind speed in km/h"
                className="w-full accent-[#4ae176] cursor-pointer"
              />
              <div
                className="flex justify-between text-[10px] text-white/40"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                <span>0 km/h (Calm)</span>
                <span>22 km/h (Breeze)</span>
                <span>45 km/h (Level-6 Limit)</span>
              </div>
            </div>
          </div>

          {/* Right Live Telemetry Readout */}
          <div className="rounded-2xl border border-white/10 bg-black/50 p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div
                  className="text-[10px] uppercase tracking-widest text-white/45"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  Projected Single-Pack Endurance
                </div>
                <div
                  className="text-4xl sm:text-5xl font-bold text-[#00f0ff] leading-none mt-1"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {flightMins} <span className="text-lg font-medium text-white/60">min</span>
                </div>
              </div>
              <span
                className="px-3 py-1 rounded-full text-[10px] font-bold border"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  color: stabilityColor,
                  background: `${stabilityColor}16`,
                  borderColor: `${stabilityColor}40`,
                }}
              >
                {stability}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-white/55">
                <span>Battery Efficiency</span>
                <span className="font-semibold text-white">{endurancePct}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${endurancePct}%`,
                    background: "linear-gradient(90deg, #0066ff, #00f0ff, #4ae176)",
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="flex items-center gap-1.5 text-[10px] text-white/45 uppercase" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <BatteryCharging className="w-3.5 h-3.5 text-[#4ae176]" />
                  Spare Packs
                </div>
                <div className="text-base font-bold text-white mt-1">
                  {spareBatteries}× Recommended
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="flex items-center gap-1.5 text-[10px] text-white/45 uppercase" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  {windKmh > 35 ? (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4ae176]" />
                  )}
                  Gimbal Hold
                </div>
                <div className="text-base font-bold text-white mt-1">
                  {windKmh > 35 ? "Manual Caution" : "±0.005° Locked"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FlightSimulator
