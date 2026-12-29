'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { Profile } from '@/types/database.types';
import { getGuestProfile, syncGuestDataToSupabase, updateGuestProfile } from '@/lib/guestStorage';

interface AuthContextType {
  user: any | null;
  profile: Profile | null;
  isGuest: boolean;
  isLoading: boolean;
  streakCount: number;
  streakFreezeCount: number;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
  recordSessionCompleted: () => Promise<{ streak: number; freeze: number }>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isGuest: true,
  isLoading: true,
  streakCount: 0,
  streakFreezeCount: 1,
  refreshProfile: async () => {},
  signOut: async () => {},
  recordSessionCompleted: async () => ({ streak: 1, freeze: 1 }),
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [guestStreak, setGuestStreak] = useState<number>(0);
  const [guestFreeze, setGuestFreeze] = useState<number>(1);

  // Muat status awal
  useEffect(() => {
    const guestData = getGuestProfile();
    setGuestStreak(guestData.streak_count);
    setGuestFreeze(guestData.streak_freeze_count);

    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    // Ambil session saat ini
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id);
        // Coba sinkronisasi data guest jika ada
        syncGuestDataToSupabase(session.user.id);
      }
      setIsLoading(false);
    });

    // Listener perubahan Auth
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
        if (event === 'SIGNED_IN') {
          await syncGuestDataToSupabase(session.user.id);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (userId: string) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) {
        setProfile(data as Profile);
      }
    } catch (err) {
      console.error('Gagal mengambil profil:', err);
    }
  };

  const refreshProfile = async () => {
    if (user?.id) {
      await fetchProfile(user.id);
    } else {
      const g = getGuestProfile();
      setGuestStreak(g.streak_count);
      setGuestFreeze(g.streak_freeze_count);
    }
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
  };

  // Mencatat penyelesaian sesi kuis
  const recordSessionCompleted = async (): Promise<{ streak: number; freeze: number }> => {
    if (user && supabase) {
      try {
        const { data, error } = await supabase.rpc('record_session_completion', {
          p_user_id: user.id,
        });

        if (!error && data) {
          const res = data as { streak_count: number; streak_freeze_count: number };
          await refreshProfile();
          return { streak: res.streak_count, freeze: res.streak_freeze_count };
        }
      } catch (e) {
        console.error('Error saat mencatat sesi Supabase:', e);
      }
    }

    // Guest Fallback Streak
    const g = getGuestProfile();
    const newStreak = g.streak_count + 1;
    updateGuestProfile({
      streak_count: newStreak,
      last_completed_at: new Date().toISOString(),
    });
    setGuestStreak(newStreak);
    return { streak: newStreak, freeze: g.streak_freeze_count };
  };

  const isGuest = !user;
  const streakCount = isGuest ? guestStreak : profile?.streak_count || 0;
  const streakFreezeCount = isGuest ? guestFreeze : profile?.streak_freeze_count || 0;

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isGuest,
        isLoading,
        streakCount,
        streakFreezeCount,
        refreshProfile,
        signOut,
        recordSessionCompleted,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
