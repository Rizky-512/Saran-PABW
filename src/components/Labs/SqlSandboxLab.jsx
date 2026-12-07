import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Database,
  Eye,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { DATASETS } from '../../db/datasets';
import { compareResults, runQuery } from '../../db/sqlEngine';
import { PREDICT_CHALLENGES, WRITE_CHALLENGES } from '../../data/sqlChallenges';
import { DataTable, SqlCodeBlock } from '../Course/VisualBlocks';

const PLAYGROUND_PRESETS = {
  hr: [
    {
      label: 'Gaji terendah tiap dept (Solusi P21)',
      sql: `SELECT e.last_name, e.salary, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE (e.department_id, e.salary) IN (
  SELECT department_id, MIN(salary)
  FROM employees
  GROUP BY department_id
)
ORDER BY e.salary DESC;`,
    },
    {
      label: 'Bandingkan NATURAL JOIN vs JOIN ON',
      sql: `-- Coba ganti NATURAL JOIN dengan JOIN ... ON e.department_id = d.department_id!
SELECT e.last_name, d.department_name
FROM employees e
NATURAL JOIN departments d;`,
    },
    {
      label: 'Pegawai tanpa departemen (Grant)',
      sql: `SELECT e.last_name, d.department_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.department_id
WHERE d.department_id IS NULL;`,
    },
    {
      label: 'Subquery < ANY vs < ALL (IT_PROG)',
      sql: `SELECT last_name, job_id, salary
FROM employees
WHERE salary < ALL (SELECT salary FROM employees WHERE job_id = 'IT_PROG')
  AND job_id <> 'IT_PROG'
ORDER BY salary DESC;`,
    },
  ],
  autorent: [
    {
      label: 'Mobil & jenisnya + jumlah disewa',
      sql: `SELECT m.nomor_polisi, m.merek, m.model, j.nama_jenis, COUNT(t.transaksi_id) AS kali_disewa
FROM mobil m
JOIN jenis_mobil j ON m.jenis_id = j.jenis_id
LEFT JOIN transaksi_sewa t ON m.mobil_id = t.mobil_id
GROUP BY m.mobil_id
ORDER BY kali_disewa DESC;`,
    },
    {
      label: 'Transaksi masih berjalan (tanggal_selesai NULL)',
      sql: `SELECT t.transaksi_id, p.nama_lengkap, m.model, t.tanggal_mulai, t.tanggal_selesai
FROM transaksi_sewa t
JOIN pelanggan p ON t.pelanggan_id = p.pelanggan_id
JOIN mobil m ON t.mobil_id = m.mobil_id
WHERE t.tanggal_selesai IS NULL;`,
    },
  ],
  akademik: [
    {
      label: 'Transkrip mahasiswa + jurusan + fakultas',
      sql: `SELECT m.nim, m.nama, j.nama AS jurusan, mk.nama_mk, p.nilai
FROM pengambilan p
JOIN mahasiswa m ON p.nim = m.nim
JOIN jurusan j ON m.jurusan_id = j.jurusan_id
JOIN mata_kuliah mk ON p.kode_mk = mk.kode_mk
ORDER BY m.nim, mk.kode_mk;`,
    },
  ],
  pustaka: [
    {
      label: 'Buku yang sedang dipinjam (belum kembali)',
      sql: `SELECT a.nama AS peminjam, b.judul, p.tgl_pinjam
FROM peminjaman p
JOIN anggota a ON p.anggota_id = a.anggota_id
JOIN detail_peminjaman dp ON p.pinjam_id = dp.pinjam_id
JOIN buku b ON dp.buku_id = b.buku_id
WHERE p.tgl_kembali IS NULL;`,
    },
  ],
  klinik: [
    {
      label: 'Poli yang belum memiliki dokter',
      sql: `SELECT pl.poli_id, pl.nama_poli
FROM poli pl
LEFT JOIN dokter d ON pl.poli_id = d.poli_id
WHERE d.dokter_id IS NULL;`,
    },
  ],
};

