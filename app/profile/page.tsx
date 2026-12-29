'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { User, Flame, Snowflake, Shield, LogOut, Check } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, profile, isGuest, streakCount, streakFreezeCount, refreshProfile, signOut } = useAuth();
  const { t } = useLanguage();
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(
    profile?.current_level || 'beginner'
  );
  const [isSaved, setIsSaved] = useState(false);

  const handleLevelChange = async (newLevel: 'beginner' | 'intermediate' | 'advanced') => {
    setLevel(newLevel);
    if (user && isSupabaseConfigured && supabase) {
      await supabase
        .from('profiles')
        .update({ current_level: newLevel })
        .eq('id', user.id);
      await refreshProfile();
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-skycraft-400 to-lexigo-500 text-white flex items-center justify-center font-bold text-2xl shadow-md">
          {user?.email ? user.email.charAt(0).toUpperCase() : 'G'}
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            {profile?.display_name || (user?.email ? user.email.split('@')[0] : 'Tamu Lexigo')}
          </h1>
          <p className="text-sm text-slate-500">{user?.email || 'Mode Tamu (Belum Login)'}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase">
            <Flame className="w-4 h-4 fill-amber-500" />
            <span>Streak Aktif</span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{streakCount} Hari</div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-skycraft-600 uppercase">
            <Snowflake className="w-4 h-4 fill-skycraft-200" />
            <span>Streak Freeze</span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{streakFreezeCount} Unit</div>
        </div>
      </div>

      {/* Difficulty Preference */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Tingkat Kesulitan Latihan</h2>
            <p className="text-xs text-slate-500">Pilih tingkat kenyamanan kosakata yang ingin Anda latih</p>
          </div>
          {isSaved && (
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Tersimpan
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => handleLevelChange(lvl)}
              className={`p-3.5 rounded-2xl border-2 font-bold text-xs uppercase transition-all ${
                level === lvl
                  ? 'border-lexigo-500 bg-lexigo-50 text-lexigo-800 ring-2 ring-lexigo-400'
                  : 'border-slate-200 hover:border-slate-300 text-slate-600'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Account Actions */}
      <div className="pt-4 border-t border-slate-200">
        {!isGuest ? (
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 px-5 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Akun</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="btn-gamified inline-flex items-center gap-2 px-6 py-3 bg-lexigo-500 text-white font-bold text-sm rounded-xl shadow-sm"
          >
            Masuk atau Buat Akun
          </Link>
        )}
      </div>

    </div>
  );
}
