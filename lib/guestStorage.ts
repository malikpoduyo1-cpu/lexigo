import { UserVocabularyProgress, Profile } from '@/types/database.types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const GUEST_PROGRESS_KEY = 'lexigo_guest_progress';
const GUEST_PROFILE_KEY = 'lexigo_guest_profile';

export interface GuestProgressRecord {
  vocabulary_id: string;
  is_bookmarked: boolean;
  correct_count: number;
  incorrect_count: number;
  last_reviewed_at: string;
  next_review_at: string;
}

export interface GuestProfile {
  streak_count: number;
  streak_freeze_count: number;
  last_completed_at: string | null;
}

export function getGuestProfile(): GuestProfile {
  if (typeof window === 'undefined') return { streak_count: 0, streak_freeze_count: 1, last_completed_at: null };
  const raw = localStorage.getItem(GUEST_PROFILE_KEY);
  if (!raw) return { streak_count: 0, streak_freeze_count: 1, last_completed_at: null };
  try {
    return JSON.parse(raw);
  } catch {
    return { streak_count: 0, streak_freeze_count: 1, last_completed_at: null };
  }
}

export function updateGuestProfile(newProfile: Partial<GuestProfile>): GuestProfile {
  const current = getGuestProfile();
  const updated = { ...current, ...newProfile };
  if (typeof window !== 'undefined') {
    localStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function getGuestProgress(): Record<string, GuestProgressRecord> {
  if (typeof window === 'undefined') return {};
  const raw = localStorage.getItem(GUEST_PROGRESS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveGuestWordAnswer(vocabularyId: string, isCorrect: boolean, isBookmarked = false): void {
  if (typeof window === 'undefined') return;
  const current = getGuestProgress();
  const existing = current[vocabularyId] || {
    vocabulary_id: vocabularyId,
    is_bookmarked: false,
    correct_count: 0,
    incorrect_count: 0,
    last_reviewed_at: new Date().toISOString(),
    next_review_at: new Date().toISOString(),
  };

  const correct_count = existing.correct_count + (isCorrect ? 1 : 0);
  const incorrect_count = existing.incorrect_count + (isCorrect ? 0 : 1);
  
  // SRS Interval: Jika salah -> 1 hari; Jika benar berulang -> 3 atau 7 hari
  const reviewDays = isCorrect ? (correct_count > 2 ? 7 : 3) : 1;
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + reviewDays);

  current[vocabularyId] = {
    vocabulary_id: vocabularyId,
    is_bookmarked: isBookmarked || existing.is_bookmarked,
    correct_count,
    incorrect_count,
    last_reviewed_at: new Date().toISOString(),
    next_review_at: nextDate.toISOString(),
  };

  localStorage.setItem(GUEST_PROGRESS_KEY, JSON.stringify(current));
}

export function toggleGuestBookmark(vocabularyId: string): boolean {
  if (typeof window === 'undefined') return false;
  const current = getGuestProgress();
  const existing = current[vocabularyId] || {
    vocabulary_id: vocabularyId,
    is_bookmarked: false,
    correct_count: 0,
    incorrect_count: 0,
    last_reviewed_at: new Date().toISOString(),
    next_review_at: new Date().toISOString(),
  };

  const newState = !existing.is_bookmarked;
  current[vocabularyId] = {
    ...existing,
    is_bookmarked: newState,
  };

  localStorage.setItem(GUEST_PROGRESS_KEY, JSON.stringify(current));
  return newState;
}

// Sinkronisasi data Guest dari localStorage ke Supabase saat user mendaftar/login
export async function syncGuestDataToSupabase(userId: string): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  try {
    const guestRecords = getGuestProgress();
    const guestProfile = getGuestProfile();
    const entries = Object.values(guestRecords);

    // 1. Sync User Vocabulary Progress
    if (entries.length > 0) {
      const recordsToUpsert = entries.map((item) => ({
        user_id: userId,
        vocabulary_id: item.vocabulary_id,
        is_bookmarked: item.is_bookmarked,
        correct_count: item.correct_count,
        incorrect_count: item.incorrect_count,
        last_reviewed_at: item.last_reviewed_at,
        next_review_at: item.next_review_at,
      }));

      await supabase
        .from('user_vocabulary_progress')
        .upsert(recordsToUpsert, { onConflict: 'user_id,vocabulary_id' });
    }

    // 2. Sync Profile Streak jika ada
    if (guestProfile.streak_count > 0) {
      await supabase
        .from('profiles')
        .update({
          streak_count: guestProfile.streak_count,
          streak_freeze_count: guestProfile.streak_freeze_count,
          last_completed_at: guestProfile.last_completed_at,
        })
        .eq('id', userId);
    }

    // Bersihkan storage guest setelah berhasil sinkronisasi
    if (typeof window !== 'undefined') {
      localStorage.removeItem(GUEST_PROGRESS_KEY);
      localStorage.removeItem(GUEST_PROFILE_KEY);
    }

    return true;
  } catch (error) {
    console.error('Gagal sinkronisasi data guest ke Supabase:', error);
    return false;
  }
}
