export const PIPELINE_SCENARIOS = [
  {
    id: 'pipe-having',
    title: 'Pipeline 1: WHERE vs GROUP BY vs HAVING (Slide P21)',
    description:
      'Amati urutan pengerjaan logis 6 tahap: mengapa syarat gaji per baris ada di WHERE, sedangkan syarat MAX(salary) wajib di HAVING.',
    query: `SELECT department_id, MAX(salary) AS max_gaji
FROM employees
WHERE salary > 4000
GROUP BY department_id
HAVING MAX(salary) > 10000
ORDER BY max_gaji DESC;`,
    steps: [
      {
        clause: '1. FROM',
        summary: 'Ambil tabel sumber `employees` (cuplikan 10 baris perwakilan dari 6 departemen).',
        note: 'Semua baris mentah dimuat terlebih dahulu sebelum disaring.',
        columns: ['last_name', 'department_id', 'salary'],
        rows: [
          { values: ['King', 90, 24000], status: 'keep' },
          { values: ['Kochhar', 90, 17000], status: 'keep' },
          { values: ['Hunold', 60, 9000], status: 'keep' },
          { values: ['Lorentz', 60, 4200], status: 'keep' },
          { values: ['Russell', 80, 14000], status: 'keep' },
          { values: ['Abel', 80, 11000], status: 'keep' },
          { values: ['Grant', null, 7000], status: 'keep' },
          { values: ['Whalen', 10, 4400], status: 'keep' },
          { values: ['Olson', 50, 2100], status: 'keep' },
          { values: ['Colmenares', 30, 2500], status: 'keep' },
        ],
      },
      {
        clause: '2. WHERE',
        summary: 'Saring per baris: `WHERE salary > 4000`. Olson (2100) dan Colmenares (2500) DIBUANG.',
        note: 'Ingat! Saat tahap ini kelompok belum dibuat, jadi fungsi MAX()/AVG() belum bisa dipakai di WHERE.',
        columns: ['last_name', 'department_id', 'salary'],
        rows: [
          { values: ['King', 90, 24000], status: 'keep' },
          { values: ['Kochhar', 90, 17000], status: 'keep' },
          { values: ['Hunold', 60, 9000], status: 'keep' },
          { values: ['Lorentz', 60, 4200], status: 'keep' },
          { values: ['Russell', 80, 14000], status: 'keep' },
          { values: ['Abel', 80, 11000], status: 'keep' },
          { values: ['Grant', null, 7000], status: 'keep' },
          { values: ['Whalen', 10, 4400], status: 'keep' },
          { values: ['Olson', 50, 2100], status: 'drop' },
          { values: ['Colmenares', 30, 2500], status: 'drop' },
        ],
      },
      {
        clause: '3. GROUP BY',
        summary: 'Kelompokkan 8 baris tersisa berdasarkan `department_id` → terbentuk 5 kelompok (termasuk NULL!).',
        note: 'Baris yang department_id-nya sama (atau sama-sama NULL) dikumpulkan menjadi satu kelompok.',
        columns: ['department_id', 'Anggota Kelompok', 'MAX(salary)'],
        rows: [
          { values: [90, 'King (24000), Kochhar (17000)', 24000], status: 'group-1' },
          { values: [60, 'Hunold (9000), Lorentz (4200)', 9000], status: 'group-2' },
          { values: [80, 'Russell (14000), Abel (11000)', 14000], status: 'group-3' },
          { values: [null, 'Grant (7000)', 7000], status: 'group-4' },
          { values: [10, 'Whalen (4400)', 4400], status: 'group-5' },
        ],
      },
      {
        clause: '4. HAVING',
        summary: 'Saring kelompok: `HAVING MAX(salary) > 10000`. Kelompok dept 60 (9000), NULL (7000), dan 10 (4400) DIBUANG.',
        note: 'HAVING bekerja setelah kelompok & hasil agregat dihitung.',
        columns: ['department_id', 'MAX(salary)', 'Lolos > 10000?'],
        rows: [
          { values: [90, 24000, 'LOLOS'], status: 'keep' },
          { values: [60, 9000, 'DIBUANG'], status: 'drop' },
          { values: [80, 14000, 'LOLOS'], status: 'keep' },
          { values: [null, 7000, 'DIBUANG'], status: 'drop' },
          { values: [10, 4400, 'DIBUANG'], status: 'drop' },
        ],
      },
      {
        clause: '5. SELECT',
        summary: 'Ambil kolom yang diminta & beri alias `max_gaji`.',
        note: 'Karena alias `max_gaji` baru lahir di tahap SELECT, alias ini tidak bisa dipakai di WHERE, tapi BOLEH dipakai di ORDER BY!',
        columns: ['department_id', 'max_gaji'],
        rows: [
          { values: [90, 24000], status: 'keep' },
          { values: [80, 14000], status: 'keep' },
        ],
      },
      {
        clause: '6. ORDER BY',
        summary: 'Urutkan hasil akhir: `ORDER BY max_gaji DESC` (terbesar di atas).',
        note: 'ORDER BY selalu dieksekusi paling terakhir!',
        columns: ['department_id', 'max_gaji'],
        rows: [
          { values: [90, 24000], status: 'final' },
          { values: [80, 14000], status: 'final' },
        ],
      },
    ],
  },
  {
    id: 'pipe-leftjoin',
    title: 'Pipeline 2: LEFT JOIN + Mencari Data Tak Berpasangan (Grant)',
    description:
      'Lihat bagaimana LEFT JOIN mempertahankan Grant dengan nilai NULL, lalu WHERE memfilter tepat baris yang tak punya departemen.',
    query: `SELECT e.last_name, d.department_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.department_id
WHERE d.department_id IS NULL;`,
    steps: [
      {
        clause: '1. FROM',
        summary: 'Ambil tabel kiri `employees e` (4 baris cuplikan dari Slide P21).',
        note: 'Tabel di klausa FROM adalah tabel KIRI pada LEFT JOIN.',
        columns: ['e.last_name', 'e.department_id'],
        rows: [
          { values: ['Whalen', 10], status: 'keep' },
          { values: ['Hunold', 60], status: 'keep' },
          { values: ['King', 90], status: 'keep' },
          { values: ['Grant', null], status: 'keep' },
        ],
      },
      {
        clause: '2. LEFT JOIN',
        summary: 'Pasangkan dengan `departments d` lewat `department_id`. Grant tidak punya pasangan → kolom `d.*` diisi NULL!',
        note: 'Departemen Treasury (120) tidak ikut karena berada di sisi kanan dan tidak punya pasangan di sisi kiri.',
        columns: ['e.last_name', 'e.department_id', 'd.department_id', 'd.department_name'],
        rows: [
          { values: ['Whalen', 10, 10, 'Administration'], status: 'keep' },
          { values: ['Hunold', 60, 60, 'IT'], status: 'keep' },
          { values: ['King', 90, 90, 'Executive'], status: 'keep' },
          { values: ['Grant', null, null, null], status: 'group-1' },
        ],
      },
      {
        clause: '3. WHERE',
        summary: 'Saring `WHERE d.department_id IS NULL`. Hanya baris yang gagal mendapat pasangan (Grant) yang lolos!',
        note: 'Pola `LEFT JOIN ... WHERE kanan.pk IS NULL` adalah jurus klasik ujian untuk mencari "yang belum pernah..."!',
        columns: ['e.last_name', 'd.department_id', 'd.department_name'],
        rows: [
          { values: ['Whalen', 10, 'Administration'], status: 'drop' },
          { values: ['Hunold', 60, 'IT'], status: 'drop' },
          { values: ['King', 90, 'Executive'], status: 'drop' },
          { values: ['Grant', null, null], status: 'keep' },
        ],
      },
      {
        clause: '4. SELECT',
        summary: 'Proyeksikan hanya kolom `e.last_name` dan `d.department_name`.',
        note: 'Hasil akhir: 1 baris (Grant, NULL).',
        columns: ['last_name', 'department_name'],
        rows: [{ values: ['Grant', null], status: 'final' }],
      },
    ],
  },
];

