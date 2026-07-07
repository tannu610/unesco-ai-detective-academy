// Firebase configuration
//
// This file wires up Firebase Authentication, Firestore, and Storage.
// For the hackathon MVP, real Firebase calls are OPTIONAL — the app runs
// entirely on mock data (see src/firebase/mockApi.ts and src/data/*) so it
// works instantly with zero backend setup. Swap in real Firebase by:
//   1. Creating a project at https://console.firebase.google.com
//   2. Enabling Authentication (Email/Password + Anonymous for "Continue as Guest")
//   3. Enabling Firestore + Storage
//   4. Filling in the values below (or a .env file, see .env.example)
//   5. Replacing calls in src/firebase/mockApi.ts with real Firestore calls

import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'demo-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'ai-detective-academy.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'ai-detective-academy',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'ai-detective-academy.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '000000000000',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '0:000000000000:web:demo'
}

// NOTE: initializeApp is called eagerly. In demo mode (no real keys) the SDK
// initializes fine but calls to auth/firestore/storage will fail — that's why
// the rest of the app talks to src/firebase/mockApi.ts instead of these
// exports directly. Swap mockApi's internals to use these once you have a
// real project.
export const firebaseApp = initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)
export const storage = getStorage(firebaseApp)
