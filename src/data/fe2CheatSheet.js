export const FE2_CHEAT_SHEET_DATA = {
  jsCore: [
    { item: 'Deklarasi & Tipe', detail: 'Pakai const (bawaan) & let (bila berubah); hindari var. Input HTML selalu string → Number(input.value). Template literal pakai backtick `...${x}...`.' },
    { item: 'Operator Aman', detail: 'Selalu === (ketat). ?. (optional chaining) cegah TypeError saat null. ?? hanya ganti null/undefined (menjaga 0 dan "", beda dengan ||).' },
    { item: 'Fungsi & Immutability', detail: 'Fungsi murni bergantung argumen saja + punya return. Salin objek dengan { ...obj } (bukan =); urutkan array dengan [...arr].sort(...).' },
    { item: '4 Array Methods', detail: 'filter() menyaring, map() mengubah bentuk (jangan lupa return bila pakai {}), find() ambil 1 item pertama, reduce() gabung jadi 1 nilai.' },
  ],
  domAsync: [
    { item: 'Memilih & Mengisi DOM', detail: 'querySelector → 1 elemen/null; querySelectorAll → NodeList (ubah ke Array.from() untuk map/filter). Wajib textContent untuk data pengguna (anti-XSS), bukan innerHTML!' },
    { item: 'Render & Event Delegation', detail: 'Kosongkan wadah dulu (wadah.textContent = "") sebelum render ulang. Pasang 1 listener di induk di luar render: event.target.closest("button") + dataset.' },
    { item: 'Form Interaktif', detail: 'Wajib event.preventDefault() pada submit, cek .value.trim() !== "", atur disabled, fokuskan kolom bermasalah (.focus()), dan pasang aria-invalid="true".' },
    { item: 'Promise, fetch & JSON', detail: 'Promise: pending → fulfilled/rejected (+ finally). fetch() TIDAK menolak 404/500 → wajib if (!respons.ok) throw new Error(...). JSON wajib kutip ganda, tanpa trailing comma/undefined; parse di dalam try/catch.' },
  ],
  modulesVue: [
    { item: 'ES Modules (5 Berkas)', detail: 'Pecah data.js, state.js, dom.js, events.js, app.js. Wajib <script type="module">, jalur relatif ./ dan akhiran .js, serta { x } untuk named export.' },
    { item: 'State & localStorage', detail: 'Satu sumber kebenaran: pengubah → state → render(state). Simpan hanya preferensi tampilan (bukan password/token!) dengan JSON.stringify, versi, dan JSON.parse di try/catch.' },
    { item: 'npm & Vite Build', detail: 'dependencies (runtime: vue) vs devDependencies (alat: vite). Commit src/, package.json, package-lock.json; abaikan node_modules/ & dist/. npm run build → dist/ ber-hash + npm run preview.' },
    { item: 'Padanan Vanilla → Vue 3', detail: 'v-for (+ :key) = map; v-if = filter/if (jangan 1 elemen dengan v-for!); {{ }} = textContent; :attr = setAttribute; @click.prevent = addEventListener; v-model = input.value; reactive() objek, ref() primitif; defineProps() baca-saja.' },
  ],
  topTraps: [
    'Membuka `<script type="module">` lewat klik ganda (`file://`) diblokir CORS — jalankan lewat server lokal (`http://localhost`).',
    '`"3" + 1` di JavaScript menghasilkan `"31"`! Selalu konversi `Number(input.value)` sebelum menghitung.',
    'Arrow function dengan blok `{}` tanpa `return` (`arr.map((x) => { x.nama })`) menghasilkan `[undefined, ...]`!',
    '`daftar.sort(...)` mengubah urutan array aslinya; selalu salin dulu dengan `[...daftar].sort(...)`.',
    'Memasang `addEventListener` di dalam fungsi `render()` menciptakan pendengar ganda sehingga 1 klik berjalan berkali-kali.',
    'Lupa `event.preventDefault()` pada event `submit` membuat halaman langsung ter-reload dan pesan validasi hilang.',
    '`fetch()` TIDAK melempar galat untuk status 404 atau 500 — wajib periksa `if (!respons.ok) throw new Error(...)`!',
    'Menyimpan objek ke `localStorage` tanpa `JSON.stringify()` hanya menyimpan teks `"[object Object]"`.',
    'Pada Vue 3, lupa `:key` pada `v-for` atau menggabung `v-if` + `v-for` di satu elemen (dan mengubah `props` di anak) adalah 3 kesalahan paling umum.',
    'Nama file impor (`./kartuProyek.vue` vs `KartuProyek.vue`) jalan di Windows tetapi GAGAL di server Linux (Vercel) — samakan huruf besar-kecilnya persis!',
  ],
};
