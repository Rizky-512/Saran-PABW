# PABW Notes — Belajar Web dari 0 (CPMK 1, CPMK 3 & CPMK 4)

Aplikasi web interaktif untuk belajar materi **Pengembangan Aplikasi Berbasis Web (PABW / SIF302)** dari nol dengan pendekatan **KISS (Keep It Simple & Stupid)** dan ritme belajar harian **1 jam/hari tanpa lelah** (3 × 18 menit fokus + jeda mata 2 menit aturan 20-20-20, pemanasan *active recall*, *Parsons problems*, dan Mode Fokus):

- **CPMK 1 · Blok 1 (P2–P6, Ujian P7):** Sejarah Web & Arsitektur HTTP, HTML5 Semantik/Form/Media/WCAG 2.2, CSS Fundamental & Design Token 2 lapis, Flexbox & CSS Grid, serta Responsive Mobile-First.
- **CPMK 1 · Blok 2 (P8–P12, Ujian P13):** JavaScript Modern ES6+, DOM & Event Delegation, JS Asinkron/`fetch`/Promise/JSON, Modul ES/State Tunggal/`localStorage`, serta Build Tooling npm/Vite & Komponen Vue 3.
- **CPMK 3 · Database (P19–P21, Ujian P22):** Dasar Database & ERD Crow’s Foot, Dependensi Fungsional & Normalisasi 1NF–3NF/BCNF, 7 Aturan Pemetaan & SQL DDL, serta SQL Query dua arah (berjalan lokal di browser dengan `sql.js` WebAssembly).
- **CPMK 4 · Backend PHP (P23–P24, cicilan awal):** PHP Modern (PHP 8 `strict_types`, `match`, named arguments, `.env`), Form (`GET`/`POST`), Validasi `filter_var()` & Anti-XSS `htmlspecialchars()`, Session/Cookie, `password_hash()`/`password_verify()`, OWASP Top 10:2025, Token CSRF, serta SQL Injection vs PDO Prepared Statement.

## Fitur Utama
- **Ritme Belajar 1 Jam/Hari:** Pelacak target 60 menit/hari + riwayat 7 hari di `localStorage`, timer 3 × 18 menit dengan pengingat jeda mata 2 menit, kartu pemanasan *active recall* 1 soal cepat, dan **Mode Fokus (Zen)** saat membaca/coding.
- **3 Tahap Per Bab (40 Bab KISS):** `1. Pahami` (kartu ringkas + referensi MDN/W3C/PHP/OWASP) → `2. Praktek Terbimbing` (editor HTML/CSS, JS sandbox, PHP 8 evaluator, SQL/DDL `sql.js`, audit kode, dan *Parsons ordering*) → `3. Ujian Bab` (otomatis tanpa petunjuk).
- **10 Lab Praktik Interaktif:** Flexbox/Grid Viewport Slider, Box Model/URL/HTML-CSS Sandbox, JS/Async `fetch()` Lab, State Tunggal/`localStorage`/Vue Lab, 4 Lab Database, serta 2 Lab PHP & Keamanan Web.
- **85 Soal Tryout & Catatan Ringkas H-1:** Bank soal terpisah per blok (20 Blok 1 + 20 Blok 2 + 25 CPMK 3 + 20 CPMK 4) lengkap dengan halaman ringkasan H-1.
- **100% Client-Side & Portable:** Tidak butuh backend/XAMPP; progres belajar dan catatan waktu harian tersimpan lokal di browser masing-masing.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

## Deploy ke Vercel

Repositori ini sudah dilengkapi `vercel.json` dan siap di-deploy langsung di [Vercel](https://vercel.com) (Build Command: `npm run build`, Output Directory: `dist`).
