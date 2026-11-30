import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { MoveRight, PhoneCall, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0)
  const titles = useMemo(
    () => ["cinematic", "autonomous", "heavy-lift", "precision", "mission-ready"],
    []
  )

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0)
      } else {
        setTitleNumber(titleNumber + 1)
      }
    }, 2200)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, titles])

  return (
    <section
      className="relative w-full overflow-hidden border-t border-white/[0.06]"
      style={{ background: "linear-gradient(180deg, #050508 0%, #070a10 50%, #050508 100%)" }}
    >
      {/* Ambient cyan/blue AeroPulse glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[300px] rounded-full blur-[140px] pointer-events-none opacity-25"
        style={{ background: "radial-gradient(ellipse, #00f0ff 0%, #0066ff 45%, transparent 75%)" }}
      />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex gap-6 sm:gap-8 py-14 sm:py-24 items-center justify-center flex-col">
          <div>
            <Button variant="secondary" size="sm" className="gap-2.5" asChild>
              <Link to="/drones">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explore 500+ Certified Drones</span>
                <MoveRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>

          <div className="flex gap-4 flex-col items-center">
            <h2
              className="text-4xl sm:text-5xl md:text-7xl max-w-3xl tracking-tight text-center font-bold text-white"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              <span className="block">Fly a fleet that is</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center h-[1.25em] mt-1 sm:mt-2">
                {titles.map((title, index) => (
                  <motion.span
                    key={title}
                    className="absolute font-bold bg-gradient-to-r from-[#00f0ff] via-[#5eead4] to-[#0066ff] bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 55, damping: 14 }}
                    animate={
                      titleNumber === index
                        ? { y: 0, opacity: 1 }
                        : { y: titleNumber > index ? -120 : 120, opacity: 0 }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h2>

            <p className="text-sm sm:text-lg md:text-xl leading-relaxed tracking-tight text-white/55 max-w-2xl text-center">
              Skip six-figure hardware purchases and maintenance overhead. Rent
              DGCA-certified cinema, thermal, and survey drones by the day from
              verified local hubs across India.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-center gap-3 pt-1">
            <Button size="lg" className="gap-3 w-full sm:w-auto" variant="outline" asChild>
              <Link to="/contact">
                <PhoneCall className="w-4 h-4 text-[#00f0ff]" />
                Talk to a Pilot
              </Link>
            </Button>
            <Button size="lg" className="gap-3 w-full sm:w-auto" asChild>
              <Link to="/drones">
                Rent a Drone Now
                <MoveRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Hero }
