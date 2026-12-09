export const FE1_LESSON_EXERCISES = {
  // =========================================================================
  // P2 — SEJARAH WEB & ARSITEKTUR HTTP
  // =========================================================================
  'p2-1': {
    topicKey: 'web_http',
    practice: {
      type: 'parsons_order',
      title: 'Praktek: Urutkan Timeline Evolusi Web (1969 → Modern)',
      prompt:
        'Susun 5 tonggak sejarah web di bawah ini dari yang paling awal (atas) hingga paling modern (bawah).',
      items: [
        { id: 'arpanet', text: '1969 — ARPANET lahir sebagai jaringan riset (cikal bakal internet) & TCP/IP distandarkan (1983)' },
        { id: 'www', text: '1989–1991 — Tim Berners-Lee (CERN) menciptakan WWW (HTML, HTTP, URL) & situs pertama info.cern.ch' },
        { id: 'web1', text: '1990-an — Web 1.0 statis (read-only), homepage manual, browser Mosaic & Netscape' },
        { id: 'web2', text: '2000-an — Web 2.0 interaktif & sosial (read-write), dipicu AJAX, Wikipedia, YouTube' },
        { id: 'modern', text: '2010-an–kini — Web Modern: Mobile-first, SPA (React/Vue), REST/JSON API, & Cloud' },
      ],
      initialOrder: ['web2', 'arpanet', 'modern', 'www', 'web1'],
      correctOrder: ['arpanet', 'www', 'web1', 'web2', 'modern'],
      hints: [
        'Ingat: infrastruktur internet (ARPANET 1969) lahir 20 tahun sebelum WWW (1989).',
        'Urutan era web selalu berurutan: WWW → Web 1.0 statis → Web 2.0 AJAX/sosial → Web Modern SPA/API/Cloud.',
      ],
      explanation:
        'Internet (ARPANET/TCP-IP) adalah pondasinya, lalu WWW lahir 1989–1991, berkembang dari Web 1.0 (statis) → Web 2.0 (interaktif) → Web Modern (SPA/API/Cloud).',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p2-1-a',
          question: 'Teknologi kunci pada era Web 2.0 yang memungkinkan pembaruan sebagian halaman tanpa reload penuh adalah...',
          options: ['ARPANET', 'AJAX', 'FTP', 'HTML 1.0'],
          correctIndex: 1,
          explanation: 'AJAX (Asynchronous JavaScript and XML) memungkinkan browser meminta data di latar belakang tanpa memuat ulang seluruh halaman.',
        },
        {
          id: 'me-p2-1-b',
          question: 'Anda membuat website portofolio pribadi yang isinya jarang berubah dan tidak butuh login/database. Pilihan paling tepat adalah...',
          options: [
            'Static site (HTML/CSS/JS di GitHub Pages / Netlify)',
            'Server khusus 4 node database terdistribusi',
            'Aplikasi desktop saja',
            'Wajib memakai blockchain Web3',
          ],
          correctIndex: 0,
          explanation: 'Konten yang jarang berubah tanpa logika server paling cepat, murah, dan sederhana dijalankan sebagai static site.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P2-1: Urutan Alur Belajar & Ekosistem Web PABW',
        prompt: 'Urutkan 4 tahap evolusi arsitektur web dari paling sederhana ke paling terpisah (sesuai alur materi PABW):',
        items: [
          { id: 'static', text: 'Static Site — berkas HTML/CSS/JS siap saji tanpa server logic' },
          { id: 'dynamic', text: 'Dynamic / Server-Rendered — server PHP membuat HTML tiap request' },
          { id: 'spa_api', text: 'SPA + Backend REST/JSON API — front-end dan back-end terpisah' },
          { id: 'cloud', text: 'Cloud On-Demand — deploy ke Vercel / Railway / Supabase tanpa beli hardware' },
        ],
        initialOrder: ['cloud', 'dynamic', 'static', 'spa_api'],
        correctOrder: ['static', 'dynamic', 'spa_api', 'cloud'],
      },
    },
  },

  'p2-2': {
    topicKey: 'web_http',
    practice: {
      type: 'parsons_order',
      title: 'Praktek: Urutkan 4 Langkah Saat Browser Membuka www.situs-a.id',
      prompt: 'Susun urutan yang terjadi di balik layar mulai dari pengguna mengetik URL sampai halaman tampil di layar.',
      items: [
        { id: 'dns_q', text: '1. Browser mengirim DNS Query menanyakan alamat IP dari www.situs-a.id' },
        { id: 'dns_a', text: '2. DNS Server membalas dengan alamat IP server hosting (mis. 203.0.113.7)' },
        { id: 'http_req', text: '3. Browser mengirim HTTP Request (beserta header Host: www.situs-a.id) ke IP tersebut' },
        { id: 'http_res', text: '4. Server Hosting membalas dengan HTTP Response (Status Code + Header + HTML/CSS)' },
      ],
      initialOrder: ['http_req', 'dns_a', 'http_res', 'dns_q'],
      correctOrder: ['dns_q', 'dns_a', 'http_req', 'http_res'],
      hints: [
        'Browser belum tahu IP server sebelum bertanya ke DNS Server.',
        'Setelah IP didapat, barulah HTTP Request dikirim lalu dijawab dengan HTTP Response.',
      ],
      explanation:
        'Alur klien-server selalu: DNS query → DNS mengembalikan IP → HTTP Request ke IP server → HTTP Response ke browser.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p2-2-a',
          question: 'Saat menjalankan `curl.exe -I https://uii.ac.id` muncul `HTTP/1.1 301 Moved Permanently` dengan `Location: https://www.uii.ac.id`. Artinya...',
          options: [
            'Server UII sedang mati (error kritis)',
            'Normal — server memberi tahu bahwa URL dialihkan permanen ke https://www.uii.ac.id',
            'File tidak ditemukan (Not Found)',
            'Password salah',
          ],
          correctIndex: 1,
          explanation: 'Kode 3xx adalah redirect (pengalihan), bukan error. Browser otomatis mengikuti header Location.',
        },
        {
          id: 'me-p2-2-b',
          question: 'Pada Windows PowerShell, mengapa kita disarankan mengetik `curl.exe -I` alih-alih `curl -I`?',
          options: [
            'Karena Windows tidak mendukung HTTPS',
            'Karena `curl` di PowerShell adalah alias Invoke-WebRequest, bukan binary curl asli',
            'Karena `-I` hanya bekerja di Linux',
            'Supaya otomatis mengikuti redirect',
          ],
          correctIndex: 1,
          explanation: 'Di PowerShell Windows, `curl` adalah alias Invoke-WebRequest sehingga perlu memanggil `curl.exe` agar memakai curl asli.',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P2-2: Temukan 2 Kesalahan pada Request & URL Ini',
        prompt: 'Klik tepat 2 baris yang bermasalah (keamanan pengiriman password & kesalahan URL/header), lalu pilih penjelasannya.',
        codeLines: [
          '1) GET /cari?q=pabw HTTP/1.1',
          '2) GET /login?user=budi&pass=rahasia123 HTTP/1.1',
          '3) Host: uii.ac.id',
          '4) GET /profil#section-nilai HTTP/1.1  <-- berharap server membaca #section-nilai',
          '5) Accept: text/html',
        ],
        vulnerableLines: [2, 4],
        fixQuestion: 'Diagnosis mana yang tepat untuk kedua baris bermasalah tersebut?',
        fixOptions: [
          'Baris 2 mengirim password lewat GET (terlihat di URL/riwayat — wajib POST di body), dan baris 4 salah kaprah karena fragment (#section-nilai) tidak pernah dikirim ke server.',
          'Baris 1 tidak boleh memakai query string, dan baris 3 salah nama header.',
          'Baris 2 sudah aman selama memakai HTTP/1.1, cukup ganti baris 5.',
          'Hanya baris 4 yang salah; password boleh dikirim lewat GET.',
        ],
        correctFixIndex: 0,
        explanation:
          'Password wajib dikirim melalui POST (dan HTTPS), sedangkan fragment `#...` hanya diproses browser secara lokal.',
      },
    },
  },

  // =========================================================================
  // P3 — HTML5 SEMANTIK, FORM, MEDIA & AKSESIBILITAS
  // =========================================================================
  'p3-1': {
    topicKey: 'html_a11y',
    practice: {
      type: 'web_code',
      title: 'Praktek: Susun Kerangka Halaman Semantik & Tabel Aksesibel',
      prompt:
        'Lengkapi potongan HTML5 berikut agar menggunakan tag semantik `<header>`, `<main>`, `<footer>`, satu `<h1>`, dan tabel data yang punya `<caption>` serta `<th scope="col">`.',
      starterCode: `<div class="atas">
  <h1>Perpustakaan Kampus</h1>
</div>
<div class="tengah">
  <table>
    <!-- Tambahkan caption & thead dengan th scope="col" -->
    <tbody>
      <tr><td>Clean Code</td><td>20 Sep</td></tr>
    </tbody>
  </table>
</div>
<div class="bawah">© 2026 UII</div>`,
      solutionCode: `<header>
  <h1>Perpustakaan Kampus</h1>
</header>
<main>
  <table>
    <caption>Jadwal Peminjaman</caption>
    <thead>
      <tr>
        <th scope="col">Buku</th>
        <th scope="col">Tenggat</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Clean Code</th>
        <td><time datetime="2026-09-20">20 Sep</time></td>
      </tr>
    </tbody>
  </table>
</main>
<footer>© 2026 UII</footer>`,
      hints: [
        'Ganti `<div class="atas">`, `<div class="tengah">`, dan `<div class="bawah">` menjadi `<header>`, `<main>`, dan `<footer>`.',
        'Di dalam `<table>`, tambahkan `<caption>Jadwal Peminjaman</caption>` dan `<thead><tr><th scope="col">Buku</th><th scope="col">Tenggat</th></tr></thead>`.',
      ],
      requiredPatterns: [
        { pattern: '<header\\b', label: 'Menggunakan landmark <header>' },
        { pattern: '<main\\b', label: 'Menggunakan landmark <main>' },
        { pattern: '<footer\\b', label: 'Menggunakan landmark <footer>' },
        { pattern: '<caption\\b', label: 'Tabel memiliki <caption>' },
        { pattern: '<th[^>]*scope=["\']col["\']', label: 'Header kolom memakai <th scope="col">' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p3-1-a',
          question: 'Manakah perbedaan paling tepat antara `<strong>` dan `<b>` dalam HTML5?',
          options: [
            'Keduanya identik di semua pembaca layar',
            '`<strong>` menyampaikan makna penting/penekanan semantik; `<b>` sekadar penebalan visual tanpa penekanan makna',
            '`<b>` lebih dianjurkan untuk peringatan bahaya',
            '`<strong>` tidak membuat teks menjadi tebal',
          ],
          correctIndex: 1,
          explanation: '`<strong>` membawa makna urgensi/kepentingan bagi screen reader dan mesin, bukan sekadar gaya tebal.',
        },
        {
          id: 'me-p3-1-b',
          question: 'Elemen HTML5 native manakah yang membuat accordion buka-tutup (seperti FAQ) tanpa JavaScript?',
          options: [
            '<div class="accordion">',
            '<details> bersama <summary>',
            '<table scope="col">',
            '<figure> bersama <time>',
          ],
          correctIndex: 1,
          explanation: 'Pasangan `<details>` dan `<summary>` didukung native di seluruh browser modern sebagai accordion aksesibel tanpa JS.',
        },
      ],
      codingTask: {
        type: 'web_code',
        title: 'Ujian Bab P3-1: Buat Kartu Artikel dengan figure & time',
        prompt:
          'Tulis elemen `<article>` berisi `<h2>`, `<figure>` dengan `<img src="buku.jpg" alt="Sampul buku Clean Code">` dan `<figcaption>`, serta `<time datetime="2026-09-20">20 Sep 2026</time>`.',
        starterCode: `<article>
  <h2>Ulasan Buku</h2>
  <!-- Tambahkan figure + img(alt) + figcaption dan time(datetime) -->
</article>`,
        solutionCode: `<article>
  <h2>Ulasan Buku</h2>
  <figure>
    <img src="buku.jpg" alt="Sampul buku Clean Code">
    <figcaption>Clean Code — Robert C. Martin</figcaption>
  </figure>
  <p>Terbit: <time datetime="2026-09-20">20 Sep 2026</time></p>
</article>`,
        requiredPatterns: [
          { pattern: '<article\\b', label: 'Memakai <article>' },
          { pattern: '<figure\\b', label: 'Memakai <figure>' },
          { pattern: '<figcaption\\b', label: 'Memakai <figcaption>' },
          { pattern: '<img[^>]*alt=["\'][^"\']+["\']', label: 'Gambar memiliki alt informatif' },
          { pattern: '<time[^>]*datetime=["\'][^"\']+["\']', label: 'Memakai <time datetime="...">' },
        ],
      },
    },
  },

  'p3-2': {
    topicKey: 'html_a11y',
    practice: {
      type: 'web_code',
      title: 'Praktek: Buat Form Aksesibel dengan Label for↔id & Validasi Konstrain',
      prompt:
        'Buat `<form method="post">` yang memiliki `<label for="email">` terhubung ke `<input id="email" name="email" type="email" required>` dan tombol `<button type="submit">Daftar</button>`.',
      starterCode: `<form action="/daftar" method="post">
  <!-- Jangan cuma placeholder! Pasang label for="email" & input lengkap -->
  <input placeholder="Masukkan email">
  <button type="submit">Daftar</button>
</form>`,
      solutionCode: `<form action="/daftar" method="post">
  <label for="email">Email Kampus</label>
  <input id="email" name="email" type="email" required autocomplete="email">
  <button type="submit">Daftar</button>
</form>`,
      hints: [
        'Pastikan nilai `for="email"` pada `<label>` sama persis dengan `id="email"` pada `<input>`.',
        'Tambahkan `name="email"`, `type="email"`, dan `required` pada `<input>`.',
      ],
      requiredPatterns: [
        { pattern: '<label[^>]*for=["\']email["\']', label: '<label for="email"> terpasang' },
        { pattern: '<input[^>]*id=["\']email["\']', label: '<input id="email"> terhubung' },
        { pattern: '<input[^>]*name=["\']email["\']', label: 'Atribut name="email" ada agar data terkirim' },
        { pattern: '<input[^>]*type=["\']email["\']', label: 'Memakai type="email"' },
        { pattern: '\\brequired\\b', label: 'Validasi bawaan required aktif' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p3-2-a',
          question: 'Mengapa menuliskan atribut `width` dan `height` secara eksplisit pada `<img>` sangat disarankan?',
          options: [
            'Agar gambar selalu pecah di layar lebar',
            'Mencegah layout shift (CLS) karena browser memesan ruang dimensi gambar sebelum file selesai diunduh',
            'Supaya gambar tidak butuh atribut alt',
            'Untuk menonaktifkan lazy loading',
          ],
          correctIndex: 1,
          explanation: 'Browser menggunakan rasio width/height untuk memesan ruang lebih dulu sehingga halaman tidak melompat-lompat (CLS).',
        },
        {
          id: 'me-p3-2-b',
          question: 'Dalam prinsip WCAG 2.2 (POUR), memastikan seluruh tombol bisa dioperasikan hanya dengan keyboard termasuk prinsip...',
          options: ['Perceivable', 'Operable', 'Understandable', 'Robust'],
          correctIndex: 1,
          explanation: 'Operable memastikan setiap interaksi antarmuka bisa dioperasikan (termasuk keyboard, fokus logis, target sentuh ≥ 24×24px).',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P3-2: Audit Aksesibilitas pada Snippet HTML Ini',
        prompt: 'Klik tepat 2 baris yang melanggar praktik aksesibilitas (tombol ikon tanpa nama aksesibel & video tanpa kontrol/caption), lalu pilih perbaikannya.',
        codeLines: [
          '<a href="#main" class="skip">Lewati ke konten utama</a>',
          '<button><svg viewBox="0 0 24 24"></svg></button>',
          '<img src="dekorasi.svg" alt="">',
          '<video autoplay src="kuliah.mp4"></video>',
          '<label for="nim">NIM</label><input id="nim" name="nim" required>',
        ],
        vulnerableLines: [2, 4],
        fixQuestion: 'Perbaikan aksesibilitas mana yang benar untuk kedua baris di atas?',
        fixOptions: [
          'Tambahkan `aria-label="Cari"` (atau teks deskriptif) pada `<button>` di baris 2, lalu ganti `<video autoplay>` menjadi `<video controls preload="metadata">` lengkap dengan `<track kind="captions">`.',
          'Hapus `alt=""` di baris 3 dan hapus skip link di baris 1.',
          'Ganti `<button>` menjadi `<div onclick="...">` agar lebih singkat.',
          'Tambahkan `novalidate` pada baris 5.',
        ],
        correctFixIndex: 0,
        explanation:
          'Tombol ikon tanpa teks wajib punya `aria-label`, dan `<video>` harus memberi kontrol kepada pengguna (`controls`) serta `<track kind="captions">` tanpa autoplay berbunyi.',
      },
    },
  },

  // =========================================================================
  // P4 — CSS FUNDAMENTAL & DESIGN TOKEN
  // =========================================================================
  'p4-1': {
    topicKey: 'css_tokens',
    practice: {
      type: 'web_code',
      title: 'Praktek: Reset border-box, Panjang Baris 60ch & :focus-visible',
      prompt:
        'Tulis CSS yang menerapkan `box-sizing: border-box` ke `*, *::before, *::after`, membatasi lebar bacaan `.artikel` dengan `max-width: 60ch`, dan memberi indikator fokus aksesibel pada `button:focus-visible`.',
      starterCode: `/* 1. Reset box-sizing global */

.artikel {
  /* 2. Batasi panjang baris 60ch */
}

button:focus-visible {
  /* 3. Beri outline 2px solid */
}`,
      solutionCode: `*, *::before, *::after {
  box-sizing: border-box;
}

.artikel {
  max-width: 60ch;
  line-height: 1.6;
}

button:focus-visible {
  outline: 2px solid #1D3A8C;
  outline-offset: 2px;
}`,
      hints: [
        'Tulis `*, *::before, *::after { box-sizing: border-box; }` di bagian atas.',
        'Tambahkan `max-width: 60ch;` di dalam `.artikel` dan `outline: 2px solid ...;` di `button:focus-visible`.',
      ],
      requiredPatterns: [
        { pattern: 'box-sizing\\s*:\\s*border-box', label: 'Menerapkan box-sizing: border-box' },
        { pattern: 'max-width\\s*:\\s*60ch', label: 'Membatasi panjang baris dengan 60ch' },
        { pattern: ':focus-visible', label: 'Menggunakan pseudo-class :focus-visible' },
        { pattern: 'outline\\s*:', label: 'Menetapkan outline fokus yang terlihat' },
      ],
      forbiddenPatterns: [
        { pattern: '!important', label: 'Tidak memakai !important' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p4-1-a',
          question: 'Mengapa atribut `style="..."` (inline CSS) sebaiknya dihindari pada proyek nyata?',
          options: [
            'Karena browser tidak mendukung inline CSS lagi',
            'Karena bobot specificity-nya tertinggi (1-0-0-0), tidak bisa ditimpa oleh tema/token, dan menyulitkan perawatan',
            'Karena inline CSS memperlambat DNS',
            'Karena hanya bisa mengatur warna teks',
          ],
          correctIndex: 1,
          explanation: 'Inline style punya specificity 1-0-0-0 sehingga menimpa stylesheet eksternal dan merusak konsistensi tema.',
        },
        {
          id: 'me-p4-1-b',
          question: 'Untuk tinggi layar penuh di ponsel agar tidak terpotong address bar yang bergerak naik-turun, satuan modern yang tepat adalah...',
          options: ['100px', '100dvh', '100em', '100ch'],
          correctIndex: 1,
          explanation: 'Dynamic viewport height (`100dvh`) menyesuaikan otomatis saat address bar browser ponsel muncul atau tersembunyi.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P4-1: Urutkan Bobot Specificity dari Terlemah ke Terkuat',
        prompt: 'Susun 4 tingkat selector CSS ini dari bobot specificity paling rendah (atas) ke paling tinggi (bawah):',
        items: [
          { id: 'el', text: 'Elemen: p { ... }  (0-0-0-1)' },
          { id: 'cls', text: 'Class / Atribut / Pseudo-class: .catatan:hover  (0-0-1-0)' },
          { id: 'id', text: 'ID: #utama  (0-1-0-0)' },
          { id: 'inline', text: 'Inline: style="color: red"  (1-0-0-0)' },
        ],
        initialOrder: ['id', 'el', 'inline', 'cls'],
        correctOrder: ['el', 'cls', 'id', 'inline'],
      },
    },
  },

  'p4-2': {
    topicKey: 'css_tokens',
    practice: {
      type: 'web_code',
      title: 'Praktek: Pisahkan Design Token Primitif & Semantik + Tema Gelap',
      prompt:
        'Definisikan token primitif (`--blue-700`, `--gray-50`) dan token semantik (`--color-bg`, `--color-primary`) di `:root`, lalu tukar nilai `--color-bg` di dalam `@media (prefers-color-scheme: dark)` dan pakai `var(--color-primary)` pada `.btn`.',
      starterCode: `:root {
  --blue-700: #1D3A8C;
  --gray-50: #F8FAFC;
  /* Buat token semantik --color-bg dan --color-primary */
}

@media (prefers-color-scheme: dark) {
  :root {
    /* Tukar nilai --color-bg untuk mode gelap */
  }
}

.btn {
  background: ...;
}`,
      solutionCode: `:root {
  --blue-700: #1D3A8C;
  --gray-50: #F8FAFC;
  --color-bg: var(--gray-50);
  --color-primary: var(--blue-700);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0F172A;
    --color-primary: #7DA9F7;
  }
}

.btn {
  background: var(--color-primary);
}`,
      hints: [
        'Tulis `--color-bg: var(--gray-50);` dan `--color-primary: var(--blue-700);` di `:root`.',
        'Di `.btn`, pakai `background: var(--color-primary);` (lapis semantik, bukan langsung `--blue-700`).',
      ],
      requiredPatterns: [
        { pattern: '--color-bg\\s*:', label: 'Token semantik --color-bg didefinisikan' },
        { pattern: '--color-primary\\s*:', label: 'Token semantik --color-primary didefinisikan' },
        { pattern: 'prefers-color-scheme\\s*:\\s*dark', label: 'Blok tema gelap prefers-color-scheme: dark ada' },
        { pattern: '\\.btn[^{]*\\{[^}]*var\\(--color-primary\\)', label: 'Komponen .btn memakai token semantik var(--color-primary)' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p4-2-a',
          question: 'Berapa rasio kontras minimum WCAG AA untuk teks normal agar mudah dibaca?',
          options: ['1.5:1', '3:1', '4.5:1', '10:1'],
          correctIndex: 2,
          explanation: 'WCAG AA mensyaratkan rasio kontras minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar (≥ 24px / 19px bold) atau batas komponen.',
        },
        {
          id: 'me-p4-2-b',
          question: 'Melihat `z-index: 9999` di stylesheet merupakan sinyal masalah apa, dan bagaimana perbaikannya?',
          options: [
            'Tanda performa halaman sangat cepat',
            'Tanda tumpukan elemen sudah tak terkendali — rapikan urutan DOM dan pakai `isolation: isolate` pada komponen',
            'Syarat wajib agar navbar bisa memakai Flexbox',
            'Cara mengganti warna tema gelap',
          ],
          correctIndex: 1,
          explanation: 'Nilai z-index raksasa adalah "bau kode"; gunakan `isolation: isolate` untuk membuat konteks tumpukan lokal yang rapi.',
        },
      ],
      codingTask: {
        type: 'web_code',
        title: 'Ujian Bab P4-2: Tulis Token Semantik & Komponen .card',
        prompt:
          'Buat `:root` dengan `--space-4: 1rem;` dan `--card-pad: var(--space-4);`, lalu terapkan `padding: var(--card-pad);` pada `.card`.',
        starterCode: `:root {
  /* definisikan --space-4 dan --card-pad */
}

.card {
  
}`,
        solutionCode: `:root {
  --space-4: 1rem;
  --card-pad: var(--space-4);
}

.card {
  padding: var(--card-pad);
}`,
        requiredPatterns: [
          { pattern: '--space-4\\s*:\\s*1rem', label: 'Primitif --space-4: 1rem' },
          { pattern: '--card-pad\\s*:\\s*var\\(--space-4\\)', label: 'Semantik --card-pad merujuk --space-4' },
          { pattern: '\\.card[^{]*\\{[^}]*padding\\s*:\\s*var\\(--card-pad\\)', label: '.card memakai var(--card-pad)' },
        ],
      },
    },
  },

  // =========================================================================
  // P5 — LAYOUT MODERN: FLEXBOX & GRID
  // =========================================================================
  'p5-1': {
    topicKey: 'layout_responsive',
    practice: {
      type: 'web_code',
      title: 'Praktek: Susun Navbar Flexbox dengan space-between, center & wrap',
      prompt:
        'Lengkapi `.navbar` memakai `display: flex`, `justify-content: space-between`, `align-items: center`, `gap: 1rem`, dan `flex-wrap: wrap` agar rapi di semua lebar.',
      previewHtml: `<nav class="navbar"><strong style="font-family:sans-serif">PABW</strong><div style="display:flex;gap:8px"><a href="#">Beranda</a><a href="#">Katalog</a><button>Masuk</button></div></nav>`,
      starterCode: `.navbar {
  display: flex;
  /* atur distribusi ujung-ke-ujung, rata tengah vertikal, gap, dan wrap */
}`,
      solutionCode: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}`,
      hints: [
        'Sumbu utama (kiri-kanan): `justify-content: space-between;`. Sumbu silang (atas-bawah): `align-items: center;`.',
        'Tambahkan `gap: 1rem;` dan `flex-wrap: wrap;` agar item turun rapi bila layar sempit.',
      ],
      requiredPatterns: [
        { pattern: 'display\\s*:\\s*flex', label: 'display: flex aktif' },
        { pattern: 'justify-content\\s*:\\s*space-between', label: 'justify-content: space-between' },
        { pattern: 'align-items\\s*:\\s*center', label: 'align-items: center' },
        { pattern: 'gap\\s*:', label: 'Menggunakan gap (bukan margin di anak)' },
        { pattern: 'flex-wrap\\s*:\\s*wrap', label: 'Mengizinkan flex-wrap: wrap' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p5-1-a',
          question: 'Pada toolbar form berisi `<input>` dan `<button>`, deklarasi apa yang membuat input memanjang mengisi ruang sisa sementara tombol tetap selebar isinya?',
          options: [
            'Pasang `flex: 1` pada input dan `flex: 0 0 auto` (atau default) pada tombol',
            'Pasang `width: 50%` pada keduanya',
            'Gunakan `position: absolute` pada tombol',
            'Pasang `flex-direction: column`',
          ],
          correctIndex: 0,
          explanation: '`flex: 1` pada input membuatnya tumbuh mengisi ruang tersisa tanpa menghitung persen manual.',
        },
        {
          id: 'me-p5-1-b',
          question: 'Kapan Anda sebaiknya beralih dari Flexbox ke CSS Grid?',
          options: [
            'Saat menyusun satu baris tombol sejajar',
            'Saat baris DAN kolom harus sejajar sekaligus dalam dua dimensi (mis. kerangka halaman atau galeri kartu seragam)',
            'Saat ingin mengganti warna teks',
            'Flexbox tidak pernah boleh dipakai bersama Grid',
          ],
          correctIndex: 1,
          explanation: 'Flexbox unggul di satu dimensi (1D), sedangkan Grid dirancang untuk menyusun baris dan kolom sekaligus (2D).',
        },
      ],
      codingTask: {
        type: 'web_code',
        title: 'Ujian Bab P5-1: Baris Kartu Flex Adaptif',
        prompt:
          'Buat `.baris` memakai `display: flex`, `flex-wrap: wrap`, dan `gap: 1rem`, serta `.kartu` dengan `flex: 1 1 12rem;`.',
        starterCode: `.baris {

}
.kartu {

}`,
        solutionCode: `.baris {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.kartu {
  flex: 1 1 12rem;
}`,
        requiredPatterns: [
          { pattern: 'display\\s*:\\s*flex', label: 'display: flex' },
          { pattern: 'flex-wrap\\s*:\\s*wrap', label: 'flex-wrap: wrap' },
          { pattern: 'gap\\s*:', label: 'Memakai gap' },
          { pattern: 'flex\\s*:\\s*1\\s+1\\s+12rem', label: '.kartu memakai flex: 1 1 12rem' },
        ],
      },
    },
  },

  'p5-2': {
    topicKey: 'layout_responsive',
    practice: {
      type: 'web_code',
      title: 'Praktek: Galeri Grid Adaptif Tanpa Media Query (auto-fit + minmax)',
      prompt:
        'Buat `.galeri` menggunakan `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))`, dan `gap: 1rem`. Tambahkan juga `.kartu__isi { min-width: 0; }` agar teks panjang tidak melebarkan kolom.',
      previewHtml: `<div class="galeri"><div class="kartu__isi" style="padding:10px;border:1px solid #ccc">Kartu 1</div><div class="kartu__isi" style="padding:10px;border:1px solid #ccc">Kartu 2</div><div class="kartu__isi" style="padding:10px;border:1px solid #ccc">Kartu 3</div></div>`,
      starterCode: `.galeri {
  display: grid;
  /* tulis grid-template-columns dengan repeat(auto-fit, minmax(16rem, 1fr)) */
  gap: 1rem;
}

.kartu__isi {
  /* izinkan item menyusut */
}`,
      solutionCode: `.galeri {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}

.kartu__isi {
  min-width: 0;
}`,
      hints: [
        'Tulis persis `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));`.',
        'Pada `.kartu__isi`, tambahkan `min-width: 0;`.',
      ],
      requiredPatterns: [
        { pattern: 'display\\s*:\\s*grid', label: 'display: grid aktif' },
        { pattern: 'repeat\\(\\s*auto-fit\\s*,\\s*minmax\\(\\s*16rem\\s*,\\s*1fr\\s*\\)\\s*\\)', label: 'Memakai repeat(auto-fit, minmax(16rem, 1fr))' },
        { pattern: 'min-width\\s*:\\s*0', label: 'Menambahkan min-width: 0 anti-overflow' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p5-2-a',
          question: 'Apa perbedaan `auto-fit` dan `auto-fill` pada `grid-template-columns` ketika jumlah kartu sedikit di layar sangat lebar?',
          options: [
            'Keduanya menghasilkan tampilan identik',
            '`auto-fit` menutup track kosong dan merapatkan/meregangkan kartu; `auto-fill` menyisakan track kosong',
            '`auto-fill` hanya bisa dipakai di Flexbox',
            '`auto-fit` menghapus gap antar kartu',
          ],
          correctIndex: 1,
          explanation: '`auto-fit` meruntuhkan track yang kosong sehingga kartu terisi penuh, sedangkan `auto-fill` mempertahankan ruang track kosong.',
        },
        {
          id: 'me-p5-2-b',
          question: 'Sebuah halaman punya header, konten utama lentur, dan footer menempel di bawah layar penuh ponsel. Pola Grid yang benar adalah...',
          options: [
            'display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh;',
            'display: grid; height: 500px;',
            'display: flex; grid-column: 1 / -1;',
            'position: fixed; bottom: 0; pada seluruh halaman',
          ],
          correctIndex: 0,
          explanation: '`grid-template-rows: auto 1fr auto` dengan `min-height: 100dvh` membuat area konten (`1fr`) otomatis mengisi sisa tinggi layar.',
        },
      ],
      codingTask: {
        type: 'web_code',
        title: 'Ujian Bab P5-2: Kerangka Halaman 2 Kolom (Sidebar 16rem + Konten 1fr)',
        prompt:
          'Tulis `.page` dengan `display: grid`, `grid-template-rows: auto 1fr auto`, `min-height: 100dvh`, dan `.isi` dengan `display: grid`, `grid-template-columns: 16rem 1fr`, `gap: 1.5rem`.',
        starterCode: `.page {

}
.isi {

}`,
        solutionCode: `.page {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100dvh;
}
.isi {
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 1.5rem;
}`,
        requiredPatterns: [
          { pattern: 'grid-template-rows\\s*:\\s*auto\\s+1fr\\s+auto', label: 'Baris halaman auto 1fr auto' },
          { pattern: 'min-height\\s*:\\s*100dvh', label: 'min-height: 100dvh' },
          { pattern: 'grid-template-columns\\s*:\\s*16rem\\s+1fr', label: 'Sidebar 16rem dan konten 1fr' },
        ],
      },
    },
  },

  // =========================================================================
  // P6 — RESPONSIVE MOBILE-FIRST
  // =========================================================================
  'p6-1': {
    topicKey: 'layout_responsive',
    practice: {
      type: 'web_code',
      title: 'Praktek: Tulis CSS Mobile-First (1 Kolom → 48rem → 60rem)',
      prompt:
        'Buat `.isi` 1 kolom (`grid-template-columns: 1fr`) sebagai gaya dasar ponsel, lalu ubah menjadi 2 kolom (`repeat(2, 1fr)`) mulai `@media (min-width: 48rem)` dan 3 kolom (`repeat(3, 1fr)`) mulai `@media (min-width: 60rem)`.',
      starterCode: `/* Dasar: 1 kolom untuk layar sempit */
