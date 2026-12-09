import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { runJsSandbox } from '../../engine/frontendEvaluator';

const JS_PRESETS = [
  {
    id: 'array_methods',
    label: 'P8: map, filter, find & sort aman',
    scenario: 'ok200',
    code: `const proyek = [
  { id: 1, judul: "Halaman Profil", selesai: true },
  { id: 2, judul: "Katalog Produk", selesai: false },
  { id: 3, judul: "Dasbor Analitik", selesai: true },
];

const selesai = proyek.filter((p) => p.selesai);
const judul = selesai.map((p) => p.judul);
const cari = proyek.find((p) => p.id === 2);
const urut = [...proyek].sort((a, b) => a.judul.localeCompare(b.judul));

console.log("Selesai:", judul.join(", "));
console.log("Cari id=2:", cari?.judul ?? "Tidak ada");
console.log("Asli tetap:", proyek[0].judul, "| Urut A-Z:", urut[0].judul);`,
  },
  {
    id: 'fetch_status',
    label: 'P10: fetch() & jebakan 404',
    scenario: 'err404',
    code: `// Ganti skenario jaringan di atas (200 OK / 404 / Offline / Bukan JSON)!
async function ambilBerita() {
  const respons = await fetch("https://api.contoh.test/berita");
  console.log("respons.status =", respons.status, "| respons.ok =", respons.ok);

  if (!respons.ok) {
    throw new Error("Server membalas status " + respons.status);
  }
  return await respons.json();
}

try {
  const data = await ambilBerita();
  console.log("Berhasil memuat:", data);
} catch (galat) {
  console.error("Tertangkap catch ->", galat.message);
}`,
  },
  {
    id: 'json_parse',
    label: 'P10: JSON.parse aman + try/catch',
    scenario: 'ok200',
    code: `const valid = '{"nama":"Perpus UII","tahun":2026}';
const rusak = "{'nama':'Kutip tunggal ditolak'}";

for (const teks of [valid, rusak]) {
  try {
    const obj = JSON.parse(teks);
    console.log("Sukses parse:", obj.nama, obj.tahun);
  } catch (e) {
    console.error("JSON tidak valid:", e.message);
  }
}`,
  },
];

const FETCH_SCENARIOS = {
  ok200: { label: '200 OK (JSON Valid)', status: 200, ok: true, body: [{ id: 1, judul: 'Rilis PABW' }] },
  err404: { label: '404 Not Found', status: 404, ok: false, body: { error: 'Halaman tidak ditemukan' } },
  offline: { label: 'Jaringan Putus (Offline)', networkError: true },
  badJson: { label: '200 OK tapi Isi HTML (Bukan JSON)', status: 200, ok: true, body: '<html>Ups!</html>' },
};

export function JsConsoleLab({ onCompleteLab }) {
  const [presetId, setPresetId] = useState(JS_PRESETS[1].id);
  const [scenarioKey, setScenarioKey] = useState(JS_PRESETS[1].scenario);
  const [code, setCode] = useState(JS_PRESETS[1].code);
  const [res, setRes] = useState(null);

  const handleRun = async (src = code, scen = scenarioKey) => {
    const out = await runJsSandbox(src, { fetchScenario: FETCH_SCENARIOS[scen] });
    setRes(out);
    if (out.ok) onCompleteLab?.('js_console_lab');
  };

  const loadPreset = (p) => {
    setPresetId(p.id);
    setScenarioKey(p.scenario);
    setCode(p.code);
    handleRun(p.code, p.scenario);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap gap-1.5">
          {JS_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadPreset(p)}
              className={`px-3 py-1.5 text-xs rounded-md border cursor-pointer ${
                presetId === p.id ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]' : 'btn-outline'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs">
          <span className="text-[var(--text-muted)]">Simulasi fetch():</span>
          <select
            value={scenarioKey}
            onChange={(e) => {
              setScenarioKey(e.target.value);
              handleRun(code, e.target.value);
            }}
            className="px-2.5 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-xs"
          >
            {Object.entries(FETCH_SCENARIOS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Editor JavaScript (Ctrl + Enter untuk jalankan)</span>
            <button
              type="button"
              onClick={() => {
                const p = JS_PRESETS.find((x) => x.id === presetId) || JS_PRESETS[0];
                loadPreset(p);
              }}
              className="inline-flex items-center gap-1 bg-transparent border-0 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer text-xs"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleRun();
              }
            }}
            rows={13}
            spellCheck={false}
            aria-label="Editor JavaScript Playground"
            className="w-full p-3.5 rounded-md font-mono text-xs sm:text-[13px] bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)] resize-y leading-relaxed"
          />
          <button
            type="button"
            onClick={() => handleRun()}
            className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" /> Jalankan di Console
          </button>
        </div>

        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            Output Console Simulasi
          </div>
          <div className="card-surface p-4 min-h-[240px] space-y-2">
            {!res ? (
              <div className="text-xs text-[var(--text-muted)]">
                Klik &ldquo;Jalankan di Console&rdquo; atau pilih preset di atas untuk melihat hasil eksekusi.
              </div>
            ) : (
              <>
                {res.logs.map((line, i) => (
                  <div
                    key={i}
                    className={`font-mono text-xs whitespace-pre-wrap break-words py-1 border-b border-[var(--border-subtle)] last:border-b-0 ${
                      line.startsWith('ERROR:') ? 'text-[var(--danger-text)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {line}
                  </div>
                ))}
                {!res.ok && (
                  <div className="p-2.5 rounded bg-[var(--danger-bg)] border border-[var(--danger-border)] font-mono text-xs text-[var(--danger-text)]">
                    {res.error}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
