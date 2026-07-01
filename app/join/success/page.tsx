import Link from "next/link"

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold mb-2">You're on the wall!</h1>
      <p className="text-gray-400 mb-8">Look for yourself on the big screen.</p>
      <Link
        href="/wall"
        className="text-sm text-gray-500 underline underline-offset-4"
      >
        See the live wall
      </Link>
    </main>
  )
}