import { useState } from 'react';

const STATUS_CODES = [
  { code: 200, group: '2xx Sukses', name: 'OK', desc: 'Permintaan berhasil dan isi halaman/JSON dikirim.' },
  { code: 201, group: '2xx Sukses', name: 'Created', desc: 'Data baru berhasil dibuat (biasanya balasan POST).' },
  { code: 301, group: '3xx Redirect', name: 'Moved Permanently', desc: 'URL pindah permanen (cek header Location; bukan error!).' },
  { code: 304, group: '3xx Redirect', name: 'Not Modified', desc: 'Konten tidak berubah — browser memakai salinan cache lokal.' },
  { code: 400, group: '4xx Error Klien', name: 'Bad Request', desc: 'Format permintaan/parameter dari klien salah.' },
  { code: 401, group: '4xx Error Klien', name: 'Unauthorized', desc: 'Belum login / belum menyertakan kredensial sah.' },
  { code: 403, group: '4xx Error Klien', name: 'Forbidden', desc: 'Sudah dikenali, tetapi dilarang mengakses (mis. .env atau CSRF gagal).' },
  { code: 404, group: '4xx Error Klien', name: 'Not Found', desc: 'Alamat/berkas tidak ditemukan di server.' },
  { code: 500, group: '5xx Error Server', name: 'Internal Server Error', desc: 'Terjadi kegagalan tak terduga di kode/konfigurasi server.' },
];

