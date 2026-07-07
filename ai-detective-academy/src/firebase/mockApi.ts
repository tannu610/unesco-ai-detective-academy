// Mock backend layer.
//
// Every "backend" call the UI makes goes through this file. Today it reads
// and writes to localStorage so the demo works with zero setup. Each function
// mirrors what a real Firestore/Auth call would look like, so swapping in
// real Firebase later means editing this file only — no UI/component changes.

import { DetectiveProfile, CaseAttempt } from '@/types'
import { BADGES } from '@/data/badges'

const STORAGE_KEY = 'ada_profile_v1'
const ATTEMPTS_KEY = 'ada_attempts_v1'

const DEFAULT_PROFILE: DetectiveProfile = {
  uid: 'guest-local',
  displayName: 'Guest Detective',
  avatarEmoji: '🔍',
  level: 4,
  xp: 1250,
  xpToNextLevel: 1600,
  streakDays: 5,
  casesSolved: 3,
  badges: ['first-case'],
  isGuest: true
}

export function loadProfile(): DetectiveProfile {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return DEFAULT_PROFILE
  try {
    return JSON.parse(raw) as DetectiveProfile
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveProfile(profile: DetectiveProfile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function resetProfile() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(ATTEMPTS_KEY)
}

export function loadAttempts(): CaseAttempt[] {
  const raw = localStorage.getItem(ATTEMPTS_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as CaseAttempt[]
  } catch {
    return []
  }
}

export function saveAttempt(attempt: CaseAttempt) {
  const attempts = loadAttempts().filter((a) => a.caseId !== attempt.caseId)
  attempts.push(attempt)
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts))
}

// XP required for level N follows a simple ramp: 400 * N
export function xpForLevel(level: number) {
  return 400 * level
}

export function awardXp(profile: DetectiveProfile, amount: number): DetectiveProfile {
  let { xp, level, xpToNextLevel } = profile
  xp += amount
  while (xp >= xpToNextLevel) {
    xp -= xpToNextLevel
    level += 1
    xpToNextLevel = xpForLevel(level + 1)
  }
  return { ...profile, xp, level, xpToNextLevel }
}

export function unlockBadge(profile: DetectiveProfile, badgeId?: string): DetectiveProfile {
  if (!badgeId) return profile
  if (profile.badges.includes(badgeId)) return profile
  if (!BADGES.find((b) => b.id === badgeId)) return profile
  return { ...profile, badges: [...profile.badges, badgeId] }
}
