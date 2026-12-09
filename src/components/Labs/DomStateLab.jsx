import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const SAMPLE_PROJECTS = [
  { id: 1, judul: 'Halaman Profil P03', kategori: 'html' },
  { id: 2, judul: 'Katalog Token P04', kategori: 'css' },
  { id: 3, judul: 'Galeri Grid P05', kategori: 'css' },
  { id: 4, judul: 'Aplikasi API P10', kategori: 'js' },
];

export function DomStateLab({ onCompleteLab }) {
  const [kategoriAktif, setKategoriAktif] = useState('semua');
  const [kataKunci, setKataKunci] = useState('');
  const [rawStorage, setRawStorage] = useState('{"versi":2,"kategoriAktif":"semua"}');
  const [storageNote, setStorageNote] = useState('Data JSON valid (versi 2).');

  const filtered = SAMPLE_PROJECTS.filter((p) => {
    const matchCat = kategoriAktif === 'semua' || p.kategori === kategoriAktif;
    const matchKw = p.judul.toLowerCase().includes(kataKunci.trim().toLowerCase());
    return matchCat && matchKw;
  });

  const handleSelectCat = (cat) => {
    setKategoriAktif(cat);
    const nextJson = JSON.stringify({ versi: 2, kategoriAktif: cat });
    setRawStorage(nextJson);
    setStorageNote('Fungsi pengubah → state berubah → localStorage disimpan → render(state).');
    onCompleteLab?.('dom_state_lab');
  };

  const simulateCorrupt = () => {
    setRawStorage('{rusak_json_tidak_valid');
    try {
      JSON.parse('{rusak_json_tidak_valid');
    } catch {
      setKategoriAktif('semua');
      setStorageNote('Simpanan rusak tertangkap try/catch → otomatis kembali ke nilai bawaan "semua" tanpa crash!');
    }
    onCompleteLab?.('dom_state_lab');
  };

  const resetAll = () => {
    setKategoriAktif('semua');
    setKataKunci('');
    setRawStorage('(dihapus lewat removeItem)');
    setStorageNote('localStorage.removeItem("pabw-p11") dipanggil, state kembali ke awal.');
  };

  return (
    <div className="space-y-6">
      {/* Live Single Source of Truth Demo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Rendered UI */}
        <div className="lg:col-span-7 card-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold m-0">Tampilan Hasil render(state)</h3>
              <p className="text-xs text-[var(--text-muted)] m-0">
                1 pendengar klik di wadah tombol (Event Delegation) mengubah objek state tunggal.
              </p>
            </div>
            <button type="button" onClick={resetAll} className="btn-outline px-2.5 py-1 text-xs inline-flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Atur ulang
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['semua', 'html', 'css', 'js'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCat(cat)}
                className={`px-3 py-1 rounded text-xs font-mono border cursor-pointer ${
                  kategoriAktif === cat
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'btn-outline'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Saring judul proyek..."
            aria-label="Saring judul proyek"
            className="w-full px-3 py-1.5 rounded-md text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
          />

          <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-md">
            {filtered.length === 0 ? (
              <div className="p-4 text-xs text-[var(--text-muted)] text-center">
                Tidak ada proyek yang cocok (keadaan kosong selalu diberi pesan).
              </div>
            ) : (
              filtered.map((p) => (
                <div key={p.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium">{p.judul}</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{p.kategori}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Live State + localStorage Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card-surface p-4 space-y-2">
            <div className="text-xs font-mono text-[var(--text-muted)]">Objek state.js saat ini:</div>
            <pre className="m-0 p-3 rounded bg-[var(--bg-code)] text-slate-100 font-mono text-xs overflow-x-auto">
              {JSON.stringify(
                { kategoriAktif, kataKunci, jumlahTampil: filtered.length },
                null,
                2
              )}
            </pre>
          </div>

          <div className="card-surface p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--text-muted)]">localStorage[&quot;pabw-p11&quot;]:</span>
              <button
                type="button"
                onClick={simulateCorrupt}
                className="btn-outline px-2.5 py-1 text-[11px]"
              >
                Simulasikan JSON rusak
              </button>
            </div>
            <div className="p-2.5 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] font-mono text-xs break-all">
              {rawStorage}
            </div>
            <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">{storageNote}</p>
          </div>
        </div>
      </div>

      {/* Side-by-side Vanilla P11 vs Vue 3 P12 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-surface p-4 space-y-2">
          <div className="text-xs font-semibold">Versi Vanilla JS (P11 — render manual)</div>
          <pre className="m-0 p-3 rounded bg-[var(--bg-code)] text-slate-100 font-mono text-[11.5px] overflow-x-auto">{`export const state = { kategoriAktif: 'semua' };

export function pilihKategori(nilai) {
  state.kategoriAktif = nilai;
  render(state); // harus panggil manual!
}`}</pre>
        </div>
        <div className="card-surface p-4 space-y-2">
          <div className="text-xs font-semibold">Versi Vue 3 Composition API (P12 — reaktif)</div>
          <pre className="m-0 p-3 rounded bg-[var(--bg-code)] text-slate-100 font-mono text-[11.5px] overflow-x-auto">{`<script setup>
import { reactive } from 'vue'
const state = reactive({ kategoriAktif: 'semua' })
const pilihKategori = (n) => { state.kategoriAktif = n }
</script>
<template><p>{{ state.kategoriAktif }}</p></template>`}</pre>
        </div>
      </div>
    </div>
  );
}
