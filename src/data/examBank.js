export const EXAM_TOPICS = {
  erd: { id: 'erd', label: 'ERD Crow’s Foot & Tabel', short: 'ERD & Tabel' },
  normalization: { id: 'normalization', label: 'Dependensi & 1NF/2NF/3NF/BCNF', short: 'Normalisasi' },
  mapping_ddl: { id: 'mapping_ddl', label: 'Pemetaan Skema & SQL DDL', short: 'Skema & DDL' },
  sql_predict: { id: 'sql_predict', label: 'SQL Query → Output', short: 'Query → Output' },
  sql_write: { id: 'sql_write', label: 'Kasus/Output → SQL Query', short: 'Kasus → Query' },
};

export const EXAM_BANK = [
  // ===================== ERD CROW'S FOOT & TABEL (6 soal) =====================
  {
    id: 'ex-erd-1',
    topic: 'erd',
    difficulty: 'Mudah',
    crowsFootDiagram: {
      entityA: 'JURUSAN',
      entityB: 'MAHASISWA',
      endA: 'one_only',
      endB: 'zero_or_many',
      verb: 'memiliki',
    },
    question:
      'Berdasarkan diagram Crow’s Foot di atas, bagaimana penerjemahan Foreign Key yang PALING TEPAT pada tabel relasional?',
    options: [
      'Kolom `nim` (FK, NULL) diletakkan di tabel JURUSAN',
      'Kolom `jurusan_id` (FK, NOT NULL) diletakkan di tabel MAHASISWA',
      'Kolom `jurusan_id` (FK, boleh NULL) diletakkan di tabel MAHASISWA',
      'Perlu dibuat tabel jembatan `jurusan_mahasiswa` karena ada kaki gagak',
    ],
    correctIndex: 1,
    explanation:
      'Kaki gagak (`o<`) ada di sisi MAHASISWA (sisi banyak), jadi FK `jurusan_id` WAJIB di MAHASISWA. Ujung di sisi JURUSAN adalah `||` (wajib satu), sehingga setiap mahasiswa harus punya jurusan → `jurusan_id NOT NULL`.',
  },
  {
    id: 'ex-erd-2',
    topic: 'erd',
    difficulty: 'Menengah',
    crowsFootDiagram: {
      entityA: 'DEPARTEMEN',
      entityB: 'KARYAWAN',
      endA: 'zero_or_one',
      endB: 'zero_or_many',
      verb: 'mempekerjakan',
    },
    question:
      'Perhatikan tanda lingkaran pada KEDUA ujung garis di atas (`|o` di DEPARTEMEN dan `o<` di KARYAWAN). Apa konsekuensinya pada data nyata (seperti di database HR)?',
    options: [
      'Setiap karyawan wajib punya departemen, dan setiap departemen wajib punya karyawan',
      'Kolom `department_id` di KARYAWAN boleh NULL (seperti Grant), dan boleh ada departemen tanpa satu pun karyawan (seperti Treasury)',
      'Kolom `department_id` di KARYAWAN wajib NOT NULL dan UNIQUE',
      'Relasi ini adalah M:N sehingga butuh tabel jembatan',
    ],
    correctIndex: 1,
    explanation:
      'Simbol `|o` di sisi DEPARTEMEN berarti partisipasi KARYAWAN parsial (seorang karyawan boleh punya 0 departemen → `department_id` boleh NULL). Simbol `o<` di sisi KARYAWAN berarti satu departemen boleh punya 0 atau banyak karyawan (seperti Treasury).',
  },
  {
    id: 'ex-erd-3',
    topic: 'erd',
    difficulty: 'Menengah',
    crowsFootDiagram: {
      entityA: 'MOBIL',
      entityB: 'STNK',
      endA: 'one_only',
      endB: 'zero_or_one',
      verb: 'memiliki',
    },
    question:
      'Diagram menunjukkan relasi 1:1 di mana setiap STNK wajib dimiliki tepat satu MOBIL (`||`), sedangkan mobil baru boleh belum memiliki STNK (`|o`). Struktur tabel mana yang benar?',
    options: [
      'Taruh `mobil_id` di tabel STNK dengan `NOT NULL UNIQUE` + `FOREIGN KEY REFERENCES mobil(mobil_id)`',
      'Taruh `mobil_id` di tabel STNK sebagai `FOREIGN KEY` saja tanpa `UNIQUE`',
      'Taruh `stnk_id` di tabel MOBIL dengan `NOT NULL`',
      'Buat tabel jembatan `mobil_stnk` dengan PK gabungan',
    ],
    correctIndex: 0,
    explanation:
      'Pada relasi 1:1, letakkan FK di sisi yang partisipasinya total (STNK wajib punya mobil → `mobil_id NOT NULL`), dan WAJIB tambahkan `UNIQUE` agar satu mobil tidak bisa memiliki dua STNK (tanpa UNIQUE, relasi diam-diam berubah jadi 1:N!).',
  },
  {
    id: 'ex-erd-4',
    topic: 'erd',
    difficulty: 'Mudah',
    question:
      'Pada tabel `employees(employee_id, email, first_name, last_name)` dengan dua karyawan bermarga Smith, manakah pernyataan tentang jenis kunci yang BENAR?',
    options: [
      '`{employee_id, last_name}` adalah Candidate Key karena pasti unik',
      '`{email}` adalah Alternate Key jika `{employee_id}` dipilih sebagai Primary Key',
      '`{last_name}` adalah Superkey karena membedakan sebagian baris',
      'Satu tabel boleh memiliki dua Primary Key terpisah sekaligus',
    ],
    correctIndex: 1,
    explanation:
      'Candidate Key adalah superkey yang MINIMAL. `{employee_id}` dan `{email}` keduanya candidate key. Saat `{employee_id}` dipilih menjadi PK, calon lainnya (`{email}`) menjadi Alternate Key (UK). `{employee_id, last_name}` hanyalah Superkey karena `last_name` berlebih.',
  },
  {
    id: 'ex-erd-5',
    topic: 'erd',
    difficulty: 'Menengah',
    question:
      'Pada relasi rekursif di tabel `employees` (`manager_id` menunjuk ke `employee_id` di tabel yang sama), mengapa kolom `manager_id` HARUS diizinkan bernilai `NULL`?',
    options: [
      'Karena Foreign Key selalu wajib boleh NULL',
      'Karena pimpinan puncak (seperti Presiden / King) tidak memiliki atasan sehingga partisipasinya parsial',
      'Agar satu pegawai bisa memiliki lebih dari satu atasan',
      'Karena MySQL melarang NOT NULL pada relasi rekursif',
    ],
    correctIndex: 1,
    explanation:
      'Dalam hierarki organisasi (pohon), selalu ada akar paling atas (King) yang tidak punya atasan. Jika `manager_id` dipaksa `NOT NULL`, baris pertama tidak akan pernah bisa dimasukkan kecuali menunjuk dirinya sendiri.',
  },
  {
    id: 'ex-erd-6',
    topic: 'erd',
    difficulty: 'Menengah',
    question:
      'Diketahui skema AutoRent: `PELANGGAN(pelanggan_id) ← SEWA(sewa_id, pelanggan_id, mobil_id, tgl_mulai, tgl_selesai, total_biaya) → MOBIL(mobil_id, jenis_id) → JENIS_MOBIL(jenis_id)`. Pertanyaan bisnis manakah yang TIDAK memiliki jalur jawaban pada skema tersebut?',
    options: [
      'Mobil apa saja yang pernah disewa oleh pelanggan bernama Budi?',
      'Jenis mobil apa yang paling sering disewa selama bulan Oktober?',
      'Siapa sopir yang paling banyak mengantar pelanggan VIP?',
      'Pelanggan mana saja yang belum pernah menyewa mobil jenis SUV?',
    ],
    correctIndex: 2,
    explanation:
      'Tiga pertanyaan lain dapat dijawab dengan menelusuri garis FK→PK yang ada. Namun informasi tentang `sopir` tidak tersimpan sebagai entitas maupun atribut di skema AutoRent — sehingga tidak ada jalurnya.',
  },

  // ===================== DEPENDENSI & NORMALISASI 1/2/3NF/BCNF (6 soal) =====================
  {
    id: 'ex-norm-1',
    topic: 'normalization',
    difficulty: 'Mudah',
    tablePreview: {
      headers: ['nim', 'nama', 'keahlian'],
      rows: [
        ['10011100', 'Satria', 'PHP, MySQL'],
        ['10011101', 'Bayangan', 'Figma'],
      ],
    },
    question:
      'Tabel di atas melanggar bentuk normal mana dan apa perbaikan yang tepat?',
    options: [
      'Melanggar 2NF; tambahkan `keahlian` ke Primary Key',
      'Melanggar 1NF karena sel `keahlian` berisi daftar nilai non-atomik; pecah ke tabel `keahlian` dan tabel jembatan `mahasiswa_keahlian`',
      'Melanggar 3NF karena dependensi transitif `nim → nama → keahlian`',
      'Sudah memenuhi 3NF karena PK-nya tunggal (`nim`)',
    ],
    correctIndex: 1,
    explanation:
      'Syarat pertama (1NF) adalah setiap sel hanya boleh berisi satu nilai atomik. Daftar dipisah koma ("PHP, MySQL") melanggar 1NF dan menyulitkan filter, agregasi, serta JOIN.',
  },
  {
    id: 'ex-norm-2',
    topic: 'normalization',
    difficulty: 'Menengah',
    question:
      'Diketahui tabel 1NF `pengambilan(nim, kode_mk, nama_mhs, sks, nilai)` dengan PK gabungan `(nim, kode_mk)`. Ditemukan dependensi `nim → nama_mhs` dan `kode_mk → sks`. Jenis dependensi dan pelanggarannya adalah...',
    options: [
      'Dependensi penuh — sudah memenuhi 3NF',
      'Dependensi sebagian (partial dependency) — melanggar 2NF',
      'Dependensi transitif — melanggar 3NF tetapi sudah 2NF',
      'Dependensi trivial — boleh diabaikan',
    ],
    correctIndex: 1,
    explanation:
      '`nama_mhs` hanya bergantung pada `nim` (sebagian PK) dan `sks` hanya bergantung pada `kode_mk` (sebagian PK). Ketergantungan pada sebagian Primary Key gabungan adalah definisi tepat pelanggaran 2NF.',
  },
  {
    id: 'ex-norm-3',
    topic: 'normalization',
    difficulty: 'Menengah',
    question:
      'Sebuah tabel `kunjungan(kunjungan_id PK, tanggal, dokter_id, nama_dokter, poli_id, nama_poli)` sudah 1NF. Bentuk normal tertinggi yang dipenuhi tabel ini saat ini adalah...',
    options: [
      'Baru 1NF (melanggar 2NF karena terlalu banyak kolom)',
      'Sudah 2NF (karena PK tunggal `kunjungan_id`), tetapi melanggar 3NF karena dependensi transitif `dokter_id → nama_dokter, poli_id → nama_poli`',
      'Sudah 3NF karena semua kolom bergantung pada `kunjungan_id`',
      'Sudah BCNF',
    ],
    correctIndex: 1,
    explanation:
      'Tabel 1NF dengan Primary Key tunggal OTOMATIS memenuhi 2NF (tidak mungkin ada ketergantungan pada "sebagian" PK). Namun `dokter_id` (non-kunci) menentukan `nama_dokter` dan `poli_id`, serta `poli_id` menentukan `nama_poli` → pelanggaran 3NF (transitif)!',
  },
  {
    id: 'ex-norm-4',
    topic: 'normalization',
    difficulty: 'Sulit',
    tablePreview: {
      headers: ['A', 'B', 'C'],
      rows: [
        ['1', 'X', '10'],
        ['1', 'Y', '10'],
        ['2', 'X', '20'],
      ],
    },
    question:
      'Berdasarkan data pada tabel di atas saja, dependensi fungsional manakah yang PASTI PALSU (terbukti ada counter-example)?',
    options: ['A → C', 'A → B', 'C → A', '(A, B) → C'],
    correctIndex: 1,
    explanation:
      'Baris 1 (`A=1, B=X`) dan Baris 2 (`A=1, B=Y`) memiliki nilai `A` yang sama (`1`), tetapi nilai `B` berbeda (`X` vs `Y`). Itu counter-example mutlak yang membuktikan `A → B` PALSU!',
  },
  {
    id: 'ex-norm-5',
    topic: 'normalization',
    difficulty: 'Sulit',
    question:
      'Kapan sebuah tabel yang SUDAH 3NF masih bisa melanggar BCNF (Boyce-Codd Normal Form)?',
    options: [
      'Ketika ada kolom berisi nilai dipisah koma',
      'Ketika terdapat determinant yang BUKAN candidate key (biasanya muncul pada PK gabungan dengan dua candidate key yang saling tumpang tindih, mis. `dosen → mata_kuliah`)',
      'Ketika tabel memiliki Foreign Key yang boleh bernilai NULL',
      'Ketika tabel memiliki lebih dari 5 kolom non-kunci',
    ],
    correctIndex: 1,
    explanation:
      'Syarat BCNF lebih ketat dari 3NF: SETIAP determinant (`A` pada `A → B` non-trivial) wajib berupa candidate key. Contoh slide P20: `(nim, mata_kuliah) → dosen` dan aturan satu dosen hanya mengajar satu mata kuliah (`dosen → mata_kuliah`), padahal `dosen` bukan candidate key!',
  },
  {
    id: 'ex-norm-6',
    topic: 'normalization',
    difficulty: 'Mudah',
    question:
      'Pada studi kasus AutoRent (Slide P20), kolom `total_biaya` tetap disimpan di `transaksi_sewa` padahal bisa dihitung dari lama sewa × `mobil.tarif_harian`. Mengapa denormalisasi ini DIBENARKAN?',
    options: [
      'Karena MySQL tidak bisa melakukan perkalian antar kolom',
      'Karena `tarif_harian` mobil bisa berubah di masa depan, sementara biaya transaksi historis yang sudah terjadi harus tetap tercatat sesuai saat sewa',
      'Agar programmer tidak perlu menulis JOIN sama sekali',
      'Karena semua nilai turunan wajib disimpan di database',
    ],
    correctIndex: 1,
    explanation:
      'Denormalisasi yang sah harus sadar, terdokumentasi, dan punya alasan bisnis kuat (seperti membekukan nilai tagihan historis saat tarif master bisa naik di kemudian hari) — bukan karena malas menulis JOIN.',
  },

  // ===================== PEMETAAN SKEMA & SQL DDL (4 soal) =====================
  {
    id: 'ex-ddl-1',
    topic: 'mapping_ddl',
    difficulty: 'Menengah',
    question:
      'Menurut Aturan 2 Pemetaan ERD ke Skema Relasional, bagaimana cara menentukan Primary Key pada Entitas Lemah (misal `ANGSURAN` yang bergantung pada `KREDIT`)?',
    options: [
      'Cukup gunakan atribut pembeda (`nomor_angsuran`) saja sebagai PK',
      'Gabungkan PK induk (`kredit_id` yang juga menjadi FK) + atribut pembeda (`nomor_angsuran`) sebagai PK gabungan',
      'Letakkan `nomor_angsuran` di tabel induk `KREDIT`',
      'Entitas lemah tidak memerlukan Primary Key',
    ],
    correctIndex: 1,
    explanation:
      'Entitas lemah tidak punya identitas mandiri (angsuran ke-1 bisa ada di banyak kredit). Jadi PK-nya adalah gabungan `(kredit_id, nomor_angsuran)` di mana `kredit_id` sekaligus FK dengan `ON DELETE CASCADE` secara sadar.',
  },
  {
    id: 'ex-ddl-2',
    topic: 'mapping_ddl',
    difficulty: 'Mudah',
    question:
      'Manakah perbedaan yang TEPAT antara `DELETE FROM mahasiswa WHERE status = \'do\';`, `TRUNCATE TABLE mahasiswa;`, dan `DROP TABLE mahasiswa;`?',
    options: [
      'Ketiganya menghapus struktur tabel sekaligus datanya',
      '`DELETE` menghapus baris terpilih (bisa ROLLBACK); `TRUNCATE` mengosongkan semua baris + reset AUTO_INCREMENT (struktur tetap, tak bisa ROLLBACK); `DROP` menghapus data sekaligus struktur tabelnya',
      '`TRUNCATE` bisa memakai klausa WHERE, sedangkan `DELETE` tidak',
      '`DROP TABLE` masih bisa dibatalkan dengan `ROLLBACK` di MySQL',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai tabel Slide P20 hal. 30: DELETE (DML, per baris, pakai WHERE, bisa ROLLBACK), TRUNCATE (kosongkan semua + reset counter, struktur utuh, tidak bisa ROLLBACK), DROP (hapus data + struktur seluruhnya).',
  },
  {
    id: 'ex-ddl-3',
    topic: 'mapping_ddl',
    difficulty: 'Menengah',
    question:
      'Manakah pernyataan yang SALAH mengenai Index di MySQL InnoDB?',
    options: [
      'MySQL otomatis membuat index untuk PRIMARY KEY, UNIQUE, dan FOREIGN KEY (InnoDB)',
      'Menambah terlalu banyak index dapat memperlambat operasi INSERT, UPDATE, dan DELETE',
      'Index tetap bekerja optimal untuk pencarian `WHERE nama LIKE \'%budi%\'` yang diawali wildcard `%`',
      'Perintah `EXPLAIN` dipakai untuk memeriksa apakah query benar-benar memanfaatkan index',
    ],
    correctIndex: 2,
    explanation:
      'Pada Slide P20 hal. 28: bila query diawali wildcard pada LIKE (`LIKE "%budi"`), index B-Tree TIDAK dapat dipakai dan DBMS terpaksa memindai seluruh tabel!',
  },
  {
    id: 'ex-ddl-4',
    topic: 'mapping_ddl',
    difficulty: 'Menengah',
    question:
      'Relasi M:N antara `PELANGGAN` dan `MOBIL` di AutoRent memiliki peristiwa penyewaan dengan tanggal mulai & selesai (pelanggan yang sama dapat menyewa mobil yang sama di minggu berbeda). Mengapa `transaksi_sewa` memakai `transaksi_id AUTO_INCREMENT` sebagai PK, bukan PK gabungan `(pelanggan_id, mobil_id)`?',
    options: [
      'Karena MySQL tidak mendukung PK gabungan dari dua Foreign Key',
      'Karena PK gabungan `(pelanggan_id, mobil_id)` akan melarang pelanggan yang sama menyewa mobil yang sama untuk kedua kalinya di tanggal berbeda!',
      'Karena `transaksi_sewa` tidak punya atribut relasi',
      'Agar bisa menyimpan nilai NULL pada `pelanggan_id`',
    ],
    correctIndex: 1,
    explanation:
      'PK gabungan mencegah pasangan kembar — cocok untuk `mahasiswa_keahlian(nim, keahlian_id)` (jembatan murni). Tetapi untuk peristiwa berulang dengan riwayat seperti `transaksi_sewa`, naikkan statusnya menjadi entitas penuh dengan PK buatan `transaksi_id` (Slide P20 hal. 21)!',
  },

  // ===================== SQL QUERY -> OUTPUT (5 soal) =====================
  {
    id: 'ex-pred-1',
    topic: 'sql_predict',
    difficulty: 'Mudah',
    tablePreview: {
      headers: ['last_name', 'job_id', 'commission_pct'],
      rows: [
        ['King', 'AD_PRES', 'NULL'],
        ['Kochhar', 'AD_VP', 'NULL'],
        ['De Haan', 'AD_VP', 'NULL'],
      ],
    },
    sql: `SELECT COUNT(*) AS a, COUNT(commission_pct) AS b, COUNT(DISTINCT job_id) AS c
FROM employees
WHERE department_id = 90;`,
    question: 'Berdasarkan 3 baris departemen 90 di atas, apa nilai (a, b, c) yang dihasilkan?',
    options: ['(3, 3, 3)', '(3, 0, 2)', '(0, 0, 2)', '(3, 0, 3)'],
    correctIndex: 1,
    explanation:
      '`COUNT(*)` menghitung semua baris = 3. `COUNT(commission_pct)` mengabaikan NULL = 0. `COUNT(DISTINCT job_id)` menghitung nilai unik non-NULL (`AD_PRES`, `AD_VP`) = 2.',
  },
  {
    id: 'ex-pred-2',
    topic: 'sql_predict',
    difficulty: 'Menengah',
    sql: `SELECT last_name, salary
FROM employees
WHERE job_id = (SELECT job_id FROM employees WHERE last_name = 'Haas');`,
    question:
      'Diketahui TIDAK ADA pegawai bernama `Haas` di tabel `employees`. Apa yang terjadi saat query di atas dijalankan di MySQL?',
    options: [
      'Error: Subquery returns 0 rows',
      'Tidak error, tetapi mengembalikan 0 baris (hasil kosong)',
      'Menampilkan semua pegawai yang `job_id`-nya NULL',
      'Menampilkan seluruh isi tabel `employees`',
    ],
    correctIndex: 1,
    explanation:
      'Slide P21 hal. 49: Subquery kosong bernilai NULL dan TIDAK menyebabkan error; karena `job_id = NULL` tidak pernah benar, query luar mengembalikan 0 baris. (Yang menyebabkan error adalah subquery >1 baris pada operator `=`).',
  },
  {
    id: 'ex-pred-3',
    topic: 'sql_predict',
    difficulty: 'Menengah',
    tablePreview: {
      headers: ['employees (kiri)', 'departments (kanan)'],
      rows: [
        ['Whalen (dept 10)', '10 — Administration'],
        ['Hunold (dept 60)', '60 — IT'],
        ['Grant (dept NULL)', '120 — Treasury'],
      ],
    },
    sql: `SELECT e.last_name, d.department_name
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.department_id;`,
    question: 'Baris mana saja yang muncul sebagai hasil `RIGHT JOIN` dari cuplikan 3×3 di atas?',
    options: [
      'Whalen-Administration, Hunold-IT, dan Grant-NULL (3 baris)',
      'Whalen-Administration, Hunold-IT, dan NULL-Treasury (3 baris)',
      'Hanya Whalen-Administration dan Hunold-IT (2 baris)',
      'Whalen, Hunold, Grant-NULL, dan NULL-Treasury (4 baris)',
    ],
    correctIndex: 1,
    explanation:
      '`RIGHT JOIN` mempertahankan SEMUA baris dari tabel kanan (`departments`). Treasury tidak punya pegawai cocok sehingga tetap tampil dengan `last_name = NULL`, sedangkan Grant (tabel kiri tak berpasangan) tidak ikut.',
  },
  {
    id: 'ex-pred-4',
    topic: 'sql_predict',
    difficulty: 'Sulit',
    sql: `SELECT department_id, COUNT(last_name)
FROM employees;`,
    question: 'Apa yang terjadi jika query di atas dijalankan di MySQL 8 (default `ONLY_FULL_GROUP_BY`)?',
    options: [
      'Menampilkan 12 baris jumlah pegawai per departemen',
      'Error: nonaggregated column `department_id` tidak boleh ada di SELECT bersama agregat tanpa GROUP BY',
      'Menampilkan 107 baris dengan angka 107 berulang',
      'Menghasilkan 0 baris',
    ],
    correctIndex: 1,
    explanation:
      'Slide P21 hal. 33: `COUNT(last_name)` menghasilkan 1 angka (107), tetapi ada banyak nilai `department_id`. MySQL 8 menolak query yang mencampur kolom biasa dengan fungsi agregat tanpa menuliskan kolom tersebut di `GROUP BY`.',
  },
  {
    id: 'ex-pred-5',
    topic: 'sql_predict',
    difficulty: 'Menengah',
    sql: `SELECT last_name, 12 * salary + 100 AS a, 12 * (salary + 100) AS b
FROM employees
WHERE last_name = 'King'; -- salary King = 24000`,
    question: 'Berapakah nilai kolom `a` dan `b` untuk King?',
    options: [
      'a = 288100, b = 289200',
      'a = 289200, b = 288100',
      'a = 288100, b = 288100',
      'a = 289200, b = 289200',
    ],
    correctIndex: 0,
    explanation:
      'Perkalian dikerjakan sebelum penjumlahan: `a = (12 × 24000) + 100 = 288100`. Kurung dikerjakan terlebih dahulu: `b = 12 × (24000 + 100) = 12 × 24100 = 289200`.',
  },

  // ===================== KASUS / OUTPUT -> SQL QUERY (4 soal) =====================
  {
    id: 'ex-write-1',
    topic: 'sql_write',
    difficulty: 'Menengah',
    question:
      'Anda ingin menampilkan nama pelanggan (`nama_lengkap`) pada AutoRent yang BELUM PERNAH menyewa mobil satu kali pun. Query manakah yang BENAR?',
    options: [
      'SELECT p.nama_lengkap FROM pelanggan p INNER JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id WHERE t.transaksi_id IS NULL;',
      'SELECT p.nama_lengkap FROM pelanggan p LEFT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id WHERE t.transaksi_id IS NULL;',
      'SELECT p.nama_lengkap FROM pelanggan p LEFT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id WHERE t.transaksi_id = NULL;',
      'SELECT p.nama_lengkap FROM pelanggan p RIGHT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id WHERE p.pelanggan_id IS NULL;',
    ],
    correctIndex: 1,
    explanation:
      'INNER JOIN langsung membuang pelanggan tanpa transaksi, dan `= NULL` selalu kosong. Pola yang tepat adalah `LEFT JOIN` dari `pelanggan` ke `transaksi_sewa` lalu filter `WHERE t.transaksi_id IS NULL`.',
  },
  {
    id: 'ex-write-2',
    topic: 'sql_write',
    difficulty: 'Sulit',
    question:
      'Manakah query yang BENAR untuk menampilkan `last_name`, `salary`, dan `department_name` pegawai dengan gaji TERENDAH di masing-masing departemennya?',
    options: [
      'SELECT e.last_name, e.salary, d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id WHERE e.salary = (SELECT MIN(salary) FROM employees GROUP BY department_id);',
      'SELECT e.last_name, e.salary, d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id WHERE e.salary IN (SELECT MIN(salary) FROM employees GROUP BY department_id);',
      'SELECT e.last_name, e.salary, d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id WHERE (e.department_id, e.salary) IN (SELECT department_id, MIN(salary) FROM employees GROUP BY department_id);',
      'SELECT e.last_name, MIN(e.salary), d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id GROUP BY d.department_name;',
    ],
    correctIndex: 2,
    explanation:
      'Opsi A error (>1 baris pada `=`). Opsi B kena jebakan Ernst (gaji 6000 di dept 60 lolos karena cocok dengan MIN dept 20). Opsi D error di MySQL 8 (`e.last_name` tidak ada di GROUP BY). Hanya Opsi C yang mencocokkan pasangan `(department_id, salary)` dengan tepat!',
  },
  {
    id: 'ex-write-3',
    topic: 'sql_write',
    difficulty: 'Mudah',
    question:
      'Kita ingin mencari karyawan yang memiliki jabatan `SA_REP` ATAU `AD_PRES`, DAN syarat WAJIB untuk keduanya gajinya harus lebih dari 15000. Klausa `WHERE` manakah yang tepat?',
    options: [
      "WHERE job_id = 'SA_REP' OR job_id = 'AD_PRES' AND salary > 15000",
      "WHERE (job_id = 'SA_REP' OR job_id = 'AD_PRES') AND salary > 15000",
      "WHERE job_id = 'SA_REP' AND job_id = 'AD_PRES' AND salary > 15000",
      "WHERE job_id BETWEEN 'SA_REP' AND 'AD_PRES' AND salary > 15000",
    ],
    correctIndex: 1,
    explanation:
      'Karena AND punya prioritas lebih tinggi dari OR, kita WAJIB membungkus kondisi OR dengan tanda kurung `(job_id = \'SA_REP\' OR job_id = \'AD_PRES\')` (atau pakai `job_id IN (\'SA_REP\', \'AD_PRES\')`) lalu `AND salary > 15000`.',
  },
  {
    id: 'ex-write-4',
    topic: 'sql_write',
    difficulty: 'Menengah',
    question:
      'Sebuah query perlu menampilkan `department_id` dan rata-rata gaji hanya untuk departemen yang memiliki LEBIH DARI 3 pegawai (dihitung dari pegawai bergaji >= 3000 saja). Susunan klausa yang benar adalah...',
    options: [
      'FROM employees HAVING salary >= 3000 GROUP BY department_id WHERE COUNT(*) > 3',
      'FROM employees WHERE salary >= 3000 AND COUNT(*) > 3 GROUP BY department_id',
      'FROM employees WHERE salary >= 3000 GROUP BY department_id HAVING COUNT(*) > 3',
      'FROM employees GROUP BY department_id WHERE salary >= 3000 HAVING COUNT(*) > 3',
    ],
    correctIndex: 2,
    explanation:
      'Syarat per baris (`salary >= 3000`) ditulis di `WHERE` sebelum `GROUP BY`. Syarat agregat per kelompok (`COUNT(*) > 3`) ditulis di `HAVING` setelah `GROUP BY`.',
  },
];
