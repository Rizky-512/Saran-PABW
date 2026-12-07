# PABW DB Mastery — Kursus Interaktif Database (CPMK 3)

Aplikasi web pembelajaran interaktif berbasis **KISS (Keep It Simple & Stupid)** untuk belajar database dari nol hingga siap **Ujian CPMK 3** (PABW · SIF302): **ERD (Crow's Foot Notation), Dependensi Fungsional, Normalisasi (1NF–3NF/BCNF), Skema Relasional, SQL DDL, dan SQL Query Dua Arah**.

## Fitur Utama

- **Belajar dari 0 (12 Bab · 3 Tahap)**:
  1. **Pahami (KISS Card-by-Card)**: Mulai dari analogi sehari-hari, aturan 1 kalimat, contoh mini, referensi internet (Lucidchart, GeeksforGeeks, W3Schools, SQLBolt), dan cek kilat.
  2. **Praktek Terbimbing**: Live SQL Query coding, SQL DDL `CREATE TABLE` dengan *automated constraint tests*, Crow’s Foot ERD Builder, dan Normalization Decomposer dengan petunjuk bertahap.
  3. **Ujian Bab**: 2 soal analisis + 1 tugas coding/desain otomatis tanpa petunjuk.
- **4 Lab Eksperimen Bebas**: Simulator Crow’s Foot ↔ Tabel, Penguji Dependensi (`A → B`) dengan deteksi *counter-example*, Pipeline Eksekusi SQL 6 tahap, dan Live SQL Sandbox (`sql.js` WebAssembly) dengan 5 database (`HR`, `AutoRent`, `Sistem Akademik`, `PustakaUII`, `Klinik`).
- **Tryout CPMK 3 (25 Soal)** & **Ringkasan Kilat H-1**.
- **Desain Ramah Mata**: *Warm Paper* (terang) & *Soft Slate* (gelap).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Deploy di Vercel

1. Buka [vercel.com/new](https://vercel.com/new) dan import repository `Rizky-512/Saran-PABW`.
2. Framework Preset akan otomatis terdeteksi sebagai **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Klik **Deploy** — aplikasi langsung online tanpa perlu konfigurasi database eksternal (SQL berjalan 100% di browser via `sql.js` WebAssembly).