// Arah 1: Query -> Output (Prediksi data / jumlah baris / jebakan)
export const PREDICT_CHALLENGES = [
  {
    id: 'pred-1',
    title: 'Jebakan Presedensi AND vs OR',
    dataset: 'hr',
    difficulty: 'Mudah',
    snippet: {
      caption: 'Cuplikan tabel employees (5 baris)',
      headers: ['last_name', 'job_id', 'salary'],
      rows: [
        ['King', 'AD_PRES', '24000'],
        ['Kochhar', 'AD_VP', '17000'],
        ['Abel', 'SA_REP', '11000'],
        ['Grant', 'SA_REP', '7000'],
        ['Hunold', 'IT_PROG', '9000'],
      ],
    },
    query: `SELECT last_name
FROM employees
WHERE job_id = 'SA_REP'
   OR job_id = 'AD_PRES'
  AND salary > 15000;`,
    question: 'Dari 5 baris cuplikan di atas, siapa saja yang MUNCUL sebagai hasil query?',
    options: [
      'Hanya King',
      'King, Abel, dan Grant',
      'King dan Abel saja',
      'King, Kochhar, Abel, dan Grant',
    ],
    correctIndex: 1,
    explanation:
      'Tanpa tanda kurung, `AND` dieksekusi lebih dulu dari `OR`! Query dibaca: `job_id = "SA_REP" OR (job_id = "AD_PRES" AND salary > 15000)`. Akibatnya SEMUA SA_REP (Abel 11000 & Grant 7000) tetap lolos bersama King!',
  },
  {
    id: 'pred-2',
    title: 'Jebakan Perbandingan `= NULL`',
    dataset: 'hr',
    difficulty: 'Mudah',
    snippet: {
      caption: 'Cuplikan tabel employees',
      headers: ['employee_id', 'last_name', 'manager_id'],
      rows: [
        ['100', 'King', 'NULL'],
        ['101', 'Kochhar', '100'],
        ['103', 'Hunold', '102'],
      ],
    },
    query: `SELECT last_name
FROM employees
WHERE manager_id = NULL;`,
    question: 'Apa output dari query di atas?',
    options: [
      '1 baris: King',
      '0 baris (kosong)',
      '2 baris: Kochhar dan Hunold',
      'Syntax error',
    ],
    correctIndex: 1,
    explanation:
      'NULL tidak pernah sama dengan apa pun, bahkan `NULL = NULL` bernilai UNKNOWN (tidak benar), sehingga hasilnya 0 baris! Wajib pakai `WHERE manager_id IS NULL`.',
  },
  {
    id: 'pred-3',
    title: 'Perbedaan AVG() dengan dan tanpa IFNULL()',
    dataset: 'hr',
    difficulty: 'Menengah',
    snippet: {
      caption: 'Cuplikan 5 baris employees',
      headers: ['last_name', 'commission_pct'],
      rows: [
        ['King', 'NULL'],
        ['Hunold', 'NULL'],
        ['Russell', '0.40'],
        ['Abel', '0.30'],
        ['Whalen', 'NULL'],
      ],
    },
    query: `SELECT AVG(commission_pct) AS rata1,
       AVG(IFNULL(commission_pct, 0)) AS rata2
FROM employees;`,
    question: 'Pada cuplikan 5 baris di atas, berapakah nilai `rata1` dan `rata2`?',
    options: [
      'rata1 = 0.14, rata2 = 0.14',
      'rata1 = 0.35, rata2 = 0.14',
      'rata1 = NULL, rata2 = 0.14',
      'rata1 = 0.35, rata2 = 0.35',
    ],
    correctIndex: 1,
    explanation:
      'Fungsi agregat mengabaikan NULL termasuk pada pembaginya! Jadi `rata1 = (0.40 + 0.30) / 2 = 0.35`. Sedangkan `IFNULL(commission_pct, 0)` mengubah 3 baris NULL menjadi 0 sehingga `rata2 = (0.40 + 0.30 + 0 + 0 + 0) / 5 = 0.14`.',
  },
  {
    id: 'pred-4',
    title: 'Jebakan Subquery Gaji Terendah (Kasus Ernst — Slide P21)',
    dataset: 'hr',
    difficulty: 'Sulit',
    snippet: {
      caption: 'Cuplikan 4 pegawai dari dept 20 dan dept 60',
      headers: ['last_name', 'department_id', 'salary'],
      rows: [
        ['Hartstein', '20', '13000'],
        ['Fay', '20', '6000'],
        ['Ernst', '60', '6000'],
        ['Lorentz', '60', '4200'],
      ],
    },
    query: `SELECT last_name, department_id, salary
FROM employees
WHERE salary IN (
  SELECT MIN(salary) FROM employees GROUP BY department_id
);`,
    question: 'Mengapa hasil query di atas KELIRU untuk mencari pegawai bergaji terendah di tiap departemen?',
    options: [
      'Query error karena subquery mengembalikan lebih dari satu baris',
      'Ernst (dept 60, gaji 6000) ikut lolos karena 6000 ada di daftar MIN(salary) milik dept 20, padahal gaji terendah dept 60 adalah 4200',
      'Fay tidak ikut tampil karena ada dua orang bergaji 6000',
      'Lorentz tidak ikut tampil karena 4200 bukan gaji terendah',
    ],
    correctIndex: 1,
    explanation:
      'Subquery hanya mengembalikan daftar angka `[6000, 4200]` tanpa informasi departemennya! Maka Ernst (dept 60, gaji 6000) ikut cocok. Solusinya wajib pakai pasangan kolom: `WHERE (department_id, salary) IN (SELECT department_id, MIN(salary) FROM employees GROUP BY department_id)`.',
  },
  {
    id: 'pred-5',
    title: 'Jebakan NATURAL JOIN antara `employees` dan `departments`',
    dataset: 'hr',
    difficulty: 'Sulit',
    snippet: {
      caption: 'Kolom bersama pada kedua tabel',
      headers: ['Tabel', 'Kolom yang sama namanya di kedua tabel'],
      rows: [
        ['employees', 'department_id, manager_id'],
        ['departments', 'department_id, manager_id'],
      ],
    },
    query: `SELECT e.last_name, d.department_name
FROM employees e
NATURAL JOIN departments d;`,
    question: 'Apa yang sebenarnya dicocokkan oleh `NATURAL JOIN` di atas?',
    options: [
      'Hanya mencocokkan `e.department_id = d.department_id`',
      'Mencocokkan `e.department_id = d.department_id` DAN `e.manager_id = d.manager_id`, sehingga pegawai yang atasannya bukan manajer departemennya hilang!',
      'Menghasilkan perkalian Kartesius (CROSS JOIN)',
      'Error karena kolom ambigu',
    ],
    correctIndex: 1,
    explanation:
      'NATURAL JOIN otomatis menggabungkan SEMUA kolom yang bernama sama (`department_id` DAN `manager_id`). Di slide P21, dari 106 baris yang seharusnya muncul, NATURAL JOIN hanya meloloskan 32 baris!',
  },
  {
    id: 'pred-6',
    title: 'Memahami Subquery `< ANY` vs `< ALL`',
    dataset: 'hr',
    difficulty: 'Menengah',
    snippet: {
      caption: 'Hasil subquery gaji pegawai IT_PROG',
      headers: ['Subquery: SELECT salary FROM employees WHERE job_id = \'IT_PROG\''],
      rows: [['9000'], ['6000'], ['4800'], ['4800'], ['4200']],
    },
    query: `-- Bandingkan dua syarat ini:
A) WHERE salary < ANY (9000, 6000, 4800, 4200)
B) WHERE salary < ALL (9000, 6000, 4800, 4200)`,
    question: 'Pegawai non-IT_PROG dengan gaji 5000 akan lolos syarat yang mana?',
    options: [
      'Lolos A dan B',
      'Lolos A saja (karena 5000 < 9000), TIDAK lolos B (karena 5000 tidak lebih kecil dari 4200)',
      'Lolos B saja',
      'Tidak lolos keduanya',
    ],
    correctIndex: 1,
    explanation:
      '`< ANY` berarti lebih kecil dari setidaknya satu nilai (alias lebih kecil dari nilai MAX = 9000). `< ALL` berarti lebih kecil dari SEMUA nilai (alias lebih kecil dari nilai MIN = 4200). Jadi 5000 lolos A, gagal B.',
  },
];

