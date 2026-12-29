-- ==============================================================================
-- LEXIGO SEED DATA (SUPABASE POSTGRESQL)
-- ==============================================================================
-- Keterangan: Data awal untuk Kategori, Kosakata Kontekstual, dan Badges.
-- Jalankan skrip ini SETELAH menjalankan schema.sql di Supabase SQL Editor.
-- ==============================================================================

-- 1. SEED CATEGORIES
INSERT INTO public.categories (id, name_id, name_en, slug, icon) VALUES
('c1000000-0000-0000-0000-000000000001', 'Pekerjaan & Karir', 'Work & Career', 'work-career', 'Briefcase'),
('c1000000-0000-0000-0000-000000000002', 'Perjalanan & Liburan', 'Travel & Vacation', 'travel-vacation', 'Plane'),
('c1000000-0000-0000-0000-000000000003', 'Kehidupan Sehari-hari', 'Daily Life & Routines', 'daily-life', 'Coffee'),
('c1000000-0000-0000-0000-000000000004', 'Teknologi & Digital', 'Technology & Digital', 'technology', 'Laptop')
ON CONFLICT (slug) DO NOTHING;

-- 2. SEED BADGES (ACHIEVEMENTS)
INSERT INTO public.badges (id, code, title_id, title_en, description_id, description_en, icon_url) VALUES
('b1000000-0000-0000-0000-000000000001', 'FIRST_STEP', 'Langkah Pertama', 'First Step', 'Menyelesaikan 1 sesi kuis pertama Anda', 'Completed your very first quiz session', 'Rocket'),
('b1000000-0000-0000-0000-000000000002', 'STREAK_3', 'Api Semangat', '3-Day Streak', 'Menjaga streak latihan selama 3 hari berturut-turut', 'Maintained a 3-day practice streak', 'Flame'),
('b1000000-0000-0000-0000-000000000003', 'STREAK_7', 'Juara Konsistensi', 'Streak Master (7 Days)', 'Latihan konsisten 7 hari berturut-turut', 'Practiced consistently for 7 days in a row', 'Zap'),
('b1000000-0000-0000-0000-000000000004', 'WORD_COLLECTOR_10', 'Kolektor Kata', 'Word Collector', 'Menyimpan 10 kata pilihan ke Personal Word Bank', 'Saved 10 custom words to your Word Bank', 'Bookmark'),
('b1000000-0000-0000-0000-000000000005', 'PERFECT_SESSION', 'Mata Elang', 'Flawless Accuracy', 'Menjawab 5 dari 5 soal dengan benar dalam 1 sesi', 'Answered all 5 questions correctly in a single session', 'Award')
ON CONFLICT (code) DO NOTHING;

-- 3. SEED VOCABULARIES
-- Category 1: Work & Career
INSERT INTO public.vocabularies (category_id, word, part_of_speech, definition_id, definition_en, example_sentence, cefr_level) VALUES
('c1000000-0000-0000-0000-000000000001', 'deadline', 'noun', 'Batas waktu akhir pengumpulan tugas atau pekerjaan', 'The latest time or date by which something should be completed', 'We need to submit the project proposal before the Friday deadline.', 'A2'),
('c1000000-0000-0000-0000-000000000001', 'collaborate', 'verb', 'Bekerja sama dengan orang lain untuk menghasilkan sesuatu', 'To work jointly on an activity or project', 'Our marketing team will collaborate with design specialists.', 'B1'),
('c1000000-0000-0000-0000-000000000001', 'negotiate', 'verb', 'Berunding untuk mencapai kesepakatan bersama', 'To obtain or bring about by discussion and compromise', 'She managed to negotiate a higher salary and flexible hours.', 'B2'),
('c1000000-0000-0000-0000-000000000001', 'prerequisite', 'noun', 'Syarat mutlak yang harus dipenuhi terlebih dahulu', 'A thing that is required as a prior condition for something else to happen', 'Proficiency in English is a prerequisite for this managerial role.', 'C1'),
('c1000000-0000-0000-0000-000000000001', 'colleague', 'noun', 'Rekan kerja satu kantor atau profesi', 'A person with whom one works in a profession or business', 'My colleague helped me finish the financial presentation.', 'A2'),
('c1000000-0000-0000-0000-000000000001', 'resilient', 'adjective', 'Mampu bangkit kembali dengan cepat dari kesulitan', 'Able to withstand or recover quickly from difficult conditions', 'The team remained resilient despite the unexpected market shift.', 'B2');

