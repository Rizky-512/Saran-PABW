export const CROWS_FOOT_ENDS = [
  {
    id: 'one_only',
    symbol: '||',
    label: 'Tepat Satu (1..1)',
    min: 1,
    max: '1',
    meaning: 'Wajib ada, tepat satu (partisipasi total, kardinalitas satu)',
  },
  {
    id: 'zero_or_one',
    symbol: '|o',
    label: 'Nol atau Satu (0..1)',
    min: 0,
    max: '1',
    meaning: 'Opsional, maksimal satu (partisipasi parsial, kardinalitas satu)',
  },
  {
    id: 'one_or_many',
    symbol: '|<',
    label: 'Satu atau Banyak (1..N)',
    min: 1,
    max: 'N',
    meaning: 'Wajib minimal satu, boleh banyak (partisipasi total, kardinalitas banyak)',
  },
  {
    id: 'zero_or_many',
    symbol: 'o<',
    label: 'Nol atau Banyak (0..N)',
    min: 0,
    max: 'N',
    meaning: 'Opsional, boleh nol atau banyak (partisipasi parsial, kardinalitas banyak)',
  },
];

export const CROWS_FOOT_PRESETS = [
  {
    id: 'autorent_pelanggan_sewa',
    name: 'AutoRent: PELANGGAN — SEWA (P19)',
    entityA: { name: 'PELANGGAN', pk: 'pelanggan_id', sample: 'Budi (1), Citra (3)' },
    entityB: { name: 'SEWA', pk: 'sewa_id', sample: 'S1, S2' },
    verbAB: 'melakukan',
    verbBA: 'dilakukan oleh',
    endA: 'one_only',
    endB: 'zero_or_many',
    note: 'Pelanggan boleh belum pernah menyewa (Citra = 0 sewa), tetapi setiap transaksi SEWA wajib dilakukan tepat satu pelanggan → `sewa.pelanggan_id NOT NULL`.',
  },
  {
    id: 'hr_dept_emp',
    name: 'Database HR: DEPARTEMEN — KARYAWAN (P19/P21)',
    entityA: { name: 'DEPARTEMEN', pk: 'department_id', sample: 'IT (60), Treasury (120)' },
    entityB: { name: 'KARYAWAN', pk: 'employee_id', sample: 'Hunold (103), Grant (178)' },
    verbAB: 'mempekerjakan',
    verbBA: 'bekerja di',
    endA: 'zero_or_one',
    endB: 'zero_or_many',
    note: 'Departemen Treasury boleh belum punya karyawan (`o<`), dan karyawan Grant boleh belum punya departemen (`|o`) → `employees.department_id` BOLEH NULL!',
  },
  {
    id: 'akademik_mhs_mk',
    name: 'Akademik: MAHASISWA — MATA_KULIAH (M:N)',
    entityA: { name: 'MAHASISWA', pk: 'nim', sample: 'Satria (10011100)' },
    entityB: { name: 'MATA_KULIAH', pk: 'kode_mk', sample: 'Basis Data (A101)' },
    verbAB: 'mengambil',
    verbBA: 'diambil oleh',
    endA: 'zero_or_many',
    endB: 'zero_or_many',
    note: 'Kaki gagak di kedua ujung = relasi M:N! Tidak boleh ditaruh FK di tabel asal — wajib buat tabel jembatan `pengambilan(nim PK/FK, kode_mk PK/FK, nilai)`.',
  },
  {
    id: 'dosen_akun',
    name: 'Portal Kampus: DOSEN — AKUN_PORTAL (1:1)',
    entityA: { name: 'DOSEN', pk: 'dosen_id', sample: 'Dr. Hendrik (1)' },
    entityB: { name: 'AKUN_PORTAL', pk: 'akun_id', sample: 'hendrik@uii.ac.id' },
    verbAB: 'memiliki',
    verbBA: 'dimiliki oleh',
    endA: 'one_only',
    endB: 'zero_or_one',
    note: 'Relasi 1:1 dengan partisipasi total di AKUN_PORTAL (setiap akun wajib milik 1 dosen). FK `dosen_id` diletakkan di AKUN_PORTAL dengan `NOT NULL UNIQUE`!',
  },
];

