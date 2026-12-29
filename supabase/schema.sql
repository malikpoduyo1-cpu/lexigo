-- ==============================================================================
-- LEXIGO DATABASE SCHEMA (SUPABASE POSTGRESQL)
-- ==============================================================================
-- Keterangan: Skrip ini membuat seluruh tabel, relasi, Row Level Security (RLS),
-- dan trigger otomatis untuk aplikasi Lexigo.
-- Jalankan skrip ini di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL: PROFILES
-- Menyimpan informasi pengguna yang terhubung langsung dengan Supabase Auth
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    avatar_url TEXT,
    current_level TEXT DEFAULT 'beginner' CHECK (current_level IN ('beginner', 'intermediate', 'advanced')),
    streak_count INTEGER DEFAULT 0 NOT NULL,
    streak_freeze_count INTEGER DEFAULT 1 NOT NULL, -- Diberi 1 cadangan awal untuk user baru
    last_completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 3. TABEL: CATEGORIES
-- Kategori kosakata (Work, Travel, Daily Life, Tech, dll.)
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_id TEXT NOT NULL,
    name_en TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT NOT NULL, -- Nama ikon Lucide React (misal: 'Briefcase', 'Plane', 'Coffee')
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 4. TABEL: VOCABULARIES
-- Bank kosakata kontekstual dengan level CEFR (A1 s/d C2)
CREATE TABLE IF NOT EXISTS public.vocabularies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    word TEXT NOT NULL,
    part_of_speech TEXT NOT NULL, -- 'noun', 'verb', 'adjective', 'adverb', dll.
    definition_id TEXT NOT NULL,
    definition_en TEXT NOT NULL,
    example_sentence TEXT NOT NULL,
    audio_url TEXT, -- Opsional, sistem utama menggunakan Web Speech API
    cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 5. TABEL: USER_VOCABULARY_PROGRESS
-- Melacak Spaced Repetition System (SRS) dan Bookmark Word Bank per pengguna
CREATE TABLE IF NOT EXISTS public.user_vocabulary_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    vocabulary_id UUID NOT NULL REFERENCES public.vocabularies(id) ON DELETE CASCADE,
    is_bookmarked BOOLEAN DEFAULT FALSE NOT NULL,
    correct_count INTEGER DEFAULT 0 NOT NULL,
    incorrect_count INTEGER DEFAULT 0 NOT NULL,
    next_review_at TIMESTAMPTZ,
    last_reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    CONSTRAINT user_vocab_unique UNIQUE (user_id, vocabulary_id)
);

-- 6. TABEL: BADGES
-- Master data pencapaian (Achievements)
CREATE TABLE IF NOT EXISTS public.badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    title_id TEXT NOT NULL,
    title_en TEXT NOT NULL,
    description_id TEXT NOT NULL,
    description_en TEXT NOT NULL,
    icon_url TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 7. TABEL: USER_BADGES
-- Pencapaian yang berhasil didapatkan oleh pengguna
CREATE TABLE IF NOT EXISTS public.user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    CONSTRAINT user_badge_unique UNIQUE (user_id, badge_id)
);

-- ==============================================================================
-- INDEXES UNTUK PERFORMA TINGGI (Query Latency <= 200ms)
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_vocab_category ON public.vocabularies(category_id);
CREATE INDEX IF NOT EXISTS idx_vocab_cefr ON public.vocabularies(cefr_level);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON public.user_vocabulary_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_next_review ON public.user_vocabulary_progress(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_user_progress_bookmarked ON public.user_vocabulary_progress(user_id, is_bookmarked);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
-- Aktifkan RLS pada seluruh tabel
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocabularies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_vocabulary_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

-- 1. Kebijakan Tabel PROFILES
-- Pengguna hanya bisa membaca dan mengubah profil miliknya sendiri
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- 2. Kebijakan Tabel CATEGORIES & VOCABULARIES
-- Publik (termasuk Guest/Anon) dapat membaca data kategori dan kosakata
CREATE POLICY "Public read categories"
    ON public.categories FOR SELECT
    USING (true);

CREATE POLICY "Public read vocabularies"
    ON public.vocabularies FOR SELECT
    USING (true);

-- 3. Kebijakan Tabel USER_VOCABULARY_PROGRESS
-- Pengguna hanya memiliki hak penuh atas progres belajar mereka sendiri
CREATE POLICY "Users can manage own vocab progress"
    ON public.user_vocabulary_progress FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 4. Kebijakan Tabel BADGES & USER_BADGES
CREATE POLICY "Public read badges"
    ON public.badges FOR SELECT
    USING (true);

CREATE POLICY "Users can view own unlocked badges"
    ON public.user_badges FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own unlocked badges"
    ON public.user_badges FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- ==============================================================================
-- TRIGGERS & FUNCTIONS
-- ==============================================================================

-- A. Otomatis buat data profil saat user mendaftar via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name, avatar_url, current_level, streak_count, streak_freeze_count)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
        'beginner',
        0,
        1
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Pasang Trigger ke auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- B. Fungsi Update Streak & Streak Freeze Otomatis
CREATE OR REPLACE FUNCTION public.record_session_completion(p_user_id UUID)
RETURNS JSONB AS $$
DECLARE
    v_last_completed TIMESTAMPTZ;
    v_streak INTEGER;
    v_freeze INTEGER;
    v_days_diff INTEGER;
    v_now TIMESTAMPTZ := NOW();
    v_result JSONB;
BEGIN
    -- Ambil data profil user
    SELECT last_completed_at, streak_count, streak_freeze_count
    INTO v_last_completed, v_streak, v_freeze
    FROM public.profiles
    WHERE id = p_user_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'User profile not found';
    END IF;

    IF v_last_completed IS NULL THEN
        -- Sesi pertama kali
        v_streak := 1;
    ELSE
        -- Hitung selisih hari berdasarkan kalender lokal (UTC tanggal)
        v_days_diff := DATE_PART('day', v_now - v_last_completed);

        IF v_days_diff = 0 THEN
            -- Sudah selesai sesi di hari yang sama: streak tidak bertambah lagi
            NULL;
        ELSIF v_days_diff = 1 THEN
            -- Selesai tepat di hari berikutnya: streak bertambah +1
            v_streak := v_streak + 1;
        ELSIF v_days_diff = 2 THEN
            -- Terlewat 1 hari: Cek apakah punya Streak Freeze
            IF v_freeze > 0 THEN
                v_freeze := v_freeze - 1; -- Pakai 1 freeze
                v_streak := v_streak + 1; -- Streak terselamatkan
            ELSE
                v_streak := 1; -- Reset streak
            END IF;
        ELSE
            -- Terlewat lebih dari 2 hari: Reset ke 1
            v_streak := 1;
        END IF;
    END IF;

    -- Update ke tabel profiles
    UPDATE public.profiles
    SET 
        streak_count = v_streak,
        streak_freeze_count = v_freeze,
        last_completed_at = v_now,
        updated_at = v_now
    WHERE id = p_user_id;

    v_result := jsonb_build_object(
        'streak_count', v_streak,
        'streak_freeze_count', v_freeze,
        'last_completed_at', v_now
    );

    RETURN v_result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
