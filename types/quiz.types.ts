import { Vocabulary } from './database.types';

export type QuestionType = 'multiple_choice' | 'fill_in_the_blank';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  targetWord: Vocabulary;
  options: string[]; // 4 options for multiple choice or fill-in-blank options
  correctAnswer: string;
  sentenceWithBlank?: string; // e.g. "We need to submit the proposal before the Friday ______."
  explanation: {
    id: string;
    en: string;
  };
}

export interface UserAnswerRecord {
  questionId: string;
  vocabularyId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpentMs?: number;
}

export interface SessionResult {
  totalQuestions: number;
  correctAnswers: number;
  accuracyPercentage: number;
  answers: UserAnswerRecord[];
  streakUpdated: {
    newStreak: number;
    freezeAvailable: number;
  };
  newBadgesUnlocked: string[];
}
