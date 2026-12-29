'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { fallbackBadges } from '@/lib/fallbackData';
import { Flame, Snowflake, Trophy, BookOpen, Sparkles, CheckCircle2, UserCheck, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const { user, isGuest, streakCount, streakFreezeCount } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      
      {/* Welcome Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-lexigo-50/50 via-white to-skycraft-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-lexigo-100 text-lexigo-800 text-xs font-bold rounded-full uppercase">
              {isGuest ? 'Mode Tamu (Guest)' : 'Akun Terdaftar'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Halo, {user?.email ? user.email.split('@')[0] : 'Pembelajar Hebat'}! 👋
          </h1>
          <p className="text-slate-600 text-sm">
            Setiap 5 kata per hari menjauhkan Anda dari lupa kosakata penting.
          </p>
        </div>

        <Link
          href="/quiz"
          className="btn-gamified px-6 py-3.5 bg-lexigo-500 hover:bg-lexigo-600 text-white font-bold text-sm rounded-2xl flex items-center gap-2 shadow-md shadow-lexigo-500/20"
        >
          <span>Mulai 1 Sesi Kuis</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Guest Notice to Convert */}
      {isGuest && (
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-amber-600 shrink-0" />
            <div>
              <div className="font-bold text-amber-900 text-sm">Simpan Progres Anda secara Permanen</div>
              <div className="text-xs text-amber-700">Data kuis dan streak di browser ini akan otomatis disinkronkan saat Anda membuat akun.</div>
            </div>
          </div>
          <Link
            href="/register"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-xl shrink-0"
          >
            Daftar Akun Gratis
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Streak */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Daily Streak</span>
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{streakCount} Hari</div>
          <div className="text-xs text-slate-500">Latihan harian untuk menjaga konsistensi</div>
        </div>

        {/* Streak Freeze */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Streak Freeze</span>
            <Snowflake className="w-5 h-5 text-skycraft-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{streakFreezeCount} / 1</div>
          <div className="text-xs text-slate-500">Melindungi streak jika Anda absen 1 hari</div>
        </div>

        {/* Badges Unlocked */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Badges</span>
            <Trophy className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {streakCount >= 3 ? '2 / 5' : '1 / 5'}
          </div>
          <div className="text-xs text-slate-500">Pencapaian milestone yang diraih</div>
        </div>
      </div>

      {/* Badges Showcase Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span>Koleksi Badges & Pencapaian</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {fallbackBadges.map((badge, idx) => {
            const isUnlocked = idx === 0 || (idx === 1 && streakCount >= 3);
            return (
              <div
                key={badge.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isUnlocked
                    ? 'bg-white border-amber-200 shadow-sm'
                    : 'bg-slate-50/60 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl ${
                      isUnlocked
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    🏆
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{badge.title_id}</div>
                    <div className="text-xs text-slate-500">{badge.description_id}</div>
                  </div>
                </div>
                <div className="mt-3 text-right">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      isUnlocked
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isUnlocked ? 'Terbuka' : 'Terkunci'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
