/**
 * Firestore Data Service — OpenKeyboard AI
 * Handles all Firestore reads/writes for user data:
 * - User profile
 * - Personas
 * - Relationship profiles
 * - Rewrite history
 * - Usage stats
 */

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
  increment,
} from 'firebase/firestore';
import { getDB } from './firebase';

// ─── USER PROFILE ─────────────────────────────────────────────────────────────

export async function saveUserProfile(userId: string, data: {
  displayName?: string;
  email?: string;
  subscriptionTier?: string;
}) {
  const db = getDB();
  if (!db) return;
  await setDoc(doc(db, 'users', userId), {
    ...data,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function getUserProfile(userId: string) {
  const db = getDB();
  if (!db) return null;
  const snap = await getDoc(doc(db, 'users', userId));
  return snap.exists() ? snap.data() : null;
}

// ─── PERSONAS ─────────────────────────────────────────────────────────────────

export async function savePersona(userId: string, persona: {
  id: string;
  name: string;
  icon: string;
  tone: string;
  description: string;
  examplePhrase: string;
  emojiUsage: string;
}) {
  const db = getDB();
  if (!db) return;
  await setDoc(
    doc(db, 'users', userId, 'personas', persona.id),
    { ...persona, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function getPersonas(userId: string) {
  const db = getDB();
  if (!db) return [];
  const snap = await getDocs(collection(db, 'users', userId, 'personas'));
  return snap.docs.map((d) => d.data());
}

export async function deletePersona(userId: string, personaId: string) {
  const db = getDB();
  if (!db) return;
  await deleteDoc(doc(db, 'users', userId, 'personas', personaId));
}

// ─── RELATIONSHIP PROFILES ────────────────────────────────────────────────────

export async function saveRelationship(userId: string, rel: {
  id: string;
  nickname: string;
  initial: string;
  tone: string;
  notes: string;
}) {
  const db = getDB();
  if (!db) return;
  await setDoc(
    doc(db, 'users', userId, 'relationships', rel.id),
    { ...rel, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function getRelationships(userId: string) {
  const db = getDB();
  if (!db) return [];
  const snap = await getDocs(collection(db, 'users', userId, 'relationships'));
  return snap.docs.map((d) => d.data());
}

// ─── REWRITE HISTORY ─────────────────────────────────────────────────────────

export async function saveRewrite(userId: string, data: {
  originalText: string;
  rewrittenText: string;
  tone: string;
}) {
  const db = getDB();
  if (!db) return;
  // Only save if < 2000 chars (matches Firestore rules)
  if (data.originalText.length > 2000) return;
  await addDoc(collection(db, 'users', userId, 'rewrites'), {
    ...data,
    timestamp: serverTimestamp(),
  });
}

// ─── USAGE STATS ──────────────────────────────────────────────────────────────

export async function incrementUsageStat(userId: string) {
  const db = getDB();
  if (!db) return;
  const ref = doc(db, 'users', userId, 'usage', 'stats');
  const today = new Date().toISOString().split('T')[0];
  try {
    await updateDoc(ref, {
      totalRewrites: increment(1),
      dailyRewrites: increment(1),
      lastResetDate: today,
    });
  } catch {
    // Document doesn't exist yet — create it
    await setDoc(ref, {
      totalRewrites: 1,
      dailyRewrites: 1,
      lastResetDate: today,
    });
  }
}

export async function getUsageStats(userId: string) {
  const db = getDB();
  if (!db) return { totalRewrites: 0, dailyRewrites: 0 };
  const snap = await getDoc(doc(db, 'users', userId, 'usage', 'stats'));
  return snap.exists() ? snap.data() : { totalRewrites: 0, dailyRewrites: 0 };
}
