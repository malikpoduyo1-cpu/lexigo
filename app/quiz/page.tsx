'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { QuizQuestion, UserAnswerRecord } from '@/types/quiz.types';
import { generateQuizSession } from '@/lib/quizGenerator';
import { QuizCard } from '@/components/quiz/QuizCard';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { saveGuestWordAnswer, toggleGuestBookmark, getGuestProgress } from '@/lib/guestStorage';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { Loader2, Sparkles, X } from 'lucide-react';
import Link from 'next/link';

export default function QuizPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user } = useAuth();

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswerRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Inisialisasi 5 Soal
  useEffect(() => {
    async function loadQuiz() {
      setIsLoading(true);
      const generated = await generateQuizSession(user?.id);
      setQuestions(generated);

      // Inisialisasi status bookmark
      const guestProgress = getGuestProgress();
      const initialBookmarks: Record<string, boolean> = {};
      generated.forEach((q) => {
        initialBookmarks[q.targetWord.id] = guestProgress[q.targetWord.id]?.is_bookmarked || false;
      });
      setBookmarks(initialBookmarks);

      setIsLoading(false);
    }
    loadQuiz();
  }, [user]);

  // Handle Jawaban
  const handleAnswerSubmit = (selectedAnswer: string, isCorrect: boolean) => {
    const currentQ = questions[currentIndex];
    const newRecord: UserAnswerRecord = {
      questionId: currentQ.id,
      vocabularyId: currentQ.targetWord.id,
      userAnswer: selectedAnswer,
      correctAnswer: currentQ.correctAnswer,
      isCorrect,
    };

    setAnswers((prev) => [...prev, newRecord]);

    // Simpan ke guest storage (atau sync ke supabase)
    const isBookmarked = bookmarks[currentQ.targetWord.id] || false;
    saveGuestWordAnswer(currentQ.targetWord.id, isCorrect, isBookmarked);

    if (user && isSupabaseConfigured && supabase) {
      // Background upsert ke user_vocabulary_progress
      supabase.from('user_vocabulary_progress').upsert({
        user_id: user.id,
        vocabulary_id: currentQ.targetWord.id,
        is_bookmarked: isBookmarked,
        correct_count: isCorrect ? 1 : 0,
        incorrect_count: isCorrect ? 0 : 1,
        last_reviewed_at: new Date().toISOString(),
      }, { onConflict: 'user_id,vocabulary_id' }).then();
    }
  };

  // Toggle Bookmark Kata
  const handleToggleBookmark = (wordId: string) => {
    const newState = !bookmarks[wordId];
    setBookmarks((prev) => ({ ...prev, [wordId]: newState }));
    toggleGuestBookmark(wordId);

    if (user && isSupabaseConfigured && supabase) {
      supabase.from('user_vocabulary_progress').upsert({
        user_id: user.id,
        vocabulary_id: wordId,
        is_bookmarked: newState,
      }, { onConflict: 'user_id,vocabulary_id' }).then();
    }
  };

  // Pindah ke soal berikutnya atau selesai
  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Simpan ringkasan ke sessionStorage untuk halaman result
      const correctCount = answers.filter((a) => a.isCorrect).length;
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('lexigo_last_result', JSON.stringify({
          total: questions.length,
          correct: correctCount,
          answers,
        }));
      }
      router.push('/quiz/result');
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-10 h-10 text-lexigo-500 animate-spin" />
        <p className="text-slate-600 font-medium">Menyiapkan 5 kosakata terbaik untuk Anda...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-slate-600">Tidak ada soal yang tersedia saat ini.</p>
        <Link href="/" className="px-4 py-2 bg-lexigo-500 text-white rounded-xl">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      
      {/* Top Header: Close button & Progress Bar */}
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          title="Tutup Sesi"
        >
          <X className="w-6 h-6" />
        </Link>

        {/* Gamified Smooth Progress Bar */}
        <div className="flex-1 bg-slate-200 h-3.5 rounded-full overflow-hidden p-0.5">
          <div
            className="bg-gradient-to-r from-lexigo-500 to-skycraft-400 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Counter (1/5) */}
        <span className="text-sm font-extrabold text-slate-600 min-w-10 text-right">
          {currentIndex + 1}/{questions.length}
        </span>
      </div>

      {/* Main Interactive Quiz Card */}
      <QuizCard
        key={currentQuestion.id}
        question={currentQuestion}
        onAnswerSubmit={handleAnswerSubmit}
        onNextQuestion={handleNextQuestion}
        isBookmarked={bookmarks[currentQuestion.targetWord.id] || false}
        onToggleBookmark={handleToggleBookmark}
      />

    </div>
  );
}