-- Category 2: Travel & Vacation
INSERT INTO public.vocabularies (category_id, word, part_of_speech, definition_id, definition_en, example_sentence, cefr_level) VALUES
('c1000000-0000-0000-0000-000000000002', 'boarding pass', 'noun', 'Kartu tanda naik pesawat atau kapal', 'A pass that gives a passenger permission to board an aircraft', 'Please keep your passport and boarding pass ready at the gate.', 'A1'),
('c1000000-0000-0000-0000-000000000002', 'itinerary', 'noun', 'Rencana jadwal perjalanan secara terperinci', 'A planned route or journey with detailed schedules', 'We followed an exciting 5-day itinerary around Kyoto.', 'B1'),
('c1000000-0000-0000-0000-000000000002', 'accommodation', 'noun', 'Tempat menginap atau fasilitas akomodasi', 'A room, group of rooms, or building in which someone may live or stay', 'Hotel accommodation is included in the tour package.', 'B1'),
('c1000000-0000-0000-0000-000000000002', 'breathtaking', 'adjective', 'Sangat indah hingga membuat takjub atau terpesona', 'Astonishing or awe-inspiring in quality or beauty', 'The view from the mountain summit was absolutely breathtaking.', 'B2'),
('c1000000-0000-0000-0000-000000000002', 'delayed', 'adjective', 'Tertunda atau terlambat dari jadwal semula', 'Late, slow, or postponed beyond the expected time', 'The flight to Denpasar was delayed due to heavy rain.', 'A2');

-- Category 3: Daily Life & Routines
INSERT INTO public.vocabularies (category_id, word, part_of_speech, definition_id, definition_en, example_sentence, cefr_level) VALUES
('c1000000-0000-0000-0000-000000000003', 'grocery', 'noun', 'Bahan makanan dan kebutuhan rumah tangga sehari-hari', 'Items of food and other goods sold in a supermarket or food store', 'I go to the grocery store every Sunday morning.', 'A1'),
('c1000000-0000-0000-0000-000000000003', 'commute', 'verb', 'Bepergian secara rutin antara rumah dan tempat kerja', 'To travel some distance between one''s home and place of work regularly', 'He commutes to the office by train every day.', 'B1'),
('c1000000-0000-0000-0000-000000000003', 'exhausted', 'adjective', 'Sangat lelah baik secara fisik maupun mental', 'Completely drained of physical or mental energy', 'After working overtime all week, she felt completely exhausted.', 'A2'),
('c1000000-0000-0000-0000-000000000003', 'convenient', 'adjective', 'Praktis, nyaman, dan memudahkan aktivitas', 'Fitting in well with a person''s wants, needs, or plans', 'Online grocery delivery is very convenient for busy people.', 'B1'),
('c1000000-0000-0000-0000-000000000003', 'spontaneous', 'adjective', 'Terjadi secara alami tanpa perencanaan sebelumnya', 'Performed or occurring as a result of a sudden impulse without premeditation', 'They took a spontaneous weekend road trip to the beach.', 'B2');

-- Category 4: Technology & Digital
INSERT INTO public.vocabularies (category_id, word, part_of_speech, definition_id, definition_en, example_sentence, cefr_level) VALUES
('c1000000-0000-0000-0000-000000000004', 'credential', 'noun', 'Informasi identitas masuk seperti username dan password', 'A qualification, achievement, or personal information used as proof of identity', 'Never share your login credentials with anyone online.', 'B2'),
('c1000000-0000-0000-0000-000000000004', 'synchronize', 'verb', 'Menyelaraskan data agar selalu sama di berbagai perangkat', 'To cause to occur or operate at the same time or rate', 'The app will automatically synchronize your offline quiz progress.', 'B2'),
('c1000000-0000-0000-0000-000000000004', 'intuitive', 'adjective', 'Mudah dipahami dan digunakan tanpa instruksi rumit', 'Easy to understand, operate, or learn without prior training', 'Lexigo has an intuitive and user-friendly interface.', 'B1'),
('c1000000-0000-0000-0000-000000000004', 'seamless', 'adjective', 'Mulus tanpa hambatan atau jeda yang mengganggu', 'Smooth and continuous, with no noticeable interruption or transition', 'The transition from guest mode to registered user is seamless.', 'B2');