.isi {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet: 48rem -> 2 kolom */

/* Desktop: 60rem -> 3 kolom */`,
      solutionCode: `.isi {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 48rem) {
  .isi { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 60rem) {
  .isi { grid-template-columns: repeat(3, 1fr); }
}`,
      hints: [
        'Gunakan `@media (min-width: 48rem) { .isi { grid-template-columns: repeat(2, 1fr); } }`.',
        'Tambahkan blok kedua untuk `@media (min-width: 60rem)` dengan `repeat(3, 1fr)`.',
      ],
      requiredPatterns: [
        { pattern: 'grid-template-columns\\s*:\\s*1fr', label: 'Gaya dasar 1 kolom (1fr)' },
        { pattern: '@media\\s*\\(\\s*min-width\\s*:\\s*48rem\\s*\\)', label: 'Breakpoint tablet 48rem (min-width)' },
        { pattern: 'repeat\\(\\s*2\\s*,\\s*1fr\\s*\\)', label: '2 kolom di tablet' },
        { pattern: '@media\\s*\\(\\s*min-width\\s*:\\s*60rem\\s*\\)', label: 'Breakpoint desktop 60rem (min-width)' },
        { pattern: 'repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)', label: '3 kolom di desktop' },
      ],
      forbiddenPatterns: [
        { pattern: 'max-width\\s*:', label: 'Konsisten memakai min-width (Mobile-First)' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p6-1-a',
          question: 'Apa yang terjadi di ponsel jika `<meta name="viewport" content="width=device-width, initial-scale=1.0">` lupa dipasang?',
          options: [
            'CSS Grid tidak berfungsi sama sekali',
            'Browser ponsel memakai lebar bawaan ~980px lalu mengecilkan seluruh halaman hingga teks tampak sangat kecil',
            'Halaman langsung menampilkan error 404',
            'Font otomatis berubah jadi 48px',
          ],
          correctIndex: 1,
          explanation: 'Tanpa meta viewport, browser ponsel menganggap halaman dibuat untuk desktop (~980px) lalu memperkecilnya secara paksa.',
        },
        {
          id: 'me-p6-1-b',
          question: 'Mengapa atribut `user-scalable=no` atau `maximum-scale=1` sebaiknya TIDAK ditulis pada meta viewport?',
          options: [
            'Karena menghalangi pengguna memperbesar (zoom) teks untuk aksesibilitas',
            'Karena membuat gambar tidak bisa dimuat',
            'Karena membatalkan media query',
            'Karena wajib dihapus oleh DNS',
          ],
          correctIndex: 0,
          explanation: 'Mengunci skala zoom melanggar aksesibilitas karena pengguna berpenglihatan rendah tidak bisa memperbesar teks.',
        },
      ],
      codingTask: {
        type: 'web_code',
        title: 'Ujian Bab P6-1: Meta Viewport + Breakpoint Sidebar 60rem',
        prompt:
          'Tulis tag `<meta name="viewport" content="width=device-width, initial-scale=1.0">` serta aturan `@media (min-width: 60rem)` yang mengatur `.isi { grid-template-columns: 16rem 1fr; }`.',
        starterCode: `<!-- Pasang meta viewport di sini -->

<style>
.isi { display: grid; grid-template-columns: 1fr; }
/* Tambahkan media query 60rem untuk sidebar 16rem + konten 1fr */
</style>`,
        solutionCode: `<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
.isi { display: grid; grid-template-columns: 1fr; }
@media (min-width: 60rem) {
  .isi { grid-template-columns: 16rem 1fr; }
}
</style>`,
        requiredPatterns: [
          { pattern: 'name=["\']viewport["\']', label: 'Tag meta viewport terpasang' },
          { pattern: 'width=device-width', label: 'Memuat width=device-width' },
          { pattern: 'initial-scale=1', label: 'Memuat initial-scale=1' },
          { pattern: '@media\\s*\\(\\s*min-width\\s*:\\s*60rem\\s*\\)', label: 'Media query min-width: 60rem' },
          { pattern: 'grid-template-columns\\s*:\\s*16rem\\s+1fr', label: 'Sidebar 16rem dan konten 1fr' },
        ],
      },
    },
  },

  'p6-2': {
    topicKey: 'layout_responsive',
    practice: {
      type: 'web_code',
      title: 'Praktek: Pasang 3 Pelindung Anti-Overflow (Gambar, Tabel, Teks Panjang)',
      prompt:
        'Tulis 3 aturan CSS pelindung: (1) `img` memakai `max-width: 100%; height: auto;`, (2) `.tabel-bungkus` memakai `overflow-x: auto;`, dan (3) `.kartu__isi` memakai `min-width: 0; overflow-wrap: anywhere;`.',
      starterCode: `img {

}
.tabel-bungkus {

}
.kartu__isi {

}`,
      solutionCode: `img {
  max-width: 100%;
  height: auto;
}
.tabel-bungkus {
  overflow-x: auto;
}
.kartu__isi {
  min-width: 0;
  overflow-wrap: anywhere;
}`,
      hints: [
        'Gambar: `max-width: 100%; height: auto;` agar proporsi tidak gepeng.',
        'Tabel: `overflow-x: auto;` pada wadahnya; Teks panjang: `min-width: 0; overflow-wrap: anywhere;`.',
      ],
      requiredPatterns: [
        { pattern: 'img\\s*\\{[^}]*max-width\\s*:\\s*100%', label: 'img memakai max-width: 100%' },
        { pattern: 'img\\s*\\{[^}]*height\\s*:\\s*auto', label: 'img menjaga rasio dengan height: auto' },
        { pattern: 'overflow-x\\s*:\\s*auto', label: '.tabel-bungkus memakai overflow-x: auto' },
        { pattern: 'min-width\\s*:\\s*0', label: '.kartu__isi memakai min-width: 0' },
        { pattern: 'overflow-wrap\\s*:\\s*anywhere', label: '.kartu__isi memakai overflow-wrap: anywhere' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p6-2-a',
          question: 'Perbedaan `max-width: 100%` dan `width: 100%` pada `<img>` adalah...',
          options: [
            'Keduanya sama persis',
            '`max-width: 100%` mengecil jika wadah sempit tetapi tidak pernah membesar melebihi ukuran asli gambar; `width: 100%` memaksa membesar mengisi wadah',
            '`max-width: 100%` memotong tepi gambar',
            '`width: 100%` membuat gambar hilang di ponsel',
          ],
          correctIndex: 1,
          explanation: 'Dengan `max-width: 100%`, gambar kecil tidak akan dipaksa melar dan buram di layar lebar.',
        },
        {
          id: 'me-p6-2-b',
          question: 'Tiga lebar uji standar di DevTools Device Mode untuk memeriksa halaman responsif sebelum dikumpulkan adalah...',
          options: [
            '100 px, 200 px, 300 px',
            '360 px (ponsel), 768 px (tablet), dan 1280 px (desktop)',
            'Hanya 1920 px di monitor besar',
            'Hanya lebar iPhone terbaru',
          ],
          correctIndex: 1,
          explanation: 'Menguji di 360px, 768px, 1280px (plus perbesaran huruf browser) memastikan tidak ada gulir mendatar maupun potongan konten.',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P6-2: Audit 2 Kesalahan Responsif pada CSS Ini',
        prompt: 'Klik tepat 2 baris yang menyebabkan halaman rusak di layar 360px (lebar tetap & tinggi gambar tetap), lalu pilih perbaikannya.',
        codeLines: [
          '.isi { display: grid; grid-template-columns: 1fr; gap: 1rem; }',
          '.hero-img { width: 900px; height: 400px; }',
          '.tabel-bungkus { overflow-x: auto; }',
          'p { font-size: 1rem; line-height: 1.6; }',
          '.kartu { width: 640px; }',
        ],
        vulnerableLines: [2, 5],
        fixQuestion: 'Perbaikan CSS mana yang paling tepat?',
        fixOptions: [
          'Ubah `.hero-img` menjadi `max-width: 100%; height: auto;` dan ganti lebar tetap `width: 640px` pada `.kartu` dengan `max-width: 100%` atau lebar lentur (`1fr`).',
          'Hapus `overflow-x: auto` pada baris 3 dan ganti `1rem` menjadi `12px`.',
          'Tambahkan `!important` pada baris 2 dan 5.',
          'Biarkan saja, pengguna ponsel bisa menggeser layar ke samping.',
        ],
        correctFixIndex: 0,
        explanation:
          'Lebar piksel tetap seperti `900px` dan `640px` langsung memicu gulir mendatar di layar 360px, dan tinggi tetap memotong/menggepengkan gambar.',
      },
    },
  },
};
