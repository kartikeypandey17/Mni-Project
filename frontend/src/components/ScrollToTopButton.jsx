import React, { useState, useEffect, useCallback } from 'react'

/**
 * Scroll-to-top button with conic-gradient progress ring.
 * Shows after scrolling 400 px; click scrolls back to top.
 */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  const update = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
    const pct = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0
    setVisible(scrollTop > 400)
    setProgress(pct)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [update])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="scroll-to-top-enter fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95"
      style={{
        background: `conic-gradient(#00f0ff ${progress}%, rgba(255,255,255,0.08) ${progress}%)`,
        boxShadow: '0 0 20px rgba(0,240,255,0.25), 0 4px 20px rgba(0,0,0,0.5)',
        border: '1px solid rgba(0,240,255,0.2)',
      }}
    >
      <span
        className="w-9 h-9 rounded-full flex items-center justify-center"
        style={{ background: '#07090e' }}
      >
        <span
          className="material-symbols-outlined text-[#00f0ff]"
          style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1, 'wght' 500" }}
        >
          keyboard_arrow_up
        </span>
      </span>
    </button>
  )
}
