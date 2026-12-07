import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Layers,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { FD_TEST_DATASETS, NORMALIZATION_WORKFLOWS } from '../../data/normalizationCases';
import { DataTable } from '../Course/VisualBlocks';

function evaluateFD(dataset, determinants, dependent) {
  if (!determinants.length || !dependent) return null;

  // Check trivial
  if (determinants.includes(dependent)) {
    return {
      valid: true,
      kind: 'Dependensi Trivial',
      severity: 'info',
      conflictRows: [],
      message: `${dependent} sudah menjadi bagian dari sisi kiri (${determinants.join(', ')}). Dependensi trivial selalu benar dan diabaikan dalam normalisasi.`,
    };
  }

  // Search for counter-example in rows
  const seen = new Map();
  for (let i = 0; i < dataset.rows.length; i++) {
    const row = dataset.rows[i];
    const key = determinants.map((c) => String(row[c])).join('||');
    const val = String(row[dependent]);
    if (seen.has(key)) {
      const first = seen.get(key);
      if (first.val !== val) {
        return {
          valid: false,
          kind: 'BUKAN Dependensi Fungsional (Palsu)',
          severity: 'danger',
          conflictRows: [first.idx, i],
          message: `Counter-example ditemukan pada Baris #${first.idx + 1} dan Baris #${i + 1}: keduanya punya ${determinants.join(' + ')} = "${key.replace(/\|\|/g, ', ')}", tetapi nilai ${dependent} berbeda ("${first.val}" vs "${val}")!`,
        };
      }
    } else {
      seen.set(key, { val, idx: i });
    }
  }

  // Classify valid FD relative to PK
  const pkSet = new Set(dataset.pk);
  const detSet = new Set(determinants);
  const isFullPk = dataset.pk.every((k) => detSet.has(k));
  const isProperSubsetOfPk =
    dataset.pk.length > 1 &&
    determinants.every((d) => pkSet.has(d)) &&
    determinants.length < dataset.pk.length;
  const hasNonKeyDet = determinants.some((d) => !pkSet.has(d));

  if (isFullPk) {
    return {
      valid: true,
      kind: 'Dependensi Penuh (Sah — Lolos 2NF)',
      severity: 'success',
      conflictRows: [],
      message: `Konsisten di seluruh data! ${dependent} bergantung pada seluruh Primary Key (${dataset.pk.join(', ')}).`,
    };
  }

  if (isProperSubsetOfPk && !pkSet.has(dependent)) {
    return {
      valid: true,
      kind: 'Dependensi Sebagian → PELANGGARAN 2NF!',
      severity: 'warning',
      conflictRows: [],
      message: `${dependent} hanya bergantung pada sebagian dari PK gabungan (${determinants.join(', ')} ⊂ {${dataset.pk.join(', ')}}). Harus dipindahkan ke tabel tersendiri sesuai determinannya!`,
    };
  }

  if (hasNonKeyDet && !pkSet.has(dependent)) {
    return {
      valid: true,
      kind: 'Dependensi Transitif → PELANGGARAN 3NF!',
      severity: 'warning',
      conflictRows: [],
      message: `${determinants.join(', ')} bukan Primary Key tabel ini, namun menentukan kolom non-kunci ${dependent}. Ini adalah ketergantungan transitif — pisahkan ke tabel baru ber-PK ${determinants.join(', ')}!`,
    };
  }

  return {
    valid: true,
    kind: 'Konsisten pada Data Uji',
    severity: 'info',
    conflictRows: [],
    message: `Tidak ditemukan counter-example pada data sampel ini. Ingat catatan Slide P20: selalu verifikasi juga dengan aturan bisnis dunia nyata!`,
  };
}

