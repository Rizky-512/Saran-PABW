export const FE1_CHEAT_SHEET_DATA = {
  webHttp: [
    { item: 'Internet vs Web', detail: 'Internet = infrastruktur jaringan (ARPANET 1969, TCP/IP 1983). Web = layanan di atasnya (Tim Berners-Lee 1989–91: HTML, HTTP, URL).' },
    { item: '6 Bagian URL', detail: 'skema (https://) + host (uii.ac.id) + port (:443) + path (/prodi) + query (?q=pabw) + fragment (#bagian — TIDAK dikirim ke server).' },
    { item: 'GET vs POST', detail: 'GET membaca data (parameter di URL, idempoten). POST mengirim/mengubah data & login (data di request body).' },
    { item: 'Status Code & curl', detail: '2xx sukses (200, 201), 3xx redirect (301/302/304 — bukan error!), 4xx salah klien (400/401/403/404), 5xx salah server (500/503). Windows: curl.exe -I URL.' },
  ],
  htmlA11y: [
    { item: 'Kerangka Wajib HTML5', detail: '<!DOCTYPE html>, <html lang="id">, <meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1.0">, <title>, <script src="..." defer>.' },
    { item: 'Semantik & Tabel', detail: 'Pakai <header>, <nav>, <main>, <article>, <section>, <aside>, <footer> (satu <h1>). Tabel wajib <caption>, <thead>/<tbody>, <th scope="col"/"row">.' },
    { item: 'Form & Media', detail: 'Wajib <label for="id"> (placeholder ≠ label), atribut name, type tepat, required/pattern. Gambar: <picture> (AVIF/WebP) + width/height (anti CLS) + alt (alt="" bila dekoratif). Video: controls + <track kind="captions">.' },
    { item: 'WCAG 2.2 (POUR)', detail: 'Perceivable (kontras ≥ 4.5:1, alt), Operable (keyboard Tab, target ≥ 24×24px, :focus-visible), Understandable (lang, pesan error jelas), Robust (aria-label tombol ikon).' },
  ],
  cssLayout: [
    { item: 'Cascade & Specificity', detail: 'Asal → Specificity (Inline 1-0-0-0 > ID 0-1-0-0 > Class/Atribut/Pseudo 0-0-1-0 > Elemen 0-0-0-1) → Urutan terakhir. Hindari inline & !important.' },
    { item: 'Box Model & Satuan', detail: '*, *::before, *::after { box-sizing: border-box; }. Pakai rem (teks/spasi), ch (60ch panjang baris), % (gambar), dvh (100dvh ponsel), clamp() (fluid), px (garis 1px).' },
    { item: 'Design Token 2 Lapis', detail: 'Lapis 1 Primitif (--blue-700) vs Lapis 2 Semantik (--color-primary). Komponen hanya menyentuh semantik; tema gelap menukar blok semantik via prefers-color-scheme / data-theme.' },
    { item: 'Flexbox (1D) vs Grid (2D)', detail: 'Flex untuk 1 arah (justify-content = main, align-items = cross, gap, flex-wrap). Grid untuk 2 arah: .page { grid-template-rows: auto 1fr auto; min-height: 100dvh; } & galeri repeat(auto-fit, minmax(16rem, 1fr)).' },
    { item: 'Mobile-First (P6)', detail: 'Dasar 1 kolom tanpa @media → @media (min-width: 48rem) 2 kolom → @media (min-width: 60rem) sidebar 16rem 1fr. Uji di 360px, 768px, 1280px + zoom 200%.' },
  ],
  topTraps: [
    'Fragment `#bagian` pada URL tidak pernah dikirim ke server; hanya browser yang menggulir ke id tersebut.',
    'Status `301 Moved Permanently` adalah redirect normal, BUKAN error. Di Windows PowerShell gunakan `curl.exe -I`, bukan `curl`.',
    'Placeholder hilang saat mengetik — ia bukan pengganti `<label for="...">`. Dan input tanpa atribut `name` tidak dikirim ke server.',
    'Gambar dekoratif wajib `alt=""` (kosong), bukan menghapus atribut `alt` sama sekali.',
    'Tanpa `box-sizing: border-box`, `padding` dan `border` ikut menambah lebar total kotak di luar `width`.',
    '`z-index: 9999` adalah bau kode — perbaiki urutan DOM dan pakai `isolation: isolate`.',
    'Pada `flex-direction: column`, sumbu berputar: `justify-content` jadi vertikal dan `align-items` jadi horizontal!',
    'Item CSS Grid yang berisi teks/URL panjang menolak menyusut sampai Anda memberi `min-width: 0; overflow-wrap: anywhere;`.',
    '`@media` TIDAK menambah specificity selector; urutan tulis mobile-first (dasar di atas, `@media min-width` di bawah) yang membuatnya menang.',
    'Tanpa `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, ponsel memakai lebar ~980px dan mengecilkan halaman.',
  ],
};
