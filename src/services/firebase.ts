// Firebase App Initialization — only initializes once
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig, isFirebaseConfigured } from '../config/firebase';

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

export function initFirebase() {
  if (!isFirebaseConfigured()) {
    console.warn('[OpenKeyboard AI] Firebase not configured — using local state only.');
    return;
  }
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    console.log('[OpenKeyboard AI] Firebase initialized ✓');
  }
}

export function getDB(): Firestore | null {
  return db;
}

export function getFirebaseAuth(): Auth | null {
  return auth;
}
