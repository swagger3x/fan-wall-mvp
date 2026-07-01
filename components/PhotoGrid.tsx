"use client"

import { useEffect, useRef, useState } from "react"
import { Submission } from "@/lib/types"

interface Props {
  submissions: Submission[]
}

export default function PhotoGrid({ submissions }: Props) {
  const [visible, setVisible] = useState<Set<string>>(new Set())
  const prevIds = useRef<Set<string>>(new Set())

  // Animate new cards in
  useEffect(() => {
    const newIds = submissions
      .map(s => s.id)
      .filter(id => !prevIds.current.has(id))

    if (newIds.length > 0) {
      // Stagger the entrance of new cards
      newIds.forEach((id, i) => {
        setTimeout(() => {
          setVisible(v => new Set([...v, id]))
        }, i * 80)
      })
    }

    prevIds.current = new Set(submissions.map(s => s.id))
  }, [submissions])

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
      {submissions.map(s => (
        <FanCard
          key={s.id}
          submission={s}
          animate={visible.has(s.id)}
        />
      ))}
    </div>
  )
}

function FanCard({ submission: s, animate }: { submission: Submission; animate: boolean }) {
  return (
    <div
      className="relative aspect-square rounded-xl overflow-hidden group"
      style={{
        opacity:    animate ? 1 : 0,
        transform:  animate ? "scale(1)" : "scale(0.85)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      {/* Selfie */}
      <img
        src={s.selfieUrl}
        alt={s.nickname}
        className="w-full h-full object-cover"
      />

      {/* Overlay — visible on hover on desktop, always visible on large screens */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent
                      opacity-0 group-hover:opacity-100 lg:opacity-100 transition-opacity duration-200">
        <div className="absolute bottom-0 left-0 right-0 p-2">
          <p className="text-white text-xs font-bold truncate">{s.nickname}</p>
          <p className="text-gray-300 text-xs truncate">{s.city}, {s.country}</p>
          <p className="text-gray-400 text-xs truncate">{s.team}</p>
        </div>
      </div>
    </div>
  )
}