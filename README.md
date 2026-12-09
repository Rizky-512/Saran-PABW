# PABW Notes — Belajar Database (CPMK 3) & PHP Modern (CPMK 4)

Aplikasi web interaktif untuk belajar materi **Pengembangan Aplikasi Berbasis Web (PABW / SIF302)** dari nol dengan pendekatan **KISS (Keep It Simple & Stupid)**:

- **CPMK 3 — Database (P19–P21):** Dasar Database & ERD Crow’s Foot, Dependensi Fungsional & Normalisasi 1NF–3NF/BCNF, 7 Aturan Pemetaan & SQL DDL, serta SQL Query dua arah (berjalan 100% lokal di browser dengan `sql.js` WebAssembly).
- **CPMK 4 — PHP Modern & Keamanan Web (P23–P24, cicilan awal):** Cara kerja PHP sisi server, sintaks & fitur PHP 8 (`strict_types`, `match`, named arguments), superglobal & `.env`, Form (`GET`/`POST`), validasi `filter_var()` & anti-XSS `htmlspecialchars()`, Session/Cookie, `password_hash()`/`password_verify()`, OWASP Top 10:2025, Token CSRF, serta SQL Injection vs PDO Prepared Statement (berjalan 100% di browser tanpa XAMPP/backend).

## Fitur Utama
- **3 Tahap Per Bab:** `1. Pahami` (kartu ringkas dari nol + referensi web) → `2. Praktek Terbimbing` (editor kode/desain/audit dengan petunjuk bertahap) → `3. Ujian Bab` (otomatis tanpa petunjuk).
- **Lab Praktik Bebas:** 4 Lab Database (Crow’s Foot, Normalisasi, Pipeline SQL, SQL Sandbox 5 dataset) + 2 Lab PHP & Keamanan (Server PHP 8 & Anti-XSS, serta perbandingan SQLi vs PDO, bcrypt salt, dan simulasi CSRF).
- **Tryout & Catatan Ringkas H-1:** 25 soal CPMK 3 + 20 soal CPMK 4, lengkap dengan halaman ringkasan H-1.
- **100% Client-Side & Portable:** Progres belajar tersimpan di `localStorage` masing-masing browser/perangkat.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

## Deploy ke Vercel

Repositori ini sudah dilengkapi `vercel.json` dan siap di-deploy langsung di [Vercel](https://vercel.com) (Build Command: `npm run build`, Output Directory: `dist`).
