export const MODULES = [
  {
    id: 'p19',
    code: 'Bagian 1 · P19',
    title: 'Kenalan dengan Database & ERD Crow’s Foot',
    subtitle: 'Dari catatan Excel biasa sampai bisa membaca diagram relasi tabel',
    recommendedLab: 'crowsfoot',
    lessons: [
      {
        id: 'p19-1',
        title: 'Apa Itu Database, Tabel & Misteri NULL?',
        duration: '4 menit',
        oneLine: 'Database itu rak data yang rapi, dan NULL artinya "belum tahu / kosong", bukan angka 0.',
        cp: 'Memahami kenapa database dibutuhkan, bentuk tabel yang rapi, dan perbedaan 0 vs "" vs NULL.',
        recommendedLab: 'crowsfoot',
        references: [
          { label: 'W3Schools — Intro to SQL & RDBMS', url: 'https://www.w3schools.com/sql/sql_intro.asp' },
          { label: 'W3Schools — SQL NULL Values', url: 'https://www.w3schools.com/sql/sql_null_values.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Bayangkan Catatan di 3 File Excel Berbeda',
            story:
              'Misalkan pengurus kelas menyimpan data mahasiswa di 3 file Excel: satu buat presensi, satu buat nilai, satu buat kas. Besoknya Budi ganti nomor HP — tapi yang diupdate cuma file kas. Akhirnya data jadi bentrok dan tidak ada yang tahu mana yang benar.',
            takeaway:
              'Database menyelesaikan ini: data disimpan di SATU tempat rapi, dijaga oleh perangkat lunak bernama DBMS (seperti MySQL), dan kita berbicara dengannya memakai bahasa SQL.',
            callout: {
              type: 'info',
              title: 'Analogi Perpustakaan (Paling Gampang Diingat)',
              text: 'Database = rak bukunya. DBMS (MySQL) = pustakawannya. SQL = kalimat permintaan Anda ke pustakawan ("Tolong carikan buku Basis Data!").',
            },
          },
          {
            tag: 'Aturan KISS',
            heading: '4 Aturan Sederhana Agar Tabel Tidak Berantakan',
            story:
              'Tabel database itu mirip tabel Excel, tapi punya 4 aturan ketat supaya komputer gampang mencari dan menghitung datanya:',
            table: {
              headers: ['Aturan Sederhana', 'Contoh Salah', 'Contoh Benar'],
              rows: [
                ['1 kotak = 1 isi saja', 'HP: "0812-111, 0856-222"', 'Pisahkan ke baris/tabel sendiri'],
                ['1 kolom = 1 jenis data', 'tgl_lahir: "kemarin"', 'tgl_lahir: 2005-05-17'],
                ['Tidak boleh ada baris kembar', 'Dua baris NIM 25523042 sama persis', 'Beri ID unik (Primary Key)'],
                ['Urutan baris bebas', 'Mengandalkan baris paling atas', 'Urutkan nanti saat query (ORDER BY)'],
              ],
            },
          },
          {
            tag: 'Jebakan Klasik',
            heading: 'NULL Itu BUKAN 0 dan BUKAN Teks Kosong ""',
            story:
              'Ini kesalahan paling sering di ujian! Bayangkan kolom "nilai ujian": kalau tertulis 0, artinya Anda sudah ikut ujian dan skornya nol. Kalau tertulis NULL, artinya Anda belum ikut ujian sehingga nilainya belum diketahui.',
            table: {
              headers: ['Nilai', 'Artinya di Dunia Nyata', 'Contoh'],
              rows: [
                ['0', 'Nilainya ada, yaitu angka nol', 'denda = 0 (tidak telat)'],
                ['""', 'Teks yang sengaja dikosongkan', 'catatan = ""'],
                ['NULL', 'Belum diisi / tidak diketahui', 'tanggal_lulus = NULL (belum lulus)'],
              ],
            },
            callout: {
              type: 'warning',
              title: 'Wajib Ingat untuk SQL Nanti',
              text: 'Karena "tidak tahu = tidak tahu" belum tentu sama, menulis `WHERE komisi = NULL` selalu menghasilkan 0 baris! Selalu pakai `IS NULL` atau `IS NOT NULL`.',
            },
          },
        ],
        checkpoint: {
          question:
            'Pada tabel `employees`, kolom `commission_pct` milik King berisi `NULL`. Apa maksudnya?',
          options: [
            'Komisi King adalah 0% (sudah ditetapkan nol)',
            'King tidak punya / belum diketahui nilai komisinya',
            'Terjadi error tipe data pada baris King',
            'Isi kolomnya berupa teks kosong ""',
          ],
          correctIndex: 1,
          explanation:
            'Tepat! NULL artinya tidak ada nilai / belum diketahui — berbeda dengan angka 0 maupun teks kosong "".',
        },
      },

      {
        id: 'p19-2',
        title: 'Kunci (PK & FK), Penjaga Data & Masalah Data Ganda',
        duration: '5 menit',
        oneLine: 'Primary Key = KTP setiap baris, Foreign Key = jembatan penunjuk ke tabel lain.',
        cp: 'Membedakan PK, Alternate Key, Superkey, FK; 3 aturan penjaga data; dan kenapa 1 tabel raksasa itu berbahaya.',
        recommendedLab: 'crowsfoot',
        references: [
          { label: 'W3Schools — PRIMARY KEY & FOREIGN KEY', url: 'https://www.w3schools.com/mysql/mysql_foreignkey.asp' },
          { label: 'GeeksforGeeks — Keys in Relational Model', url: 'https://www.geeksforgeeks.org/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Kenapa Nama Orang Tidak Boleh Jadi Pengenal Utama?',
            story:
              'Di kampus bisa ada 5 mahasiswa bernama "Budi Santoso". Kalau cuma mengandalkan nama, sistem nilai bakal bingung Budi yang mana. Karena itu kita butuh "nomor KTP" yang pasti unik dan tidak pernah kosong — itulah Primary Key (PK)!',
            table: {
              headers: ['Istilah Kunci', 'Bahasa Sehari-hari', 'Contoh di Tabel Pegawai'],
              rows: [
                ['Primary Key (PK)', 'KTP utama yang dipilih (unik, tak boleh NULL, stabil)', 'employee_id'],
                ['Alternate Key (UK)', 'Calon KTP lain yang juga unik tapi tidak dipilih jadi PK', 'email'],
                ['Superkey', 'Gabungan kolom yang unik tapi boleh "kelebihan" kolom', '{employee_id, last_name}'],
                ['Foreign Key (FK)', 'Nomor KTP milik tabel lain yang dititipkan buat penghubung', 'department_id di employees'],
              ],
            },
          },
          {
            tag: 'Aturan KISS',
            heading: '3 Satpam Otomatis di Dalam Database (Integritas)',
            story:
              'Validasi di form HTML bisa diakali lewat inspect element, tapi 3 aturan di DBMS ini tidak bisa ditembus aplikasi mana pun:',
            highlights: [
              '1. Integritas Entitas → PK tidak boleh kembar dan tidak boleh NULL.',
              '2. Integritas Referensial → FK tidak boleh menunjuk ID induk yang fiktif (misal isi `department_id = 999` padahal departemen 999 tidak ada → langsung DITOLAK!).',
              '3. Integritas Domain → Nilai harus masuk akal sesuai tipe/batas (gaji tidak boleh -500 atau ditulis "banyak").',
            ],
          },
          {
            tag: 'Kenapa Harus Dipecah?',
            heading: '3 Bencana Jika Semua Data Dipaksa ke Satu Tabel (Anomali)',
            story:
              'Bayangkan nota toko disimpan dalam 1 tabel besar: `(no_pesanan, nama_pembeli, produk, harga)`. Kalau 1 produk terjual 100 kali, namanya diulang 100 kali. Muncul 3 bencana:',
            table: {
              headers: ['Nama Bencana', 'Kejadian Nyata (Bahasa Simpel)'],
              rows: [
                ['Anomali Penyisipan', 'Mau tambah produk baru "Webcam", tidak bisa karena belum ada yang beli (`no_pesanan` kosong).'],
                ['Anomali Penghapusan', 'Pesanan P03 batal & dihapus → info produk "Flashdisk" yang cuma ada di P03 ikut lenyap!'],
                ['Anomali Pembaruan', 'Harga Mouse naik, tapi lupa ganti 1 baris → sekarang Mouse punya 2 harga berbeda!'],
              ],
            },
            takeaway: 'Obatnya sederhana: 1 tabel hanya mengurus 1 jenis benda saja!',
          },
        ],
        checkpoint: {
          question:
            'Saat pesanan P03 dihapus dari tabel gabungan, data pelanggan Ayu yang baru sekali memesan ikut hilang permanen. Ini disebut...',
          options: [
            'Anomali Penyisipan',
            'Anomali Pembaruan',
            'Anomali Penghapusan (Deletion Anomaly)',
            'Integritas Domain',
          ],
          correctIndex: 2,
          explanation:
            'Karena data pelanggan menempel di data transaksi, menghapus transaksi terakhir ikut menghapus data pelanggannya — itulah Anomali Penghapusan.',
        },
      },

      {
        id: 'p19-3',
        title: 'Menggambar Denah Data (ERD) & 3 Jenis Hubungan',
        duration: '5 menit',
        oneLine: 'ERD adalah denah rumah sebelum membangun tabel: ada 1:1, 1:N, dan M:N (wajib jembatan).',
        cp: 'Membedakan entitas vs contoh data, jenis atribut, serta pola hubungan 1:1, 1:N, M:N, dan rekursif.',
        recommendedLab: 'crowsfoot',
        references: [
          { label: 'Lucidchart — What is an Entity Relationship Diagram (ERD)?', url: 'https://www.lucidchart.com/pages/er-diagrams' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Sebelum Bangun Rumah, Gambar Denahnya Dulu',
            story:
              'Menghapus satu kotak di gambar itu gratis. Membongkar tabel database yang sudah berisi 10.000 data pelanggan itu mimpi buruk! Makanya kita gambar ERD dulu. Caranya simpel: cari kata benda utama (Entitas) dan sifatnya (Atribut).',
            highlights: [
              'Entitas = jenis bendanya (kata benda tunggal): `PELANGGAN`, `MOBIL`, `BUKU`.',
              'Instance = contoh isinya (1 baris data): "Budi", "Avanza", "SUV" → BUKAN entitas!',
              'Atribut Turunan (mis. `umur` dari `tgl_lahir`, `lama_sewa` dari 2 tanggal) → JANGAN disimpan, cukup dihitung nanti!',
              'Atribut Bernilai Banyak (mis. `telepon` ada 3 nomor) → wajib dipisah jadi tabel sendiri.',
            ],
          },
          {
            tag: 'Aturan KISS',
            heading: 'Cuma Ada 3 Pola Hubungan (Kardinalitas)',
            story:
              'Setiap garis antar dua tabel cukup dibaca dari DUA arah: "Satu A punya berapa B?" dan "Satu B punya berapa A?". Dari situ cuma muncul 3 pola:',
            table: {
              headers: ['Pola', 'Contoh Sehari-hari (Lucidchart & Slide)', 'Aturan Tabelnya'],
              rows: [
                ['1 : 1', '1 Pegawai punya 1 Kartu Parkir; 1 Mobil punya 1 STNK', 'Taruh FK di salah satu tabel + wajib `UNIQUE`'],
                ['1 : N', '1 Pelanggan punya banyak Pesanan; 1 Dept punya banyak Karyawan', 'FK SELALU ditaruh di sisi "Banyak"!'],
                ['M : N', '1 Mahasiswa ambil banyak MK; 1 MK diambil banyak Mahasiswa', 'Tidak bisa langsung! Wajib buat 1 Tabel Jembatan di tengah'],
              ],
            },
          },
          {
            tag: 'Kasus Spesial',
            heading: 'Relasi Rekursif: Tabel Menunjuk Dirinya Sendiri',
            story:
              'Bagaimana cara menyimpan siapa atasan siapa di kantor? Atasan itu kan juga karyawan! Jadi tabel `employees` cukup punya kolom `manager_id` (FK) yang menunjuk `employee_id` di tabel `employees` itu sendiri.',
            callout: {
              type: 'tip',
              title: 'Kenapa `manager_id` Harus Boleh NULL?',
              text: 'Karena bos paling puncak (Presiden / King) tidak punya atasan! Kalau `manager_id` dipaksa `NOT NULL`, King tidak bisa dimasukkan ke database.',
            },
          },
        ],
        checkpoint: {
          question:
            'Satu DOKTER bisa memeriksa banyak PASIEN, dan satu PASIEN bisa diperiksa banyak DOKTER (dengan catatan tanggal & diagnosis). Bentuk tabelnya yang benar adalah...',
          options: [
            'Simpan daftar ID pasien dipisah koma di tabel DOKTER',
            'Buat tabel jembatan `PEMERIKSAAN` berisi FK `dokter_id`, FK `pasien_id`, tanggal, dan diagnosis',
            'Gabung DOKTER dan PASIEN jadi 1 tabel',
            'Taruh `pasien_id` di DOKTER saja',
          ],
          correctIndex: 1,
          explanation:
            'Karena hubungannya M:N (banyak ke banyak), wajib dipecah lewat tabel jembatan dan atribut milik pasangan (`tanggal`, `diagnosis`) ikut ditaruh di jembatan tersebut.',
        },
      },

      {
        id: 'p19-4',
        title: 'Cara Membaca Crow’s Foot dalam 30 Detik (Inti Ujian!)',
        duration: '5 menit',
        oneLine: 'Kaki gagak = tempat FK. Ujung di seberangnya = penentu apakah FK boleh NULL atau wajib NOT NULL.',
        cp: 'Menerjemahkan 4 simbol Crow’s Foot (||, |o, |<, o<) langsung menjadi posisi FK, NOT NULL/NULL, dan UNIQUE.',
        recommendedLab: 'crowsfoot',
        references: [
          { label: 'Lucidchart — Crow’s Foot Notation Symbols Guide', url: 'https://www.lucidchart.com/pages/ER-diagram-symbols-and-meaning' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Kenali 2 Tanda Kecil di Ujung Garis',
            story:
              'Notasi Crow’s Foot (kaki gagak) dipakai di MySQL Workbench, draw.io, dan Lucidchart karena sangat mudah dibaca. Setiap ujung garis cuma gabungan DUA tanda mini: tanda dalam = minimalnya (`|` = wajib 1, `o` = boleh 0), tanda luar = maksimalnya (`|` = maks 1, `<` = banyak).',
            crowsFootLegend: true,
          },
          {
            tag: 'Aturan KISS',
            heading: 'Trik 2 Detik Mengubah Crow’s Foot ke Tabel Fisik',
            story:
              'Saat melihat gambar Crow’s Foot di lembar ujian, cukup pakai 2 pertanyaan super sederhana ini:',
            highlights: [
              'Tanya 1 — Di mana Foreign Key ditaruh? Lihat di mana "kaki gagaknya" (`<`). FK SELALU tinggal di tabel yang disentuh kaki gagak!',
              'Tanya 2 — Apakah FK itu NOT NULL atau boleh NULL? Jangan lihat kaki gagaknya — tengok ujung SEBERANGNYA (sisi satu)! Jika ujung seberang `||` (garis ganda) → `NOT NULL`. Jika ujung seberang `|o` (ada lingkaran) → BOLEH `NULL`!',
            ],
            crowsFootExample: {
              entityA: 'PELANGGAN',
              entityB: 'PESANAN',
              endA: 'one_only',
              endB: 'zero_or_many',
              verb: 'membuat',
            },
            takeaway:
              'Pada gambar di atas: kaki gagak ada di PESANAN → FK `pelanggan_id` ada di PESANAN. Ujung seberangnya (PELANGGAN) adalah `||` → `pelanggan_id NOT NULL`!',
          },
          {
            tag: 'Contoh Nyata HR',
            heading: 'Bandingkan dengan Kasus Grant & Treasury di HR',
            story:
              'Sekarang lihat diagram `DEPARTEMEN |o ──── o< KARYAWAN` di database HR. Ada lingkaran `o` di KEDUA sisi!',
            crowsFootExample: {
              entityA: 'DEPARTEMEN',
              entityB: 'KARYAWAN',
              endA: 'zero_or_one',
              endB: 'zero_or_many',
              verb: 'mempekerjakan',
            },
            highlights: [
              'Lingkaran di kanan (`o<`): Departemen Treasury boleh punya 0 karyawan.',
              'Lingkaran di kiri (`|o`): Karyawan Grant boleh belum punya departemen → kolom `employees.department_id` BOLEH NULL!',
            ],
          },
        ],
        checkpoint: {
          question:
            'Diketahui diagram `PELANGGAN ||──────o< PESANAN`. Manakah pernyataan yang BENAR tentang tabelnya?',
          options: [
            'FK `pesanan_id` ada di PELANGGAN dan boleh NULL',
            'FK `pelanggan_id` ada di PESANAN dengan `NOT NULL`; pelanggan baru tanpa pesanan tetap boleh tersimpan',
            'FK `pelanggan_id` ada di PESANAN dan boleh NULL',
            'Setiap pelanggan wajib punya minimal 1 pesanan',
          ],
          correctIndex: 1,
          explanation:
            'Kaki gagak di PESANAN → FK di PESANAN. Ujung PELANGGAN `||` → `NOT NULL`. Ujung PESANAN `o<` → pelanggan boleh punya 0 pesanan.',
        },
      },
    ],
  },

  // =========================================================================
  // MODUL 2 · P20 — DEPENDENSI, NORMALISASI & SQL DDL
  // =========================================================================
  {
    id: 'p20',
    code: 'Bagian 2 · P20',
    title: 'Dependensi, Normalisasi (1NF–3NF) & SQL DDL',
    subtitle: 'Cara berpikir logis memecah tabel berantakan sampai siap dibangun di MySQL',
    recommendedLab: 'normalization',
    lessons: [
      {
        id: 'p20-1',
        title: 'Cara Membaca Panah Dependensi (A → B) Tanpa Ribet',
        duration: '5 menit',
        oneLine: 'A → B cuma berarti: "Kalau saya tahu A, saya PASTI tahu B tanpa bisa menebak dua jawaban berbeda."',
        cp: 'Menguji A → B lewat counter-example dan membedakan dependensi penuh, sebagian (2NF), dan transitif (3NF).',
        recommendedLab: 'normalization',
        references: [
          { label: 'GeeksforGeeks — Functional Dependency in DBMS', url: 'https://www.geeksforgeeks.org/functional-dependency-and-attribute-closure/' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Apa Sih Arti Panah `A → B` Itu?',
            story:
              'Lupakan istilah matematika yang seram dulu! `nim → nama` artinya sangat sederhana: kalau saya sebutkan satu NIM (`10011100`), Anda cuma bisa menjawab SATU nama pasti (`Satria`). Sebaliknya, apakah `nama → nim` benar? BELUM TENTU! Kalau saya sebut "Budi", bisa ada 3 NIM berbeda.',
            callout: {
              type: 'tip',
              title: 'Cara Cepat Menguji `A → B` di Tabel Soal',
              text: 'Cari 2 baris yang nilai A-nya SAMA, tapi nilai B-nya BEDA. Begitu ketemu meski cuma 1 pasang, langsung vonis: `A → B` PALSU!',
            },
          },
          {
            tag: 'Aturan KISS',
            heading: '3 Jenis Dependensi yang Menentukan Normal Form',
            story:
              'Cukup kenali 3 jenis ini — karena masing-masing langsung menunjuk ke pelanggaran 2NF atau 3NF:',
            table: {
              headers: ['Jenis', 'Arti Bahasa Simpel', 'Contoh (PK = nim, kode_mk)'],
              rows: [
                ['Penuh (AMAN)', 'Butuh SEMUA bagian PK untuk tahu nilainya', '(nim, kode_mk) → nilai'],
                ['Sebagian (Salah 2NF!)', 'Cuma butuh SEBAGIAN PK gabungan saja', 'nim → nama; kode_mk → sks'],
                ['Transitif (Salah 3NF!)', 'Kolom biasa menentukan kolom biasa lain', 'nim → jurusan_id → nama_jurusan'],
              ],
            },
          },
          {
            tag: 'Contoh Cepat',
            heading: 'Jangan Terjebak Arah Panah!',
            story:
              'Lihat tabel kecil di bawah ini: baris 1 & 2 punya `nim = 10011100` yang sama. `nama`-nya sama-sama `Satria` (cocok!), tapi `nilai`-nya beda (`85` vs `78`). Artinya `nim → nilai` PALSU! Nilai baru bisa diketahui kalau `nim` DAN `kode_mk` digabung.',
            table: {
              headers: ['nim', 'nama', 'kode_mk', 'nilai'],
              rows: [
                ['10011100', 'Satria', 'A101', '85'],
                ['10011100', 'Satria', 'A102', '78'],
                ['10011101', 'Bayangan', 'A101', '90'],
              ],
            },
          },
        ],
        checkpoint: {
          question:
            'Pada tabel `mahasiswa(nim PK, nama, jurusan_id, nama_jurusan)`, PK-nya tunggal (`nim`). Kita tahu `nim → jurusan_id` dan `jurusan_id → nama_jurusan`. Ini pelanggaran apa?',
          options: [
            'Pelanggaran 1NF',
            'Pelanggaran 2NF (sebagian)',
            'Pelanggaran 3NF (dependensi transitif)',
            'Tidak ada pelanggaran',
          ],
          correctIndex: 2,
          explanation:
            'Karena PK tunggal, tidak mungkin melanggar 2NF. Yang terjadi adalah kolom non-kunci (`jurusan_id`) menentukan kolom non-kunci lain (`nama_jurusan`) → pelanggaran 3NF!',
        },
      },

      {
        id: 'p20-2',
        title: 'Normalisasi 1NF, 2NF, 3NF & BCNF — Pakai 1 Kalimat Saja!',
        duration: '6 menit',
        oneLine: '1NF = 1 sel 1 isi · 2NF = jangan numpang separuh PK · 3NF = kolom biasa jangan atur kolom biasa lain.',
        cp: 'Mendiagnosis dan memperbaiki tabel dari UNF sampai 3NF, mengenal BCNF, dan tahu kapan denormalisasi sah.',
        recommendedLab: 'normalization',
        references: [
          { label: 'GeeksforGeeks — Normal Forms in DBMS (1NF, 2NF, 3NF, BCNF)', url: 'https://www.geeksforgeeks.org/normal-forms-in-dbms/' },
        ],
        steps: [
          {
            tag: 'Aturan KISS',
            heading: 'Sumpah Suci Normalisasi (Dari Buku & Internet)',
            story:
              'Para ahli database di seluruh dunia meringkas 1NF–3NF dalam satu kalimat terkenal: "Setiap kolom biasa harus bergantung pada Kuncinya (1NF), SELURUH kuncinya (2NF), dan HANYA pada kuncinya saja (3NF)."',
            table: {
              headers: ['Tahap', 'Cek 1 Pertanyaan Ini', 'Kalau Gagal, Ngapain?'],
              rows: [
                ['1NF', 'Adakah 1 kotak isi banyak nilai ("PHP, MySQL") atau kolom kembar (`telp1, telp2`)?', 'Pecah jadi baris baru / tabel terpisah'],
                ['2NF', 'Apakah PK-nya gabungan (>1 kolom), dan ada kolom yang cuma butuh 1 kunci saja?', 'Pindahkan kolom itu ke tabel milik kuncinya'],
                ['3NF', 'Adakah kolom BUKAN kunci yang menentukan kolom BUKAN kunci lain (`B → C`)?', 'Pecah `B` & `C` ke tabel baru; sisakan `B` sebagai FK'],
              ],
            },
            callout: {
              type: 'tip',
              title: 'Jalan Pintas Ujian',
              text: 'Jika tabel sudah 1NF dan Primary Key-nya CUMA 1 KOLOM (tunggal), tabel itu OTOMATIS lolos 2NF! Langsung lompat periksa 3NF (cari dependensi transitif).',
            },
          },
          {
            tag: 'Bonus Penalaran (BCNF)',
            heading: 'Kapan Tabel 3NF Masih Kena BCNF?',
            story:
              'Contoh klasik dari GeeksforGeeks & Slide P20: tabel `(mahasiswa, mata_kuliah, dosen)` dengan aturan khusus "1 dosen cuma boleh mengajar 1 mata kuliah" (`dosen → mata_kuliah`). Di sini `dosen` menentukan `mata_kuliah`, padahal `dosen` bukan candidate key!',
            table: {
              headers: ['mahasiswa', 'dosen', 'mata_kuliah'],
              rows: [
                ['Satria', 'Dr. Hendrik', 'Basis Data'],
                ['Bayangan', 'Dr. Hendrik', 'Basis Data'],
                ['Satria', 'Dr. Feri', 'Algoritma'],
              ],
            },
            takeaway:
              'Solusi BCNF: pisahkan menjadi `dosen_mk(dosen PK, mata_kuliah)` dan `ambil(mahasiswa PK, dosen PK)` sehingga semua penentu (determinant) adalah kunci!',
          },
          {
            tag: 'Kenyataan Lapangan',
            heading: 'Kapan Boleh Sengaja Melanggar 3NF (Denormalisasi)?',
            story:
              'Di proyek nyata, 3NF bukan kitab kaku. Contoh di AutoRent: `total_biaya` tetap disimpan di `transaksi_sewa` padahal bisa dihitung dari `lama_sewa × tarif_harian`. Kenapa? Karena bulan depan tarif mobil bisa naik, tapi nota transaksi bulan lalu TIDAK BOLEH ikut berubah!',
            highlights: [
              'BOLEH denormalisasi: membekukan harga/total pada transaksi historis (sadar & dicatat alasannya).',
              'DILARANG: menyalin `nama_jurusan` ke `mahasiswa` cuma karena malas menulis `JOIN`!',
            ],
          },
        ],
        checkpoint: {
          question:
            'Sebuah tabel sudah 1NF dan Primary Key-nya hanya 1 kolom (`kunjungan_id`). Pernyataan mana yang PASTI benar?',
          options: [
            'Tabel otomatis sudah 3NF',
            'Tabel otomatis sudah 2NF, tetapi masih mungkin melanggar 3NF jika ada ketergantungan transitif',
            'Tabel masih bisa melanggar 2NF',
            'Tabel pasti sudah BCNF',
          ],
          correctIndex: 1,
          explanation:
            'PK tunggal tidak mungkin punya ketergantungan "sebagian" → otomatis 2NF! Tapi tetap harus dicek apakah ada kolom biasa yang menentukan kolom biasa lain (3NF).',
        },
      },

      {
        id: 'p20-3',
        title: '7 Aturan Mengubah ERD Menjadi Daftar Tabel',
        duration: '5 menit',
        oneLine: 'Kerjakan berurutan: buat tabel entitas dulu → baru pasang FK relasi → baru kasus khusus.',
        cp: 'Menerapkan 7 aturan pemetaan ERD ke skema relasional, termasuk jembatan murni vs entitas peristiwa.',
        recommendedLab: 'normalization',
        references: [
          { label: 'GeeksforGeeks — Mapping ER Model to Relational Model', url: 'https://www.geeksforgeeks.org/mapping-from-er-model-to-relational-model/' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Resep Masak 7 Langkah (Jangan Dibalik Urutannya)',
            story:
              'Mengubah gambar ERD jadi daftar tabel itu seperti resep masak: pastikan semua entitas sudah jadi tabel dan punya Primary Key dulu (Aturan 1 & 2), baru sambungkan relasinya (Aturan 3–5).',
            table: {
              headers: ['#', 'Kalau di ERD Ada...', 'Ubah Menjadi...'],
              rows: [
                ['1', 'Entitas Kuat (`MAHASISWA`)', '1 tabel biasa dengan PK sendiri'],
                ['2', 'Entitas Lemah (`ANGSURAN` milik `KREDIT`)', '1 tabel, PK gabungan = PK induk (FK) + nomor urut'],
                ['3', 'Relasi 1 : 1 (`DOSEN` — `AKUN_PORTAL`)', 'FK di sisi wajib + WAJIB `UNIQUE`!'],
                ['4', 'Relasi 1 : N (`JURUSAN` — `MAHASISWA`)', 'FK di sisi "banyak" menunjuk PK sisi "satu"'],
                ['5', 'Relasi M : N (`MAHASISWA` — `MK`)', 'Tabel jembatan baru berisi 2 FK'],
                ['6', 'Atribut Multinilai (`telepon` banyak)', 'Tabel terpisah berisi FK + nilai'],
                ['7', 'Supertype/Subtype (`PENGGUNA` → `MHS/DOSEN`)', '1 tabel (kolom khusus NULL) atau tabel terpisah (FK = PK)'],
              ],
            },
          },
          {
            tag: 'Jebakan Klasik 1:1',
            heading: 'Bahaya Lupa Menulis `UNIQUE` pada Relasi 1:1',
            story:
              'Misalkan 1 dosen hanya boleh punya 1 akun portal. Anda menaruh `dosen_id` sebagai FK di tabel `akun_portal`, tapi lupa menambahkan `UNIQUE(dosen_id)`. Apa jadinya?',
            callout: {
              type: 'warning',
              title: 'Diam-Diam Berubah Jadi 1:N!',
              text: 'Tanpa `UNIQUE`, database mengizinkan `dosen_id = 1` dimasukkan 5 kali di `akun_portal`. Jadi 1 dosen bisa punya 5 akun — aturan 1:1 pun jebol!',
            },
          },
          {
            tag: 'Jembatan vs Peristiwa',
            heading: 'Kapan Tabel M:N Pakai PK Gabungan vs ID Sendiri?',
            story:
              'Cukup tanya satu hal: "Apakah pasangan yang sama boleh kejadian lebih dari sekali?"',
            highlights: [
              'Tidak boleh ulang → pakai PK Gabungan 2 FK! Contoh: `mahasiswa_keahlian(nim, keahlian_id)` — Satria tidak mungkin punya keahlian PHP dua kali.',
              'Boleh berulang di tanggal berbeda → pakai ID sendiri (`transaksi_id AUTO_INCREMENT`)! Contoh: Budi bisa menyewa mobil Avanza minggu ini DAN bulan depan di AutoRent!',
            ],
          },
        ],
        checkpoint: {
          question:
            'Pada relasi 1:1 antara `dosen` dan `akun_portal`, jika FK `dosen_id` diletakkan di `akun_portal` TANPA batasan `UNIQUE`, akibatnya adalah...',
          options: [
            'MySQL menolak perintah CREATE TABLE',
            'Relasi 1:1 diam-diam berubah menjadi 1:N (satu dosen bisa punya banyak akun)',
            'Kolom `dosen_id` tidak bisa menyimpan data',
            'Melanggar 1NF',
          ],
          correctIndex: 1,
          explanation:
            'Constraint `UNIQUE` pada kolom FK adalah satu-satunya hal yang membatasi agar 1 induk hanya boleh dirujuk oleh maksimal 1 baris anak!',
        },
      },

      {
        id: 'p20-4',
        title: 'Membangun Tabel Sungguhan dengan SQL DDL',
        duration: '5 menit',
        oneLine: 'CREATE TABLE induk dulu baru anak; DROP TABLE anak dulu baru induk; hafalkan beda DELETE vs TRUNCATE vs DROP.',
        cp: 'Menulis CREATE TABLE dengan constraints lengkap, urutan induk-anak, index, view, dan membedakan DELETE/TRUNCATE/DROP.',
        recommendedLab: 'sqlsandbox',
        references: [
          { label: 'W3Schools — MySQL CREATE TABLE & Constraints', url: 'https://www.w3schools.com/mysql/mysql_constraints.asp' },
          { label: 'W3Schools — MySQL Views & Indexes', url: 'https://www.w3schools.com/mysql/mysql_view.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'Urutan Membuat & Menghapus Tabel (Jangan Sampai Error FK!)',
            story:
              'Seperti membangun rumah bertingkat: Anda harus membangun lantai 1 (`jurusan`) dulu sebelum menaruh lantai 2 (`mahasiswa`) di atasnya. Saat membongkar, kebalikannya — bongkar lantai 2 dulu baru lantai 1!',
            sql: `-- 1. Induk dulu
CREATE TABLE jurusan (
  jurusan_id INT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL
);

-- 2. Baru anak yang menunjuk induk
CREATE TABLE mahasiswa (
  nim VARCHAR(10) PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  ipk DECIMAL(3,2) CHECK (ipk BETWEEN 0.00 AND 4.00),
  jurusan_id INT NOT NULL,
  FOREIGN KEY (jurusan_id) REFERENCES jurusan(jurusan_id)
    ON DELETE RESTRICT
);`,
          },
          {
            tag: 'Aturan KISS',
            heading: '3 Perintah Hapus yang Mirip Tapi Efeknya Jauh Berbeda',
            story:
              'Soal favorit ujian! Bayangkan tabel itu seperti buku tulis berisi tulisan pensil:',
            table: {
              headers: ['Perintah', 'Analogi Buku Tulis', 'Bisa Undo (ROLLBACK)?'],
              rows: [
                ['DELETE FROM t WHERE ...', 'Menghapus baris tertentu pakai penghapus', 'Ya (di dalam transaksi)'],
                ['TRUNCATE TABLE t', 'Menyobek semua isi & reset nomor halaman ke 1, sampul tetap ada', 'Tidak'],
                ['DROP TABLE t', 'Membakar seluruh buku beserta sampulnya (tabel hilang total!)', 'Tidak'],
              ],
            },
          },
          {
            tag: 'Index & View',
            heading: 'Apa Gunanya Index & View? (Versi Simpel)',
            story:
              'Bayangkan buku tebal 1.000 halaman:',
            highlights: [
              'INDEX = daftar indeks di halaman belakang buku. Pencarian jadi super cepat (PK, UNIQUE, dan FK di InnoDB otomatis punya index!). Tapi kalau `LIKE "%budi%"` (diawali `%`), index tidak bisa dipakai.',
              'VIEW = jalan pintas (query JOIN yang disimpan dengan nama seolah tabel biasa). View tidak menyimpan salinan data.',
              'Character Set = selalu pakai `utf8mb4` agar emoji & aksara non-Latin tidak rusak jadi tanda tanya.',
            ],
          },
        ],
        checkpoint: {
          question:
            'Tabel `mahasiswa` punya FK ke `jurusan`, dan `jurusan` punya FK ke `fakultas`. Urutan `CREATE TABLE` yang bebas error di database kosong adalah...',
          options: [
            'mahasiswa → jurusan → fakultas',
            'fakultas → jurusan → mahasiswa',
            'jurusan → fakultas → mahasiswa',
            'Urutan bebas',
          ],
          correctIndex: 1,
          explanation:
            'Selalu buat tabel paling induk dulu (`fakultas`), lalu `jurusan`, terakhir `mahasiswa`!',
        },
      },
    ],
  },

  // =========================================================================
  // MODUL 3 · P21 — SQL QUERY DUA ARAH
  // =========================================================================
  {
    id: 'p21',
    code: 'Bagian 3 · P21',
    title: 'Menanyakan Data dengan SQL Query (Dua Arah)',
    subtitle: 'Dari SELECT pertama sampai JOIN & Subquery tanpa pusing',
    recommendedLab: 'pipeline',
    lessons: [
      {
        id: 'p21-1',
        title: 'SELECT Pertama Anda, Hitungan, IFNULL & ORDER BY',
        duration: '5 menit',
        oneLine: 'SELECT memilih kolom, DISTINCT membuang kembar, IFNULL menyelamatkan hitungan dari NULL, ORDER BY mengurutkan hasil.',
        cp: 'Menulis SELECT, DISTINCT, aritmetika dengan kurung, IFNULL, alias kolom, dan ORDER BY multi-kolom.',
        recommendedLab: 'sqlsandbox',
        references: [
          { label: 'SQLBolt — Lesson 1: SELECT Queries 101', url: 'https://sqlbolt.com/lesson/select_queries_introduction' },
          { label: 'W3Schools — MySQL SELECT & ORDER BY', url: 'https://www.w3schools.com/mysql/mysql_orderby.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'SQL Itu Seperti Memesan Makanan di Restoran',
            story:
              'Di SQL, Anda tidak perlu mengajar komputer "buka file ini, loop baris ke-1 sampai 100". Anda cukup bilang APA yang Anda mau: "Ambilkan kolom `last_name` dan `salary` dari tabel `employees`!"',
            sql: `SELECT last_name, salary
FROM employees
ORDER BY salary DESC;`,
            takeaway:
              'Tambahkan `DISTINCT` tepat setelah `SELECT` jika ingin menghapus baris hasil yang kembar. `ORDER BY` selalu ditaruh paling bawah (`ASC` kecil→besar adalah bawaan, `DESC` besar→kecil).',
          },
          {
            tag: 'Aturan KISS',
            heading: 'Hitung Langsung di SELECT — Hati-Hati Kurung & NULL!',
            story:
              'Di SQL, perkalian (`*`) selalu dikerjakan sebelum penjumlahan (`+`), sama seperti matematika SD. Dan ada 1 racun mematikan: angka apa pun dikali `NULL` hasilnya jadi `NULL`!',
            table: {
              headers: ['Ekspresi (salary = 24000, comm = NULL)', 'Hasil', 'Kenapa?'],
              rows: [
                ['12 * salary + 100', '288100', 'Kali dulu (288000), baru tambah 100'],
                ['12 * (salary + 100)', '289200', 'Kurung dulu (24100), baru kali 12'],
                ['12 * salary * commission_pct', 'NULL', 'Terkena racun NULL!'],
                ['12 * salary * IFNULL(commission_pct, 0)', '0', 'Aman! NULL diubah jadi 0 dulu'],
              ],
            },
          },
          {
            tag: 'Merapikan Hasil',
            heading: 'Alias Kolom & Mengurutkan Dua Kolom Sekaligus',
            story:
              'Beri nama cantik pada hasil hitungan memakai `AS nama_alias`. Dan kalau ada 2 pegawai bergaji sama (seri), tambahkan kolom kedua di `ORDER BY` untuk memecah seri!',
            sql: `SELECT last_name AS nama, department_id, salary
FROM employees
ORDER BY department_id DESC, salary DESC;`,
            callout: {
              type: 'info',
              title: 'Cara Bacanya',
              text: 'Kelompokkan urutan dari departemen terbesar (90 dulu baru 60), lalu DI DALAM departemen yang sama urutkan gajinya dari terbesar ke terkecil!',
            },
          },
        ],
        checkpoint: {
          question:
            'King punya `salary = 24000` dan `commission_pct = NULL`. Hasil dari `salary + (salary * commission_pct)` adalah...',
          options: ['24000', '0', 'NULL', 'Error'],
          correctIndex: 2,
          explanation:
            'Hitungan apa pun yang menyentuh NULL langsung menghasilkan NULL. Gunakan `IFNULL(commission_pct, 0)` untuk mengatasinya.',
        },
      },

      {
        id: 'p21-2',
        title: 'Menyaring Baris (WHERE, LIKE, BETWEEN & Jebakan AND/OR)',
        duration: '5 menit',
        oneLine: 'WHERE menyaring baris satu per satu; selalu beri tanda kurung jika mencampur AND dan OR!',
        cp: 'Menggunakan =, <>, BETWEEN, IN, LIKE (% dan _), IS NULL, format tanggal, dan presedensi AND/OR.',
        recommendedLab: 'pipeline',
        references: [
          { label: 'SQLBolt — Lesson 2 & 3: Queries with Constraints (WHERE)', url: 'https://sqlbolt.com/lesson/select_queries_with_constraints' },
          { label: 'W3Schools — MySQL LIKE & Wildcards', url: 'https://www.w3schools.com/mysql/mysql_like.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: '4 Alat Saring Favorit di Klausa WHERE',
            story:
              'Bayangkan Anda menyaring daftar kontak di HP. SQL punya 4 operator super praktis yang selalu keluar di ujian:',
            table: {
              headers: ['Operator', 'Contoh', 'Artinya (Bahasa Simpel)'],
              rows: [
                ['BETWEEN', 'salary BETWEEN 2500 AND 3500', 'Dari 2500 sampai 3500 (2500 & 3500 IKUT masuk!)'],
                ['IN (...)', 'manager_id IN (100, 101, 201)', 'Cocok dengan salah satu angka di daftar'],
                ['LIKE', "last_name LIKE '_o%'", '`_` = tepat 1 huruf apa saja; `%` = sisa huruf bebas → huruf ke-2 harus `o`!'],
                ['IS NULL', 'manager_id IS NULL', 'Cek sel kosong (JANGAN pakai `= NULL`!)'],
              ],
            },
            callout: {
              type: 'info',
              title: 'Ingat Petik Tunggal & Tanggal',
              text: "Teks dan tanggal WAJIB diapit petik tunggal `'...'`, dengan format tanggal `YYYY-MM-DD` (mis. `'1987-09-17'`). Angka tidak perlu petik.",
            },
          },
          {
            tag: 'Jebakan Terbesar!',
            heading: 'AND Selalu Menang Duluan Melawan OR!',
            story:
              'Sama seperti `×` menang melawan `+`, di SQL operator `AND` dieksekusi LEBIH DULU daripada `OR`. Lihat betapa fatalnya kalau lupa tanda kurung:',
            sql: `-- TANPA KURUNG (SALAH!): Semua SA_REP meski gaji kecil ikut lolos!
WHERE job_id = 'SA_REP' OR job_id = 'AD_PRES' AND salary > 15000;

-- DENGAN KURUNG (BENAR!): Hanya SA_REP/AD_PRES yang gajinya > 15000 (King saja)
WHERE (job_id = 'SA_REP' OR job_id = 'AD_PRES') AND salary > 15000;`,
          },
          {
            tag: 'Latihan Mata',
            heading: 'Tebak Cepat Wildcard LIKE',
            story:
              'Ingat: `%` boleh kosong (0 huruf) atau banyak huruf, sedangkan `_` WAJIB tepat 1 huruf:',
            highlights: [
              "`LIKE 'S%'` → dimulai huruf S: **Steven, Shelli, Sarath** lolos; Neena tidak.",
              "`LIKE '_o%'` → huruf KEDUA adalah o: **Kochhar, Lorentz, Popp** lolos; Hunold tidak (o huruf ke-4).",
              "`LIKE '%MAN%'` → mengandung kata MAN di mana saja: **SA_MAN, ST_MAN, MK_MAN** lolos.",
            ],
          },
        ],
        checkpoint: {
          question:
            "Pola `WHERE last_name LIKE '_o%'` meloloskan nama mana saja dari: King, Kochhar, Lorentz, Hunold, Popp?",
          options: [
            'Hanya Kochhar',
            'Kochhar, Lorentz, dan Popp',
            'Kochhar, Lorentz, Popp, dan Hunold',
            'Tidak ada',
          ],
          correctIndex: 1,
          explanation:
            '`_` = 1 huruf pertama bebas, lalu huruf ke-2 wajib `o`, lalu `%` bebas sisanya. K-o-chhar, L-o-rentz, dan P-o-pp cocok!',
        },
      },

      {
        id: 'p21-3',
        title: 'Merangkum Data (COUNT, AVG, GROUP BY & HAVING)',
        duration: '6 menit',
        oneLine: 'WHERE menyaring baris mentah SEBELUM dikelompokkan; HAVING menyaring kelompok SETELAH dihitung!',
        cp: 'Memahami 3 cara COUNT, efek NULL pada AVG, GROUP BY, HAVING, dan urutan eksekusi 6 tahap SQL.',
        recommendedLab: 'pipeline',
        references: [
          { label: 'SQLBolt — Lesson 10 & 11: Queries with Aggregates (GROUP BY / HAVING)', url: 'https://sqlbolt.com/lesson/select_queries_with_aggregates' },
          { label: 'W3Schools — MySQL HAVING Clause', url: 'https://www.w3schools.com/mysql/mysql_having.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: '5 Fungsi Perangkum + 1 Rahasia Tentang NULL',
            story:
              'Fungsi agregat (`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`) memeras banyak baris menjadi 1 angka ringkasan. Rahasia pentingnya: **semua fungsi agregat MENGABAIKAN NULL**, kecuali `COUNT(*)`!',
            table: {
              headers: ['Fungsi (contoh: 5 baris, 3 NULL, 2 isi: 0.4 & 0.3)', 'Hasil', 'Penjelasan Simpel'],
              rows: [
                ['COUNT(*)', '5', 'Hitung SEMUA baris, peduli amat isinya NULL'],
                ['COUNT(commission_pct)', '2', 'Hanya hitung yang ADA isinya (bukan NULL)'],
                ['AVG(commission_pct)', '0.35', '(0.4 + 0.3) dibagi 2 — baris NULL tidak ikut jadi pembagi!'],
                ['AVG(IFNULL(commission_pct, 0))', '0.14', '(0.4 + 0.3 + 0 + 0 + 0) dibagi 5!'],
              ],
            },
          },
          {
            tag: 'Aturan KISS',
            heading: 'Kenapa Tidak Boleh Menulis `WHERE MAX(salary) > 10000`?',
            story:
              'Karena cara kerja komputer membaca SQL itu BUKAN dari atas ke bawah! Lihat urutan kerja asli DBMS (6 tahap):',
            pipelinePreview: true,
            callout: {
              type: 'warning',
              title: 'Aha Moment Paling Penting di SQL!',
              text: 'Saat tahap #2 (`WHERE`) berjalan, tahap #3 (`GROUP BY`) BELUM dikerjakan — kelompoknya belum ada! Jadi syarat pada hasil `COUNT/SUM/AVG/MAX/MIN` WAJIB ditaruh di tahap #4 (`HAVING`)!',
            },
          },
          {
            tag: 'Aturan MySQL 8',
            heading: 'Setiap Kolom Biasa di SELECT Wajib Ada di GROUP BY',
            story:
              'Kalau Anda menulis `SELECT department_id, COUNT(*) FROM employees;` tanpa `GROUP BY`, MySQL 8 langsung marah: `COUNT(*)` hasilnya 1 angka (48), tapi ada 12 departemen berbeda — mana yang mau ditampilkan? Solusinya: tambahkan `GROUP BY department_id`!',
            sql: `SELECT department_id, COUNT(*) AS jml, MAX(salary) AS maks
FROM employees
WHERE salary > 3000        -- 1. Saring baris dulu
GROUP BY department_id     -- 2. Baru kelompokkan per dept
HAVING MAX(salary) > 10000 -- 3. Baru saring kelompoknya!
ORDER BY maks DESC;`,
          },
        ],
        checkpoint: {
          question:
            'Mengapa `SELECT department_id, MAX(salary) FROM employees WHERE MAX(salary) > 10000 GROUP BY department_id;` menghasilkan error?',
          options: [
            'MAX() tidak boleh dipakai bersama GROUP BY',
            'WHERE bekerja SEBELUM GROUP BY sehingga kelompok belum terbentuk; syarat agregat harus ditulis di HAVING',
            'GROUP BY harus ditulis sebelum WHERE',
            'Alias wajib dipakai pada MAX(salary)',
          ],
          correctIndex: 1,
          explanation:
            'Ingat 6 tahap eksekusi: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Syarat hasil agregat selalu masuk ke HAVING!',
        },
      },

      {
        id: 'p21-4',
        title: 'Menggabungkan Tabel (JOIN) & Query di Dalam Query (Subquery)',
        duration: '6 menit',
        oneLine: 'JOIN menjahit dua tabel lewat PK=FK; Subquery menjawab pertanyaan 2 langkah dalam 1 query.',
        cp: 'Membedakan INNER/LEFT/RIGHT/NATURAL JOIN, anti-join (IS NULL), single-row vs multi-row subquery, dan pasangan kolom.',
        recommendedLab: 'sqlsandbox',
        references: [
          { label: 'SQLBolt — Lesson 6 & 7: Multi-table Queries with JOINs', url: 'https://sqlbolt.com/lesson/select_queries_with_joins' },
          { label: 'W3Schools — MySQL Joins (INNER, LEFT, RIGHT)', url: 'https://www.w3schools.com/mysql/mysql_join.asp' },
        ],
        steps: [
          {
            tag: 'Mulai dari 0',
            heading: 'JOIN Itu Seperti Menjahit 2 Lembar Kertas Pakai Nomor yang Sama',
            story:
              'Di tabel `employees`, cuma ada angka `department_id = 60`, tidak ada tulisan `"IT"`. Nama `"IT"` ada di tabel `departments`. Maka `JOIN ... ON` memasangkan baris yang punya angka `department_id` sama!',
            table: {
              headers: ['Jenis JOIN', 'Bahasa Sehari-hari (ingat Grant & Treasury!)'],
              rows: [
                ['INNER JOIN (JOIN)', 'Hanya yang punya pasangan cocok. Grant (tanpa dept) & Treasury (tanpa pegawai) TIDAK muncul.'],
                ['LEFT JOIN', 'Semua tabel KIRI (`employees`) wajib tampil. Grant tetap muncul dengan `department_name = NULL`.'],
                ['RIGHT JOIN', 'Semua tabel KANAN (`departments`) wajib tampil. Treasury tetap muncul dengan `last_name = NULL`.'],
                ['NATURAL JOIN (Hati-hati!)', 'Otomatis menjahit SEMUA kolom bernama sama (`department_id` DAN `manager_id` di HR) → hasil sering salah!'],
              ],
            },
            callout: {
              type: 'tip',
              title: 'Jurus Wajib Ujian: Cari "Yang Belum Pernah..."',
              text: 'Mau cari pelanggan yang BELUM pernah menyewa, atau departemen yang KOSONG? Pakai `LEFT JOIN` lalu tambahkan `WHERE tabel_kanan.pk IS NULL`!',
            },
          },
          {
            tag: 'Subquery dari 0',
            heading: 'Subquery = Memecah 1 Pertanyaan Susah Jadi 2 Langkah Kecil',
            story:
              'Pertanyaan: "Siapa yang gajinya lebih besar dari Abel?" Jangan panik — pecah jadi 2 langkah! Langkah 1 (query dalam): cari dulu gaji Abel (`11000`). Langkah 2 (query luar): cari pegawai dengan `salary > 11000`. Tinggal masukkan Langkah 1 ke dalam kurung `(...)`!',
            sql: `SELECT last_name, salary
FROM employees
WHERE salary > (
  SELECT salary FROM employees WHERE last_name = 'Abel'
);`,
            highlights: [
              'Subquery hasil 1 angka → pakai `=`, `>`, `<`. (Kalau ternyata mengembalikan >1 baris dengan `=`, MySQL ERROR! Ganti `IN`).',
              'Subquery hasil banyak angka → pakai `IN` (sama dengan salah satu), `< ANY` (lebih kecil dari nilai MAX), atau `< ALL` (lebih kecil dari nilai MIN).',
            ],
          },
          {
            tag: 'Jebakan Pamungkas Ujian!',
            heading: 'Kasus Ernst: Jangan Bandingkan `salary` Saja!',
            story:
              'Soal klasik ujian P21: "Cari pegawai bergaji terendah di MASING-MASING departemen." Kalau Anda cuma menulis `WHERE salary IN (SELECT MIN(salary) ... GROUP BY department_id)`, maka Ernst (dept 60, gaji 6000) ikut lolos padahal terendah di dept 60 itu 4200 — cuma gara-gara 6000 kebetulan adalah gaji terendah di dept 20!',
            sql: `-- SOLUSI BENAR: Bandingkan PASANGAN (department_id, salary) sekaligus!
SELECT e.last_name, e.salary, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE (e.department_id, e.salary) IN (
  SELECT department_id, MIN(salary)
  FROM employees
  GROUP BY department_id
);`,
          },
        ],
        checkpoint: {
          question:
            'Query `SELECT e.last_name FROM employees e LEFT JOIN departments d ON e.department_id = d.department_id WHERE d.department_id IS NULL;` menampilkan...',
          options: [
            'Semua pegawai yang sudah punya departemen',
            'Departemen kosong seperti Treasury',
            'Pegawai yang belum memiliki departemen (seperti Grant)',
            'Error karena kolom ambigu',
          ],
          correctIndex: 2,
          explanation:
            'LEFT JOIN membawa semua baris `employees`, lalu `WHERE d.department_id IS NULL` menyaring tepat pegawai yang gagal menemukan pasangan di `departments` — yaitu Grant!',
        },
      },
    ],
  },
];

export const ALL_LESSONS = MODULES.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleCode: m.code, moduleTitle: m.title }))
);
