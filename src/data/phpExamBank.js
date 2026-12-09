export const PHP_EXAM_TOPICS = {
  php_basics: { id: 'php_basics', label: 'Dasar PHP, Variabel & Kontrol Alur', short: 'Dasar PHP' },
  php_modern: { id: 'php_modern', label: 'PHP 8 (strict_types, match), Superglobal & .env', short: 'PHP 8 & .env' },
  php_form_session: { id: 'php_form_session', label: 'Form, Validasi, Escape & Session', short: 'Form & Sesi' },
  php_security: { id: 'php_security', label: 'OWASP 2025, Password, CSRF & SQLi', short: 'Keamanan Web' },
};

export const PHP_EXAM_BANK = [
  // ===================== DASAR PHP (5 soal) =====================
  {
    id: 'php-ex-1',
    topic: 'php_basics',
    difficulty: 'Mudah',
    question:
      'Seorang mahasiswa membuka berkas `halo.php` langsung lewat klik ganda (`file:///C:/xampp/htdocs/halo.php`). Apa yang terjadi?',
    options: [
      'Browser otomatis mengeksekusi PHP dan menampilkan hasil HTML',
      'Kode mentah `<?php ... ?>` tidak dieksekusi oleh PHP Interpreter karena tidak melewati web server (`http://localhost/...`)',
      'Browser mengunduh interpreter PHP secara otomatis',
      'Terjadi error 403 Forbidden dari file .htaccess',
    ],
    correctIndex: 1,
    explanation:
      'PHP adalah bahasa sisi server. Tanpa melewati web server (`http://localhost/...`), interpreter PHP tidak pernah dijalankan.',
  },
  {
    id: 'php-ex-2',
    topic: 'php_basics',
    difficulty: 'Mudah',
    code: `<?php
$nama = "Dina";
echo 'Halo $nama';
echo " | ";
echo "Halo $nama";`,
    question: 'Apa output persis dari kode PHP di atas?',
    options: [
      'Halo Dina | Halo Dina',
      'Halo $nama | Halo Dina',
      'Halo $nama | Halo $nama',
      'Error syntax pada tanda kutip tunggal',
    ],
    correctIndex: 1,
    explanation:
      'Kutip tunggal (\'...\') mencetak string literal tanpa interpolasi variabel, sedangkan kutip ganda ("...") mengganti `$nama` dengan `"Dina"`.',
  },
  {
    id: 'php-ex-3',
    topic: 'php_basics',
    difficulty: 'Mudah',
    question: 'Perbedaan utama antara `echo` dan `print` di PHP adalah...',
    options: [
      '`echo` hanya untuk angka, `print` hanya untuk teks',
      '`echo` tidak punya nilai balik dan dapat menerima banyak argumen dipisah koma; `print` selalu mengembalikan `1` dan hanya menerima 1 argumen',
      '`print` berjalan di browser, `echo` berjalan di server',
      '`print` otomatis melakukan `htmlspecialchars()`',
    ],
    correctIndex: 1,
    explanation:
      '`echo` lebih fleksibel (bisa multi-argumen, tanpa return value), sementara `print` mengembalikan nilai integer `1` sehingga bisa dipakai di dalam ekspresi.',
  },
  {
    id: 'php-ex-4',
    topic: 'php_basics',
    difficulty: 'Menengah',
    code: `<?php
$a = "5";
$b = 5;
var_dump($a == $b);
var_dump($a === $b);`,
    question: 'Apa hasil yang dicetak oleh kedua `var_dump()` di atas?',
    options: [
      'bool(true) lalu bool(true)',
      'bool(false) lalu bool(false)',
      'bool(true) lalu bool(false)',
      'bool(false) lalu bool(true)',
    ],
    correctIndex: 2,
    explanation:
      '`==` membandingkan nilai secara longgar ("5" == 5 → true), sedangkan `===` membandingkan nilai sekaligus tipe data (string vs int → false).',
  },
  {
    id: 'php-ex-5',
    topic: 'php_basics',
    difficulty: 'Menengah',
    code: `<?php
$nilai = ["Budi" => 78, "Ayu" => 92];
foreach ($nilai as $k => $v) {
  if ($v >= 80) {
    echo $k;
  }
}`,
    question: 'Apa yang tercetak dari perulangan `foreach` array asosiatif di atas?',
    options: ['92', 'Ayu', 'BudiAyu', '1'],
    correctIndex: 1,
    explanation:
      'Pada `foreach ($nilai as $k => $v)`, `$k` memegang kunci ("Budi", "Ayu") dan `$v` memegang nilai (78, 92). Hanya Ayu yang nilainya >= 80.',
  },

  // ===================== PHP 8 & .ENV (5 soal) =====================
  {
    id: 'php-ex-6',
    topic: 'php_modern',
    difficulty: 'Menengah',
    code: `<?php
declare(strict_types=1);
function tambah(int $a, int $b): int {
  return $a + $b;
}
echo tambah("5", 2);`,
    question: 'Apa yang terjadi ketika kode PHP 8 di atas dijalankan?',
    options: [
      'Mencetak angka 7 karena PHP otomatis mengonversi "5"',
      'Melempar `TypeError` karena `strict_types=1` melarang argumen string `"5"` untuk parameter `int`',
      'Mencetak string "52"',
      'Mencetak 0 tanpa error',
    ],
    correctIndex: 1,
    explanation:
      'Dengan `declare(strict_types=1);`, PHP tidak lagi melakukan konversi tipe diam-diam sehingga argumen tipe salah langsung memicu `TypeError`.',
  },
  {
    id: 'php-ex-7',
    topic: 'php_modern',
    difficulty: 'Menengah',
    code: `<?php
$kode = "1";
$hasil = match ($kode) {
  1 => "Angka satu",
  "1" => "Teks satu",
  default => "Lainnya",
};
echo $hasil;`,
    question: 'Apa output dari ekspresi `match` PHP 8 di atas?',
    options: [
      'Angka satu',
      'Teks satu',
      'Angka satuTeks satu',
      'Lainnya',
    ],
    correctIndex: 1,
    explanation:
      'Berbeda dengan `switch` (yang memakai `==` sehingga `"1"` cocok ke `case 1`), `match` memakai `===` sehingga hanya cocok ke cabang `"1"`.',
  },
  {
    id: 'php-ex-8',
    topic: 'php_modern',
    difficulty: 'Mudah',
    question:
      'Manakah keunggulan utama Named Arguments di PHP 8 seperti `sapa(umur: 21, nama: "Ayu")`?',
    options: [
      'Menghapus kebutuhan tanda `$` di dalam deklarasi fungsi',
      'Urutan argumen menjadi bebas, lebih mudah dibaca, dan bisa melewati parameter opsional yang punya nilai default',
      'Membuat semua parameter otomatis bertipe string',
      'Menggantikan kebutuhan `$_GET` dan `$_POST`',
    ],
    correctIndex: 1,
    explanation:
      'Named arguments memetakan argumen berdasarkan nama parameternya, bukan posisi, sehingga parameter default di tengah dapat dilewati dengan bersih.',
  },
  {
    id: 'php-ex-9',
    topic: 'php_modern',
    difficulty: 'Mudah',
    question:
      'Anda ingin memuat `header.php` (elemen tampilan) dan `config.php` (koneksi database wajib). Pasangan perintah yang paling tepat adalah...',
    options: [
      '`require` untuk header.php, `include` untuk config.php',
      '`include` untuk header.php, `require_once` untuk config.php',
      '`echo` untuk keduanya',
      '`$_GET` untuk keduanya',
    ],
    correctIndex: 1,
    explanation:
      'File wajib (`config.php`) harus memakai `require_once` (berhenti fatal jika hilang, tidak dimuat ganda); komponen tampilan opsional cocok dengan `include`.',
  },
  {
    id: 'php-ex-10',
    topic: 'php_modern',
    difficulty: 'Menengah',
    question:
      'Bagaimana cara paling aman mengelola dan melindungi berkas `.env` pada proyek PHP?',
    options: [
      'Upload `.env` ke GitHub agar semua anggota tim langsung bisa menjalankan aplikasi',
      'Masukkan `.env` ke `.gitignore`, unggah `.env.example` saja, taruh `.env` di luar folder publik (`htdocs`) atau blokir lewat `.htaccess` `<Files ".env"> Require all denied </Files>`, dan baca memakai `parse_ini_file(..., INI_SCANNER_RAW)`',
      'Tulis `DB_PASS` langsung di `index.php` lalu sembunyikan memakai komentar HTML `<!-- ... -->`',
      'Simpan `DB_PASS` di `$_GET` agar tidak perlu file `.env`',
    ],
    correctIndex: 1,
    explanation:
      'Menaruh `.env` di luar web root (atau memblokir via `.htaccess` agar menghasilkan 403) dan memasukkannya ke `.gitignore` mencegah kebocoran kredensial (OWASP A02).',
  },

  // ===================== FORM, VALIDASI & SESSION (5 soal) =====================
  {
    id: 'php-ex-11',
    topic: 'php_form_session',
    difficulty: 'Mudah',
    question:
      'Pada form HTML, sebuah `<input type="text" id="nim">` lupa diberi atribut `name`. Apa yang terjadi saat form dikirim dengan POST?',
    options: [
      'PHP tetap menerimanya lewat `$_POST["nim"]`',
      'Nilai input tersebut sama sekali tidak dikirim oleh browser ke `$_POST`',
      'Nilai input berpindah ke `$_GET["nim"]`',
      'PHP otomatis menamainya `$_POST["input_0"]`',
    ],
    correctIndex: 1,
    explanation:
      'Browser hanya menyertakan kontrol form yang memiliki atribut `name` ke dalam payload HTTP request.',
  },
  {
    id: 'php-ex-12',
    topic: 'php_form_session',
    difficulty: 'Mudah',
    question: 'Mengapa operasi hapus data atau login WAJIB memakai method POST, bukan GET?',
    options: [
      'Karena GET hanya bisa mengirim angka',
      'Karena parameter GET tampil di URL, tersimpan di riwayat browser/log server, dapat di-bookmark, dan dapat terpicu ulang tanpa sengaja',
      'Karena PHP tidak bisa membaca `$_GET` di halaman yang memakai session',
      'Karena POST otomatis mengenkripsi data tanpa HTTPS',
    ],
    correctIndex: 1,
    explanation:
      'GET ditujukan untuk operasi baca/pencarian yang aman dan bisa di-bookmark. Aksi login/ubah/hapus data harus memakai POST (dan HTTPS untuk enkripsi transport).',
  },
  {
    id: 'php-ex-13',
    topic: 'php_form_session',
    difficulty: 'Menengah',
    question:
      'Apa arti prinsip keamanan "validasi saat data masuk, escape saat data ditampilkan"?',
    options: [
      'Cek format & aturan input di server (`trim`, `filter_var`) saat menerima request, lalu bungkus output dengan `htmlspecialchars(..., ENT_QUOTES)` saat mencetaknya ke HTML',
      'Cukup pakai atribut `required` di HTML, lalu jalankan `md5()` saat menampilkan',
      'Panggil `htmlspecialchars()` sebelum menyimpan password ke database',
      'Validasi hanya untuk POST, escape hanya untuk GET',
    ],
    correctIndex: 0,
    explanation:
      'Validasi memastikan data yang diterima memenuhi format/aturan bisnis; output escaping dengan `htmlspecialchars()` mencegah browser mengeksekusi tag HTML/JS jahat (XSS).',
  },
  {
    id: 'php-ex-14',
    topic: 'php_form_session',
    difficulty: 'Menengah',
    question: 'Di mana letak data `$_SESSION["user"]` disimpan sebenarnya, dan apa yang disimpan di browser?',
    options: [
      'Seluruh isi `$_SESSION` disimpan di browser dalam bentuk teks polos',
      'Isi `$_SESSION` disimpan di SERVER; browser hanya menyimpan ID acak (cookie `PHPSESSID`) yang dikirim balik di setiap request',
      'Keduanya disimpan di file `.env`',
      'Data sesi disimpan di URL sebagai query string',
    ],
    correctIndex: 1,
    explanation:
      'Karena data sesi tinggal di server dan browser hanya membawa token `PHPSESSID`, pengguna tidak bisa sembarangan memalsukan role/identitas sesi dari DevTools.',
  },
  {
    id: 'php-ex-15',
    topic: 'php_form_session',
    difficulty: 'Menengah',
    question: 'Mengapa `session_start()` wajib dipanggil di awal skrip PHP sebelum ada output HTML atau spasi?',
    options: [
      'Karena PHP membaca file dari bawah ke atas',
      'Karena `session_start()` perlu mengirim HTTP header `Set-Cookie: PHPSESSID=...`, yang gagal jika body respons sudah mulai dikirim',
      'Karena HTML tidak boleh berada di file yang sama dengan PHP',
      'Supaya `$_GET` bisa terbaca',
    ],
    correctIndex: 1,
    explanation:
      'Header HTTP harus dikirim sebelum byte pertama body respons. Jika sudah ada spasi/HTML/echo sebelumnya, `session_start()` memicu warning "headers already sent".',
  },

  // ===================== OWASP 2025, PASSWORD, CSRF & SQLI (5 soal) =====================
  {
    id: 'php-ex-16',
    topic: 'php_security',
    difficulty: 'Mudah',
    question:
      'Dua pengguna mendaftar dengan password identik `"rahasia123"` menggunakan `password_hash($pw, PASSWORD_DEFAULT)`. Bagaimana hasil hash keduanya?',
    options: [
      'Sama persis 100% sehingga bisa dibandingkan langsung pakai `===`',
      'Berbeda karena `password_hash()` otomatis membuat salt acak yang unik setiap dipanggil, sehingga verifikasi wajib memakai `password_verify()`',
      'Error karena PHP melarang dua pengguna punya password sama',
      'Menghasilkan 32 karakter heksadesimal seperti MD5',
    ],
    correctIndex: 1,
    explanation:
      'Salt acak bawaan bcrypt (`$2y$10$...`) membuat hash berbeda meski password identik, sehingga tahan terhadap rainbow table dan harus dicek dengan `password_verify()`.',
  },
  {
    id: 'php-ex-17',
    topic: 'php_security',
    difficulty: 'Menengah',
    code: `<?php
if (empty($_SESSION["user"])) {
  header("Location: login.php");
}
echo "Data gaji rahasia: Rp 50.000.000";`,
    question: 'Apa bahaya terbesar dari potongan kode proteksi halaman di atas?',
    options: [
      'Sintaks `empty()` tidak bisa digunakan untuk `$_SESSION`',
      'Tidak ada `exit;` setelah `header("Location: login.php");`, sehingga server tetap mengeksekusi dan mengirimkan `"Data gaji rahasia..."` pada body respons',
      '`Location` harus huruf kecil semua',
      'Tidak ada celah karena browser langsung pindah halaman',
    ],
    correctIndex: 1,
    explanation:
      'Klien non-browser (seperti `curl -i`) bisa mengabaikan header redirect dan langsung membaca body respons yang terlanjur dicetak server jika lupa menulis `exit;`.',
  },
  {
    id: 'php-ex-18',
    topic: 'php_security',
    difficulty: 'Menengah',
    question:
      'Bagaimana pola Synchronizer Token mencegah serangan CSRF pada form ubah profil / logout?',
    options: [
      'Memblokir semua request yang datang dari browser Chrome',
      'Menyimpan token acak (`bin2hex(random_bytes(32))`) di `$_SESSION["csrf"]`, menyisipkannya di `<input type="hidden">`, lalu memverifikasi kecocokannya dengan `hash_equals()` saat POST',
      'Mengubah method form menjadi GET agar parameter terlihat',
      'Menghapus cookie `PHPSESSID` sebelum tombol submit diklik',
    ],
    correctIndex: 1,
    explanation:
      'Browser otomatis melampirkan `PHPSESSID` saat situs penyerang memicu POST, tetapi situs penyerang tidak dapat membaca token CSRF acak yang tersimpan di halaman/sesi korban.',
  },
  {
    id: 'php-ex-19',
    topic: 'php_security',
    difficulty: 'Sulit',
    code: `// Query rentan:
$sql = "SELECT * FROM users WHERE username='$u' AND password='$p'";`,
    question:
      'Penyerang mengetikkan `admin\' -- ` pada kolom username. Mengapa serangan ini berhasil masuk sebagai `admin` tanpa mengetahui passwordnya?',
    options: [
      'Karena tanda `-- ` memaksa MySQL mengembalikan nilai true untuk password',
      'Karena tanda kutip `\'` menutup string username, lalu `-- ` mengomentari sisa klausa `AND password=...` sehingga hanya mengecek `username=\'admin\'`',
      'Karena PHP otomatis menghapus klausa AND bila ada karakter kutip',
      'Karena `admin` tidak punya baris password di database',
    ],
    correctIndex: 1,
    explanation:
      'String yang dieksekusi SQL berubah menjadi `SELECT * FROM users WHERE username=\'admin\' -- \' AND password=\'...\'`, sehingga bagian pengecekan password dianggap komentar.',
  },
  {
    id: 'php-ex-20',
    topic: 'php_security',
    difficulty: 'Menengah',
    question:
      'Manakah pasangan pemetaan OWASP Top 10:2025 dan mekanisme pertahanan PHP yang PALING TEPAT?',
    options: [
      'A04 Cryptographic Failures → `htmlspecialchars()`; A05 Injection → `md5()`',
      'A01 Broken Access Control → `require_login()` & CSRF; A04 Cryptographic Failures → `password_hash()`; A05 Injection → `htmlspecialchars()` & PDO Prepared Statement',
      'A02 Security Misconfiguration → `session_regenerate_id()`; A07 Authentication Failures → `.htaccess`',
      'A05 Injection → hanya atribut HTML `required`',
    ],
    correctIndex: 1,
    explanation:
      'A01 mencakup kontrol akses & CSRF (CWE-352); A04 mencakup penyimpanan password aman (`password_hash`); A05 mencakup injeksi XSS (`htmlspecialchars`) & SQLi (PDO Prepared Statement).',
  },
];
