import React, { useState } from "react"
import { Star, Quote, CheckCircle2 } from "lucide-react"

const REVIEWS = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Director of Photography · Mumbai",
    category: "Film & Media",
    drone: "Phantom Pro 8K",
    hours: "42 hrs logged",
    rating: 5,
    quote:
      "Picked up two Phantom Pro 8K kits on 3 hours' notice for a coastal commercial shoot. Zero gimbal jitter even in sea breeze.",
  },
  {
    id: 2,
    name: "Rohan Deshmukh",
    role: "Precision Agri Lead · Pune",
    category: "Agriculture",
    drone: "AgriSense X1",
    hours: "68 hrs logged",
    rating: 5,
    quote:
      "Covered 140 acres of sugarcane spraying in a single weekend. The hub included extra batteries and RTK calibration right out of the case.",
  },
  {
    id: 3,
    name: "Neha Kulkarni",
    role: "Solar Grid Engineer · Bengaluru",
    category: "Inspection",
    drone: "Aero X4 Thermal",
    hours: "55 hrs logged",
    rating: 5,
    quote:
      "Radiometric thermal scans pinpointed 19 faulty inverter cells in one morning. Renting saved us lakhs in upfront hardware cost.",
  },
]

const CATEGORIES = ["All", "Film & Media", "Agriculture", "Inspection"]

export function PilotReviews() {
  const [filter, setFilter] = useState("All")
  const visible =
    filter === "All" ? REVIEWS : REVIEWS.filter((r) => r.category === filter)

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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#4ae176] border border-[#4ae176]/25 bg-[#4ae176]/[0.05] mb-3"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified Mission Logs
            </span>
            <h2
              className="text-[28px] sm:text-[40px] font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Trusted by{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #4ae176, #00f0ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Indian Pilots
              </span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl border border-white/10 bg-white/[0.03] self-start">
            {CATEGORIES.map((cat) => {
              const active = cat === filter
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#4ae176] text-[#001a2e] font-bold"
                      : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl border border-white/10 bg-black/45 p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:border-[#00f0ff]/35 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#00f0ff]/40" />
                </div>

                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  “{rev.quote}”
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-2">
                <div>
                  <div className="text-sm font-bold text-white">{rev.name}</div>
                  <div className="text-[11px] text-white/45">{rev.role}</div>
                </div>
                <div className="flex items-center justify-between gap-2 text-[10px]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <span className="px-2 py-0.5 rounded-full bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20">
                    {rev.drone}
                  </span>
                  <span className="text-[#4ae176]">{rev.hours}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PilotReviews
