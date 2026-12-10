export const PHP_MODULES = [
  {
    id: 'p23',
    code: 'Bagian 1 · P23',
    title: 'PHP Modern: Dasar Sisi Server',
    subtitle: 'Dari cara kerja server-side sampai PHP 8 (strict_types, match, named arguments) dan konfigurasi .env',
    recommendedLab: 'php_runner',
    lessons: [
      {
        id: 'p23-1',
        title: 'Cara Kerja PHP di Server, Tag <?php ?>, echo & Kutip',
        duration: '4 menit',
        oneLine: 'PHP dieksekusi di server dan hanya mengirim HTML ke browser — kode PHP aslinya tidak pernah terlihat di View Source.',
        cp: 'Memahami alur request–response PHP di server, perbedaan .html vs .php, echo vs print, dan kutip ganda vs tunggal.',
        recommendedLab: 'php_runner',
        references: [
          { label: 'PHP Manual — What is PHP?', url: 'https://www.php.net/manual/en/intro-whatis.php' },
          { label: 'W3Schools — PHP Syntax & Echo/Print', url: 'https://www.w3schools.com/php/php_syntax.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Bayangkan Restoran: Browser Itu Meja Tamu, PHP Itu Dapur',
            story:
              'Saat Anda membuka file .html biasa, browser langsung membaca dan menampilkan isinya apa adanya. Berbeda dengan .php: browser mengirim permintaan ke web server (seperti Apache/Nginx), lalu "koki" bernama PHP Interpreter memasak semua kode di dalam tag <?php ... ?> dan hanya mengantarkan hasil akhirnya (HTML) ke meja browser.',
            table: {
              headers: ['Langkah', 'Siapa Bekerja', 'Apa yang Terjadi'],
              rows: [
                ['1. Request', 'Browser', 'Meminta http://localhost/hello.php (bukan file://!)'],
                ['2. Terima', 'Web Server', 'Melihat ekstensi .php lalu meneruskannya ke PHP'],
                ['3. Eksekusi', 'PHP Interpreter', 'Menjalankan kode di dalam <?php ... ?>'],
                ['4. Response', 'Browser', 'Hanya menerima HTML jadi — kode PHP tidak ikut terkirim'],
              ],
            },
            takeaway:
              'Karena kode PHP tetap di dapur server, password database atau logika penting tidak bisa diintip lewat "View Page Source" di browser.',
            callout: {
              type: 'warning',
              title: 'Jangan buka .php lewat klik ganda (file://)',
              text: 'Jika dibuka lewat file://, web server tidak ikut bekerja sehingga browser hanya menampilkan teks mentah <?php ... ?>. Selalu akses lewat http://localhost/...',
            },
          },
          {
            tag: 'Sintaks Inti',
            heading: 'Aturan Kecil yang Sering Bikin Error Pertama',
            story:
              'Kode PHP ditulis di antara <?php dan ?> (kalau satu file isinya murni PHP tanpa HTML di bawahnya, tag penutup ?> sering sengaja tidak ditulis agar tidak menyisakan spasi liar). Setiap pernyataan wajib ditutup titik koma (;).',
            highlights: [
              'Kata kunci seperti echo, if, function tidak peka huruf besar/kecil (echo dan ECHO sama saja).',
              'Nama variabel WAJIB peka huruf besar/kecil: $nama dan $NAMA adalah dua kotak berbeda.',
              'Komentar memakai // atau # untuk satu baris, dan /* ... */ untuk beberapa baris.',
            ],
            sqlTitle: 'Contoh PHP — echo vs print',
            sql: `<?php
$nama = "Ayu";
echo "Halo, ", $nama, "!";   // boleh banyak argumen, tanpa return value
print "Selamat belajar.";    // selalu mengembalikan 1 (1 argumen saja)`,
            takeaway:
              'Di praktik harian, developer hampir selalu memakai echo (atau versi pendek <?= $nama ?> di dalam HTML) karena lebih ringkas dan cepat.',
          },
          {
            tag: 'Jebakan Klasik',
            heading: 'Kutip Ganda ("...") Membaca Variabel, Kutip Tunggal (\'...\') Polos',
            story:
              'Ini perbedaan kecil yang sangat sering muncul di soal tebak output. Kutip ganda memindai isi teks dan mengganti $nama dengan nilainya. Kutip tunggal mencetak persis apa adanya, termasuk tanda dolarnya.',
            sqlTitle: 'Contoh PHP — Kutip Ganda vs Tunggal & Operator Titik (.)',
            sql: `<?php
$nama = "Budi";
echo "Halo $nama";      // Output: Halo Budi
echo 'Halo $nama';      // Output: Halo $nama
echo 'Halo ' . $nama;   // Output: Halo Budi (gabung string pakai titik '.')`,
            callout: {
              type: 'tip',
              title: 'Jangan tertukar dengan JavaScript',
              text: 'Di JavaScript kita menggabung teks dengan tanda +. Di PHP, menggabung teks memakai tanda titik (.) atau .=, sedangkan tanda + selalu memaksa penjumlahan angka.',
            },
          },
        ],
        checkpoint: {
          question:
            'Jika $kota = "Yogya"; lalu kita jalankan echo \'Kota: $kota\';, apa yang tampil di browser?',
          options: [
            'Kota: Yogya',
            'Kota: $kota',
            'Error karena kutip tunggal tidak boleh mengandung huruf $',
            'Kosong karena tidak memakai print',
          ],
          correctIndex: 1,
          explanation:
            'Kutip tunggal (\'...\') tidak melakukan interpolasi variabel, sehingga teks $kota dicetak mentah apa adanya.',
        },
      },

      {
        id: 'p23-2',
        title: 'Variabel, Tipe Data, == vs ===, ?? & Kontrol Alur',
        duration: '5 menit',
        oneLine: 'Selalu pakai === untuk perbandingan ketat dan ?? untuk nilai cadangan saat data bisa kosong.',
        cp: 'Memahami 6 tipe dasar PHP, var_dump(), perbandingan == vs ===, null coalescing ??, percabangan, dan perulangan.',
        recommendedLab: 'php_runner',
        references: [
          { label: 'W3Schools — PHP Data Types & Operators', url: 'https://www.w3schools.com/php/php_operators.asp' },
          { label: 'PHP Manual — Comparison Operators', url: 'https://www.php.net/manual/en/language.operators.comparison.php' },
        ],
        steps: [
          {
            tag: 'Tipe Data',
            heading: '6 Tipe Dasar & Cara Mengintipnya dengan var_dump()',
            story:
              'Variabel di PHP selalu diawali tanda $, diikuti huruf atau garis bawah (bukan angka). PHP bersifat loosely typed — Anda tidak wajib menuliskan tipe saat membuat variabel, tetapi PHP tetap menyimpan tipenya di balik layar.',
            table: {
              headers: ['Tipe', 'Contoh', 'Output var_dump()'],
              rows: [
                ['string', '$s = "Halo";', 'string(4) "Halo"'],
                ['int', '$n = 5985;', 'int(5985)'],
                ['float', '$ipk = 3.85;', 'float(3.85)'],
                ['bool', '$lulus = true;', 'bool(true)'],
                ['array', '$a = ["Budi", "Ayu"];', 'array(2) { ... }'],
                ['null', '$x = null;', 'NULL'],
              ],
            },
            takeaway:
              'Kalau ragu isi variabel sebenarnya angka 5 atau teks "5", panggil var_dump($x) saat debugging.',
          },
          {
            tag: 'Jebakan Nomor 1',
            heading: 'Beda == (Longgar) dan === (Ketat) + Operator ??',
            story:
              'Operator == hanya mengecek nilai setelah PHP mencoba menyamakan tipenya secara diam-diam. Jadi "5" == 5 dianggap true! Sebaliknya, === mengecek nilai SEKALIGUS tipe datanya, sehingga "5" === 5 bernilai false.',
            sqlTitle: 'Contoh PHP — === dan Null Coalescing (??)',
            sql: `<?php
var_dump("5" == 5);                 // bool(true)  -> nilai sama, tipe beda
var_dump("5" === 5);                // bool(false) -> tipe string vs int!

$nama = $_GET["nama"] ?? "tamu";    // jika $_GET["nama"] belum ada/null -> "tamu"
echo "Halo $nama";`,
            callout: {
              type: 'warning',
              title: 'Kebiasaan aman di PHP modern',
              text: 'Biasakan selalu memakai === dan !== (termasuk saat mengecek hasil filter_var() atau strpos() yang bisa mengembalikan false maupun 0). Gunakan ?? untuk memberi nilai bawaan tanpa memicu warning "Undefined array key".',
            },
          },
          {
            tag: 'Alur Program',
            heading: 'Percabangan (if / elseif) & Perulangan (for / foreach)',
            story:
              'Struktur if/elseif/else, while, dan for di PHP mirip bahasa C/Java. Yang paling sering dipakai di web adalah foreach untuk menelusuri isi daftar/array tanpa pusing menghitung indeks.',
            sqlTitle: 'Contoh PHP — if/elseif dan foreach',
            sql: `<?php
$skor = 82;
if ($skor >= 80) {
  echo "A";
} elseif ($skor >= 70) {
  echo "B";
} else {
  echo "C";
}

$daftar = ["Budi", "Ayu", "Citra"];
foreach ($daftar as $nama) {
  echo $nama . " ";
}`,
            takeaway:
              'Pakai for saat jumlah langkah sudah jelas (1..10), while saat menunggu kondisi berhenti, dan foreach saat membaca setiap isi array.',
          },
        ],
        checkpoint: {
          question: 'Hasil dari ekspresi ("10" === 10) dan (null ?? "Anonim") berturut-turut adalah...',
          options: [
            'true dan null',
            'false dan "Anonim"',
            'true dan "Anonim"',
            'false dan ""',
          ],
          correctIndex: 1,
          explanation:
            '"10" bertipe string sedangkan 10 bertipe int, sehingga === menghasilkan false. Operator ?? mengambil sisi kanan ("Anonim") ketika sisi kiri null atau belum terdefinisi.',
        },
      },

      {
        id: 'p23-3',
        title: 'Array, Fungsi Bertipe, strict_types, match & Named Args (PHP 8)',
        duration: '5 menit',
        oneLine: 'PHP 8 membuat kode jauh lebih rapi dan aman dari bug tipe diam-diam lewat strict_types, match, dan named arguments.',
        cp: 'Menguasai array indeks/asosiatif, fungsi dengan default & tipe ketat, match vs switch, serta named arguments.',
        recommendedLab: 'php_runner',
        references: [
          { label: 'PHP Manual — Match Expression (PHP 8)', url: 'https://www.php.net/manual/en/control-structures.match.php' },
          { label: 'PHP Manual — Function Arguments & strict_types', url: 'https://www.php.net/manual/en/functions.arguments.php' },
        ],
        steps: [
          {
            tag: 'Array & Fungsi',
            heading: 'Array Indeks vs Array Asosiatif (Key => Value)',
            story:
              'Array indeks menggunakan nomor urut 0, 1, 2 (["Budi", "Ayu"]). Array asosiatif memberi label kunci sendiri (["Budi" => 78, "Ayu" => 92]) — persis seperti kamus atau satu baris data dari database.',
            sqlTitle: 'Contoh PHP — foreach Key => Value',
            sql: `<?php
$nilai = ["Budi" => 78, "Ayu" => 92];
echo "Jumlah: " . count($nilai) . "\\n";

foreach ($nilai as $nama => $skor) {
  echo "$nama: $skor\\n";
}`,
            takeaway:
              'Nanti saat mengambil data dari database dengan PDO, setiap baris tabel akan Anda terima sebagai array asosiatif seperti $row["nama"].',
          },
          {
            tag: 'PHP 8 Modern',
            heading: 'Fungsi Bertipe & declare(strict_types=1);',
            story:
              'Tanpa strict_types, jika fungsi minta int tapi Anda mengirim "5", PHP diam-diam mengubah "5" jadi 5. Dengan menulis declare(strict_types=1); di baris paling pertama file, PHP langsung melempar TypeError begitu tipe argumen salah.',
            sqlTitle: 'Contoh PHP 8 — strict_types & Named Arguments',
            sql: `<?php
declare(strict_types=1);

function luas(float $p, float $l): float {
  return $p * $l;
}

function sapa(string $nama, string $salam = "Halo", int $umur = 20): string {
  return "$salam, $nama ($umur th)";
}

echo luas(5.0, 3.0) . "\\n";
// Named arguments: urutan bebas & bisa loncat parameter default!
echo sapa(umur: 21, nama: "Ayu");`,
            callout: {
              type: 'info',
              title: 'Aturan baris 1 untuk strict_types',
              text: 'declare(strict_types=1); hanya berlaku untuk file tempat ia ditulis, dan wajib berada di pernyataan pertama setelah <?php.',
            },
          },
          {
            tag: 'PHP 8 Modern',
            heading: 'match Menggantikan switch yang Rawan Lupa break',
            story:
              'Di switch klasik, lupa menulis break membuat cabang di bawahnya ikut jalan (fall-through), dan switch memakai perbandingan longgar (==). Di PHP 8, match lebih singkat, otomatis berhenti, memakai ===, dan langsung mengembalikan nilai.',
            table: {
              headers: ['Aspek', 'switch', 'match (PHP 8)'],
              rows: [
                ['Perbandingan', 'Longgar (==)', 'Ketat (===)'],
                ['Butuh break?', 'Ya, lupa break = bug', 'Tidak, otomatis berhenti'],
                ['Mengembalikan nilai?', 'Tidak langsung', 'Ya, bisa langsung $hasil = match(...)'],
                ['Jika tak ada yang cocok', 'Diam saja', 'Error jika tidak ada cabang default'],
              ],
            },
            sqlTitle: 'Contoh PHP 8 — Ekspresi match',
            sql: `<?php
$status = "proses";
$label = match ($status) {
  "diterima" => "Disetujui",
  "menunggu", "proses" => "Sedang diproses",
  default => "Status tidak dikenal",
};
echo $label;`,
          },
        ],
        checkpoint: {
          question:
            'Mengapa ekspresi match ($kode) di PHP 8 lebih aman dibanding switch ($kode) ketika membedakan angka 1 dan string "1"?',
          options: [
            'Karena match otomatis mengubah string menjadi integer',
            'Karena match memakai perbandingan ketat (===) dan tidak butuh break',
            'Karena match hanya menerima tipe data string',
            'Karena switch sudah dihapus di PHP 8',
          ],
          correctIndex: 1,
          explanation:
            'match menggunakan perbandingan identik (===), sehingga 1 dan "1" tidak dianggap sama, dan tiap cabang otomatis berhenti tanpa break.',
        },
      },

      {
        id: 'p23-4',
        title: 'Superglobal ($_GET, $_SERVER), include vs require & .env',
        duration: '5 menit',
        oneLine: 'Pisahkan rahasia ke .env, lindungi dari Git & browser, dan pahami beda include vs require.',
        cp: 'Membaca $_GET/$_SERVER secara aman, membedakan include vs require, serta melindungi file konfigurasi .env.',
        recommendedLab: 'php_runner',
        references: [
          { label: 'PHP Manual — Superglobals ($_GET, $_SERVER)', url: 'https://www.php.net/manual/en/language.variables.superglobals.php' },
          { label: 'W3Schools — PHP Include & Require', url: 'https://www.w3schools.com/php/php_includes.asp' },
        ],
        steps: [
          {
            tag: 'Superglobal',
            heading: 'Membaca URL dengan $_GET dan Info Request lewat $_SERVER',
            story:
              'Superglobal adalah array bawaan PHP yang selalu tersedia di mana saja. Saat pengguna membuka salam.php?nama=Budi, PHP otomatis mengisi $_GET["nama"] dengan "Budi". Karena data URL kelihatan jelas di address bar dan riwayat browser, $_GET jangan pernah dipakai untuk password.',
            sqlTitle: 'Contoh PHP — Membaca $_GET dengan Aman',
            sql: `<?php
$nama = $_GET["nama"] ?? "tamu";
$metode = $_SERVER["REQUEST_METHOD"]; // "GET" atau "POST"
?>
<p>Halo, <?= htmlspecialchars($nama, ENT_QUOTES) ?>! (<?= $metode ?>)</p>`,
            callout: {
              type: 'warning',
              title: 'Jangan percaya $_GET maupun $_SERVER["HTTP_USER_AGENT"]',
              text: 'Semua input dari browser bisa diubah pengguna (termasuk parameter URL dan header User-Agent). Selalu bungkus dengan htmlspecialchars() sebelum dicetak ke HTML.',
            },
          },
          {
            tag: 'Struktur Proyek',
            heading: 'include vs require — Mana yang Dipakai untuk Header vs config.php?',
            story:
              'Agar kode tidak ditulis ulang di banyak halaman, PHP menyediakan include dan require untuk menyisipkan file lain. Bedanya ada pada reaksi PHP saat file yang dipanggil hilang atau salah ketik nama.',
            table: {
              headers: ['Perintah', 'Jika File Hilang', 'Cocok Untuk'],
              rows: [
                ['include / include_once', 'Muncul Warning, skrip LANJUT berjalan', 'Bagian tampilan opsional (header, footer, banner)'],
                ['require / require_once', 'Fatal Error, skrip langsung BERHENTI', 'File wajib: config.php, koneksi DB, auth.php'],
              ],
            },
            takeaway:
              'Tambahkan akhiran _once (require_once) supaya file konfigurasi/fungsi tidak termuat dua kali dan memicu error redeclare.',
          },
          {
            tag: 'Keamanan Konfigurasi',
            heading: 'Menyimpan Rahasia di .env (Bukan di Kode & Bukan di Git)',
            story:
              'Password database dan API key jangan pernah ditulis langsung (hardcode) di file PHP yang diunggah ke GitHub. Simpan nilainya di file .env lokal, cantumkan .env di .gitignore, dan unggah file template kosong .env.example ke Git.',
            sqlTitle: 'Melindungi .env di Apache (.htaccess) & Membacanya di PHP',
            sql: `# File .htaccess (jika .env terpaksa berada di dalam htdocs)
<Files ".env">
  Require all denied
</Files>

# Di config.php (pakai INI_SCANNER_RAW agar nilai tidak diubah otomatis)
<?php
$env = parse_ini_file(__DIR__ . '/.env', false, INI_SCANNER_RAW);
$dbHost = $env['DB_HOST'] ?? '127.0.0.1';
// Jangan pernah echo $env['DB_PASS'] ke browser!`,
            callout: {
              type: 'tip',
              title: 'Cara terbaik melindungi .env',
              text: 'Lebih aman lagi: taruh file .env satu tingkat di LUAR folder publik (htdocs/public), sehingga web server memang tidak pernah bisa menyajikannya lewat URL.',
            },
          },
        ],
        checkpoint: {
          question:
            'File config.php berisi koneksi database yang wajib ada agar aplikasi berjalan. Perintah mana yang paling tepat untuk memuatnya?',
          options: [
            'include "config.php"; karena aplikasi tetap jalan walau file hilang',
            'require_once __DIR__ . "/config.php"; karena aplikasi harus berhenti jika file wajib hilang dan tidak boleh dimuat ganda',
            'echo file_get_contents(".env"); agar langsung tampil',
            '$_GET["config"]',
          ],
          correctIndex: 1,
          explanation:
            'require_once memastikan skrip langsung berhenti (Fatal Error) bila file wajib hilang dan mencegah pemuatan berulang.',
        },
      },
    ],
  },

  {
    id: 'p24',
    code: 'Bagian 2 · P24',
    title: 'Form, Sesi, Autentikasi & Keamanan Dasar',
    subtitle: 'Alur POST, validasi & anti-XSS, login aman dengan password_hash, OWASP Top 10:2025, CSRF, dan PDO anti-SQLi',
    recommendedLab: 'php_security',
    lessons: [
      {
        id: 'p24-1',
        title: 'Alur Form HTML → PHP, GET vs POST & Satu Berkas Dua Tugas',
        duration: '4 menit',
        oneLine: 'Input HTML wajib punya atribut name; pakai GET untuk cari/filter, pakai POST untuk ubah data/login.',
        cp: 'Memahami 3 atribut wajib form (action, method, name), perilaku checkbox, GET vs POST, serta pola satu berkas dua tugas.',
        recommendedLab: 'php_runner',
        references: [
          { label: 'W3Schools — PHP Form Handling', url: 'https://www.w3schools.com/php/php_forms.asp' },
          { label: 'PHP Manual — Dealing with Forms', url: 'https://www.php.net/manual/en/tutorial.forms.php' },
        ],
        steps: [
          {
            tag: 'Alur Form',
            heading: '3 Atribut Wajib di Form HTML (Tanpa name, Data Hilang!)',
            story:
              'Saat tombol Submit ditekan, browser mengumpulkan semua input lalu mengirim HTTP request ke PHP. Ada tiga atribut yang menentukan data sampai atau tidak:',
            table: {
              headers: ['Atribut', 'Fungsinya', 'Jebakan Umum'],
              rows: [
                ['action', 'URL berkas PHP tujuan', 'Jika kosong, dikirim ke berkas yang sama'],
                ['method', 'Cara kirim: get atau post', 'Jika lupa ditulis, bawaannya adalah GET'],
                ['name', 'Nama kunci di $_GET / $_POST', 'Input TANPA name tidak pernah ikut terkirim!'],
              ],
            },
            callout: {
              type: 'info',
              title: 'Perilaku khusus Checkbox',
              text: 'Jika checkbox TIDAK dicentang, browser sama sekali tidak mengirim kuncinya ke PHP. Jadi cek dengan isset($_POST["setuju"]) bukan langsung membaca $_POST["setuju"].',
            },
          },
          {
            tag: 'GET vs POST',
            heading: 'Kapan Pakai GET dan Kapan Wajib POST?',
            story:
              'GET menempelkan data di belakang URL (?cari=php&hal=2), sehingga gampang di-bookmark atau dibagikan, tapi terbuka di riwayat browser dan log server. POST menaruh data di badan (body) request HTTP.',
            table: {
              headers: ['Aspek', 'GET ($_GET)', 'POST ($_POST)'],
              rows: [
                ['Lokasi data', 'Query string di URL', 'HTTP Request Body'],
                ['Terlihat di URL?', 'Ya (bisa di-bookmark)', 'Tidak terlihat di address bar'],
                ['Cocok untuk', 'Pencarian, filter, paginasi', 'Login, daftar, simpan, edit, hapus'],
              ],
            },
            takeaway:
              'Aturan praktis: kalau aksi hanya MEMBACA data → GET. Kalau aksi MENGUBAH data atau membawa password → wajib POST.',
          },
          {
            tag: 'Pola Bersih',
            heading: 'Membaca Input Aman & Pola Satu Berkas Dua Tugas',
            story:
              'Di aplikasi nyata, satu file (misalnya kontak.php) sering bertugas ganda: saat dibuka pertama kali (GET) ia menampilkan formulir; saat dikirim (POST) ia memproses data.',
            sqlTitle: 'Contoh PHP — Pola Satu Berkas Dua Tugas',
            sql: `<?php
$pesan = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $nama = trim($_POST["nama"] ?? "");
  $umur = (int) ($_POST["umur"] ?? 0);
  $pesan = $nama === "" ? "Nama wajib diisi." : "Halo $nama ($umur th)";
}
?>`,
            takeaway:
              'Selalu pakai trim($_POST["..."] ?? "") untuk membuang spasi kosong di awal/akhir dan menghindari error jika kunci belum ada.',
          },
        ],
        checkpoint: {
          question:
            'Sebuah form pendaftaran punya <input type="text" id="email" placeholder="Email"> tanpa atribut name. Apa yang diterima PHP di $_POST["email"]?',
          options: [
            'Nilai teks yang diketik pengguna karena sudah ada id="email"',
            'Tidak ada (null / undefined key) karena browser hanya mengirim input yang memiliki atribut name',
            'Isi placeholder "Email"',
            'Form otomatis berubah menjadi method GET',
          ],
          correctIndex: 1,
          explanation:
            'Atribut id dipakai untuk CSS/JS/label di browser, sedangkan kunci yang dikirim ke PHP di $_GET/$_POST hanya berasal dari atribut name.',
        },
      },

      {
        id: 'p24-2',
        title: 'Validasi Server (filter_var) & Escape Anti-XSS (htmlspecialchars)',
        duration: '4 menit',
        oneLine: 'Aturan emas web: validasi saat data MASUK, escape saat data DITAMPILKAN.',
        cp: 'Memahami mengapa validasi server wajib, memakai filter_var(), dan mencegah XSS dengan htmlspecialchars(..., ENT_QUOTES).',
        recommendedLab: 'php_runner',
        references: [
          { label: 'PHP Manual — filter_var() & Validate Filters', url: 'https://www.php.net/manual/en/function.filter-var.php' },
          { label: 'OWASP — Cross Site Scripting (XSS) Prevention', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
        ],
        steps: [
          {
            tag: 'Validasi Masuk',
            heading: 'Atribut HTML required Bisa Dilewati dalam 2 Detik',
            story:
              'Menaruh required atau type="email" di HTML memang membantu pengguna yang baik hati, tapi penyerang cukup membuka Inspect Element, menghapus required, atau mengirim POST langsung pakai curl. Karena itu validasi di sisi server (PHP) sifatnya WAJIB.',
            sqlTitle: 'Contoh PHP — Validasi dengan filter_var()',
            sql: `<?php
$email = trim($_POST["email"] ?? "");
$umur  = trim($_POST["umur"] ?? "");

if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
  echo "Format email tidak valid.";
}
if (filter_var($umur, FILTER_VALIDATE_INT) === false) {
  echo "Umur harus bilangan bulat.";
}`,
            table: {
              headers: ['Konstanta filter_var()', 'Memeriksa', 'Jika Tidak Valid'],
              rows: [
                ['FILTER_VALIDATE_EMAIL', 'Format alamat email', 'Mengembalikan false'],
                ['FILTER_VALIDATE_INT', 'Bilangan bulat valid', 'Mengembalikan false'],
                ['FILTER_VALIDATE_URL', 'Format URL lengkap', 'Mengembalikan false'],
                ['FILTER_VALIDATE_IP', 'Alamat IPv4/IPv6', 'Mengembalikan false'],
              ],
            },
          },
          {
            tag: 'Anti-XSS (OWASP A05)',
            heading: 'Bahaya XSS: Saat Komentar Pengguna Jadi Script di Browser',
            story:
              'Bayangkan kolom komentar menerima teks <script>alert("dicuri")</script> lalu PHP langsung mencetaknya dengan echo $komentar;. Browser tidak bisa membedakan mana HTML milik Anda dan mana teks milik pengguna — browser langsung menjalankan script jahat tersebut!',
            sqlTitle: 'Contoh PHP — Escape Keluaran dengan htmlspecialchars()',
            sql: `<?php
$komentar = '<script>alert("XSS")</script>';

// BERBAHAYA (XSS):
// echo $komentar;

// AMAN: mengubah < > " ' & menjadi entitas HTML teks biasa
echo htmlspecialchars($komentar, ENT_QUOTES, 'UTF-8');
// Hasil di source: &lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;`,
            takeaway:
              'Pegang satu kalimat ini untuk seluruh mata kuliah web: "Validasi saat data masuk, escape (htmlspecialchars) saat data ditampilkan."',
          },
        ],
        checkpoint: {
          question:
            'Kapan waktu yang PALING TEPAT untuk memanggil htmlspecialchars($data, ENT_QUOTES)?',
          options: [
            'Sebagai pengganti password_hash() sebelum menyimpan password',
            'Tepat saat data akan dicetak/ditampilkan ke dalam HTML',
            'Sebagai pengganti prepared statement SQL',
            'Hanya saat method request berupa GET, tidak perlu untuk POST',
          ],
          correctIndex: 1,
          explanation:
            'htmlspecialchars() adalah pertahanan output escaping terhadap XSS — dipanggil tepat saat mencetak teks ke HTML (baik berasal dari GET, POST, maupun database).',
        },
      },

      {
        id: 'p24-3',
        title: 'Sesi (PHPSESSID), Cookie, Login & Password Hashing',
        duration: '6 menit',
        oneLine: 'HTTP itu pelupa (stateless); session menyimpan identitas di server, dan password wajib di-hash dengan password_hash().',
        cp: 'Membedakan session vs cookie, alur PHPSESSID, 5 langkah login aman, password_hash()/password_verify(), session_regenerate_id(), dan require_login().',
        recommendedLab: 'php_security',
        references: [
          { label: 'PHP Manual — password_hash() & password_verify()', url: 'https://www.php.net/manual/en/function.password-hash.php' },
          { label: 'OWASP — Password Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
        ],
        steps: [
          {
            tag: 'HTTP Stateless',
            heading: 'Kenapa Web Butuh Session & Cookie?',
            story:
              'Setiap permintaan HTTP berdiri sendiri — server langsung "lupa" siapa Anda sedetik setelah halaman terkirim. Agar Anda tidak perlu login ulang di setiap klik halaman, PHP membuat tiket pengenal acak bernama PHPSESSID.',
            table: {
              headers: ['Aspek', 'Session ($_SESSION)', 'Cookie ($_COOKIE)'],
              rows: [
                ['Tempat simpan data', 'Di SERVER (browser cuma pegang ID)', 'Di BROWSER pengguna'],
                ['Keamanan data sensitif', 'Lebih aman (tidak bisa diedit user)', 'Bisa dilihat/diubah dari browser'],
                ['Umur simpan', 'Habis saat tutup browser / idle', 'Bisa diatur bertahan berhari-hari'],
              ],
            },
            callout: {
              type: 'warning',
              title: 'Aturan wajib session_start()',
              text: 'session_start() mengirim header Set-Cookie, jadi WAJIB dipanggil sebelum ada HTML, echo, atau bahkan satu spasi pun sebelum <?php!',
            },
          },
          {
            tag: 'Password Aman (OWASP A04)',
            heading: 'Kenapa password_hash() Bukan md5() atau Teks Polos?',
            story:
              'Jika database bocor dan password disimpan polos (atau pakai md5/sha1 yang super cepat ditebak jutaan kali per detik), semua akun langsung jebol. password_hash($pw, PASSWORD_DEFAULT) memakai algoritma bcrypt yang sengaja dibuat lambat dan otomatis menambahkan salt acak.',
            sqlTitle: 'Contoh PHP — Hash & Verifikasi Password',
            sql: `<?php
// Saat registrasi (simpan hasil 60 karakter ke kolom VARCHAR(255)):
$hash = password_hash("rahasia123", PASSWORD_DEFAULT);
// Contoh hasil: $2y$10$9xK... (dipanggil 2x hasilnya SELALU berbeda!)

// Saat login: JANGAN bandingkan pakai ===, wajib password_verify()!
if (password_verify($inputPassword, $hash)) {
  echo "Password cocok";
}`,
            takeaway:
              'Karena salt-nya acak setiap kali dipanggil, dua hash dari password yang sama akan selalu berbeda. Itulah kenapa verifikasi hanya bisa dilakukan dengan password_verify().',
          },
          {
            tag: '5 Langkah Login Aman',
            heading: 'Urutan Login, session_regenerate_id(), dan Guard require_login()',
            story:
              'Login yang benar bukan sekadar if ($cocok) { $_SESSION["user"] = $u; }. Ada tiga detail keamanan yang sering kelupaan:',
            highlights: [
              'Panggil session_regenerate_id(true) begitu password benar — ini mengganti ID sesi lama agar kebal serangan Session Fixation.',
              'Jika username atau password salah, tampilkan pesan umum "Username atau password salah" (jangan bocorkan apakah username terdaftar).',
              'Setelah header("Location: dasbor.php"); WAJIB tulis exit; — tanpa exit;, sisa kode halaman di bawahnya tetap dieksekusi server!',
            ],
            sqlTitle: 'Contoh PHP — Guard Halaman Terproteksi & Redirect',
            sql: `<?php
function require_login(): void {
  if (empty($_SESSION["user"])) {
    header("Location: login.php");
    exit; // WAJIB! Tanpa exit, isi halaman rahasia tetap terkirim
  }
}`,
          },
        ],
        checkpoint: {
          question:
            'Mengapa setelah password_verify() berhasil kita perlu memanggil session_regenerate_id(true), dan setelah header("Location: ...") wajib memanggil exit;?',
          options: [
            'Agar ukuran cookie lebih kecil dan HTML tampil lebih cepat',
            'session_regenerate_id(true) mencegah pembajakan/fixation sesi lama; exit; menghentikan eksekusi sisa halaman rahasia',
            'Karena PHP tidak bisa menyimpan $_SESSION tanpa exit;',
            'Supaya password di-hash ulang setiap kali login',
          ],
          correctIndex: 1,
          explanation:
            'Mengganti ID sesi pasca-login menutup celah Session Fixation (OWASP A07), dan exit; mencegah server tetap merender konten rahasia setelah mengirim header redirect.',
        },
      },

      {
        id: 'p24-4',
        title: 'OWASP Top 10:2025, Token CSRF & SQL Injection vs PDO Prepared Statement',
        duration: '6 menit',
        oneLine: 'Cegah CSRF dengan token acak + hash_equals(); bunuh SQL Injection tuntas dengan PDO Prepared Statement (?).',
        cp: 'Memetakan risiko OWASP Top 10:2025, menerapkan Synchronizer Token CSRF, memahami 6 langkah SQLi, dan menulis query PDO Prepared Statement.',
        recommendedLab: 'php_security',
        references: [
          { label: 'OWASP — CSRF Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html' },
          { label: 'OWASP — SQL Injection Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
        ],
        steps: [
          {
            tag: 'Peta Risiko OWASP 2025',
            heading: '5 Kategori OWASP Top 10:2025 yang Langsung Kena di PABW',
            story:
              'OWASP merangkum celah keamanan web paling sering terjadi di dunia nyata. Semua praktik yang kita pelajari di P23–P24 langsung memetakan ke daftar ini:',
            table: {
              headers: ['Kode OWASP 2025', 'Nama Risiko', 'Contoh & Penawarnya di PHP'],
              rows: [
                ['A01', 'Broken Access Control', 'Lupa require_login(), celah CSRF → guard + token CSRF'],
                ['A02', 'Security Misconfiguration', 'File .env bisa diakses browser → .htaccess / luar htdocs'],
                ['A04', 'Cryptographic Failures', 'Password polos / md5() → password_hash()'],
                ['A05', 'Injection', 'XSS & SQL Injection → htmlspecialchars() & PDO Prepared Statement'],
                ['A07', 'Authentication Failures', 'Login lemah / sesi lama → password_verify() & session_regenerate_id()'],
              ],
            },
          },
          {
            tag: 'Pertahanan CSRF',
            heading: 'Bagaimana CSRF Menipu Browser, & Cara Token Menghentikannya',
            story:
              'Saat Anda sedang login di web kampus lalu membuka tab situs jahat, situs jahat bisa diam-diam mengirim form POST ke web kampus — dan browser OTOMATIS ikut menempelkan cookie PHPSESSID Anda! Penawarnya (Synchronizer Token): server menyimpan kode acak rahasia di $_SESSION["csrf"] dan menyelipkannya di input hidden form.',
            sqlTitle: 'Contoh PHP — Generate & Verifikasi Token CSRF',
            sql: `<?php
// 1. Buat token acak (simpan di session, cetak di <input type="hidden" name="csrf">)
if (empty($_SESSION["csrf"])) {
  $_SESSION["csrf"] = bin2hex(random_bytes(32));
}

// 2. Di setiap POST yang mengubah data (termasuk logout!):
$token = $_POST["csrf"] ?? "";
if (!hash_equals($_SESSION["csrf"], $token)) {
  http_response_code(403);
  exit("Token CSRF tidak valid.");
}`,
            takeaway:
              'Situs penyerang tidak bisa membaca isi halaman/session Anda, jadi ia tidak pernah tahu nilai tokennya. Selalu bandingkan token dengan hash_equals() agar aman dari timing attack.',
          },
          {
            tag: 'Anti-SQL Injection (OWASP A05)',
            heading: 'Kenapa Penggabungan String SQL Fatal & Cara PDO Menutupnya Total',
            story:
              'SQL Injection terjadi saat input pengguna ditempel langsung ke string SQL. Jika penyerang mengetik admin\' --  pada form login, tanda kutip menutup string username lalu -- mengomentari sisa syarat password sehingga login langsung tembus! Lewat payload \' OR 1=1 --, UNION SELECT, hingga ; DROP TABLE, penyerang bisa mencuri dan menghapus seluruh isi database.',
            sqlTitle: 'Perbandingan Rentan vs Aman (PDO Prepared Statement)',
            sql: `<?php
// RENTAN SQL INJECTION (JANGAN PERNAH!):
// $sql = "SELECT * FROM mahasiswa WHERE nama LIKE '%$q%'";

// AMAN: Struktur SQL & data dikirim terpisah lewat placeholder (?)
$st = $pdo->prepare("SELECT id, nim, nama, prodi FROM mahasiswa WHERE nama LIKE ?");
$st->execute(['%' . $q . '%']);
$rows = $st->fetchAll();`,
            callout: {
              type: 'tip',
              title: 'Kenapa Prepared Statement kebal 100% terhadap payload SQLi?',
              text: 'Database menyusun rencana struktur SQL lebih dulu dari template dengan tanda ?. Nilai dari execute([...]) murni diperlakukan sebagai teks data — tanda kutip (\'), OR 1=1, maupun -- tidak akan pernah dieksekusi sebagai perintah SQL.',
            },
          },
        ],
        checkpoint: {
          question:
            'Penyerang mengetikkan admin\' --  di kolom username yang query-nya ditulis "SELECT * FROM users WHERE username=\'$u\' AND password=\'$p\'". Mengapa login bisa tembus tanpa tahu password?',
          options: [
            'Karena tanda -- menghapus isi tabel users sementara',
            'Karena kutip tunggal menutup string username, lalu -- menjadikan syarat AND password=... sebagai komentar SQL yang diabaikan',
            'Karena PHP otomatis melewati pengecekan password untuk nama admin',
            'Karena PDO selalu mengizinkan login pertama',
          ],
          correctIndex: 1,
          explanation:
            'Di SQL (MySQL dengan spasi setelah --), karakter -- memulai komentar hingga akhir baris, sehingga pengecekan password terpotong dan diabaikan seluruhnya.',
        },
      },
    ],
  },

  {
    id: 'p25',
    code: 'Bagian 3 · P25',
    title: 'Koneksi PHP–MySQL (PDO) & CRUD',
    subtitle: 'Menyambung PHP ke MySQL lewat PDO & .env, CRUD lengkap dengan prepared statement, hingga pemisahan lapisan ringan',
    recommendedLab: 'pdo_crud',
    lessons: [
      {
        id: 'p25-1',
        title: 'MySQLi vs PDO, Skema kampus, .env & Koneksi db.php',
        duration: '5 menit',
        oneLine: 'PDO adalah jembatan universal PHP ke database; kredensial selalu dari .env dan koneksi dibungkus try/catch agar galat mentah tidak bocor.',
        cp: 'Membandingkan MySQLi vs PDO, membaca skema tabel mahasiswa (setup.sql), mengatur .env, dan menulis db.php yang aman.',
        recommendedLab: 'pdo_crud',
        references: [
          { label: 'PHP Manual — PDO (PHP Data Objects)', url: 'https://www.php.net/manual/en/book.pdo.php' },
          { label: 'W3Schools — PHP Connect to MySQL (MySQLi vs PDO)', url: 'https://www.w3schools.com/php/php_mysql_connect.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Kenapa Kita Memilih PDO, Bukan MySQLi?',
            story:
              'Di P24, data dari form hanya hidup sesaat di memori/sesi. Di P25, kita menyimpannya secara permanen di MySQL. PHP menyediakan dua ekstensi: MySQLi dan PDO (PHP Data Objects). Keduanya mendukung prepared statement, tetapi RPS dan Ujian CPMK 4 memakai PDO karena jauh lebih bersih dan siap pindah database.',
            table: {
              headers: ['Aspek', 'MySQLi (MySQL Improved)', 'PDO (PHP Data Objects)'],
              rows: [
                ['Basis data yang didukung', 'Hanya MySQL', '12 sistem basis data berbeda (MySQL, PostgreSQL, SQLite, dll.)'],
                ['Gaya penulisan', 'Berorientasi objek & prosedural', 'Berorientasi objek (konsisten)'],
                ['Prepared statement', 'Didukung', 'Didukung (placeholder ? maupun bernama :nama)'],
                ['Bila pindah basis data', 'Kode & query harus ditulis ulang', 'Cukup ganti DSN (connection string) & sebagian query'],
                ['Penanganan galat', 'connect_error / periksa manual', 'Exception modern: try { } catch (PDOException $e) { }'],
              ],
            },
            takeaway:
              'Ingat kata kuncinya: PDO = 12 database, murni OOP, mendukung named placeholder (:nama), dan error ditangani rapi dengan try/catch.',
          },
          {
            tag: 'Skema & .env',
            heading: 'Menyiapkan Tabel mahasiswa & Kredensial di .env',
            story:
              'Skema tabel dari CPMK 3 (P19–P21) sekarang benar-benar dipakai PHP. Tabel mahasiswa di database kampus memiliki kolom id (PRIMARY KEY + AUTO_INCREMENT) dan reg_date (DEFAULT CURRENT_TIMESTAMP) yang diisi otomatis oleh MySQL — jadi form cukup mengirim nama, nim, dan email.',
            sqlTitle: 'setup.sql & .env (XAMPP/Laragon vs MAMP)',
            sql: `-- setup.sql (impor sekali lewat phpMyAdmin)
CREATE DATABASE IF NOT EXISTS kampus CHARACTER SET utf8mb4;
USE kampus;
CREATE TABLE mahasiswa (
  id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama     VARCHAR(50) NOT NULL,
  nim      VARCHAR(10) NOT NULL,
  email    VARCHAR(50),
  reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# .env (JANGAN masuk Git & JANGAN bisa dibuka dari browser!)
APP_ENV=development
DB_HOST=127.0.0.1
DB_PORT=3306          # XAMPP/Laragon: 3306 (DB_PASS kosong) | MAMP: 8889 (DB_PASS=root)
DB_NAME=kampus
DB_USER=root
DB_PASS=`,
            callout: {
              type: 'warning',
              title: 'Aturan Emas .env dari P23 tetap berlaku!',
              text: 'Jangan pernah menulis password database langsung di db.php, jangan commit .env ke Git, dan jangan pernah mencetak DB_PASS ke halaman HTML.',
            },
          },
          {
            tag: 'Anatomi db.php',
            heading: 'Satu Berkas Koneksi PDO yang Aman & Dipakai Ulang',
            story:
              'Kita cukup membuat satu file db.php lalu memanggilnya lewat require __DIR__ . "/db.php"; di halaman lain. Perhatikan 4 komponen wajibnya: string DSN lengkap dengan charset=utf8mb4, mode ERRMODE_EXCEPTION, mode FETCH_ASSOC, dan blok try/catch yang membedakan tampilan development vs produksi.',
            sqlTitle: 'db.php — Koneksi PDO Aman',
            sql: `<?php
declare(strict_types=1);
require __DIR__ . "/config.php";

$dsn = "mysql:host={$env['DB_HOST']};port={$env['DB_PORT']};"
     . "dbname={$env['DB_NAME']};charset=utf8mb4";

try {
  $pdo = new PDO($dsn, $env["DB_USER"], $env["DB_PASS"], [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
} catch (PDOException $e) {
  error_log($e->getMessage()); // catat detail ke log server
  exit($env["APP_ENV"] === "development"
    ? "Koneksi gagal: " . htmlspecialchars($e->getMessage())
    : "Koneksi gagal.");       // produksi: pesan umum saja!
}`,
            highlights: [
              'ERRMODE_EXCEPTION: tiap galat SQL dilempar sebagai PDOException agar langsung ditangkap blok catch.',
              'FETCH_ASSOC: hasil query langsung berbentuk array asosiatif bernama kolom ($m["nama"]), bukan duplikat indeks angka.',
              'Menutup koneksi secara manual bila perlu cukup menulis $pdo = null;.',
            ],
          },
        ],
        checkpoint: {
          question:
            'Saat APP_ENV bernilai "production" dan koneksi MySQL gagal, mengapa db.php hanya menampilkan "Koneksi gagal." lalu memanggil error_log($e->getMessage())?',
          options: [
            'Karena PHP melarang pemakaian htmlspecialchars() di mode produksi',
            'Agar detail sensitif (nama host, user, struktur DB) tidak bocor ke pengguna, sementara developer tetap bisa menyelidiki penyebabnya di log server',
            'Supaya PDO otomatis mencoba ulang koneksi 3 kali',
            'Karena PDOException tidak memiliki method getMessage() di produksi',
          ],
          correctIndex: 1,
          explanation:
            'Menampilkan pesan galat mentah ke layar (OWASP A10) membocorkan informasi infrastruktur server. Di produksi, tampilkan pesan umum dan simpan detailnya di error_log().',
        },
      },

      {
        id: 'p25-2',
        title: 'INSERT dengan Prepared Statement & Pola Post-Redirect-Get (PRG)',
        duration: '5 menit',
        oneLine: 'Kirim template SQL dulu lewat prepare(), baru kirim data terpisah di execute(); setelah INSERT wajib redirect + exit (PRG).',
        cp: 'Menerapkan INSERT dengan PDO prepared statement (named placeholder), lastInsertId(), validasi + CSRF, dan pola Post-Redirect-Get.',
        recommendedLab: 'pdo_crud',
        references: [
          { label: 'W3Schools — PHP MySQL Prepared Statements', url: 'https://www.w3schools.com/php/php_mysql_prepared_statements.asp' },
          { label: 'OWASP — SQL Injection Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
        ],
        steps: [
          {
            tag: 'Kenapa Prepared Statement?',
            heading: 'Template SQL & Data Dikirim di Dua Jalur Terpisah',
            story:
              'Jika kita merangkai input ke string SQL ("... WHERE nama LIKE \'%$q%\'"), masukan \' OR 1=1 -- akan dianggap bagian dari perintah SQL. Dengan prepared statement, MySQL mem-parsing template SQL terlebih dahulu dengan placeholder kosong, lalu data dari execute([...]) masuk belakangan murni sebagai NILAI — mustahil mengubah struktur query.',
            table: {
              headers: ['Gaya Placeholder', 'Contoh prepare() & execute()', 'Catatan'],
              rows: [
                ['Tanda tanya (?)', 'VALUES (?, ?, ?) → execute([$nama, $nim, $email])', 'Urutan array harus persis sama dengan urutan ?'],
                ['Bernama (:nama)', 'VALUES (:nama, :nim, :email) → execute([":nama" => $nama, ...])', 'Dipakai di P25: lebih mudah dibaca & urutan array bebas!'],
              ],
            },
            callout: {
              type: 'tip',
              title: 'Prepared statement BUKAN pengganti validasi!',
              text: 'Prepared statement menutup SQL Injection, tetapi format NIM (8 digit angka), e-mail valid, dan kolom wajib isi tetap harus dicek lewat validasi_mhs().',
            },
          },
          {
            tag: 'Tiga Langkah INSERT',
            heading: 'Fungsi mhs_tambah() di mahasiswa_repo.php',
            story:
              'Semua query SQL kita kumpulkan di satu file khusus bernama mahasiswa_repo.php. Untuk menambah mahasiswa baru, polanya selalu tiga langkah pendek: prepare() → execute() → lastInsertId().',
            sqlTitle: 'mahasiswa_repo.php — Fungsi mhs_tambah()',
            sql: `<?php
function mhs_tambah(PDO $pdo, string $nama, string $nim, string $email): int
{
  // 1. Kirim template SQL dengan placeholder bernama
  $st = $pdo->prepare(
    "INSERT INTO mahasiswa (nama, nim, email) VALUES (:nama, :nim, :email)"
  );
  // 2. Kirim data terpisah dan jalankan
  $st->execute([":nama" => $nama, ":nim" => $nim, ":email" => $email]);
  // 3. Ambil ID AUTO_INCREMENT yang baru dibuat MySQL
  return (int) $pdo->lastInsertId();
}`,
            takeaway:
              'Perhatikan tipe balik `: int` dan casting `(int) $pdo->lastInsertId()` — karena lastInsertId() bawaan PDO mengembalikan string angka.',
          },
          {
            tag: 'Pola PRG (Post-Redirect-Get)',
            heading: 'Alur Aman tambah.php: CSRF → trim → Validasi → INSERT → Redirect',
            story:
              'Pernah melihat pop-up "Confirm Form Resubmission" lalu data tersimpan ganda saat tekan Refresh (F5)? Itu terjadi jika halaman POST langsung merender HTML. Solusinya adalah pola Post-Redirect-Get (PRG): begitu INSERT sukses, kirim header("Location: index.php?status=tersimpan"); lalu WAJIB exit;.',
            sqlTitle: 'tambah.php (cuplikan pemroses POST)',
            sql: `<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  if (!csrf_valid($_POST["csrf"] ?? null)) {
    http_response_code(403);
    exit("Token CSRF tidak valid.");
  }
  foreach ($nilai as $k => $_) {
    $nilai[$k] = trim($_POST[$k] ?? "");
  }
  $errors = validasi_mhs($nilai["nama"], $nilai["nim"], $nilai["email"]);
  if ($errors === []) {
    mhs_tambah($pdo, $nilai["nama"], $nilai["nim"], $nilai["email"]);
    header("Location: index.php?status=tersimpan");
    exit; // WAJIB agar eksekusi berhenti & refresh tidak kirim ulang!
  }
}`,
            takeaway:
              'Dengan PRG, browser berpindah ke GET index.php?status=tersimpan (memunculkan kotak hijau "Data berhasil disimpan!"). Menekan F5 hanya memuat ulang daftar, tidak menambah baris baru.',
          },
        ],
        checkpoint: {
          question:
            'Mengapa setelah mhs_tambah() berhasil kita memakai pola Post-Redirect-Get (`header("Location: index.php?status=tersimpan"); exit;`)?',
          options: [
            'Karena MySQL tidak akan menyimpan data sebelum ada header Location',
            'Agar ketika pengguna menekan Refresh (F5), browser hanya memuat ulang GET index.php dan tidak mengirim ulang form POST dua kali',
            'Supaya password database ikut terkirim di parameter URL',
            'Untuk menggantikan peran token CSRF',
          ],
          correctIndex: 1,
          explanation:
            'Pola PRG mengubah permintaan terakhir di riwayat browser dari POST menjadi GET, mencegah duplikasi data saat halaman di-refresh.',
        },
      },

      {
        id: 'p25-3',
        title: 'SELECT (Daftar & Satu Baris) dan UPDATE Lewat Form Edit',
        duration: '5 menit',
        oneLine: 'Tampilkan data pakai fetchAll() + e(); ubah data dengan pola ambil-isi-kirim-simpan dan JANGAN PERNAH lupa klausa WHERE id = :id.',
        cp: 'Mengambil semua baris (fetchAll), mengambil 1 baris (fetch ?: null + 404), dan menjalankan UPDATE aman dengan input hidden & WHERE.',
        recommendedLab: 'pdo_crud',
        references: [
          { label: 'W3Schools — PHP MySQL Select Data', url: 'https://www.w3schools.com/php/php_mysql_select.asp' },
          { label: 'W3Schools — PHP MySQL Update Data', url: 'https://www.w3schools.com/php/php_mysql_update.asp' },
        ],
        steps: [
          {
            tag: 'READ: Daftar & 1 Baris',
            heading: 'mhs_semua() untuk Tabel, mhs_cari() untuk Form Edit',
            story:
              'Jika query tidak memuat input pengguna (seperti SELECT seluruh mahasiswa), kita boleh memakai $pdo->query(...)->fetchAll(). Namun begitu ada parameter dari luar (seperti WHERE id = :id), WAJIB pakai prepare() + execute() dan cek hasil fetch() — karena PDO mengembalikan false bila ID tidak ada.',
            sqlTitle: 'mahasiswa_repo.php (mhs_semua & mhs_cari) + guard 404',
            sql: `<?php
function mhs_semua(PDO $pdo): array
{
  return $pdo->query("SELECT id, nama, nim, email FROM mahasiswa ORDER BY id")->fetchAll();
}

function mhs_cari(PDO $pdo, int $id): ?array
{
  $st = $pdo->prepare("SELECT id, nama, nim, email FROM mahasiswa WHERE id = :id");
  $st->execute([":id" => $id]);
  return $st->fetch() ?: null; // ubah false menjadi null agar rapi
}

// Di edit.php — selalu cek apakah barisnya benar-benar ada!
$id  = (int) ($_GET["id"] ?? $_POST["id"] ?? 0);
$mhs = mhs_cari($pdo, $id);
if ($mhs === null) {
  http_response_code(404);
  exit("Data tidak ditemukan.");
}`,
            callout: {
              type: 'warning',
              title: 'Data dari database pun tetap wajib di-escape dengan e()!',
              text: 'Saat menampilkan ke HTML (`<td><?= e($m["nama"]) ?></td>`) atau mengisi form edit (`value="<?= e($nilai["nama"]) ?>"`), selalu lewatkan ke e() / htmlspecialchars() untuk menutup celah Stored XSS.',
            },
          },
          {
            tag: 'Alur 5 Langkah UPDATE',
            heading: 'Pola Ambil–Isi–Kirim–Simpan (2 Permintaan HTTP)',
            story:
              'Mengubah data selalu melibatkan dua permintaan terpisah: permintaan pertama (GET) untuk membuka form yang sudah terisi data lama, dan permintaan kedua (POST) untuk menyimpan perubahan ke MySQL.',
            table: {
              headers: ['Tahap', 'HTTP', 'Apa yang Terjadi'],
              rows: [
                ['1. Klik Edit', 'GET', 'Pengguna klik tautan edit.php?id=2'],
                ['2. Ambil data', 'Server', 'mhs_cari($pdo, 2) mengambil baris lama (404 jika tidak ada)'],
                ['3. Form terisi', 'HTML', 'value="<?= e(...) ?>" diisi data lama + <input type="hidden" name="id"> + token CSRF'],
                ['4. Kirim', 'POST', 'Form dikirim ke edit.php membawa id, token CSRF, dan isian baru'],
                ['5. UPDATE', 'SQL', 'Validasi lulus → mhs_ubah() dengan WHERE id = :id → redirect ?status=diubah'],
              ],
            },
            takeaway:
              'Browser tidak otomatis ingat ID baris mana yang sedang diedit saat POST dikirim — itulah fungsi <input type="hidden" name="id" value="<?= (int) $id ?>">.',
          },
          {
            tag: 'Fungsi mhs_ubah()',
            heading: 'UPDATE dengan Prepared Statement — Awas Lupa WHERE!',
            story:
              'Di mhs_ubah(), kita punya 3 placeholder untuk kolom yang diubah (:nama, :nim, :email) ditambah 1 placeholder wajib untuk pembatas baris (:id). Karena memakai placeholder bernama, urutan kunci di array execute() tidak berpengaruh.',
            sqlTitle: 'mahasiswa_repo.php — Fungsi mhs_ubah()',
            sql: `<?php
function mhs_ubah(PDO $pdo, int $id, string $nama, string $nim, string $email): void
{
  $st = $pdo->prepare(
    "UPDATE mahasiswa SET nama = :nama, nim = :nim, email = :email WHERE id = :id"
  );
  $st->execute([
    ":nama"  => $nama,
    ":nim"   => $nim,
    ":email" => $email,
    ":id"    => $id,
  ]);
}`,
            callout: {
              type: 'warning',
              title: 'Kesalahan paling fatal di ujian & praktikum: lupa WHERE!',
              text: 'Menulis UPDATE mahasiswa SET nama = :nama tanpa WHERE id = :id akan menimpa nama SELURUH mahasiswa di tabel sekaligus!',
            },
          },
        ],
        checkpoint: {
          question:
            'Saat membuka edit.php?id=999 yang tidak ada di database, respons apa yang seharusnya diberikan kode PHP kita?',
          options: [
            'Tetap menampilkan form kosong lalu menjalankan INSERT',
            'Mengembalikan status HTTP 404 (`http_response_code(404)`) dan pesan rapi "Data tidak ditemukan." lalu `exit`',
            'Membiarkan error PHP "Trying to access array offset on false" tampil ke layar',
            'Menghapus baris pertama di tabel mahasiswa',
          ],
          correctIndex: 1,
          explanation:
            'mhs_cari() mengubah hasil `false` dari fetch() menjadi `null`. Jika `$mhs === null`, server wajib mengirim HTTP 404 + pesan rapi lalu exit.',
        },
      },

      {
        id: 'p25-4',
        title: 'DELETE yang Aman, Pemisahan Lapisan Ringan & 7 Cek Keamanan CRUD',
        duration: '6 menit',
        oneLine: 'DELETE wajib lewat POST bertoken + WHERE + rowCount(); pusatkan semua SQL di satu file repo agar aplikasi mudah dirawat dan siap untuk REST API.',
        cp: 'Membangun DELETE aman, menata 3 lapisan ringan (Koneksi, Akses Data, Halaman), dan mengaudit 7 cek keamanan CRUD + skema proyek tim.',
        recommendedLab: 'pdo_crud',
        references: [
          { label: 'W3Schools — PHP MySQL Delete Data', url: 'https://www.w3schools.com/php/php_mysql_delete.asp' },
          { label: 'OWASP Top 10:2025', url: 'https://owasp.org/Top10/2025/' },
        ],
        steps: [
          {
            tag: 'DELETE yang Aman',
            heading: 'Tiga Aturan Wajib Hapus Data: POST + CSRF, WHERE, dan rowCount()',
            story:
              'Jangan pernah membuat tombol hapus memakai tautan biasa `<a href="hapus.php?id=3">`! Permintaan GET tampak di URL, bisa di-bookmark, dipicu crawler, atau dieksploitasi lewat serangan CSRF dari situs lain. Hapus HARUS memakai `<form method="post">` berisi input hidden id dan token CSRF.',
            sqlTitle: 'mahasiswa_repo.php (mhs_hapus) & hapus.php',
            sql: `<?php
// Di mahasiswa_repo.php
function mhs_hapus(PDO $pdo, int $id): int
{
  $st = $pdo->prepare("DELETE FROM mahasiswa WHERE id = :id");
  $st->execute([":id" => $id]);
  return $st->rowCount(); // 1 jika terhapus, 0 jika ID tidak ada
}

// Di hapus.php
if ($_SERVER["REQUEST_METHOD"] !== "POST" || !csrf_valid($_POST["csrf"] ?? null)) {
  http_response_code(403);
  exit("Permintaan tidak valid.");
}
$jumlah = mhs_hapus($pdo, (int) ($_POST["id"] ?? 0));
header("Location: index.php?status=" . ($jumlah > 0 ? "dihapus" : "tidak-ditemukan"));
exit;`,
            takeaway:
              'Tiga aturan DELETE: (1) WHERE id = :id, (2) hanya POST + csrf_valid() — GET ditolak 403, (3) rowCount() membedakan status "dihapus" vs "tidak-ditemukan".',
          },
          {
            tag: 'Pemisahan Lapisan Ringan',
            heading: 'Satu Berkas Satu Tugas: SQL Hanya Ada di mahasiswa_repo.php',
            story:
              'Tanpa perlu framework berat, proyek PHP polos tetap bisa sangat rapi dengan membagi folder menjadi 3 lapisan tanggung jawab. Kalau nanti nama tabel/kolom berubah atau di P26 kita membuat endpoint REST API JSON, kita cukup memanggil 5 fungsi repo yang sama!',
            table: {
              headers: ['Lapisan', 'Berkas di Folder p25/', 'Tugas Utama'],
              rows: [
                ['Koneksi', '.env, config.php, db.php', 'Membaca konfigurasi rahasia & menghasilkan objek $pdo'],
                ['Akses Data (Repo)', 'mahasiswa_repo.php', 'SATU-SATUNYA tempat SQL: mhs_semua, mhs_cari, mhs_tambah, mhs_ubah, mhs_hapus'],
                ['Helper & Keamanan', 'helpers.php, csrf.php, form.php', 'Fungsi e(), validasi_mhs(), token CSRF, dan tampilan form pakai ulang'],
                ['Halaman', 'index.php, tambah.php, edit.php, hapus.php', 'Membaca GET/POST, memanggil fungsi repo, lalu redirect atau render HTML'],
              ],
            },
            highlights: [
              'Ringkasan 5 fungsi repo: mhs_semua() → array baris; mhs_cari($id) → baris/null; mhs_tambah(...) → id baru; mhs_ubah($id, ...) → void; mhs_hapus($id) → jumlah baris (rowCount).',
              'Untuk proyek kelompok dari ERD: mulai dulu dari 1 tabel inti TANPA foreign key, salin pola repo + form + halaman, ganti nama tabel/kolom, baru lanjut ke tabel relasi (JOIN).',
            ],
          },
          {
            tag: 'Audit 7 Cek Keamanan CRUD',
            heading: 'Daftar Periksa Sebelum Menyatakan CRUD Selesai',
            story:
              'Setiap aplikasi CRUD nyata — termasuk ujian CPMK 4 (P27) — dinilai dari 7 pos keamanan berikut yang terhubung langsung ke OWASP Top 10:2025 (A05 Injection, A01 Broken Access Control / CSRF, dan A10 Mishandling of Exceptional Conditions):',
            table: {
              headers: ['#', 'Pemeriksaan', 'Implementasi Wajib'],
              rows: [
                ['1', 'Prepared statement', 'Semua query dengan data pengguna memakai placeholder (:nama / ?)'],
                ['2', 'Validasi saat masuk', 'Wajib isi, format e-mail, NIM 8 digit dicek di validasi_mhs()'],
                ['3', 'Escape saat keluar', 'Semua teks yang dicetak ke HTML lewat e() / htmlspecialchars()'],
                ['4', 'Token CSRF', 'Form tambah, edit, dan hapus memeriksa csrf_valid()'],
                ['5', 'DELETE bukan GET', 'hapus.php menolak GET dengan status 403 Forbidden'],
                ['6', 'Galat tidak bocor', 'Detail galat DB hanya di development; produksi: pesan umum + error_log()'],
                ['7', 'Hak akses minimum', 'Akun root hanya untuk lokal; produksi memakai akun DB terbatas (least privilege)'],
              ],
            },
          },
        ],
        checkpoint: {
          question:
            'Mengapa dalam arsitektur lapisan ringan P25 semua query SQL dikumpulkan di satu file `mahasiswa_repo.php` dan tidak disebar di index.php/tambah.php/edit.php?',
          options: [
            'Karena PHP melarang lebih dari satu file memanggil $pdo->prepare()',
            'Agar bila nama tabel/kolom berubah cukup diperbaiki di satu berkas, dan fungsi repo yang sama dapat langsung dipakai ulang untuk REST API JSON di P26',
            'Supaya file .env tidak perlu dibuat lagi',
            'Agar query SELECT bisa dijalankan tanpa koneksi database',
          ],
          correctIndex: 1,
          explanation:
            'Memisahkan lapisan akses data (repository) membuat perubahan skema terlokalisasi di satu file dan memudahkan pemakaian ulang logika data oleh halaman HTML maupun API JSON.',
        },
      },
    ],
  },
];

// Roadmap slot for upcoming CPMK 4 sessions ("cicilan" for later!)
export const PHP_UPCOMING_MODULES = [
  {
    id: 'p26-soon',
    code: 'Bagian 4 · P26 (Segera)',
    title: 'REST API JSON & Arsitektur Aplikasi',
    subtitle: 'Endpoint JSON, status kode HTTP, dan pemisahan logika di proyek akhir PABW.',
  },
];

export const ALL_PHP_LESSONS = PHP_MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleId: mod.id,
    moduleCode: mod.code,
    moduleTitle: mod.title,
    track: 'cpmk4',
  }))
);
