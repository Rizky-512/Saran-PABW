import { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, RotateCcw, Sparkles } from 'lucide-react';
import { PIPELINE_SCENARIOS } from '../../data/sqlChallenges';
import { SqlCodeBlock } from '../Course/VisualBlocks';

const ROW_STYLES = {
  keep: '',
  drop: 'opacity-45 line-through bg-rose-500/10',
  'group-1': 'bg-amber-500/15',
  'group-2': 'bg-sky-500/15',
  'group-3': 'bg-emerald-500/15',
  'group-4': 'bg-violet-500/15',
  'group-5': 'bg-pink-500/15',
  final: 'bg-emerald-500/15 font-semibold',
};

export function QueryPipelineLab({ onCompleteLab }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const scenario = PIPELINE_SCENARIOS[scenarioIdx];
  const step = scenario.steps[stepIdx];

  const selectStep = (idx) => {
    setStepIdx(idx);
    if (idx === scenario.steps.length - 1) {
      onCompleteLab?.('pipeline');
    }
  };

  return (
    <div className="space-y-5">
      <div className="card-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold m-0">Visualisasi Urutan Eksekusi Query SQL</h3>
            <p className="text-xs text-[var(--text-secondary)] m-0 mt-0.5">
              Urutan penulisan SQL ≠ urutan pengerjaan DBMS. Klik setiap tahap untuk melihat baris mana yang lolos, dikelompokkan, atau dibuang!
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PIPELINE_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setStepIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                  idx === scenarioIdx
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'btn-outline'
                }`}
              >
                Skenario {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Query block */}
        <SqlCodeBlock title={scenario.title} code={scenario.query} />

        {/* Step pipeline bar */}
        <div className="flex flex-wrap items-center gap-2">
          {scenario.steps.map((st, idx) => (
            <button
              key={st.clause}
              type="button"
              onClick={() => selectStep(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer border transition ${
                idx === stepIdx
                  ? 'bg-[var(--uii-gold)] text-[#0c1a38] border-[#d9a300] shadow-sm'
                  : idx < stepIdx
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
              }`}
            >
              {st.clause}
            </button>
          ))}
        </div>

        {/* Active step explanation + live data table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-[var(--info-bg)] border border-[var(--info-border)] space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wide text-[var(--info-text)] flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5" /> Tahap Aktif: {step.clause}
              </div>
              <p className="text-sm font-semibold m-0 text-[var(--text-primary)]">{step.summary}</p>
              <p className="text-xs m-0 text-[var(--text-secondary)] leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 inline mr-1 text-[var(--uii-gold)]" />
                {step.note}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => selectStep(stepIdx - 1)}
                className="btn-outline px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Sebelumnya
              </button>
              <button
                type="button"
                disabled={stepIdx === scenario.steps.length - 1}
                onClick={() => selectStep(stepIdx + 1)}
                className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 disabled:opacity-40"
              >
                Tahap Berikutnya <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setStepIdx(0)}
                className="btn-outline px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1"
                title="Ulangi dari tahap 1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div tabIndex={0} role="region" aria-label={`Tabel hasil tahap ${step.clause}`} className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    {step.columns.map((c) => (
                      <th key={c}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {step.rows.map((r, rIdx) => (
                    <tr key={rIdx} className={ROW_STYLES[r.status] || ''}>
                      {r.values.map((v, cIdx) => (
                        <td key={cIdx}>
                          {v === null ? <span className="null-pill">NULL</span> : String(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