// Arah 2: Kasus / Output Target -> Tulis Query SQL nyata (Auto-Graded dengan sql.js)
export const WRITE_CHALLENGES = [
  {
    id: 'write-hr-1',
    dataset: 'hr',
    title: '1. Saring Rentang Gaji & Urutkan (HR)',
    difficulty: 'Mudah',
    topic: 'SELECT, WHERE, BETWEEN, ORDER BY',
    prompt:
      'Tampilkan `last_name` dan `salary` dari tabel `employees` untuk pegawai dengan gaji antara 2500 sampai 3500 (inklusif). Urutkan dari `salary` terbesar ke terkecil, lalu `last_name` A–Z.',
    hint: 'Gunakan `BETWEEN 2500 AND 3500` dan `ORDER BY salary DESC, last_name ASC`.',
    ordered: true,
    starterSql: `SELECT last_name, salary\nFROM employees\nWHERE ...\nORDER BY ...;`,
    solutionSql: `SELECT last_name, salary
FROM employees
WHERE salary BETWEEN 2500 AND 3500
ORDER BY salary DESC, last_name ASC;`,
  },
  {
    id: 'write-hr-2',
    dataset: 'hr',
    title: '2. Pola Nama LIKE & NULL Check (HR)',
    difficulty: 'Mudah',
    topic: 'LIKE, IS NULL, ORDER BY',
    prompt:
      'Tampilkan `last_name` dan `job_id` pegawai yang huruf KEDUA pada `last_name`-nya adalah huruf `o` (contoh: Kochhar, Lorentz, Popp) dan `commission_pct`-nya kosong (`NULL`). Urutkan berdasarkan `last_name` A–Z.',
    hint: "Gunakan `last_name LIKE '_o%'` dan `commission_pct IS NULL`.",
    ordered: true,
    starterSql: `SELECT last_name, job_id\nFROM employees\nWHERE ...;`,
    solutionSql: `SELECT last_name, job_id
FROM employees
WHERE last_name LIKE '_o%'
  AND commission_pct IS NULL
ORDER BY last_name ASC;`,
  },
  {
    id: 'write-hr-3',
    dataset: 'hr',
    title: '3. Agregasi, GROUP BY & HAVING (HR)',
    difficulty: 'Menengah',
    topic: 'GROUP BY, MAX, HAVING',
    prompt:
      'Tampilkan `department_id` dan gaji tertinggi (`MAX(salary)`) untuk setiap departemen yang memiliki gaji tertinggi LEBIH DARI 10000 (abaikan baris tanpa `department_id`). Urutkan berdasarkan `department_id` ASC.',
    hint: 'Filter `department_id IS NOT NULL` di WHERE, kelompokkan dengan `GROUP BY department_id`, lalu saring agregat dengan `HAVING MAX(salary) > 10000`.',
    ordered: true,
    starterSql: `SELECT department_id, MAX(salary)\nFROM employees\nWHERE ...\nGROUP BY ...\nHAVING ...\nORDER BY department_id ASC;`,
    solutionSql: `SELECT department_id, MAX(salary)
FROM employees
WHERE department_id IS NOT NULL
GROUP BY department_id
HAVING MAX(salary) > 10000
ORDER BY department_id ASC;`,
  },
  {
    id: 'write-hr-4',
    dataset: 'hr',
    title: '4. LEFT JOIN Mencari Departemen Kosong (HR)',
    difficulty: 'Menengah',
    topic: 'LEFT JOIN, IS NULL',
    prompt:
      'Cari `department_id` dan `department_name` dari tabel `departments` yang BELUM memiliki satu pun pegawai di tabel `employees` (petunjuk: seperti Treasury!).',
    hint: 'Mulai dari `departments d LEFT JOIN employees e ON d.department_id = e.department_id`, lalu saring `WHERE e.employee_id IS NULL`.',
    ordered: false,
    starterSql: `SELECT d.department_id, d.department_name\nFROM departments d\nLEFT JOIN employees e ON ...\nWHERE ...;`,
    solutionSql: `SELECT d.department_id, d.department_name
FROM departments d
LEFT JOIN employees e ON d.department_id = e.department_id
WHERE e.employee_id IS NULL;`,
  },
  {
    id: 'write-hr-5',
    dataset: 'hr',
    title: '5. JOIN Tiga Tabel: Pegawai → Departemen → Kota (HR)',
    difficulty: 'Menengah',
    topic: 'Multi-Table JOIN',
    prompt:
      'Tampilkan `last_name`, `department_name`, dan `city` untuk semua pegawai yang bekerja di kota `Seattle`. Urutkan berdasarkan `last_name` ASC.',
    hint: 'Hubungkan `employees e` → `departments d` (via `department_id`) → `locations l` (via `location_id`), lalu `WHERE l.city = \'Seattle\'`.',
    ordered: true,
    starterSql: `SELECT e.last_name, d.department_name, l.city\nFROM employees e\nJOIN departments d ON ...\nJOIN locations l ON ...\nWHERE ...;`,
    solutionSql: `SELECT e.last_name, d.department_name, l.city
FROM employees e
JOIN departments d ON e.department_id = d.department_id
JOIN locations l ON d.location_id = l.location_id
WHERE l.city = 'Seattle'
ORDER BY e.last_name ASC;`,
  },
  {
    id: 'write-hr-6',
    dataset: 'hr',
    title: '6. Latihan Pamungkas P21: Gaji Terendah Tiap Departemen (HR)',
    difficulty: 'Sulit',
    topic: 'JOIN + Tuple Subquery + GROUP BY + ORDER BY',
    prompt:
      'Tampilkan `last_name`, `salary`, dan `department_name` dari pegawai yang memiliki gaji TERENDAH di masing-masing departemennya (waspadai jebakan Ernst!). Urutkan dari `salary` terbesar ke terkecil, lalu `last_name` A–Z.',
    hint: 'Gunakan `WHERE (e.department_id, e.salary) IN (SELECT department_id, MIN(salary) FROM employees GROUP BY department_id)`.',
    ordered: true,
    starterSql: `SELECT e.last_name, e.salary, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nWHERE (e.department_id, e.salary) IN (\n  ...\n)\nORDER BY e.salary DESC, e.last_name ASC;`,
    solutionSql: `SELECT e.last_name, e.salary, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE (e.department_id, e.salary) IN (
  SELECT department_id, MIN(salary)
  FROM employees
  GROUP BY department_id
)
ORDER BY e.salary DESC, e.last_name ASC;`,
  },
  {
    id: 'write-autorent-1',
    dataset: 'autorent',
    title: '7. Pelanggan Belum Pernah Menyewa (AutoRent)',
    difficulty: 'Menengah',
    topic: 'LEFT JOIN, IS NULL (AutoRent)',
    prompt:
      'Pada database `AutoRent`, tampilkan `pelanggan_id` dan `nama_lengkap` dari pelanggan yang BELUM pernah melakukan transaksi sewa. Urutkan berdasarkan `pelanggan_id` ASC.',
    hint: 'Gunakan `pelanggan p LEFT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id WHERE t.transaksi_id IS NULL`.',
    ordered: true,
    starterSql: `SELECT p.pelanggan_id, p.nama_lengkap\nFROM pelanggan p\nLEFT JOIN transaksi_sewa t ON ...\nWHERE ...\nORDER BY p.pelanggan_id ASC;`,
    solutionSql: `SELECT p.pelanggan_id, p.nama_lengkap
FROM pelanggan p
LEFT JOIN transaksi_sewa t ON p.pelanggan_id = t.pelanggan_id
WHERE t.transaksi_id IS NULL
ORDER BY p.pelanggan_id ASC;`,
  },
  {
    id: 'write-pustaka-1',
    dataset: 'pustaka',
    title: '8. Total Denda per Anggota (PustakaUII)',
    difficulty: 'Menengah',
    topic: 'Multi-JOIN, SUM, GROUP BY, HAVING (PustakaUII)',
    prompt:
      'Pada database `PustakaUII`, tampilkan `nama` anggota dan total denda (`SUM(dp.denda)`) untuk anggota yang total dendanya LEBIH DARI 0.',
    hint: 'JOIN `anggota a` → `peminjaman p` → `detail_peminjaman dp`, lalu `GROUP BY a.anggota_id, a.nama HAVING SUM(dp.denda) > 0`.',
    ordered: false,
    starterSql: `SELECT a.nama, SUM(dp.denda) AS total_denda\nFROM anggota a\nJOIN peminjaman p ON ...\nJOIN detail_peminjaman dp ON ...\nGROUP BY a.anggota_id, a.nama\nHAVING ...;`,
    solutionSql: `SELECT a.nama, SUM(dp.denda) AS total_denda
FROM anggota a
JOIN peminjaman p ON a.anggota_id = p.anggota_id
JOIN detail_peminjaman dp ON p.pinjam_id = dp.pinjam_id
GROUP BY a.anggota_id, a.nama
HAVING SUM(dp.denda) > 0;`,
  },
];
