'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Navbar
    'nav.home': 'Beranda',
    'nav.quiz': 'Mulai Latihan',
    'nav.wordBank': 'Word Bank',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Masuk',
    'nav.register': 'Daftar',
    'nav.guest': 'Tamu',
    'nav.logout': 'Keluar',
    
    // Landing Page
    'hero.badge': '🌱 Pembelajaran Kosakata Bebas Stres',
    'hero.title': 'Kuasai Kosakata Bahasa Inggris Nyata, Tanpa Tekanan.',
    'hero.desc': 'Lexigo membantu Anda mengingat kosakata penting melalui pengulangan cerdas (SRS), tanpa leaderboard yang kompetitif dan tanpa sistem nyawa yang membatasi.',
    'hero.ctaGuest': 'Coba 1 Sesi Kuis (5 Soal)',
    'hero.ctaLogin': 'Masuk Akun',
    'hero.statWords': 'Kata Kontekstual',
    'hero.statNoStress': '100% Bebas Cemas',
    'hero.statRetention': 'Retensi Memori SRS',

    // Quiz Engine
    'quiz.question': 'Pertanyaan',
    'quiz.of': 'dari',
    'quiz.selectMeaning': 'Pilih arti kata yang paling tepat:',
    'quiz.fillBlank': 'Lengkapi bagian kalimat yang rumpang:',
    'quiz.check': 'Periksa Jawaban',
    'quiz.continue': 'Lanjutkan',
    'quiz.correct': 'Luar Biasa, Benar! 🎉',
    'quiz.incorrect': 'Belum Tepat, Terus Semangat! 💪',
    'quiz.listenPronunciation': 'Dengarkan Pengucapan',
    'quiz.bookmark': 'Simpan ke Word Bank',
    'quiz.bookmarked': 'Tersimpan di Word Bank',
    'quiz.example': 'Contoh Kalimat:',

    // Result
    'result.title': 'Sesi Latihan Selesai! 🌟',
    'result.score': 'Skor Anda',
    'result.streak': 'Daily Streak',
    'result.streakActive': 'Hari Berturut-turut! 🔥',
    'result.freezeRemaining': 'Streak Freeze Aktif 🧊',
    'result.badgeUnlocked': 'Pencapaian Baru Terbuka! 🏆',
    'result.backHome': 'Kembali ke Beranda',
    'result.tryAgain': 'Latihan Lagi',

    // Word Bank
    'wordbank.title': 'Personal Word Bank 📚',
    'wordbank.subtitle': 'Daftar kata yang Anda simpan untuk mempercepat penguasaan jangka panjang.',
    'wordbank.empty': 'Belum ada kata yang disimpan. Tekan tombol Bookmark saat kuis untuk menyimpannya ke sini!',
    'wordbank.reviewNow': 'Latih Kata Tersimpan',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.quiz': 'Start Practice',
    'nav.wordBank': 'Word Bank',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Log In',
    'nav.register': 'Sign Up',
    'nav.guest': 'Guest',
    'nav.logout': 'Log Out',

    // Landing Page
    'hero.badge': '🌱 Stress-Free Vocabulary Learning',
    'hero.title': 'Master Real-World English Words, Stress-Free.',
    'hero.desc': 'Lexigo helps you retain essential vocabulary with smart Spaced Repetition (SRS), without toxic leaderboards or punishing life-heart systems.',
    'hero.ctaGuest': 'Try 1 Free Quiz (5 Questions)',
    'hero.ctaLogin': 'Log In Account',
    'hero.statWords': 'Practical Words',
    'hero.statNoStress': '100% Stress-Free',
    'hero.statRetention': 'SRS Memory Retention',

    // Quiz Engine
    'quiz.question': 'Question',
    'quiz.of': 'of',
    'quiz.selectMeaning': 'Select the most accurate definition:',
    'quiz.fillBlank': 'Complete the missing word in the sentence:',
    'quiz.check': 'Check Answer',
    'quiz.continue': 'Continue',
    'quiz.correct': 'Awesome, Correct! 🎉',
    'quiz.incorrect': 'Not quite right, keep going! 💪',
    'quiz.listenPronunciation': 'Listen Pronunciation',
    'quiz.bookmark': 'Save to Word Bank',
    'quiz.bookmarked': 'Saved in Word Bank',
    'quiz.example': 'Example Sentence:',

    // Result
    'result.title': 'Practice Session Completed! 🌟',
    'result.score': 'Your Score',
    'result.streak': 'Daily Streak',
    'result.streakActive': 'Day Streak! 🔥',
    'result.freezeRemaining': 'Streak Freeze Active 🧊',
    'result.badgeUnlocked': 'New Badge Unlocked! 🏆',
    'result.backHome': 'Back to Home',
    'result.tryAgain': 'Practice Again',

    // Word Bank
    'wordbank.title': 'Personal Word Bank 📚',
    'wordbank.subtitle': 'Words you have saved to reinforce long-term memory.',
    'wordbank.empty': 'No saved words yet. Tap the bookmark icon during quizzes to save words here!',
    'wordbank.reviewNow': 'Practice Saved Words',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'id',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('id');

  useEffect(() => {
    const saved = localStorage.getItem('lexigo_language') as Language;
    if (saved === 'id' || saved === 'en') {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('lexigo_language', lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
