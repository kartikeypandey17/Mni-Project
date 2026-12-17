import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Search, X, ArrowRight, Compass, Plane, HelpCircle, Phone } from "lucide-react"

const QUICK_ITEMS = [
  { label: "All Rental Drones", sub: "Browse 500+ verified aircraft", to: "/drones", icon: Plane },
  { label: "How DroneHub Works", sub: "3-step rental & safety flow", to: "/how-it-works", icon: Compass },
  { label: "Frequently Asked Questions", sub: "Pricing, DGCA & insurance", to: "/faq", icon: HelpCircle },
  { label: "Contact Pilot Support", sub: "24/7 dispatch assistance", to: "/contact", icon: Phone },
  { label: "Phantom Pro X (8K Cinema)", sub: "Cinema & dual-camera flagship", to: "/drones", icon: Plane },
  { label: "Raptor X (10 kg Heavy-Lift)", sub: "Industrial payload & survey", to: "/drones", icon: Plane },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const filtered = QUICK_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.sub.toLowerCase().includes(query.toLowerCase())
  )

  const go = (to: string) => {
    setOpen(false)
    setQuery("")
    navigate(to)
  }

  return (
    <>
      {/* Subtle floating Ctrl+K trigger pill (bottom-left) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick search"
        className="fixed bottom-8 left-6 z-40 hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-semibold text-white/80 hover:text-white border border-white/15 hover:border-[#00f0ff]/45 bg-[#07090e]/85 backdrop-blur-md shadow-lg cursor-pointer transition-all"
        style={{ fontFamily: "JetBrains Mono, monospace" }}
      >
        <Search className="w-3.5 h-3.5 text-[#00f0ff]" />
        <span>Quick Search</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-white/70">Ctrl K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md animate-fadeIn"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#00f0ff]/30 bg-[#090d14] shadow-[0_0_60px_rgba(0,240,255,0.18)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#00f0ff] flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search drones, pricing, DGCA, or pages…"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="p-1 rounded-lg text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-white/45">
                  No matching pages or drones found.
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => go(item.to)}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/[0.06] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-[#00f0ff]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-white/45 truncate">{item.sub}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-[#00f0ff] transition-colors flex-shrink-0" />
                    </button>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CommandPalette
