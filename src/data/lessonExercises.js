export const LESSON_EXERCISES = {
  // =========================================================================
  // MODUL P19 — FONDASI DATABASE & ERD CROW'S FOOT
  // =========================================================================
  'p19-1': {
    topicKey: 'sql_write',
    practice: {
      type: 'sql_query',
      title: 'Praktek Terbimbing: Membuktikan Perilaku NULL di Tabel `employees`',
      dataset: 'hr',
      prompt:
        'Tampilkan `last_name` dan `commission_pct` dari tabel `employees` khusus untuk pegawai di departemen `90` yang komisinya kosong (`NULL`). Urutkan berdasarkan `last_name` A–Z.',
      ordered: true,
      starterSql: `SELECT last_name, commission_pct\nFROM employees\nWHERE department_id = 90\n  AND ... \nORDER BY last_name ASC;`,
      solutionSql: `SELECT last_name, commission_pct
FROM employees
WHERE department_id = 90
  AND commission_pct IS NULL
ORDER BY last_name ASC;`,
      hints: [
        'Jangan menulis `commission_pct = NULL` karena hasilnya selalu 0 baris! Gunakan operator khusus pengecek nilai kosong.',
        'Tambahkan `AND commission_pct IS NULL` sebelum klausa `ORDER BY last_name ASC;`.',
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p19-1-a',
          question:
            'Kolom `telepon` pada baris Ayu berisi `"0856-222, 0813-333"`. Sifat tabel relasional manakah yang dilanggar?',
          options: [
            'Satu sel, satu nilai (atomik / 1NF)',
            'Urutan baris tidak berarti',
            'Integritas referensial',
            'Tidak ada pelanggaran karena keduanya nomor telepon',
          ],
          correctIndex: 0,
          explanation:
            'Satu sel hanya boleh berisi satu nilai atomik. Menyimpan dua nomor dalam satu sel menyulitkan pencarian dan melanggar 1NF.',
        },
        {
          id: 'me-p19-1-b',
          question: 'Perbedaan paling tepat antara `0`, `""`, dan `NULL` adalah...',
          options: [
            'Ketiganya dianggap sama oleh MySQL saat dibandingkan',
            '`0` adalah angka nol, `""` adalah teks kosong, dan `NULL` berarti tidak diketahui / belum ada nilainya',
            '`NULL` hanya boleh dipakai untuk kolom bertipe teks',
            '`0` dan `NULL` sama-sama diabaikan oleh fungsi `AVG()`',
          ],
          correctIndex: 1,
          explanation:
            '`0` dan `""` adalah nilai nyata yang diketahui; hanya `NULL` yang berarti tidak diketahui sehingga harus dicek dengan `IS NULL`.',
        },
      ],
      codingTask: {
        type: 'sql_query',
        title: 'Ujian Coding P19-1: Temukan Pimpinan Tanpa Atasan',
        dataset: 'hr',
        prompt:
          'Tampilkan `employee_id` dan `last_name` dari tabel `employees` bagi pegawai yang TIDAK memiliki atasan (`manager_id` bernilai NULL).',
        ordered: false,
        starterSql: `SELECT ...\nFROM employees\nWHERE ...;`,
        solutionSql: `SELECT employee_id, last_name
FROM employees
WHERE manager_id IS NULL;`,
      },
    },
  },

  'p19-2': {
    topicKey: 'mapping_ddl',
    practice: {
      type: 'sql_ddl',
      title: 'Praktek Terbimbing: Menerapkan Kunci & 3 Aturan Integritas dengan SQL DDL',
      prompt:
        'Tulis perintah `CREATE TABLE pelanggan` yang memiliki kolom `pelanggan_id` (INT PRIMARY KEY), `nama` (VARCHAR(100) NOT NULL), dan `email` (VARCHAR(150) NOT NULL UNIQUE). Sistem akan menguji apakah DBMS benar-benar menolak PK kembar, nama kosong (NULL), dan email duplikat!',
      starterSql: `CREATE TABLE pelanggan (
  pelanggan_id INT PRIMARY KEY,
  nama VARCHAR(100) ...,
  email VARCHAR(150) ...
);`,
      solutionSql: `CREATE TABLE pelanggan (
  pelanggan_id INT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
);`,
      hints: [
        'Pastikan kolom `nama` diberi batasan `NOT NULL` agar integritas domain/wajib isi terjaga.',
        'Kolom `email` adalah Alternate Key — tambahkan `NOT NULL UNIQUE` agar tidak boleh kosong dan tidak boleh kembar.',
      ],
      testSuite: {
        requiredTables: ['pelanggan'],
        tests: [
          {
            label: 'Memasukkan baris pelanggan valid (ID 1, Budi)',
            sql: "INSERT INTO pelanggan (pelanggan_id, nama, email) VALUES (1, 'Budi', 'budi@uii.ac.id');",
            expect: 'pass',
          },
          {
            label: 'Integritas Entitas: PK duplikat (ID 1 lagi) HARUS ditolak',
            sql: "INSERT INTO pelanggan (pelanggan_id, nama, email) VALUES (1, 'Ayu', 'ayu@uii.ac.id');",
            expect: 'fail',
          },
          {
            label: 'Batasan NOT NULL: nama bernilai NULL HARUS ditolak',
            sql: "INSERT INTO pelanggan (pelanggan_id, nama, email) VALUES (2, NULL, 'citra@uii.ac.id');",
            expect: 'fail',
          },
          {
            label: 'Alternate Key (UNIQUE): email kembar HARUS ditolak',
            sql: "INSERT INTO pelanggan (pelanggan_id, nama, email) VALUES (3, 'Dimas', 'budi@uii.ac.id');",
            expect: 'fail',
          },
        ],
      },
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p19-2-a',
          question:
            'Jika tabel `employees` memiliki dua candidate key yaitu `{employee_id}` dan `{email}`, lalu `{employee_id}` dipilih sebagai Primary Key, maka `{email}` disebut...',
          options: ['Foreign Key', 'Alternate Key', 'Composite Key', 'Partial Key'],
          correctIndex: 1,
          explanation:
            'Candidate key yang tidak terpilih menjadi Primary Key disebut Alternate Key (diimplementasikan dengan constraint UNIQUE).',
        },
        {
          id: 'me-p19-2-b',
          question:
            'Mencoba memasukkan baris `employees` dengan `department_id = 999` padahal departemen 999 tidak ada di tabel `departments` melanggar...',
          options: [
            'Integritas Entitas',
            'Integritas Referensial',
            'Integritas Domain',
            'Anomali Pembaruan',
          ],
          correctIndex: 1,
          explanation:
            'Nilai Foreign Key harus selalu menunjuk Primary Key yang benar-benar ada di tabel induk (Integritas Referensial).',
        },
      ],
      codingTask: {
        type: 'sql_ddl',
        title: 'Ujian Coding P19-2: Buat Tabel `mobil` dengan Integritas Domain & Alternate Key',
        prompt:
          'Buat tabel `mobil` dengan kolom: `mobil_id` (INT PRIMARY KEY), `nomor_polisi` (VARCHAR(12) NOT NULL UNIQUE), dan `tarif_harian` (INT NOT NULL) disertai batasan `CHECK (tarif_harian > 0)` agar tarif negatif/nol ditolak DBMS!',
        starterSql: `CREATE TABLE mobil (\n  ...\n);`,
        solutionSql: `CREATE TABLE mobil (
  mobil_id INT PRIMARY KEY,
  nomor_polisi VARCHAR(12) NOT NULL UNIQUE,
  tarif_harian INT NOT NULL CHECK (tarif_harian > 0)
);`,
        testSuite: {
          requiredTables: ['mobil'],
          tests: [
            {
              label: 'Data mobil valid diterima',
              sql: "INSERT INTO mobil (mobil_id, nomor_polisi, tarif_harian) VALUES (1, 'AB 1234 CD', 350000);",
              expect: 'pass',
            },
            {
              label: 'Nomor polisi duplikat (Alternate Key) HARUS ditolak',
              sql: "INSERT INTO mobil (mobil_id, nomor_polisi, tarif_harian) VALUES (2, 'AB 1234 CD', 400000);",
              expect: 'fail',
            },
            {
              label: 'Integritas Domain: tarif_harian = -50000 HARUS ditolak oleh CHECK',
              sql: "INSERT INTO mobil (mobil_id, nomor_polisi, tarif_harian) VALUES (3, 'AB 9999 ZZ', -50000);",
              expect: 'fail',
            },
          ],
        },
      },
    },
  },

  'p19-3': {
    topicKey: 'erd',
    practice: {
      type: 'erd_builder',
      title: 'Praktek Terbimbing: Merakit Relasi M:N & Tabel Jembatan',
      entityA: 'MAHASISWA',
      entityB: 'MATA_KULIAH',
      verb: 'mengambil',
      narrative:
        'Satu MAHASISWA boleh belum mengambil atau mengambil banyak MATA_KULIAH (0..N). Satu MATA_KULIAH boleh belum diambil atau diambil oleh banyak MAHASISWA (0..N), dan setiap pasangan mencatat nilai.',
      expected: {
        endA: 'zero_or_many',
        endB: 'zero_or_many',
        fkLocation: 'bridge',
        fkConstraint: 'composite_pk',
      },
      hints: [
        'Kedua sisi bersifat "boleh nol atau banyak", jadi pilih simbol `o<` (0..N) untuk sisi kiri MAHASISWA dan sisi kanan MATA_KULIAH.',
        'Relasi M:N tidak boleh meletakkan FK di tabel asal! Pilih "Buat Tabel Jembatan Baru" dengan constraint "PK Gabungan dari 2 FK (NOT NULL)".',
      ],
      explanation:
        'Pada relasi M:N (`o< ─── o<`), kedua tabel asal tidak diberi FK. Buat tabel jembatan `pengambilan(nim PK/FK, kode_mk PK/FK, nilai)`!',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p19-3-a',
          question:
            'Atribut `umur` yang dapat dihitung dari `tgl_lahir` pada diagram ERD termasuk jenis atribut...',
          options: ['Komposit', 'Bernilai banyak (multivalued)', 'Turunan (derived)', 'Kunci alternatif'],
          correctIndex: 2,
          explanation:
            'Atribut turunan (elips garis putus-putus) dihitung dari atribut lain dan umumnya tidak disimpan agar tidak cepat usang.',
        },
        {
          id: 'me-p19-3-b',
          question:
            'Dalam sistem AutoRent, "SUV", "Sedan", dan "MPV" bukanlah entitas, melainkan...',
          options: [
            'Atribut komposit',
            'Instance (baris data) dari entitas `JENIS_MOBIL`',
            'Foreign Key',
            'Relasi rekursif',
          ],
          correctIndex: 1,
          explanation:
            'Entitas adalah jenis/wadahnya (`JENIS_MOBIL`), sedangkan SUV, Sedan, dan MPV adalah contoh nyata (instance/baris).',
        },
      ],
      codingTask: {
        type: 'erd_builder',
        title: 'Ujian Desain P19-3: Rakit Relasi AutoRent (PELANGGAN — SEWA)',
        entityA: 'PELANGGAN',
        entityB: 'SEWA',
        verb: 'melakukan',
        narrative:
          'Satu PELANGGAN boleh belum pernah menyewa atau menyewa berkali-kali (0..N). Sebaliknya, setiap transaksi SEWA WAJIB dilakukan oleh tepat satu PELANGGAN (1..1).',
        expected: {
          endA: 'one_only',
          endB: 'zero_or_many',
          fkLocation: 'entityB',
          fkConstraint: 'not_null',
        },
        explanation:
          'Ujung PELANGGAN bertanda `||` (wajib 1) dan ujung SEWA bertanda `o<` (0..N). Maka FK `pelanggan_id` ditaruh di sisi banyak (`SEWA`) dengan constraint `NOT NULL`!',
      },
    },
  },

  'p19-4': {
    topicKey: 'erd',
    practice: {
      type: 'erd_builder',
      title: 'Praktek Terbimbing: Crow’s Foot Partisipasi Parsial (Kasus HR: Grant & Treasury)',
      entityA: 'DEPARTEMEN',
      entityB: 'KARYAWAN',
      verb: 'mempekerjakan',
      narrative:
        'Di database HR: satu DEPARTEMEN boleh belum punya karyawan sama sekali (seperti Treasury) atau punya banyak karyawan (0..N). Di sisi lain, seorang KARYAWAN boleh belum ditempatkan di departemen mana pun (seperti Grant) atau bekerja di maksimal satu departemen (0..1).',
      expected: {
        endA: 'zero_or_one',
        endB: 'zero_or_many',
        fkLocation: 'entityB',
        fkConstraint: 'nullable',
      },
      hints: [
        'Karena karyawan boleh belum punya departemen (0..1), ujung di sisi DEPARTEMEN adalah `|o`. Karena departemen boleh kosong atau banyak karyawan (0..N), ujung di sisi KARYAWAN adalah `o<`.',
        'FK `department_id` tetap di sisi banyak (`KARYAWAN`), dan karena ujung sisi induknya `|o` (lingkaran = opsional), maka FK-nya BOLEH NULL!',
      ],
      explanation:
        'Simbol `|o` pada DEPARTEMEN langsung diterjemahkan menjadi `employees.department_id NULL` (diizinkan NULL). Itulah sebabnya Grant valid berada di tabel `employees` tanpa departemen!',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p19-4-a',
          question:
            'Pada diagram `FAKULTAS ||──────|< JURUSAN`, simbol `|<` di sisi JURUSAN berarti...',
          options: [
            'Satu fakultas boleh memiliki 0 jurusan',
            'Satu fakultas wajib memiliki minimal 1 jurusan atau banyak',
            'Satu jurusan boleh memiliki banyak fakultas',
            'FK `fakultas_id` boleh NULL di tabel JURUSAN',
          ],
          correctIndex: 1,
          explanation:
            'Garis vertikal dalam (`|`) berarti minimal 1 (wajib), dan kaki gagak (`<`) berarti banyak. Jadi `|<` = satu atau banyak (1..N).',
        },
        {
          id: 'me-p19-4-b',
          question:
            'Untuk menentukan apakah kolom Foreign Key pada tabel anak (sisi banyak) harus `NOT NULL` atau boleh `NULL`, ujung garis manakah yang Anda periksa?',
          options: [
            'Ujung di sisi anak (tempat kaki gagaknya)',
            'Ujung di sisi induk / seberangnya (`||` berarti NOT NULL, `|o` berarti boleh NULL)',
            'Nama kata kerja relasinya',
            'Jumlah atribut pada tabel anak',
          ],
          correctIndex: 1,
          explanation:
            'Aturan emas Crow’s Foot: lihat ujung di sisi SATU (induk)! Garis ganda `||` = setiap anak wajib punya induk (`NOT NULL`). Lingkaran `|o` = anak boleh tanpa induk (`NULL`).',
        },
      ],
      codingTask: {
        type: 'erd_builder',
        title: 'Ujian Desain P19-4: Rakit Relasi Klinik (POLI — DOKTER)',
        entityA: 'POLI',
        entityB: 'DOKTER',
        verb: 'memiliki',
        narrative:
          'Di Klinik Sehat, sebuah POLI baru (seperti Poli Mata) boleh belum memiliki dokter atau memiliki banyak dokter (0..N). Namun setiap DOKTER wajib bertugas di tepat satu POLI (1..1).',
        expected: {
          endA: 'one_only',
          endB: 'zero_or_many',
          fkLocation: 'entityB',
          fkConstraint: 'not_null',
        },
        explanation:
          'Setiap dokter wajib di tepat 1 poli (`||` di POLI → `dokter.poli_id NOT NULL`). Satu poli boleh 0 atau banyak dokter (`o<` di DOKTER).',
      },
    },
  },

  // =========================================================================
  // MODUL P20 — DEPENDENSI, NORMALISASI 1NF-3NF & SQL DDL
  // =========================================================================
  'p20-1': {
    topicKey: 'normalization',
    practice: {
      type: 'norm_decompose',
      title: 'Praktek Terbimbing: Menghilangkan Dependensi Sebagian (1NF → 2NF)',
      sourceTable: 'pengambilan_1nf(nim PK, kode_mk PK, nama_mhs, nama_mk, sks, nilai)',
      prompt:
        'Tabel di atas sudah 1NF dengan PK gabungan `(nim, kode_mk)`, tetapi memiliki dependensi sebagian `nim → nama_mhs` dan `kode_mk → nama_mk, sks`. Kelompokkan setiap atribut non-kunci ke tabel 2NF yang tepat dan pilih jenis pelanggarannya!',
      targetTables: [
        { id: 'mahasiswa', label: 'mahasiswa (PK: nim)' },
        { id: 'mata_kuliah', label: 'mata_kuliah (PK: kode_mk)' },
        { id: 'pengambilan', label: 'pengambilan (PK: nim, kode_mk)' },
      ],
      attributes: [
        { name: 'nama_mhs', correctTable: 'mahasiswa', reason: 'Hanya bergantung pada `nim` (sebagian PK).' },
        { name: 'nama_mk', correctTable: 'mata_kuliah', reason: 'Hanya bergantung pada `kode_mk` (sebagian PK).' },
        { name: 'sks', correctTable: 'mata_kuliah', reason: 'SKS ditentukan langsung oleh `kode_mk`.' },
        { name: 'nilai', correctTable: 'pengambilan', reason: 'Bergantung PENUH pada pasangan `(nim, kode_mk)`.' },
      ],
      violationOptions: ['1NF (Kelompok Berulang)', '2NF (Dependensi Sebagian)', '3NF (Dependensi Transitif)'],
      correctViolation: '2NF (Dependensi Sebagian)',
      hints: [
        'Tanyakan untuk setiap kolom: apakah butuh NIM + KODE_MK sekaligus, atau cukup salah satunya saja?',
        '`nama_mhs` masuk `mahasiswa`; `nama_mk` & `sks` masuk `mata_kuliah`; hanya `nilai` yang tetap di `pengambilan`. Pelanggarannya adalah 2NF!',
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p20-1-a',
          question:
            'Pada tabel data nyata, ditemukan dua baris: `(kode_mk=A101, dosen=Dr. Hendrik)` dan `(kode_mk=A101, dosen=Dr. Feri)`. Apa kesimpulan formalnya?',
          options: [
            'Dependensi `kode_mk → dosen` BENAR',
            'Dependensi `kode_mk → dosen` PALSU karena ada counter-example dengan `kode_mk` sama tapi `dosen` berbeda',
            'Dependensi `dosen → kode_mk` pasti benar',
            'Tabel otomatis sudah 3NF',
          ],
          correctIndex: 1,
          explanation:
            'Satu pasangan baris saja dengan nilai A sama tetapi nilai B berbeda sudah cukup membuktikan bahwa `A → B` palsu.',
        },
        {
          id: 'me-p20-1-b',
          question: 'Dependensi manakah yang termasuk Dependensi Trivial dan diabaikan saat normalisasi?',
          options: ['nim → nama', '(nim, kode_mk) → nim', 'jurusan_id → nama_jurusan', '(nim, kode_mk) → nilai'],
          correctIndex: 1,
          explanation:
            'Sisi kanan (`nim`) adalah himpunan bagian dari sisi kiri (`nim, kode_mk`), sehingga selalu benar secara trivial.',
        },
      ],
      codingTask: {
        type: 'norm_decompose',
        title: 'Ujian Normalisasi P20-1: Dekomposisi 2NF Toko Online',
        sourceTable: 'detail_pesanan_1nf(no_pesanan PK, produk_id PK, tgl_pesan, nama_produk, harga_katalog, qty)',
        prompt:
          'Pecah atribut non-kunci dari tabel `detail_pesanan_1nf` dengan PK gabungan `(no_pesanan, produk_id)` agar memenuhi 2NF, lalu identifikasi pelanggarannya!',
        targetTables: [
          { id: 'pesanan', label: 'pesanan (PK: no_pesanan)' },
          { id: 'produk', label: 'produk (PK: produk_id)' },
          { id: 'detail_pesanan', label: 'detail_pesanan (PK: no_pesanan, produk_id)' },
        ],
        attributes: [
          { name: 'tgl_pesan', correctTable: 'pesanan', reason: 'Tanggal pesan ditentukan oleh `no_pesanan` saja.' },
          { name: 'nama_produk', correctTable: 'produk', reason: 'Nama produk hanya bergantung pada `produk_id`.' },
          { name: 'harga_katalog', correctTable: 'produk', reason: 'Harga katalog milik entitas `produk`.' },
          { name: 'qty', correctTable: 'detail_pesanan', reason: 'Jumlah beli bergantung penuh pada pasangan `(no_pesanan, produk_id)`.' },
        ],
        violationOptions: ['1NF (Kelompok Berulang)', '2NF (Dependensi Sebagian)', '3NF (Dependensi Transitif)'],
        correctViolation: '2NF (Dependensi Sebagian)',
      },
    },
  },

  'p20-2': {
    topicKey: 'normalization',
    practice: {
      type: 'norm_decompose',
      title: 'Praktek Terbimbing: Menghilangkan Dependensi Transitif (2NF → 3NF)',
      sourceTable: 'mahasiswa_2nf(nim PK, nama, jurusan_id, nama_jurusan, fakultas_id, nama_fakultas)',
      prompt:
        'Tabel ini ber-PK tunggal (`nim`), jadi sudah otomatis 2NF! Namun terdapat rantai transitif `nim → jurusan_id → nama_jurusan, fakultas_id → nama_fakultas`. Pindahkan setiap atribut ke tabel 3NF yang benar!',
      targetTables: [
        { id: 'mahasiswa', label: 'mahasiswa (PK: nim)' },
        { id: 'jurusan', label: 'jurusan (PK: jurusan_id)' },
        { id: 'fakultas', label: 'fakultas (PK: fakultas_id)' },
      ],
      attributes: [
        { name: 'nama', correctTable: 'mahasiswa', reason: 'Bergantung langsung pada `nim`.' },
        { name: 'jurusan_id (FK)', correctTable: 'mahasiswa', reason: 'Tetap di `mahasiswa` sebagai Foreign Key ke `jurusan`.' },
        { name: 'nama_jurusan', correctTable: 'jurusan', reason: 'Ditentukan langsung oleh `jurusan_id`.' },
        { name: 'fakultas_id (FK)', correctTable: 'jurusan', reason: 'Jurusan berada di bawah satu fakultas → FK di `jurusan`.' },
        { name: 'nama_fakultas', correctTable: 'fakultas', reason: 'Ditentukan langsung oleh `fakultas_id`.' },
      ],
      violationOptions: ['1NF (Kelompok Berulang)', '2NF (Dependensi Sebagian)', '3NF (Dependensi Transitif)'],
      correctViolation: '3NF (Dependensi Transitif)',
      hints: [
        'Di `mahasiswa`, hanya sisakan data milik mahasiswa langsung + FK `jurusan_id`.',
        'Pindahkan `nama_jurusan` dan FK `fakultas_id` ke `jurusan`, serta `nama_fakultas` ke `fakultas`. Ini pelanggaran 3NF (transitif)!',
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p20-2-a',
          question:
            'Manakah contoh denormalisasi yang DIBENARKAN dalam proyek aplikasi web (Slide P20)?',
          options: [
            'Menyalin `nama_jurusan` ke tabel `mahasiswa` karena malas menulis JOIN',
            'Menyimpan `total_biaya` pada `transaksi_sewa` karena `tarif_harian` mobil bisa naik di masa depan',
            'Menyimpan daftar nomor telepon dipisah koma dalam satu kolom',
            'Menghapus semua Foreign Key agar insert lebih cepat',
          ],
          correctIndex: 1,
          explanation:
            'Menyimpan snapshot biaya transaksi historis adalah denormalisasi yang disadari dan terdokumentasi agar laporan keuangan masa lalu tidak berubah saat tarif master naik.',
        },
        {
          id: 'me-p20-2-b',
          question: 'Syarat tambahan agar tabel 3NF juga memenuhi BCNF adalah...',
          options: [
            'Tidak boleh memiliki kolom NULL',
            'Setiap determinant (sisi kiri dependensi non-trivial) wajib berupa candidate key',
            'Primary Key harus bertipe AUTO_INCREMENT',
            'Maksimal hanya boleh ada 3 tabel di database',
          ],
          correctIndex: 1,
          explanation:
            'BCNF mensyaratkan setiap determinant adalah candidate key — biasanya diuji pada kasus PK gabungan dengan candidate key saling tumpang tindih.',
        },
      ],
      codingTask: {
        type: 'norm_decompose',
        title: 'Ujian Normalisasi P20-2: Dekomposisi 3NF Klinik Sehat',
        sourceTable: 'kunjungan_2nf(kunjungan_id PK, tanggal, dokter_id, nama_dokter, poli_id, nama_poli)',
        prompt:
          'Urai tabel `kunjungan_2nf` (PK tunggal `kunjungan_id`) menjadi 3 tabel 3NF yang bebas dependensi transitif!',
        targetTables: [
          { id: 'kunjungan', label: 'kunjungan (PK: kunjungan_id)' },
          { id: 'dokter', label: 'dokter (PK: dokter_id)' },
          { id: 'poli', label: 'poli (PK: poli_id)' },
        ],
        attributes: [
          { name: 'tanggal', correctTable: 'kunjungan', reason: 'Tanggal kunjungan bergantung langsung pada `kunjungan_id`.' },
          { name: 'dokter_id (FK)', correctTable: 'kunjungan', reason: 'FK penghubung kunjungan ke dokter yang memeriksa.' },
          { name: 'nama_dokter', correctTable: 'dokter', reason: 'Ditentukan langsung oleh `dokter_id`.' },
          { name: 'poli_id (FK)', correctTable: 'dokter', reason: 'Setiap dokter bertugas di satu poli → FK di `dokter`.' },
          { name: 'nama_poli', correctTable: 'poli', reason: 'Ditentukan langsung oleh `poli_id`.' },
        ],
        violationOptions: ['1NF (Kelompok Berulang)', '2NF (Dependensi Sebagian)', '3NF (Dependensi Transitif)'],
        correctViolation: '3NF (Dependensi Transitif)',
      },
    },
  },

  'p20-3': {
    topicKey: 'mapping_ddl',
    practice: {
      type: 'erd_builder',
      title: 'Praktek Terbimbing: Aturan 3 Pemetaan Relasi 1:1 (DOSEN — AKUN_PORTAL)',
      entityA: 'DOSEN',
      entityB: 'AKUN_PORTAL',
      verb: 'memiliki',
      narrative:
        'Satu DOSEN boleh belum mengaktifkan akun atau memiliki maksimal satu AKUN_PORTAL (0..1). Namun setiap AKUN_PORTAL wajib dimiliki oleh tepat satu DOSEN (1..1). Terapkan Aturan 3 Pemetaan!',
      expected: {
        endA: 'one_only',
        endB: 'zero_or_one',
        fkLocation: 'entityB',
        fkConstraint: 'not_null_unique',
      },
      hints: [
        'Sisi DOSEN bertanda `||` (wajib 1) dan sisi AKUN_PORTAL bertanda `|o` (nol atau satu).',
        'Letakkan FK `dosen_id` di sisi yang partisipasinya total (`AKUN_PORTAL`) dan WAJIB beri `NOT NULL + UNIQUE` agar tidak diam-diam berubah menjadi 1:N!',
      ],
      explanation:
        'Sesuai Aturan 3 Slide P20: relasi 1:1 meletakkan FK di sisi partisipasi total (`AKUN_PORTAL`) dengan batasan `NOT NULL UNIQUE`.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p20-3-a',
          question:
            'Pada Aturan 2 Pemetaan, Entitas Lemah `ANGSURAN` (yang bergantung pada induk `KREDIT`) dipetakan memiliki Primary Key berupa...',
          options: [
            '`nomor_angsuran` saja',
            'PK gabungan: `kredit_id` (PK induk sekaligus FK) + `nomor_angsuran` (partial key)',
            'Kolom `angsuran_1, angsuran_2` di tabel `KREDIT`',
            'Tidak butuh Primary Key',
          ],
          correctIndex: 1,
          explanation:
            'Entitas lemah tidak punya identitas mandiri, sehingga PK-nya adalah gabungan PK induk (sekaligus FK) + atribut pembeda.',
        },
        {
          id: 'me-p20-3-b',
          question:
            'Kapan relasi M:N sebaiknya dinaikkan menjadi entitas penuh ber-PK buatan (mis. `transaksi_id AUTO_INCREMENT`) daripada PK gabungan kedua FK?',
          options: [
            'Selalu, karena PK gabungan tidak boleh dipakai di MySQL',
            'Ketika relasi tersebut berupa peristiwa berulang dengan riwayat/tanggal (mis. pelanggan yang sama menyewa mobil yang sama di tanggal berbeda)',
            'Ketika kedua entitas tidak memiliki Primary Key',
            'Ketika tidak ada atribut relasi sama sekali',
          ],
          correctIndex: 1,
          explanation:
            'PK gabungan mencegah pasangan kembar. Jika pasangan yang sama boleh bertransaksi berkali-kali di waktu berbeda, gunakan PK sendiri seperti `transaksi_sewa.transaksi_id`.',
        },
      ],
      codingTask: {
        type: 'erd_builder',
        title: 'Ujian Pemetaan P20-3: Relasi M:N PustakaUII (PEMINJAMAN — BUKU)',
        entityA: 'PEMINJAMAN',
        entityB: 'BUKU',
        verb: 'memuat',
        narrative:
          'Satu transaksi PEMINJAMAN wajib memuat minimal satu atau banyak BUKU (1..N). Sebaliknya, satu BUKU boleh belum pernah dipinjam atau dipinjam dalam banyak transaksi PEMINJAMAN (0..N).',
        expected: {
          endA: 'zero_or_many',
          endB: 'one_or_many',
          fkLocation: 'bridge',
          fkConstraint: 'composite_pk',
        },
        explanation:
          'Kaki gagak muncul di kedua sisi (`o<` di PEMINJAMAN, `|<` di BUKU) → relasi M:N, wajib dipecah ke tabel jembatan `detail_peminjaman(pinjam_id PK/FK, buku_id PK/FK, denda)`.',
      },
    },
  },

  'p20-4': {
    topicKey: 'mapping_ddl',
    practice: {
      type: 'sql_ddl',
      title: 'Praktek Terbimbing: Menulis SQL DDL Dua Tabel Berelasi Induk → Anak',
      prompt:
        'Tulis perintah `CREATE TABLE jurusan` (induk) terlebih dahulu, lalu `CREATE TABLE mahasiswa` (anak) yang menunjuk `jurusan(jurusan_id)` sebagai FOREIGN KEY (`NOT NULL`) dan memiliki `ipk DECIMAL(3,2) CHECK (ipk BETWEEN 0.00 AND 4.00)`. Sistem akan menguji urutan, PK, FK, dan CHECK!',
      starterSql: `-- 1. Buat tabel induk jurusan dulu
CREATE TABLE jurusan (
  jurusan_id INT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 2. Buat tabel anak mahasiswa dengan FK & CHECK ipk (0.00 s.d. 4.00)
CREATE TABLE mahasiswa (
  nim VARCHAR(10) PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  ipk DECIMAL(3,2) NULL ...,
  jurusan_id INT NOT NULL,
  FOREIGN KEY (...) REFERENCES ...
) ENGINE=InnoDB;`,
      solutionSql: `CREATE TABLE jurusan (
  jurusan_id INT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE mahasiswa (
  nim VARCHAR(10) PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  ipk DECIMAL(3,2) NULL CHECK (ipk BETWEEN 0.00 AND 4.00),
  jurusan_id INT NOT NULL,
  FOREIGN KEY (jurusan_id) REFERENCES jurusan(jurusan_id) ON DELETE RESTRICT
) ENGINE=InnoDB;`,
      hints: [
        'Tambahkan `CHECK (ipk BETWEEN 0.00 AND 4.00)` pada definisi kolom `ipk`.',
        'Lengkapi `FOREIGN KEY (jurusan_id) REFERENCES jurusan(jurusan_id)` di tabel `mahasiswa`.',
      ],
      testSuite: {
        requiredTables: ['jurusan', 'mahasiswa'],
        tests: [
          {
            label: 'Insert induk `jurusan` (10, Informatika) berhasil',
            sql: "INSERT INTO jurusan (jurusan_id, nama) VALUES (10, 'Informatika');",
            expect: 'pass',
          },
          {
            label: 'Insert anak `mahasiswa` valid (IPK 3.75, jurusan 10) berhasil',
            sql: "INSERT INTO mahasiswa (nim, nama, ipk, jurusan_id) VALUES ('10011100', 'Satria', 3.75, 10);",
            expect: 'pass',
          },
          {
            label: 'FK tidak valid (jurusan_id = 999) HARUS ditolak',
            sql: "INSERT INTO mahasiswa (nim, nama, ipk, jurusan_id) VALUES ('10011101', 'Budi', 3.50, 999);",
            expect: 'fail',
          },
          {
            label: 'Batasan CHECK: IPK = 4.50 HARUS ditolak',
            sql: "INSERT INTO mahasiswa (nim, nama, ipk, jurusan_id) VALUES ('10011102', 'Ayu', 4.50, 10);",
            expect: 'fail',
          },
          {
            label: 'ON DELETE RESTRICT: menghapus jurusan 10 yang masih punya mahasiswa HARUS ditolak',
            sql: 'DELETE FROM jurusan WHERE jurusan_id = 10;',
            expect: 'fail',
          },
        ],
      },
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p20-4-a',
          question:
            'Perintah manakah yang mengosongkan seluruh baris tabel, mereset penghitung `AUTO_INCREMENT`, tetapi tetap mempertahankan struktur tabelnya dan TIDAK bisa di-ROLLBACK?',
          options: ['DELETE FROM t;', 'TRUNCATE TABLE t;', 'DROP TABLE t;', 'ALTER TABLE t DROP;'],
          correctIndex: 1,
          explanation:
            '`TRUNCATE TABLE t` mengosongkan semua baris sekaligus + mereset counter `AUTO_INCREMENT`, struktur tabel tetap utuh, dan tidak dapat dibatalkan dengan ROLLBACK.',
        },
        {
          id: 'me-p20-4-b',
          question:
            'Jika Anda ingin menghapus dua tabel berelasi (`jurusan` induk dan `mahasiswa` anak) menggunakan `DROP TABLE`, urutan yang benar adalah...',
          options: [
            'DROP TABLE jurusan dulu, baru mahasiswa',
            'DROP TABLE mahasiswa (anak) dulu, baru jurusan (induk)',
            'Urutan DROP tidak berpengaruh',
            'Gunakan DELETE DATABASE terlebih dahulu',
          ],
          correctIndex: 1,
          explanation:
            'Kebalikan dari CREATE TABLE! Hapus tabel anak dulu agar Foreign Key tidak memblokir penghapusan tabel induk.',
        },
      ],
      codingTask: {
        type: 'sql_ddl',
        title: 'Ujian Coding DDL P20-4: Bangun Skema PustakaUII (`kategori` & `buku`)',
        prompt:
          'Buat dua tabel berurutan induk → anak: `kategori(kategori_id INT PRIMARY KEY, nama_kategori VARCHAR(50) NOT NULL UNIQUE)` dan `buku(buku_id INT PRIMARY KEY, isbn VARCHAR(20) NOT NULL UNIQUE, judul VARCHAR(120) NOT NULL, stok INT NOT NULL CHECK (stok >= 0), kategori_id INT NOT NULL REFERENCES kategori(kategori_id))`.',
        starterSql: `-- Tulis CREATE TABLE kategori dan buku di sini\n`,
        solutionSql: `CREATE TABLE kategori (
  kategori_id INT PRIMARY KEY,
  nama_kategori VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE buku (
  buku_id INT PRIMARY KEY,
  isbn VARCHAR(20) NOT NULL UNIQUE,
  judul VARCHAR(120) NOT NULL,
  stok INT NOT NULL CHECK (stok >= 0),
  kategori_id INT NOT NULL,
  FOREIGN KEY (kategori_id) REFERENCES kategori(kategori_id)
);`,
        testSuite: {
          requiredTables: ['kategori', 'buku'],
          tests: [
            {
              label: 'Insert kategori valid berhasil',
              sql: "INSERT INTO kategori (kategori_id, nama_kategori) VALUES (1, 'Basis Data');",
              expect: 'pass',
            },
            {
              label: 'Insert buku valid berhasil',
              sql: "INSERT INTO buku (buku_id, isbn, judul, stok, kategori_id) VALUES (1, '978-0132943260', 'Database Systems', 4, 1);",
              expect: 'pass',
            },
            {
              label: 'ISBN duplikat HARUS ditolak oleh UNIQUE',
              sql: "INSERT INTO buku (buku_id, isbn, judul, stok, kategori_id) VALUES (2, '978-0132943260', 'Buku Lain', 2, 1);",
              expect: 'fail',
            },
            {
              label: 'Stok negatif (-1) HARUS ditolak oleh CHECK (stok >= 0)',
              sql: "INSERT INTO buku (buku_id, isbn, judul, stok, kategori_id) VALUES (3, '978-1111111111', 'Buku A', -1, 1);",
              expect: 'fail',
            },
            {
              label: 'kategori_id = 99 (tidak ada) HARUS ditolak oleh FOREIGN KEY',
              sql: "INSERT INTO buku (buku_id, isbn, judul, stok, kategori_id) VALUES (4, '978-2222222222', 'Buku B', 2, 99);",
              expect: 'fail',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // MODUL P21 — SQL QUERY DUA ARAH (DATABASE HR)
  // =========================================================================
  'p21-1': {
    topicKey: 'sql_write',
    practice: {
      type: 'sql_query',
      title: 'Praktek Terbimbing: Aritmetika, IFNULL & ORDER BY Multi-Kolom',
      dataset: 'hr',
      prompt:
        'Tampilkan `last_name`, `salary`, dan `12 * salary * IFNULL(commission_pct, 0)` dengan alias `bonus_tahunan` untuk pegawai di departemen `80` dan `90`. Urutkan dari `bonus_tahunan` terbesar ke terkecil, lalu `last_name` A–Z.',
      ordered: true,
      starterSql: `SELECT last_name, salary,\n       12 * salary * ... AS bonus_tahunan\nFROM employees\nWHERE department_id IN (80, 90)\nORDER BY ...;`,
      solutionSql: `SELECT last_name, salary,
       12 * salary * IFNULL(commission_pct, 0) AS bonus_tahunan
FROM employees
WHERE department_id IN (80, 90)
ORDER BY bonus_tahunan DESC, last_name ASC;`,
      hints: [
        'Bungkus `commission_pct` dengan `IFNULL(commission_pct, 0)` agar pegawai departemen 90 (yang komisinya NULL) menghasilkan `0`, bukan `NULL`!',
        'Gunakan `ORDER BY bonus_tahunan DESC, last_name ASC;` untuk pengurutan dua tingkat.',
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p21-1-a',
          question:
            'Pada tabel `employees`, King punya `salary = 24000`. Berapa hasil `12 * (salary + 100)` dibandingkan `12 * salary + 100`?',
          options: [
            'Keduanya sama-sama 288100',
            '289200 vs 288100 (kurung dikerjakan terlebih dahulu)',
            '288100 vs 289200',
            'Error karena tidak boleh mencampur * dan +',
          ],
          correctIndex: 1,
          explanation:
            'Tanda kurung memiliki prioritas tertinggi: `12 * (24000 + 100) = 12 * 24100 = 289200`, sedangkan tanpa kurung `(12 * 24000) + 100 = 288100`.',
        },
        {
          id: 'me-p21-1-b',
          question: 'Pada `ORDER BY department_id DESC, salary DESC`, bagaimana baris diurutkan?',
          options: [
            'Diurutkan berdasarkan `salary` dulu, baru `department_id`',
            'Diurutkan menurut `department_id` terbesar dulu (90 di atas 60), lalu di dalam departemen yang sama diurutkan menurut `salary` terbesar dulu',
            'Hanya menampilkan 1 baris tertinggi per departemen',
            'Error karena tidak boleh mengurutkan dua kolom sekaligus',
          ],
          correctIndex: 1,
          explanation:
            'Kolom pertama menjadi urutan utama, dan kolom kedua memecah seri (tie-breaker) di dalam kelompok nilai kolom pertama yang sama.',
        },
      ],
      codingTask: {
        type: 'sql_query',
        title: 'Ujian Coding P21-1: Daftar Jabatan Unik (DISTINCT)',
        dataset: 'hr',
        prompt:
          'Tampilkan daftar unik `job_id` (tanpa duplikat) dari tabel `employees` untuk pegawai yang bekerja di departemen `60` atau `90`. Urutkan berdasarkan `job_id` A–Z.',
        ordered: true,
        starterSql: `SELECT ...\nFROM employees\nWHERE ...\nORDER BY job_id ASC;`,
        solutionSql: `SELECT DISTINCT job_id
FROM employees
WHERE department_id IN (60, 90)
ORDER BY job_id ASC;`,
      },
    },
  },

  'p21-2': {
    topicKey: 'sql_write',
    practice: {
      type: 'sql_query',
      title: 'Praktek Terbimbing: Menjinakkan Jebakan Presedensi AND vs OR',
      dataset: 'hr',
      prompt:
        'Tampilkan `last_name`, `job_id`, dan `salary` untuk pegawai yang jabatannya `SA_REP` ATAU `AD_PRES`, DAN gajinya HARUS lebih dari `15000`. (Bandingkan hasilnya jika Anda lupa memberi tanda kurung!)',
      ordered: false,
      starterSql: `SELECT last_name, job_id, salary\nFROM employees\nWHERE ...;`,
      solutionSql: `SELECT last_name, job_id, salary
FROM employees
WHERE (job_id = 'SA_REP' OR job_id = 'AD_PRES')
  AND salary > 15000;`,
      hints: [
        'Tanpa tanda kurung, `AND` berjalan lebih dulu sehingga seluruh SA_REP bergaji kecil ikut lolos!',
        "Bungkus syarat OR dengan kurung: `WHERE (job_id = 'SA_REP' OR job_id = 'AD_PRES') AND salary > 15000;` (hanya King yang lolos!).",
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p21-2-a',
          question: 'Format penulisan tanggal yang benar pada klausa `WHERE` di MySQL adalah...',
          options: [
            "WHERE hire_date = '17-09-1987'",
            "WHERE hire_date = '1987-09-17'",
            'WHERE hire_date = 1987-09-17',
            "WHERE hire_date = '09/17/1987'",
          ],
          correctIndex: 1,
          explanation: 'MySQL memakai format ISO `YYYY-MM-DD` dan wajib diapit tanda petik tunggal.',
        },
        {
          id: 'me-p21-2-b',
          question:
            'Pada `WHERE salary BETWEEN 2500 AND 3500`, apakah pegawai dengan gaji TEPAT 2500 dan TEPAT 3500 ikut tampil?',
          options: [
            'Tidak keduanya',
            'Hanya 2500 yang ikut',
            'YA, keduanya ikut (BETWEEN bersifat inklusif: >= 2500 AND <= 3500)',
            'Hanya 3500 yang ikut',
          ],
          correctIndex: 2,
          explanation: 'BETWEEN selalu inklusif pada batas bawah maupun batas atas.',
        },
      ],
      codingTask: {
        type: 'sql_query',
        title: 'Ujian Coding P21-2: Kombinasi LIKE & BETWEEN',
        dataset: 'hr',
        prompt:
          'Tampilkan `first_name`, `last_name`, dan `salary` dari `employees` yang `first_name`-nya berawalan huruf `S` (`LIKE \'S%\'`) dan gajinya antara `6000` sampai `12000` (inklusif). Urutkan dari `salary` terbesar ke terkecil, lalu `last_name` A–Z.',
        ordered: true,
        starterSql: `SELECT first_name, last_name, salary\nFROM employees\nWHERE ...\nORDER BY ...;`,
        solutionSql: `SELECT first_name, last_name, salary
FROM employees
WHERE first_name LIKE 'S%'
  AND salary BETWEEN 6000 AND 12000
ORDER BY salary DESC, last_name ASC;`,
      },
    },
  },

  'p21-3': {
    topicKey: 'sql_write',
    practice: {
      type: 'sql_query',
      title: 'Praktek Terbimbing: Merangkum Data dengan GROUP BY & HAVING',
      dataset: 'hr',
      prompt:
        'Tampilkan `department_id`, jumlah pegawai (`COUNT(*)`), dan rata-rata gaji (`AVG(salary)`) untuk setiap departemen (abaikan `department_id` yang NULL) yang memiliki MINIMAL 4 pegawai. Urutkan berdasarkan `department_id` ASC.',
      ordered: true,
      starterSql: `SELECT department_id, COUNT(*) AS jumlah_pegawai, AVG(salary) AS rata_gaji\nFROM employees\nWHERE ...\nGROUP BY ...\nHAVING ...\nORDER BY department_id ASC;`,
      solutionSql: `SELECT department_id, COUNT(*) AS jumlah_pegawai, AVG(salary) AS rata_gaji
FROM employees
WHERE department_id IS NOT NULL
GROUP BY department_id
HAVING COUNT(*) >= 4
ORDER BY department_id ASC;`,
      hints: [
        'Saring baris NULL di `WHERE department_id IS NOT NULL`, lalu kelompokkan dengan `GROUP BY department_id`.',
        'Syarat jumlah pegawai memakai fungsi agregat `COUNT(*)`, jadi WAJIB ditulis di `HAVING COUNT(*) >= 4` (bukan di WHERE!).',
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p21-3-a',
          question: 'Urutan eksekusi logis klausa SQL yang BENAR oleh DBMS adalah...',
          options: [
            'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
            'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
            'FROM → GROUP BY → WHERE → SELECT → HAVING → ORDER BY',
            'WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY',
          ],
          correctIndex: 1,
          explanation:
            'DBMS selalu mulai dari `FROM`, menyaring baris (`WHERE`), mengelompokkan (`GROUP BY`), menyaring kelompok (`HAVING`), memilih kolom (`SELECT`), dan terakhir mengurutkan (`ORDER BY`).',
        },
        {
          id: 'me-p21-3-b',
          question:
            'Sebuah tabel punya 5 baris dengan kolom `commission_pct` berisi: `NULL, NULL, 0.4, 0.3, NULL`. Nilai `COUNT(*)` vs `COUNT(commission_pct)` adalah...',
          options: ['5 dan 5', '5 dan 2', '2 dan 2', '5 dan 0'],
          correctIndex: 1,
          explanation:
            '`COUNT(*)` menghitung semua baris (5), sedangkan `COUNT(kolom)` hanya menghitung baris yang nilainya bukan NULL (2).',
        },
      ],
      codingTask: {
        type: 'sql_query',
        title: 'Ujian Coding P21-3: Total Gaji per Jabatan (GROUP BY + HAVING)',
        dataset: 'hr',
        prompt:
          'Tampilkan `job_id` dan total gaji (`SUM(salary)`) untuk setiap jabatan yang total gajinya LEBIH DARI `30000`. Urutkan dari total gaji terbesar ke terkecil.',
        ordered: true,
        starterSql: `SELECT job_id, SUM(salary) AS total_gaji\nFROM employees\nGROUP BY ...\nHAVING ...\nORDER BY ...;`,
        solutionSql: `SELECT job_id, SUM(salary) AS total_gaji
FROM employees
GROUP BY job_id
HAVING SUM(salary) > 30000
ORDER BY total_gaji DESC;`,
      },
    },
  },

  'p21-4': {
    topicKey: 'sql_write',
    practice: {
      type: 'sql_query',
      title: 'Praktek Terbimbing: Menggabungkan JOIN + Subquery (Gaji di Atas Abel)',
      dataset: 'hr',
      prompt:
        'Tampilkan `e.last_name`, `e.salary`, dan `d.department_name` untuk semua pegawai yang gajinya LEBIH BESAR daripada gaji pegawai bernama `Abel` (Slide P21 hal. 46). Urutkan dari `e.salary` terbesar ke terkecil, lalu `e.last_name` A–Z.',
      ordered: true,
      starterSql: `SELECT e.last_name, e.salary, d.department_name\nFROM employees e\nJOIN departments d ON ...\nWHERE e.salary > (\n  SELECT ...\n)\nORDER BY e.salary DESC, e.last_name ASC;`,
      solutionSql: `SELECT e.last_name, e.salary, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE e.salary > (
  SELECT salary FROM employees WHERE last_name = 'Abel'
)
ORDER BY e.salary DESC, e.last_name ASC;`,
      hints: [
        'Hubungkan tabel lewat `ON e.department_id = d.department_id`.',
        "Tulis subquery tunggal di dalam kurung: `(SELECT salary FROM employees WHERE last_name = 'Abel')`.",
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p21-4-a',
          question:
            'Mengapa `SELECT e.last_name, d.department_name FROM employees e NATURAL JOIN departments d;` menghasilkan jumlah baris yang keliru di database HR?',
          options: [
            'Karena `NATURAL JOIN` tidak didukung MySQL',
            'Karena `employees` dan `departments` punya DUA kolom bernama sama (`department_id` dan `manager_id`), sehingga `NATURAL JOIN` memaksa keduanya cocok sekaligus',
            'Karena `NATURAL JOIN` selalu menghasilkan perkalian Kartesius',
            'Karena tabel `departments` tidak punya Primary Key',
          ],
          correctIndex: 1,
          explanation:
            'NATURAL JOIN mencocokkan semua kolom bernama sama secara otomatis. Pegawai yang atasannya bukan manajer departemennya akan hilang!',
        },
        {
          id: 'me-p21-4-b',
          question:
            'Jika subquery mengembalikan lebih dari 1 baris, tetapi di query luar Anda memakai operator `WHERE salary = (SELECT ...)`, apa yang terjadi?',
          options: [
            'MySQL mengambil baris pertama saja',
            'MySQL menolak dengan error: Subquery returns more than 1 row (ganti `=` dengan `IN`)',
            'Query mengembalikan 0 baris tanpa error',
            'Otomatis diubah menjadi `ANY`',
          ],
          correctIndex: 1,
          explanation:
            'Operator tunggal (`=`, `>`, `<`) hanya boleh menerima maksimal 1 baris dari subquery. Gunakan `IN`, `ANY`, atau `ALL` untuk subquery banyak baris.',
        },
      ],
      codingTask: {
        type: 'sql_query',
        title: 'Ujian Coding P21-4: Anti-Join pada Studi Kasus Baru (AutoRent)',
        dataset: 'autorent',
        prompt:
          'Pada database `AutoRent`, tampilkan `pelanggan_id` dan `nama_lengkap` dari pelanggan yang BELUM PERNAH melakukan satu pun transaksi di `transaksi_sewa` (gunakan `LEFT JOIN ... IS NULL`). Urutkan berdasarkan `pelanggan_id` ASC.',
        ordered: true,
        starterSql: `SELECT p.pelanggan_id, p.nama_lengkap\nFROM pelanggan p\nLEFT JOIN transaksi_sewa t ON ...\nWHERE ...\nORDER BY p.pelanggan_id ASC;`,
        solutionSql: `SELECT p.pelanggan_id, p.nama_lengkap
FROM pelanggan p
LEFT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id
WHERE t.transaksi_id IS NULL
ORDER BY p.pelanggan_id ASC;`,
      },
    },
  },
};
