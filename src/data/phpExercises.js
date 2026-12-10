export const PHP_LESSON_EXERCISES = {
  // =========================================================================
  // P23 — PHP MODERN: DASAR SISI SERVER
  // =========================================================================
  'p23-1': {
    topicKey: 'php_basics',
    practice: {
      type: 'php_code',
      title: 'Praktek: Kutip Ganda, Kutip Tunggal & Operator Titik (.)',
      prompt:
        'Buat variabel `$nama = "Ayu";` dan `$prodi = "Informatika";`. Cetak persis teks `Halo Ayu dari Informatika` menggunakan `echo` (boleh memakai interpolasi kutip ganda `"..."` atau penggabungan titik `.`).',
      starterCode: `<?php
$nama = "Ayu";
$prodi = "Informatika";

// Cetak: Halo Ayu dari Informatika
echo '...';`,
      solutionCode: `<?php
$nama = "Ayu";
$prodi = "Informatika";

echo "Halo $nama dari $prodi";`,
      hints: [
        'Kutip tunggal (\'...\') tidak mengganti variabel $nama dengan nilainya — ubah ke kutip ganda ("...") atau gabung dengan titik (.).',
        'Contoh paling ringkas: echo "Halo $nama dari $prodi";',
      ],
      requiredPatterns: [
        { pattern: '\\$nama', label: 'Menggunakan variabel $nama' },
        { pattern: '\\$prodi', label: 'Menggunakan variabel $prodi' },
        { pattern: '\\becho\\b|\\bprint\\b', label: 'Mencetak hasil dengan echo/print' },
      ],
      testCases: [
        {
          label: 'Output persis "Halo Ayu dari Informatika"',
          expectOutput: 'Halo Ayu dari Informatika',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p23-1-a',
          question:
            'Saat Anda membuka http://localhost/profil.php lalu klik kanan → View Page Source di browser, apa yang terlihat?',
          options: [
            'Seluruh kode <?php ... ?> beserta variabel password di dalamnya',
            'Hanya hasil HTML yang dikirim server — kode PHP aslinya tidak ikut terkirim',
            'Pesan error karena browser tidak bisa membaca file .php',
            'Teks mentah <?php echo ... ?>',
          ],
          correctIndex: 1,
          explanation:
            'PHP dijalankan di server; browser hanya menerima HTML keluaran sehingga kode sumber PHP tetap tersembunyi di server.',
        },
        {
          id: 'me-p23-1-b',
          question: 'Manakah pernyataan yang BENAR mengenai kepekaan huruf besar/kecil di PHP?',
          options: [
            'Kata kunci `ECHO` error, tapi variabel `$nama` dan `$NAMA` dianggap sama',
            'Kata kunci `echo`/`ECHO` sama saja, tetapi variabel `$nama` dan `$NAMA` adalah dua variabel berbeda',
            'Keduanya tidak peka huruf besar/kecil',
            'Keduanya wajib huruf kapital',
          ],
          correctIndex: 1,
          explanation:
            'Keyword/fungsi PHP bersifat case-insensitive, sedangkan nama variabel ($) bersifat case-sensitive.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P23-1: Gabung Variabel & Teks',
        prompt:
          'Diberikan `$matkul = "PABW";` dan `$sks = 3;`. Cetak persis teks `PABW (3 SKS)` menggunakan `echo`.',
        starterCode: `<?php
$matkul = "PABW";
$sks = 3;

`,
        solutionCode: `<?php
$matkul = "PABW";
$sks = 3;
echo "$matkul ($sks SKS)";`,
        requiredPatterns: [
          { pattern: '\\$matkul', label: 'Memakai variabel $matkul' },
          { pattern: '\\$sks', label: 'Memakai variabel $sks' },
        ],
        testCases: [
          {
            label: 'Output persis "PABW (3 SKS)"',
            expectOutput: 'PABW (3 SKS)',
          },
        ],
      },
    },
  },

  'p23-2': {
    topicKey: 'php_basics',
    practice: {
      type: 'php_code',
      title: 'Praktek: Operator ?? dan Perbandingan Ketat ===',
      prompt:
        'Ambil `$role = $_GET["role"] ?? "tamu";`. Jika `$role === "admin"`, cetak `Akses Penuh`. Selain itu cetak `Akses Terbatas: ` diikuti nilai `$role`.',
      starterCode: `<?php
$role = $_GET["role"] ?? ...;

if (...) {
  echo "Akses Penuh";
} else {
  echo "Akses Terbatas: $role";
}`,
      solutionCode: `<?php
$role = $_GET["role"] ?? "tamu";

if ($role === "admin") {
  echo "Akses Penuh";
} else {
  echo "Akses Terbatas: $role";
}`,
      hints: [
        'Isi nilai cadangan setelah ?? dengan "tamu".',
        'Gunakan perbandingan ketat `===`: if ($role === "admin").',
      ],
      requiredPatterns: [
        { pattern: '\\?\\?', label: 'Memakai operator null coalescing (??)' },
        { pattern: '===', label: 'Memakai perbandingan ketat (===)' },
      ],
      testCases: [
        {
          label: 'Tanpa parameter ?role → default "tamu"',
          env: { _GET: {} },
          expectOutput: 'Akses Terbatas: tamu',
        },
        {
          label: 'Dengan ?role=admin → "Akses Penuh"',
          env: { _GET: { role: 'admin' } },
          expectOutput: 'Akses Penuh',
        },
        {
          label: 'Dengan ?role=mahasiswa → "Akses Terbatas: mahasiswa"',
          env: { _GET: { role: 'mahasiswa' } },
          expectOutput: 'Akses Terbatas: mahasiswa',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p23-2-a',
          question: 'Manakah hasil yang BENAR dari perbandingan `"7" == 7` dan `"7" === 7` di PHP?',
          options: [
            'Keduanya true',
            '`"7" == 7` bernilai true, sedangkan `"7" === 7` bernilai false',
            '`"7" == 7` bernilai false, sedangkan `"7" === 7` bernilai true',
            'Keduanya menghasilkan TypeError',
          ],
          correctIndex: 1,
          explanation:
            '`==` menyamakan tipe data secara longgar, sedangkan `===` menuntut nilai dan tipe data sama persis.',
        },
        {
          id: 'me-p23-2-b',
          question: 'Fungsi bawaan PHP apa yang paling tepat untuk menampilkan tipe data sekaligus isi sebuah variabel saat debugging?',
          options: ['echo()', 'var_dump()', 'count()', 'trim()'],
          correctIndex: 1,
          explanation:
            'var_dump() mencetak tipe, panjang/ukuran, dan isi variabel (misalnya string(4) "Halo" atau int(42)).',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P23-2: Filter Nilai Lulus dengan foreach',
        prompt:
          'Diberikan array `$nilai = [60, 85, 70, 92];`. Hitung berapa banyak nilai yang `>= 75` memakai `foreach`, lalu cetak angkanya saja dengan `echo`.',
        starterCode: `<?php
$nilai = [60, 85, 70, 92];
$lulus = 0;

foreach ($nilai as $n) {
  // tambahkan $lulus jika $n >= 75
}

echo $lulus;`,
        solutionCode: `<?php
$nilai = [60, 85, 70, 92];
$lulus = 0;

foreach ($nilai as $n) {
  if ($n >= 75) {
    $lulus++;
  }
}

echo $lulus;`,
        requiredPatterns: [
          { pattern: '\\bforeach\\b', label: 'Menggunakan perulangan foreach' },
        ],
        testCases: [
          {
            label: 'Menghitung 2 nilai yang >= 75 (85 dan 92)',
            expectOutput: '2',
          },
        ],
      },
    },
  },

  'p23-3': {
    topicKey: 'php_modern',
    practice: {
      type: 'php_code',
      title: 'Praktek: Fungsi Bertipe + strict_types + Ekspresi match (PHP 8)',
      prompt:
        'Aktifkan `declare(strict_types=1);` di baris pertama. Buat fungsi `labelStatus(string $status): string` yang memakai `match ($status)`: `"lulus"` → `"Diterima"`, `"proses"` atau `"menunggu"` → `"Diproses"`, dan `default` → `"Lainnya"`. Lalu cetak `labelStatus($_GET["s"] ?? "proses")`.',
      starterCode: `<?php
declare(strict_types=1);

function labelStatus(string $status): string {
  return match ($status) {
    "lulus" => "Diterima",
    // lengkapi cabang "proses", "menunggu" dan default
  };
}

echo labelStatus($_GET["s"] ?? "proses");`,
      solutionCode: `<?php
declare(strict_types=1);

function labelStatus(string $status): string {
  return match ($status) {
    "lulus" => "Diterima",
    "proses", "menunggu" => "Diproses",
    default => "Lainnya",
  };
}

echo labelStatus($_GET["s"] ?? "proses");`,
      hints: [
        'Di match PHP 8, dua kondisi bisa digabung koma dalam satu cabang: `"proses", "menunggu" => "Diproses",`.',
        'Jangan lupa cabang `default => "Lainnya",` dan titik koma `;` di akhir blok `match (...) { ... };`.',
      ],
      requiredPatterns: [
        { pattern: 'declare\\s*\\(\\s*strict_types\\s*=\\s*1\\s*\\)', label: 'Mengaktifkan declare(strict_types=1)' },
        { pattern: '\\bmatch\\s*\\(', label: 'Menggunakan ekspresi match (PHP 8)' },
      ],
      testCases: [
        {
          label: 'Status "lulus" → "Diterima"',
          env: { _GET: { s: 'lulus' } },
          expectOutput: 'Diterima',
        },
        {
          label: 'Status "menunggu" → "Diproses"',
          env: { _GET: { s: 'menunggu' } },
          expectOutput: 'Diproses',
        },
        {
          label: 'Status lain ("batal") → "Lainnya"',
          env: { _GET: { s: 'batal' } },
          expectOutput: 'Lainnya',
        },
        {
          label: 'Uji strict_types=1: mengirim angka 123 ke string harus memicu TypeError',
          env: { _GET: { s: 'lulus' } },
          appendCode: 'labelStatus(123);',
          expectError: true,
          errorIncludes: 'TypeError',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p23-3-a',
          question:
            'Ketika `declare(strict_types=1);` aktif dan ada fungsi `function kali(int $a, int $b): int`, apa yang terjadi saat dipanggil `kali("4", 2)`?',
          options: [
            'PHP otomatis mengubah "4" menjadi 4 dan mengembalikan 8',
            'PHP melempar TypeError karena "4" bertipe string bukan int',
            'Mengembalikan "42"',
            'Mengembalikan null tanpa error',
          ],
          correctIndex: 1,
          explanation:
            'Mode strict_types=1 menonaktifkan konversi tipe otomatis sehingga string "4" untuk parameter int langsung ditolak dengan TypeError.',
        },
        {
          id: 'me-p23-3-b',
          question:
            'Untuk fungsi `function sapa(string $nama, string $salam = "Halo", int $umur = 20)`, pemanggilan PHP 8 Named Arguments yang benar untuk hanya mengisi nama dan umur adalah...',
          options: [
            'sapa(nama: "Budi", umur: 21)',
            'sapa($nama = "Budi", $umur = 21)',
            'sapa("Budi", 21)',
            'sapa(nama => "Budi", umur => 21)',
          ],
          correctIndex: 0,
          explanation:
            'Named arguments ditulis dengan titik dua `namaParam: nilai` tanpa tanda $, sehingga parameter default di tengah bisa dilewati dengan aman.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P23-3: Fungsi Luas Bertipe Ketat',
        prompt:
          'Aktifkan `declare(strict_types=1);`. Buat fungsi `luas(int $p, int $l): int` yang mengembalikan `$p * $l`, lalu panggil dengan named arguments `echo luas(l: 4, p: 6);`.',
        starterCode: `<?php
declare(strict_types=1);

function luas(int $p, int $l): int {
  // kembalikan hasil perkalian
}

echo luas(...);`,
        solutionCode: `<?php
declare(strict_types=1);

function luas(int $p, int $l): int {
  return $p * $l;
}

echo luas(l: 4, p: 6);`,
        requiredPatterns: [
          { pattern: 'declare\\s*\\(\\s*strict_types\\s*=\\s*1\\s*\\)', label: 'strict_types=1 aktif' },
          { pattern: 'l\\s*:\\s*4', label: 'Memakai named argument l: 4' },
          { pattern: 'p\\s*:\\s*6', label: 'Memakai named argument p: 6' },
        ],
        testCases: [
          {
            label: 'Hasil luas(l: 4, p: 6) adalah 24',
            expectOutput: '24',
          },
          {
            label: 'strict_types menolak string luas("6", 4)',
            appendCode: 'luas("6", 4);',
            expectError: true,
            errorIncludes: 'TypeError',
          },
        ],
      },
    },
  },

  'p23-4': {
    topicKey: 'php_modern',
    practice: {
      type: 'security_audit',
      title: 'Praktek: Audit Konfigurasi config.php & Keamanan .env',
      prompt:
        'Perhatikan potongan file proyek PHP berikut. Klik 2 baris yang bermasalah (satu soal kesalahan memakai include untuk file wajib, satu soal kebocoran rahasia .env), lalu pilih perbaikan yang tepat.',
      codeLines: [
        '<?php',
        'include "config.php"; // file koneksi database wajib',
        '$env = parse_ini_file(__DIR__ . "/.env", false, INI_SCANNER_RAW);',
        'echo "Debug DB Pass: " . $env["DB_PASS"];',
        '$nama = $_GET["nama"] ?? "tamu";',
        'echo htmlspecialchars($nama, ENT_QUOTES);',
      ],
      vulnerableLines: [2, 4],
      fixQuestion: 'Perbaikan mana yang paling tepat untuk kedua masalah di atas?',
      fixOptions: [
        'Ganti baris 2 menjadi `require_once __DIR__ . "/config.php";`, hapus baris 4 agar DB_PASS tidak pernah dicetak, dan pastikan `.env` ada di `.gitignore` + diblokir `.htaccess`.',
        'Cukup bungkus `$env["DB_PASS"]` dengan `htmlspecialchars()` agar aman dicetak ke browser.',
        'Ubah `.env` menjadi `.env.php` lalu unggah ke GitHub agar tim mudah mengunduh.',
        'Biarkan `include` karena tidak berpengaruh pada koneksi database.',
      ],
      correctFixIndex: 0,
      hints: [
        'Lihat baris 2: file koneksi DB itu WAJIB ada — apakah cocok pakai `include` yang cuma memberi Warning?',
        'Lihat baris 4: rahasia seperti `DB_PASS` tidak boleh pernah di-echo ke output browser.',
      ],
      explanation:
        'File wajib (config/DB) harus dimuat dengan `require_once` agar aplikasi langsung berhenti bila hilang, dan nilai rahasia seperti `DB_PASS` tidak boleh pernah ditampilkan ke browser maupun diunggah ke Git.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p23-4-a',
          question: 'Apa perbedaan utama perilaku `include` dan `require` saat file yang dipanggil tidak ditemukan?',
          options: [
            '`include` langsung menghentikan skrip; `require` tetap melanjutkan skrip',
            '`include` memunculkan Warning dan skrip tetap jalan; `require` memunculkan Fatal Error dan menghentikan skrip',
            'Keduanya sama persis di PHP 8',
            '`require` hanya bisa memuat file HTML',
          ],
          correctIndex: 1,
          explanation:
            '`include` cocok untuk elemen opsional seperti header/footer; `require` wajib dipakai untuk config, DB, dan autentikasi.',
        },
        {
          id: 'me-p23-4-b',
          question: 'File manakah yang BOLEH diunggah ke repositori Git publik?',
          options: [
            '.env yang berisi DB_PASS asli produksi',
            '.env.example yang hanya berisi nama kunci tanpa rahasia asli',
            'Keduanya wajib diunggah agar aplikasi berjalan',
            'Tidak satu pun — password sebaiknya ditulis langsung di index.php',
          ],
          correctIndex: 1,
          explanation:
            '`.env` wajib masuk `.gitignore`, sedangkan `.env.example` (template kosong) diunggah sebagai panduan variabel yang dibutuhkan.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P23-4: Baca $_GET & Escape Keluaran',
        prompt:
          'Baca parameter `$_GET["nama"]` dengan nilai bawaan `"Tamu"` menggunakan `??`, lalu cetak `<p>Halo, ...</p>` dengan isi nama yang sudah diamankan memakai `htmlspecialchars(..., ENT_QUOTES)`.',
        starterCode: `<?php
$nama = ...;
echo "<p>Halo, " . ... . "</p>";`,
        solutionCode: `<?php
$nama = $_GET["nama"] ?? "Tamu";
echo "<p>Halo, " . htmlspecialchars($nama, ENT_QUOTES) . "</p>";`,
        requiredPatterns: [
          { pattern: '\\$_GET\\s*\\[', label: 'Membaca $_GET' },
          { pattern: '\\?\\?', label: 'Memakai operator ?? untuk default' },
          { pattern: 'htmlspecialchars\\s*\\(', label: 'Melakukan escape dengan htmlspecialchars()' },
        ],
        testCases: [
          {
            label: 'Tanpa parameter → "<p>Halo, Tamu</p>"',
            env: { _GET: {} },
            expectOutput: '<p>Halo, Tamu</p>',
          },
          {
            label: 'Payload <b>Budi</b> harus ter-escape menjadi &lt;b&gt;Budi&lt;/b&gt;',
            env: { _GET: { nama: '<b>Budi</b>' } },
            expectOutput: '<p>Halo, &lt;b&gt;Budi&lt;/b&gt;</p>',
          },
        ],
      },
    },
  },

  // =========================================================================
  // P24 — FORM, SESI, AUTENTIKASI & KEAMANAN DASAR
  // =========================================================================
  'p24-1': {
    topicKey: 'php_form_session',
    practice: {
      type: 'php_code',
      title: 'Praktek: Pola Satu Berkas Dua Tugas (GET vs POST)',
      prompt:
        'Jika `$_SERVER["REQUEST_METHOD"] === "POST"`, baca `$nama = trim($_POST["nama"] ?? "");`. Bila `$nama === ""`, cetak `Nama kosong`, selain itu cetak `Tersimpan: ` diikuti `$nama`. Jika metodenya bukan POST, cetak `Tampilkan Form`.',
      starterCode: `<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $nama = trim($_POST["nama"] ?? "");
  // cek apakah $nama kosong atau berisi
} else {
  echo "Tampilkan Form";
}`,
      solutionCode: `<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $nama = trim($_POST["nama"] ?? "");
  if ($nama === "") {
    echo "Nama kosong";
  } else {
    echo "Tersimpan: $nama";
  }
} else {
  echo "Tampilkan Form";
}`,
      hints: [
        'Gunakan `if ($nama === "") { echo "Nama kosong"; } else { echo "Tersimpan: $nama"; }` di dalam blok POST.',
        'Fungsi `trim()` otomatis mengubah input berisi spasi saja `"   "` menjadi `""`.',
      ],
      requiredPatterns: [
        { pattern: 'REQUEST_METHOD', label: 'Mengecek $_SERVER["REQUEST_METHOD"]' },
        { pattern: 'trim\\s*\\(', label: 'Membersihkan spasi dengan trim()' },
      ],
      testCases: [
        {
          label: 'Request GET → mencetak "Tampilkan Form"',
          env: { _SERVER: { REQUEST_METHOD: 'GET' } },
          expectOutput: 'Tampilkan Form',
        },
        {
          label: 'Request POST dengan nama berisi spasi saja → "Nama kosong"',
          env: { _SERVER: { REQUEST_METHOD: 'POST' }, _POST: { nama: '   ' } },
          expectOutput: 'Nama kosong',
        },
        {
          label: 'Request POST dengan nama "  Raka  " → "Tersimpan: Raka"',
          env: { _SERVER: { REQUEST_METHOD: 'POST' }, _POST: { nama: '  Raka  ' } },
          expectOutput: 'Tersimpan: Raka',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p24-1-a',
          question: 'Fitur mana yang PALING TEPAT memakai method GET daripada POST?',
          options: [
            'Form login username dan password',
            'Tombol hapus data mahasiswa',
            'Kotak pencarian & filter katalog buku agar hasil bisa di-bookmark',
            'Form ganti password akun',
          ],
          correctIndex: 2,
          explanation:
            'GET dipakai untuk operasi baca/pencarian/filter yang aman diulang dan bisa dibagikan lewat URL; operasi ubah data/login wajib POST.',
        },
        {
          id: 'me-p24-1-b',
          question: 'Apa yang dikirim browser ke PHP bila sebuah `<input type="checkbox" name="ingat" value="1">` TIDAK dicentang?',
          options: [
            '$_POST["ingat"] berisi "0"',
            '$_POST["ingat"] berisi false',
            'Kunci "ingat" sama sekali tidak dikirim ke $_POST',
            'Browser menolak mengirim form',
          ],
          correctIndex: 2,
          explanation:
            'Checkbox yang tidak dicentang tidak ikut terkirim dalam request HTTP, sehingga perlu dicek dengan isset() atau ??.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P24-1: Cast ID Integer & Cek Checkbox',
        prompt:
          'Baca `$id = (int) ($_GET["id"] ?? 0);` dan `$setuju = isset($_POST["setuju"]) ? "Ya" : "Tidak";`. Cetak persis `ID:$id|Setuju:$setuju`.',
        starterCode: `<?php
$id = ...;
$setuju = ...;
echo "ID:$id|Setuju:$setuju";`,
        solutionCode: `<?php
$id = (int) ($_GET["id"] ?? 0);
$setuju = isset($_POST["setuju"]) ? "Ya" : "Tidak";
echo "ID:$id|Setuju:$setuju";`,
        requiredPatterns: [
          { pattern: '\\(int\\)', label: 'Melakukan type cast (int)' },
          { pattern: 'isset\\s*\\(', label: 'Mengecek checkbox dengan isset()' },
        ],
        testCases: [
          {
            label: 'id="42" & checkbox dicentang → "ID:42|Setuju:Ya"',
            env: { _GET: { id: '42' }, _POST: { setuju: '1' } },
            expectOutput: 'ID:42|Setuju:Ya',
          },
          {
            label: 'id="abc" & checkbox kosong → "ID:0|Setuju:Tidak"',
            env: { _GET: { id: 'abc' }, _POST: {} },
            expectOutput: 'ID:0|Setuju:Tidak',
          },
        ],
      },
    },
  },

  'p24-2': {
    topicKey: 'php_form_session',
    practice: {
      type: 'php_code',
      title: 'Praktek: Validasi Email (filter_var) + Escape Anti-XSS',
      prompt:
        'Ambil `$email = trim($_POST["email"] ?? "");` dan `$catatan = trim($_POST["catatan"] ?? "");`. Validasi `$email` dengan `filter_var($email, FILTER_VALIDATE_EMAIL) === false` → cetak `Email salah`. Jika valid, cetak `OK: ` diikuti `$catatan` yang sudah di-escape memakai `htmlspecialchars($catatan, ENT_QUOTES)`.',
      starterCode: `<?php
$email = trim($_POST["email"] ?? "");
$catatan = trim($_POST["catatan"] ?? "");

if (filter_var($email, ...) === false) {
  echo "Email salah";
} else {
  echo "OK: " . ...;
}`,
      solutionCode: `<?php
$email = trim($_POST["email"] ?? "");
$catatan = trim($_POST["catatan"] ?? "");

if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
  echo "Email salah";
} else {
  echo "OK: " . htmlspecialchars($catatan, ENT_QUOTES);
}`,
      hints: [
        'Gunakan konstanta `FILTER_VALIDATE_EMAIL` pada argumen kedua `filter_var()`.',
        'Di cabang else, bungkus `$catatan` dengan `htmlspecialchars($catatan, ENT_QUOTES)`.',
      ],
      requiredPatterns: [
        { pattern: 'filter_var\\s*\\(', label: 'Menggunakan filter_var()' },
        { pattern: 'FILTER_VALIDATE_EMAIL', label: 'Memakai FILTER_VALIDATE_EMAIL' },
        { pattern: 'htmlspecialchars\\s*\\(', label: 'Melakukan escape dengan htmlspecialchars()' },
      ],
      testCases: [
        {
          label: 'Email tidak valid ("budi-at-mail") → "Email salah"',
          env: { _POST: { email: 'budi-at-mail', catatan: 'Halo' } },
          expectOutput: 'Email salah',
        },
        {
          label: 'Email valid + catatan XSS → karakter <script> ter-escape aman',
          env: { _POST: { email: 'ayu@uii.ac.id', catatan: '<script>alert(1)</script>' } },
          expectOutput: 'OK: &lt;script&gt;alert(1)&lt;/script&gt;',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p24-2-a',
          question: 'Mengapa atribut HTML `required` dan `type="email"` tidak cukup sebagai satu-satunya validasi?',
          options: [
            'Karena browser modern sudah menghapus atribut required',
            'Karena pengguna atau penyerang dapat mengubah HTML di DevTools atau mengirim HTTP request langsung tanpa browser',
            'Karena PHP tidak bisa membaca input yang memiliki atribut required',
            'Karena type="email" hanya berfungsi di method GET',
          ],
          correctIndex: 1,
          explanation:
            'Validasi sisi klien hanya untuk kenyamanan UX; validasi di server (PHP) adalah garis pertahanan yang wajib.',
        },
        {
          id: 'me-p24-2-b',
          question: 'Serangan XSS (Cross-Site Scripting) dalam OWASP Top 10:2025 termasuk kategori...',
          options: [
            'A02 Security Misconfiguration',
            'A04 Cryptographic Failures',
            'A05 Injection',
            'A07 Authentication Failures',
          ],
          correctIndex: 2,
          explanation:
            'Baik XSS maupun SQL Injection termasuk dalam kategori A05: Injection pada OWASP Top 10:2025.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P24-2: Validasi Bilangan Bulat & Escape',
        prompt:
          'Validasi `$jumlah = trim($_POST["jumlah"] ?? "");` dengan `FILTER_VALIDATE_INT`. Jika `=== false`, cetak `Bukan angka`. Jika valid, cetak `Jumlah: ` diikuti hasil `htmlspecialchars($jumlah, ENT_QUOTES)`.',
        starterCode: `<?php
$jumlah = trim($_POST["jumlah"] ?? "");

`,
        solutionCode: `<?php
$jumlah = trim($_POST["jumlah"] ?? "");
if (filter_var($jumlah, FILTER_VALIDATE_INT) === false) {
  echo "Bukan angka";
} else {
  echo "Jumlah: " . htmlspecialchars($jumlah, ENT_QUOTES);
}`,
        requiredPatterns: [
          { pattern: 'FILTER_VALIDATE_INT', label: 'Memakai FILTER_VALIDATE_INT' },
        ],
        testCases: [
          {
            label: 'Input "12a" → "Bukan angka"',
            env: { _POST: { jumlah: '12a' } },
            expectOutput: 'Bukan angka',
          },
          {
            label: 'Input "25" → "Jumlah: 25"',
            env: { _POST: { jumlah: '25' } },
            expectOutput: 'Jumlah: 25',
          },
        ],
      },
    },
  },

  'p24-3': {
    topicKey: 'php_security',
    practice: {
      type: 'security_audit',
      title: 'Praktek: Audit 3 Celah Klasik pada Skrip Login & Halaman Rahasia',
      prompt:
        'Skrip login berikut punya 3 celah keamanan serius (hashing lemah, lupa regenerate ID sesi, dan lupa exit setelah redirect). Klik tepat 3 baris yang bermasalah lalu pilih perbaikan yang benar.',
      codeLines: [
        '<?php',
        'session_start();',
        '$cocok = (md5($_POST["pass"]) === $user["password_hash"]);',
        'if (!$cocok) { header("Location: login.php"); }',
        '$_SESSION["user"] = $user["username"];',
        'echo "Selamat datang di panel admin!";',
      ],
      vulnerableLines: [3, 4, 5],
      fixQuestion: 'Kombinasi perbaikan mana yang membuat alur login ini aman sesuai standar PHP & OWASP?',
      fixOptions: [
        'Ganti `md5()` dengan `password_verify($_POST["pass"] ?? "", $user["password_hash"])`, tambahkan `exit;` setelah `header("Location: login.php");`, dan panggil `session_regenerate_id(true);` sebelum mengisi `$_SESSION["user"]`.',
        'Ganti `md5()` menjadi `sha1()`, sisanya sudah aman.',
        'Hapus `session_start()` lalu simpan username langsung di cookie biasa.',
        'Tambahkan `htmlspecialchars()` pada `$_POST["pass"]` sebelum `md5()`.',
      ],
      correctFixIndex: 0,
      hints: [
        'Baris 3 memakai `md5()` — fungsi hash cepat yang tidak aman untuk password.',
        'Baris 4 mengirim `header("Location: ...")` tapi lupa `exit;`, sehingga pengguna yang gagal login tetap lanjut ke baris 5 & 6!',
        'Baris 5 langsung menetapkan `$_SESSION["user"]` tanpa `session_regenerate_id(true);` dulu.',
      ],
      explanation:
        'Tiga aturan wajib autentikasi PHP: (1) verifikasi hash bcrypt/argon2 dengan `password_verify()`, (2) selalu ikuti `header("Location: ...")` dengan `exit;`, dan (3) panggil `session_regenerate_id(true)` saat login berhasil.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p24-3-a',
          question:
            'Saat login gagal, mengapa sebaiknya menampilkan pesan `"Username atau password salah"` daripada `"Username tidak ditemukan"`?',
          options: [
            'Karena pesannya lebih pendek untuk ditulis',
            'Mencegah username enumeration (penyerang tidak bisa menebak akun mana yang terdaftar)',
            'Karena PHP melarang menampilkan nama variabel di pesan error',
            'Supaya session tidak langsung hancur',
          ],
          correctIndex: 1,
          explanation:
            'Pesan error generik mencegah penyerang memetakan daftar email/username aktif di sistem.',
        },
        {
          id: 'me-p24-3-b',
          question:
            'Berapa panjang kolom database yang direkomendasikan PHP Manual untuk menyimpan hasil `password_hash(..., PASSWORD_DEFAULT)`?',
          options: [
            'VARCHAR(32) karena cukup untuk MD5',
            'VARCHAR(60) pas-pasan',
            'VARCHAR(255) agar siap bila algoritma default berubah di versi PHP mendatang',
            'INT(11)',
          ],
          correctIndex: 2,
          explanation:
            'Bcrypt saat ini 60 karakter, tetapi `PASSWORD_DEFAULT` bisa berganti algoritma di masa depan sehingga PHP Manual merekomendasikan `VARCHAR(255)`.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P24-3: Tulis Guard require_login() yang Aman',
        prompt:
          'Lengkapi blok proteksi halaman: jika `empty($_SESSION["user"])`, kirim `header("Location: login.php");` lalu panggil `exit;`. Jika sudah login, cetak `Halo ` diikuti `htmlspecialchars($_SESSION["user"], ENT_QUOTES)`.',
        starterCode: `<?php
if (empty($_SESSION["user"])) {
  // redirect ke login.php dan hentikan eksekusi
}

echo "Halo " . htmlspecialchars($_SESSION["user"], ENT_QUOTES);`,
        solutionCode: `<?php
if (empty($_SESSION["user"])) {
  header("Location: login.php");
  exit;
}

echo "Halo " . htmlspecialchars($_SESSION["user"], ENT_QUOTES);`,
        requiredPatterns: [
          { pattern: 'header\\s*\\(', label: 'Mengirim header Location' },
          { pattern: '\\b(exit|die)\\b', label: 'Memanggil exit setelah redirect' },
        ],
        testCases: [
          {
            label: 'Belum login → kirim Location: login.php, exit, dan TIDAK mencetak "Halo"',
            env: { _SESSION: {} },
            expectOutput: '',
            expectHeaderIncludes: 'Location: login.php',
            expectExited: true,
          },
          {
            label: 'Sudah login ("Budi") → mencetak "Halo Budi"',
            env: { _SESSION: { user: 'Budi' } },
            expectOutput: 'Halo Budi',
          },
        ],
      },
    },
  },

  'p24-4': {
    topicKey: 'php_security',
    practice: {
      type: 'php_code',
      title: 'Praktek: Verifikasi Token CSRF dengan hash_equals()',
      prompt:
        'Ambil `$token = $_POST["csrf"] ?? "";`. Bandingkan dengan `$_SESSION["csrf"] ?? ""` memakai `hash_equals()`. Jika TIDAK cocok, atur `http_response_code(403);` dan panggil `exit("CSRF ditolak");`. Jika cocok, cetak `Aksi aman diproses`.',
      starterCode: `<?php
$token = $_POST["csrf"] ?? "";
$sessionToken = $_SESSION["csrf"] ?? "";

if (!hash_equals(..., ...)) {
  // set status 403 dan exit
}

echo "Aksi aman diproses";`,
      solutionCode: `<?php
$token = $_POST["csrf"] ?? "";
$sessionToken = $_SESSION["csrf"] ?? "";

if (!hash_equals($sessionToken, $token)) {
  http_response_code(403);
  exit("CSRF ditolak");
}

echo "Aksi aman diproses";`,
      hints: [
        'Cek `!hash_equals($sessionToken, $token)`.',
        'Di dalam blok `if`, panggil `http_response_code(403);` lalu `exit("CSRF ditolak");`.',
      ],
      requiredPatterns: [
        { pattern: 'hash_equals\\s*\\(', label: 'Memakai hash_equals() (constant-time)' },
        { pattern: 'http_response_code\\s*\\(\\s*403\\s*\\)', label: 'Mengirim status 403 Forbidden' },
      ],
      testCases: [
        {
          label: 'Token salah → status 403 + exit("CSRF ditolak")',
          env: { _SESSION: { csrf: 'abc123token' }, _POST: { csrf: 'palsu' } },
          expectOutput: 'CSRF ditolak',
          expectStatusCode: 403,
          expectExited: true,
        },
        {
          label: 'Token cocok → status 200 + "Aksi aman diproses"',
          env: { _SESSION: { csrf: 'abc123token' }, _POST: { csrf: 'abc123token' } },
          expectOutput: 'Aksi aman diproses',
          expectStatusCode: 200,
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p24-4-a',
          question:
            'Mengapa tombol Logout sebaiknya berupa form POST dengan token CSRF, bukan tautan `<a href="logout.php">` biasa?',
          options: [
            'Karena tautan <a> tidak bisa menjalankan session_destroy()',
            'Karena halaman pihak ketiga bisa diam-diam memicu GET ke logout.php (Login/Logout CSRF) dan melanggar aturan bahwa aksi pengubah state harus POST + CSRF',
            'Karena browser memblokir semua link ke file PHP',
            'Supaya password ikut terkirim di body',
          ],
          correctIndex: 1,
          explanation:
            'Logout mengubah state sesi pengguna. Menggunakan POST + token CSRF mencegah situs eksternal memaksa pengguna logout diam-diam (mis. lewat tag <img src=".../logout.php">).',
        },
        {
          id: 'me-p24-4-b',
          question:
            'Penyerang memasukkan `zzz\' UNION SELECT id, username, password, role FROM users -- ` ke kotak pencarian mahasiswa yang rentan SQLi. Apa dampak utamanya?',
          options: [
            'Menghapus seluruh tabel mahasiswa',
            'Menggabungkan dan membocorkan isi tabel users (termasuk credential) ke hasil pencarian',
            'Mempercepat eksekusi query pencarian',
            'Hanya memicu XSS di browser sendiri',
          ],
          correctIndex: 1,
          explanation:
            'UNION SELECT menggabungkan hasil query dari tabel sensitif lain (seperti `users` atau `information_schema.columns`) ke output halaman.',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P24-4: Audit SQL Injection & Pilih Perbaikan PDO',
        prompt:
          'Temukan tepat 1 baris yang menjadi sumber celah SQL Injection pada kode pencarian mahasiswa di bawah, lalu pilih perbaikan PDO Prepared Statement yang benar.',
        codeLines: [
          '<?php',
          '$q = trim($_GET["q"] ?? "");',
          '$sql = "SELECT id, nim, nama, prodi FROM mahasiswa WHERE nama LIKE \'%" . $q . "%\'";',
          '$rows = $pdo->query($sql)->fetchAll();',
          'foreach ($rows as $r) {',
          '  echo htmlspecialchars($r["nama"], ENT_QUOTES);',
          '}',
        ],
        vulnerableLines: [3],
        fixQuestion: 'Kode PDO mana yang benar-benar menutup celah SQL Injection di atas?',
        fixOptions: [
          '$st = $pdo->prepare("SELECT id, nim, nama, prodi FROM mahasiswa WHERE nama LIKE ?"); $st->execute(["%" . $q . "%"]); $rows = $st->fetchAll();',
          '$q = htmlspecialchars($q, ENT_QUOTES); lalu tetap pakai $pdo->query($sql);',
          'Ganti $_GET["q"] menjadi $_POST["q"] agar tidak terlihat di URL.',
          'Tambahkan `declare(strict_types=1);` di baris pertama file.',
        ],
        correctFixIndex: 0,
        explanation:
          'Menggabungkan `$q` langsung ke string SQL di baris 3 membuka celah SQLi. Hanya Prepared Statement (`prepare` + placeholder `?` + `execute([...])`) yang memisahkan perintah SQL dan data secara tuntas.',
      },
    },
  },

  // =========================================================================
  // P25 — KONEKSI PHP–MYSQL (PDO) & CRUD
  // =========================================================================
  'p25-1': {
    topicKey: 'php_pdo_crud',
    practice: {
      type: 'php_code',
      title: 'Praktek: Susun DSN PDO & Pesan Galat Aman (Dev vs Prod)',
      prompt:
        'Diberikan `$env = ["DB_HOST" => "127.0.0.1", "DB_PORT" => "3306", "DB_NAME" => "kampus"];`. Susun `$dsn` dengan format persis `mysql:host=...;port=...;dbname=...;charset=utf8mb4` lalu cetak `$dsn` menggunakan `echo`.',
      starterCode: `<?php
$env = [
  "DB_HOST" => "127.0.0.1",
  "DB_PORT" => "3306",
  "DB_NAME" => "kampus",
];

// Susun DSN lengkap dengan host, port, dbname, dan charset=utf8mb4
$dsn = "";
echo $dsn;`,
      solutionCode: `<?php
$env = [
  "DB_HOST" => "127.0.0.1",
  "DB_PORT" => "3306",
  "DB_NAME" => "kampus",
];

$dsn = "mysql:host={$env['DB_HOST']};port={$env['DB_PORT']};dbname={$env['DB_NAME']};charset=utf8mb4";
echo $dsn;`,
      hints: [
        'Format DSN MySQL PDO: `mysql:host=...;port=...;dbname=...;charset=utf8mb4` (dipisahkan titik koma `;`).',
        'Anda bisa memakai interpolasi `"{$env[\'DB_HOST\']}"` atau penggabungan titik (`.`).',
      ],
      requiredPatterns: [
        { pattern: 'mysql:host=', label: 'Memulai DSN dengan mysql:host=' },
        { pattern: 'charset=utf8mb4', label: 'Menyertakan charset=utf8mb4' },
        { pattern: '\\$env', label: 'Membaca konfigurasi dari array $env' },
      ],
      testCases: [
        {
          label: 'Output DSN persis "mysql:host=127.0.0.1;port=3306;dbname=kampus;charset=utf8mb4"',
          expectOutput: 'mysql:host=127.0.0.1;port=3306;dbname=kampus;charset=utf8mb4',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p25-1-a',
          question: 'Apa fungsi opsi `PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC` pada `db.php`?',
          options: [
            'Mengaktifkan auto-increment pada kolom id',
            'Membuat setiap baris hasil query dikembalikan sebagai array asosiatif bernama kolom (mis. `$m["nama"]`)',
            'Mengenkripsi koneksi ke MySQL secara otomatis',
            'Menutup koneksi secara otomatis setelah 1 detik',
          ],
          correctIndex: 1,
          explanation:
            '`PDO::FETCH_ASSOC` memastikan hasil `fetch()`/`fetchAll()` hanya berisi kunci nama kolom tanpa duplikat indeks numerik.',
        },
        {
          id: 'me-p25-1-b',
          question:
            'Pada tabel `mahasiswa` di `setup.sql`, kolom `id` bertipe `INT UNSIGNED AUTO_INCREMENT PRIMARY KEY` dan `reg_date` bertipe `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`. Mengapa kedua kolom ini tidak perlu ada di form tambah?',
          options: [
            'Karena PDO tidak bisa mengirim tipe data angka dan tanggal',
            'Karena keduanya diisi secara otomatis oleh MySQL saat baris baru ditambahkan',
            'Karena kolom tersebut hanya dipakai oleh MySQLi',
            'Karena browser otomatis mengisinya lewat JavaScript',
          ],
          correctIndex: 1,
          explanation:
            '`AUTO_INCREMENT` menaikkan `id` otomatis dan `DEFAULT CURRENT_TIMESTAMP` mencatat waktu pembuatan baris secara otomatis di sisi MySQL.',
        },
      ],
      codingTask: {
        type: 'php_code',
        title: 'Ujian Bab P25-1: Penanganan Galat db.php (Development vs Production)',
        prompt:
          'Simulasikan blok `catch` pada `db.php`: ambil `$appEnv = $_SERVER["APP_ENV"] ?? "production";` dan `$errMsg = $_POST["err"] ?? "Access denied";`. Panggil `error_log($errMsg);`, lalu jika `$appEnv === "development"`, panggil `exit("Koneksi gagal: " . htmlspecialchars($errMsg, ENT_QUOTES));`. Selain itu panggil `exit("Koneksi gagal.");`.',
        starterCode: `<?php
$appEnv = $_SERVER["APP_ENV"] ?? "production";
$errMsg = $_POST["err"] ?? "Access denied";

// 1. Catat detail galat ke log server
// 2. Keluarkan pesan sesuai mode development / production
`,
        solutionCode: `<?php
$appEnv = $_SERVER["APP_ENV"] ?? "production";
$errMsg = $_POST["err"] ?? "Access denied";

error_log($errMsg);
exit($appEnv === "development"
  ? "Koneksi gagal: " . htmlspecialchars($errMsg, ENT_QUOTES)
  : "Koneksi gagal.");`,
        requiredPatterns: [
          { pattern: 'error_log\\s*\\(', label: 'Mencatat galat ke log via error_log()' },
          { pattern: 'htmlspecialchars\\s*\\(', label: 'Escape pesan galat dengan htmlspecialchars()' },
          { pattern: '\\b(exit|die)\\b', label: 'Menghentikan skrip dengan exit' },
        ],
        testCases: [
          {
            label: 'Mode production → hanya "Koneksi gagal." (detail tidak bocor)',
            env: { _SERVER: { APP_ENV: 'production' }, _POST: { err: 'SQLSTATE[HY000] [1045] Access denied' } },
            expectOutput: 'Koneksi gagal.',
            expectExited: true,
          },
          {
            label: 'Mode development → tampil "Koneksi gagal: ..." ter-escape',
            env: { _SERVER: { APP_ENV: 'development' }, _POST: { err: 'Access <denied>' } },
            expectOutput: 'Koneksi gagal: Access &lt;denied&gt;',
            expectExited: true,
          },
        ],
      },
    },
  },

  'p25-2': {
    topicKey: 'php_pdo_crud',
    practice: {
      type: 'php_code',
      title: 'Praktek: Validasi Input & Redirect PRG pada tambah.php',
      prompt:
        'Ambil `$nama = trim($_POST["nama"] ?? "");` dan `$nim = trim($_POST["nim"] ?? "");`. Jika `$nama === ""` atau `!preg_match(\'/^\\d{8}$/\', $nim)`, cetak `Validasi gagal`. Jika valid, kirim `header("Location: index.php?status=tersimpan");` lalu panggil `exit;`.',
      starterCode: `<?php
$nama = trim($_POST["nama"] ?? "");
$nim  = trim($_POST["nim"] ?? "");

if ($nama === "" || !preg_match('/^\\d{8}$/', $nim)) {
  echo "Validasi gagal";
} else {
  // Pola Post-Redirect-Get (PRG)
}
echo "SISA_TIDAK_BOLEH_JALAN";`,
      solutionCode: `<?php
$nama = trim($_POST["nama"] ?? "");
$nim  = trim($_POST["nim"] ?? "");

if ($nama === "" || !preg_match('/^\\d{8}$/', $nim)) {
  echo "Validasi gagal";
  exit;
} else {
  header("Location: index.php?status=tersimpan");
  exit;
}
echo "SISA_TIDAK_BOLEH_JALAN";`,
      hints: [
        'Di cabang valid, panggil `header("Location: index.php?status=tersimpan");` diikuti `exit;` agar kode `echo "SISA_TIDAK_BOLEH_JALAN";` tidak tereksekusi.',
        'Jangan lupa tambahkan `exit;` juga di cabang validasi gagal agar output hanya `Validasi gagal`.',
      ],
      requiredPatterns: [
        { pattern: 'header\\s*\\(\\s*["\']Location:\\s*index\\.php\\?status=tersimpan["\']\\s*\\)', label: 'Redirect PRG ke index.php?status=tersimpan' },
        { pattern: '\\b(exit|die)\\b', label: 'Memanggil exit setelah header("Location: ...")' },
      ],
      testCases: [
        {
          label: 'NIM 8 digit & nama valid → redirect PRG + exit (tanpa sisa output)',
          env: { _POST: { nama: 'Sari Dewi', nim: '25523099' } },
          expectOutput: '',
          expectHeaderIncludes: 'Location: index.php?status=tersimpan',
          expectExited: true,
        },
        {
          label: 'NIM hanya 3 digit ("123") → "Validasi gagal"',
          env: { _POST: { nama: 'Sari Dewi', nim: '123' } },
          expectOutput: 'Validasi gagal',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p25-2-a',
          question:
            'Pada `mhs_tambah()`, apa fungsi ketiga langkah berurutan: `prepare()`, `execute()`, dan `lastInsertId()`?',
          options: [
            'prepare() menghapus tabel, execute() membuat tabel, lastInsertId() menutup koneksi',
            'prepare() mengirim template SQL, execute() mengirim data terpisah & menjalankan query, lastInsertId() mengambil ID auto-increment baru dari MySQL',
            'prepare() memvalidasi format email, execute() mengecek CSRF, lastInsertId() menghitung semua baris',
            'Ketiganya hanya dipakai untuk query SELECT',
          ],
          correctIndex: 1,
          explanation:
            'Itulah 3 langkah baku INSERT dengan PDO: siapkan template, kirim data terpisah via execute(), lalu ambil ID baris yang baru lahir lewat lastInsertId().',
        },
        {
          id: 'me-p25-2-b',
          question: 'Apakah menggunakan PDO Prepared Statement berarti kita tidak perlu lagi fungsi `validasi_mhs()`?',
          options: [
            'Benar, PDO otomatis menolak email tidak valid dan NIM kurang dari 8 digit',
            'Salah — prepared statement hanya mencegah SQL Injection, sedangkan aturan bisnis (wajib isi, format email, NIM 8 digit) tetap wajib dicek dengan validasi input',
            'Benar, selama memakai placeholder bernama (:nama)',
            'Salah — prepared statement hanya melindungi query SELECT',
          ],
          correctIndex: 1,
          explanation:
            'Sesuai W3Schools & OWASP (Slide 11 P25): prepared statement bukan pengganti validasi input.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P25-2: Susun 5 Langkah Pemrosesan POST di tambah.php',
        prompt:
          'Susun urutan eksekusi yang paling aman pada `tambah.php` saat menerima permintaan `POST` (dari pemeriksaan keamanan pertama hingga pola Post-Redirect-Get).',
        items: [
          { id: 's1', text: 'Periksa token CSRF (`csrf_valid`); jika tidak cocok kirim HTTP 403 lalu `exit`.' },
          { id: 's2', text: 'Bersihkan spasi tepi pada setiap masukan form memakai `trim($_POST[$k] ?? "")`.' },
          { id: 's3', text: 'Jalankan validasi aturan bisnis (`validasi_mhs`) untuk nama, NIM 8 digit, dan format email.' },
          { id: 's4', text: 'Jika `$errors === []`, simpan baris baru lewat `mhs_tambah($pdo, ...)` (prepared statement).' },
          { id: 's5', text: 'Alihkan peramban via `header("Location: index.php?status=tersimpan");` lalu panggil `exit;`.' },
        ],
        initialOrder: ['s4', 's2', 's5', 's1', 's3'],
        correctOrder: ['s1', 's2', 's3', 's4', 's5'],
        hints: [
          'Pemeriksaan keamanan CSRF selalu ditaruh paling awal sebelum menyentuh atau memproses data form.',
          'Pola PRG (`header("Location: ...")` + `exit;`) selalu menjadi langkah terakhir setelah INSERT berhasil.',
        ],
        explanation:
          'Urutan aman `tambah.php`: (1) cek CSRF → (2) trim masukan → (3) validasi bisnis → (4) INSERT via PDO prepared statement → (5) redirect PRG + exit.',
      },
    },
  },

  'p25-3': {
    topicKey: 'php_pdo_crud',
    practice: {
      type: 'php_code',
      title: 'Praktek: Guard 404 & Escape Output Data Lama di edit.php',
      prompt:
        'Ambil `$id = (int) ($_GET["id"] ?? $_POST["id"] ?? 0);`. Daftar contoh `$db = [1 => "Budi Santoso", 2 => "Ayu <Lestari>"];` sudah tersedia. Ambil `$nama = $db[$id] ?? null;`. Jika `$nama === null`, set `http_response_code(404);` dan `exit("Data tidak ditemukan.");`. Jika ada, cetak `Edit: ` diikuti `htmlspecialchars($nama, ENT_QUOTES)`.',
      starterCode: `<?php
$db = [1 => "Budi Santoso", 2 => "Ayu <Lestari>"];
$id = (int) ($_GET["id"] ?? $_POST["id"] ?? 0);
$nama = $db[$id] ?? null;

// Jika $nama === null -> 404 + exit("Data tidak ditemukan.")
// Jika ada -> echo "Edit: " . htmlspecialchars($nama, ENT_QUOTES)
`,
      solutionCode: `<?php
$db = [1 => "Budi Santoso", 2 => "Ayu <Lestari>"];
$id = (int) ($_GET["id"] ?? $_POST["id"] ?? 0);
$nama = $db[$id] ?? null;

if ($nama === null) {
  http_response_code(404);
  exit("Data tidak ditemukan.");
}

echo "Edit: " . htmlspecialchars($nama, ENT_QUOTES);`,
      hints: [
        'Gunakan `if ($nama === null)` lalu `http_response_code(404);` dan `exit("Data tidak ditemukan.");`.',
        'Di bawah blok `if`, cetak `echo "Edit: " . htmlspecialchars($nama, ENT_QUOTES);` agar karakter `<` dan `>` aman dari XSS.',
      ],
      requiredPatterns: [
        { pattern: 'http_response_code\\s*\\(\\s*404\\s*\\)', label: 'Mengembalikan status HTTP 404 saat data tidak ditemukan' },
        { pattern: 'htmlspecialchars\\s*\\(', label: 'Melakukan escape output data dari database' },
      ],
      testCases: [
        {
          label: 'ID tidak ada (99) → status 404 + "Data tidak ditemukan."',
          env: { _GET: { id: '99' } },
          expectOutput: 'Data tidak ditemukan.',
          expectStatusCode: 404,
          expectExited: true,
        },
        {
          label: 'ID valid (2) → mencetak nama ter-escape "Edit: Ayu &lt;Lestari&gt;"',
          env: { _GET: { id: '2' } },
          expectOutput: 'Edit: Ayu &lt;Lestari&gt;',
          expectStatusCode: 200,
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p25-3-a',
          question: 'Pada `mhs_cari()`, mengapa kita menulis `return $st->fetch() ?: null;`?',
          options: [
            'Karena `fetch()` mengembalikan array kosong jika tidak ada baris',
            'Karena `fetch()` mengembalikan `false` jika baris tidak ditemukan, dan `?: null` mengubahnya menjadi `null` agar sesuai tipe balik `?array`',
            'Supaya query selalu mengembalikan semua baris',
            'Untuk mencegah SQL Injection',
          ],
          correctIndex: 1,
          explanation:
            'PDO `fetch()` mengembalikan `false` bila tidak ada baris yang cocok. Operator Elvis `?: null` merapikannya menjadi `null` sesuai signature `: ?array`.',
        },
        {
          id: 'me-p25-3-b',
          question: 'Apa peran `<input type="hidden" name="id" value="<?= (int) $id ?>">` pada form `edit.php`?',
          options: [
            'Menyembunyikan password pengguna dari database',
            'Membawa ID baris yang sedang diedit saat form dikirim lewat POST sehingga `mhs_ubah()` tahu baris mana yang harus di-UPDATE',
            'Menggantikan klausa WHERE pada perintah SQL',
            'Mencegah tombol Simpan diklik dua kali',
          ],
          correctIndex: 1,
          explanation:
            'HTTP bersifat stateless — browser tidak ingat baris mana yang tadi dibuka lewat GET tanpa mengirim kembali ID melalui input hidden saat POST.',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P25-3: Audit Bug Fatal pada Fungsi UPDATE',
        prompt:
          'Klik tepat 1 baris yang mengandung kesalahan fatal (bisa merusak seluruh isi tabel mahasiswa!) pada fungsi `mhs_ubah()` di bawah, lalu pilih perbaikan PDO yang benar.',
        codeLines: [
          '<?php',
          'function mhs_ubah(PDO $pdo, int $id, string $nama, string $nim, string $email): void',
          '{',
          '  $st = $pdo->prepare("UPDATE mahasiswa SET nama = :nama, nim = :nim, email = :email");',
          '  $st->execute([":nama" => $nama, ":nim" => $nim, ":email" => $email]);',
          '}',
        ],
        vulnerableLines: [4],
        fixQuestion: 'Perbaikan mana yang benar agar hanya 1 baris mahasiswa tujuan yang berubah?',
        fixOptions: [
          'Tambahkan `WHERE id = :id` pada SQL di `prepare()` dan sertakan `":id" => $id` pada array `execute()`.',
          'Hapus fungsi `prepare()` lalu jalankan `$pdo->query()` langsung.',
          'Tambahkan `ORDER BY id` di akhir perintah `UPDATE`.',
          'Ganti tipe parameter `$id` dari `int` menjadi `string`.',
        ],
        correctFixIndex: 0,
        explanation:
          'Perintah `UPDATE` tanpa klausa `WHERE id = :id` di baris 4 akan mengubah nama, NIM, dan email SELURUH baris pada tabel `mahasiswa` sekaligus!',
      },
    },
  },

  'p25-4': {
    topicKey: 'php_pdo_crud',
    practice: {
      type: 'php_code',
      title: 'Praktek: Guard POST + CSRF & Redirect Status pada hapus.php',
      prompt:
        'Tolak permintaan jika `$_SERVER["REQUEST_METHOD"] !== "POST"` ATAU `!hash_equals($_SESSION["csrf"] ?? "", $_POST["csrf"] ?? "")` dengan `http_response_code(403);` dan `exit("Permintaan tidak valid.");`. Jika lolos, gunakan `$jumlah = (int) ($_POST["rowCount"] ?? 0);` lalu kirim `header("Location: index.php?status=" . ($jumlah > 0 ? "dihapus" : "tidak-ditemukan"));` dan `exit;`.',
      starterCode: `<?php
// 1. Wajib POST dan token CSRF valid, jika tidak -> 403 + exit("Permintaan tidak valid.")
if ($_SERVER["REQUEST_METHOD"] !== "POST" || !hash_equals(..., ...)) {
  // ...
}

$jumlah = (int) ($_POST["rowCount"] ?? 0);
// 2. Redirect ke index.php?status=dihapus atau tidak-ditemukan, lalu exit
`,
      solutionCode: `<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST" || !hash_equals($_SESSION["csrf"] ?? "", $_POST["csrf"] ?? "")) {
  http_response_code(403);
  exit("Permintaan tidak valid.");
}

$jumlah = (int) ($_POST["rowCount"] ?? 0);
header("Location: index.php?status=" . ($jumlah > 0 ? "dihapus" : "tidak-ditemukan"));
exit;`,
      hints: [
        'Bandingkan `$_SESSION["csrf"] ?? ""` dengan `$_POST["csrf"] ?? ""` menggunakan `hash_equals()`.',
        'Gunakan operator ternary `$jumlah > 0 ? "dihapus" : "tidak-ditemukan"` di dalam `header("Location: index.php?status=" . ...)`, lalu akhiri dengan `exit;`.',
      ],
      requiredPatterns: [
        { pattern: 'REQUEST_METHOD.*!==.*POST', label: 'Menolak method selain POST' },
        { pattern: 'hash_equals\\s*\\(', label: 'Memverifikasi token CSRF dengan hash_equals()' },
        { pattern: 'http_response_code\\s*\\(\\s*403\\s*\\)', label: 'Mengirim HTTP 403 untuk permintaan tidak valid' },
      ],
      testCases: [
        {
          label: 'Dibuka lewat GET (link biasa) → ditolak 403 + "Permintaan tidak valid."',
          env: { _SERVER: { REQUEST_METHOD: 'GET' }, _SESSION: { csrf: 'tok123' }, _POST: { csrf: 'tok123' } },
          expectOutput: 'Permintaan tidak valid.',
          expectStatusCode: 403,
          expectExited: true,
        },
        {
          label: 'POST dengan token cocok & rowCount=1 → redirect ?status=dihapus',
          env: { _SERVER: { REQUEST_METHOD: 'POST' }, _SESSION: { csrf: 'tok123' }, _POST: { csrf: 'tok123', rowCount: '1' } },
          expectOutput: '',
          expectHeaderIncludes: 'Location: index.php?status=dihapus',
          expectExited: true,
        },
        {
          label: 'POST dengan token cocok & rowCount=0 → redirect ?status=tidak-ditemukan',
          env: { _SERVER: { REQUEST_METHOD: 'POST' }, _SESSION: { csrf: 'tok123' }, _POST: { csrf: 'tok123', rowCount: '0' } },
          expectOutput: '',
          expectHeaderIncludes: 'Location: index.php?status=tidak-ditemukan',
          expectExited: true,
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p25-4-a',
          question:
            'Saat menerapkan pola CRUD P25 pada skema ERD proyek kelompok yang punya beberapa tabel berelasi, tabel mana yang disarankan dikerjakan lebih dulu?',
          options: [
            'Tabel relasi many-to-many yang paling banyak JOIN-nya',
            'Satu tabel inti tanpa foreign key terlebih dahulu, baru kemudian tabel berelasi (JOIN) setelah CRUD dasar berjalan',
            'Tabel log server Apache',
            'Semua tabel langsung digabung ke dalam satu file index.php',
          ],
          correctIndex: 1,
          explanation:
            'Slide 24 P25 menyarankan memulai dari 1 tabel inti tanpa foreign key untuk memastikan pola repo, form, dan validasi berjalan lancar sebelum menangani relasi FK/JOIN.',
        },
        {
          id: 'me-p25-4-b',
          question: 'Mengapa pada daftar 7 pemeriksaan keamanan CRUD kita dianjurkan tidak memakai akun `root` di server produksi?',
          options: [
            'Karena akun `root` tidak mendukung PDO prepared statement',
            'Prinsip hak akses minimum (least privilege): aplikasi nyata cukup memakai akun database dengan izin terbatas pada tabel/operasi yang dibutuhkan saja',
            'Karena `root` hanya bekerja di port 8889',
            'Karena `root` otomatis menghapus file `.env`',
          ],
          correctIndex: 1,
          explanation:
            'Akun `root` memiliki kuasa penuh atas seluruh server database. Di produksi, akun terbatas meminimalkan dampak bila terjadi kebocoran kredensial.',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P25-4: Audit Celah Keamanan pada hapus.php',
        prompt:
          'Temukan tepat 2 baris bermasalah pada `hapus.php` di bawah (celah CSRF/GET delete + celah SQL Injection), lalu pilih perbaikan yang benar.',
        codeLines: [
          '<?php',
          'require __DIR__ . "/db.php";',
          '$id = $_GET["id"];',
          '$pdo->query("DELETE FROM mahasiswa WHERE id = " . $id);',
          'header("Location: index.php?status=dihapus");',
          'exit;',
        ],
        vulnerableLines: [3, 4],
        fixQuestion: 'Perbaikan mana yang memenuhi seluruh aturan DELETE aman di P25?',
        fixOptions: [
          'Cek `REQUEST_METHOD === "POST"` dan `csrf_valid()`, konversi `(int) ($_POST["id"] ?? 0)`, lalu panggil `mhs_hapus($pdo, $id)` yang memakai prepared statement `WHERE id = :id` & `rowCount()`.',
          'Cukup bungkus `$_GET["id"]` dengan `htmlspecialchars()` lalu tetap pakai `$pdo->query()`.',
          'Hapus baris `exit;` agar halaman tetap menampilkan pesan sukses.',
          'Ganti `DELETE FROM mahasiswa WHERE id =` menjadi `DELETE FROM mahasiswa`.',
        ],
        correctFixIndex: 0,
        explanation:
          'Baris 3 mengambil ID dari GET tanpa verifikasi POST + token CSRF, dan baris 4 merangkai input langsung ke SQL `query()` yang rentan SQL Injection. Keduanya ditutup dengan POST + CSRF dan PDO prepared statement.',
      },
    },
  },
};