export function DependencyNormLab({ onCompleteLab }) {
  const [subTab, setSubTab] = useState('fd');

  // Tab 1: FD Tester
  const [dsIdx, setDsIdx] = useState(0);
  const dataset = FD_TEST_DATASETS[dsIdx];
  const [determinants, setDeterminants] = useState([dataset.columns[0]]);
  const [dependent, setDependent] = useState(dataset.columns[1]);

  // Tab 2: Normalization Stepper
  const [wfIdx, setWfIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [pickedChoice, setPickedChoice] = useState(null);

  const workflow = NORMALIZATION_WORKFLOWS[wfIdx];
  const currentStage = workflow.stages[stageIdx];

  const fdResult = useMemo(
    () => evaluateFD(dataset, determinants, dependent),
    [dataset, determinants, dependent]
  );

  const switchDataset = (idx) => {
    setDsIdx(idx);
    const next = FD_TEST_DATASETS[idx];
    setDeterminants([next.columns[0]]);
    setDependent(next.columns[1]);
  };

  const toggleDet = (col) => {
    setDeterminants((prev) =>
      prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col]
    );
    onCompleteLab?.('fd_tester');
  };

  const applyGuidedCheck = (chk) => {
    setDeterminants(chk.det);
    setDependent(chk.dep);
    onCompleteLab?.('fd_tester');
  };

  const handleChoice = (idx) => {
    setPickedChoice(idx);
    if (currentStage.choices?.[idx]?.correct) {
      onCompleteLab?.('norm_stepper');
    }
  };

  const advanceStage = () => {
    if (stageIdx < workflow.stages.length - 1) {
      setStageIdx((s) => s + 1);
      setPickedChoice(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('fd')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
            subTab === 'fd' ? 'btn-primary' : 'btn-outline'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          Penguji Dependensi Fungsional (A → B)
        </button>
        <button
          type="button"
          onClick={() => setSubTab('stepper')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
            subTab === 'stepper' ? 'btn-primary' : 'btn-outline'
          }`}
        >
          <Layers className="w-4 h-4" />
          Workbench Normalisasi (UNF → 1NF → 2NF → 3NF)
        </button>
      </div>

      {/* TAB 1: FD TESTER */}
      {subTab === 'fd' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 space-y-4">
            <div className="card-surface p-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                {FD_TEST_DATASETS.map((d, idx) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => switchDataset(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                      idx === dsIdx
                        ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                        : 'btn-outline'
                    }`}
                  >
                    {d.title}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold m-0">{dataset.title}</h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)] font-bold">
                    PK = ({dataset.pk.join(', ')})
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] m-0 mt-1">{dataset.description}</p>
              </div>

              <DataTable
                caption="Data Tabel Uji (baris merah = counter-example yang menggugurkan A → B)"
                headers={['#', ...dataset.columns]}
                highlightCols={[...determinants, dependent]}
                rows={dataset.rows.map((r, i) => [i + 1, ...dataset.columns.map((c) => r[c])])}
                rowClassName={(_, rIdx) =>
                  fdResult?.conflictRows?.includes(rIdx)
                    ? '!bg-rose-500/20 font-bold'
                    : ''
                }
              />

              {/* Interactive A -> B builder */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="card-surface-alt p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
                    1. Pilih Determinant (Sisi Kiri A — boleh multi-kolom):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dataset.columns.map((col) => {
                      const active = determinants.includes(col);
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => toggleDet(col)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer border ${
                            active
                              ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                          }`}
                        >
                          {col}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="card-surface-alt p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
                    2. Pilih Dependent (Sisi Kanan B):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dataset.columns.map((col) => {
                      const active = dependent === col;
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => {
                            setDependent(col);
                            onCompleteLab?.('fd_tester');
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer border ${
                            active
                              ? 'bg-[var(--uii-gold)] text-[#0c1a38] border-[#d9a300]'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                          }`}
                        >
                          {col}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Diagnosis & Guided Checks */}
          <div className="xl:col-span-5 space-y-4">
            <div className="card-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold m-0">Hasil Pengujian Formal</h3>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                  {determinants.length ? determinants.join(' + ') : '?'} → {dependent || '?'}
                </span>
              </div>

              {fdResult ? (
                <div
                  className={`p-4 rounded-xl border space-y-2 ${
                    fdResult.severity === 'danger'
                      ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                      : fdResult.severity === 'warning'
                        ? 'bg-[var(--uii-gold-soft)] border-[var(--uii-gold)] text-[var(--uii-gold-text)]'
                        : fdResult.severity === 'success'
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                          : 'bg-[var(--info-bg)] border-[var(--info-border)] text-[var(--info-text)]'
                  }`}
                >
                  <div className="font-bold text-sm flex items-center gap-2">
                    {fdResult.valid ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{fdResult.kind}</span>
                  </div>
                  <p className="text-xs m-0 text-[var(--text-primary)] leading-relaxed">
                    {fdResult.message}
                  </p>
                </div>
              ) : (
                <div className="text-xs text-[var(--text-muted)]">
                  Pilih minimal 1 kolom Determinant (A) dan 1 kolom Dependent (B).
                </div>
              )}

              {/* Guided one-click checks */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--uii-gold)]" />
                  Uji Cepat Penting untuk Ujian (Klik untuk Simulasi):
                </div>
                {dataset.guidedChecks.map((chk, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => applyGuidedCheck(chk)}
                    className="w-full text-left p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] hover:border-[var(--uii-gold)] cursor-pointer transition space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold">
                        {chk.det.join(' + ')} → {chk.dep}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          chk.expectedValid
                            ? 'bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]'
                            : 'bg-[var(--danger-bg)] text-[var(--danger-text)]'
                        }`}
                      >
                        {chk.classification}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] m-0">{chk.note}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NORMALIZATION STEPPER */}
      {subTab === 'stepper' && (
        <div className="card-surface p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {NORMALIZATION_WORKFLOWS.map((w, idx) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setWfIdx(idx);
                    setStageIdx(0);
                    setPickedChoice(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border ${
                    idx === wfIdx
                      ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                      : 'btn-outline'
                  }`}
                >
                  {w.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setStageIdx(0);
                setPickedChoice(null);
              }}
              className="btn-outline px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Ulangi dari UNF
            </button>
          </div>

          {/* Stage progress pills */}
          <div className="flex flex-wrap items-center gap-2">
            {workflow.stages.map((st, idx) => (
              <div key={st.stage} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (idx <= stageIdx) {
                      setStageIdx(idx);
                      setPickedChoice(null);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                    idx === stageIdx
                      ? 'bg-[var(--uii-gold)] text-[#0c1a38] border-[#d9a300]'
                      : idx < stageIdx
                        ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)] cursor-pointer'
                        : 'bg-[var(--bg-surface-alt)] text-[var(--text-muted)] border-[var(--border-subtle)] cursor-not-allowed'
                  }`}
                >
                  {idx < stageIdx ? '✓ ' : `${idx + 1}. `}
                  {st.stage}
                </button>
                {idx < workflow.stages.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
                )}
              </div>
            ))}
          </div>

          {/* Current stage details */}
          <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold m-0">{currentStage.stage}</h3>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  currentStage.done
                    ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                    : 'bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]'
                }`}
              >
                {currentStage.badge}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] m-0">{currentStage.problem}</p>
          </div>

          {/* Tables in current stage */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {currentStage.tables.map((t) => (
              <div key={t.name} className="space-y-1">
                <DataTable
                  caption={`Tabel: ${t.name}   |   PK: ${t.pk}`}
                  headers={t.columns}
                  rows={t.rows}
                  highlightCols={t.highlightCols || []}
                />
              </div>
            ))}
          </div>

          {/* Decision step */}
          {!currentStage.done && currentStage.choices && (
            <div className="p-4 rounded-xl border-2 border-[var(--uii-navy-bright)]/40 bg-[var(--bg-surface)] space-y-3">
              <div className="text-sm font-bold">{currentStage.actionPrompt}</div>
              <div className="space-y-2">
                {currentStage.choices.map((ch, idx) => {
                  const chosen = pickedChoice === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoice(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                        chosen
                          ? ch.correct
                            ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                            : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                          : 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>

              {pickedChoice !== null && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs m-0 flex-1 text-[var(--text-primary)]">
                    <strong>Penjelasan:</strong> {currentStage.choices[pickedChoice].feedback}
                  </p>
                  {currentStage.choices[pickedChoice].correct && (
                    <button
                      type="button"
                      onClick={advanceStage}
                      className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                    >
                      Lanjut ke Tahap Berikutnya <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {currentStage.done && (
            <div className="p-4 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              Selamat! Skema sudah ternormalisasi bersih ke 3NF dan siap diimplementasikan dengan SQL DDL.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
