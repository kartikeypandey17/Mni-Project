import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Search, X, ArrowRight, Compass, Plane, HelpCircle, Phone, Sparkles, LogIn } from "lucide-react"

type ItemGroup = "Drones" | "Pages" | "Actions"

interface PaletteItem {
  label: string
  sub: string
  to: string
  group: ItemGroup
  badge?: string
  icon: React.ComponentType<{ className?: string }>
}

const QUICK_ITEMS: PaletteItem[] = [
  { label: "Phantom Pro X (8K Cinema)", sub: "Dual-camera 8K RAW · 45 min flight", to: "/drones", group: "Drones", badge: "₹2,800/d", icon: Plane },
  { label: "Raptor X (10 kg Heavy-Lift)", sub: "Industrial payload & fail-safe 6-motor", to: "/drones", group: "Drones", badge: "₹7,500/d", icon: Plane },
  { label: "Aero X4 Thermal RTK", sub: "Radiometric thermal + 2 cm RTK GPS", to: "/drones", group: "Drones", badge: "₹4,800/d", icon: Plane },
  { label: "Mini Scout 4K (<250g)", sub: "Pocket foldable · No RPC license needed", to: "/drones", group: "Drones", badge: "₹1,200/d", icon: Plane },
  { label: "Browse All Rental Drones", sub: "500+ verified aircraft across India", to: "/drones", group: "Pages", badge: "Fleet", icon: Sparkles },
  { label: "How DroneHub Works", sub: "3-step rental, pickup & safety flow", to: "/how-it-works", group: "Pages", icon: Compass },
  { label: "Frequently Asked Questions", sub: "Pricing, DGCA rules & insurance", to: "/faq", group: "Pages", icon: HelpCircle },
  { label: "Contact Pilot Support", sub: "24/7 dispatch & fleet assistance", to: "/contact", group: "Actions", icon: Phone },
  { label: "Sign In / My Rentals", sub: "Access bookings & active flights", to: "/auth/login", group: "Actions", icon: LogIn },
]

const TABS: ("All" | ItemGroup)[] = ["All", "Drones", "Pages", "Actions"]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState<"All" | ItemGroup>("All")
  const [activeIdx, setActiveIdx] = useState(0)
  const navigate = useNavigate()

  const filtered = QUICK_ITEMS.filter((item) => {
    const matchesTab = tab === "All" || item.group === tab
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      item.label.toLowerCase().includes(q) ||
      item.sub.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
    return matchesTab && matchesQuery
  })

  useEffect(() => {
    setActiveIdx(0)
  }, [query, tab, open])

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

  const go = (to: string) => {
    setOpen(false)
    setQuery("")
    navigate(to)
  }

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIdx((i) => (i + 1) % filtered.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      const target = filtered[activeIdx]
      if (target) go(target.to)
    }
  }

  return (
    <>
      {/* Floating Ctrl+K trigger pill (bottom-left) */}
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
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-md animate-fadeIn"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-[#00f0ff]/30 bg-[#080c13]/95 shadow-[0_0_70px_rgba(0,240,255,0.2)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Search Bar */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
              <Search className="w-4 h-4 text-[#00f0ff] flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search drones, pricing, DGCA, or pages…"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:outline-none border-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.06] text-white/60 hover:text-white cursor-pointer"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 border-b border-white/[0.07] bg-black/30">
              {TABS.map((t) => {
                const active = tab === t
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#00f0ff] text-[#001a2e] font-bold shadow-[0_0_14px_rgba(0,240,255,0.35)]"
                        : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                    }`}
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    {t}
                  </button>
                )
              })}
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-white/45">
                  No matching drones or pages found for “{query}”.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = idx === activeIdx
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => go(item.to)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left border transition-all cursor-pointer ${
                        isActive
                          ? "border-[#00f0ff]/40 bg-[#00f0ff]/[0.08]"
                          : "border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                            isActive
                              ? "bg-[#00f0ff]/20 border-[#00f0ff]/40 text-[#00f0ff]"
                              : "bg-white/[0.04] border-white/10 text-[#00f0ff]/80"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-white/50 truncate">{item.sub}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {item.badge && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#4ae176]/12 text-[#4ae176] border border-[#4ae176]/25"
                            style={{ fontFamily: "JetBrains Mono, monospace" }}
                          >
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight
                          className={`w-4 h-4 transition-transform ${
                            isActive ? "text-[#00f0ff] translate-x-0.5" : "text-white/30"
                          }`}
                        />
                      </div>
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div
              className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-t border-white/[0.07] bg-black/45 text-[10px] text-white/45"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <span>{filtered.length} results</span>
              <div className="hidden sm:flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CommandPalette
