export const FE2_LESSON_EXERCISES = {
  // =========================================================================
  // P8 — JAVASCRIPT MODERN ES6+
  // =========================================================================
  'p8-1': {
    topicKey: 'js_modern',
    practice: {
      type: 'js_code',
      title: 'Praktek: Template Literal, Number() & Operator Aman (?. dan ??)',
      prompt:
        'Diberikan variabel `input` berisi `{ user: { nama: "Ayu" }, sksText: "3" }` (atau `user: null` saat tamu). Buat fungsi murni `ringkas(data)` yang mengembalikan string template literal `` `${nama} - ${total} SKS` ``, di mana `nama` diambil dengan `data.user?.nama ?? "Tamu"` dan `total` adalah `Number(data.sksText) + 1`. Lalu `console.log(ringkas(input))`.',
      starterCode: `function ringkas(data) {
  const nama = ...;
  const total = ...;
  return \`...\`;
}

console.log(ringkas(input));`,
      solutionCode: `function ringkas(data) {
  const nama = data.user?.nama ?? "Tamu";
  const total = Number(data.sksText) + 1;
  return \`\${nama} - \${total} SKS\`;
}

console.log(ringkas(input));`,
      hints: [
        'Gunakan optional chaining & nullish coalescing: `const nama = data.user?.nama ?? "Tamu";`.',
        'Konversi string ke angka sebelum ditambah 1: `const total = Number(data.sksText) + 1;`.',
      ],
      requiredPatterns: [
        { pattern: '\\?\\.', label: 'Memakai optional chaining (?.)' },
        { pattern: '\\?\\?', label: 'Memakai nullish coalescing (??)' },
        { pattern: 'Number\\s*\\(', label: 'Mengonversi input string dengan Number()' },
        { pattern: '`[^`]*\\$\\{', label: 'Memakai template literal (backtick + ${})' },
      ],
      forbiddenPatterns: [
        { pattern: '\\bvar\\b', label: 'Tidak memakai var (pakai const/let)' },
      ],
      testCases: [
        {
          label: 'Data lengkap (Ayu, "3") → "Ayu - 4 SKS"',
          env: { input: { user: { nama: 'Ayu' }, sksText: '3' } },
          expectOutput: 'Ayu - 4 SKS',
        },
        {
          label: 'User null ("2") → "Tamu - 3 SKS" tanpa TypeError',
          env: { input: { user: null, sksText: '2' } },
          expectOutput: 'Tamu - 3 SKS',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p8-1-a',
          question: 'Apa perbedaan `0 ?? 10` dibanding `0 || 10` di JavaScript?',
          options: [
            'Keduanya menghasilkan 10',
            '`0 ?? 10` menghasilkan `0` (karena `??` hanya mengganti `null`/`undefined`), sedangkan `0 || 10` menghasilkan `10` (karena `0` falsy)',
            '`0 ?? 10` menghasilkan `undefined`',
            '`0 || 10` menghasilkan `0`',
          ],
          correctIndex: 1,
          explanation: 'Operator `??` hanya bereaksi pada `null` dan `undefined`, menjaga nilai valid seperti `0` dan `""`.',
        },
        {
          id: 'me-p8-1-b',
          question: 'Mengapa file HTML yang memuat `<script type="module" src="js/app.js">` sering gagal dengan pesan CORS saat dibuka lewat klik ganda (`file://`)?',
          options: [
            'Karena ES Modules di browser tunduk pada kebijakan CORS sehingga wajib dijalankan lewat server lokal (`http://localhost`)',
            'Karena `type="module"` hanya berjalan di Firefox',
            'Karena folder `js/` dilarang di Windows',
            'Karena `const` tidak jalan di `file://`',
          ],
          correctIndex: 0,
          explanation: 'Browser memblokir pemuatan modul ES dari origin `null` (`file://`). Gunakan Live Server atau `python3 -m http.server`.',
        },
      ],
      codingTask: {
        type: 'js_code',
        title: 'Ujian Bab P8-1: Fungsi Murni dengan Destrukturisasi Objek',
        prompt:
          'Tulis fungsi murni `buatPerkenalan({ nama, peran = "Mahasiswa" })` yang mengembalikan `` `${nama} — ${peran}` ``, lalu cetak hasilnya untuk `input` dengan `console.log`.',
        starterCode: `function buatPerkenalan({ nama, peran = "Mahasiswa" }) {
  
}

console.log(buatPerkenalan(input));`,
        solutionCode: `function buatPerkenalan({ nama, peran = "Mahasiswa" }) {
  return \`\${nama} — \${peran}\`;
}

console.log(buatPerkenalan(input));`,
        requiredPatterns: [
          { pattern: 'return\\s+`', label: 'Mengembalikan template literal dengan return' },
        ],
        testCases: [
          {
            label: 'Dengan nama & peran → "Budi — Asisten"',
            env: { input: { nama: 'Budi', peran: 'Asisten' } },
            expectOutput: 'Budi — Asisten',
          },
          {
            label: 'Tanpa peran → pakai nilai bawaan "Ayu — Mahasiswa"',
            env: { input: { nama: 'Ayu' } },
            expectOutput: 'Ayu — Mahasiswa',
          },
        ],
      },
    },
  },

  'p8-2': {
    topicKey: 'js_modern',
    practice: {
      type: 'js_code',
      title: 'Praktek: Saring dengan filter(), lalu Ubah Bentuk dengan map()',
      prompt:
        'Diberikan `input` berupa array proyek `[{ judul, selesai }, ...]`. Saring yang `selesai === true` memakai `.filter()`, lalu ambil hanya properti `judul`-nya memakai `.map()`, kemudian cetak dengan `console.log(hasil.join(", "))`.',
      starterCode: `const selesai = input.filter((p) => ...);
const judul = selesai.map((p) => ...);
console.log(judul.join(", "));`,
      solutionCode: `const selesai = input.filter((p) => p.selesai);
const judul = selesai.map((p) => p.judul);
console.log(judul.join(", "));`,
      hints: [
        'Di `filter`, kembalikan boolean: `(p) => p.selesai` atau `(p) => p.selesai === true`.',
        'Di `map`, kembalikan string judulnya: `(p) => p.judul`.',
      ],
      requiredPatterns: [
        { pattern: '\\.filter\\s*\\(', label: 'Menyaring dengan .filter()' },
        { pattern: '\\.map\\s*\\(', label: 'Mengubah bentuk dengan .map()' },
      ],
      testCases: [
        {
          label: 'Menyaring 2 proyek selesai dari 3 data',
          env: {
            input: [
              { judul: 'Profil', selesai: true },
              { judul: 'Katalog', selesai: false },
              { judul: 'Dasbor', selesai: true },
            ],
          },
          expectOutput: 'Profil, Dasbor',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p8-2-a',
          question: 'Mengapa `const judul = daftar.map((p) => { p.judul });` menghasilkan array berisi `[undefined, undefined]`?',
          options: [
            'Karena `.map()` tidak mendukung objek',
            'Karena memakai blok kurung kurawal `{ ... }` tanpa menuliskan kata kunci `return`',
            'Karena harus memakai `var`',
            'Karena properti `judul` tidak boleh bertipe string',
          ],
          correctIndex: 1,
          explanation: 'Arrow function dengan `{}` membutuhkan `return` eksplisit; tanpa `return`, setiap callback mengembalikan `undefined`.',
        },
        {
          id: 'me-p8-2-b',
          question: 'Apa bahaya memanggil `daftarProyek.sort(...)` langsung tanpa `[...daftarProyek].sort(...)`?',
          options: [
            '`sort()` mengubah urutan array aslinya secara langsung (mutasi di tempat)',
            '`sort()` selalu menghapus elemen terakhir',
            '`sort()` hanya bekerja pada angka',
            'Tidak ada bedanya',
          ],
          correctIndex: 0,
          explanation: 'Menyalin dulu dengan spread `[...daftarProyek]` menjaga urutan sumber data asli tetap utuh.',
        },
      ],
      codingTask: {
        type: 'js_code',
        title: 'Ujian Bab P8-2: Cari 1 Item dengan find() & Hitung Total dengan reduce()',
        prompt:
          'Dari array `input` berisi `[{ nama, harga }, ...]`: cari item yang `nama === "Buku"` dengan `.find()` lalu hitung total seluruh `harga` dengan `.reduce()`. Cetak `${item.nama}:${total}` lewat `console.log`.',
        starterCode: `const item = ...;
const total = ...;
console.log(\`\${item.nama}:\${total}\`);`,
        solutionCode: `const item = input.find((x) => x.nama === "Buku");
const total = input.reduce((acc, x) => acc + x.harga, 0);
console.log(\`\${item.nama}:\${total}\`);`,
        requiredPatterns: [
          { pattern: '\\.find\\s*\\(', label: 'Memakai .find()' },
          { pattern: '\\.reduce\\s*\\(', label: 'Memakai .reduce()' },
        ],
        testCases: [
          {
            label: 'Menemukan "Buku" dan total harga 75000',
            env: {
              input: [
                { nama: 'Pena', harga: 15000 },
                { nama: 'Buku', harga: 60000 },
              ],
            },
            expectOutput: 'Buku:75000',
          },
        ],
      },
    },
  },

  // =========================================================================
  // P9 — DOM & EVENT
  // =========================================================================
  'p9-1': {
    topicKey: 'dom_events',
    practice: {
      type: 'security_audit',
      title: 'Praktek: Audit 3 Bug Klasik pada Fungsi Render DOM Ini',
      prompt:
        'Kode render DOM berikut punya 3 bug serius (celah XSS `innerHTML`, isi menumpuk ganda saat render ulang, dan `NodeList.map` yang memicu TypeError). Klik tepat 3 baris yang bermasalah lalu pilih perbaikannya.',
      codeLines: [
        'const wadah = document.querySelector("#daftar");',
        'const tombol = document.querySelectorAll(".filter").map((b) => b.textContent);',
        'function render(daftar) {',
        '  // lupa kosongkan wadah di sini -> langsung loop!',
        '  daftar.forEach((item) => {',
        '    const li = document.createElement("li");',
        '    li.innerHTML = item.judulDariPengguna;',
        '    wadah.append(li);',
        '  });',
        '}',
      ],
      vulnerableLines: [2, 4, 7],
      fixQuestion: 'Kombinasi perbaikan mana yang menyelesaikan ketiga masalah di atas?',
      fixOptions: [
        'Ubah baris 2 menjadi `Array.from(document.querySelectorAll(".filter")).map(...)`, kosongkan wadah di awal `render()` dengan `wadah.textContent = ""`, dan ganti `li.innerHTML` di baris 7 menjadi `li.textContent`.',
        'Ganti `querySelectorAll` menjadi `querySelector`, biarkan `innerHTML`, dan hapus `append()`.',
        'Pindahkan `createElement` ke luar `forEach` agar hanya ada 1 elemen.',
        'Tambahkan `event.preventDefault()` di baris 4.',
      ],
      correctFixIndex: 0,
      hints: [
        'Baris 2: `querySelectorAll` mengembalikan `NodeList` (tidak punya `.map()` kecuali lewat `Array.from`).',
        'Baris 4: tanpa `wadah.textContent = ""`, setiap klik filter membuat kartu lama tetap ada dan berlipat.',
        'Baris 7: data dari pengguna wajib dimasukkan lewat `textContent`, bukan `innerHTML`.',
      ],
      explanation:
        'Tiga aturan wajib DOM: konversi `NodeList` dengan `Array.from()` bila butuh `map`/`filter`, selalu kosongkan wadah sebelum render ulang, dan gunakan `textContent` untuk seluruh teks pengguna.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p9-1-a',
          question: 'Mengapa `document.createDocumentFragment()` berguna saat menyisipkan puluhan kartu baru ke DOM?',
          options: [
            'Karena `append()` tidak bisa dipanggil lebih dari 5 kali',
            'Menampung seluruh simpul di memori dulu lalu memasukkannya ke DOM sekaligus dalam satu kali gambar ulang',
            'Karena menggantikan kebutuhan `textContent`',
            'Supaya otomatis tersimpan di localStorage',
          ],
          correctIndex: 1,
          explanation: 'DocumentFragment merakit seluruh elemen di luar halaman lalu menyisipkannya sekali saja ke wadah induk.',
        },
        {
          id: 'me-p9-1-b',
          question: 'Apa yang terjadi jika Anda menulis `wadah.append("<li>Halo</li>")` alih-alih `createElement("li")`?',
          options: [
            'Menjadi elemen `<li>` rapi',
            'Disisipkan sebagai teks polos literal `"<li>Halo</li>"`, bukan elemen HTML',
            'Memicu XSS otomatis',
            'Menghapus seluruh isi wadah',
          ],
          correctIndex: 1,
          explanation: '`append()` memperlakukan string sebagai simpul teks; buat elemen dulu dengan `document.createElement("li")`.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P9-1: Urutkan 4 Langkah Pola render(daftar) yang Bersih',
        prompt: 'Susun urutan langkah fungsi `render(daftar)` dari awal sampai akhir:',
        items: [
          { id: 'clear', text: '1. Kosongkan wadah lebih dulu: wadah.textContent = "";' },
          { id: 'empty', text: '2. Periksa bila daftar.length === 0 → tampilkan pesan kosong lalu return;' },
          { id: 'build', text: '3. Siapkan DocumentFragment, lalu buat elemen per item memakai createElement & textContent' },
          { id: 'append', text: '4. Sisipkan seluruh fragment sekaligus ke wadah induk: wadah.append(frag);' },
        ],
        initialOrder: ['build', 'clear', 'append', 'empty'],
        correctOrder: ['clear', 'empty', 'build', 'append'],
      },
    },
  },

  'p9-2': {
    topicKey: 'dom_events',
    practice: {
      type: 'web_code',
      title: 'Praktek: Tulis Event Delegation + Validasi Submit Form',
      prompt:
        'Lengkapi kode JS agar (1) memasang 1 `addEventListener("click", ...)` di `barisFilter` memakai `event.target.closest("button")` dan `tombol.dataset.kategori`, serta (2) memasang `addEventListener("submit", ...)` di `form` dengan `event.preventDefault()` dan pemeriksaan `.trim() !== ""`.',
      starterCode: `barisFilter.addEventListener("click", (event) => {
  // cari button terdekat dan baca dataset.kategori
});

form.addEventListener("submit", (event) => {
  // cegah reload dan validasi inputNama.value.trim() !== ""
});`,
      solutionCode: `barisFilter.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) return;
  const kategori = tombol.dataset.kategori;
  render(kategori);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const sah = inputNama.value.trim() !== "";
  if (!sah) {
    inputNama.setAttribute("aria-invalid", "true");
    inputNama.focus();
  }
});`,
      hints: [
        'Di klik: `const tombol = event.target.closest("button"); if (!tombol) return; const kategori = tombol.dataset.kategori;`.',
        'Di submit: panggil `event.preventDefault();` di baris pertama lalu cek `inputNama.value.trim() !== ""`.',
      ],
      requiredPatterns: [
        { pattern: 'event\\.target\\.closest\\s*\\(\\s*["\']button["\']\\s*\\)', label: 'Memakai event.target.closest("button")' },
        { pattern: 'dataset\\.kategori', label: 'Membaca tombol.dataset.kategori' },
        { pattern: 'event\\.preventDefault\\s*\\(', label: 'Memanggil event.preventDefault() pada submit' },
        { pattern: '\\.trim\\s*\\(\\s*\\)', label: 'Membersihkan spasi kosong dengan .trim()' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p9-2-a',
          question: 'Mengapa memanggil `addEventListener` di dalam fungsi `render()` merupakan kesalahan serius?',
          options: [
            'Karena setiap kali `render()` dipanggil, pendengar baru terus menumpuk pada elemen yang sama sehingga satu klik memicu aksi berkali-kali',
            'Karena `addEventListener` hanya boleh ditulis di file HTML',
            'Karena memblokir CSS Grid',
            'Karena `render()` tidak bisa menerima argumen',
          ],
          correctIndex: 0,
          explanation: 'Pasang pendengar sekali saja di luar `render()` (idealnya lewat Event Delegation di wadah induk).',
        },
        {
          id: 'me-p9-2-b',
          question: 'Ketika validasi form menemukan kolom surel masih kosong, tindakan aksesibilitas & UX terbaik setelah menampilkan pesan galat adalah...',
          options: [
            'Menampilkan pesan samar "Input tidak valid" saja',
            'Memindahkan fokus ke kolom bermasalah (`input.focus()`), menandai `aria-invalid="true"`, dan memberi pesan cara memperbaikinya',
            'Langsung me-reload halaman agar form kosong lagi',
            'Menghapus elemen `<form>` dari DOM',
          ],
          correctIndex: 1,
          explanation: 'Fokus otomatis + `aria-invalid="true"` + pesan konstruktif memandu pengguna keyboard dan screen reader langsung ke kolom yang perlu diperbaiki.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P9-2: Urutan Penanganan Submit Form yang Benar',
        prompt: 'Susun 4 langkah saat pengguna menekan tombol Submit pada form kontak:',
        items: [
          { id: 'pd', text: '1. Panggil event.preventDefault() agar halaman tidak dimuat ulang' },
          { id: 'trim', text: '2. Periksa tiap kolom memakai .value.trim() supaya spasi saja tidak dianggap sah' },
          { id: 'invalid', text: '3. Bila ada kolom gagal: pasang aria-invalid="true", tampilkan pesan per kolom, dan panggil .focus()' },
          { id: 'ok', text: '4. Bila seluruh kolom sah: proses data / tampilkan konfirmasi sukses' },
        ],
        initialOrder: ['invalid', 'pd', 'ok', 'trim'],
        correctOrder: ['pd', 'trim', 'invalid', 'ok'],
      },
    },
  },

  // =========================================================================
  // P10 — JS ASINKRON, FETCH, PROMISE & JSON
  // =========================================================================
  'p10-1': {
    topicKey: 'async_json',
    practice: {
      type: 'js_code',
      title: 'Praktek: Tulis Fungsi async ambilData(url) yang Cek respons.ok!',
      prompt:
        'Lengkapi `async function ambilData(url)` agar memanggil `await fetch(url)`, memeriksa `if (!respons.ok) throw new Error(\`status \${respons.status}\`);`, lalu mengembalikan `await respons.json()`. Sandbox akan menguji kondisi **200 OK**, **404 Not Found**, dan **jaringan putus**!',
      starterCode: `async function ambilData(url) {
  const respons = await fetch(url);
  // Periksa respons.ok di sini!
  return await respons.json();
}

try {
  const data = await ambilData("https://api.contoh.test/proyek");
  console.log("OK:" + data.length);
} catch (err) {
  console.log("GAGAL:" + err.message);
}`,
      solutionCode: `async function ambilData(url) {
  const respons = await fetch(url);
  if (!respons.ok) {
    throw new Error(\`status \${respons.status}\`);
  }
  return await respons.json();
}

try {
  const data = await ambilData("https://api.contoh.test/proyek");
  console.log("OK:" + data.length);
} catch (err) {
  console.log("GAGAL:" + err.message);
}`,
      hints: [
        'Tambahkan `if (!respons.ok) { throw new Error(\`status \${respons.status}\`); }` tepat setelah `await fetch(url)`.',
        'Dengan melempar Error saat `!respons.ok`, status 404 akan langsung tertangkap oleh blok `catch (err)`.',
      ],
      requiredPatterns: [
        { pattern: 'async\\s+function', label: 'Menggunakan async function' },
        { pattern: 'await\\s+fetch', label: 'Memakai await fetch()' },
        { pattern: '!\\s*respons\\.ok', label: 'Memeriksa if (!respons.ok)' },
      ],
      testCases: [
        {
          label: 'Respons 200 OK berisi 2 item → "OK:2"',
          env: { fetchScenario: { status: 200, ok: true, body: [{ id: 1 }, { id: 2 }] } },
          expectOutput: 'OK:2',
        },
        {
          label: 'Respons 404 Not Found → WAJIB tertangkap di catch ("GAGAL:status 404")',
          env: { fetchScenario: { status: 404, ok: false, body: { error: 'Not found' } } },
          expectOutput: 'GAGAL:status 404',
        },
        {
          label: 'Jaringan putus → tertangkap di catch',
          env: { fetchScenario: { networkError: true } },
          expectIncludes: ['GAGAL:'],
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p10-1-a',
          question: 'Tiga keadaan (state) yang dimiliki sebuah Promise dari awal sampai akhir adalah...',
          options: [
            'Start, Pause, Stop',
            'Pending (menunggu), Fulfilled (terpenuhi), dan Rejected (ditolak)',
            'GET, POST, DELETE',
            'Draft, Saved, Deleted',
          ],
          correctIndex: 1,
          explanation: 'Promise dimulai dari Pending lalu menetap selamanya di Fulfilled atau Rejected.',
        },
        {
          id: 'me-p10-1-b',
          question: 'Kapan blok `.finally()` pada rantai Promise (atau `finally {}` di `try/catch`) dijalankan?',
          options: [
            'Hanya bila permintaan berhasil',
            'Hanya bila terjadi galat jaringan',
            'Selalu dijalankan baik permintaan berhasil maupun gagal — cocok untuk menyembunyikan indikator pemuat (loading)',
            'Hanya saat status 404',
          ],
          correctIndex: 2,
          explanation: '`finally` selalu berjalan di akhir sehingga penanda loading tidak pernah macet di layar.',
        },
      ],
      codingTask: {
        type: 'js_code',
        title: 'Ujian Bab P10-1: Tangkap Galat Status 500 & JSON Tidak Valid',
        prompt:
          'Tulis blok `try { ... } catch (e) { console.log("ERR"); }` yang memanggil `const r = await fetch("/api");`, mengecek `if (!r.ok) throw new Error(r.status);`, lalu `const d = await r.json(); console.log(d.nama);`.',
        starterCode: `try {
  const r = await fetch("/api");
  
} catch (e) {
  console.log("ERR");
}`,
        solutionCode: `try {
  const r = await fetch("/api");
  if (!r.ok) throw new Error(r.status);
  const d = await r.json();
  console.log(d.nama);
} catch (e) {
  console.log("ERR");
}`,
        requiredPatterns: [
          { pattern: 'r\\.ok', label: 'Memeriksa r.ok' },
          { pattern: 'r\\.json\\s*\\(', label: 'Membaca r.json()' },
        ],
        testCases: [
          {
            label: 'Status 200 JSON valid → "PABW"',
            env: { fetchScenario: { status: 200, ok: true, body: { nama: 'PABW' } } },
            expectOutput: 'PABW',
          },
          {
            label: 'Status 500 → mencetak "ERR"',
            env: { fetchScenario: { status: 500, ok: false, body: { nama: 'Salah' } } },
            expectOutput: 'ERR',
          },
          {
            label: 'Status 200 tapi badan HTML bukan JSON → mencetak "ERR"',
            env: { fetchScenario: { status: 200, ok: true, body: '<html>Error</html>' } },
            expectOutput: 'ERR',
          },
        ],
      },
    },
  },

  'p10-2': {
    topicKey: 'async_json',
    practice: {
      type: 'js_code',
      title: 'Praktek: JSON.parse Aman dengan try/catch + JSON.stringify',
      prompt:
        'Buat fungsi `bacaNama(teksJson)` yang memanggil `JSON.parse(teksJson)` di dalam `try/catch`. Jika valid, kembalikan properti `.nama`; jika JSON rusak, kembalikan `"JSON rusak"`. Lalu cetak `bacaNama(input)`.',
      starterCode: `function bacaNama(teksJson) {
  try {
    // parse teksJson dan kembalikan .nama
  } catch {
    return "JSON rusak";
  }
}

console.log(bacaNama(input));`,
      solutionCode: `function bacaNama(teksJson) {
  try {
    const obj = JSON.parse(teksJson);
    return obj.nama;
  } catch {
    return "JSON rusak";
  }
}

console.log(bacaNama(input));`,
      hints: [
        'Tulis `const obj = JSON.parse(teksJson); return obj.nama;` di dalam blok `try`.',
        'Saat `teksJson` memakai kutip tunggal atau terpotong, `JSON.parse` melempar error dan otomatis masuk `catch`.',
      ],
      requiredPatterns: [
        { pattern: 'JSON\\.parse\\s*\\(', label: 'Memakai JSON.parse()' },
        { pattern: '\\btry\\b[\\s\\S]*\\bcatch\\b', label: 'Membungkus dengan try/catch' },
      ],
      testCases: [
        {
          label: 'JSON valid → "Perpus"',
          env: { input: '{"nama":"Perpus","tahun":2026}' },
          expectOutput: 'Perpus',
        },
        {
          label: 'JSON rusak (kutip tunggal) → "JSON rusak" tanpa crash',
          env: { input: "{'nama':'Perpus'}" },
          expectOutput: 'JSON rusak',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p10-2-a',
          question: 'Empat keadaan antarmuka yang wajib disiapkan saat halaman menampilkan daftar dari API adalah...',
          options: [
            'Memuat (loading), Berhasil, Gagal (pesan + coba lagi), dan Kosong',
            'Hanya Berhasil saja',
            'Merah, Kuning, Hijau, Biru',
            'HTML, CSS, JS, SQL',
          ],
          correctIndex: 0,
          explanation: 'Menangani keempat keadaan membuat pengguna selalu tahu apa yang terjadi di halaman.',
        },
        {
          id: 'me-p10-2-b',
          question: 'Jika Anda sudah memanggil `const data = await respons.json();`, apakah Anda perlu memanggil `JSON.parse(data)` lagi?',
          options: [
            'Ya, wajib dua kali',
            'Tidak — `respons.json()` sudah menghasilkan objek/array JavaScript; `JSON.parse()` hanya untuk teks mentah',
            'Ya, khusus untuk array',
            'Hanya pada method POST',
          ],
          correctIndex: 1,
          explanation: '`respons.json()` sudah mengurai teks respons menjadi nilai JavaScript siap pakai.',
        },
      ],
      codingTask: {
        type: 'js_code',
        title: 'Ujian Bab P10-2: Serialisasi Objek ke JSON dengan JSON.stringify',
        prompt:
          'Ubah objek `input` menjadi teks JSON menggunakan `JSON.stringify(input)` lalu cetak hasilnya dengan `console.log`.',
        starterCode: `const teks = ...;
console.log(teks);`,
        solutionCode: `const teks = JSON.stringify(input);
console.log(teks);`,
        requiredPatterns: [
          { pattern: 'JSON\\.stringify\\s*\\(', label: 'Memakai JSON.stringify()' },
        ],
        testCases: [
          {
            label: 'Mengubah objek ke teks JSON valid',
            env: { input: { nama: 'Home', year: 2026 } },
            expectOutput: '{"nama":"Home","year":2026}',
          },
        ],
      },
    },
  },

  // =========================================================================
  // P11 — MODUL ES, STATE & LOCALSTORAGE
  // =========================================================================
  'p11-1': {
    topicKey: 'modules_spa',
    practice: {
      type: 'security_audit',
      title: 'Praktek: Audit 3 Kesalahan Impor ES Modules di Browser',
      prompt:
        'Temukan tepat 3 baris yang menyebabkan ES Modules gagal jalan di browser (tanpa `type="module"`, lupa `.js`, dan mengimpor default padahal diekspor named), lalu pilih perbaikannya.',
      codeLines: [
        '<!-- index.html -->',
        '<script src="js/app.js"></script>',
        '// js/app.js (data.js berisi: export const daftarProyek = [...];)',
        "import daftarProyek from './data.js';",
        "import { state } from './state';",
        "import { render } from './dom.js';",
      ],
      vulnerableLines: [2, 4, 5],
      fixQuestion: 'Perbaikan mana yang benar untuk ketiga baris bermasalah di atas?',
      fixOptions: [
        'Baris 2 tambah `type="module"`, baris 4 pakai kurung kurawal `import { daftarProyek } from \'./data.js\';`, dan baris 5 lengkapi akhiran `.js` menjadi `\'./state.js\'`.',
        'Hapus seluruh kata `import` lalu gabungkan kembali ke satu file 500 baris.',
        'Ubah semua jalur menjadi `../..` agar keluar dari folder proyek.',
        'Cukup ganti `const` menjadi `var` di `data.js`.',
      ],
      correctFixIndex: 0,
      hints: [
        'Baris 2: tanpa `type="module"`, kata kunci `import` langsung memicu SyntaxError.',
        'Baris 4: `export const daftarProyek` adalah named export → wajib `{ daftarProyek }`.',
        'Baris 5: browser wajib diberi akhiran `.js` (`./state.js`).',
      ],
      explanation:
        'Tiga syarat wajib ES Modules native di browser: `<script type="module">`, kurung kurawal `{}` untuk named export, dan jalur relatif lengkap `./nama.js`.',
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p11-1-a',
          question: 'Dalam arsitektur 5 modul P11 (`data.js`, `state.js`, `dom.js`, `events.js`, `app.js`), apa peran utama `app.js`?',
          options: [
            'Menyimpan seluruh data mentah & CSS',
            'Menjadi perakit (entry point) yang menghubungkan modul lain tanpa menimbun semua logika sendiri',
            'Menyimpan password pengguna',
            'Menggantikan `index.html`',
          ],
          correctIndex: 1,
          explanation: 'Tiap modul memegang 1 tanggung jawab; `app.js` merakit inisialisasi antar-modul.',
        },
        {
          id: 'me-p11-1-b',
          question: 'Dua berkas saling mengimpor (`A.js` impor `B.js` dan `B.js` impor `A.js`). Bagaimana cara merapikannya?',
          options: [
            'Biarkan saja karena tidak pernah bermasalah',
            'Pindahkan bagian yang dipakai bersama ke modul ketiga agar tidak terjadi impor memutar (circular dependency)',
            'Hapus `type="module"`',
            'Ubah ekstensi jadi `.txt`',
          ],
          correctIndex: 1,
          explanation: 'Impor memutar dapat memberikan nilai yang belum siap; ekstrak bagian bersama ke modul ketiga.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P11-1: Urutan Aliran Data Satu Arah State Tunggal',
        prompt: 'Susun 4 tahap aliran data satu arah (Unidirectional Data Flow) dari tindakan pengguna hingga layar berubah:',
        items: [
          { id: 'act', text: '1. Pengguna mengklik tombol filter di halaman (ditangkap events.js)' },
          { id: 'mut', text: '2. Fungsi pengubah di state.js memperbarui nilai di objek state tunggal' },
          { id: 'save', text: '3. Preferensi tampilan yang perlu diingat disimpan ke localStorage (JSON.stringify)' },
          { id: 'ren', text: '4. render(state) di dom.js menggambar ulang tampilan dari objek state terbaru' },
        ],
        initialOrder: ['ren', 'act', 'save', 'mut'],
        correctOrder: ['act', 'mut', 'save', 'ren'],
      },
    },
  },

  'p11-2': {
    topicKey: 'modules_spa',
    practice: {
      type: 'js_code',
      title: 'Praktek: Simpan & Muat State di localStorage (JSON + Versi + try/catch)',
      prompt:
        'Lengkapi `simpan(kategori)` dan `muat()` memakai kunci `"pabw-p11"` dan `VERSI = 2`. `muat()` wajib memakai `try/catch` dan mengembalikan `"semua"` bila penyimpanan kosong, rusak, atau versinya beda.',
      starterCode: `const KUNCI = "pabw-p11";
const VERSI = 2;

function simpan(kategori) {
  const isi = { versi: VERSI, kategori };
  // simpan ke localStorage dengan JSON.stringify
}

function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI));
    // jika data ada dan data.versi === VERSI -> kembalikan data.kategori, selain itu "semua"
  } catch {
    return "semua";
  }
}

if (input.aksi === "simpan") {
  simpan(input.nilai);
  console.log(muat());
} else {
  console.log(muat());
}`,
      solutionCode: `const KUNCI = "pabw-p11";
const VERSI = 2;

function simpan(kategori) {
  const isi = { versi: VERSI, kategori };
  localStorage.setItem(KUNCI, JSON.stringify(isi));
}

function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI));
    return data && data.versi === VERSI ? data.kategori : "semua";
  } catch {
    return "semua";
  }
}

if (input.aksi === "simpan") {
  simpan(input.nilai);
  console.log(muat());
} else {
  console.log(muat());
}`,
      hints: [
        'Di `simpan`: `localStorage.setItem(KUNCI, JSON.stringify(isi));`.',
        'Di `muat`: `return data && data.versi === VERSI ? data.kategori : "semua";`.',
      ],
      requiredPatterns: [
        { pattern: 'JSON\\.stringify', label: 'Menyimpan dengan JSON.stringify()' },
        { pattern: 'JSON\\.parse', label: 'Membaca dengan JSON.parse()' },
        { pattern: 'versi', label: 'Memeriksa nomor versi skema' },
      ],
      testCases: [
        {
          label: 'Simpan "web" → terbaca kembali "web" & tersimpan sebagai JSON',
          env: { input: { aksi: 'simpan', nilai: 'web' } },
          expectOutput: 'web',
          expectStorageKey: 'pabw-p11',
          expectStorageIncludes: '"versi":2',
        },
        {
          label: 'Storage kosong → aman mengembalikan bawaan "semua"',
          env: { input: { aksi: 'muat' }, storage: {} },
          expectOutput: 'semua',
        },
        {
          label: 'Storage berisi JSON rusak ("{rusak") → tertangkap catch, kembali "semua"',
          env: { input: { aksi: 'muat' }, storage: { 'pabw-p11': '{rusak' } },
          expectOutput: 'semua',
        },
        {
          label: 'Storage berisi versi lama (versi: 1) → kembali bawaan "semua"',
          env: { input: { aksi: 'muat' }, storage: { 'pabw-p11': '{"versi":1,"kategori":"lama"}' } },
          expectOutput: 'semua',
        },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p11-2-a',
          question: 'Data manakah yang TIDAK BOLEH disimpan di `localStorage` browser?',
          options: [
            'Pilihan tema terang/gelap',
            'Kategori filter terakhir yang dipilih',
            'Kata sandi pengguna dan token akses sensitif (karena tidak terenkripsi dan bisa dibaca skrip/orang lain)',
            'Nomor versi skema preferensi UI',
          ],
          correctIndex: 2,
          explanation: 'localStorage tidak terenkripsi dan mudah dibaca dari JavaScript/DevTools — hanya untuk preferensi tampilan non-sensitif.',
        },
        {
          id: 'me-p11-2-b',
          question: 'Anda ingin menambah item baru `p` ke `state.daftarProyek` tanpa memutasi array aslinya. Penulisan yang benar adalah...',
          options: [
            'state.daftarProyek.push(p);',
            'state.daftarProyek = [...state.daftarProyek, p];',
            'delete state.daftarProyek;',
            'localStorage.push(p);',
          ],
          correctIndex: 1,
          explanation: 'Spread `[...state.daftarProyek, p]` membuat array baru tanpa memodifikasi referensi array lama di tempat.',
        },
      ],
      codingTask: {
        type: 'js_code',
        title: 'Ujian Bab P11-2: Pembaruan Immutable & Tombol Atur Ulang',
        prompt:
          'Buat `const baru = { ...input.state, kategoriAktif: "web" };` lalu hapus kunci `"pabw-p11"` memakai `localStorage.removeItem("pabw-p11")`. Cetak `${input.state.kategoriAktif}->${baru.kategoriAktif}`.',
        starterCode: `const baru = ...;
// hapus kunci "pabw-p11" dari localStorage

console.log(\`\${input.state.kategoriAktif}->\${baru.kategoriAktif}\`);`,
        solutionCode: `const baru = { ...input.state, kategoriAktif: "web" };
localStorage.removeItem("pabw-p11");
console.log(\`\${input.state.kategoriAktif}->\${baru.kategoriAktif}\`);`,
        requiredPatterns: [
          { pattern: '\\{\\s*\\.\\.\\.', label: 'Membuat salinan objek baru dengan spread {...}' },
          { pattern: 'localStorage\\.removeItem', label: 'Menghapus simpanan dengan removeItem()' },
        ],
        testCases: [
          {
            label: 'State asli tetap "semua", state baru "web", & storage terhapus',
            env: {
              input: { state: { kategoriAktif: 'semua' } },
              storage: { 'pabw-p11': '{"versi":2}' },
            },
            expectOutput: 'semua->web',
            expectStorageKey: 'pabw-p11',
            expectStorageMissing: true,
          },
        ],
      },
    },
  },

  // =========================================================================
  // P12 — BUILD TOOLING, NPM & FRAMEWORK SPA (VUE)
  // =========================================================================
  'p12-1': {
    topicKey: 'modules_spa',
    practice: {
      type: 'web_code',
      title: 'Praktek: Susun .gitignore & Cek Pemisahan dependencies vs devDependencies',
      prompt:
        'Lengkapi berkas `.gitignore` di bawah agar mengabaikan `node_modules/`, `dist/`, dan `.env` (JANGAN abaikan `package.json` maupun `package-lock.json`!).',
      starterCode: `# Abaikan folder dependensi, hasil build, dan rahasia lokal
`,
      solutionCode: `# Abaikan folder dependensi, hasil build, dan rahasia lokal
node_modules/
dist/
.env`,
      hints: [
        'Tambahkan tiga baris: `node_modules/`, `dist/`, dan `.env`.',
        'Pastikan Anda TIDAK menulis `package-lock.json` di `.gitignore` karena lockfile wajib di-commit.',
      ],
      requiredPatterns: [
        { pattern: '^\\s*node_modules/?\\s*$', flags: 'm', label: 'Mengabaikan node_modules/' },
        { pattern: '^\\s*dist/?\\s*$', flags: 'm', label: 'Mengabaikan dist/' },
        { pattern: '^\\s*\\.env\\s*$', flags: 'm', label: 'Mengabaikan .env' },
      ],
      forbiddenPatterns: [
        { pattern: 'package-lock\\.json', label: 'TIDAK mengabaikan package-lock.json (wajib di-commit!)' },
        { pattern: 'package\\.json', label: 'TIDAK mengabaikan package.json' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p12-1-a',
          question: 'Di `package.json`, paket `vue` masuk ke `dependencies`, sedangkan `vite` masuk ke `devDependencies`. Mengapa?',
          options: [
            'Karena `vue` hanya dipakai saat mengetik kode',
            '`vue` dibutuhkan halaman saat berjalan di produksi, sedangkan `vite` hanyalah perkakas bantu saat pengembangan & build',
            'Karena `vite` ukurannya lebih kecil',
            'Tidak ada bedanya antara keduanya',
          ],
          correctIndex: 1,
          explanation: 'Paket runtime masuk `dependencies`; perkakas build/lint/test masuk `devDependencies`.',
        },
        {
          id: 'me-p12-1-b',
          question: 'Apa arti notasi versi `^3.5.0` dibanding `~3.5.0` pada Semver?',
          options: [
            '`^3.5.0` mengizinkan pembaruan minor & patch dalam versi major 3 (`3.x.x`), sedangkan `~3.5.0` hanya mengizinkan patch (`3.5.x`)',
            '`^3.5.0` mengizinkan naik ke versi 4.0.0',
            '`~3.5.0` mengunci persis hanya 3.5.0 tanpa variasi',
            'Keduanya identik',
          ],
          correctIndex: 0,
          explanation: 'Caret (`^`) mengunci major (kecuali 0.x); Tilde (`~`) mengunci major dan minor.',
        },
      ],
      codingTask: {
        type: 'parsons_order',
        title: 'Ujian Bab P12-1: Urutan Perintah Membuat & Membangun Proyek Vite Vue',
        prompt: 'Susun 4 perintah terminal ini dari membuat kerangka proyek di folder kosong hingga menguji hasil build produksi:',
        items: [
          { id: 'create', text: '1. npm create vite@latest . -- --template vue' },
          { id: 'install', text: '2. npm install' },
          { id: 'build', text: '3. npm run build  (menghasilkan folder dist/)' },
          { id: 'preview', text: '4. npm run preview  (mencoba situs dari hasil dist/)' },
        ],
        initialOrder: ['build', 'install', 'preview', 'create'],
        correctOrder: ['create', 'install', 'build', 'preview'],
      },
    },
  },

  'p12-2': {
    topicKey: 'modules_spa',
    practice: {
      type: 'web_code',
      title: 'Praktek: Tulis Komponen Vue 3 (defineProps + v-for dengan :key)',
      prompt:
        'Lengkapi komponen `DaftarProyek.vue` dengan `defineProps`, perulangan `v-for="p in props.daftar"` yang memiliki `:key="p.id"`, dan tampilkan `{{ p.judul }}`.',
      starterCode: `<script setup>
const props = defineProps({
  daftar: { type: Array, required: true },
})
</script>

<template>
  <ul>
    <!-- Tambahkan li dengan v-for, :key unik, dan {{ p.judul }} -->
  </ul>
</template>`,
      solutionCode: `<script setup>
const props = defineProps({
  daftar: { type: Array, required: true },
})
</script>

<template>
  <ul>
    <li v-for="p in props.daftar" :key="p.id">{{ p.judul }}</li>
  </ul>
</template>`,
      hints: [
        'Tulis `<li v-for="p in props.daftar" :key="p.id">{{ p.judul }}</li>` di dalam `<ul>`.',
        'Jangan lupa titik dua (`:`) pada `:key="p.id"` agar dibaca sebagai ekspresi JS, bukan teks biasa!',
      ],
      requiredPatterns: [
        { pattern: 'defineProps\\s*\\(', label: 'Menerima data lewat defineProps()' },
        { pattern: 'v-for\\s*=', label: 'Memakai direktif v-for' },
        { pattern: ':key\\s*=', label: 'Menyertakan :key unik' },
        { pattern: '\\{\\{\\s*p\\.judul\\s*\\}\\}', label: 'Menampilkan {{ p.judul }}' },
      ],
    },
    miniExam: {
      passingScore: 70,
      conceptQuestions: [
        {
          id: 'me-p12-2-a',
          question: 'Di Vue 3 `<script setup>`, kapan sebaiknya memakai `reactive()` vs `ref()`?',
          options: [
            '`reactive()` untuk objek state (akses langsung `state.kategori`), sedangkan `ref()` untuk nilai tunggal seperti string/angka (dibaca `.value` di script, tanpa `.value` di template)',
            '`ref()` hanya untuk CSS',
            '`reactive()` tidak bisa dipakai di Composition API',
            'Keduanya wajib memakai `.value` di dalam `<template>`',
          ],
          correctIndex: 0,
          explanation: '`reactive()` cocok membungkus objek state P11 apa adanya, sementara `ref()` cocok untuk nilai primitif tunggal.',
        },
        {
          id: 'me-p12-2-b',
          question: 'Komponen anak menerima `props.profil` dari induk. Apa yang salah jika di komponen anak Anda menulis `props.profil = { nama: "Baru" }`?',
          options: [
            'Props bersifat baca-saja (read-only); perubahan data harus dilakukan di komponen induk',
            'Karena nama properti tidak boleh `profil`',
            'Karena Vue tidak mendukung tipe Object',
            'Tidak ada yang salah',
          ],
          correctIndex: 0,
          explanation: 'Aliran data satu arah di Vue mengharuskan props hanya dibaca oleh anak; modifikasi dilakukan di pemilik state (induk).',
        },
      ],
      codingTask: {
        type: 'security_audit',
        title: 'Ujian Bab P12-2: Temukan 3 Kesalahan Umum Pemindahan ke Vue 3',
        prompt: 'Klik tepat 3 baris yang salah (HTML di dalam `<script setup>`, lupa `:key` pada `v-for`, dan `v-if` + `v-for` di satu elemen yang sama), lalu pilih perbaikannya.',
        codeLines: [
          '<script setup>',
          'import { ref } from "vue"',
          'const header = <h1>Profil</h1>',
          '</script>',
          '<template>',
          '  <li v-for="item in daftar">{{ item.judul }}</li>',
          '  <p v-for="x in daftar" v-if="x.aktif" :key="x.id">{{ x.judul }}</p>',
          '</template>',
        ],
        vulnerableLines: [3, 6, 7],
        fixQuestion: 'Perbaikan mana yang benar untuk ketiga baris di atas?',
        fixOptions: [
          'Pindahkan `<h1>Profil</h1>` ke dalam `<template>`, tambahkan `:key="item.id"` pada baris 6, dan pisahkan `v-for` ke `<template v-for="x in daftar" :key="x.id">` di luar `<p v-if="x.aktif">`.',
          'Hapus `<template>` dan tulis semua HTML di `<script setup>`.',
          'Tambahkan `render(state)` manual di bawah `</template>`.',
          'Ganti `:key` menjadi `key` tanpa titik dua.',
        ],
        correctFixIndex: 0,
        explanation:
          'Di file `.vue`, seluruh markup berada di `<template>`, setiap `v-for` wajib `:key` unik, dan `v-if` tidak boleh berada satu elemen dengan `v-for`.',
      },
    },
  },
};
