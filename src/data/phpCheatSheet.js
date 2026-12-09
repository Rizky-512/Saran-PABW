export const PHP_CHEAT_SHEET_DATA = {
  php8Core: [
    {
      topic: 'Kutip Ganda vs Tunggal',
      syntax: '"Halo $nama"  vs  \'Halo $nama\'  vs  \'Halo \' . $nama',
      note: 'Kutip ganda membaca variabel; kutip tunggal mencetak literal. Gabung teks pakai titik (.), bukan +.',
    },
    {
      topic: 'Perbandingan == vs ===',
      syntax: '"5" == 5 (true)  |  "5" === 5 (false)',
      note: 'Selalu pilih === dan !== agar PHP tidak menyamakan tipe data secara diam-diam.',
    },
    {
      topic: 'Null Coalescing (??)',
      syntax: '$nama = trim($_POST["nama"] ?? "");',
      note: 'Ambil nilai bawaan jika kunci belum ada / null tanpa memicu warning Undefined array key.',
    },
    {
      topic: 'Strict Types (PHP 8)',
      syntax: 'declare(strict_types=1);  // wajib di baris 1',
      note: 'Menolak konversi diam-diam ("5" → int) dengan langsung melempar TypeError.',
    },
    {
      topic: 'Ekspresi match (PHP 8)',
      syntax: '$lbl = match ($st) { "a", "b" => "OK", default => "-" };',
      note: 'Pakai === (ketat), otomatis berhenti tanpa break, dan langsung mengembalikan nilai.',
    },
    {
      topic: 'Named Arguments (PHP 8)',
      syntax: 'sapa(umur: 21, nama: "Ayu");',
      note: 'Urutan bebas, mudah dibaca, bisa melompati parameter default di tengah.',
    },
  ],
  formAndFiles: [
    {
      item: 'include vs require',
      detail: 'include → hilang cuma Warning (header/footer). require_once → hilang langsung Fatal Error & anti muat ganda (config.php, auth.php).',
    },
    {
      item: 'Proteksi .env',
      detail: 'Masukkan .env ke .gitignore (upload .env.example saja). Simpan di luar htdocs atau blokir via .htaccess (<Files ".env"> Require all denied </Files>). Baca pakai parse_ini_file(..., INI_SCANNER_RAW).',
    },
    {
      item: '3 Atribut Form HTML',
      detail: 'action (tujuan), method (get / post), name (kunci di $_GET/$_POST — tanpa name input tidak terkirim!). Checkbox tak dicentang tidak ikut terkirim.',
    },
    {
      item: 'GET vs POST',
      detail: 'GET tampil di URL (cari, filter, bookmark). POST di request body (login, simpan, edit, hapus, logout).',
    },
    {
      item: 'Validasi & Escape',
      detail: 'Validasi saat MASUK: trim(), (int), filter_var($x, FILTER_VALIDATE_EMAIL | INT | URL). Escape saat TAMPIL: htmlspecialchars($x, ENT_QUOTES).',
    },
  ],
  securityChecklist: [
    {
      owasp: 'A01 Broken Access Control',
      threat: 'Buka halaman rahasia langsung / serangan CSRF lintas situs',
      defense: 'Panggil require_login() + exit; di halaman privat. Lindungi tiap POST (termasuk logout) dengan token CSRF random_bytes(32) + hash_equals().',
    },
    {
      owasp: 'A02 Security Misconfiguration',
      threat: 'File .env terbaca lewat browser atau ikut ter-push ke Git',
      defense: 'Taruh .env di luar web root atau blokir via .htaccess (403); .env di .gitignore; jangan tampilkan raw error DB ke pengguna.',
    },
    {
      owasp: 'A04 Cryptographic Failures',
      threat: 'Password polos atau pakai md5() / sha1() cepat ditebak',
      defense: 'Simpan hasil password_hash($pw, PASSWORD_DEFAULT) di VARCHAR(255) dan verifikasi pakai password_verify().',
    },
    {
      owasp: 'A05 Injection (XSS & SQLi)',
      threat: 'Script <script> di komentar atau payload admin\' -- / UNION SELECT',
      defense: 'XSS → htmlspecialchars($s, ENT_QUOTES). SQLi → PDO $pdo->prepare("... ? ...") lalu $st->execute([$q]) tanpa gabung string SQL.',
    },
    {
      owasp: 'A07 Authentication Failures',
      threat: 'Session Fixation, kebocoran username, atau akses tetap jalan pasca-redirect',
      defense: 'session_regenerate_id(true) saat login sukses, pesan gagal generik ("Username atau password salah"), dan wajib exit; setelah header("Location: ...").',
    },
  ],
  topTraps: [
    'Membuka file .php lewat klik ganda (`file://`) tidak menjalankan PHP — wajib lewat `http://localhost/...`.',
    'Di PHP, menggabung teks memakai titik (`.`), BUKAN tanda `+`.',
    'Kutip tunggal `\'Halo $nama\'` mencetak `$nama` mentah; kutip ganda `"Halo $nama"` mengganti dengan isi variabel.',
    'Variabel PHP peka huruf besar/kecil (`$nama !== $NAMA`), tetapi keyword seperti `echo`/`ECHO` tidak peka.',
    '`switch` memakai `==` (longgar) dan rawan lupa `break`; `match` di PHP 8 memakai `===` (ketat) dan otomatis berhenti.',
    'Input form HTML tanpa atribut `name` tidak pernah muncul di `$_POST` atau `$_GET`.',
    '`session_start()` wajib dijalankan sebelum ada HTML, `echo`, atau satu spasi pun sebelum `<?php`.',
    'Setelah `header("Location: login.php");` WAJIB tulis `exit;` — kalau lupa, isi halaman rahasia tetap dikirim server!',
    'Dua panggilan `password_hash("abc", PASSWORD_DEFAULT)` hasilnya selalu berbeda karena salt acak — wajib cek dengan `password_verify()`, bukan `===`.',
    '`htmlspecialchars()` mencegah XSS, BUKAN SQL Injection; SQL Injection hanya tuntas dicegah dengan PDO Prepared Statement (`?`).',
  ],
};
