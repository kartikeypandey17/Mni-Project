import React, { useRef, useState } from "react"
import { Eye, Flame, Radar, Moon, MoveHorizontal } from "lucide-react"

const SENSOR_MODES = [
  {
    id: "thermal",
    label: "Thermal IR",
    icon: Flame,
    badge: "FLIR RADIOMETRIC",
    temp: "MAX 44.2°C · MIN 16.8°C",
    filter: "sepia(100%) hue-rotate(315deg) saturate(420%) contrast(135%) brightness(95%)",
    tint: "radial-gradient(circle at 55% 48%, rgba(255,90,0,0.38), rgba(140,0,255,0.22) 55%, rgba(0,20,60,0.35) 100%)",
    accent: "#ff6b35",
  },
  {
    id: "lidar",
    label: "LiDAR Elevation",
    icon: Radar,
    badge: "POINT CLOUD · 2CM RTK",
    temp: "300K PTS/SEC · ALT 118M",
    filter: "grayscale(100%) contrast(150%) brightness(85%)",
    tint: "linear-gradient(135deg, rgba(0,240,255,0.32) 0%, rgba(0,102,255,0.28) 60%, rgba(74,225,118,0.24) 100%)",
    accent: "#00f0ff",
  },
  {
    id: "night",
    label: "Night Vision",
    icon: Moon,
    badge: "STARLIGHT SENSOR",
    temp: "ISO 409600 · GAIN +24dB",
    filter: "grayscale(100%) sepia(100%) hue-rotate(85deg) saturate(300%) contrast(130%)",
    tint: "radial-gradient(circle at 50% 50%, rgba(74,225,118,0.22), rgba(0,20,10,0.45) 100%)",
    accent: "#4ae176",
  },
]

const AERIAL_SCENE_URL =
  "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1600&q=85"

export function OpticsCompareSlider() {
  const boxRef = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(52)
  const [modeIdx, setModeIdx] = useState(0)
  const draggingRef = useRef(false)
  const mode = SENSOR_MODES[modeIdx]

  const updateSplit = (clientX: number) => {
    const el = boxRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplit(Math.max(8, Math.min(92, pct)))
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateSplit(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateSplit(e.clientX)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05] mb-3"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <Eye className="w-3.5 h-3.5" />
              Interactive Payload Comparison
            </span>
            <h2
              className="text-[28px] sm:text-[38px] font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              See Beyond{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Standard Optics
              </span>
            </h2>
          </div>

          {/* Sensor Mode Switcher */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl border border-white/10 bg-white/[0.03] self-start">
            {SENSOR_MODES.map((m, idx) => {
              const Icon = m.icon
              const active = idx === modeIdx
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeIdx(idx)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#00f0ff] text-[#001a2e] shadow-[0_0_16px_rgba(0,240,255,0.35)]"
                      : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {m.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Split Comparison Box */}
        <div
          ref={boxRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative w-full h-[280px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 select-none touch-none cursor-ew-resize"
          style={{ boxShadow: "0 0 50px rgba(0,240,255,0.08), 0 24px 60px rgba(0,0,0,0.7)" }}
        >
          {/* Base Layer: Sensor View (Right side) */}
          <img
            src={AERIAL_SCENE_URL}
            alt={`${mode.label} aerial sensor view`}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-300"
            style={{ filter: mode.filter }}
          />
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-300"
            style={{ background: mode.tint }}
          />
          {/* Subtle LiDAR / Thermal scanline grid overlay on right side */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          {/* Top Layer: Standard 4K RGB (Clipped to left of split%) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img
              src={AERIAL_SCENE_URL}
              alt="Standard 4K RGB aerial view"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Left Badge (RGB) */}
          <div
            className="absolute top-3 left-3 sm:top-5 sm:left-5 z-20 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-white border border-white/20 bg-black/60 backdrop-blur-md pointer-events-none"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            4K Daylight RGB
          </div>

          {/* Right Badge (Active Sensor) */}
          <div
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider border bg-black/70 backdrop-blur-md pointer-events-none"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: mode.accent,
              borderColor: `${mode.accent}55`,
            }}
          >
            {mode.badge}
          </div>

          {/* Right Bottom Telemetry */}
          <div
            className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-20 px-3 py-1 rounded-lg text-[10px] sm:text-[11px] text-white/80 border border-white/15 bg-black/65 backdrop-blur-md pointer-events-none"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            {mode.temp}
          </div>

          {/* Left Bottom Drag Hint */}
          <div
            className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-20 hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] text-white/75 border border-white/15 bg-black/60 backdrop-blur-md pointer-events-none"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <MoveHorizontal className="w-3.5 h-3.5 text-[#00f0ff]" />
            DRAG TO COMPARE
          </div>

          {/* Glowing Vertical Divider & Handle */}
          <div
            className="absolute top-0 bottom-0 z-30 pointer-events-none"
            style={{ left: `${split}%`, transform: "translateX(-50%)" }}
          >
            <div
              className="w-[2px] h-full mx-auto"
              style={{
                background: "linear-gradient(180deg, transparent, #00f0ff 15%, #00f0ff 85%, transparent)",
                boxShadow: "0 0 18px rgba(0,240,255,0.8)",
              }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center border border-[#00f0ff] bg-[#07090e]/90 shadow-[0_0_24px_rgba(0,240,255,0.55)]"
            >
              <MoveHorizontal className="w-4 h-4 text-[#00f0ff]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OpticsCompareSlider
