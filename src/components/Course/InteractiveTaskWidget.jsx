import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { DATASETS } from '../../db/datasets';
import { compareResults, runDdlTestSuite, runQuery } from '../../db/sqlEngine';
import { gradePhpCode } from '../../engine/phpEvaluator';
import { gradeJsCode, gradeWebCode } from '../../engine/frontendEvaluator';
import { CROWS_FOOT_ENDS } from '../../data/erdCases';
import { CrowsFootMiniGlyph, CrowsFootSvg, DataTable, SqlCodeBlock } from './VisualBlocks';

function ProgressiveHints({ hints = [], solutionSql, solutionTitle = 'Kunci Jawaban Referensi', explanation, examMode }) {
  const [hintLevel, setHintLevel] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  if (examMode) return null;

  return (
    <div className="space-y-2 pt-1">
      <div className="flex flex-wrap items-center gap-2">
        {hints.length > 0 && hintLevel < hints.length && (
          <button
            type="button"
            onClick={() => setHintLevel((n) => n + 1)}
            className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5 text-[var(--uii-gold)]" />
            Buka Petunjuk {hintLevel + 1}/{hints.length}
          </button>
        )}
        {(solutionSql || explanation) && (
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="btn-outline px-3 py-1.5 text-xs"
          >
            {showSolution ? 'Sembunyikan Kunci' : 'Lihat Kunci Referensi'}
          </button>
        )}
      </div>

      {hintLevel > 0 && (
        <div className="space-y-1.5">
          {hints.slice(0, hintLevel).map((h, i) => (
            <div
              key={i}
              className="p-3 rounded-md bg-[var(--uii-gold-soft)] border-l-2 border-l-[var(--uii-gold)] text-xs leading-relaxed"
            >
              <strong>Petunjuk #{i + 1}:</strong> {h}
            </div>
          ))}
        </div>
      )}

      {showSolution && (
        <div className="space-y-2">
          {solutionSql && <SqlCodeBlock title={solutionTitle} code={solutionSql} />}
          {explanation && (
            <div className="p-3 rounded-md bg-[var(--info-bg)] border-l-2 border-l-[var(--uii-navy)] text-xs leading-relaxed">
              <strong>Pembahasan:</strong> {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 1. LIVE SQL QUERY CODING WIDGET
// =========================================================================
function SqlQueryTask({ task, examMode, onPass }) {
  const [sql, setSql] = useState(task.starterSql || '');
  const [runRes, setRunRes] = useState(null);
  const [expectedRes, setExpectedRes] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [previewTbl, setPreviewTbl] = useState(null);

  const ds = DATASETS[task.dataset || 'hr'];

  useEffect(() => {
    let alive = true;
    setSql(task.starterSql || '');
    setRunRes(null);
    setVerdict(null);
    setPreviewTbl(null);

    runQuery(task.dataset || 'hr', task.solutionSql).then((res) => {
      if (alive) setExpectedRes(res);
    });
    return () => {
      alive = false;
    };
  }, [task]);

  const handleRun = async () => {
    const res = await runQuery(task.dataset || 'hr', sql);
    setRunRes(res);
    if (expectedRes) {
      const check = compareResults(res, expectedRes, { ordered: Boolean(task.ordered) });
      setVerdict(check);
      if (check.passed) onPass?.();
    }
  };

  const inspectTable = async (tName) => {
    const res = await runQuery(task.dataset || 'hr', `SELECT * FROM ${tName} LIMIT 6;`);
    setPreviewTbl({ tName, res });
  };

  return (
    <div className="space-y-3.5">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      {/* Compact schema pills */}
      <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3">
        <summary className="text-xs font-bold cursor-pointer flex items-center gap-1.5 text-[var(--uii-navy-bright)]">
          <Database className="w-3.5 h-3.5 text-[var(--uii-gold)]" />
          Skema Database `{ds.shortName}` (Klik untuk lihat tabel &amp; intip isi)
        </summary>
        <div className="mt-2.5 space-y-2">
          {ds.tables.map((t) => (
            <div key={t.name} className="text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold">{t.name}</span>
                <button
                  type="button"
                  onClick={() => inspectTable(t.name)}
                  className="text-[11px] text-[var(--uii-gold-text)] hover:underline inline-flex items-center gap-1 cursor-pointer bg-transparent border-0"
                >
                  <Eye className="w-3 h-3" /> Intip 6 baris
                </button>
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                {t.columns.map((c) => `${c.name}${c.key ? `[${c.key}]` : ''}`).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </details>

      {previewTbl?.res?.ok && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold">Cuplikan `{previewTbl.tName}`</span>
            <button
              type="button"
              onClick={() => setPreviewTbl(null)}
              className="text-[11px] text-[var(--text-muted)] hover:underline bg-transparent border-0 cursor-pointer"
            >
              Tutup
            </button>
          </div>
          <DataTable headers={previewTbl.res.columns} rows={previewTbl.res.rows} />
        </div>
      )}

      {!examMode && expectedRes?.ok && (
        <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3">
          <summary className="text-xs font-bold cursor-pointer text-[var(--text-secondary)]">
            Lihat Target Output yang Diharapkan ({expectedRes.rowCount} baris)
          </summary>
          <div className="mt-2">
            <DataTable headers={expectedRes.columns} rows={expectedRes.rows.slice(0, 8)} />
          </div>
        </details>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Editor SQL (Ctrl + Enter untuk Run)</span>
          <button
            type="button"
            onClick={() => setSql(task.starterSql || '')}
            className="inline-flex items-center gap-1 hover:underline bg-transparent border-0 text-[var(--text-muted)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        <textarea
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleRun();
            }
          }}
          rows={6}
          spellCheck={false}
          aria-label="Editor SQL"
          className="w-full p-3.5 rounded-xl font-mono text-xs sm:text-sm bg-[var(--bg-code)] text-sky-100 border border-[var(--border-strong)] resize-y leading-relaxed"
        />
        <button
          type="button"
          onClick={handleRun}
          className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          {examMode ? 'Jalankan & Nilai Jawaban Ujian' : 'Jalankan & Cek Query'}
        </button>
      </div>

      <ProgressiveHints
        hints={task.hints}
        solutionSql={task.solutionSql}
        examMode={examMode}
      />

      {verdict && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
            verdict.passed
              ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
              : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
          }`}
        >
          {verdict.passed ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-bold">
              {verdict.passed ? 'Lulus! Query Benar' : 'Belum Tepat'}
            </div>
            <div className="text-xs mt-0.5 text-[var(--text-primary)]">{verdict.reason}</div>
          </div>
        </div>
      )}

      {runRes &&
        (runRes.ok ? (
          <DataTable
            caption={`Output Query Anda (${runRes.rowCount} baris · ${runRes.elapsedMs} ms)`}
            headers={runRes.columns}
            rows={runRes.rows}
          />
        ) : (
          <div className="p-3 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)] font-mono">
            {runRes.error}
          </div>
        ))}
    </div>
  );
}

// =========================================================================
// 2. LIVE SQL DDL (CREATE TABLE + CONSTRAINT UNIT TESTER) WIDGET
// =========================================================================
function SqlDdlTask({ task, examMode, onPass }) {
  const [ddl, setDdl] = useState(task.starterSql || '');
  const [report, setReport] = useState(null);

  useEffect(() => {
    setDdl(task.starterSql || '');
    setReport(null);
  }, [task]);

  const handleTestDdl = async () => {
    const res = await runDdlTestSuite(ddl, task.testSuite);
    setReport(res);
    if (res.passed) onPass?.();
  };

  return (
    <div className="space-y-3.5">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Editor SQL DDL (MySQL 8 / SQLite compatible · Ctrl + Enter)</span>
          <button
            type="button"
            onClick={() => setDdl(task.starterSql || '')}
            className="inline-flex items-center gap-1 hover:underline bg-transparent border-0 text-[var(--text-muted)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        <textarea
          value={ddl}
          onChange={(e) => setDdl(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleTestDdl();
            }
          }}
          rows={9}
          spellCheck={false}
          aria-label="Editor SQL DDL"
          className="w-full p-3.5 rounded-xl font-mono text-xs sm:text-sm bg-[var(--bg-code)] text-sky-100 border border-[var(--border-strong)] resize-y leading-relaxed"
        />
        <button
          type="button"
          onClick={handleTestDdl}
          className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
        >
          <ShieldCheck className="w-4 h-4" />
          Jalankan DDL &amp; Uji Semua Constraint
        </button>
      </div>

      <ProgressiveHints
        hints={task.hints}
        solutionSql={task.solutionSql}
        examMode={examMode}
      />

      {report && (
        <div className="space-y-2">
          {report.compileError ? (
            <div className="p-3.5 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)] font-mono">
              {report.compileError}
            </div>
          ) : (
            <div className="space-y-2">
              <div
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  report.passed
                    ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                    : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                }`}
              >
                {report.passed ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {report.passed
                    ? 'Semua Uji Constraint Lulus! Skema DDL Anda Valid & Aman.'
                    : 'Ada Uji Constraint yang Gagal — Cek rincian di bawah:'}
                </span>
              </div>
              <div className="space-y-1.5">
                {report.results.map((r, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${
                      r.passed
                        ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                        : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                    }`}
                  >
                    {r.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold">{r.label}</div>
                      <div className="text-[11px] text-[var(--text-secondary)]">{r.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 3. INTERACTIVE CROW'S FOOT ERD & TABLE MAPPING BUILDER
// =========================================================================
function ErdBuilderTask({ task, examMode, onPass }) {
  const [endA, setEndA] = useState('one_only');
  const [endB, setEndB] = useState('one_only');
  const [fkLocation, setFkLocation] = useState('');
  const [fkConstraint, setFkConstraint] = useState('');
  const [checkResult, setCheckResult] = useState(null);

  useEffect(() => {
    setEndA('one_only');
    setEndB('one_only');
    setFkLocation('');
    setFkConstraint('');
    setCheckResult(null);
  }, [task]);

  const handleVerify = () => {
    const exp = task.expected;
    const checks = [
      {
        label: `Ujung Crow’s Foot di sisi ${task.entityA}`,
        ok: endA === exp.endA,
        hint: `Periksa kalimat: setiap ${task.entityB} terhubung ke berapa ${task.entityA}?`,
      },
      {
        label: `Ujung Crow’s Foot di sisi ${task.entityB}`,
        ok: endB === exp.endB,
        hint: `Periksa kalimat: setiap ${task.entityA} terhubung ke berapa ${task.entityB}?`,
      },
      {
        label: 'Posisi Foreign Key (Tabel Target)',
        ok: fkLocation === exp.fkLocation,
        hint: 'Ingat: 1:N → FK di sisi banyak; 1:1 → FK di sisi total; M:N → wajib tabel jembatan!',
      },
      {
        label: 'Batasan Constraint pada Foreign Key',
        ok: fkConstraint === exp.fkConstraint,
        hint: 'Periksa simbol sisi induk (`||` = NOT NULL, `|o` = boleh NULL, 1:1 wajib UNIQUE, M:N = PK gabungan).',
      },
    ];
    const passed = checks.every((c) => c.ok);
    setCheckResult({ passed, checks });
    if (passed) onPass?.();
  };

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-sm leading-relaxed">
        <strong>Narasi Bisnis:</strong> {task.narrative}
      </div>

      {/* Live SVG Preview */}
      <div className="p-3 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
        <CrowsFootSvg
          entityA={task.entityA}
          entityB={task.entityB}
          endA={endA}
          endB={endB}
          verb={task.verb}
          compact
        />
      </div>

      {/* Step 1 & 2: Pick Crow's Foot Ends */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="card-surface-alt p-3 space-y-2">
          <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
            1. Ujung Sisi {task.entityA}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CROWS_FOOT_ENDS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEndA(opt.id)}
                className={`p-1.5 rounded-lg border text-left cursor-pointer ${
                  endA === opt.id
                    ? 'border-[var(--uii-gold)] bg-[var(--uii-gold-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold">{opt.symbol}</span>
                  <CrowsFootMiniGlyph end={opt.id} />
                </div>
                <div className="text-[10.5px] font-semibold">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="card-surface-alt p-3 space-y-2">
          <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
            2. Ujung Sisi {task.entityB}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CROWS_FOOT_ENDS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEndB(opt.id)}
                className={`p-1.5 rounded-lg border text-left cursor-pointer ${
                  endB === opt.id
                    ? 'border-[var(--uii-gold)] bg-[var(--uii-gold-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold">{opt.symbol}</span>
                  <CrowsFootMiniGlyph end={opt.id} />
                </div>
                <div className="text-[10.5px] font-semibold">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step 3 & 4: Table Mapping */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="card-surface-alt p-3 space-y-2">
          <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
            3. Di Mana Foreign Key Diletakkan?
          </div>
          <div className="space-y-1.5">
            {[
              { id: 'entityA', label: `Di tabel ${task.entityA}` },
              { id: 'entityB', label: `Di tabel ${task.entityB}` },
              { id: 'bridge', label: 'Buat Tabel Jembatan Baru (M:N)' },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setFkLocation(o.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  fkLocation === o.id
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-surface-alt p-3 space-y-2">
          <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
            4. Constraint pada Kolom Foreign Key?
          </div>
          <div className="space-y-1.5">
            {[
              { id: 'not_null', label: 'NOT NULL (partisipasi total)' },
              { id: 'nullable', label: 'Boleh NULL (partisipasi parsial)' },
              { id: 'not_null_unique', label: 'NOT NULL + UNIQUE (Relasi 1:1)' },
              { id: 'composite_pk', label: 'PK Gabungan dari 2 FK (Tabel Jembatan)' },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setFkConstraint(o.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  fkConstraint === o.id
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleVerify}
        className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
      >
        <ShieldCheck className="w-4 h-4" />
        Verifikasi Rancangan Crow’s Foot &amp; Tabel
      </button>

      <ProgressiveHints
        hints={task.hints}
        explanation={task.explanation}
        examMode={examMode}
      />

      {checkResult && (
        <div className="space-y-2">
          <div
            className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              checkResult.passed
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
            }`}
          >
            {checkResult.passed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              {checkResult.passed
                ? 'Rancangan 100% Tepat! Diagram & Skema Relasional Cocok.'
                : 'Masih ada bagian yang kurang tepat — cek poin merah di bawah:'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {checkResult.checks.map((c, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-lg border text-xs ${
                  c.ok
                    ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                    : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                }`}
              >
                <div className="font-bold">
                  {c.ok ? '✓ ' : '✗ '}
                  {c.label}
                </div>
                {!c.ok && !examMode && (
                  <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">{c.hint}</div>
                )}
              </div>
            ))}
          </div>
          {checkResult.passed && task.explanation && (
            <div className="p-3 rounded-xl bg-[var(--info-bg)] border border-[var(--info-border)] text-xs">
              <strong>Ringkasan:</strong> {task.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 4. INTERACTIVE NORMALIZATION COLUMN DECOMPOSER
// =========================================================================
function NormDecomposeTask({ task, examMode, onPass }) {
  const [violation, setViolation] = useState('');
  const [mapping, setMapping] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    setViolation('');
    setMapping({});
    setResult(null);
  }, [task]);

  const handleVerify = () => {
    const vioOk = violation === task.correctViolation;
    const attrChecks = task.attributes.map((a) => ({
      ...a,
      chosen: mapping[a.name],
      ok: mapping[a.name] === a.correctTable,
    }));
    const passed = vioOk && attrChecks.every((a) => a.ok);
    setResult({ passed, vioOk, attrChecks });
    if (passed) onPass?.();
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-xl bg-[var(--bg-code)] text-amber-300 font-mono text-xs overflow-x-auto">
        {task.sourceTable}
      </div>
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      {/* Step 1: Identify Violation */}
      <div className="card-surface-alt p-3.5 space-y-2">
        <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
          1. Identifikasi Jenis Pelanggaran Normalisasi:
        </div>
        <div className="flex flex-wrap gap-2">
          {task.violationOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setViolation(opt)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                violation === opt
                  ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Assign each attribute to its normalized table */}
      <div className="card-surface-alt p-3.5 space-y-3">
        <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
          2. Pindahkan Setiap Atribut Non-Kunci ke Tabel Hasil Dekomposisi yang Benar:
        </div>
        <div className="space-y-2">
          {task.attributes.map((attr) => (
            <div
              key={attr.name}
              className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)] self-start sm:self-auto">
                {attr.name}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {task.targetTables.map((t) => {
                  const picked = mapping[attr.name] === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        setMapping((prev) => ({ ...prev, [attr.name]: t.id }))
                      }
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border cursor-pointer ${
                        picked
                          ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                          : 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleVerify}
        className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
      >
        <ShieldCheck className="w-4 h-4" />
        Verifikasi Dekomposisi Tabel
      </button>

      <ProgressiveHints hints={task.hints} examMode={examMode} />

      {result && (
        <div className="space-y-2">
          <div
            className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              result.passed
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
            }`}
          >
            {result.passed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              {result.passed
                ? 'Sempurna! Semua atribut ditempatkan tepat sesuai dependensi fungsionalnya.'
                : 'Belum semua tepat — periksa rincian per atribut di bawah:'}
            </span>
          </div>

          {!result.vioOk && (
            <div className="p-2.5 rounded-lg bg-[var(--danger-bg)] border border-[var(--danger-border)] text-xs text-[var(--danger-text)]">
              ✗ Identifikasi pelanggaran belum tepat (periksa kembali apakah PK gabungan atau kolom non-kunci → non-kunci).
            </div>
          )}

          <div className="space-y-1">
            {result.attrChecks.map((a) => (
              <div
                key={a.name}
                className={`p-2 rounded-lg border text-xs ${
                  a.ok
                    ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                    : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                }`}
              >
                <span className="font-mono font-bold">
                  {a.ok ? '✓ ' : '✗ '}
                  {a.name}
                </span>
                {' — '}
                <span className="text-[var(--text-secondary)]">
                  {a.ok ? a.reason : examMode ? 'Penempatan tabel belum tepat.' : a.reason}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 5. LIVE PHP 8 CODING & AUTO-GRADER WIDGET (CPMK 4)
// =========================================================================
function PhpCodeTask({ task, examMode, onPass }) {
  const [code, setCode] = useState(task.starterCode || '');
  const [report, setReport] = useState(null);

  useEffect(() => {
    setCode(task.starterCode || '');
    setReport(null);
  }, [task]);

  const handleRun = () => {
    const res = gradePhpCode(code, task);
    setReport(res);
    if (res.passed) onPass?.();
  };

  return (
    <div className="space-y-3.5">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Editor PHP 8 (Ctrl + Enter untuk menjalankan)</span>
          <button
            type="button"
            onClick={() => setCode(task.starterCode || '')}
            className="inline-flex items-center gap-1 hover:underline bg-transparent border-0 text-[var(--text-muted)] cursor-pointer"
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
          rows={8}
          spellCheck={false}
          aria-label="Editor kode PHP"
          className="w-full p-3.5 rounded-md font-mono text-xs sm:text-sm bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)] resize-y leading-relaxed"
        />
        <button
          type="button"
          onClick={handleRun}
          className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          {examMode ? 'Jalankan & Nilai Jawaban' : 'Jalankan & Uji Kasus'}
        </button>
      </div>

      <ProgressiveHints
        hints={task.hints}
        solutionSql={task.solutionCode}
        solutionTitle="Kunci Referensi PHP"
        examMode={examMode}
      />

      {report && (
        <div className="space-y-2.5">
          <div
            className={`p-3 rounded-md border text-xs font-semibold flex items-center gap-2 ${
              report.passed
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
            }`}
          >
            {report.passed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              {report.passed
                ? 'Semua pengujian lulus.'
                : 'Masih ada pengujian yang gagal — cek detail di bawah:'}
            </span>
          </div>

          <div className="space-y-1.5">
            {report.results.map((r, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-md border text-xs flex items-start gap-2 ${
                  r.passed
                    ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                    : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                }`}
              >
                {r.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold">{r.label}</div>
                  <div className="text-[11px] text-[var(--text-secondary)] font-mono mt-0.5">
                    {r.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 6. INTERACTIVE SECURITY CODE AUDIT & PATCH WIDGET (CPMK 4)
// =========================================================================
function SecurityAuditTask({ task, examMode, onPass }) {
  const [selectedLines, setSelectedLines] = useState([]);
  const [pickedFix, setPickedFix] = useState(null);
  const [verdict, setVerdict] = useState(null);

  useEffect(() => {
    setSelectedLines([]);
    setPickedFix(null);
    setVerdict(null);
  }, [task]);

  const toggleLine = (lineNum) => {
    setSelectedLines((prev) =>
      prev.includes(lineNum) ? prev.filter((n) => n !== lineNum) : [...prev, lineNum].sort((a, b) => a - b)
    );
  };

  const handleVerify = () => {
    const expected = [...(task.vulnerableLines || [])].sort((a, b) => a - b);
    const linesOk =
      selectedLines.length === expected.length &&
      selectedLines.every((val, i) => val === expected[i]);
    const fixOk = pickedFix === task.correctFixIndex;
    const passed = linesOk && fixOk;
    setVerdict({ passed, linesOk, fixOk, expected });
    if (passed) onPass?.();
  };

  return (
    <div className="space-y-4">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      {/* Clickable line-by-line code inspector */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span className="font-semibold">
            1. Klik baris kode yang bermasalah ({task.vulnerableLines.length} baris):
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Dipilih: {selectedLines.length > 0 ? `Baris ${selectedLines.join(', ')}` : 'belum ada'}
          </span>
        </div>
        <div className="rounded-md overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-code)] font-mono text-xs">
          {task.codeLines.map((lineText, idx) => {
            const lineNum = idx + 1;
            const active = selectedLines.includes(lineNum);
            return (
              <button
                key={lineNum}
                type="button"
                onClick={() => toggleLine(lineNum)}
                className={`w-full text-left px-3 py-1.5 flex items-start gap-3 border-0 border-b border-slate-800/70 last:border-b-0 cursor-pointer transition font-mono text-xs ${
                  active
                    ? 'bg-rose-900/55 text-rose-100'
                    : 'bg-transparent text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className="w-5 text-right text-slate-500 select-none shrink-0">
                  {lineNum}
                </span>
                <span className="whitespace-pre-wrap break-all">{lineText}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Pick secure patch */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-[var(--text-secondary)]">
          2. {task.fixQuestion}
        </div>
        <div className="space-y-1.5">
          {task.fixOptions.map((opt, idx) => {
            const active = pickedFix === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setPickedFix(idx)}
                className={`w-full text-left p-3 rounded-md border text-xs sm:text-sm cursor-pointer transition leading-relaxed ${
                  active
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="font-mono font-semibold mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={handleVerify}
        className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
      >
        <ShieldCheck className="w-4 h-4" />
        Periksa Hasil Audit
      </button>

      <ProgressiveHints
        hints={task.hints}
        explanation={task.explanation}
        examMode={examMode}
      />

      {verdict && (
        <div
          className={`p-3.5 rounded-md border text-xs space-y-1.5 ${
            verdict.passed
              ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
              : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
          }`}
        >
          <div className="font-semibold flex items-center gap-1.5">
            {verdict.passed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              {verdict.passed
                ? 'Audit tepat — baris rentan dan perbaikannya cocok.'
                : 'Belum pas — cek kembali bagian berikut:'}
            </span>
          </div>
          {!verdict.linesOk && (
            <div className="text-[var(--text-primary)]">
              • Pilihan baris belum tepat (pilih tepat {verdict.expected.length} baris yang bermasalah).
            </div>
          )}
          {!verdict.fixOk && (
            <div className="text-[var(--text-primary)]">
              • Pilihan perbaikan belum tepat.
            </div>
          )}
          {verdict.passed && task.explanation && (
            <div className="text-[var(--text-primary)] pt-1">{task.explanation}</div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 7. HTML/CSS/VUE CODE CHECKER + OPTIONAL LIVE SANDBOXED PREVIEW (CPMK 1)
// =========================================================================
function WebCodeTask({ task, examMode, onPass }) {
  const [code, setCode] = useState(task.starterCode || '');
  const [report, setReport] = useState(null);

  useEffect(() => {
    setCode(task.starterCode || '');
    setReport(null);
  }, [task]);

  const handleCheck = () => {
    const res = gradeWebCode(code, task);
    setReport(res);
    if (res.passed) onPass?.();
  };

  const previewDoc = task.previewHtml
    ? `<!doctype html><html><head><style>body{margin:12px;font-family:system-ui,sans-serif;font-size:13px;}${code}</style></head><body>${task.previewHtml}</body></html>`
    : null;

  return (
    <div className="space-y-3.5">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Editor Kode (Ctrl + Enter untuk periksa)</span>
          <button
            type="button"
            onClick={() => setCode(task.starterCode || '')}
            className="inline-flex items-center gap-1 hover:underline bg-transparent border-0 text-[var(--text-muted)] cursor-pointer"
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
              handleCheck();
            }
          }}
          rows={8}
          spellCheck={false}
          aria-label="Editor kode HTML/CSS"
          className="w-full p-3.5 rounded-md font-mono text-xs sm:text-sm bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)] resize-y leading-relaxed"
        />
        <button
          type="button"
          onClick={handleCheck}
          className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          {examMode ? 'Nilai Jawaban' : 'Periksa Kode'}
        </button>
      </div>

      {previewDoc && (
        <div className="space-y-1">
          <div className="text-[11px] font-mono text-[var(--text-muted)]">Pratinjau langsung:</div>
          <iframe
            title="Pratinjau CSS"
            sandbox=""
            srcDoc={previewDoc}
            className="w-full h-36 rounded-md border border-[var(--border-subtle)] bg-white"
          />
        </div>
      )}

      <ProgressiveHints
        hints={task.hints}
        solutionSql={task.solutionCode}
        solutionTitle="Kunci Referensi"
        examMode={examMode}
      />

      {report && (
        <div className="space-y-2">
          <div
            className={`p-3 rounded-md border text-xs font-semibold flex items-center gap-2 ${
              report.passed
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
            }`}
          >
            {report.passed ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
            <span>
              {report.passed ? 'Semua kriteria terpenuhi.' : 'Ada beberapa bagian yang belum sesuai:'}
            </span>
          </div>
          <div className="space-y-1.5">
            {report.results.map((r, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-md border text-xs flex items-start gap-2 ${
                  r.passed
                    ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                    : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                }`}
              >
                {r.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold">{r.label}</div>
                  <div className="text-[11px] text-[var(--text-secondary)]">{r.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 8. LIVE JAVASCRIPT ES6+ / ASYNC / JSON / LOCALSTORAGE RUNNER (CPMK 1B)
// =========================================================================
function JsCodeTask({ task, examMode, onPass }) {
  const [code, setCode] = useState(task.starterCode || '');
  const [report, setReport] = useState(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setCode(task.starterCode || '');
    setReport(null);
  }, [task]);

  const handleRun = async () => {
    setRunning(true);
    const res = await gradeJsCode(code, task);
    setReport(res);
    setRunning(false);
    if (res.passed) onPass?.();
  };

  return (
    <div className="space-y-3.5">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Editor JavaScript ES6+ (Ctrl + Enter untuk jalankan)</span>
          <button
            type="button"
            onClick={() => setCode(task.starterCode || '')}
            className="inline-flex items-center gap-1 hover:underline bg-transparent border-0 text-[var(--text-muted)] cursor-pointer"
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
          rows={8}
          spellCheck={false}
          aria-label="Editor kode JavaScript"
          className="w-full p-3.5 rounded-md font-mono text-xs sm:text-sm bg-[var(--bg-code)] text-slate-100 border border-[var(--border-strong)] resize-y leading-relaxed"
        />
        <button
          type="button"
          disabled={running}
          onClick={handleRun}
          className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5" />
          {running ? 'Menjalankan...' : examMode ? 'Jalankan & Nilai Jawaban' : 'Jalankan & Uji Kasus'}
        </button>
      </div>

      <ProgressiveHints
        hints={task.hints}
        solutionSql={task.solutionCode}
        solutionTitle="Kunci Referensi JS"
        examMode={examMode}
      />

      {report && (
        <div className="space-y-2">
          <div
            className={`p-3 rounded-md border text-xs font-semibold flex items-center gap-2 ${
              report.passed
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
            }`}
          >
            {report.passed ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
            <span>
              {report.passed ? 'Semua uji JavaScript lulus.' : 'Masih ada kasus uji yang gagal:'}
            </span>
          </div>
          <div className="space-y-1.5">
            {report.results.map((r, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-md border text-xs flex items-start gap-2 ${
                  r.passed
                    ? 'bg-[var(--success-bg)]/60 border-[var(--success-border)]'
                    : 'bg-[var(--danger-bg)]/70 border-[var(--danger-border)]'
                }`}
              >
                {r.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold">{r.label}</div>
                  <div className="text-[11px] font-mono text-[var(--text-secondary)] mt-0.5">
                    {r.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 9. PARSONS PROBLEM (REORDER STEPS / CODE LINES — LOW COGNITIVE OVERLOAD)
// =========================================================================
function ParsonsOrderTask({ task, examMode, onPass }) {
  const [order, setOrder] = useState(task.initialOrder || []);
  const [verdict, setVerdict] = useState(null);

  useEffect(() => {
    setOrder(task.initialOrder || []);
    setVerdict(null);
  }, [task]);

  const itemMap = Object.fromEntries((task.items || []).map((it) => [it.id, it.text]));

  const move = (idx, dir) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    const copy = [...order];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setOrder(copy);
    setVerdict(null);
  };

  const handleVerify = () => {
    const passed =
      order.length === task.correctOrder.length &&
      order.every((id, i) => id === task.correctOrder[i]);
    setVerdict({ passed });
    if (passed) onPass?.();
  };

  return (
    <div className="space-y-4">
      <p className="text-sm m-0 leading-relaxed">{task.prompt}</p>

      <div className="space-y-2">
        {order.map((id, idx) => (
          <div
            key={id}
            className="p-3 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
          >
            <div className="flex items-baseline gap-3 min-w-0 text-xs sm:text-sm">
              <span className="font-mono text-xs text-[var(--text-muted)] w-5 shrink-0">
                {idx + 1}.
              </span>
              <span className="leading-relaxed">{itemMap[id]}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                aria-label="Geser ke atas"
                className="btn-outline w-7 h-7 flex items-center justify-center disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === order.length - 1}
                onClick={() => move(idx, 1)}
                aria-label="Geser ke bawah"
                className="btn-outline w-7 h-7 flex items-center justify-center disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleVerify}
          className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <ShieldCheck className="w-3.5 h-3.5" /> Periksa Urutan
        </button>
        <button
          type="button"
          onClick={() => {
            setOrder(task.initialOrder || []);
            setVerdict(null);
          }}
          className="btn-outline px-3 py-2 text-xs inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" /> Acak ulang
        </button>
      </div>

      <ProgressiveHints hints={task.hints} explanation={task.explanation} examMode={examMode} />

      {verdict && (
        <div
          className={`p-3 rounded-md border text-xs space-y-1 ${
            verdict.passed
              ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
              : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
          }`}
        >
          <div className="font-semibold flex items-center gap-1.5">
            {verdict.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            <span>
              {verdict.passed
                ? 'Urutan tepat.'
                : 'Urutan belum pas — coba geser kembali langkah yang masih tertukar.'}
            </span>
          </div>
          {verdict.passed && task.explanation && (
            <div className="text-[var(--text-primary)]">{task.explanation}</div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// UNIFIED DISPATCHER
// =========================================================================
export function InteractiveTaskWidget({ task, examMode = false, onPass }) {
  if (!task) return null;
  if (task.type === 'sql_query') {
    return <SqlQueryTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'sql_ddl') {
    return <SqlDdlTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'erd_builder') {
    return <ErdBuilderTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'norm_decompose') {
    return <NormDecomposeTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'php_code') {
    return <PhpCodeTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'security_audit') {
    return <SecurityAuditTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'web_code') {
    return <WebCodeTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'js_code') {
    return <JsCodeTask task={task} examMode={examMode} onPass={onPass} />;
  }
  if (task.type === 'parsons_order') {
    return <ParsonsOrderTask task={task} examMode={examMode} onPass={onPass} />;
  }
  return null;
}
