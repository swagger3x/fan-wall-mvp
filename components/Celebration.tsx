"use client"

import { useEffect, useRef, useState } from "react"
import confetti from "canvas-confetti"

interface Props {
  triggered: boolean
}

export default function Celebration({ triggered }: Props) {
  const [visible, setVisible] = useState(false)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!triggered || hasRun.current) return
    hasRun.current = true
    setVisible(true)
    runFireworks()
  }, [triggered])

  function runFireworks() {
    const duration = 8000
    const end = Date.now() + duration

    const colors = ["#ffffff", "#FFD700", "#FF4500", "#00FF88", "#00BFFF"]

    // First burst — instant big pop
    confetti({
      particleCount: 200,
      spread:        120,
      origin:        { y: 0.6 },
      colors,
      zIndex:        9999,
    })

    // Continuous side cannons
    const frame = () => {
      if (Date.now() > end) return

      confetti({
        particleCount: 6,
        angle:         60,
        spread:        55,
        origin:        { x: 0, y: 0.65 },
        colors,
        zIndex:        9999,
      })
      confetti({
        particleCount: 6,
        angle:         120,
        spread:        55,
        origin:        { x: 1, y: 0.65 },
        colors,
        zIndex:        9999,
      })

      requestAnimationFrame(frame)
    }

    frame()
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90"
      onClick={() => setVisible(false)}
    >
      <div className="text-center px-8 select-none">

        {/* Animated trophy */}
        <div
          className="text-8xl mb-6"
          style={{ animation: "bounce 0.6s infinite alternate" }}
        >
          🏆
        </div>

        <h1
          className="text-5xl sm:text-7xl font-black tracking-tight mb-4"
          style={{
            background:            "linear-gradient(135deg, #FFD700, #FF4500, #FF1493)",
            WebkitBackgroundClip:  "text",
            WebkitTextFillColor:   "transparent",
          }}
        >
          100%
        </h1>

        <p className="text-white text-2xl sm:text-3xl font-bold mb-2">
          The whole stadium is in!
        </p>

        <p className="text-gray-400 text-base mt-4">
          Tap anywhere to continue
        </p>
      </div>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0px) rotate(-5deg); }
          to   { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  )
}