export function SqlSandboxLab({
  completedChallenges = [],
  onChallengeComplete,
  onCompleteLab,
}) {
  const [mode, setMode] = useState('write'); // 'write' | 'predict' | 'playground'

  // Mode 1: Write SQL Challenges
  const [chIdx, setChIdx] = useState(0);
  const challenge = WRITE_CHALLENGES[chIdx];
  const [userSql, setUserSql] = useState(challenge.starterSql);
  const [runResult, setRunResult] = useState(null);
  const [expectedResult, setExpectedResult] = useState(null);
  const [grade, setGrade] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [previewTable, setPreviewTable] = useState(null);

  // Mode 2: Predict Query -> Output
  const [predAnswers, setPredAnswers] = useState({});

  // Mode 3: Free Playground
  const [pgDataset, setPgDataset] = useState('hr');
  const [pgSql, setPgSql] = useState(PLAYGROUND_PRESETS.hr[0].sql);
  const [pgResult, setPgResult] = useState(null);

  const activeDatasetId = mode === 'playground' ? pgDataset : challenge.dataset;
  const activeDataset = DATASETS[activeDatasetId];

  // Compute expected output for active Write Challenge
  useEffect(() => {
    let alive = true;
    setUserSql(challenge.starterSql);
    setRunResult(null);
    setGrade(null);
    setShowHint(false);
    setShowSolution(false);
    setPreviewTable(null);

    runQuery(challenge.dataset, challenge.solutionSql).then((res) => {
      if (alive) setExpectedResult(res);
    });
    return () => {
      alive = false;
    };
  }, [challenge]);

  const handleRunChallenge = async () => {
    const res = await runQuery(challenge.dataset, userSql);
    setRunResult(res);
    if (expectedResult) {
      const verdict = compareResults(res, expectedResult, { ordered: challenge.ordered });
      setGrade(verdict);
      if (verdict.passed) {
        onChallengeComplete?.(challenge.id, 'sql_write');
        onCompleteLab?.('sqlsandbox');
      }
    }
  };

  const handleRunPlayground = async (overrideSql, overrideDs) => {
    const ds = overrideDs || pgDataset;
    const sqlToRun = overrideSql ?? pgSql;
    const res = await runQuery(ds, sqlToRun);
    setPgResult(res);
    onCompleteLab?.('sqlsandbox');
  };

  const handlePreviewTable = async (tableName) => {
    const res = await runQuery(activeDatasetId, `SELECT * FROM ${tableName} LIMIT 8;`);
    setPreviewTable({ tableName, res });
  };

  const openPredictInPlayground = (pred) => {
    setPgDataset(pred.dataset || 'hr');
    setPgSql(pred.query);
    setMode('playground');
    handleRunPlayground(pred.query, pred.dataset || 'hr');
  };

  const handleKeyDown = (e, runner) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runner();
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'write', label: 'Arah 2: Kasus/Output → Tulis Query (Auto-Grader)', icon: Code2 },
          { id: 'predict', label: 'Arah 1: Query → Prediksi Output & Jebakan', icon: HelpCircle },
          { id: 'playground', label: 'SQL Playground Bebas (5 Database)', icon: Terminal },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
                mode === m.id ? 'btn-primary' : 'btn-outline'
              }`}
            >
              <Icon className="w-4 h-4" />
              {m.label}
            </button>
          );
        })}
      </div>

      {/* ===================== MODE 1: WRITE SQL CHALLENGES ===================== */}
      {mode === 'write' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left: Challenge list + Schema inspector */}
          <div className="xl:col-span-4 space-y-4">
            <div className="card-surface p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                Pilih Tantangan SQL ({completedChallenges.filter((id) => id.startsWith('write-')).length}/{WRITE_CHALLENGES.length} Selesai)
              </div>
              <div className="space-y-1.5 max-h-[260px] overflow-y-auto scroller pr-1">
                {WRITE_CHALLENGES.map((c, idx) => {
                  const done = completedChallenges.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setChIdx(idx)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition flex items-start justify-between gap-2 ${
                        idx === chIdx
                          ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                          : 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                      }`}
                    >
                      <div>
                        <div className="font-bold">{c.title}</div>
                        <div className={`text-[11px] mt-0.5 ${idx === chIdx ? 'text-sky-200' : 'text-[var(--text-muted)]'}`}>
                          {c.topic} · {c.difficulty}
                        </div>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Dataset Schema Card */}
            <div className="card-surface p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-[var(--uii-gold)]" />
                  Skema: {activeDataset.name}
                </div>
                <span className="text-[10px] text-[var(--text-muted)]">Klik tabel untuk intip isi</span>
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto scroller pr-1">
                {activeDataset.tables.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-[var(--uii-navy-bright)]">
                        {t.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handlePreviewTable(t.name)}
                        className="text-[11px] text-[var(--uii-gold-text)] hover:underline inline-flex items-center gap-1 cursor-pointer bg-transparent border-0"
                      >
                        <Eye className="w-3 h-3" /> Intip
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {t.columns.map((col) => (
                        <span
                          key={col.name}
                          className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded border ${
                            col.key?.includes('PK')
                              ? 'bg-[var(--uii-gold-soft)] border-[var(--uii-gold)] text-[var(--uii-gold-text)] font-bold'
                              : col.key?.includes('FK')
                                ? 'bg-[var(--info-bg)] border-[var(--info-border)] text-[var(--info-text)]'
                                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                          }`}
                          title={col.ref ? `FK → ${col.ref}` : col.type}
                        >
                          {col.key ? `${col.key} ` : ''}
                          {col.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Prompt, SQL Editor, Auto-Grader Output */}
          <div className="xl:col-span-8 space-y-4">
            <div className="card-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold m-0">{challenge.title}</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                  Database: {activeDataset.shortName}
                </span>
              </div>

              <p className="text-sm m-0 leading-relaxed">{challenge.prompt}</p>

              {/* Target Output preview */}
              {expectedResult?.ok && (
                <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3">
                  <summary className="text-xs font-bold cursor-pointer text-[var(--uii-navy-bright)]">
                    Lihat Tabel Target Output yang Diharapkan ({expectedResult.rowCount} baris)
                  </summary>
                  <div className="mt-2">
                    <DataTable
                      headers={expectedResult.columns}
                      rows={expectedResult.rows.slice(0, 12)}
                      caption={
                        expectedResult.rowCount > 12
                          ? `Menampilkan 12 dari ${expectedResult.rowCount} baris target`
                          : `Seluruh ${expectedResult.rowCount} baris target`
                      }
                    />
                  </div>
                </details>
              )}

              {/* SQL Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold">Editor SQL (Tekan Ctrl + Enter untuk menjalankan)</span>
                  <button
                    type="button"
                    onClick={() => setUserSql(challenge.starterSql)}
                    className="inline-flex items-center gap-1 hover:underline cursor-pointer bg-transparent border-0 text-[var(--text-secondary)]"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>
                <textarea
                  value={userSql}
                  onChange={(e) => setUserSql(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, handleRunChallenge)}
                  rows={6}
                  spellCheck={false}
                  aria-label="Editor SQL tantangan"
                  className="w-full p-3.5 rounded-xl font-mono text-sm bg-[var(--bg-code)] text-sky-100 border border-[var(--border-strong)] resize-y leading-relaxed"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRunChallenge}
                    className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" /> Jalankan &amp; Cek Jawaban
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="btn-outline px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> {showHint ? 'Tutup Petunjuk' : 'Petunjuk'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSolution((v) => !v)}
                    className="btn-outline px-3 py-2 rounded-xl text-xs"
                  >
                    {showSolution ? 'Sembunyikan Kunci' : 'Lihat Kunci Jawaban'}
                  </button>
                </div>
              </div>

              {showHint && (
                <div className="p-3 rounded-xl bg-[var(--uii-gold-soft)] border border-[var(--uii-gold)]/50 text-xs">
                  <strong>Petunjuk:</strong> {challenge.hint}
                </div>
              )}

              {showSolution && (
                <SqlCodeBlock title="Kunci Jawaban Referensi" code={challenge.solutionSql} />
              )}

              {/* Grading verdict */}
              {grade && (
                <div
                  className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
                    grade.passed
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                      : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                  }`}
                >
                  {grade.passed ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold">{grade.passed ? 'Jawaban Benar!' : 'Belum Cocok'}</div>
                    <div className="text-xs mt-0.5 text-[var(--text-primary)]">{grade.reason}</div>
                  </div>
                </div>
              )}

              {/* Query result table */}
              {runResult && (
                <div>
                  {runResult.ok ? (
                    <DataTable
                      caption={`Hasil Query Anda (${runResult.rowCount} baris · ${runResult.elapsedMs} ms)`}
                      headers={runResult.columns}
                      rows={runResult.rows}
                    />
                  ) : (
                    <div className="p-3.5 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)] font-mono">
                      {runResult.error}
                    </div>
                  )}
                </div>
              )}

              {/* Table preview drawer */}
              {previewTable && previewTable.res.ok && (
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold">
                      Intip Tabel `{previewTable.tableName}` (maks 8 baris)
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewTable(null)}
                      className="text-xs text-[var(--text-muted)] hover:underline cursor-pointer bg-transparent border-0"
                    >
                      Tutup
                    </button>
                  </div>
                  <DataTable headers={previewTable.res.columns} rows={previewTable.res.rows} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODE 2: PREDICT QUERY -> OUTPUT ===================== */}
      {mode === 'predict' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PREDICT_CHALLENGES.map((item) => {
            const picked = predAnswers[item.id];
            const isCorrect = picked === item.correctIndex;
            return (
              <div key={item.id} className="card-surface p-5 space-y-3 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold m-0">{item.title}</h3>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                    {item.difficulty}
                  </span>
                </div>

                {item.snippet && (
                  <DataTable
                    caption={item.snippet.caption}
                    headers={item.snippet.headers}
                    rows={item.snippet.rows}
                  />
                )}

                <SqlCodeBlock title="Query yang Diberikan" code={item.query} />

                <p className="text-sm font-semibold m-0">{item.question}</p>

                <div className="space-y-2 flex-1">
                  {item.options.map((opt, idx) => {
                    const selected = picked === idx;
                    const revealCorrect = picked !== undefined && idx === item.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setPredAnswers((prev) => ({ ...prev, [item.id]: idx }));
                          if (idx === item.correctIndex) {
                            onChallengeComplete?.(item.id, 'sql_predict');
                          }
                        }}
                        className={`w-full text-left p-3 rounded-xl border text-xs cursor-pointer transition ${
                          revealCorrect
                            ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold'
                            : selected
                              ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                              : 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                        }`}
                      >
                        <span className="font-mono font-bold mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {picked !== undefined && (
                  <div className="p-3 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs space-y-2">
                    <div className="font-bold flex items-center gap-1.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-500" />
                      )}
                      <span>{isCorrect ? 'Prediksi Tepat!' : 'Kena Jebakan — Ini Alasannya:'}</span>
                    </div>
                    <p className="m-0 text-[var(--text-secondary)] leading-relaxed">{item.explanation}</p>
                    {item.id !== 'pred-6' && (
                      <button
                        type="button"
                        onClick={() => openPredictInPlayground(item)}
                        className="btn-outline px-3 py-1.5 rounded-lg text-[11px] inline-flex items-center gap-1.5"
                      >
                        <Terminal className="w-3.5 h-3.5" /> Buktikan Langsung di SQL Playground
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== MODE 3: FREE SQL PLAYGROUND ===================== */}
      {mode === 'playground' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-4 space-y-4">
            <div className="card-surface p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                Pilih Database (Berjalan Real di Browser)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.values(DATASETS).map((ds) => (
                  <button
                    key={ds.id}
                    type="button"
                    onClick={() => {
                      setPgDataset(ds.id);
                      const firstPreset = PLAYGROUND_PRESETS[ds.id]?.[0]?.sql || `SELECT * FROM ${ds.tables[0].name};`;
                      setPgSql(firstPreset);
                      setPgResult(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      pgDataset === ds.id
                        ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                        : 'btn-outline'
                    }`}
                  >
                    {ds.shortName}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[var(--text-secondary)] m-0">{activeDataset.description}</p>

              {/* Preset queries */}
              <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-[11px] font-bold text-[var(--text-muted)]">Contoh Query Siap Jalan:</div>
                {(PLAYGROUND_PRESETS[pgDataset] || []).map((pr, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setPgSql(pr.sql);
                      handleRunPlayground(pr.sql, pgDataset);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] hover:border-[var(--uii-gold)] cursor-pointer font-medium"
                  >
                    ▶ {pr.label}
                  </button>
                ))}
              </div>

              {/* Schema quick list */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] max-h-[260px] overflow-y-auto scroller pr-1">
                {activeDataset.tables.map((t) => (
                  <div key={t.name} className="text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        const q = `SELECT * FROM ${t.name} LIMIT 15;`;
                        setPgSql(q);
                        handleRunPlayground(q, pgDataset);
                      }}
                      className="font-mono font-bold text-[var(--uii-navy-bright)] hover:underline cursor-pointer bg-transparent border-0 p-0"
                    >
                      {t.name}
                    </button>
                    <div className="text-[11px] font-mono text-[var(--text-muted)]">
                      {t.columns.map((c) => `${c.name}${c.key ? ` [${c.key}]` : ''}`).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="xl:col-span-8 card-surface p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold m-0">
                Live SQL Playground — {activeDataset.name}
              </h3>
              <span className="text-xs text-[var(--text-muted)]">Ctrl + Enter untuk Run</span>
            </div>

            <textarea
              value={pgSql}
              onChange={(e) => setPgSql(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, () => handleRunPlayground())}
              rows={7}
              spellCheck={false}
              aria-label="Editor SQL Playground"
              className="w-full p-3.5 rounded-xl font-mono text-sm bg-[var(--bg-code)] text-sky-100 border border-[var(--border-strong)] resize-y leading-relaxed"
            />

            <button
              type="button"
              onClick={() => handleRunPlayground()}
              className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" /> Jalankan Query
            </button>

            {pgResult &&
              (pgResult.ok ? (
                <DataTable
                  caption={`Output (${pgResult.rowCount} baris · ${pgResult.elapsedMs} ms)`}
                  headers={pgResult.columns}
                  rows={pgResult.rows}
                />
              ) : (
                <div className="p-3.5 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)] font-mono">
                  {pgResult.error}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
