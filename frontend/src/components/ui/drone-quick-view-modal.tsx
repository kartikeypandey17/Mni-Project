import React, { useState } from "react"
import { Link } from "react-router-dom"
import { X, Clock, Camera, MapPin, ShieldCheck, ArrowRight } from "lucide-react"
import { formatINR } from "@/lib/format"

interface DroneQuickViewModalProps {
  drone: any
  open: boolean
  onClose: () => void
}

export function DroneQuickViewModal({ drone, open, onClose }: DroneQuickViewModalProps) {
  const [days, setDays] = useState(2)
  if (!open || !drone) return null

  const id = drone._id || drone.id
  const price = drone.pricePerDay || drone.price || 0
  const location = drone.location?.city || drone.location || "Pan-India Dispatch"
  const total = price * days

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${drone.name}`}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-[#00f0ff]/25 bg-[#090d14] p-5 sm:p-6 shadow-[0_0_60px_rgba(0,240,255,0.18)] space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image + Title */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="w-full sm:w-40 h-32 rounded-2xl overflow-hidden bg-[#0e1420] border border-white/10 flex-shrink-0">
            {drone.image && (
              <img src={drone.image} alt={drone.name} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1.5 text-center sm:text-left">
            <div
              className="text-[10px] uppercase tracking-widest text-[#00f0ff]"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {drone.brand} · {drone.category}
            </div>
            <h3
              className="text-xl font-bold text-white truncate"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {drone.name}
            </h3>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-xs text-white/60 pt-1">
              {drone.flightTime > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#00f0ff]" />
                  {drone.flightTime} min
                </span>
              )}
              {drone.camera && (
                <span className="inline-flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-[#00f0ff]" />
                  {drone.camera}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#4ae176]" />
                {location}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Days Estimator */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/65">Quick Rental Estimate ({days} {days === 1 ? "day" : "days"})</span>
            <span className="text-base font-bold text-[#00f0ff] tabular-nums">{formatINR(total)}</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            aria-label="Quick estimate days"
            className="w-full accent-[#00f0ff] cursor-pointer"
          />
          <div className="flex items-center gap-1.5 text-[11px] text-[#4ae176]">
            <ShieldCheck className="w-3.5 h-3.5" />
            DGCA-certified &amp; insured fleet · Spare batteries included
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            to={`/drones/${id}`}
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl text-center text-xs font-semibold text-white/85 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] transition-all"
          >
            Full Specs
          </Link>
          <Link
            to={`/booking/${id}`}
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#001a2e] transition-all hover:opacity-90"
            style={{ background: "linear-gradient(90deg, #00f0ff, #0066ff)" }}
          >
            Rent Now
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DroneQuickViewModal
