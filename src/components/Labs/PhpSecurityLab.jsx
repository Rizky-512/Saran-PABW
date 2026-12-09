import { useEffect, useState } from 'react';
import { Play, RefreshCw } from 'lucide-react';
import { runQuery } from '../../db/sqlEngine';
import { phpPasswordHash, phpPasswordVerify } from '../../engine/phpEvaluator';
import { DataTable } from '../Course/VisualBlocks';

const SQLI_PAYLOADS = [
  {
    id: 'normal',
    label: 'Input Normal: "Budi"',
    value: 'Budi',
    note: 'Pencarian normal: baik query rentan maupun PDO mengembalikan baris milik Budi saja.',
  },
  {
    id: 'or_all',
    label: "1. Bocorkan Semua Baris: ' OR 1=1 -- ",
    value: "' OR 1=1 -- ",
    note: 'Pada query gabungan string, klausa WHERE selalu bernilai TRUE sehingga seluruh isi tabel mahasiswa bocor.',
  },
  {
    id: 'union_users',
    label: "2. UNION Curi Tabel Lain: zzz' UNION SELECT ...",
    value: "zzz' UNION SELECT employee_id, first_name, last_name, email FROM employees -- ",
    note: 'Penyerang menyambung hasil query ke tabel lain (di sini `employees`) lewat UNION SELECT.',
  },
  {
    id: 'comment_bypass',
    label: "3. Potong Syarat dengan Komentar: King' -- ",
    value: "King' -- ",
    note: 'Tanda kutip menutup string lalu -- mengomentari sisa syarat SQL di belakangnya.',
  },
];

