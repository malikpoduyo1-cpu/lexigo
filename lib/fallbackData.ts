import { Category, Vocabulary, Badge } from '@/types/database.types';

export const fallbackCategories: Category[] = [
  {
    id: 'c1000000-0000-0000-0000-000000000001',
    name_id: 'Pekerjaan & Karir',
    name_en: 'Work & Career',
    slug: 'work-career',
    icon: 'Briefcase',
    created_at: new Date().toISOString()
  },
  {
    id: 'c1000000-0000-0000-0000-000000000002',
    name_id: 'Perjalanan & Liburan',
    name_en: 'Travel & Vacation',
    slug: 'travel-vacation',
    icon: 'Plane',
    created_at: new Date().toISOString()
  },
  {
    id: 'c1000000-0000-0000-0000-000000000003',
    name_id: 'Kehidupan Sehari-hari',
    name_en: 'Daily Life & Routines',
    slug: 'daily-life',
    icon: 'Coffee',
    created_at: new Date().toISOString()
  },
  {
    id: 'c1000000-0000-0000-0000-000000000004',
    name_id: 'Teknologi & Digital',
    name_en: 'Technology & Digital',
    slug: 'technology',
    icon: 'Laptop',
    created_at: new Date().toISOString()
  }
];

export const fallbackVocabularies: Vocabulary[] = [
  {
    id: 'v01',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    word: 'deadline',
    part_of_speech: 'noun',
    definition_id: 'Batas waktu akhir pengumpulan tugas atau pekerjaan',
    definition_en: 'The latest time or date by which something should be completed',
    example_sentence: 'We need to submit the project proposal before the Friday deadline.',
    audio_url: null,
    cefr_level: 'A2',
    created_at: new Date().toISOString()
  },
  {
    id: 'v02',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    word: 'collaborate',
    part_of_speech: 'verb',
    definition_id: 'Bekerja sama dengan orang lain untuk menyelesaikan suatu proyek',
    definition_en: 'To work jointly on an activity or project',
    example_sentence: 'Our marketing team will collaborate with design specialists.',
    audio_url: null,
    cefr_level: 'B1',
    created_at: new Date().toISOString()
  },
  {
    id: 'v03',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    word: 'negotiate',
    part_of_speech: 'verb',
    definition_id: 'Berunding untuk mencapai kesepakatan bersama',
    definition_en: 'To obtain or bring about by discussion and compromise',
    example_sentence: 'She managed to negotiate a higher salary and flexible hours.',
    audio_url: null,
    cefr_level: 'B2',
    created_at: new Date().toISOString()
  },
  {
    id: 'v04',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    word: 'boarding pass',
    part_of_speech: 'noun',
    definition_id: 'Kartu tanda naik pesawat atau transportasi publik',
    definition_en: 'A pass that gives a passenger permission to board an aircraft',
    example_sentence: 'Please keep your passport and boarding pass ready at the gate.',
    audio_url: null,
    cefr_level: 'A1',
    created_at: new Date().toISOString()
  },
  {
    id: 'v05',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    word: 'itinerary',
    part_of_speech: 'noun',
    definition_id: 'Rencana jadwal perjalanan secara terperinci',
    definition_en: 'A planned route or journey with detailed schedules',
    example_sentence: 'We followed an exciting 5-day itinerary around Bali and Lombok.',
    audio_url: null,
    cefr_level: 'B1',
    created_at: new Date().toISOString()
  },
  {
    id: 'v06',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    word: 'commute',
    part_of_speech: 'verb',
    definition_id: 'Bepergian secara rutin antara rumah dan tempat kerja',
    definition_en: 'To travel regularly between home and place of work',
    example_sentence: 'He commutes to the office by electric train every morning.',
    audio_url: null,
    cefr_level: 'B1',
    created_at: new Date().toISOString()
  },
  {
    id: 'v07',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    word: 'exhausted',
    part_of_speech: 'adjective',
    definition_id: 'Sangat lelah baik secara fisik maupun pikiran',
    definition_en: 'Completely drained of physical or mental energy',
    example_sentence: 'After working overtime all week, she felt completely exhausted.',
    audio_url: null,
    cefr_level: 'A2',
    created_at: new Date().toISOString()
  },
  {
    id: 'v08',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    word: 'seamless',
    part_of_speech: 'adjective',
    definition_id: 'Mulus tanpa hambatan atau jeda yang mengganggu',
    definition_en: 'Smooth and continuous, with no noticeable interruption',
    example_sentence: 'The transition from guest mode to registered user is seamless.',
    audio_url: null,
    cefr_level: 'B2',
    created_at: new Date().toISOString()
  }
];

export const fallbackBadges: Badge[] = [
  {
    id: 'b1',
    code: 'FIRST_STEP',
    title_id: 'Langkah Pertama',
    title_en: 'First Step',
    description_id: 'Menyelesaikan 1 sesi kuis pertama Anda',
    description_en: 'Completed your very first quiz session',
    icon_url: 'Rocket',
    created_at: new Date().toISOString()
  },
  {
    id: 'b2',
    code: 'STREAK_3',
    title_id: 'Api Semangat',
    title_en: '3-Day Streak',
    description_id: 'Menjaga streak latihan selama 3 hari berturut-turut',
    description_en: 'Maintained a 3-day practice streak',
    icon_url: 'Flame',
    created_at: new Date().toISOString()
  },
  {
    id: 'b3',
    code: 'PERFECT_SESSION',
    title_id: 'Mata Elang',
    title_en: 'Flawless Accuracy',
    description_id: 'Menjawab 5 dari 5 soal dengan benar dalam 1 sesi',
    description_en: 'Answered all 5 questions correctly in a single session',
    icon_url: 'Award',
    created_at: new Date().toISOString()
  }
];
