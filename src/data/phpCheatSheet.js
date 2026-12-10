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
      threat: 'Buka halaman rahasia langsung / serangan CSRF lintas situs / hapus via GET',
      defense: 'Panggil require_login() + exit; di halaman privat. Lindungi tiap POST (tambah, edit, hapus, logout) dengan token CSRF random_bytes(32) + hash_equals(). Tolak GET di hapus.php dengan 403.',
    },
    {
      owasp: 'A02 Security Misconfiguration',
      threat: 'File .env terbaca lewat browser, ikut ter-push ke Git, atau pakai akun root di produksi',
      defense: 'Taruh .env di luar web root atau blokir via .htaccess (403); .env di .gitignore; gunakan akun DB terbatas (least privilege) di produksi.',
    },
    {
      owasp: 'A04 Cryptographic Failures',
      threat: 'Password polos atau pakai md5() / sha1() cepat ditebak',
      defense: 'Simpan hasil password_hash($pw, PASSWORD_DEFAULT) di VARCHAR(255) dan verifikasi pakai password_verify().',
    },
    {
      owasp: 'A05 Injection (XSS & SQLi)',
      threat: 'Script <script> di data/output atau payload admin\' -- / UNION SELECT',
      defense: 'XSS → e() / htmlspecialchars($s, ENT_QUOTES) untuk output (termasuk data dari DB). SQLi → PDO $pdo->prepare("... :nama ...") lalu $st->execute([":nama" => $q]).',
    },
    {
      owasp: 'A07 Authentication Failures',
      threat: 'Session Fixation, kebocoran username, atau akses tetap jalan pasca-redirect',
      defense: 'session_regenerate_id(true) saat login sukses, pesan gagal generik ("Username atau password salah"), dan wajib exit; setelah header("Location: ...").',
    },
    {
      owasp: 'A10 Mishandling of Exceptional Conditions',
      threat: 'Galat database mentah (SQLSTATE, host, nama tabel) bocor ke layar pengguna',
      defense: 'Tangkap PDOException di try/catch, catat detail ke error_log($e->getMessage()), dan tampilkan pesan umum "Koneksi gagal." saat APP_ENV bukan development.',
    },
  ],
  pdoCrudRepo: [
    {
      fn: 'mhs_semua($pdo)',
      sql: 'SELECT id, nama, nim, email FROM mahasiswa ORDER BY id',
      ret: 'array baris (fetchAll)',
      caller: 'index.php (tampilkan tiap kolom dengan e())',
    },
    {
      fn: 'mhs_cari($pdo, $id)',
      sql: 'SELECT ... FROM mahasiswa WHERE id = :id',
      ret: '?array (fetch() ?: null)',
      caller: 'edit.php (jika null → HTTP 404 + exit)',
    },
    {
      fn: 'mhs_tambah($pdo, ...)',
      sql: 'INSERT INTO mahasiswa (nama, nim, email) VALUES (:nama, :nim, :email)',
      ret: 'int ((int) $pdo->lastInsertId())',
      caller: 'tambah.php (CSRF → validasi → INSERT → redirect PRG)',
    },
    {
      fn: 'mhs_ubah($pdo, $id, ...)',
      sql: 'UPDATE mahasiswa SET nama=:nama, nim=:nim, email=:email WHERE id = :id',
      ret: 'void',
      caller: 'edit.php (POST + hidden id + CSRF → UPDATE → redirect)',
    },
    {
      fn: 'mhs_hapus($pdo, $id)',
      sql: 'DELETE FROM mahasiswa WHERE id = :id',
      ret: 'int ($st->rowCount())',
      caller: 'hapus.php (WAJIB POST + CSRF; GET → 403)',
    },
  ],
  pdoLayers: [
    {
      item: 'Koneksi (.env, config.php, db.php)',
      detail: 'DSN mysql:host=...;port=...;dbname=...;charset=utf8mb4, ATTR_ERRMODE => ERRMODE_EXCEPTION, ATTR_DEFAULT_FETCH_MODE => FETCH_ASSOC. XAMPP/Laragon port 3306 (pass kosong); MAMP port 8889 (pass root).',
    },
    {
      item: 'Akses Data (mahasiswa_repo.php)',
      detail: 'Satu-satunya tempat SQL berada (5 fungsi CRUD). Ganti tabel proyek kelompok cukup salin repo & ubah nama tabel/kolom; siap dipakai ulang untuk REST API JSON di P26.',
    },
    {
      item: 'Pola PRG (Post-Redirect-Get)',
      detail: 'Setelah INSERT/UPDATE/DELETE berhasil, kirim header("Location: index.php?status=...") lalu WAJIB exit; agar menekan F5 tidak mengirim form dua kali.',
    },
    {
      item: '7 Cek Keamanan CRUD',
      detail: '1) Prepared statement, 2) Validasi saat masuk, 3) Escape saat keluar (e()), 4) Token CSRF, 5) DELETE bukan GET (403), 6) Galat DB tidak bocor (error_log), 7) Hak akses DB minimum (bukan root di produksi).',
    },
  ],
  topTraps: [
    'Membuka file .php lewat klik ganda (`file://`) tidak menjalankan PHP — wajib lewat `http://localhost/...`.',
    'Di PHP, menggabung teks memakai titik (`.`), BUKAN tanda `+`, dan kutip tunggal `\'Halo $nama\'` tidak membaca variabel.',
    '`switch` memakai `==` (longgar) dan rawan lupa `break`; `match` di PHP 8 memakai `===` (ketat) dan otomatis berhenti.',
    'Input form HTML tanpa atribut `name` tidak pernah muncul di `$_POST` atau `$_GET`.',
    '`session_start()` wajib dijalankan sebelum ada HTML, `echo`, atau satu spasi pun sebelum `<?php`.',
    'Setelah `header("Location: ...")` WAJIB tulis `exit;` — kalau lupa, sisa halaman tetap dieksekusi & pola PRG gagal!',
    'Lupa klausa `WHERE id = :id` pada `UPDATE` atau `DELETE` akan mengubah/menghapus SELURUH baris di tabel sekaligus!',
    'Membuat tombol Hapus memakai tautan `<a href="hapus.php?id=3">` (GET) sangat rawan — hapus wajib `POST` + token CSRF (GET ditolak 403).',
    'PDO Prepared Statement mencegah SQL Injection, BUKAN pengganti validasi input (`validasi_mhs()`) dan BUKAN pengganti escape output (`e()`).',
    'Menampilkan `$e->getMessage()` mentah di produksi membocorkan detail server (OWASP A10) — selalu kirim ke `error_log()` dan tampilkan pesan umum.',
  ],
};
