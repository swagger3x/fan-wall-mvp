import { USE_FIREBASE, MOCK_SUBMISSIONS, MOCK_STATS } from "./mock"
import { Submission, Stats } from "./types"

// ─── Mock implementations ────────────────────────────────────────────

let mockSubmissions = [...MOCK_SUBMISSIONS]
let mockCount       = MOCK_STATS.count
const capacity      = Number(process.env.NEXT_PUBLIC_CROWD_CAPACITY) || 10000

// ─── Submit a new fan entry ──────────────────────────────────────────

export async function submitFan(
  data: Omit<Submission, "id" | "createdAt" | "selfieUrl">,
  selfieFile: File
): Promise<void> {
  if (!USE_FIREBASE) {
    // Mock: fake a short delay, add to local array
    await new Promise(r => setTimeout(r, 800))
    const newEntry: Submission = {
      id:        String(Date.now()),
      selfieUrl: URL.createObjectURL(selfieFile),
      createdAt: Date.now(),
      ...data,
    }
    mockSubmissions = [newEntry, ...mockSubmissions]
    mockCount += 1
    return
  }

  // 🔥 Firebase (uncomment when ready):
  // const { ref, uploadBytes, getDownloadURL } = await import("firebase/storage")
  // const { doc, setDoc, updateDoc, increment, serverTimestamp } = await import("firebase/firestore")
  // const { storage, db } = await import("./firebase")
  //
  // const imgRef = ref(storage, `selfies/${Date.now()}_${selfieFile.name}`)
  // await uploadBytes(imgRef, selfieFile)
  // const selfieUrl = await getDownloadURL(imgRef)
  //
  // const id = `${Date.now()}`
  // await setDoc(doc(db, "submissions", id), {
  //   ...data, selfieUrl, createdAt: serverTimestamp()
  // })
  // await updateDoc(doc(db, "meta", "stats"), { count: increment(1) })
}

// ─── Subscribe to live submissions ──────────────────────────────────

export function subscribeToSubmissions(
  callback: (submissions: Submission[]) => void
): () => void {
  if (!USE_FIREBASE) {
    // Mock: call once immediately, then every 5s add a fake entry
    callback(mockSubmissions)
    const interval = setInterval(() => {
      callback([...mockSubmissions])
    }, 5000)
    return () => clearInterval(interval)
  }

  // 🔥 Firebase (uncomment when ready):
  // const { collection, query, orderBy, limit, onSnapshot } = await import("firebase/firestore")
  // const { db } = await import("./firebase")
  //
  // const q = query(
  //   collection(db, "submissions"),
  //   orderBy("createdAt", "desc"),
  //   limit(50)
  // )
  // return onSnapshot(q, snap => {
  //   callback(snap.docs.map(d => ({ id: d.id, ...d.data() } as Submission)))
  // })

  return () => {}
}

// ─── Subscribe to live stats (meter) ────────────────────────────────

export function subscribeToStats(
  callback: (stats: Stats) => void
): () => void {
  if (!USE_FIREBASE) {
    // Mock: update every 5s to simulate new fans joining
    callback({ count: mockCount, capacity })
    const interval = setInterval(() => {
      callback({ count: mockCount, capacity })
    }, 5000)
    return () => clearInterval(interval)
  }

  // 🔥 Firebase (uncomment when ready):
  // const { doc, onSnapshot } = await import("firebase/firestore")
  // const { db } = await import("./firebase")
  //
  // return onSnapshot(doc(db, "meta", "stats"), snap => {
  //   const data = snap.data()
  //   callback({ count: data?.count ?? 0, capacity })
  // })

  return () => {}
}