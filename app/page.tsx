'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, BrainCircuit, Play, BookOpen, Flame } from 'lucide-react';

export default function HomePage() {
  const { t } = useLanguage();
  const { isGuest, streakCount } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center space-y-16 py-6 sm:py-12">
      
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        
        {/* Stress-Free Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lexigo-50 border border-lexigo-200 text-lexigo-700 text-sm font-semibold shadow-sm animate-pulse">
          <Sparkles className="w-4 h-4 text-lexigo-500" />
          <span>{t('hero.badge')}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
          {t('hero.title')}
        </h1>

        {/* Subtitle Description */}
        <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
          {t('hero.desc')}
        </p>

        {/* Call to Actions (Guest Quick Play) */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/quiz"
            className="btn-gamified w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-lexigo-500 hover:bg-lexigo-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-lexigo-500/30"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>{t('hero.ctaGuest')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          {isGuest && (
            <Link
              href="/login"
              className="w-full sm:w-auto px-6 py-4 border-2 border-slate-200 hover:border-slate-300 bg-white font-semibold text-slate-700 rounded-2xl transition-colors text-center"
            >
              {t('hero.ctaLogin')}
            </Link>
          )}
        </div>

        {/* Highlights / Stats */}
        <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-xl mx-auto text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">500+</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">{t('hero.statWords')}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-lexigo-600">0 Hearts</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">{t('hero.statNoStress')}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-skycraft-600">Smart SRS</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">{t('hero.statRetention')}</div>
          </div>
        </div>

      </section>

      {/* Feature Pillar Cards */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1 */}
        <div className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">100% Bebas Cemas</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Tidak ada sistem nyawa yang habis atau leaderboard yang memicu kecemasan. Belajar dengan ritme Anda sendiri.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-skycraft-100 text-skycraft-600 flex items-center justify-center font-bold">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Spaced Repetition (SRS)</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Kata yang sulit atau pernah salah dijawab akan otomatis diprioritaskan muncul kembali pada interval 1, 3, dan 7 hari.
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-lexigo-100 text-lexigo-600 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Personal Word Bank</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Simpan kata-kata favorit atau sulit kapan saja saat kuis untuk Anda latih kembali secara mandiri di halaman Word Bank.
          </p>
        </div>

      </section>

    </div>
  );
}
