// Run with: npx ts-node scripts/seedFirebase.ts
// Only needed once when you connect real Firebase

import { initializeApp } from "firebase/app"
import { getFirestore, doc, setDoc } from "firebase/firestore"

const app = initializeApp({
  apiKey:     process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  projectId:  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
})

const db = getFirestore(app)

async function seed() {
  await setDoc(doc(db, "meta", "stats"), { count: 0 })
  console.log("Stats document created.")
}

seed()