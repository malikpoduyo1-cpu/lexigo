export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  current_level: 'beginner' | 'intermediate' | 'advanced';
  streak_count: number;
  streak_freeze_count: number;
  last_completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_id: string;
  name_en: string;
  slug: string;
  icon: string;
  created_at: string;
}

export interface Vocabulary {
  id: string;
  category_id: string | null;
  word: string;
  part_of_speech: string;
  definition_id: string;
  definition_en: string;
  example_sentence: string;
  audio_url: string | null;
  cefr_level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  created_at: string;
}

export interface UserVocabularyProgress {
  id: string;
  user_id: string;
  vocabulary_id: string;
  is_bookmarked: boolean;
  correct_count: number;
  incorrect_count: number;
  next_review_at: string | null;
  last_reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  vocabulary?: Vocabulary;
}

export interface Badge {
  id: string;
  code: string;
  title_id: string;
  title_en: string;
  description_id: string;
  description_en: string;
  icon_url: string;
  created_at: string;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  unlocked_at: string;
  badge?: Badge;
}
