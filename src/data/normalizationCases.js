export const FD_TEST_DATASETS = [
  {
    id: 'fd-akademik',
    title: 'Tabel Mentah Akademik (Slide P20)',
    pk: ['nim', 'kode_mk'],
    description:
      'Uji klaim dependensi A → B pada tabel `mahasiswa_kuliah` yang belum dinormalisasi. Sistem otomatis mencari baris counter-example!',
    columns: ['nim', 'nama', 'kode_mk', 'nama_mk', 'sks', 'dosen', 'nilai'],
    rows: [
      { nim: '10011100', nama: 'Satria', kode_mk: 'A101', nama_mk: 'Basis Data', sks: 3, dosen: 'Dr. Hendrik', nilai: 85 },
      { nim: '10011100', nama: 'Satria', kode_mk: 'A102', nama_mk: 'Algoritma', sks: 3, dosen: 'Dr. Feri', nilai: 78 },
      { nim: '10011101', nama: 'Bayangan', kode_mk: 'A101', nama_mk: 'Basis Data', sks: 3, dosen: 'Dr. Hendrik', nilai: 90 },
      { nim: '10011101', nama: 'Bayangan', kode_mk: 'A102', nama_mk: 'Algoritma', sks: 3, dosen: 'Dr. Feri', nilai: 72 },
      { nim: '10011102', nama: 'Rahadian', kode_mk: 'A101', nama_mk: 'Basis Data', sks: 3, dosen: 'Dr. Hendrik', nilai: 88 },
    ],
    guidedChecks: [
      {
        det: ['nim'],
        dep: 'nama',
        expectedValid: true,
        classification: 'Sebagian (Melanggar 2NF)',
        note: 'Karena PK gabungan adalah (nim, kode_mk), ketergantungan `nim → nama` hanya memakai sebagian PK → harus dipindah ke tabel `mahasiswa`.',
      },
      {
        det: ['kode_mk'],
        dep: 'nama_mk',
        expectedValid: true,
        classification: 'Sebagian (Melanggar 2NF)',
        note: '`nama_mk` (dan `sks`, `dosen`) hanya bergantung pada `kode_mk`, bukan pada pasangan penuh `(nim, kode_mk)` → pindah ke tabel `mata_kuliah`.',
      },
      {
        det: ['nim', 'kode_mk'],
        dep: 'nilai',
        expectedValid: true,
        classification: 'Penuh (Sah / 2NF OK)',
        note: 'Nilai hanya bermakna jika kita tahu SIAPA mahasiswanya DAN mata kuliah APA yang diambil. Ini tetap di tabel `pengambilan`.',
      },
      {
        det: ['nim'],
        dep: 'nilai',
        expectedValid: false,
        classification: 'Bukan Dependensi!',
        note: 'Counter-example: Satria (10011100) punya nilai 85 (A101) dan 78 (A102). Nilai A sama tapi B berbeda → PALSU!',
      },
    ],
  },
  {
    id: 'fd-mahasiswa-3nf',
    title: 'Tabel Mahasiswa + Jurusan + Fakultas (Kasus 3NF P20)',
    pk: ['nim'],
    description:
      'PK hanya satu kolom (`nim`), jadi otomatis lolos 2NF. Uji mengapa tabel ini tetap melanggar 3NF!',
    columns: ['nim', 'nama', 'jurusan_id', 'nama_jurusan', 'fakultas_id', 'nama_fakultas'],
    rows: [
      { nim: '25523001', nama: 'Budi', jurusan_id: 'J01', nama_jurusan: 'Informatika', fakultas_id: 'FTI', nama_fakultas: 'Teknologi Industri' },
      { nim: '25523002', nama: 'Ayu', jurusan_id: 'J01', nama_jurusan: 'Informatika', fakultas_id: 'FTI', nama_fakultas: 'Teknologi Industri' },
      { nim: '25523003', nama: 'Citra', jurusan_id: 'J02', nama_jurusan: 'Teknik Industri', fakultas_id: 'FTI', nama_fakultas: 'Teknologi Industri' },
      { nim: '25523004', nama: 'Dimas', jurusan_id: 'J03', nama_jurusan: 'Manajemen', fakultas_id: 'FBE', nama_fakultas: 'Bisnis & Ekonomika' },
    ],
    guidedChecks: [
      {
        det: ['jurusan_id'],
        dep: 'nama_jurusan',
        expectedValid: true,
        classification: 'Transitif (Melanggar 3NF)',
        note: '`jurusan_id` bukan kunci tabel `mahasiswa`, tetapi menentukan `nama_jurusan` (`nim → jurusan_id → nama_jurusan`). Pisahkan ke tabel `jurusan`!',
      },
      {
        det: ['fakultas_id'],
        dep: 'nama_fakultas',
        expectedValid: true,
        classification: 'Transitif (Melanggar 3NF)',
        note: 'Rantai transitif berlanjut: `jurusan_id → fakultas_id → nama_fakultas`. Pisahkan ke tabel `fakultas`!',
      },
      {
        det: ['fakultas_id'],
        dep: 'nama_jurusan',
        expectedValid: false,
        classification: 'Bukan Dependensi!',
        note: 'Counter-example: FTI memiliki dua jurusan berbeda (Informatika & Teknik Industri). Jadi `fakultas_id` TIDAK menentukan `nama_jurusan`.',
      },
    ],
  },
  {
    id: 'fd-klinik',
    title: 'Tabel Kunjungan Klinik (Variasi Ujian)',
    pk: ['kunjungan_id'],
    description:
      'Uji dependensi pada tabel kunjungan pasien untuk menemukan pelanggaran 3NF tersembunyi!',
    columns: ['kunjungan_id', 'pasien_id', 'nama_pasien', 'dokter_id', 'nama_dokter', 'poli_id', 'nama_poli'],
    rows: [
      { kunjungan_id: 'K01', pasien_id: 'P1', nama_pasien: 'Hendra', dokter_id: 'D10', nama_dokter: 'dr. Arif', poli_id: 'PL1', nama_poli: 'Umum' },
      { kunjungan_id: 'K02', pasien_id: 'P2', nama_pasien: 'Indah', dokter_id: 'D12', nama_dokter: 'drg. Candra', poli_id: 'PL2', nama_poli: 'Gigi' },
      { kunjungan_id: 'K03', pasien_id: 'P1', nama_pasien: 'Hendra', dokter_id: 'D12', nama_dokter: 'drg. Candra', poli_id: 'PL2', nama_poli: 'Gigi' },
      { kunjungan_id: 'K04', pasien_id: 'P3', nama_pasien: 'Joko', dokter_id: 'D10', nama_dokter: 'dr. Arif', poli_id: 'PL1', nama_poli: 'Umum' },
    ],
    guidedChecks: [
      {
        det: ['dokter_id'],
        dep: 'poli_id',
        expectedValid: true,
        classification: 'Transitif (Melanggar 3NF)',
        note: 'Setiap dokter bertugas di satu poli (`dokter_id → nama_dokter, poli_id`). Pisahkan ke tabel `dokter`!',
      },
      {
        det: ['poli_id'],
        dep: 'nama_poli',
        expectedValid: true,
        classification: 'Transitif (Melanggar 3NF)',
        note: 'Rantai transitif `kunjungan_id → dokter_id → poli_id → nama_poli`. Pisahkan ke tabel `poli`!',
      },
      {
        det: ['pasien_id'],
        dep: 'dokter_id',
        expectedValid: false,
        classification: 'Bukan Dependensi!',
        note: 'Counter-example: Pasien P1 (Hendra) pernah diperiksa D10 (K01) dan D12 (K03).',
      },
    ],
  },
];

