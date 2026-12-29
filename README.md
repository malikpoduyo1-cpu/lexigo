# 🚀 Lexigo — Stress-Free Gamified English Vocabulary Builder

Aplikasi web pembelajaran kosakata Bahasa Inggris berbasis gamifikasi santai (*stress-free*), Spaced Repetition System (SRS), dan personalisasi Word Bank.

---

## 🌟 Fitur Utama yang Telah Dibangun

1. **Guest Mode Instan:** Pengguna baru dapat langsung mencoba 1 sesi kuis (5 soal) tanpa harus mendaftar terlebih dahulu.
2. **Auto-Merge Data Guest:** Saat pengguna tamu mendaftar atau masuk akun, progres kuis, streak, dan kata tersimpan dari browser otomatis disinkronkan ke Supabase PostgreSQL.
3. **Adaptive Quiz Engine (5 Soal):**
   - Soal bergantian antara *Multiple Choice* dan *Fill-in-the-blank*.
   - Evaluasi instan (*Immediate Feedback*), contoh kalimat, dan tombol audio pengucapan kata (*Pronunciation*).
   - Tombol **Bookmark** cepat untuk menyimpan kata sulit ke *Personal Word Bank*.
4. **Pronunciation Audio (Web Speech API):** Menggunakan fitur native browser tanpa biaya API eksternal.
5. **Spaced Repetition System (SRS):** Kata yang dijawab salah otomatis diprioritaskan muncul kembali.
6. **Stress-Free Gamification:**
   - **Daily Streak 🔥:** Bertambah +1 jika latihan tiap hari.
   - **Streak Freeze 🧊:** 1 unit cadangan untuk melindungi streak jika terlewat 1 hari.
   - **Achievement Badges 🏆:** Penghargaan milestone pencapaian.
   - **Tanpa Nyawa / Leaderboard:** Pengguna dapat belajar tanpa rasa cemas kehabisan kesempatan.
7. **Bilingual UI (ID / EN):** Penggantian bahasa langsung dari header tanpa me-reload halaman.

---

## 🛠️ Panduan Memulai untuk Pemula

### 1. Pastikan Node.js Terpasang
Buka browser dan unduh Node.js versi LTS dari situs resmi:
👉 **[nodejs.org](https://nodejs.org/)** (Pilih versi **LTS - Recommended for Most Users**).
Setelah instalasi selesai, buka terminal baru (PowerShell / Command Prompt).

### 2. Pasang Dependensi Proyek
Buka terminal dan arahkan ke folder proyek:
```bash
cd D:\lexigo
npm install
```

### 3. Konfigurasi Supabase
1. Ikuti panduan di file `supabase/README_SUPABASE.md`.
2. Jalankan `supabase/schema.sql` lalu `supabase/seed.sql` di Supabase SQL Editor.
3. Salin file `.env.local.example` menjadi `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
4. Masukkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` Anda ke dalam `.env.local`.

*(Catatan: Lexigo sudah dilengkapi mode fallback offline otomatis, sehingga Anda tetap bisa mencoba kuis dan navigasi bahkan sebelum mengisi kunci Supabase).*

### 4. Jalankan Aplikasi
```bash
npm run dev
```
Buka browser di: **[http://localhost:3000](http://localhost:3000)**

---

## 📁 Struktur Berkas Proyek

```
D:\lexigo\
├── app/                      # Next.js App Router (Pages & Layout)
│   ├── (auth)/               # Login & Register
│   ├── dashboard/            # Progress & Badges Showcase
│   ├── profile/              # Pengaturan Profil & Level Kesulitan
│   ├── quiz/                 # Quiz Engine 5 Soal & Halaman Hasil
│   ├── word-bank/            # Personal Word Bank & Review Mandiri
│   ├── layout.tsx            # Global Layout & Providers
│   └── page.tsx              # Landing Page & Guest Start
├── components/               # Komponen Modular
│   ├── layout/Navbar.tsx     # Header, Streak & Language Switcher
│   └── quiz/QuizCard.tsx     # Kartu Kuis Interaktif & Feedback
├── context/                  # State Management
│   ├── AuthContext.tsx       # Supabase Auth, Guest Mode & Streak
│   └── LanguageContext.tsx   # Bilingual Switcher (ID / EN)
├── lib/                      # Utilitas & Engine
│   ├── fallbackData.ts       # Database Kosakata Offline & Guest
│   ├── guestStorage.ts       # LocalStorage & Auto-Migration Supabase
│   ├── quizGenerator.ts      # Generator Soal Adaptif 5 Butir
│   ├── speech.ts             # Web Speech API Audio Pronunciation
│   └── supabaseClient.ts     # Supabase Client Browser
├── supabase/                 # Database Backend
│   ├── schema.sql            # Tabel, RLS, & Trigger Streak
│   ├── seed.sql              # Kategori, Kosakata CEFR, Badges
│   └── README_SUPABASE.md    # Panduan Supabase Langkah demi Langkah
└── types/                    # TypeScript Data Interfaces
```
