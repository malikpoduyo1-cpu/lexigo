# 📘 Panduan Supabase untuk Pemula (Lexigo)

Ikuti langkah mudah berikut untuk menyiapkan database backend aplikasi **Lexigo**:

---

### Langkah 1: Buat Akun & Project di Supabase (Gratis)
1. Buka browser dan kunjungi: **[supabase.com](https://supabase.com)**
2. Klik tombol **"Start your project"** dan login (bisa menggunakan akun GitHub Anda).
3. Klik **"New project"**.
4. Isi informasi project:
   - **Name:** `lexigo-db` (atau nama lain sesuai keinginan)
   - **Database Password:** Buat password yang kuat dan catat/simpan.
   - **Region:** Pilih **Singapore (Southeast Asia)** agar akses paling cepat dari Indonesia.
   - **Pricing Plan:** Pilih **Free Plan**.
5. Klik **"Create new project"** dan tunggu sekitar 1-2 menit hingga proses inisialisasi selesai.

---

### Langkah 2: Menjalankan Skrip Database (SQL Editor)
1. Di panel menu kiri Supabase Dashboard, klik ikon **SQL Editor** (ikon tanda `>_`).
2. Klik tombol **"+ New query"** di bagian atas.
3. Buka file `D:\lexigo\supabase\schema.sql`, lalu **Copy (Salin)** seluruh isinya.
4. **Paste (Tempel)** ke dalam jendela SQL Editor di Supabase.
5. Klik tombol hijau **"Run"** (atau tekan `Ctrl + Enter`).
   * *Status sukses: Anda akan melihat pesan "Success. No rows returned".*

---

### Langkah 3: Memasukkan Data Awal (Seed Data)
1. Buat query baru dengan klik lagi **"+ New query"**.
2. Buka file `D:\lexigo\supabase\seed.sql`, lalu **Copy (Salin)** seluruh isinya.
3. **Paste (Tempel)** ke dalam jendela SQL Editor Supabase.
4. Klik tombol hijau **"Run"**.
   * *Tabel kategori, kosakata CEFR, dan badges otomatis terisi lengkap!*

---

### Langkah 4: Mengambil Kunci API (Supabase Keys) untuk Project
1. Di panel menu kiri Supabase, klik ikon roda gigi **Project Settings** (di pojok kiri bawah).
2. Pilih submenu **API**.
3. Di bagian **Project URL** dan **Project API Keys**, Anda akan menemukan:
   - **Project URL:** `https://xxxxxxxxxxxx.supabase.co`
   - **anon / public key:** `eyJhbGciOi...`
4. Kedua nilai ini nanti dimasukkan ke file `.env.local` di proyek Next.js kita.
