import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { runPhpCode } from '../../engine/phpEvaluator';

const PRESETS = [
  {
    id: 'xss_demo',
    label: '$_GET & Anti-XSS',
    method: 'GET',
    queryKey: 'nama',
    queryVal: '<b>Budi</b><script>alert(1)</script>',
    code: `<?php
// Coba hapus htmlspecialchars() untuk lihat beda View Source-nya!
$nama = $_GET["nama"] ?? "Tamu";
$aman = htmlspecialchars($nama, ENT_QUOTES);
echo "<p>Halo, $aman!</p>";`,
  },
  {
    id: 'strict_match',
    label: 'PHP 8: strict_types & match',
    method: 'GET',
    queryKey: 'status',
    queryVal: 'proses',
    code: `<?php
declare(strict_types=1);

$status = $_GET["status"] ?? "menunggu";
$label = match ($status) {
  "diterima" => "Disetujui",
  "menunggu", "proses" => "Sedang diproses",
  default => "Status tidak dikenal",
};

echo "Status: $label";`,
  },
  {
    id: 'quotes_eq',
    label: 'Kutip & == vs ===',
    method: 'GET',
    queryKey: 'angka',
    queryVal: '5',
    code: `<?php
$x = $_GET["angka"] ?? "5";
echo 'Kutip tunggal: $x' . "\\n";
echo "Kutip ganda: $x\\n";
echo "Loose (== 5): ";
var_dump($x == 5);
echo "Strict (=== 5): ";
var_dump($x === 5);`,
  },
  {
    id: 'form_validate',
    label: 'POST & filter_var()',
    method: 'POST',
    queryKey: 'email',
    queryVal: 'ayu@uii.ac.id',
    code: `<?php
$email = trim($_POST["email"] ?? "");
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  echo "Silakan kirim lewat metode POST.";
} elseif (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
  echo "Email tidak valid: " . htmlspecialchars($email, ENT_QUOTES);
} else {
  echo "Email valid dan diterima: " . htmlspecialchars($email, ENT_QUOTES);
}`,
  },
];

export function PhpRunnerLab({ onCompleteLab }) {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [method, setMethod] = useState(PRESETS[0].method);
  const [paramKey, setParamKey] = useState(PRESETS[0].queryKey);
  const [paramVal, setParamVal] = useState(PRESETS[0].queryVal);
  const [code, setCode] = useState(PRESETS[0].code);
  const [result, setResult] = useState(() =>
    runPhpCode(PRESETS[0].code, {
      _SERVER: { REQUEST_METHOD: PRESETS[0].method },
      _GET: { [PRESETS[0].queryKey]: PRESETS[0].queryVal },
    })
  );

  const runCurrent = (nextCode = code, nextMethod = method, nextKey = paramKey, nextVal = paramVal) => {
    const env = {
      _SERVER: {
        REQUEST_METHOD: nextMethod,
        QUERY_STRING: nextMethod === 'GET' && nextKey ? `${nextKey}=${nextVal}` : '',
      },
      _GET: nextMethod === 'GET' && nextKey ? { [nextKey]: nextVal } : {},
      _POST: nextMethod === 'POST' && nextKey ? { [nextKey]: nextVal } : {},
    };
    const res = runPhpCode(nextCode, env);
    setResult(res);
    if (res.ok) onCompleteLab?.('php_runner');
  };

  const loadPreset = (p) => {
    setPresetId(p.id);
    setMethod(p.method);
    setParamKey(p.queryKey);
    setParamVal(p.queryVal);
    setCode(p.code);
    runCurrent(p.code, p.method, p.queryKey, p.queryVal);
  };

  const hasRawScript = result?.ok && /<\s*script/i.test(result.output);
  const simulatedUrl =
    method === 'GET' && paramKey
      ? `http://localhost/latihan.php?${paramKey}=${encodeURIComponent(paramVal)}`
      : `http://localhost/latihan.php  [POST body: ${paramKey}=${paramVal}]`;

  return (
    <div className="space-y-6">
      {/* Preset bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadPreset(p)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer transition ${
                presetId === p.id
                  ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                  : 'btn-outline'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[var(--text-muted)]">
          Berjalan lokal di browser (tanpa XAMPP)
        </span>
      </div>

      {/* Simulated Browser Request Bar */}
      <div className="card-surface p-4 space-y-3">
        <div className="text-xs font-semibold text-[var(--text-secondary)]">
          1. Request dari Browser ke Server
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            aria-label="Metode HTTP"
            className="md:col-span-2 px-3 py-2 text-xs font-mono font-semibold bg-[var(--bg-surface-alt)] border border-[var(--border-strong)] rounded-md text-[var(--text-primary)]"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
          <input
            type="text"
            value={paramKey}
            onChange={(e) => setParamKey(e.target.value)}
            placeholder="Nama kunci (mis. nama)"
            aria-label="Kunci parameter"
            className="md:col-span-3 px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-md text-[var(--text-primary)]"
          />
          <input
            type="text"
            value={paramVal}
            onChange={(e) => setParamVal(e.target.value)}
            placeholder="Nilai input pengguna..."
            aria-label="Nilai parameter"
            className="md:col-span-7 px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-md text-[var(--text-primary)]"
          />
        </div>
        <div className="px-3 py-1.5 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)] overflow-x-auto">
          {simulatedUrl}
        </div>
      </div>

      {/* Split: Server PHP Code vs Browser Response */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span className="font-semibold">2. Kode PHP di Server (latihan.php)</span>
            <button
              type="button"
              onClick={() => {
                const p = PRESETS.find((x) => x.id === presetId) || PRESETS[0];
                loadPreset(p);
              }}
              className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-transparent border-0 cursor-pointer text-xs"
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
                runCurrent();
              }
            }}
            rows={11}
            spellCheck={false}
            aria-label="Editor kode PHP"
            className="w-full p-3.5 rounded-md font-mono text-xs sm:text-[13px] bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)] resize-y leading-relaxed"
          />
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => runCurrent()}
              className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" /> Jalankan di Server Simulasi
            </button>
            <span className="text-[11px] text-[var(--text-muted)]">Shortcut: Ctrl + Enter</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            3. Response yang Diterima Browser (View Page Source)
          </div>

          {result && !result.ok ? (
            <div className="p-3.5 rounded-md bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs font-mono text-[var(--danger-text)] whitespace-pre-wrap">
              {result.error}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="card-surface p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-1.5">
                  <span className="font-mono">HTTP {result?.meta?.statusCode || 200}</span>
                  <span>Kode &lt;?php ... ?&gt; tidak ikut terkirim</span>
                </div>
                <pre className="m-0 font-mono text-xs text-[var(--text-primary)] whitespace-pre-wrap break-words min-h-[92px]">
                  {result?.output || '(tidak ada output)'}
                </pre>
              </div>

              {hasRawScript ? (
                <div className="p-3 rounded-md bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)] leading-relaxed">
                  <strong>Peringatan XSS:</strong> Output mentah mengandung tag <code>&lt;script&gt;</code> tanpa escape. Di browser asli, kode JavaScript tersebut langsung tereksekusi. Bungkus input dengan <code>htmlspecialchars($x, ENT_QUOTES)</code>.
                </div>
              ) : (
                <div className="p-3 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                  Perhatikan: saat <code>htmlspecialchars()</code> dipakai, karakter <code>&lt;</code> berubah menjadi <code>&amp;lt;</code> di View Source sehingga browser menampilkannya sebagai teks biasa, bukan tag HTML aktif.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
