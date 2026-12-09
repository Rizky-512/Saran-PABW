export const FE2_MODULES = [
  {
    id: 'p8',
    code: 'Bagian 1 · P8',
    title: 'JavaScript Modern ES6+',
    subtitle: 'const/let, template literal, fungsi murni, object & array methods (map/filter/find/reduce), server lokal & debugging',
    recommendedLab: 'js_console_lab',
    lessons: [
      {
        id: 'p8-1',
        title: 'Menempelkan JS, const vs let, Template Literal & Jebakan Tipe Data',
        duration: '5 menit',
        oneLine: 'Pakai const sebagai bawaan, let bila berubah, hindari var, dan selalu ubah teks input dengan Number() sebelum dihitung.',
        cp: 'Menempatkan <script defer>/<script type="module"> lewat server lokal, membedakan const/let/var, template literal, ===, ??, dan ?.',
        recommendedLab: 'js_console_lab',
        references: [
          { label: 'MDN — JavaScript First Steps', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting' },
          { label: 'JavaScript.info — The Modern JS Tutorial', url: 'https://javascript.info/first-steps' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Penempatan <script> & Kenapa type="module" Butuh Server Lokal',
            story:
              'Jangan menaruh <script src="app.js"> polos di dalam <head> karena HTML di bawahnya belum selesai dibaca sehingga querySelector() mengembalikan null! Taruh sebelum </body>, atau pasang defer / type="module". Khusus type="module", buka lewat http://localhost (Live Server atau python3 -m http.server 8000), bukan klik ganda file:// agar tidak diblokir CORS.',
            sqlTitle: 'JS — const, let, Template Literal & Operator Aman',
            sql: `const nama = "Ayu";                  // tidak ditunjuk ulang
let kategoriAktif = "semua";         // akan berubah saat tombol diklik

// Template literal pakai backtick (\`), bukan kutip tunggal!
const salam = \`Halo \${nama}, kategori: \${kategoriAktif}\`;

// Data dari kolom input SELALU bertipe string!
const angka = Number("3") + 1;       // 4 (tanpa Number(), "3" + 1 jadi "31"!)

const judul = data.user?.nama ?? "Tamu"; // ?. aman saat null/undefined; ?? hanya ganti null/undefined`,
            callout: {
              type: 'warning',
              title: 'Beda ?? dan || (sering menjebak!)',
              text: 'Di JS, 0 dan "" dianggap falsy. Operator || akan menimpa angka 0 dengan nilai cadangan, sedangkan ?? HANYA menggantikan null dan undefined. Selalu gunakan === untuk perbandingan ketat.',
            },
          },
          {
            tag: 'Fungsi Bersih',
            heading: '3 Bentuk Fungsi, Destrukturisasi & Fungsi Murni',
            story:
              'Fungsi deklarasi (function buat(p){}) bagus untuk fungsi bernama utama; arrow function ((x) => x * 2) ringkas untuk callback pendek. Jika parameter lebih dari 3, bungkus jadi satu objek lalu destrukturisasi: function sapa({ nama, peran = "Mahasiswa" }).',
            takeaway:
              'Fungsi murni HANYA bergantung pada argumennya, selalu punya return, dan tidak mengubah variabel global/DOM di luar dirinya — sehingga gampang ditebak dan diuji.',
          },
        ],
        checkpoint: {
          question: 'Jika input.value berisi "5", apa hasil dari (input.value + 2) dibanding (Number(input.value) + 2)?',
          options: [
            'Keduanya menghasilkan angka 7',
            '"52" (penggabungan string) vs 7 (penjumlahan angka)',
            'Error TypeError pada keduanya',
            '7 vs "52"',
          ],
          correctIndex: 1,
          explanation:
            'Nilai dari elemen input HTML selalu bertipe string. Operator + dengan string menggabungkan teks ("5" + 2 → "52"), jadi wajib dibungkus Number() dulu.',
        },
      },
      {
        id: 'p8-2',
        title: 'Object, Array Methods (map, filter, find, reduce) & Debugging Console',
        duration: '5 menit',
        oneLine: 'filter menyaring, map mengubah bentuk, find mengambil satu item, reduce menggabung — dan salin array dulu sebelum sort()!',
        cp: 'Menyalin object/array tanpa mutasi ({ ... }, [...]), memilih array method tepat, dan membaca galat lewat console.table & Breakpoint.',
        recommendedLab: 'js_console_lab',
        references: [
          { label: 'MDN — Array Methods (map, filter, find, reduce)', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array' },
          { label: 'Chrome DevTools — Debug JavaScript', url: 'https://developer.chrome.com/docs/devtools/javascript' },
        ],
        steps: [
          {
            tag: 'Struktur Data',
            heading: '4 Array Method Wajib + Aturan Tidak Merusak Data Asli',
            story:
              'Di aplikasi web modern, daftar produk/proyek selalu disimpan sebagai Array of Object. Jangan menyalin objek pakai = (keduanya menunjuk objek yang sama) dan jangan memanggil .sort() langsung pada array asli karena .sort() mengubah urutan sumbernya!',
            sqlTitle: 'JS — map, filter, find, reduce & Salinan Aman',
            sql: `const proyek = [
  { judul: "Profil", selesai: true },
  { judul: "Katalog", selesai: false },
];

const selesai = proyek.filter((p) => p.selesai);          // saring -> array lebih pendek
const judul   = proyek.map((p) => p.judul);               // ubah bentuk -> panjang sama
const satu    = proyek.find((p) => p.judul === "Katalog");// ambil 1 item pertama (atau undefined)
const total   = proyek.reduce((acc) => acc + 1, 0);       // gabung jadi 1 nilai

const urutAman = [...proyek].sort((a, b) => a.judul.localeCompare(b.judul));`,
            table: {
              headers: ['Kesalahan Klasik', 'Kenapa Salah', 'Cara Benar'],
              rows: [
                ['proyek.map((p) => { p.judul })', 'Pakai kurung kurawal {} tapi lupa return → [undefined, ...]', 'Tambahkan return atau hapus {}'],
                ['const copy = profil;', 'Menunjuk objek yang sama di memori', 'const copy = { ...profil };'],
                ['proyek.sort(...)', 'Merusak urutan array proyek asli', '[...proyek].sort(...)'],
                ['Saring dengan if di dalam map', 'Menyisakan undefined di slot yang gagal', 'filter() dulu, baru map()'],
              ],
            },
          },
          {
            tag: 'Debugging',
            heading: 'Membaca Galat dari Baris Pertama (console.table & Breakpoint)',
            story:
              'Pakai console.table(proyek) untuk melihat array of object rapi seperti tabel. Saat galat muncul, baca baris PERTAMA dulu (jenis error: TypeError / ReferenceError / SyntaxError + nama file & nomor baris). Gunakan Breakpoint di panel Sources DevTools bila ingin menghentikan kode di tengah jalan dan memeriksa isi variabel.',
            takeaway:
              'console.log menjawab "apa nilainya sekarang"; Breakpoint menjawab "mengapa baris ini jalan dan dari mana asalnya".',
          },
        ],
        checkpoint: {
          question: 'Dari array daftarProyek berisi 5 objek, Anda hanya ingin mengambil SATU objek pertama yang properti id-nya bernilai 3. Method mana yang paling tepat?',
          options: [
            'daftarProyek.map((p) => p.id === 3)',
            'daftarProyek.find((p) => p.id === 3)',
            'daftarProyek.forEach((p) => p.id === 3)',
            'daftarProyek.sort((p) => p.id === 3)',
          ],
          correctIndex: 1,
          explanation:
            'find() langsung mengembalikan elemen pertama yang cocok (berupa objeknya, atau undefined bila tidak ada), sedangkan map() mengembalikan array berisi 5 boolean.',
        },
      },
    ],
  },

  {
    id: 'p9',
    code: 'Bagian 2 · P9',
    title: 'DOM & Event: Halaman yang Menanggapi',
    subtitle: 'querySelector/All, createElement & textContent anti-XSS, pola render(data), Event Delegation & validasi form',
    recommendedLab: 'dom_state_lab',
    lessons: [
      {
        id: 'p9-1',
        title: 'Pohon DOM, querySelector, createElement & textContent vs innerHTML',
        duration: '5 menit',
        oneLine: 'Selalu pakai textContent untuk data pengguna (anti-XSS), kosongkan wadah sebelum render ulang, dan ubah NodeList ke Array bila butuh map/filter.',
        cp: 'Memilih elemen DOM tanpa null, menyusun elemen lewat createElement/DocumentFragment, membedakan textContent vs innerHTML, dan pola render(data).',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'MDN — Introduction to the DOM', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction' },
          { label: 'MDN — Node.textContent vs innerHTML', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent' },
        ],
        steps: [
          {
            tag: 'Pohon Elemen',
            heading: 'querySelector vs querySelectorAll (NodeList ≠ Array)',
            story:
              'Browser mengubah HTML menjadi pohon simpul (DOM) yang diakses lewat document. querySelector("#daftar") mengembalikan 1 elemen pertama (atau null jika salah tulis). querySelectorAll(".filter") mengembalikan NodeList — punya forEach, tetapi TIDAK punya map/filter kecuali diubah dulu dengan Array.from(nodelist).',
            sqlTitle: 'JS — Pola Aman render(daftar) dengan DocumentFragment',
            sql: `function render(daftar) {
  wadah.textContent = ""; // WAJIB kosongkan dulu agar isi tidak berlipat!
  if (daftar.length === 0) {
    pesanKosong.hidden = false;
    return;
  }
  pesanKosong.hidden = true;

  const frag = document.createDocumentFragment();
  daftar.forEach((item) => {
    const li = document.createElement("li");
    li.className = "kartu";
    li.textContent = item.judul; // AMAN: teks polos, bukan innerHTML!
    frag.append(li);
  });
  wadah.append(frag);
}`,
            callout: {
              type: 'warning',
              title: 'Bahaya innerHTML pada input pengguna',
              text: 'Jika judul berisi <img src=x onerror=alert(1)>, menaruhnya ke innerHTML akan langsung mengeksekusi script jahat (XSS). Dengan textContent, ia hanya tampil sebagai teks biasa yang aman.',
            },
          },
        ],
        checkpoint: {
          question: 'Setiap kali tombol filter diklik, daftar kartu di halaman malah makin panjang dan menumpuk dobel. Apa penyebab paling umum?',
          options: [
            'Memakai textContent alih-alih innerHTML',
            'Wadah daftar lupa dikosongkan dulu (wadah.textContent = "" atau wadah.replaceChildren()) sebelum menambahkan elemen hasil render baru',
            'Memakai DocumentFragment',
            'Array tidak memakai var',
          ],
          correctIndex: 1,
          explanation:
            'append() selalu menambah di akhir wadah. Tanpa mengosongkan wadah lebih dulu di awal fungsi render(), hasil render baru akan menumpuk di bawah yang lama.',
        },
      },
      {
        id: 'p9-2',
        title: 'Event Delegation, preventDefault() & Validasi Form Interaktif',
        duration: '5 menit',
        oneLine: 'Pasang SATU pendengar klik di induk (event.target.closest("button")), jangan di tiap anak — dan selalu panggil event.preventDefault() pada submit.',
        cp: 'Menerapkan Event Delegation (target vs currentTarget + closest + dataset), mencegah pendengar ganda, serta validasi form (trim, disabled, focus, aria-invalid).',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'MDN — Introduction to Events & Bubbling', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events' },
          { label: 'JavaScript.info — Event Delegation', url: 'https://javascript.info/event-delegation' },
        ],
        steps: [
          {
            tag: 'Event Delegation',
            heading: 'Satu Pendengar di Induk Melayani Semua Tombol (Bahkan yang Baru Dibuat)',
            story:
              'Jika Anda memasang addEventListener di dalam render(), pendengar lama bisa hilang atau malah menumpuk ganda sehingga 1 klik memicu aksi 3 kali! Solusinya: pasang SATU pendengar di wadah induk (di luar render), lalu cari tombol yang diklik memakai event.target.closest("button").',
            sqlTitle: 'JS — Event Delegation & Validasi Submit Form',
            sql: `// 1. Event Delegation di induk (#filter)
barisFilter.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) return; // klik di ruang kosong luar tombol
  const kategori = tombol.dataset.kategori;
  render(daftarProyek.filter((p) => kategori === "semua" || p.kategori === kategori));
});

// 2. Validasi form tanpa reload halaman
form.addEventListener("submit", (event) => {
  event.preventDefault(); // WAJIB di baris pertama!
  const sah = inputNama.value.trim() !== "";
  if (!sah) {
    inputNama.setAttribute("aria-invalid", "true");
    inputNama.focus();
  }
});`,
            table: {
              headers: ['Properti / Peristiwa', 'Fungsinya'],
              rows: [
                ['event.target vs currentTarget', 'target = elemen yang benar-benar diklik; currentTarget = elemen tempat listener dipasang'],
                ['closest("button")', 'Naik dari ikon/span di dalam tombol ke elemen <button> terdekat'],
                ['input vs change', 'input menyala tiap ketikan; change menyala setelah selesai ubah & keluar fokus'],
                ['submit + preventDefault()', 'Mencegah browser memuat ulang halaman saat form dikirim'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Di dalam `<button data-kategori="web"><span>Web</span></button>`, pengguna mengklik tepat pada tulisan `<span>Web</span>`. Mengapa kita memakai `event.target.closest("button")` alih-alih langsung `event.target.dataset.kategori`?',
          options: [
            'Karena `event.target` adalah `<span>` yang tidak punya `data-kategori`, sedangkan `closest("button")` naik menemukan tombol induknya',
            'Karena `event.target` selalu bernilai null saat klik',
            'Karena `dataset` hanya bisa dibaca di PHP',
            'Agar event memuat ulang halaman',
          ],
          correctIndex: 0,
          explanation:
            '`event.target` menunjuk simpul terdalam yang diklik (`<span>`). `closest("button")` memastikan kita selalu mendapatkan elemen `<button>` beserta atribut `data-*`-nya.',
        },
      },
    ],
  },

  {
    id: 'p10',
    code: 'Bagian 3 · P10',
    title: 'JavaScript Asinkron, fetch, Promise & JSON',
    subtitle: 'Sinkron vs asinkron, Promise (pending/fulfilled/rejected), fetch + respons.ok, async/await try/catch, JSON.parse/stringify & 4 state UI',
    recommendedLab: 'js_console_lab',
    lessons: [
      {
        id: 'p10-1',
        title: 'Asinkron, Promise, fetch() & Jebakan Status 404 (Wajib Cek respons.ok!)',
        duration: '5 menit',
        oneLine: 'fetch() TIDAK melempar error untuk status 404/500 — selalu cek if (!respons.ok) throw new Error(...) sebelum respons.json()!',
        cp: 'Memahami alur asinkron, 3 status Promise, 4 langkah fetch, serta 3 jenis kegagalan jaringan/status/JSON.',
        recommendedLab: 'js_console_lab',
        references: [
          { label: 'MDN — Using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
          { label: 'MDN — async function & await', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function' },
        ],
        steps: [
          {
            tag: 'Asinkron & Promise',
            heading: 'Kenapa Tugas Jaringan Tidak Boleh Membekukan Halaman?',
            story:
              'JavaScript menjalankan satu baris kode pada satu waktu. Jika mengambil data dari API butuh 3 detik dan dijalankan sinkron, tombol dan gulir halaman membeku total. Dengan mekanisme asinkron (Promise), browser mengirim permintaan di latar belakang dan halaman tetap responsif. Promise punya 3 keadaan: Pending (menunggu) → Fulfilled (.then) atau Rejected (.catch), ditutup .finally() yang selalu jalan.',
            sqlTitle: 'JS — Pola Standar async/await + fetch() + try/catch',
            sql: `export async function ambilProyek(url) {
  try {
    const respons = await fetch(url);
    if (!respons.ok) { // WAJIB! 404/500 tidak otomatis masuk catch
      throw new Error(\`Status HTTP \${respons.status}\`);
    }
    return await respons.json();
  } catch (galat) {
    console.error("Gagal memuat:", galat.message);
    throw galat;
  }
}`,
            table: {
              headers: ['Jenis Kegagalan', 'Apa yang Terjadi di fetch()?', 'Cara Menangkapnya'],
              rows: [
                ['1. Gagal jaringan (offline)', 'fetch() menolak Promise', 'Masuk blok catch'],
                ['2. Status 404 / 500 dari server', 'Promise TETAP fulfilled! (respons.ok = false)', 'WAJIB cek if (!respons.ok) throw new Error(...)'],
                ['3. Balasan bukan JSON valid', 'respons.json() menolak Promise', 'Masuk blok catch'],
              ],
            },
          },
        ],
        checkpoint: {
          question: 'Server API membalas dengan status `404 Not Found` saat dipanggil dengan `await fetch(url)`. Apa yang terjadi jika Anda TIDAK memeriksa `respons.ok`?',
          options: [
            'fetch() otomatis melompat ke blok catch tanpa perlu if (!respons.ok)',
            'fetch() tetap menganggap permintaan berhasil (Promise fulfilled), sehingga kode lanjut membaca badan error seolah data normal',
            'Browser langsung menutup tab',
            'await mengubah 404 menjadi 200',
          ],
          correctIndex: 1,
          explanation:
            'fetch() hanya menolak Promise bila terjadi kegagalan jaringan. Status HTTP 4xx/5xx tetap dianggap terpenuhi sehingga wajib dicek lewat `respons.ok`.',
        },
      },
      {
        id: 'p10-2',
        title: 'JSON (parse & stringify) & 4 Keadaan Antarmuka Data Jaringan',
        duration: '4 menit',
        oneLine: 'JSON memakai kutip ganda tanpa koma ujung; setiap tampilan berbasis API wajib menangani 4 keadaan: Memuat, Berhasil, Gagal, dan Kosong.',
        cp: 'Menggunakan JSON.parse() dan JSON.stringify() secara aman (try/catch), mengenali aturan sintaks JSON, serta merancang 4 keadaan UI.',
        recommendedLab: 'js_console_lab',
        references: [
          { label: 'MDN — Working with JSON', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON' },
          { label: 'MDN — JSON.parse() & JSON.stringify()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON' },
        ],
        steps: [
          {
            tag: 'Format JSON',
            heading: 'Aturan Ketat JSON & Dua Arah parse ↔ stringify',
            story:
              'JSON (JavaScript Object Notation) adalah format teks universal yang bisa dibaca JS, PHP, Python, dan semua bahasa lain. `JSON.stringify(obj)` mengubah nilai JS → teks JSON untuk dikirim/disimpan; `JSON.parse(teks)` mengubah teks JSON → objek/array JS (selalu bungkus try/catch!).',
            table: {
              headers: ['Boleh di JSON', 'DITOLAK di JSON (Error JSON.parse!)'],
              rows: [
                ['Kunci wajib kutip ganda: {"nama": "Ayu"}', 'Kutip tunggal: {\'nama\': \'Ayu\'}'],
                ['String, number, boolean, null, array, object', 'Fungsi, komentar //, dan nilai undefined'],
                ['Tanpa koma setelah item terakhir', 'Trailing comma: [1, 2, ]'],
              ],
            },
            callout: {
              type: 'tip',
              title: '4 Keadaan Antarmuka Wajib Saat Memakai API',
              text: 'Jangan biarkan layar diam membisu: (1) Memuat (tampilkan indikator loading), (2) Berhasil (render daftar), (3) Gagal (pesan jelas + tombol Coba Lagi), (4) Kosong (keterangan bahwa data belum ada). Jangan pernah menulis API key rahasia di kode JS browser!',
            },
          },
        ],
        checkpoint: {
          question: 'Manakah string JSON berikut yang VALID dan TIDAK akan melempar SyntaxError saat diberikan ke `JSON.parse()`?',
          options: [
            "{'nama': 'Budi', 'aktif': true}",
            '{"nama": "Budi", "aktif": true,}',
            '{"nama": "Budi", "nilai": undefined}',
            '{"nama": "Budi", "aktif": true, "nilai": null}',
          ],
          correctIndex: 3,
          explanation:
            'JSON mewajibkan kutip ganda untuk semua kunci & string, melarang trailing comma, dan hanya mengenal null (bukan undefined).',
        },
      },
    ],
  },

  {
    id: 'p11',
    code: 'Bagian 4 · P11',
    title: 'Modul ES, State Tunggal & localStorage',
    subtitle: 'Memecah 5 modul (data, state, dom, events, app), satu sumber kebenaran render(state), immutable update, & localStorage aman',
    recommendedLab: 'dom_state_lab',
    lessons: [
      {
        id: 'p11-1',
        title: 'Modul ES (export / import) & Arsitektur 5 Berkas Terpisah',
        duration: '4 menit',
        oneLine: 'Satu berkas = satu tanggung jawab; di browser jalur impor relatif wajib diawali ./ dan diakhiri .js.',
        cp: 'Memecah berkas JS tunggal menjadi 5 modul (data, state, dom, events, app), membedakan named vs default export, dan menghindari galat impor.',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'MDN — JavaScript Modules (ESM)', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules' },
        ],
        steps: [
          {
            tag: 'Arsitektur Modular',
            heading: 'Pecah Menurut Tanggung Jawab (Bukan Jumlah Baris)',
            story:
              'Satu file app.js sepanjang 400 baris membuat data, DOM, event, dan penyimpanan campur aduk. Pecah menjadi 5 modul yang tiap file punya 1 peran: `data.js` (data/fungsi murni), `state.js` (keadaan & pengubahnya), `dom.js` (render tampilan), `events.js` (pendengar interaksi), dan `app.js` (perakit). Yang tidak diekspor otomatis privat di dalam modulnya.',
            sqlTitle: 'JS — Aturan export & import di Browser',
            sql: `// js/data.js (named export)
export const daftarProyek = [/* ... */];
export function formatTanggal(tgl) { /* ... */ }

// js/app.js (wajib <script type="module">, wajib ./ dan wajib .js!)
import { daftarProyek, formatTanggal } from './data.js';
import { state } from './state.js';`,
            callout: {
              type: 'warning',
              title: '3 Galat Impor Paling Sering',
              text: '(1) Lupa akhiran `.js` pada `./data.js` (browser tidak menebak akhiran seperti Node). (2) Lupa kurung kurawal `{ x }` untuk named export. (3) Lupa `type="module"` pada tag `<script>`. Juga hindari impor memutar A → B → A.',
            },
          },
        ],
        checkpoint: {
          question: 'File `state.js` mengekspor `export const state = { ... };`. Cara mengimpornya di `app.js` (dalam folder yang sama) yang benar untuk browser native ES Modules adalah...',
          options: [
            "import state from 'state';",
            "import { state } from './state.js';",
            "import { state } from './state';",
            "require('./state.js');",
          ],
          correctIndex: 1,
          explanation:
            'Named export wajib memakai kurung kurawal `{ state }`, dan browser native ESM mewajibkan awalan `./` serta ekstensi `.js`.',
        },
      },
      {
        id: 'p11-2',
        title: 'State Tunggal (render(state)) & localStorage Aman (try/catch + Versi)',
        duration: '5 menit',
        oneLine: 'Tampilan adalah fungsi dari state (satu arah); simpan hanya preferensi tampilan ke localStorage dengan JSON, try/catch, dan nomor versi.',
        cp: 'Menerapkan aliran satu arah pengubah → state → render(state), immutable spread, serta localStorage aman dengan versi & batasannya.',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'MDN — Window.localStorage', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage' },
        ],
        steps: [
          {
            tag: 'Satu Sumber Kebenaran',
            heading: 'Aliran Satu Arah: Pengubah → State → render(state) → Tampilan',
            story:
              'Jangan menitipkan keadaan (seperti kategori aktif) di kelas CSS tombol DOM! Saat daftar digambar ulang, kelas bisa hilang atau tidak sinkron. Kumpulkan semua keadaan di satu objek `state`, ubah hanya lewat fungsi pengubah (dengan salinan baru `[...arr, item]` / `{ ...state }`), lalu panggil `render(state)`.',
            sqlTitle: 'simpan.js — localStorage Aman dengan JSON, Versi & try/catch',
            sql: `const KUNCI = "pabw-p11";
const VERSI = 2;

export function simpan(state) {
  const isi = { versi: VERSI, kategoriAktif: state.kategoriAktif };
  localStorage.setItem(KUNCI, JSON.stringify(isi));
}

export function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI));
    return data && data.versi === VERSI ? data : null;
  } catch {
    return null; // tahan banting bila isi storage rusak!
  }
}

export function aturUlang() { localStorage.removeItem(KUNCI); }`,
            callout: {
              type: 'warning',
              title: 'Batas & Larangan localStorage',
              text: 'localStorage hanya menyimpan teks (~5 MB per alamat/origin, termasuk beda port localhost), bersifat sinkron (jangan simpan tiap ketikan huruf), dan TIDAK terenkripsi — JANGAN pernah simpan password atau token rahasia di sini!',
            },
          },
        ],
        checkpoint: {
          question: 'Seorang mahasiswa menulis `localStorage.setItem("pref", { tema: "gelap" })` tanpa `JSON.stringify()`. Apa yang sebenarnya tersimpan?',
          options: [
            'Objek utuh yang bisa langsung dibaca `pref.tema`',
            'Teks `"[object Object]"` sehingga seluruh isi propertinya hilang',
            'Browser otomatis mengonversi ke JSON',
            'Tersimpan di server cloud',
          ],
          correctIndex: 1,
          explanation:
            'localStorage hanya menerima string. Memberikan objek langsung membuatnya dipaksa jadi `"[object Object]"` — wajib memakai `JSON.stringify()` saat simpan dan `JSON.parse()` + `try/catch` saat muat.',
        },
      },
    ],
  },

  {
    id: 'p12',
    code: 'Bagian 5 · P12',
    title: 'Build Tooling, npm, Vite & Framework SPA (Vue)',
    subtitle: 'package.json, Semver & lockfile, konsep SPA, padanan Vanilla → Vue (<script setup>, v-for/:key, v-model, props), & build dist/',
    recommendedLab: 'dom_state_lab',
    lessons: [
      {
        id: 'p12-1',
        title: 'Ekosistem npm (package.json, Semver, lockfile) & Build Produksi Vite',
        duration: '5 menit',
        oneLine: 'Commit kode sumber + package.json + package-lock.json; abaikan node_modules/ dan dist/ di .gitignore.',
        cp: 'Membedakan dependencies vs devDependencies, membaca Semver (^, ~, tepat, ^0.x), npm ci, serta alasan build produksi dist/ (bundling, tree-shaking, hash).',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'Vite Guide — Getting Started & Building for Production', url: 'https://vite.dev/guide/' },
          { label: 'npm Docs — package.json & Semantic Versioning', url: 'https://docs.npmjs.com/about-semantic-versioning' },
        ],
        steps: [
          {
            tag: 'Ekosistem npm',
            heading: 'package.json, Semver (^ vs ~) & Kenapa package-lock.json Wajib Di-commit',
            story:
              'package.json adalah daftar isi proyek: `scripts` (dev, build, preview), `dependencies` (paket yang ikut jalan di halaman produksi seperti Vue), dan `devDependencies` (perkakas bantu saat koding saja seperti Vite). `package-lock.json` mengunci versi persis semua paket sehingga `npm ci` di komputer teman hasilnya 100% identik!',
            table: {
              headers: ['Notasi / Berkas', 'Artinya', 'Masuk Git?'],
              rows: [
                ['^3.5.0 (caret)', 'Boleh naik minor & patch (3.x.x), major tetap 3 (khusus ^0.4.2 tidak naik minor)', 'Di package.json (YA)'],
                ['~3.5.0 (tilde)', 'Hanya naik patch (3.5.x)', 'Di package.json (YA)'],
                ['package-lock.json', 'Mengunci versi eksak seluruh pohon dependensi', 'WAJIB DI-COMMIT'],
                ['node_modules/ & dist/', 'Ribuan paket terunduh & hasil build ber-hash', 'JANGAN (taruh di .gitignore)'],
              ],
            },
          },
          {
            tag: 'Build Produksi',
            heading: '3 Alasan Wajib npm run build (Folder dist/ + npm run preview)',
            story:
              'Saat `npm run dev`, browser mengunduh belasan berkas terpisah. Ketika menjalankan `npm run build`, Vite menghasilkan folder `dist/` yang jauh lebih cepat untuk produksi karena 3 hal:',
            highlights: [
              'Bundling: belasan file JS/CSS digabung jadi 2–3 berkas saja sehingga hemat permintaan HTTP.',
              'Tree-shaking: kode/fungsi yang tidak pernah dipanggil otomatis dibuang.',
              'Content hash (`index-8f2a1c.js`): nama file memuat sidik jari isinya — bila isi berubah, browser wajib unduh baru; bila tetap, browser pakai cache!',
            ],
            callout: {
              type: 'warning',
              title: 'Jebakan Windows vs Linux & public/ vs src/assets/',
              text: 'Windows tidak peka huruf besar-kecil nama file, tapi server Linux (Vercel/Netlify) PEKA! Samakan persis `KartuProyek.vue` dengan impornya. File di `public/` diakses lewat `/foto.jpg`; file di `src/assets/` diimpor lewat `import foto from ...`.',
            },
          },
        ],
        checkpoint: {
          question: 'Manakah kombinasi berkas/folder yang WAJIB di-commit vs WAJIB diabaikan (`.gitignore`) pada proyek Vite?',
          options: [
            'Commit `node_modules/` dan `dist/`, abaikan `package-lock.json`',
            'Commit `src/`, `package.json`, dan `package-lock.json`; abaikan `node_modules/` dan `dist/`',
            'Abaikan `package.json` agar repositori kecil',
            'Commit `dist/` saja dan hapus folder `src/`',
          ],
          correctIndex: 1,
          explanation:
            'Repositori menyimpan kode sumber dan kunci versi (`package.json` + `package-lock.json`). `node_modules/` dipasang ulang dengan `npm ci`/`npm install` dan `dist/` dibuat ulang lewat `npm run build`.',
        },
      },
      {
        id: 'p12-2',
        title: 'SPA & Padanan Vanilla JS → Komponen Vue 3 (<script setup>)',
        duration: '5 menit',
        oneLine: 'Framework SPA bukan ilmu baru yang terpisah — v-for adalah map(), v-if adalah filter/if, {{ }} adalah textContent, dan props adalah argumen fungsi.',
        cp: 'Memahami cara kerja SPA (#app + mount), padanan direktif Vue (v-for/:key, v-if, :attr, @click, v-model), reactive vs ref, dan props read-only.',
        recommendedLab: 'dom_state_lab',
        references: [
          { label: 'Vue.js Official Guide — Quick Start & Reactivity', url: 'https://vuejs.org/guide/essentials/reactivity-fundamentals.html' },
        ],
        steps: [
          {
            tag: 'Dari Vanilla ke Vue',
            heading: 'Satu Tabel Padanan: Semua yang Anda Pelajari di P8–P11 Tetap Dipakai!',
            story:
              'Pada SPA (Single Page Application), browser memuat satu file `index.html` berisi `<div id="app"></div>`, lalu `createApp(App).mount("#app")` menggambar seluruh komponen dengan JavaScript tanpa pindah halaman HTML. Di Vue Composition API (`<script setup>`), Anda tidak perlu lagi memanggil `render(state)` secara manual:',
            table: {
              headers: ['Vanilla JS (P8–P11)', 'Vue 3 (<script setup>)', 'Catatan Penting'],
              rows: [
                ['daftar.map(...) + createElement', 'v-for="p in daftar" :key="p.id"', 'WAJIB :key unik; jangan gabung v-if & v-for di 1 elemen!'],
                ['if (...) / daftar.filter(...)', 'v-if / v-else', 'Bungkus <template v-for> di luar bila butuh v-if'],
                ['el.textContent = pesan', '{{ pesan }}', 'Otomatis diperbarui & aman (bukan innerHTML)'],
                ['el.setAttribute("src", ...)', ':src="foto" / :class="..."', 'Tanpa titik dua (:), nilainya dianggap teks biasa'],
                ['addEventListener("click", ...)', '@click="pilih()" / @submit.prevent', 'Tidak butuh querySelector'],
                ['input.value (baca & tulis)', 'v-model="pesan"', 'Sinkron dua arah antara input & ref()'],
              ],
            },
          },
          {
            tag: 'Reaktivitas & Props',
            heading: 'reactive() vs ref() dan Aturan Satu Arah Props',
            story:
              'Gunakan `reactive({ kategoriAktif: "semua" })` untuk objek state dan `ref("")` untuk nilai tunggal (di `<script>` dibaca lewat `.value`, di `<template>` tanpa `.value`). Data dari induk mengalir ke komponen anak lewat atribut (`<KepalaProfil :profil="identitas" />`) dan diterima dengan `defineProps()`.',
            sqlTitle: 'Vue 3 — Komponen dengan defineProps & <style scoped>',
            sql: `<script setup>
const props = defineProps({
  profil: { type: Object, required: true },
})
</script>

<template>
  <h1>{{ props.profil.nama }}</h1>
</template>

<style scoped>
/* Gaya khusus komponen saja — token CSS P04 tetap diimpor global di main.js */
h1 { margin-bottom: 0.5rem; }
</style>`,
            callout: {
              type: 'info',
              title: 'Aturan wajib props & ujian P13',
              text: 'Props bersifat BACA-SAJA (read-only) — komponen anak tidak boleh menimpa props; perubahan ditulis di induk. Dan hindari mendestrukturisasi `props` langsung karena bisa memutus reaktivitas! (Catatan: Ujian CPMK Blok 2 P13 fokus pada Vanilla JS: DOM, Event, dan API JSON.)',
            },
          },
        ],
        checkpoint: {
          question: 'Di Vue 3, mengapa kita dilarang menaruh `v-if` dan `v-for` pada elemen yang sama serta dilarang mengubah nilai `props` langsung di komponen anak?',
          options: [
            'Karena Vue tidak mendukung kondisi if di dalam template',
            '`v-if` & `v-for` pada elemen yang sama memicu ambiguitas prioritas (solusi: `<template v-for>` di luar), dan `props` bersifat baca-saja agar aliran data dari induk ke anak tetap terprediksi',
            'Karena `props` hanya menerima tipe angka',
            'Karena `<style scoped>` menghapus `v-for`',
          ],
          correctIndex: 1,
          explanation:
            'Vue mewajibkan satu arah aliran data (induk pemilik state, anak membaca props) dan memisahkan `<template v-for>` dari elemen `v-if`.',
        },
      },
    ],
  },
];

export const ALL_FE2_LESSONS = FE2_MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleId: mod.id,
    moduleCode: mod.code,
    moduleTitle: mod.title,
    track: 'cpmk1b',
  }))
);
