import { QuizQuestion, QuestionType } from '@/types/quiz.types';
import { Vocabulary } from '@/types/database.types';
import { fallbackVocabularies } from './fallbackData';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { getGuestProgress } from './guestStorage';

// Fungsi pengacak array (Fisher-Yates Shuffle)
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Generate 5 soal kuis adaptif (Multiple Choice & Fill-in-the-blank)
export async function generateQuizSession(userId?: string): Promise<QuizQuestion[]> {
  let pool: Vocabulary[] = [];

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('vocabularies').select('*');
      if (!error && data && data.length >= 5) {
        pool = data as Vocabulary[];
      }
    } catch {
      pool = fallbackVocabularies;
    }
  }

  if (pool.length < 5) {
    pool = fallbackVocabularies;
  }

  // Cek prioritas SRS (soal yang pernah salah / due for review)
  const guestProgress = getGuestProgress();
  const prioritized = pool.sort((a, b) => {
    const progA = guestProgress[a.id]?.incorrect_count || 0;
    const progB = guestProgress[b.id]?.incorrect_count || 0;
    return progB - progA; // Yang salah lebih banyak muncul lebih dulu
  });

  // Ambil tepat 5 kata unik untuk sesi ini
  const selectedVocabs = prioritized.slice(0, 5);

  const questions: QuizQuestion[] = selectedVocabs.map((vocab, index) => {
    // Bergantian jenis soal: Genap = Multiple Choice, Ganjil = Fill in the blank
    const type: QuestionType = index % 2 === 0 ? 'multiple_choice' : 'fill_in_the_blank';
    
    // Ambil 3 kata pengecoh (distractors)
    const otherWords = pool.filter((v) => v.id !== vocab.id);
    const shuffledOthers = shuffleArray(otherWords).slice(0, 3);

    if (type === 'multiple_choice') {
      const options = shuffleArray([
        vocab.definition_id,
        shuffledOthers[0]?.definition_id || 'Arti kata lainnya',
        shuffledOthers[1]?.definition_id || 'Pilihan arti alternatif',
        shuffledOthers[2]?.definition_id || 'Definisi konteks berbeda',
      ]);

      return {
        id: `q-${vocab.id}-${index}`,
        type: 'multiple_choice',
        prompt: vocab.word,
        targetWord: vocab,
        options,
        correctAnswer: vocab.definition_id,
        explanation: {
          id: vocab.definition_id,
          en: vocab.definition_en,
        },
      };
    } else {
      // Fill-in-the-blank: ganti kata target dalam contoh kalimat dengan '______'
      const regex = new RegExp(`\\b${vocab.word}\\b`, 'i');
      const sentenceWithBlank = vocab.example_sentence.replace(regex, '______');

      const options = shuffleArray([
        vocab.word,
        shuffledOthers[0]?.word || 'option A',
        shuffledOthers[1]?.word || 'option B',
        shuffledOthers[2]?.word || 'option C',
      ]);

      return {
        id: `q-${vocab.id}-${index}`,
        type: 'fill_in_the_blank',
        prompt: sentenceWithBlank.includes('______') ? sentenceWithBlank : `Complete: ${vocab.example_sentence}`,
        targetWord: vocab,
        options,
        correctAnswer: vocab.word,
        sentenceWithBlank,
        explanation: {
          id: vocab.definition_id,
          en: vocab.definition_en,
        },
      };
    }
  });

  return questions;
}
