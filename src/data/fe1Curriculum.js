export const FE1_MODULES = [
  {
    id: 'p2',
    code: 'Bagian 1 · P2',
    title: 'Sejarah Web & Arsitektur HTTP',
    subtitle: 'Dari ARPANET ke SPA/Cloud, DNS, anatomi URL, GET vs POST, status code, dan DevTools Network',
    recommendedLab: 'html_css_sandbox',
    lessons: [
      {
        id: 'p2-1',
        title: 'Internet ≠ Web, Evolusi Web 1.0–Modern & Ekosistem Hosting',
        duration: '4 menit',
        oneLine: 'Internet adalah jalan rayanya (TCP/IP), sedangkan Web adalah salah satu layanan di atasnya (HTML, HTTP, URL).',
        cp: 'Membedakan internet vs web, alur sejarah Web 1.0 → 2.0 → Modern → Web 3.0, serta kapan pakai Static, Dynamic, SPA, atau Cloud.',
        recommendedLab: 'html_css_sandbox',
        references: [
          { label: 'W3C — A Little History of the World Wide Web', url: 'https://www.w3.org/History.html' },
          { label: 'MDN — How the Web works', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Bedakan Internet (Infrastruktur) dan Web (Layanan)',
            story:
              'Tahun 1969 lahir ARPANET (cikal bakal internet), lalu 1983 protokol TCP/IP distandarkan. Barulah tahun 1989–1991 Tim Berners-Lee di CERN menciptakan World Wide Web dengan 3 fondasi: HTML (dokumen), HTTP (aturan kirim), dan URL (alamat). Jadi internet adalah jalan rayanya, sementara Web (bersama email & chat) adalah kendaraan yang lewat di atasnya.',
            table: {
              headers: ['Era', 'Ciri Utama', 'Contoh / Teknologi Kunci'],
              rows: [
                ['Web 1.0 (1990-an)', 'Statis, read-only', 'Homepage manual, Yahoo!, Mosaic/Netscape'],
                ['Web 2.0 (2000-an)', 'Interaktif & sosial (read-write)', 'AJAX (tanpa reload penuh), Wikipedia, Facebook, YouTube'],
                ['Web Modern (2010–kini)', 'Mobile-first, SPA, API, Cloud', 'React/Vue, REST/JSON API, Vercel/Supabase'],
                ['Web 3.0 (2 visi)', 'Semantic Web (2001) & Web3 (~2014)', 'RDF/Linked Data vs Blockchain/DApp'],
              ],
            },
            takeaway:
              'Memahami sejarah menjelaskan kenapa HTTP bersifat stateless dan kenapa arsitektur web terpisah antara klien (browser) dan server.',
          },
          {
            tag: 'Ekosistem Web',
            heading: 'Kapan Pakai Static, Dynamic (PHP), SPA, atau API?',
            story:
              'Di semester PABW ini, Anda berjalan persis seperti alur industri: mulai dari halaman statis (HTML/CSS/JS), lalu dinamis di server (PHP), kemudian API JSON dan cloud.',
            table: {
              headers: ['Kebutuhan Proyek', 'Arsitektur Paling Cocok'],
              rows: [
                ['Portofolio, landing page, jarang berubah', 'Static site (HTML/CSS/JS di GitHub Pages / Netlify)'],
                ['Butuh login, database, halaman beda tiap user', 'Dynamic / Server-rendered (PHP, Laravel)'],
                ['Interaksi intensif mirip aplikasi desktop', 'SPA (React, Vue) berkomunikasi ke API'],
                ['Satu data dipakai web + aplikasi mobile', 'Backend REST/JSON API terpisah + Cloud (Vercel/Supabase)'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Manakah pernyataan yang paling tepat mengenai hubungan antara Internet dan World Wide Web?',
          options: [
            'Internet dan Web adalah dua istilah untuk hal yang persis sama',
            'Internet adalah infrastruktur jaringan (TCP/IP), sedangkan Web adalah salah satu layanan di atasnya berbasis HTML, HTTP, dan URL',
            'Web diciptakan lebih dulu (1969) daripada ARPANET (1991)',
            'Web hanya bisa berjalan tanpa protokol HTTP',
          ],
          correctIndex: 1,
          explanation:
            'Internet adalah jaringan fisiknya (ARPANET 1969, TCP/IP 1983), sedangkan World Wide Web adalah layanan hyperteks yang berjalan di atas internet (Tim Berners-Lee 1989–1991).',
        },
      },
      {
        id: 'p2-2',
        title: 'DNS, Anatomi URL, GET vs POST, Status Code & DevTools Network',
        duration: '5 menit',
        oneLine: 'Setiap kali buka web terjadi 1 putaran HTTP request–response; baca status code & tab Network untuk debugging cepat.',
        cp: 'Memahami alur DNS → IP → Hosting, 6 bagian URL, GET vs POST, arti status code 2xx/3xx/4xx/5xx, header HTTP, dan curl.',
        recommendedLab: 'html_css_sandbox',
        references: [
          { label: 'MDN — What is a URL?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL' },
          { label: 'MDN — HTTP Response Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status' },
        ],
        steps: [
          {
            tag: 'Alur Request',
            heading: 'DNS ("Buku Telepon Internet") & 6 Bagian URL',
            story:
              'Saat Anda mengetik https://uii.ac.id/prodi/informatika?q=pabw#bagian, browser bertanya dulu ke DNS Server untuk menerjemahkan nama domain menjadi alamat IP (mis. 203.0.113.7), lalu mengirim HTTP Request ke server hosting (VPS atau Shared Hosting yang membedakan situs lewat header Host).',
            table: {
              headers: ['Bagian URL', 'Contoh', 'Fungsi'],
              rows: [
                ['Skema / Protokol', 'https://', 'Aturan komunikasi (http, https)'],
                ['Host / Domain', 'uii.ac.id', 'Nama server tujuan'],
                ['Port (opsional)', ':443', 'Pintu layanan (bawaan https 443, http 80)'],
                ['Path', '/prodi/informatika', 'Lokasi sumber daya di server'],
                ['Query String', '?q=pabw', 'Parameter tambahan (dipakai GET)'],
                ['Fragment', '#bagian', 'Lompat posisi di halaman (TIDAK dikirim ke server!)'],
              ],
            },
          },
          {
            tag: 'Bahasa Server',
            heading: 'Status Code 3 Digit, HTTP Headers & curl',
            story:
              'Server selalu membalas dengan kode 3 digit dan header metadata (seperti Content-Type, Location, Set-Cookie). Di Windows PowerShell, pakai curl.exe -I https://uii.ac.id (bukan curl biasa yang cuma alias Invoke-WebRequest) untuk mengintip header secara langsung.',
            table: {
              headers: ['Kelompok', 'Contoh Umum', 'Artinya'],
              rows: [
                ['2xx Sukses', '200 OK, 201 Created, 204 No Content', 'Permintaan berhasil diproses'],
                ['3xx Redirect', '301 Moved Permanently, 302 Found, 304 Not Modified', 'Pindah alamat (bukan error!) / pakai cache'],
                ['4xx Error Klien', '400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found', 'Kesalahan di sisi permintaan / izin / alamat'],
                ['5xx Error Server', '500 Internal Server Error, 502, 503', 'Server gagal / sedang kewalahan'],
              ],
            },
            callout: {
              type: 'tip',
              title: 'Kebiasaan debugging nomor 1',
              text: 'Saat halaman error, tekan F12 → buka tab Network → urutkan kolom Status. Request merah (4xx/5xx) langsung menunjukkan file atau API mana yang bermasalah.',
            },
          },
        ],
        checkpoint: {
          question: 'Pada URL https://uii.ac.id/jadwal?hari=senin#ruang-a, bagian manakah yang TIDAK pernah dikirim browser ke server?',
          options: [
            'https://',
            '/jadwal',
            '?hari=senin',
            '#ruang-a (fragment)',
          ],
          correctIndex: 3,
          explanation:
            'Fragment (#ruang-a) hanya dipakai browser secara lokal untuk menggulir ke elemen dengan id="ruang-a" dan tidak dikirim dalam HTTP request ke server.',
        },
      },
    ],
  },

  {
    id: 'p3',
    code: 'Bagian 2 · P3',
    title: 'HTML5 Semantik, Form, Media & Aksesibilitas',
    subtitle: 'Kerangka dokumen valid, tag semantik, form aksesibel + validasi konstrain, media hemat kuota, dan WCAG 2.2 POUR',
    recommendedLab: 'html_css_sandbox',
    lessons: [
      {
        id: 'p3-1',
        title: 'Anatomi HTML5, Elemen Semantik & Tabel yang Benar',
        duration: '5 menit',
        oneLine: 'Jangan pakai <div> untuk semuanya — pilih tag yang menjelaskan perannya agar pembaca layar, SEO, dan tim paham strukturnya.',
        cp: 'Menyusun dokumen HTML5 valid (lang, charset, viewport, defer), landmark semantik, strong vs b, figure, details, dan tabel aksesibel.',
        recommendedLab: 'html_css_sandbox',
        references: [
          { label: 'MDN — HTML Elements Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements' },
          { label: 'W3Schools — HTML Semantic Elements', url: 'https://www.w3schools.com/html/html5_semantic_elements.asp' },
        ],
        steps: [
          {
            tag: 'Kerangka Wajib',
            heading: 'Anatomi Minimal File HTML5 Produksi',
            story:
              'Setiap file HTML modern harus punya fondasi yang jelas sebelum konten ditulis: <!DOCTYPE html>, atribut lang="id" (agar screen reader melafalkan bahasa Indonesia), meta charset="utf-8" (mencegah teks beraksen rusak/mojibake), meta viewport, <title> deskriptif, dan atribut defer pada <script> agar tidak memblokir tampilan.',
            sqlTitle: 'HTML5 — Kerangka & Landmark Semantik',
            sql: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Katalog Buku — Perpus App</title>
  <script src="app.js" defer></script>
</head>
<body>
  <a href="#main" class="skip">Lewati ke konten utama</a>
  <header>
    <h1>Perpustakaan Kampus</h1>
    <nav aria-label="Utama">...</nav>
  </header>
  <main id="main">
    <article><h2>Buku Baru</h2></article>
    <aside><h2>Peminjaman Saya</h2></aside>
  </main>
  <footer>© 2026 UII</footer>
</body>
</html>`,
            takeaway:
              'Aturan praktis: satu <h1> per halaman untuk judul utama, lalu ikuti urutan h2 → h3 tanpa melompat level.',
          },
          {
            tag: 'Detail Audit',
            heading: 'Elemen Teks, Native Widget & Tabel Data yang Benar',
            story:
              'HTML modern sudah punya accordion native (<details> + <summary>) dan modal native (<dialog>) tanpa JavaScript rumit! Untuk data tabular, <table> wajib memiliki <caption>, <thead>/<tbody>, dan atribut scope="col" / scope="row" — dan jangan pernah memakai <table> untuk layout.',
            table: {
              headers: ['Pasangan / Elemen', 'Perbedaan Penting'],
              rows: [
                ['<strong> vs <b>', '<strong> menandakan penting/bahaya (dibaca tegas screen reader); <b> sekadar tebal visual'],
                ['<em> vs <i>', '<em> penekanan makna; <i> istilah asing/judul tanpa penekanan'],
                ['<figure> + <figcaption>', 'Mengikat gambar + keterangan jadi satu kesatuan semantik'],
                ['<time datetime="2026-09-20">', 'Membuat tanggal bisa dibaca mesin/kalender'],
                ['<details> + <summary>', 'Accordion buka-tutup bawaan browser tanpa JS'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Mengapa atribut lang="id" pada <html> dan <th scope="col"> pada tabel sangat dianjurkan?',
          options: [
            'Agar halaman otomatis diterjemahkan ke bahasa Inggris',
            'Membantu pembaca layar (screen reader) memilih pelafalan bahasa Indonesia dan menghubungkan sel data dengan judul kolomnya',
            'Karena browser menolak menampilkan tabel tanpa scope',
            'Untuk menggantikan kebutuhan CSS Grid',
          ],
          correctIndex: 1,
          explanation:
            'Semantik HTML bukan hiasan: lang="id" mengatur pelafalan screen reader, dan scope="col"/"row" memberi tahu pengguna pembaca layar sel itu milik kolom/baris mana.',
        },
      },
      {
        id: 'p3-2',
        title: 'Form Aksesibel, Validasi Konstrain, Media & WCAG 2.2 (POUR)',
        duration: '5 menit',
        oneLine: 'Label permanen (for↔id) selalu lebih baik dari placeholder, gambar wajib alt + dimensi, dan WCAG berpegang pada POUR.',
        cp: 'Membuat form aksesibel dengan validasi bawaan, gambar responsif (<picture> + width/height + lazy), video ber-caption, dan 4 prinsip WCAG 2.2.',
        recommendedLab: 'html_css_sandbox',
        references: [
          { label: 'MDN — Client-side Form Validation', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation' },
          { label: 'W3C — WCAG 2.2 Quick Reference', url: 'https://www.w3.org/WAI/WCAG22/quickref/' },
        ],
        steps: [
          {
            tag: 'Form & Validasi',
            heading: 'Aturan Emas Form: for↔id, name, type, dan Validasi Konstrain',
            story:
              'Placeholder hilang begitu pengguna mulai mengetik — jadi ia BUKAN pengganti <label>. Sambungkan <label for="email"> ke <input id="email" name="email" type="email" required>. Gunakan atribut konstrain bawaan (required, minlength, min/max, pattern) untuk validasi instan, sambil ingat server tetap wajib memvalidasi ulang!',
            sqlTitle: 'HTML5 — Form Aksesibel & Media Hemat Kuota',
            sql: `<form action="/daftar" method="post">
  <fieldset>
    <legend>Data Anggota</legend>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required aria-describedby="hint">
    <p id="hint">Dipakai untuk notifikasi.</p>
    <button type="submit">Daftar</button>
  </fieldset>
</form>

<!-- Gambar hemat kuota & anti layout-shift (CLS) -->
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" width="1200" height="630" loading="lazy" alt="Mahasiswa membaca di Perpustakaan UII">
</picture>`,
            callout: {
              type: 'info',
              title: '3 Pola Alt Text & Video Aksesibel',
              text: 'Gambar informatif: jelaskan isinya (bukan "gambar mobil"). Gambar dekoratif: tulis alt="" agar dilewati screen reader. Untuk <video>, selalu pasang controls, preload="metadata", dan <track kind="captions" src="id.vtt">.',
            },
          },
          {
            tag: 'Aksesibilitas (A11y)',
            heading: '4 Prinsip WCAG 2.2 (POUR) & Uji Tab 5 Menit',
            story:
              'Aksesibilitas bukan fitur tambahan — ia syarat nyata (WCAG 2.2 AA, audit Lighthouse, PP 71/2019). Pegang singkatan POUR:',
            table: {
              headers: ['Prinsip POUR', 'Artinya', 'Contoh Praktis'],
              rows: [
                ['Perceivable', 'Bisa dilihat/didengar', 'Kontras teks ≥ 4.5:1, alt text, subtitle video, jangan warna saja'],
                ['Operable', 'Bisa dioperasikan', 'Semua tombol bisa di-Tab, target sentuh ≥ 24×24px, :focus-visible'],
                ['Understandable', 'Mudah dipahami', 'lang="id", pesan error jelaskan cara memperbaiki'],
                ['Robust', 'Kompatibel alat bantu', 'HTML valid, aria-label pada tombol ikon SVG'],
              ],
            },
            takeaway:
              'Uji paling cepat: coba navigasi seluruh halaman Anda hanya memakai tombol Tab di keyboard. Kalau Anda bingung fokus ada di mana, jangan hapus outline tanpa pengganti!',
          },
        ],
        checkpoint: {
          question: 'Untuk sebuah gambar ikon hiasan murni (dekoratif) yang tidak menambah informasi apa pun, atribut alt yang benar adalah...',
          options: [
            'Hapus atribut alt sama sekali agar lebih singkat',
            'Tulis alt="" (string kosong) supaya pembaca layar melewatinya dengan rapi',
            'Tulis alt="gambar hiasan keren.png"',
            'Ganti <img> menjadi <div>',
          ],
          correctIndex: 1,
          explanation:
            'Menghapus alt membuat pembaca layar membacakan nama file mentahnya; menulis alt="" memberi sinyal eksplisit bahwa gambar bersifat dekoratif.',
        },
      },
    ],
  },

  {
    id: 'p4',
    code: 'Bagian 3 · P4',
    title: 'CSS Fundamental & Design Token',
    subtitle: 'Cascade & specificity, Box Model border-box, unit modern, warna & tipografi, serta Design Token 2 lapis + tema gelap',
    recommendedLab: 'html_css_sandbox',
    lessons: [
      {
        id: 'p4-1',
        title: 'Cascade, Specificity, Selector Modern & Box Model (border-box)',
        duration: '5 menit',
        oneLine: 'Browser memilih gaya lewat Asal → Specificity → Urutan, dan border-box membuat ukuran kotak bisa ditebak.',
        cp: 'Memahami pemuatan CSS eksternal, cara menghitung specificity, selector :has()/:focus-visible, @layer, serta box-sizing: border-box.',
        recommendedLab: 'html_css_sandbox',
        references: [
          { label: 'MDN — Cascade & Specificity', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity' },
          { label: 'MDN — The CSS Box Model', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model' },
        ],
        steps: [
          {
            tag: 'Cara Kerja CSS',
            heading: 'Kenapa Gaya Anda "Tidak Jalan"? Cek Cascade & Specificity!',
            story:
              'Gunakan selalu <link rel="stylesheet"> eksternal (bisa di-cache, rapi). Urutan muat: tokens.css → base.css → components.css. Saat dua aturan menarget elemen sama, browser memutuskan pemenangnya lewat bobot specificity (Inline → ID → Class/Atribut/Pseudo → Elemen), lalu urutan terakhir jika seri.',
            table: {
              headers: ['Jenis Selector', 'Bobot', 'Contoh'],
              rows: [
                ['Inline style="..."', '1-0-0-0', 'Hindari! Mematikan tema/token'],
                ['ID (#utama)', '0-1-0-0', '#utama p → 0-1-0-1 (sulit ditimpa)'],
                ['Class / Atribut / Pseudo', '0-0-1-0', '.kartu, [type="email"], :focus-visible (rekomendasi utama)'],
                ['Elemen (p, h1)', '0-0-0-1', 'p { color: gray; }'],
              ],
            },
            callout: {
              type: 'warning',
              title: 'Hindari perang specificity & !important',
              text: 'Utamakan selector kelas sederhana. Di proyek besar gunakan @layer reset, base, components, utilities; dan cek panel Styles di DevTools untuk melihat aturan mana yang dicoret.',
            },
          },
          {
            tag: 'Kotak & Unit',
            heading: 'Box Model: Kenapa Baris Pertama CSS Wajib border-box?',
            story:
              'Setiap elemen HTML adalah kotak berlapis: content → padding → border → margin. Tanpa border-box, kotak width: 300px + padding: 20px diam-diam melebar jadi 340px! Dengan box-sizing: border-box, lebar 300px sudah mencakup padding dan border.',
            sqlTitle: 'CSS — Reset border-box & Unit Modern',
            sql: `*, *::before, *::after { box-sizing: border-box; }

.artikel { max-width: 60ch; }                   /* 45–75 karakter agar nyaman dibaca */
h1 { font-size: clamp(1.5rem, 3vw, 2.25rem); }  /* fluid tanpa media query */
.halaman { min-height: 100dvh; }                /* aman dari address bar ponsel */`,
            takeaway:
              'Pakai rem untuk teks & spasi, % untuk lebar wadah/gambar, dvh untuk tinggi layar penuh di ponsel, dan px hanya untuk garis/border tipis (1px).',
          },
        ],
        checkpoint: {
          question: 'Tiga aturan menarget elemen <p id="intro" class="teks">: (1) p { color: gray; }, (2) .teks { color: blue; }, (3) #intro { color: green; }. Warna apa yang tampil?',
          options: [
            'gray karena paling sederhana',
            'blue karena kelas selalu menang',
            'green karena selector ID (#intro, 0-1-0-0) punya specificity tertinggi di antara ketiganya',
            'Tidak satu pun karena terjadi konflik',
          ],
          correctIndex: 2,
          explanation:
            'Bobot ID (0-1-0-0) lebih tinggi daripada class (0-0-1-0) maupun elemen (0-0-0-1). Itulah sebabnya sebaiknya utamakan class agar tidak memicu perang specificity.',
        },
      },
      {
        id: 'p4-2',
        title: 'Warna, Kontras, Position & Design Token 2 Lapis (+ Tema Gelap)',
        duration: '5 menit',
        oneLine: 'Pisahkan token Primitif (nilai mentah) dan Semantik (peran) — mengganti tema gelap cukup menukar blok semantiknya.',
        cp: 'Menggunakan kontras WCAG, position & isolation, serta arsitektur Design Token 2 lapis dan prefers-color-scheme / data-theme.',
        recommendedLab: 'frontend_layout',
        references: [
          { label: 'MDN — Using CSS Custom Properties (Variables)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties' },
          { label: 'MDN — prefers-color-scheme', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme' },
        ],
        steps: [
          {
            tag: 'Design Token',
            heading: 'Dua Lapis Token: Primitif ("Warna Apa") vs Semantik ("Untuk Apa")',
            story:
              'Kalau warna #1D3A8C ditulis langsung di 20 tempat, mengganti warna brand atau menambah tema gelap jadi mimpi buruk. Solusinya: simpan nilai mentah di lapis Primitif (--blue-700), lalu beri nama peran di lapis Semantik (--color-primary). Komponen HANYA boleh memakai lapis Semantik!',
            sqlTitle: 'tokens.css — 2 Lapis Token + Tema Gelap',
            sql: `:root {
  /* LAPIS 1: Primitif (nilai mentah) */
  --blue-700: #1D3A8C;
  --gray-50: #F8FAFC;
  --gray-900: #0F172A;

  /* LAPIS 2: Semantik (peran — dipakai komponen) */
  --color-bg: var(--gray-50);
  --color-fg: var(--gray-900);
  --color-primary: var(--blue-700);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0F172A;
    --color-fg: #E2E8F0;
    --color-primary: #7DA9F7;
  }
}`,
            callout: {
              type: 'tip',
              title: 'Aturan tema gelap & z-index sehat',
              text: 'Hindari hitam mutlak #000 dan putih mutlak #FFF (melelahkan mata). Dan jika melihat z-index: 9999 di proyek, itu "bau kode" — rapikan urutan DOM dan pakai isolation: isolate pada komponen.',
            },
          },
          {
            tag: 'Position & Kontras',
            heading: 'Position Secukupnya & Hukum Kontras 4.5:1',
            story:
              'Sebagian besar layout tidak butuh position: absolute. Gunakan static (bawaan), relative sebagai acuan anak absolute, sticky (top: 0) untuk header tabel/nav, dan fixed untuk elemen mengambang. Selalu pastikan rasio kontras teks normal ≥ 4.5:1 (teks besar ≥ 3:1).',
            takeaway:
              'Ubah satu baris di lapis semantik → seluruh tombol, kartu, dan tautan ikut berubah serempak tanpa cari-ganti manual.',
          },
        ],
        checkpoint: {
          question: 'Mengapa komponen CSS (seperti .btn atau .card) sebaiknya memakai var(--color-primary) daripada langsung var(--blue-700)?',
          options: [
            'Karena browser tidak mendukung angka di nama variabel CSS',
            'Karena --color-primary adalah lapis semantik (peran) sehingga tema gelap atau perubahan warna brand cukup mengganti satu blok token tanpa menyentuh CSS komponen',
            'Karena var(--blue-700) hanya bisa dipakai di HTML',
            'Supaya specificity tombol meningkat',
          ],
          correctIndex: 1,
          explanation:
            'Memisahkan lapis primitif dan semantik membuat komponen tidak terikat warna mentah; tema gelap tinggal menukar nilai token semantik di :root.',
        },
      },
    ],
  },

  {
    id: 'p5',
    code: 'Bagian 4 · P5',
    title: 'Layout Modern: Flexbox & CSS Grid',
    subtitle: 'Sumbu Flexbox 1D, Grid 2D (fr, minmax, auto-fit, span, area bernama), serta pola "Grid untuk halaman, Flex untuk isi"',
    recommendedLab: 'frontend_layout',
    lessons: [
      {
        id: 'p5-1',
        title: 'Flexbox (1 Dimensi): Sumbu Main/Cross, gap & flex-wrap',
        duration: '4 menit',
        oneLine: 'Flexbox mengatur satu arah (baris ATAU kolom); justify-content untuk sumbu utama, align-items untuk sumbu silang.',
        cp: 'Menguasai 4 properti inti Flexbox (display: flex, gap, flex-wrap, flex) serta arah sumbu main vs cross.',
        recommendedLab: 'frontend_layout',
        references: [
          { label: 'MDN — Basic Concepts of Flexbox', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts' },
          { label: 'CSS-Tricks — Complete Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
        ],
        steps: [
          {
            tag: '4 Properti Inti',
            heading: 'Kenapa Tidak Perlu Margin di Tiap Anak? Pakai gap!',
            story:
              'Flexbox menyelesaikan hampir semua kebutuhan susunan satu baris atau satu kolom: navbar (logo kiri, menu kanan), deretan tombol, toolbar form, dan kaki kartu. Pasang display: flex dan gap pada wadah (container), lalu aktifkan flex-wrap: wrap agar item turun baris saat ruang sempit.',
            sqlTitle: 'CSS — Pola Inti Flexbox',
            sql: `.navbar {
  display: flex;
  justify-content: space-between; /* sumbu utama (horizontal di row) */
  align-items: center;            /* sumbu silang (vertikal di row) */
  gap: 1rem;
  flex-wrap: wrap;                /* boleh turun baris di layar kecil */
}
.item { flex: 1 1 12rem; }        /* grow=1, shrink=1, basis=12rem */`,
            table: {
              headers: ['Properti', 'Mengatur Sumbu', 'Nilai Paling Sering Dipakai'],
              rows: [
                ['justify-content', 'Sumbu Utama (Main)', 'flex-start, center, space-between'],
                ['align-items', 'Sumbu Silang (Cross)', 'stretch, center, flex-start'],
                ['flex-direction', 'Arah sumbu utama', 'row (mendatar) atau column (menurun — sumbu berputar!)'],
                ['gap', 'Celah antar item', 'Menggantikan margin di tiap anak'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Jika sebuah wadah flex memakai flex-direction: row, properti apa yang membuat logo berada di ujung kiri dan tombol di ujung kanan serta keduanya sejajar rapi di tengah secara vertikal?',
          options: [
            'justify-content: center; align-items: space-between;',
            'justify-content: space-between; align-items: center;',
            'display: block; float: right;',
            'flex-wrap: nowrap; margin: auto;',
          ],
          correctIndex: 1,
          explanation:
            'Pada flex-direction: row, sumbu utama adalah horizontal (justify-content: space-between) dan sumbu silang adalah vertikal (align-items: center).',
        },
      },
      {
        id: 'p5-2',
        title: 'CSS Grid (2 Dimensi): fr, minmax, auto-fit, Span & Jebakan min-width: 0',
        duration: '5 menit',
        oneLine: 'Grid mengatur baris dan kolom sekaligus; satu baris repeat(auto-fit, minmax(16rem, 1fr)) membuat galeri adaptif tanpa media query!',
        cp: 'Menyusun kerangka halaman 2D dengan Grid, memahami fr/minmax/auto-fit vs auto-fill, penempatan garis/span, dan mengatasi item menolak menyusut.',
        recommendedLab: 'frontend_layout',
        references: [
          { label: 'MDN — CSS Grid Layout', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout' },
          { label: 'CSS-Tricks — Complete Guide to CSS Grid', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/' },
        ],
        steps: [
          {
            tag: 'Grid 2 Dimensi',
            heading: 'Kerangka Halaman + Galeri Adaptif Tanpa Media Query',
            story:
              'Pakai Grid ketika baris DAN kolom harus sejajar bersamaan: kerangka halaman (header–isi–footer setinggi 100dvh), sidebar + konten (16rem 1fr), atau galeri kartu. Unit fr membagi sisa ruang setelah kolom tetap dihitung. Gabungkan repeat(auto-fit, minmax(16rem, 1fr)) agar jumlah kolom otomatis berubah mengikuti lebar layar!',
            sqlTitle: 'CSS — Kerangka Halaman & Galeri Adaptif',
            sql: `/* Kerangka halaman: header auto, konten 1fr, footer auto */
.page { display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh; }

/* Galeri adaptif tanpa media query */
.galeri {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}

/* Penempatan eksplisit */
.banner { grid-column: 1 / -1; } /* membentang dari garis 1 sampai paling ujung */
.utama  { grid-column: span 2; } /* memakan 2 kolom */`,
            callout: {
              type: 'warning',
              title: 'Aturan emas: Grid untuk halaman, Flex untuk komponen (+ min-width: 0)',
              text: 'Keduanya boleh bersarang: Grid menyusun halaman & katalog, lalu Flex menyusun kaki kartu & navbar. Jika teks panjang memaksa kolom Grid melebar keluar batas, tambahkan min-width: 0 pada item grid-nya!',
            },
          },
          {
            tag: 'auto-fit vs auto-fill',
            heading: 'Beda auto-fit vs auto-fill dan Garis Grid',
            story:
              'Jumlah garis grid selalu 1 lebih banyak daripada jumlah kolom (3 kolom punya garis 1, 2, 3, 4; garis -1 artinya ujung kanan). Bedanya auto-fit vs auto-fill muncul saat item sedikit di layar lebar: auto-fit merapatkan dan meregangkan kartu hingga penuh, sedangkan auto-fill menyisakan track kosong.',
            takeaway:
              'Jangan beri height tetap (height: 200px) pada kartu — pakai min-height supaya teks panjang tidak terpotong!',
          },
        ],
        checkpoint: {
          question: 'Pada layout 3 kolom CSS Grid, deklarasi mana yang membuat satu elemen judul membentang penuh dari tepi kiri ke tepi kanan?',
          options: [
            'grid-column: 1 / 3;',
            'grid-column: 1 / -1; (atau 1 / 4)',
            'flex: 1;',
            'min-width: 100vw;',
          ],
          correctIndex: 1,
          explanation:
            'Pada 3 kolom terdapat 4 garis vertikal (1, 2, 3, 4). Garis -1 menunjuk ujung paling akhir, sehingga 1 / -1 membentang penuh semua kolom.',
        },
      },
    ],
  },

  {
    id: 'p6',
    code: 'Bagian 5 · P6',
    title: 'Responsive Mobile-First',
    subtitle: 'Tiga komponen wajib responsif, media query min-width bersatuan rem, media & tabel lentur, serta uji di 360 / 768 / 1280 px',
    recommendedLab: 'frontend_layout',
    lessons: [
      {
        id: 'p6-1',
        title: '3 Komponen Responsif, Meta Viewport & Pola Mobile-First (min-width)',
        duration: '4 menit',
        oneLine: 'Tulis gaya dasar 1 kolom untuk ponsel dulu, lalu tambah kolom di layar lebih lebar lewat @media (min-width: ...rem).',
        cp: 'Memasang meta viewport yang aksesibel, menerapkan urutan Mobile-First dengan breakpoint berbasis isi dalam satuan rem.',
        recommendedLab: 'frontend_layout',
        references: [
          { label: 'MDN — Responsive Design', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design' },
          { label: 'MDN — Using Media Queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using' },
        ],
        steps: [
          {
            tag: '3 Syarat Mutlak',
            heading: 'Tanpa Meta Viewport, Ponsel Mengecilkan Halaman 980px!',
            story:
              'Halaman responsif butuh tiga hal berurutan: (1) <meta name="viewport" content="width=device-width, initial-scale=1.0"> (jangan kunci user-scalable=no agar pembaca bisa zoom!), (2) tata letak lentur (fr, %, minmax), dan (3) @media query hanya ketika susunan perlu berubah bentuk.',
            sqlTitle: 'responsif.css — Pola Mobile-First (1 → 2 → 3 Kolom)',
            sql: `/* 1. Dasar: ponsel (tanpa media query) */
.isi { display: grid; grid-template-columns: 1fr; gap: 1rem; }

/* 2. Tablet mulai 48rem (~768px) */
@media (min-width: 48rem) {
  .kisi { grid-template-columns: repeat(2, 1fr); }
}

/* 3. Desktop mulai 60rem (~960px) */
@media (min-width: 60rem) {
  .isi  { grid-template-columns: 16rem 1fr; }
  .kisi { grid-template-columns: repeat(3, 1fr); }
}`,
            callout: {
              type: 'info',
              title: 'Ingat 2 hal tentang @media',
              text: 'Titik henti (breakpoint) diambil dari kapan isi mulai terasa sempit (pakai satuan rem agar ikut skala font), bukan dari merek HP! Selain itu, @media TIDAK menambah bobot specificity selector di dalamnya.',
            },
          },
        ],
        checkpoint: {
          question: 'Mengapa pendekatan Mobile-First menggunakan @media (min-width: ...) lebih dianjurkan dibanding mengunci titik henti per merek HP?',
          options: [
            'Karena max-width sudah tidak didukung di Chrome',
            'Gaya dasar langsung ringan untuk layar sempit lalu menambah kolom saat ruang cukup berdasarkan kebutuhan isi, bukan daftar perangkat yang cepat usang',
            'Karena @media (min-width) otomatis meningkatkan specificity menjadi 1-0-0-0',
            'Supaya pengguna ponsel tidak bisa melakukan zoom',
          ],
          correctIndex: 1,
          explanation:
            'Mobile-first menulis layout 1 kolom sederhana sebagai default lalu menambahkan aturan saat layar makin lebar (min-width dalam rem).',
        },
      },
      {
        id: 'p6-2',
        title: 'Media Lentur, Tabel Bergulir & Uji 3 Lebar (360 / 768 / 1280 px)',
        duration: '4 menit',
        oneLine: 'Hilangkan gulir mendatar di 360px dengan max-width: 100%, overflow-x: auto pada tabel, dan min-width: 0 pada teks panjang.',
        cp: 'Mencegah overflow horizontal pada gambar, video, tabel, dan teks panjang, serta menguji halaman pada 360px, 768px, 1280px, dan zoom 200%.',
        recommendedLab: 'frontend_layout',
        references: [
          { label: 'MDN — Responsive Images', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images' },
          { label: 'Chrome DevTools — Device Mode', url: 'https://developer.chrome.com/docs/devtools/device-mode' },
        ],
        steps: [
          {
            tag: 'Anti Rusak di Ponsel',
            heading: '3 Penyebab Utama Gulir Mendatar & Obat Tepatnya',
            story:
              'Satu elemen berlebar piksel tetap (mis. gambar 900px atau tabel lebar) cukup untuk merusak seluruh halaman ponsel dengan scrollbar mendatar. Pasang 3 pelindung ini sejak awal:',
            sqlTitle: 'kasus.css — Pelindung Gambar, Tabel & Teks Panjang',
            sql: `/* 1. Gambar mengecil bila perlu, tidak melampaui ukuran aslinya */
img { max-width: 100%; height: auto; }

/* 2. Tabel lebar bergulir sendiri di dalam wadahnya */
.tabel-bungkus { overflow-x: auto; }

/* 3. URL/kata panjang tidak melebarkan kolom Grid/Flex */
.kartu__isi { min-width: 0; overflow-wrap: anywhere; }`,
            table: {
              headers: ['Pilihan', 'Perbedaan'],
              rows: [
                ['max-width: 100% vs width: 100%', 'max-width mengecil bila sempit (tidak pecah membesar); width selalu memaksa penuh'],
                ['cover vs contain', 'cover penuhi area (tepi boleh terpotong); contain tampilkan utuh (boleh ada ruang sisa)'],
                ['3 Lebar Uji Wajib', '360 px (ponsel 1 kolom) · 768 px (tablet 2 kolom) · 1280 px (desktop penuh) + zoom 200%'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Sebuah tabel jadwal berisi 8 kolom memaksa seluruh halaman ponsel (360px) bergulir ke samping. Perbaikan mana yang paling tepat?',
          options: [
            'Kecilkan font tabel menjadi 4px',
            'Bungkus <table> di dalam wadah dengan overflow-x: auto agar tabel bergulir sendiri tanpa merusak lebar halaman',
            'Hapus meta viewport dari <head>',
            'Tambahkan width: 900px pada <body>',
          ],
          correctIndex: 1,
          explanation:
            'Wadah overflow-x: auto mengisolasi gulir horizontal hanya pada tabel sehingga teks dan navigasi halaman tetap rapi di 360px.',
        },
      },
    ],
  },
];

export const ALL_FE1_LESSONS = FE1_MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleId: mod.id,
    moduleCode: mod.code,
    moduleTitle: mod.title,
    track: 'cpmk1a',
  }))
);