export const NORMALIZATION_WORKFLOWS = [
  {
    id: 'norm-akademik',
    title: 'Studi Kasus 1: Sistem Akademik UII (UNF → 3NF)',
    subtitle: 'Transformasi lengkap dari slide P20 dengan alasan formal tiap tahap',
    stages: [
      {
        stage: 'UNF (Belum Normal)',
        badge: 'Masalah: Sel Multinilai + Redundansi',
        problem:
          'Tabel awal mencampur data mahasiswa, keahlian (berisi daftar dipisah koma!), mata kuliah, jurusan, dan nilai dalam satu tabel besar.',
        tables: [
          {
            name: 'krs_mentah',
            pk: '(nim, kode_mk)',
            columns: ['nim', 'nama', 'keahlian', 'jurusan_id', 'nama_jurusan', 'kode_mk', 'nama_mk', 'sks', 'nilai'],
            highlightCols: ['keahlian'],
            rows: [
              ['10011100', 'Satria', 'PHP, MySQL', '10', 'Informatika', 'A101', 'Basis Data', '3', '85'],
              ['10011100', 'Satria', 'PHP, MySQL', '10', 'Informatika', 'A102', 'Algoritma', '3', '78'],
              ['10011101', 'Bayangan', 'Figma', '10', 'Informatika', 'A101', 'Basis Data', '3', '90'],
            ],
          },
        ],
        actionPrompt: 'Pelanggaran apakah yang HARUS diselesaikan pertama kali untuk mencapai 1NF?',
        choices: [
          {
            label: 'Pecah kolom `keahlian` ("PHP, MySQL") ke tabel terpisah `keahlian` & `mahasiswa_keahlian` agar setiap sel atomik',
            correct: true,
            feedback: 'Tepat! Syarat 1NF adalah setiap sel bernilai atomik (satu nilai) tanpa daftar koma atau kolom berulang.',
          },
          {
            label: 'Langsung pindahkan `nama_jurusan` ke tabel `jurusan` terlebih dahulu',
            correct: false,
            feedback: 'Itu langkah 3NF. Urutan normalisasi selalu satu arah: selesaikan 1NF (nilai atomik) dulu sebelum 2NF dan 3NF!',
          },
        ],
      },
      {
        stage: '1NF (First Normal Form)',
        badge: 'Masalah: Dependensi Sebagian (Partial)',
        problem:
          'Semua sel sudah atomik! Namun pada tabel `pengambilan_1nf` dengan PK gabungan `(nim, kode_mk)`, kolom `nama, jurusan_id, nama_jurusan` hanya bergantung pada `nim`, sedangkan `nama_mk, sks` hanya bergantung pada `kode_mk`.',
        tables: [
          {
            name: 'pengambilan_1nf',
            pk: '(nim, kode_mk)',
            columns: ['nim*', 'kode_mk*', 'nama', 'jurusan_id', 'nama_jurusan', 'nama_mk', 'sks', 'nilai'],
            highlightCols: ['nama', 'jurusan_id', 'nama_jurusan', 'nama_mk', 'sks'],
            rows: [
              ['10011100', 'A101', 'Satria', '10', 'Informatika', 'Basis Data', '3', '85'],
              ['10011100', 'A102', 'Satria', '10', 'Informatika', 'Algoritma', '3', '78'],
              ['10011101', 'A101', 'Bayangan', '10', 'Informatika', 'Basis Data', '3', '90'],
            ],
          },
          {
            name: 'mahasiswa_keahlian (sudah 1NF)',
            pk: '(nim, keahlian_id)',
            columns: ['nim*', 'keahlian_id*', 'nama_keahlian'],
            rows: [
              ['10011100', '1', 'PHP'],
              ['10011100', '2', 'MySQL'],
              ['10011101', '3', 'Figma'],
            ],
          },
        ],
        actionPrompt: 'Bagaimana dekomposisi yang benar untuk mencapai 2NF?',
        choices: [
          {
            label: 'Pecah menjadi `mahasiswa(nim PK, nama, jurusan_id, nama_jurusan)`, `mata_kuliah(kode_mk PK, nama_mk, sks)`, dan sisakan `pengambilan(nim PK/FK, kode_mk PK/FK, nilai)`',
            correct: true,
            feedback: 'Benar! Setiap kolom non-kunci kini bergantung PENUH pada seluruh PK tabelnya masing-masing.',
          },
          {
            label: 'Hapus `kode_mk` dari PK sehingga PK menjadi `nim` saja',
            correct: false,
            feedback: 'Salah! Satu mahasiswa mengambil banyak mata kuliah, sehingga `nim` saja tidak unik di tabel pengambilan.',
          },
        ],
      },
      {
        stage: '2NF (Second Normal Form)',
        badge: 'Masalah: Dependensi Transitif',
        problem:
          'Dependensi sebagian sudah hilang. Sekarang periksa tabel `mahasiswa(nim PK, nama, jurusan_id, nama_jurusan)`: ada rantai transitif `nim → jurusan_id → nama_jurusan` (kolom non-kunci menentukan kolom non-kunci lain)!',
        tables: [
          {
            name: 'mahasiswa (masih 2NF)',
            pk: 'nim',
            columns: ['nim*', 'nama', 'jurusan_id', 'nama_jurusan'],
            highlightCols: ['jurusan_id', 'nama_jurusan'],
            rows: [
              ['10011100', 'Satria', '10', 'Informatika'],
              ['10011101', 'Bayangan', '10', 'Informatika'],
              ['10011103', 'Nadia', '11', 'Teknik Industri'],
            ],
          },
          {
            name: 'mata_kuliah',
            pk: 'kode_mk',
            columns: ['kode_mk*', 'nama_mk', 'sks'],
            rows: [
              ['A101', 'Basis Data', '3'],
              ['A102', 'Algoritma', '3'],
            ],
          },
          {
            name: 'pengambilan',
            pk: '(nim, kode_mk)',
            columns: ['nim*', 'kode_mk*', 'nilai'],
            rows: [
              ['10011100', 'A101', '85'],
              ['10011100', 'A102', '78'],
              ['10011101', 'A101', '90'],
            ],
          },
        ],
        actionPrompt: 'Langkah terakhir untuk mencapai 3NF adalah...',
        choices: [
          {
            label: 'Pindahkan `nama_jurusan` ke tabel baru `jurusan(jurusan_id PK, nama_jurusan)` dan sisakan `jurusan_id` sebagai FK di `mahasiswa` (serta pisahkan `keahlian(keahlian_id, nama_keahlian)`)',
            correct: true,
            feedback: 'Sempurna! Kini semua tabel sudah 3NF — setiap kolom non-kunci hanya bergantung langsung pada PK tabelnya ("the key, the whole key, and nothing but the key").',
          },
          {
            label: 'Hapus kolom `jurusan_id` dan cukup simpan `nama_jurusan` di tabel `mahasiswa`',
            correct: false,
            feedback: 'Menyimpan nama jurusan sebagai teks berulang tetap memicu anomali pembaruan bila nama jurusan berubah!',
          },
        ],
      },
      {
        stage: '3NF (Selesai — Bebas Anomali!)',
        badge: 'Lolos 1NF, 2NF, 3NF',
        problem:
          'Seluruh skema kini bersih dari kelompok berulang, dependensi sebagian, dan dependensi transitif. Siap ditulis sebagai SQL DDL!',
        tables: [
          {
            name: 'jurusan',
            pk: 'jurusan_id',
            columns: ['jurusan_id PK', 'nama_jurusan'],
            rows: [
              ['10', 'Informatika'],
              ['11', 'Teknik Industri'],
            ],
          },
          {
            name: 'mahasiswa',
            pk: 'nim',
            columns: ['nim PK', 'nama', 'jurusan_id FK'],
            rows: [
              ['10011100', 'Satria', '10'],
              ['10011101', 'Bayangan', '10'],
              ['10011103', 'Nadia', '11'],
            ],
          },
          {
            name: 'mata_kuliah',
            pk: 'kode_mk',
            columns: ['kode_mk PK', 'nama_mk', 'sks'],
            rows: [
              ['A101', 'Basis Data', '3'],
              ['A102', 'Algoritma', '3'],
            ],
          },
          {
            name: 'pengambilan',
            pk: '(nim, kode_mk)',
            columns: ['nim PK/FK', 'kode_mk PK/FK', 'nilai'],
            rows: [
              ['10011100', 'A101', '85'],
              ['10011100', 'A102', '78'],
              ['10011101', 'A101', '90'],
            ],
          },
        ],
        done: true,
      },
    ],
  },
  {
    id: 'norm-toko',
    title: 'Studi Kasus 2: Toko Online (Variasi Ujian: P19 → 3NF)',
    subtitle: 'Mengurai tabel pesanan tunggal yang penuh anomali menjadi 4 tabel 3NF',
    stages: [
      {
        stage: 'UNF (Tabel Pesanan Tunggal)',
        badge: 'Masalah: Kelompok Kolom Berulang',
        problem:
          'Tabel menyimpan `produk1, qty1, produk2, qty2` dalam satu baris! Bagaimana jika pelanggan membeli 5 produk sekaligus?',
        tables: [
          {
            name: 'pesanan_awal',
            pk: 'no_pesanan',
            columns: ['no_pesanan', 'pelanggan_id', 'nama_plg', 'kota', 'produk1', 'qty1', 'produk2', 'qty2'],
            highlightCols: ['produk1', 'qty1', 'produk2', 'qty2'],
            rows: [
              ['P01', 'C1', 'Budi', 'Yogyakarta', 'Mouse', '1', 'Kabel USB', '2'],
              ['P02', 'C2', 'Ayu', 'Sleman', 'Flashdisk', '3', 'NULL', 'NULL'],
            ],
          },
        ],
        actionPrompt: 'Apa perbaikan 1NF untuk pasangan kolom berulang `produk1/qty1, produk2/qty2`?',
        choices: [
          {
            label: 'Hilangkan kelompok berulang dengan memindahkan setiap item ke baris terpisah, PK gabungan `(no_pesanan, produk_id)`',
            correct: true,
            feedback: 'Benar! Pasangan kolom `produk1/qty1, produk2/qty2` adalah "kelompok berulang tersembunyi" yang melanggar 1NF (Slide P20 hal. 12).',
          },
          {
            label: 'Tambahkan saja kolom `produk3, qty3` sampai `produk10, qty10`',
            correct: false,
            feedback: 'Jumlah kolom tetap tidak fleksibel, banyak sel NULL, dan melanggar 1NF!',
          },
        ],
      },
      {
        stage: '1NF → Menuju 2NF',
        badge: 'Masalah: Dependensi Sebagian',
        problem:
          'Pada PK gabungan `(no_pesanan, produk_id)`, kolom `pelanggan_id, nama_plg, kota` hanya bergantung pada `no_pesanan`, sedangkan `nama_produk, harga_katalog` hanya bergantung pada `produk_id`.',
        tables: [
          {
            name: 'pesanan_1nf',
            pk: '(no_pesanan, produk_id)',
            columns: ['no_pesanan*', 'produk_id*', 'pelanggan_id', 'nama_plg', 'kota', 'nama_produk', 'harga_katalog', 'qty'],
            highlightCols: ['pelanggan_id', 'nama_plg', 'kota', 'nama_produk', 'harga_katalog'],
            rows: [
              ['P01', 'PR1', 'C1', 'Budi', 'Yogyakarta', 'Mouse', '150000', '1'],
              ['P01', 'PR2', 'C1', 'Budi', 'Yogyakarta', 'Kabel USB', '40000', '2'],
              ['P02', 'PR3', 'C2', 'Ayu', 'Sleman', 'Flashdisk', '90000', '3'],
            ],
          },
        ],
        actionPrompt: 'Pecah menjadi tabel apa saja agar memenuhi 2NF?',
        choices: [
          {
            label: '`pesanan(no_pesanan, pelanggan_id, nama_plg, kota)`, `produk(produk_id, nama_produk, harga_katalog)`, dan `detail_pesanan(no_pesanan, produk_id, qty)`',
            correct: true,
            feedback: 'Tepat! Hanya `qty` (dan harga saat beli jika dibekukan) yang bergantung penuh pada pasangan `(no_pesanan, produk_id)`.',
          },
          {
            label: 'Biarkan `nama_produk` di `detail_pesanan` agar mudah dicetak',
            correct: false,
            feedback: 'Jika `nama_produk` dibiarkan, setiap perubahan nama produk akan memicu anomali pembaruan dan tetap melanggar 2NF.',
          },
        ],
      },
      {
        stage: '2NF → Menuju 3NF',
        badge: 'Masalah: Dependensi Transitif di `pesanan`',
        problem:
          'Pada tabel `pesanan(no_pesanan PK, pelanggan_id, nama_plg, kota)`, terdapat ketergantungan transitif: `no_pesanan → pelanggan_id → nama_plg, kota`!',
        tables: [
          {
            name: 'pesanan (masih 2NF)',
            pk: 'no_pesanan',
            columns: ['no_pesanan*', 'pelanggan_id', 'nama_plg', 'kota'],
            highlightCols: ['pelanggan_id', 'nama_plg', 'kota'],
            rows: [
              ['P01', 'C1', 'Budi', 'Yogyakarta'],
              ['P02', 'C2', 'Ayu', 'Sleman'],
            ],
          },
        ],
        actionPrompt: 'Bagaimana menghilangkan dependensi transitif tersebut untuk mencapai 3NF?',
        choices: [
          {
            label: 'Buat tabel `pelanggan(pelanggan_id PK, nama_plg, kota)` dan simpan `pelanggan_id` saja sebagai FK di `pesanan`',
            correct: true,
            feedback: 'Benar! Catatan bonus: menyimpan `harga_satuan_beli` di `detail_pesanan` adalah contoh denormalisasi yang DIBENARKAN agar histori faktur tidak berubah bila harga katalog naik.',
          },
          {
            label: 'Jadikan `(no_pesanan, pelanggan_id)` sebagai PK gabungan',
            correct: false,
            feedback: 'Memperbesar PK justru menciptakan dependensi sebagian baru dan tidak menghilangkan redundansi data pelanggan.',
          },
        ],
      },
      {
        stage: '3NF (Selesai — 4 Tabel Bersih)',
        badge: 'Lolos 1NF, 2NF, 3NF',
        problem:
          'Seluruh data transaksi e-commerce kini bebas anomali penyisipan (produk baru bisa ditambah meski belum ada pesanan), penghapusan, dan pembaruan!',
        tables: [
          {
            name: 'pelanggan',
            pk: 'pelanggan_id',
            columns: ['pelanggan_id PK', 'nama_plg', 'kota'],
            rows: [['C1', 'Budi', 'Yogyakarta'], ['C2', 'Ayu', 'Sleman']],
          },
          {
            name: 'produk',
            pk: 'produk_id',
            columns: ['produk_id PK', 'nama_produk', 'harga_katalog'],
            rows: [['PR1', 'Mouse', '150000'], ['PR2', 'Kabel USB', '40000'], ['PR3', 'Flashdisk', '90000']],
          },
          {
            name: 'pesanan',
            pk: 'no_pesanan',
            columns: ['no_pesanan PK', 'pelanggan_id FK'],
            rows: [['P01', 'C1'], ['P02', 'C2']],
          },
          {
            name: 'detail_pesanan',
            pk: '(no_pesanan, produk_id)',
            columns: ['no_pesanan PK/FK', 'produk_id PK/FK', 'qty'],
            rows: [['P01', 'PR1', '1'], ['P01', 'PR2', '2'], ['P02', 'PR3', '3']],
          },
        ],
        done: true,
      },
    ],
  },
];
