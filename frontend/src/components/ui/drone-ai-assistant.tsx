import React, { useState } from "react"
import MorphOrb from "@/components/ui/ai-thiking-orb-and-input"

function answerDroneQuery(raw: string): string {
  const q = raw.toLowerCase()
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("₹") || q.includes("much")) {
    return "Rentals start at ₹1,200/day for compact 4K quads and go up to ₹15,000/day for heavy-lift thermal & LiDAR rigs, with multi-day discounts."
  }
  if (q.includes("camera") || q.includes("4k") || q.includes("8k") || q.includes("cinema") || q.includes("film") || q.includes("shoot")) {
    return "For cinema shoots, try our Phantom Pro X or Inspire Cinema 8K — stabilized 3-axis gimbals, 4K–8K RAW optics, and 45-min flight time."
  }
  if (q.includes("payload") || q.includes("heavy") || q.includes("10 kg") || q.includes("lift") || q.includes("agri") || q.includes("spray")) {
    return "Our heavy-lift hexacopters carry up to 10 kg payloads (thermal, LiDAR, or agri sprayers) for 1 hr loaded or 5 hrs unloaded."
  }
  if (q.includes("battery") || q.includes("time") || q.includes("long") || q.includes("endurance") || q.includes("fly")) {
    return "Standard camera drones fly 35–50 minutes per battery, and every rental includes spare batteries plus fast chargers."
  }
  if (q.includes("dgca") || q.includes("license") || q.includes("rule") || q.includes("permit")) {
    return "All DroneHub fleets are DGCA-registered. Nano/micro drones need no pilot license; for commercial heavy-lift, you can add a certified pilot."
  }
  if (q.includes("book") || q.includes("deliver") || q.includes("cancel") || q.includes("how")) {
    return "Pick a drone, choose dates, and submit a booking in 60 seconds. Same-day dispatch & free rescheduling are available from local hubs."
  }
  return "DroneHub has 500+ insured drones across 50+ verified shops. Ask about pricing, 4K cameras, 10 kg payloads, battery life, or DGCA rules!"
}

const SAMPLE_PROMPTS = [
  "Best 4K cinema drone?",
  "Rental price per day?",
  "10 kg heavy-lift specs?",
  "DGCA license rules?",
]

export function DroneAiAssistant() {
  const [quickAsk, setQuickAsk] = useState<{ text: string; id: number } | null>(null)

  return (
    <section
      className="relative overflow-hidden border-t border-white/[0.06]"
      style={{ background: "linear-gradient(180deg, #050508 0%, #070a10 50%, #050508 100%)" }}
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div
          className="rounded-3xl border border-white/[0.08] px-4 sm:px-8 pt-8 sm:pt-10 pb-4 shadow-2xl"
          style={{
            background: "linear-gradient(160deg, rgba(13,17,24,0.75) 0%, rgba(7,9,14,0.9) 100%)",
            boxShadow: "0 0 50px rgba(0,240,255,0.05), 0 24px 60px rgba(0,0,0,0.6)",
          }}
        >
          {/* Header */}
          <div className="text-center mb-3">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#00f0ff] border border-[#00f0ff]/25 bg-[#00f0ff]/[0.05] mb-3"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
              Interactive Fleet Advisor
            </span>
            <h2
              className="text-[26px] sm:text-[38px] font-bold text-white leading-tight tracking-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Ask{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00f0ff, #4ae176)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                DroneHub AI
              </span>
            </h2>
            <p className="mt-1.5 text-[13px] text-white/50 max-w-md mx-auto">
              Tap a quick question or type your own — watch the orb analyze our fleet in real time.
            </p>

            {/* Clickable quick-ask prompt pills */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {SAMPLE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setQuickAsk({ text: prompt, id: Date.now() })}
                  className="px-3 py-1.5 rounded-full text-[11px] text-white/70 hover:text-[#00f0ff] border border-white/10 hover:border-[#00f0ff]/40 bg-white/[0.03] hover:bg-[#00f0ff]/[0.07] transition-all cursor-pointer active:scale-95"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* MorphOrb Interactive Stage — compact 104px in idle, expands smoothly to 256px when active */}
          <MorphOrb
            minThinkMs={1800}
            quickAsk={quickAsk}
            onSubmit={async (text) => answerDroneQuery(text)}
          />
        </div>
      </div>
    </section>
  )
}

export default DroneAiAssistant