export const ERD_BUG_CASES = [
  {
    id: 'bug-autorent',
    title: 'Kasus 1: ERD AutoRent Bermasalah (Slide P19)',
    context: 'Temukan semua 6 kesalahan perancangan pada diagram ERD di bawah ini dengan mengklik elemen yang bermasalah!',
    entities: [
      {
        id: 'e1',
        name: 'TabelPelanggan',
        nameBugId: 'b1',
        attrs: [
          { id: 'a1', text: 'nama' },
          { id: 'a2', text: 'telepon' },
          { id: 'a3', text: 'daftar_sewa', bugId: 'b2' },
          { id: 'a4', text: 'FK sewa_id', bugId: 'b6' },
        ],
      },
      {
        id: 'e2',
        name: 'MOBIL',
        noPkBugId: 'b3',
        attrs: [
          { id: 'a5', text: 'nama' },
          { id: 'a6', text: 'tarif_harian' },
          { id: 'a7', text: 'lama_sewa_hari', bugId: 'b4' },
        ],
      },
    ],
    relation: {
      label: 'N ─────── N (menyewa)',
      bugId: 'b5',
    },
    bugs: [
      {
        id: 'b1',
        label: 'Nama entitas "TabelPelanggan"',
        fix: 'Ganti menjadi `PELANGGAN` (kata benda tunggal, tanpa awalan "Tabel").',
      },
      {
        id: 'b2',
        label: 'Atribut `daftar_sewa` bernilai banyak',
        fix: 'Melanggar 1NF! Pecah menjadi entitas tersendiri yaitu `SEWA`.',
      },
      {
        id: 'b3',
        label: 'Entitas `MOBIL` tidak memiliki Primary Key',
        fix: 'Tambahkan Primary Key stabil & unik, misal `PK mobil_id` (dan `UK nomor_polisi`).',
      },
      {
        id: 'b4',
        label: 'Atribut turunan `lama_sewa_hari` disimpan di MOBIL',
        fix: 'Hapus! Lama sewa dihitung dari `tanggal_selesai - tanggal_mulai` pada transaksi sewa, bukan sifat tetap mobil.',
      },
      {
        id: 'b5',
        label: 'Relasi M:N (`N — N`) digambar langsung tanpa jembatan',
        fix: 'Pecah menjadi dua relasi 1:N lewat entitas jembatan/peristiwa `SEWA`.',
      },
      {
        id: 'b6',
        label: 'FK `sewa_id` diletakkan di sisi "satu" (Pelanggan)',
        fix: 'Salah posisi! Satu pelanggan punya banyak sewa, maka FK `pelanggan_id` harus berada di sisi banyak (`SEWA`).',
      },
    ],
  },
  {
    id: 'bug-pustaka',
    title: 'Kasus 2: ERD PustakaUII Bermasalah (Variasi Ujian)',
    context: 'Klik 4 kesalahan desain pada rancangan awal perpustakaan kampus ini!',
    entities: [
      {
        id: 'e1',
        name: 'BukuBuku',
        nameBugId: 'p1',
        attrs: [
          { id: 'pa1', text: 'PK buku_id' },
          { id: 'pa2', text: 'judul' },
          { id: 'pa3', text: 'daftar_penulis (dipisah koma)', bugId: 'p2' },
          { id: 'pa4', text: 'FK pinjam_id', bugId: 'p4' },
        ],
      },
      {
        id: 'e2',
        name: 'PEMINJAMAN',
        attrs: [
          { id: 'pa5', text: 'PK pinjam_id' },
          { id: 'pa6', text: 'tgl_pinjam' },
          { id: 'pa7', text: 'tgl_kembali' },
          { id: 'pa8', text: 'jumlah_hari_terlambat', bugId: 'p3' },
        ],
      },
    ],
    relation: {
      label: '1 ─────── N (dipinjam dalam)',
      bugId: null,
    },
    bugs: [
      {
        id: 'p1',
        label: 'Nama entitas jamak "BukuBuku"',
        fix: 'Nama entitas harus tunggal dan bermakna: `BUKU`.',
      },
      {
        id: 'p2',
        label: 'Kolom `daftar_penulis` berisi daftar dipisah koma',
        fix: 'Melanggar 1NF! Buat entitas `PENULIS` dan tabel jembatan `BUKU_PENULIS`.',
      },
      {
        id: 'p3',
        label: 'Atribut turunan `jumlah_hari_terlambat`',
        fix: 'Dihitung dinamis dari selisih `tgl_kembali` dan jatuh tempo; tidak perlu disimpan sebagai kolom.',
      },
      {
        id: 'p4',
        label: 'FK `pinjam_id` di tabel `BUKU` (sisi 1)',
        fix: 'Satu peminjaman bisa meminjam banyak buku dan satu buku bisa dipinjam berkali-kali (M:N) → gunakan tabel jembatan `DETAIL_PEMINJAMAN(pinjam_id, buku_id)`.',
      },
    ],
  },
];

export const ERD_PATH_TESTS = [
  {
    id: 'path-1',
    schema: 'AutoRent: PELANGGAN(pelanggan_id) ← SEWA(sewa_id, pelanggan_id, mobil_id) → MOBIL(mobil_id, jenis_id) → JENIS_MOBIL(jenis_id)',
    question: 'Mobil apa saja yang pernah disewa oleh Budi?',
    answerable: true,
    path: ['PELANGGAN', 'SEWA', 'MOBIL'],
    explanation: 'Ada jalur jelas: cari `pelanggan_id` Budi di PELANGGAN → cocokkan ke SEWA → ikuti `mobil_id` ke MOBIL.',
  },
  {
    id: 'path-2',
    schema: 'AutoRent: PELANGGAN ← SEWA → MOBIL → JENIS_MOBIL',
    question: 'Jenis mobil apa yang paling sering disewa bulan ini?',
    answerable: true,
    path: ['SEWA', 'MOBIL', 'JENIS_MOBIL'],
    explanation: 'Ada jalur: mulai dari SEWA (saring tanggal) → JOIN MOBIL lewat `mobil_id` → JOIN JENIS_MOBIL lewat `jenis_id`, lalu GROUP BY `nama_jenis`.',
  },
  {
    id: 'path-3',
    schema: 'AutoRent: PELANGGAN ← SEWA → MOBIL → JENIS_MOBIL',
    question: 'Siapa pelanggan yang menyewa mobil sekaligus memakai jasa sopir?',
    answerable: false,
    path: [],
    explanation: 'TIDAK BISA DIJAWAB! Skema AutoRent tidak memiliki entitas `SOPIR` maupun atribut/FK `sopir_id` di tabel `SEWA`. Rancangan perlu ditambah sebelum dibuat tabelnya.',
  },
  {
    id: 'path-4',
    schema: 'HR: employees(department_id) → departments(location_id) → locations(country_id) → countries(region_id) → regions',
    question: 'Berapa jumlah karyawan yang bekerja di wilayah (region) Europe?',
    answerable: true,
    path: ['employees', 'departments', 'locations', 'countries', 'regions'],
    explanation: 'Bisa dijawab lewat 4 kali JOIN berantai mengikuti panah FK→PK: `employees` → `departments` → `locations` → `countries` → `regions`!',
  },
];
