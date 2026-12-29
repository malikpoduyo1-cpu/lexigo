'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Flame, Snowflake, BookOpen, User, Sparkles, Globe, LogIn, LogOut } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { user, isGuest, streakCount, streakFreezeCount, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-lexigo-500 to-skycraft-400 flex items-center justify-center text-white shadow-md shadow-lexigo-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Lexigo<span className="text-lexigo-500">.</span>
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-slate-600">
          <Link href="/" className="hover:text-lexigo-600 transition-colors">
            {t('nav.home')}
          </Link>
          <Link href="/quiz" className="hover:text-lexigo-600 transition-colors">
            {t('nav.quiz')}
          </Link>
          <Link href="/word-bank" className="hover:text-lexigo-600 transition-colors flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            {t('nav.wordBank')}
          </Link>
          <Link href="/dashboard" className="hover:text-lexigo-600 transition-colors">
            {t('nav.dashboard')}
          </Link>
        </nav>

        {/* Right Section: Streak, Language Toggle, & Auth */}
        <div className="flex items-center gap-3">
          
          {/* Daily Streak Indicator */}
          <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-amber-700 font-bold text-sm shadow-sm" title={`Streak: ${streakCount} Hari`}>
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce" />
            <span>{streakCount}</span>
            {streakFreezeCount > 0 && (
              <span title="Streak Freeze Tersedia" className="text-skycraft-500 ml-1">
                <Snowflake className="w-3.5 h-3.5 inline fill-sky-200" />
              </span>
            )}
          </div>

          {/* Bilingual Switcher Button */}
          <button
            onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Ganti Bahasa / Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span className="uppercase">{language}</span>
          </button>

          {/* User Auth / Guest Status */}
          {isGuest ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-500 rounded-lg">
                {t('nav.guest')}
              </span>
              <Link
                href="/login"
                className="btn-gamified flex items-center gap-1.5 px-4 py-2 bg-lexigo-500 hover:bg-lexigo-600 text-white font-semibold text-sm rounded-xl shadow-sm shadow-lexigo-500/25"
              >
                <LogIn className="w-4 h-4" />
                <span>{t('nav.login')}</span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/profile"
                className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                title={user?.email || 'Profil Pengguna'}
              >
                <div className="w-8 h-8 rounded-full bg-skycraft-100 text-skycraft-700 flex items-center justify-center font-bold text-xs">
                  <User className="w-4 h-4" />
                </div>
              </Link>
              <button
                onClick={() => signOut()}
                className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                title={t('nav.logout')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
