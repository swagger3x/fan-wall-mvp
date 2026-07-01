"use client"

import { QRCodeSVG } from "qrcode.react"
import { useState } from "react"

const PLACEHOLDER_URL = "https://your-domain.com/join"

export default function QRPage() {
  const [url, setUrl] = useState(PLACEHOLDER_URL)
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 gap-10">

      {/* QR code */}
      <div className="bg-white p-6 rounded-2xl">
        <QRCodeSVG
          value={url}
          size={280}
          bgColor="#ffffff"
          fgColor="#000000"
          level="H"
          includeMargin={false}
        />
      </div>

      {/* Info */}
      <div className="text-center space-y-1">
        <p className="text-white font-bold text-lg">Scan to join the wall</p>
        <p className="text-gray-500 text-sm break-all">{url}</p>
      </div>

      {/* URL editor — for when you have the real domain */}
      <div className="w-full max-w-sm space-y-3">
        <label className="block text-xs text-gray-500 uppercase tracking-wider">
          Update URL when domain is ready
        </label>
        <input
          value={url}
          onChange={e => setUrl(e.target.value)}
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3
                     text-white text-sm placeholder-gray-600 focus:outline-none
                     focus:border-white/50 transition"
          placeholder="https://your-domain.com/join"
        />
        <button
          onClick={copy}
          className="w-full py-3 rounded-xl bg-white text-black font-bold text-sm
                     hover:bg-gray-100 transition"
        >
          {copied ? "Copied!" : "Copy URL"}
        </button>
      </div>

      {/* Print hint */}
      <p className="text-gray-600 text-xs text-center">
        Open this page and press Cmd+P / Ctrl+P to print the QR code
      </p>

    </main>
  )
}