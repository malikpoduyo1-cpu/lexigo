'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Flame, Snowflake, Trophy, RotateCcw, BookOpen, Home, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizResultPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { recordSessionCompleted, streakCount, streakFreezeCount } = useAuth();

  const [scoreData, setScoreData] = useState<{ total: number; correct: number } | null>(null);
  const [updatedStreak, setUpdatedStreak] = useState<number>(streakCount);
  const [updatedFreeze, setUpdatedFreeze] = useState<number>(streakFreezeCount);

  useEffect(() => {
    // Ambil data hasil sesi
    if (typeof window !== 'undefined') {
      const raw = sessionStorage.getItem('lexigo_last_result');
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setScoreData(parsed);

          // Trigger Confetti
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
            });
          } catch {
            // Ignore if canvas is not ready
          }

          // Catat streak
          recordSessionCompleted().then((res) => {
            if (res) {
              setUpdatedStreak(res.streak);
              setUpdatedFreeze(res.freeze);
            }
          });
        } catch {
          router.push('/');
        }
      } else {
        router.push('/');
      }
    }
  }, []);

  if (!scoreData) {
    return null;
  }

  const accuracy = Math.round((scoreData.correct / scoreData.total) * 100);

  return (
    <div className="max-w-md mx-auto text-center space-y-8 py-6">
      
      {/* Celebration Header */}
      <div className="space-y-2">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 animate-bounce">
          <Trophy className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-black text-slate-900">{t('result.title')}</h1>
        <p className="text-slate-600 text-sm">Konsistensi kecil setiap hari membawa kemajuan besar!</p>
      </div>

      {/* Score & Streak Showcase Card */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
        
        {/* Score Grid */}
        <div className="grid grid-cols-2 gap-4 pb-6 border-b border-slate-100">
          <div className="p-4 rounded-2xl bg-slate-50">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('result.score')}</div>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">
              {scoreData.correct} / {scoreData.total}
            </div>
            <div className="text-xs text-emerald-600 font-bold mt-0.5">{accuracy}% Benar</div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50">
            <div className="text-xs font-semibold text-amber-700 uppercase tracking-wider">{t('result.streak')}</div>
            <div className="text-3xl font-extrabold text-amber-600 mt-1 flex items-center justify-center gap-1">
              <Flame className="w-7 h-7 fill-amber-500 text-amber-500" />
              <span>{updatedStreak}</span>
            </div>
            <div className="text-xs text-amber-700 font-bold mt-0.5">{t('result.streakActive')}</div>
          </div>
        </div>

        {/* Streak Freeze Status */}
        <div className="flex items-center justify-between text-xs text-slate-600 px-2">
          <span className="flex items-center gap-1.5 font-medium">
            <Snowflake className="w-4 h-4 text-skycraft-500" />
            <span>{t('result.freezeRemaining')}</span>
          </span>
          <span className="font-extrabold text-skycraft-700">{updatedFreeze} Unit Cadangan</span>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Link
          href="/quiz"
          className="btn-gamified w-full py-4 bg-lexigo-500 hover:bg-lexigo-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-lexigo-500/25 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>{t('result.tryAgain')}</span>
        </Link>

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/word-bank"
            className="p-3.5 bg-white hover:bg-slate-50 border border-slate-200 font-semibold text-sm text-slate-700 rounded-2xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-slate-500" />
            <span>Word Bank</span>
          </Link>

          <Link
            href="/"
            className="p-3.5 bg-white hover:bg-slate-50 border border-slate-200 font-semibold text-sm text-slate-700 rounded-2xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <Home className="w-4 h-4 text-slate-500" />
            <span>{t('result.backHome')}</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
