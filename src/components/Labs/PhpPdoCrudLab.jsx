import { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Edit3,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SqlCodeBlock } from '../Course/VisualBlocks';

const INITIAL_ROWS = [
  {
    id: 1,
    nama: 'Budi Santoso',
    nim: '25523042',
    email: 'budi@uii.ac.id',
    reg_date: '2026-04-01 08:15:00',
  },
  {
    id: 2,
    nama: 'Ayu Lestari',
    nim: '25523078',
    email: 'ayu@uii.ac.id',
    reg_date: '2026-04-01 08:16:12',
  },
];

function validateMhs(nama, nim, email) {
  const errors = {};
  if (!nama.trim()) errors.nama = 'Nama wajib diisi';
  if (!/^\d{8}$/.test(nim.trim())) errors.nim = 'NIM harus 8 digit angka';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Format email tidak valid';
  return errors;
}

export function PhpPdoCrudLab({ onCompleteLab }) {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [nextId, setNextId] = useState(3);
  const [csrfValidToggle, setCsrfValidToggle] = useState(true);

  // Add / Edit mode
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ nama: 'Sari Dewi', nim: '25523099', email: 'sari@uii.ac.id' });
  const [errors, setErrors] = useState({});

  // Live trace panel (HTTP + PDO SQL + bound params)
  const [trace, setTrace] = useState({
    method: 'GET',
    url: 'http://localhost/p25/index.php',
    status: 200,
    banner: null,
    fnName: 'mhs_semua($pdo)',
    sql: 'SELECT id, nama, nim, email FROM mahasiswa ORDER BY id',
    params: null,
    note: 'Halaman index.php memanggil mhs_semua($pdo)->fetchAll() lalu mencetak tiap baris dengan e() (htmlspecialchars).',
  });

  const handleStartEdit = (row) => {
    setEditingId(row.id);
    setForm({ nama: row.nama, nim: row.nim, email: row.email });
    setErrors({});
    setTrace({
      method: 'GET',
      url: `http://localhost/p25/edit.php?id=${row.id}`,
      status: 200,
      banner: null,
      fnName: `mhs_cari($pdo, ${row.id})`,
      sql: 'SELECT id, nama, nim, email FROM mahasiswa WHERE id = :id',
      params: { ':id': row.id },
      note: 'Langkah 1–3 UPDATE (Ambil–Isi): mhs_cari() mengambil 1 baris lalu mengisi form beserta <input type="hidden" name="id">.',
    });
    onCompleteLab?.('pdo_crud');
  };

  const handleTest404 = () => {
    setEditingId(null);
    setTrace({
      method: 'GET',
      url: 'http://localhost/p25/edit.php?id=999',
      status: 404,
      banner: { type: 'error', text: '404 Not Found — Data tidak ditemukan.' },
      fnName: 'mhs_cari($pdo, 999)',
      sql: 'SELECT id, nama, nim, email FROM mahasiswa WHERE id = :id',
      params: { ':id': 999 },
      note: 'fetch() mengembalikan false → diubah menjadi null lewat `?: null` → edit.php merespons http_response_code(404) + exit("Data tidak ditemukan.").',
    });
    onCompleteLab?.('pdo_crud');
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!csrfValidToggle) {
      setTrace({
        method: 'POST',
        url: editingId ? 'http://localhost/p25/edit.php' : 'http://localhost/p25/tambah.php',
        status: 403,
        banner: { type: 'error', text: '403 Forbidden — Token CSRF tidak valid.' },
        fnName: 'csrf_valid($_POST["csrf"] ?? null)',
        sql: '-- Query TIDAK dieksekusi karena ditolak guard CSRF sebelum masuk repo --',
        params: null,
        note: 'Validasi token CSRF selalu dijalankan pertama kali di blok POST sebelum menyentuh database.',
      });
      onCompleteLab?.('pdo_crud');
      return;
    }

    const cleaned = {
      nama: form.nama.trim(),
      nim: form.nim.trim(),
      email: form.email.trim(),
    };
    const errs = validateMhs(cleaned.nama, cleaned.nim, cleaned.email);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setTrace({
        method: 'POST',
        url: editingId ? 'http://localhost/p25/edit.php' : 'http://localhost/p25/tambah.php',
        status: 422,
        banner: { type: 'error', text: 'Validasi menolak isian yang salah (query tidak dijalankan).' },
        fnName: 'validasi_mhs($nama, $nim, $email)',
        sql: '-- Validasi bisnis gagal; prepared statement bukan pengganti validasi input --',
        params: cleaned,
        note: 'Perbaiki pesan galat merah di form, lalu klik Simpan lagi.',
      });
      return;
    }

    if (editingId !== null) {
      setRows((prev) => prev.map((r) => (r.id === editingId ? { ...r, ...cleaned } : r)));
      const targetId = editingId;
      setEditingId(null);
      setForm({ nama: '', nim: '', email: '' });
      setTrace({
        method: 'POST → 302 Redirect → GET',
        url: 'http://localhost/p25/index.php?status=diubah',
        status: 200,
        banner: { type: 'success', text: 'Data berhasil diubah! (?status=diubah)' },
        fnName: `mhs_ubah($pdo, ${targetId}, ...)`,
        sql: 'UPDATE mahasiswa SET nama = :nama, nim = :nim, email = :email WHERE id = :id',
        params: {
          ':nama': cleaned.nama,
          ':nim': cleaned.nim,
          ':email': cleaned.email,
          ':id': targetId,
        },
        note: 'Hanya baris id=' + targetId + ' yang berubah karena ada WHERE id = :id. Setelah UPDATE, redirect PRG + exit;.',
      });
    } else {
      const assignedId = nextId;
      const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
      setRows((prev) => [...prev, { id: assignedId, ...cleaned, reg_date: nowStr }]);
      setNextId((n) => n + 1);
      setForm({ nama: '', nim: '', email: '' });
      setTrace({
        method: 'POST → 302 Redirect → GET',
        url: 'http://localhost/p25/index.php?status=tersimpan',
        status: 200,
        banner: {
          type: 'success',
          text: `Data berhasil disimpan! lastInsertId() = ${assignedId} (?status=tersimpan)`,
        },
        fnName: 'mhs_tambah($pdo, ...)',
        sql: 'INSERT INTO mahasiswa (nama, nim, email) VALUES (:nama, :nim, :email)',
        params: { ':nama': cleaned.nama, ':nim': cleaned.nim, ':email': cleaned.email },
        note: 'Pola PRG: setelah INSERT, header("Location: index.php?status=tersimpan"); exit; mencegah pengiriman ganda saat refresh (F5).',
      });
    }
    onCompleteLab?.('pdo_crud');
  };

  const handleDelete = (row, viaMethod) => {
    if (viaMethod === 'GET' || !csrfValidToggle) {
      setTrace({
        method: viaMethod,
        url:
          viaMethod === 'GET'
            ? `http://localhost/p25/hapus.php?id=${row.id}`
            : 'http://localhost/p25/hapus.php',
        status: 403,
        banner: {
          type: 'error',
          text:
            viaMethod === 'GET'
              ? `403 Forbidden — Membuka hapus.php?id=${row.id} lewat link (GET) DITOLAK!`
              : '403 Forbidden — Permintaan tidak valid (Token CSRF salah).',
        },
        fnName: 'Guard hapus.php (REQUEST_METHOD !== "POST" || !csrf_valid)',
        sql: '-- DELETE dibatalkan! Aksi pengubah data hanya boleh lewat POST bertoken CSRF --',
        params: null,
        note: 'Tautan GET mudah dipicu halaman lain (CSRF) atau ter-bookmark. Hapus wajib memakai <form method="post"> + input hidden id & token CSRF.',
      });
      onCompleteLab?.('pdo_crud');
      return;
    }

    const existed = rows.some((r) => r.id === row.id);
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    if (editingId === row.id) setEditingId(null);

    setTrace({
      method: 'POST → 302 Redirect → GET',
      url: `http://localhost/p25/index.php?status=${existed ? 'dihapus' : 'tidak-ditemukan'}`,
      status: 200,
      banner: {
        type: 'success',
        text: `Data berhasil dihapus! rowCount() = ${existed ? 1 : 0} (?status=${existed ? 'dihapus' : 'tidak-ditemukan'})`,
      },
      fnName: `mhs_hapus($pdo, ${row.id})`,
      sql: 'DELETE FROM mahasiswa WHERE id = :id',
      params: { ':id': row.id },
      note: 'Tiga aturan DELETE terpenuhi: POST + token CSRF lolos, WHERE id = :id membatasi 1 baris, dan rowCount() melaporkan jumlah baris terhapus.',
    });
    onCompleteLab?.('pdo_crud');
  };

  const handleReset = () => {
    setRows(INITIAL_ROWS);
    setNextId(3);
    setEditingId(null);
    setForm({ nama: 'Sari Dewi', nim: '25523099', email: 'sari@uii.ac.id' });
    setErrors({});
    setCsrfValidToggle(true);
    setTrace({
      method: 'GET',
      url: 'http://localhost/p25/index.php',
      status: 200,
      banner: null,
      fnName: 'mhs_semua($pdo)',
      sql: 'SELECT id, nama, nim, email FROM mahasiswa ORDER BY id',
      params: null,
      note: 'Tabel mahasiswa di-reset kembali ke 2 baris awal dari setup.sql.',
    });
  };

  const phpPreviewCode = `// ${trace.fnName}
$st = $pdo->prepare("${trace.sql}");${
    trace.params
      ? `\n$st->execute(${JSON.stringify(trace.params, null, 2)
          .replace(/\{/g, '[')
          .replace(/\}/g, ']')
          .replace(/": /g, '" => ')});`
      : ''
  }`;

  return (
    <div className="space-y-5">
      {/* Top control strip */}
      <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5">
            <Database className="w-4 h-4 text-[#059669]" />
            Simulasi `kampus.mahasiswa` (P25)
          </span>
          <span className="text-[var(--text-muted)]">·</span>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={csrfValidToggle}
              onChange={(e) => setCsrfValidToggle(e.target.checked)}
              className="accent-emerald-600"
            />
            <span className={csrfValidToggle ? 'text-emerald-700 font-medium' : 'text-rose-600 font-semibold'}>
              {csrfValidToggle ? 'Token CSRF Valid' : 'Simulasi Token CSRF Salah (403)'}
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTest404}
            className="btn-outline px-2.5 py-1.5 text-xs"
          >
            Uji edit.php?id=999 (404)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Reset setup.sql
          </button>
        </div>
      </div>

      {/* Main 2-column CRUD + Live PDO Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive Browser Simulation (Form + Table) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Mock Browser Address Bar + PRG Banner */}
          <div className="card-surface overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--bg-surface-alt)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs font-mono">
              <div className="truncate text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)] mr-1.5">
                  [{trace.method}]
                </span>
                {trace.url}
              </div>
              <span
                className={`px-2 py-0.5 rounded font-semibold shrink-0 ${
                  trace.status === 200
                    ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                    : 'bg-[var(--danger-bg)] text-[var(--danger-text)]'
                }`}
              >
                HTTP {trace.status}
              </span>
            </div>

            <div className="p-4 space-y-4">
              {trace.banner && (
                <div
                  className={`p-3 rounded-lg border text-xs font-medium flex items-center gap-2 animate-pop-in ${
                    trace.banner.type === 'success'
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                      : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                  }`}
                >
                  {trace.banner.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                  )}
                  <span>{trace.banner.text}</span>
                </div>
              )}

              {/* Form Tambah / Edit */}
              <form
                onSubmit={handleSubmitForm}
                className="p-3.5 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {editingId !== null
                      ? `Form edit.php (Mengubah id=${editingId} · input hidden)`
                      : 'Form tambah.php (Tambah Mahasiswa Baru)'}
                  </div>
                  {editingId !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setForm({ nama: '', nim: '', email: '' });
                        setErrors({});
                      }}
                      className="text-xs text-[var(--text-muted)] hover:underline cursor-pointer bg-transparent border-0"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Nama (NOT NULL)</label>
                    <input
                      type="text"
                      value={form.nama}
                      onChange={(e) => setForm((f) => ({ ...f, nama: e.target.value }))}
                      placeholder="Sari Dewi"
                      className="w-full px-2.5 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    />
                    {errors.nama && <div className="text-[11px] text-rose-600 mt-0.5">{errors.nama}</div>}
                  </div>
                  <div>
                    <label className="block font-medium mb-1">NIM (8 digit)</label>
                    <input
                      type="text"
                      value={form.nim}
                      onChange={(e) => setForm((f) => ({ ...f, nim: e.target.value }))}
                      placeholder="25523099"
                      className="w-full px-2.5 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono"
                    />
                    {errors.nim && <div className="text-[11px] text-rose-600 mt-0.5">{errors.nim}</div>}
                  </div>
                  <div>
                    <label className="block font-medium mb-1">E-mail</label>
                    <input
                      type="text"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="sari@uii.ac.id"
                      className="w-full px-2.5 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    />
                    {errors.email && <div className="text-[11px] text-rose-600 mt-0.5">{errors.email}</div>}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    hidden: csrf={csrfValidToggle ? 'valid_tok' : 'INVALID'}
                    {editingId !== null ? ` · id=${editingId}` : ''}
                  </span>
                  <button
                    type="submit"
                    className="btn-primary px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
                  >
                    {editingId !== null ? (
                      <>
                        <Edit3 className="w-3.5 h-3.5" /> Simpan Perubahan (UPDATE)
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Simpan Mahasiswa (INSERT)
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Table index.php */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  Daftar Mahasiswa (`index.php` — {rows.length} baris, dicetak lewat `e()`)
                </div>
                <div className="table-wrapper overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[var(--bg-surface-alt)] border-b border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-muted)]">
                        <th className="py-2 px-3">ID</th>
                        <th className="py-2 px-3">Nama</th>
                        <th className="py-2 px-3">NIM</th>
                        <th className="py-2 px-3">E-mail</th>
                        <th className="py-2 px-3 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {rows.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-5 px-3 text-center text-[var(--text-muted)]">
                            Tabel kosong — tambahkan data lewat form di atas atau klik Reset.
                          </td>
                        </tr>
                      ) : (
                        rows.map((r) => (
                          <tr key={r.id} className="hover:bg-[var(--bg-surface-alt)]/60">
                            <td className="py-2 px-3 font-mono font-semibold">{r.id}</td>
                            <td className="py-2 px-3 font-medium">{r.nama}</td>
                            <td className="py-2 px-3 font-mono">{r.nim}</td>
                            <td className="py-2 px-3 text-[var(--text-secondary)]">{r.email}</td>
                            <td className="py-2 px-3 text-right whitespace-nowrap space-x-1.5">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(r)}
                                className="btn-outline px-2 py-1 text-[11px] inline-flex items-center gap-1"
                              >
                                <Edit3 className="w-3 h-3" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(r, 'GET')}
                                title="Simulasi celah GET delete (seharusnya ditolak 403)"
                                className="px-2 py-1 rounded-md border border-amber-400/70 bg-amber-50/70 text-amber-800 text-[11px] cursor-pointer hover:brightness-95"
                              >
                                Uji GET
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(r, 'POST')}
                                className="px-2 py-1 rounded-md border border-rose-300 bg-rose-50 text-rose-700 text-[11px] cursor-pointer hover:brightness-95 inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3 h-3" /> Hapus (POST)
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live PDO & Layered Architecture Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card-surface p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
              <ShieldCheck className="w-4 h-4 text-[#059669]" />
              Jejak Eksekusi `mahasiswa_repo.php` (PDO)
            </div>
            <SqlCodeBlock title="Prepared Statement yang Dijalankan" code={phpPreviewCode} />
            <div className="p-3 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Apa yang terjadi di balik layar:</strong>{' '}
              {trace.note}
            </div>
          </div>

          <div className="card-surface p-4 space-y-2 text-xs">
            <div className="font-bold text-[var(--text-primary)]">Peta Pemisahan Lapisan (`p25/`)</div>
            <div className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)] bg-[var(--bg-surface-alt)] p-3 rounded-lg border border-[var(--border-subtle)]">
              <div>.env + config.php + db.php &rarr; Koneksi ($pdo)</div>
              <div>mahasiswa_repo.php &rarr; 5 Fungsi SQL saja</div>
              <div>helpers.php + csrf.php + form.php &rarr; e(), validasi, token</div>
              <div>index / tambah / edit / hapus.php &rarr; Halaman &amp; PRG</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