export function PhpSecurityLab({ onCompleteLab }) {
  const [subTab, setSubTab] = useState('sqli'); // 'sqli' | 'password' | 'csrf'

  // 1. SQLi Simulator (runs REAL sql.js queries!)
  const [payload, setPayload] = useState(SQLI_PAYLOADS[1].value);
  const [vulnSql, setVulnSql] = useState('');
  const [vulnRes, setVulnRes] = useState(null);
  const [safeRes, setSafeRes] = useState(null);

  // 2. Password hash simulator
  const [plainPw, setPlainPw] = useState('rahasia123');
  const [hashA, setHashA] = useState(() => phpPasswordHash('rahasia123'));
  const [hashB, setHashB] = useState(() => phpPasswordHash('rahasia123'));
  const [testPw, setTestPw] = useState('rahasia123');

  // 3. CSRF Simulator
  const [sessionCsrf, setSessionCsrf] = useState('9f3c7e21b84a0d55e1c2f908a6d4b317');
  const [submittedCsrf, setSubmittedCsrf] = useState('9f3c7e21b84a0d55e1c2f908a6d4b317');
  const [csrfVerdict, setCsrfVerdict] = useState(null);

  const runSqliDemo = async (inputVal = payload) => {
    // Vulnerable concatenated query on HR employees dataset (read-only sandbox)
    const rawSql = `SELECT employee_id, first_name, last_name, email FROM employees WHERE last_name = '${inputVal}'`;
    setVulnSql(rawSql);
    const vRes = await runQuery('hr', rawSql);
    setVulnRes(vRes);

    // Safe parameterized equivalent (escapes single quotes as literal data)
    const escapedLiteral = String(inputVal).replace(/'/g, "''");
    const safeEquivalent = `SELECT employee_id, first_name, last_name, email FROM employees WHERE last_name = '${escapedLiteral}'`;
    const sRes = await runQuery('hr', safeEquivalent);
    setSafeRes(sRes);

    onCompleteLab?.('php_security');
  };

  useEffect(() => {
    if (subTab === 'sqli') {
      runSqliDemo(payload);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subTab]);

  const regenerateHashes = () => {
    setHashA(phpPasswordHash(plainPw));
    setHashB(phpPasswordHash(plainPw));
    onCompleteLab?.('php_security');
  };

  const verifyCsrf = (incomingToken, sourceLabel) => {
    setSubmittedCsrf(incomingToken);
    const ok = incomingToken === sessionCsrf && sessionCsrf.length > 0;
    setCsrfVerdict({
      ok,
      sourceLabel,
      status: ok ? '200 OK — Aksi diproses' : '403 Forbidden — Ditolak oleh hash_equals()',
      detail: ok
        ? 'Token form cocok dengan $_SESSION["csrf"], sehingga server yakin request berasal dari halaman resmi.'
        : 'Browser korban memang mengirim cookie PHPSESSID, tetapi situs penyerang tidak tahu token acak di $_SESSION["csrf"]. Server langsung menolak dengan 403.',
    });
    onCompleteLab?.('php_security');
  };

  const regenerateCsrf = () => {
    const hex = '0123456789abcdef';
    let out = '';
    for (let i = 0; i < 32; i += 1) out += hex[Math.floor(Math.random() * 16)];
    setSessionCsrf(out);
    setSubmittedCsrf(out);
    setCsrfVerdict(null);
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        {[
          { id: 'sqli', label: '1. SQL Injection vs PDO Prepared Statement' },
          { id: 'password', label: '2. password_hash() & Salt Acak' },
          { id: 'csrf', label: '3. Simulasi Serangan & Token CSRF' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition ${
              subTab === t.id
                ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                : 'btn-outline'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ================= 1. SQL INJECTION VS PDO ================= */}
      {subTab === 'sqli' && (
        <div className="space-y-4">
          <div className="card-surface p-4 space-y-3">
            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              Pilih payload serangan atau ketik sendiri (dijalankan langsung pada engine SQLite lokal):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SQLI_PAYLOADS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPayload(p.value);
                    runSqliDemo(p.value);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                    payload === p.value
                      ? 'bg-[var(--uii-gold-soft)] border-[var(--uii-gold)] text-[var(--uii-gold-text)] font-semibold'
                      : 'btn-outline'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={payload}
                onChange={(e) => setPayload(e.target.value)}
                aria-label="Payload input pencarian"
                className="flex-1 px-3 py-2 rounded-md font-mono text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={() => runSqliDemo(payload)}
                className="btn-primary px-4 py-2 text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> Bandingkan Hasil
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {/* Vulnerable */}
            <div className="card-surface p-4 space-y-3 border-t-2 border-t-rose-500">
              <div>
                <div className="text-xs font-semibold text-[var(--danger-text)]">
                  RENTAN: Gabung String Langsung ($pdo-&gt;query)
                </div>
                <pre className="mt-1.5 p-2.5 rounded bg-[var(--bg-code)] text-rose-200 font-mono text-[11px] overflow-x-auto m-0">
                  {vulnSql}
                </pre>
              </div>
              {vulnRes &&
                (vulnRes.ok ? (
                  <DataTable
                    caption={`Hasil Query Rentan (${vulnRes.rowCount} baris bocor)`}
                    headers={vulnRes.columns}
                    rows={vulnRes.rows.slice(0, 6)}
                  />
                ) : (
                  <div className="p-2.5 rounded bg-[var(--danger-bg)] text-xs font-mono text-[var(--danger-text)]">
                    SQL Error bocor ke pengguna: {vulnRes.error}
                  </div>
                ))}
            </div>

            {/* Safe PDO */}
            <div className="card-surface p-4 space-y-3 border-t-2 border-t-emerald-600">
              <div>
                <div className="text-xs font-semibold text-[var(--success-text)]">
                  AMAN: PDO Prepared Statement (Placeholder ?)
                </div>
                <pre className="mt-1.5 p-2.5 rounded bg-[var(--bg-code)] text-emerald-200 font-mono text-[11px] overflow-x-auto m-0">{`$st = $pdo->prepare(
  "SELECT employee_id, first_name, last_name, email
   FROM employees WHERE last_name = ?"
);
$st->execute([${JSON.stringify(payload)}]);`}</pre>
              </div>
              {safeRes && safeRes.ok && (
                <DataTable
                  caption={`Hasil PDO Prepared Statement (${safeRes.rowCount} baris)`}
                  headers={safeRes.columns}
                  rows={safeRes.rows.slice(0, 6)}
                />
              )}
              <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
                Database mencari pegawai yang nama belakangnya benar-benar teks literal{' '}
                <code className="font-mono">{payload}</code>. Sintaks SQL di dalam input tidak pernah dijalankan.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2. PASSWORD HASHING ================= */}
      {subTab === 'password' && (
        <div className="card-surface p-5 space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-semibold m-0">
              Membuktikan Salt Acak pada password_hash() vs password_verify()
            </h3>
            <p className="text-xs text-[var(--text-secondary)] m-0">
              Satu password yang sama bila di-hash dua kali menghasilkan string bcrypt ($2y$10$...) yang berbeda. Itulah sebabnya kita tidak bisa membandingkan hash pakai <code>===</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <label className="space-y-1 flex-1 min-w-[200px]">
              <span className="block text-xs font-medium text-[var(--text-secondary)]">
                Password saat registrasi:
              </span>
              <input
                type="text"
                value={plainPw}
                onChange={(e) => setPlainPw(e.target.value)}
                className="w-full px-3 py-2 rounded-md font-mono text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
              />
            </label>
            <button
              type="button"
              onClick={regenerateHashes}
              className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Buat 2 Hash Baru
            </button>
          </div>

          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] break-all">
              <div className="text-[var(--text-muted)] mb-1">Hash #1 (60 karakter — simpan di VARCHAR(255)):</div>
              <div>{hashA}</div>
            </div>
            <div className="p-3 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] break-all">
              <div className="text-[var(--text-muted)] mb-1">Hash #2 (dari password yang SAMA persis):</div>
              <div>{hashB}</div>
            </div>
            <div className="text-[var(--text-secondary)] font-sans">
              Apakah <code>$hash1 === $hash2</code>?{' '}
              <strong className="font-mono text-[var(--danger-text)]">false</strong> (salt 22 karakter setelah <code>$2y$10$</code> selalu berbeda).
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
            <label className="block space-y-1 max-w-md">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Coba masukkan password saat login untuk menguji password_verify($input, $hash1):
              </span>
              <input
                type="text"
                value={testPw}
                onChange={(e) => setTestPw(e.target.value)}
                className="w-full px-3 py-2 rounded-md font-mono text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
              />
            </label>
            <div
              className={`p-3 rounded-md border text-xs ${
                phpPasswordVerify(testPw, hashA)
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
              }`}
            >
              <code>password_verify({JSON.stringify(testPw)}, $hash1)</code> →{' '}
              <strong>{phpPasswordVerify(testPw, hashA) ? 'true (Cocok)' : 'false (Salah)'}</strong>
            </div>
          </div>
        </div>
      )}

      {/* ================= 3. CSRF SYNCHRONIZER TOKEN ================= */}
      {subTab === 'csrf' && (
        <div className="card-surface p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-base font-semibold m-0">
                Simulasi Pertahanan CSRF (Synchronizer Token Pattern)
              </h3>
              <p className="text-xs text-[var(--text-secondary)] m-0">
                Saat korban sudah login, browser selalu melampirkan cookie <code>PHPSESSID</code>. Coba bandingkan POST dari form resmi vs POST diam-diam dari situs penyerang.
              </p>
            </div>
            <button
              type="button"
              onClick={regenerateCsrf}
              className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Acak Token Sesi
            </button>
          </div>

          <div className="p-3 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs font-mono">
            <span className="text-[var(--text-muted)]">$_SESSION["csrf"] di server: </span>
            <strong>{sessionCsrf}</strong>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-md border border-[var(--border-subtle)] space-y-2.5">
              <div className="text-xs font-semibold">Skenario A: Form Resmi Aplikasi Anda</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1 font-mono">
                <div>Cookie: PHPSESSID=usr_42</div>
                <div>POST csrf: {sessionCsrf.slice(0, 16)}...</div>
              </div>
              <button
                type="button"
                onClick={() => verifyCsrf(sessionCsrf, 'Form Resmi')}
                className="btn-primary px-3.5 py-2 text-xs"
              >
                Kirim POST Resmi
              </button>
            </div>

            <div className="p-4 rounded-md border border-[var(--border-subtle)] space-y-2.5">
              <div className="text-xs font-semibold">Skenario B: Form Tersembunyi dari Situs Penyerang</div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1 font-mono">
                <div>Cookie: PHPSESSID=usr_42 (terkirim otomatis!)</div>
                <div>POST csrf: (kosong / tebakan palsu)</div>
              </div>
              <button
                type="button"
                onClick={() => verifyCsrf('tebakan_penyerang_0000', 'Situs Penyerang')}
                className="btn-outline px-3.5 py-2 text-xs"
              >
                Simulasikan Serangan CSRF
              </button>
            </div>
          </div>

          {csrfVerdict && (
            <div
              className={`p-3.5 rounded-md border text-xs space-y-1 ${
                csrfVerdict.ok
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
              }`}
            >
              <div className="font-semibold">
                [{csrfVerdict.sourceLabel}] {csrfVerdict.status}
              </div>
              <div className="text-[var(--text-primary)] leading-relaxed">
                {csrfVerdict.detail} (Token diterima: <code>{submittedCsrf}</code>)
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
