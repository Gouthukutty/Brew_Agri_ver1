"use client"

// Firebase-ready structure (placeholders).
// This keeps the app ready to integrate Firebase Auth/Firestore when keys are present.
// NOTE: To use on the client, Firebase public keys must be prefixed with NEXT_PUBLIC_*
import { type FirebaseApp, getApps, initializeApp } from "firebase/app"
import { getAuth, type Auth } from "firebase/auth"
import { getFirestore, type Firestore } from "firebase/firestore"

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null

export function getFirebase() {
  if (!app) {
    const config = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
    }
    // Only init if keys are present
    if (Object.values(config).every((v) => v && v.length > 0)) {
      app = getApps()[0] || initializeApp(config)
      auth = getAuth(app)
      db = getFirestore(app)
    }
  }
  return { app, auth, db }
}
