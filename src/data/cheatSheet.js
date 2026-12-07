export const CHEAT_SHEET_DATA = {
  crowsFoot: [
    {
      symbol: '||',
      id: 'one_only',
      name: 'Tepat Satu (1..1)',
      tableImpact: 'Jika di sisi induk (1): FK di tabel anak WAJIB `NOT NULL` (partisipasi total).',
    },
    {
      symbol: '|o',
      id: 'zero_or_one',
      name: 'Nol atau Satu (0..1)',
      tableImpact: 'Jika di sisi induk (1): FK di tabel anak BOLEH `NULL` (partisipasi parsial, mis. Grant).',
    },
    {
      symbol: '|<',
      id: 'one_or_many',
      name: 'Satu atau Banyak (1..N)',
      tableImpact: 'Sisi banyak (tempat FK diletakkan); setiap induk wajib punya minimal 1 anak.',
    },
    {
      symbol: 'o<',
      id: 'zero_or_many',
      name: 'Nol atau Banyak (0..N)',
      tableImpact: 'Sisi banyak (tempat FK diletakkan); induk boleh punya 0 anak (mis. Treasury / Citra).',
    },
  ],
  mappingRules: [
    { num: 1, erd: 'Entitas Kuat', result: '1 tabel; PK entitas → PK tabel' },
    { num: 2, erd: 'Entitas Lemah', result: '1 tabel; PK gabungan = PK induk (FK) + partial key (`ON DELETE CASCADE`)' },
    { num: 3, erd: 'Relasi 1:1', result: 'FK di sisi partisipasi total + wajib `UNIQUE` (atau gabung 1 tabel jika keduanya total)' },
    { num: 4, erd: 'Relasi 1:N', result: 'FK diletakkan di sisi "banyak" menunjuk PK sisi "satu" (`NOT NULL` jika sisi 1 bertanda `||`)' },
    { num: 5, erd: 'Relasi M:N', result: 'Tabel jembatan (PK gabungan 2 FK + atribut relasi); naik jadi entitas penuh ber-PK sendiri jika ada riwayat berulang' },
    { num: 6, erd: 'Atribut Multinilai', result: 'Tabel terpisah berisi FK entitas asal + nilai atribut sebagai PK gabungan' },
    { num: 7, erd: 'Supertype / Subtype', result: '1 tabel besar (kolom khusus NULL) ATAU tabel induk + tabel subtype (FK sekaligus PK)' },
  ],
  normalForms: [
    {
      nf: '1NF',
      rule: 'Setiap sel 1 nilai atomik; tidak ada daftar koma ("PHP, MySQL") & tidak ada kolom berulang (`telp1, telp2`, `mk1/nilai1`).',
      fix: 'Pecah jadi baris baru atau tabel relasi terpisah.',
    },
    {
      nf: '2NF',
      rule: 'Sudah 1NF + TIDAK ada dependensi sebagian. Hanya muncul bila PK gabungan (>1 kolom)! PK tunggal + 1NF = otomatis 2NF.',
      fix: 'Pindahkan kolom yang hanya butuh sebagian PK ke tabel sesuai determinannya.',
    },
    {
      nf: '3NF',
      rule: 'Sudah 2NF + TIDAK ada dependensi transitif (kolom non-kunci menentukan kolom non-kunci lain: `PK → B → C`).',
      fix: 'Pindahkan `C` ke tabel baru ber-PK `B`; sisakan `B` sebagai FK di tabel awal.',
    },
    {
      nf: 'BCNF',
      rule: 'Sudah 3NF + setiap determinant (`A` pada `A → B`) harus berupa candidate key.',
      fix: 'Pecah menjadi dua tabel dengan masing-masing determinant sebagai kunci.',
    },
  ],
  executionOrder: [
    { step: 1, clause: 'FROM / JOIN', role: 'Ambil tabel sumber & gabungkan sesuai syarat ON' },
    { step: 2, clause: 'WHERE', role: 'Saring per baris mentah (DILARANG pakai fungsi agregat!)' },
    { step: 3, clause: 'GROUP BY', role: 'Kelompokkan baris dengan nilai kolom sama' },
    { step: 4, clause: 'HAVING', role: 'Saring kelompok berdasarkan fungsi agregat (MAX, COUNT, AVG)' },
    { step: 5, clause: 'SELECT', role: 'Pilih kolom, hitung ekspresi, terapkan DISTINCT & Alias' },
    { step: 6, clause: 'ORDER BY', role: 'Urutkan hasil akhir (ASC bawaan / DESC)' },
  ],
  topTraps: [
    'FK 1:N selalu di sisi BANYAK (kaki gagak), sedangkan NULL/NOT NULL ditentukan oleh simbol di sisi INDUK (`||` = NOT NULL, `|o` = NULL).',
    'Relasi 1:1 tanpa `UNIQUE` pada kolom FK diam-diam berubah menjadi 1:N!',
    'Tabel 1NF dengan PK tunggal OTOMATIS 2NF, tetapi MASIH bisa melanggar 3NF (transitif).',
    '`= NULL` selalu mengembalikan 0 baris; wajib `IS NULL` atau `IS NOT NULL`.',
    '`angka * NULL = NULL`; gunakan `IFNULL(kolom, 0)` sebelum perhitungan atau `AVG()`.',
    '`COUNT(*)` hitung semua baris; `COUNT(kolom)` abaikan NULL; `AVG(kolom)` juga tidak memasukkan NULL ke pembagi!',
    '`AND` dieksekusi lebih dulu dari `OR` — selalu beri tanda kurung saat mencampur keduanya.',
    '`NATURAL JOIN` pada `employees` & `departments` mencocokkan `department_id` DAN `manager_id` sekaligus → pakai `JOIN ... ON`!',
    'Mencari baris tanpa pasangan (mis. departemen kosong / pelanggan belum menyewa): `LEFT JOIN ... WHERE kanan.pk IS NULL`.',
    'Gaji terendah tiap departemen (kasus Ernst): WAJIB bandingkan pasangan `(department_id, salary) IN (SELECT department_id, MIN(salary) ...)`.',
  ],
};
