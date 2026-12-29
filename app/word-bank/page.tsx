'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Vocabulary } from '@/types/database.types';
import { fallbackVocabularies } from '@/lib/fallbackData';
import { getGuestProgress, toggleGuestBookmark } from '@/lib/guestStorage';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { PronunciationButton } from '@/components/quiz/PronunciationButton';
import { Bookmark, BookOpen, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WordBankPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [bookmarkedWords, setBookmarkedWords] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadWords = async () => {
    setIsLoading(true);
    const guestProgress = getGuestProgress();
    const guestBookmarkedIds = Object.keys(guestProgress).filter(
      (id) => guestProgress[id]?.is_bookmarked
    );

    let words: Vocabulary[] = [];

    if (user && isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('user_vocabulary_progress')
          .select('vocabulary_id, vocabularies(*)')
          .eq('user_id', user.id)
          .eq('is_bookmarked', true);

        if (!error && data) {
          words = data.map((d: any) => d.vocabularies).filter(Boolean);
        }
      } catch (err) {
        console.error('Error fetching word bank from Supabase:', err);
      }
    }

    // Fallback dari guest storage & fallback dataset
    if (words.length === 0) {
      words = fallbackVocabularies.filter(
        (v) => guestBookmarkedIds.includes(v.id) || v.id === 'v01' || v.id === 'v04' // Default demo bookmark jika masih kosong
      );
    }

    setBookmarkedWords(words);
    setIsLoading(false);
  };

  useEffect(() => {
    loadWords();
  }, [user]);

  const handleRemove = (id: string) => {
    toggleGuestBookmark(id);
    if (user && isSupabaseConfigured && supabase) {
      supabase
        .from('user_vocabulary_progress')
        .update({ is_bookmarked: false })
        .eq('user_id', user.id)
        .eq('vocabulary_id', id)
        .then();
    }
    setBookmarkedWords((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-lexigo-500" />
            <span>{t('wordbank.title')}</span>
          </h1>
          <p className="text-slate-600 text-sm mt-1">{t('wordbank.subtitle')}</p>
        </div>

        <Link
          href="/quiz"
          className="btn-gamified px-5 py-3 bg-lexigo-500 hover:bg-lexigo-600 text-white font-bold text-sm rounded-xl flex items-center gap-2 shadow-sm"
        >
          <span>{t('wordbank.reviewNow')}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Words Grid */}
      {bookmarkedWords.length === 0 ? (
        <div className="text-center py-16 glass-card rounded-3xl p-8 space-y-4">
          <Bookmark className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="text-slate-600 max-w-md mx-auto text-sm">{t('wordbank.empty')}</p>
          <Link
            href="/quiz"
            className="inline-block px-6 py-3 bg-slate-900 text-white font-semibold text-sm rounded-xl"
          >
            Mulai Kuis Sekarang
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarkedWords.map((vocab) => (
            <div
              key={vocab.id}
              className="glass-card p-5 rounded-2xl border border-slate-200/80 hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs font-bold uppercase rounded-md bg-skycraft-100 text-skycraft-800">
                      {vocab.cefr_level}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-slate-100 text-slate-600">
                      {vocab.part_of_speech}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <PronunciationButton word={vocab.word} size="sm" />
                    <button
                      onClick={() => handleRemove(vocab.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                      title="Hapus dari Word Bank"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-xl font-extrabold text-slate-900">
                  {vocab.word}
                </div>
                <div className="text-sm text-slate-700 font-medium">
                  {vocab.definition_id}
                </div>
                <div className="text-xs text-slate-500 italic">
                  {vocab.definition_en}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Contoh:</span> &ldquo;{vocab.example_sentence}&rdquo;
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
