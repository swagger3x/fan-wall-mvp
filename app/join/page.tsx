"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { submitFan } from "@/lib/dataService"

const TEAMS = [
  "Real Madrid", "Barcelona", "Arsenal", "Liverpool",
  "AC Milan", "Napoli", "Bayern Munich", "PSG", "Other"
]

type Field = "nickname" | "city" | "country" | "team"

const FIELDS: { name: Field; label: string; placeholder: string }[] = [
  { name: "nickname", label: "Your nickname",   placeholder: "GoalKing99"  },
  { name: "city",     label: "Your city",        placeholder: "Madrid"      },
  { name: "country",  label: "Your country",     placeholder: "Spain"       },
]

export default function JoinPage() {
  const router = useRouter()

  const [form, setForm] = useState({ nickname: "", city: "", country: "", team: "" })
  const [selfie, setSelfie]   = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  function handleField(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSelfie(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { setError("Photo must be under 5MB"); return }
    setSelfie(file)
    setPreview(URL.createObjectURL(file))
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!selfie) { setError("Please add a selfie"); return }
    if (!form.team) { setError("Please pick your team"); return }

    setLoading(true)
    setError(null)

    try {
      await submitFan(form, selfie)
      router.push("/join/success")
    } catch (err) {
      setError("Something went wrong. Please try again.")
      setLoading(false)
    }
  }

  const filled = form.nickname && form.city && form.country && form.team && selfie

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">⚽</div>
          <h1 className="text-2xl font-bold mb-1">Join the wall</h1>
          <p className="text-gray-400 text-sm">Show your face. Rep your team.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Text fields */}
          {FIELDS.map(f => (
            <div key={f.name}>
              <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">
                {f.label}
              </label>
              <input
                name={f.name}
                value={form[f.name]}
                onChange={handleField}
                placeholder={f.placeholder}
                required
                maxLength={40}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/50 transition"
              />
            </div>
          ))}

          {/* Team selector */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">
              Your team
            </label>
            <select
              name="team"
              value={form.team}
              onChange={handleField}
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/50 transition appearance-none"
            >
              <option value="" disabled className="bg-black">Pick your team...</option>
              {TEAMS.map(t => (
                <option key={t} value={t} className="bg-black">{t}</option>
              ))}
            </select>
          </div>

          {/* Selfie upload */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">
              Your selfie
            </label>
            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/*"
                capture="user"
                onChange={handleSelfie}
                className="hidden"
              />
              {preview ? (
                <div className="relative">
                  <img
                    src={preview}
                    alt="Your selfie"
                    className="w-full h-48 object-cover rounded-xl border border-white/20"
                  />
                  <span className="absolute bottom-2 right-2 bg-black/60 text-xs px-2 py-1 rounded-lg">
                    Tap to change
                  </span>
                </div>
              ) : (
                <div className="w-full h-48 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-500 hover:border-white/40 transition">
                  <span className="text-3xl">📸</span>
                  <span className="text-sm">Tap to take a selfie</span>
                  <span className="text-xs">Max 5MB</span>
                </div>
              )}
            </label>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!filled || loading}
            className="w-full py-4 rounded-xl font-bold text-base transition-all
              bg-white text-black hover:bg-gray-100
              disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {loading ? "Submitting..." : "Join the wall"}
          </button>

        </form>
      </div>
    </main>
  )
}