export function HtmlCssSandboxLab({ onCompleteLab }) {
  const [tab, setTab] = useState('box'); // 'box' | 'url' | 'sandbox'

  // Box model state
  const [boxSizing, setBoxSizing] = useState('border-box');
  const [widthPx, setWidthPx] = useState(240);
  const [paddingPx, setPaddingPx] = useState(20);
  const [borderPx, setBorderPx] = useState(4);

  // URL anatomy state
  const [rawUrl, setRawUrl] = useState('https://uii.ac.id:443/prodi/informatika?q=pabw#jadwal');

  // Mini HTML/CSS editor
  const [htmlCode, setHtmlCode] = useState(
    `<article class="kartu">\n  <h2>Catatan PABW</h2>\n  <p>Teks ini memakai satuan <code>rem</code> dan panjang baris nyaman.</p>\n  <details>\n    <summary>Buka detail native tanpa JS</summary>\n    <p>Elemen &lt;details&gt; sudah didukung semua browser modern.</p>\n  </details>\n</article>`
  );
  const [cssCode, setCssCode] = useState(
    `*, *::before, *::after { box-sizing: border-box; }\n.kartu { max-width: 50ch; padding: 1rem; border: 1px solid #cbd5e1; border-radius: 6px; font-family: system-ui, sans-serif; }\nh2 { margin-top: 0; font-size: 1.25rem; }`
  );

  const renderedTotalWidth =
    boxSizing === 'border-box' ? widthPx : widthPx + paddingPx * 2 + borderPx * 2;

  let parsedUrl = null;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    parsedUrl = null;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 pb-3 border-b border-[var(--border-subtle)]">
        {[
          { id: 'box', label: '1. Box Model (border-box vs content-box)' },
          { id: 'url', label: '2. Anatomi URL & Status Code HTTP' },
          { id: 'sandbox', label: '3. Editor Live HTML5 + CSS' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              onCompleteLab?.('html_css_sandbox');
            }}
            className={`px-3 py-1.5 text-xs rounded-md border cursor-pointer ${
              tab === t.id ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]' : 'btn-outline'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. Box Model Comparator */}
      {tab === 'box' && (
        <div className="card-surface p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="text-base font-semibold m-0">Mengapa border-box Menyelamatkan Layout Anda</h3>
              <p className="text-xs text-[var(--text-muted)] m-0">
                Ubah padding dan border di bawah, lalu bandingkan lebar total kotak sebenarnya.
              </p>
            </div>
            <div className="flex gap-1.5 font-mono text-xs">
              {['border-box', 'content-box'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setBoxSizing(m);
                    onCompleteLab?.('html_css_sandbox');
                  }}
                  className={`px-3 py-1.5 rounded border cursor-pointer ${
                    boxSizing === m ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]' : 'btn-outline'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1">
              <span>width: <strong className="font-mono">{widthPx}px</strong></span>
              <input type="range" min={160} max={320} value={widthPx} onChange={(e) => setWidthPx(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <span>padding: <strong className="font-mono">{paddingPx}px</strong></span>
              <input type="range" min={0} max={40} value={paddingPx} onChange={(e) => setPaddingPx(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <span>border: <strong className="font-mono">{borderPx}px</strong></span>
              <input type="range" min={1} max={12} value={borderPx} onChange={(e) => setBorderPx(Number(e.target.value))} className="w-full" />
            </label>
          </div>

          <div className="p-5 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex flex-col items-start gap-3 overflow-x-auto">
            <div
              style={{
                boxSizing,
                width: `${widthPx}px`,
                padding: `${paddingPx}px`,
                border: `${borderPx}px solid var(--uii-navy)`,
              }}
              className="bg-[var(--bg-surface)] text-xs font-mono"
            >
              <div className="bg-[var(--info-bg)] p-2 text-center">
                content ({boxSizing === 'border-box' ? Math.max(0, widthPx - paddingPx * 2 - borderPx * 2) : widthPx}px)
              </div>
            </div>
            <div className="text-xs">
              Lebar yang diminta di CSS: <strong className="font-mono">{widthPx}px</strong> · Lebar aktual di layar:{' '}
              <strong className={`font-mono ${renderedTotalWidth > widthPx ? 'text-rose-600' : 'text-emerald-600'}`}>
                {renderedTotalWidth}px
              </strong>
              {renderedTotalWidth > widthPx && ' (melebar karena content-box menambah padding + border di luar width!)'}
            </div>
          </div>
        </div>
      )}

      {/* 2. URL & Status Code Decoder */}
      {tab === 'url' && (
        <div className="space-y-5">
          <div className="card-surface p-5 space-y-4">
            <div className="text-xs font-semibold">Bedah 6 Bagian URL Secara Langsung:</div>
            <input
              type="text"
              value={rawUrl}
              onChange={(e) => setRawUrl(e.target.value)}
              aria-label="URL untuk dibedah"
              className="w-full px-3 py-2 rounded-md font-mono text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
            />
            {parsedUrl ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {[
                  ['Skema / Protokol', parsedUrl.protocol],
                  ['Host / Domain', parsedUrl.hostname],
                  ['Port', parsedUrl.port || (parsedUrl.protocol === 'https:' ? '(default 443)' : '(default 80)')],
                  ['Path', parsedUrl.pathname],
                  ['Query String (dikirim ke server)', parsedUrl.search || '(kosong)'],
                  ['Fragment (TIDAK dikirim ke server)', parsedUrl.hash || '(kosong)'],
                ].map(([k, v]) => (
                  <div key={k} className="p-2.5 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                    <div className="text-[11px] text-[var(--text-muted)]">{k}</div>
                    <div className="font-mono font-semibold mt-0.5 break-all">{v}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-[var(--danger-text)]">
                URL belum lengkap — pastikan diawali skema seperti <code>https://</code>.
              </div>
            )}
          </div>

          <div className="card-surface divide-y divide-[var(--border-subtle)]">
            {STATUS_CODES.map((s) => (
              <div key={s.code} className="px-4 py-2.5 text-xs grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 items-baseline">
                <span className="sm:col-span-2 font-mono font-semibold text-[var(--uii-navy-bright)]">
                  {s.code} {s.name}
                </span>
                <span className="sm:col-span-3 font-mono text-[11px] text-[var(--text-muted)]">{s.group}</span>
                <span className="sm:col-span-7 text-[var(--text-secondary)]">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Live HTML + CSS Sandbox */}
      {tab === 'sandbox' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="space-y-1">
              <div className="text-xs font-mono text-[var(--text-muted)]">HTML</div>
              <textarea
                value={htmlCode}
                onChange={(e) => setHtmlCode(e.target.value)}
                rows={7}
                spellCheck={false}
                className="w-full p-3 rounded-md font-mono text-xs bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)]"
              />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-mono text-[var(--text-muted)]">CSS</div>
              <textarea
                value={cssCode}
                onChange={(e) => setCssCode(e.target.value)}
                rows={5}
                spellCheck={false}
                className="w-full p-3 rounded-md font-mono text-xs bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)]"
              />
            </div>
          </div>
          <div className="lg:col-span-5 space-y-1">
            <div className="text-xs font-mono text-[var(--text-muted)]">Hasil Render Langsung</div>
            <iframe
              title="HTML CSS Live Preview"
              sandbox=""
              srcDoc={`<!doctype html><html><head><style>body{margin:16px;}${cssCode}</style></head><body>${htmlCode}</body></html>`}
              className="w-full h-[300px] rounded-md border border-[var(--border-subtle)] bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
