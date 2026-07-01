"use client"

import { useEffect, useState } from "react"

interface Props {
  count:      number
  capacity:   number
  onComplete: () => void
}

export default function MeterBar({ count, capacity, onComplete }: Props) {
  const [width, setWidth]       = useState(0)
  const [celebrated, setCelebrated] = useState(false)
  const pct = Math.min(Math.round((count / capacity) * 100), 100)

  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 100)
    return () => clearTimeout(t)
  }, [pct])

  // Fire celebration exactly once when hitting 100
  useEffect(() => {
    if (pct >= 100 && !celebrated) {
      setCelebrated(true)
      onComplete()
    }
  }, [pct, celebrated, onComplete])

  const color =
    pct >= 100 ? "bg-yellow-400" :
    pct >= 75  ? "bg-green-400"  :
    pct >= 40  ? "bg-blue-400"   :
                 "bg-white"

  const pulse = pct >= 100
    ? "shadow-[0_0_20px_4px_rgba(250,204,21,0.6)]"
    : ""

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-400 uppercase tracking-wider">
          Stadium participation
        </span>
        <span
          className={`text-sm font-bold tabular-nums transition-colors duration-500
            ${pct >= 100 ? "text-yellow-400" : "text-white"}`}
        >
          {pct}%
        </span>
      </div>

      {/* Track */}
      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color} ${pulse}`}
          style={{ width: `${width}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-gray-600 tabular-nums">
        <span>{count.toLocaleString()} joined</span>
        <span>{capacity.toLocaleString()} capacity</span>
      </div>
    </div>
  )
}