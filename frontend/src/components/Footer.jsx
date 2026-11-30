import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const COLUMNS = [
  {
    title: 'Rent',
    links: [
      ['All drones', '/drones'],
      ['How it works', '/how-it-works'],
      ['FAQ', '/faq'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Sign in', '/auth/login'],
      ['Create account', '/auth/register'],
      ['My rentals', '/user/rentals'],
    ],
  },
]

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer
      className="relative overflow-hidden border-t border-white/[0.08]"
      style={{ background: 'linear-gradient(180deg, #07090e 0%, #040508 100%)' }}
    >
      {/* Top subtle cyan glow line & ambient radial */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.5), transparent)' }}
      />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[220px] rounded-full blur-[120px] pointer-events-none opacity-15"
        style={{ background: 'radial-gradient(circle, #00f0ff 0%, transparent 70%)' }}
      />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1.6fr]">

          {/* Brand + Live Status + Newsletter */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link to="/" className="inline-flex items-center gap-2.5 group">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[14px] font-bold text-[#001a2e] transition-transform group-hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #00f0ff, #0066ff)',
                    boxShadow: '0 0 18px rgba(0,240,255,0.35)',
                  }}
                >
                  D
                </span>
                <span
                  className="text-[18px] font-bold tracking-tight text-white"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Drone<span className="text-[#00f0ff]">Hub</span>
                </span>
              </Link>

              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-[#4ae176] border border-[#4ae176]/25 bg-[#4ae176]/[0.06]"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[#4ae176] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ae176]" />
                </span>
                Fleet Online
              </span>
            </div>

            <p className="text-[13px] sm:text-sm text-white/55 max-w-sm leading-relaxed">
              Professional camera, thermal, and heavy-lift drones for rent by the day — verified local shops, ready to fly.
            </p>

            {/* Quick fleet alerts signup */}
            <form onSubmit={handleSubscribe} className="max-w-sm">
              <div className="flex items-center gap-2 p-1 rounded-xl bg-white/[0.04] border border-white/10 focus-within:border-[#00f0ff]/45 transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder={subscribed ? 'Subscribed to fleet alerts!' : 'Get new drone & offer alerts'}
                  aria-label="Email for fleet alerts"
                  className="flex-1 min-w-0 bg-transparent px-3 py-2 text-xs sm:text-[13px] text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg text-xs font-bold text-[#001a2e] transition-all hover:opacity-90 active:scale-95 cursor-pointer flex-shrink-0"
                  style={{ background: 'linear-gradient(90deg, #00f0ff, #0066ff)' }}
                >
                  {subscribed ? 'Joined ✓' : 'Join'}
                </button>
              </div>
            </form>
          </div>

          {/* 3 Link Columns — compact 2-col on mobile, 3-col on sm+ */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h4
                  className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00f0ff]/80"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map(([label, path]) => (
                    <li key={path}>
                      <Link
                        to={path}
                        className="group inline-flex items-center gap-1.5 text-[13px] sm:text-sm text-white/60 hover:text-white transition-colors"
                      >
                        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#00f0ff] group-hover:shadow-[0_0_8px_#00f0ff] transition-all" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Bar — extra bottom padding on mobile so ScrollToTopButton never covers text */}
      <div className="border-t border-white/[0.06] bg-black/30">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-5 pb-20 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] sm:text-xs text-white/40">
          <div style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            © {new Date().getFullYear()} DroneHub. All rights reserved.
          </div>
          <div
            className="flex flex-wrap items-center gap-3 sm:gap-5 text-white/45"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[#00f0ff]/75" style={{ fontSize: '14px' }}>verified</span>
              Insured Fleet
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[#4ae176]/80" style={{ fontSize: '14px' }}>support_agent</span>
              24/7 Support
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[#00f0ff]/75" style={{ fontSize: '14px' }}>location_on</span>
              Pan-India
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
