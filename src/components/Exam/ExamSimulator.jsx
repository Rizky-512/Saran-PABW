import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Filter,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { EXAM_BANK, EXAM_TOPICS } from '../../data/examBank';
import { CrowsFootSvg, DataTable, SqlCodeBlock } from '../Course/VisualBlocks';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamSimulator({ examHistory = [], onRecordResult }) {
  const [phase, setPhase] = useState('setup'); // 'setup' | 'running' | 'result'
  const [mode, setMode] = useState('practice'); // 'practice' | 'timed'
  const [topicFilter, setTopicFilter] = useState('all');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);

  const filteredPool = useMemo(() => {
    if (topicFilter === 'all') return EXAM_BANK;
    return EXAM_BANK.filter((q) => q.topic === topicFilter);
  }, [topicFilter]);

  // Countdown for timed tryout
  useEffect(() => {
    if (phase !== 'running' || mode !== 'timed') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, secondsLeft]);

  const startExam = (chosenMode) => {
    const pool = chosenMode === 'timed' ? [...EXAM_BANK] : [...filteredPool];
    setMode(chosenMode);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(25 * 60);
    setPhase('running');
  };

  const finishExam = () => {
    const byTopic = {};
    let correct = 0;

    questions.forEach((q) => {
      if (!byTopic[q.topic]) byTopic[q.topic] = { correct: 0, total: 0 };
      byTopic[q.topic].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        byTopic[q.topic].correct += 1;
      }
    });

    const score = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    onRecordResult?.({
      date: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      mode,
      topic: topicFilter,
      correct,
      total: questions.length,
      score,
      byTopic,
    });
    setPhase('result');
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-5">
        <div className="card-surface p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold m-0">Simulator Ujian CPMK 3 (P22)</h2>
              <p className="text-sm text-[var(--text-secondary)] m-0 mt-1">
                Bank soal terintegrasi mencakup seluruh indikator CPMK 3: ERD Crow’s Foot ↔ Tabel, Dependensi &amp; 1NF/2NF/3NF/BCNF, Pemetaan Skema &amp; DDL, serta SQL Query dua arah.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
              Total {EXAM_BANK.length} Soal Berbasis Slide UII
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mode 1: Practice by Topic */}
            <div className="card-surface-alt p-5 space-y-4">
              <div className="flex items-center gap-2 font-bold text-base">
                <Filter className="w-5 h-5 text-[var(--uii-navy-bright)]" />
                Mode Latihan Per Topik (Feedback Langsung)
              </div>
              <p className="text-xs text-[var(--text-secondary)] m-0">
                Cocok untuk mengasah topik yang masih lemah. Setiap jawaban langsung menampilkan kunci dan pembahasan lengkap.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setTopicFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                    topicFilter === 'all'
                      ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                      : 'btn-outline'
                  }`}
                >
                  Semua ({EXAM_BANK.length})
                </button>
                {Object.values(EXAM_TOPICS).map((t) => {
                  const count = EXAM_BANK.filter((q) => q.topic === t.id).length;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTopicFilter(t.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                        topicFilter === t.id
                          ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                          : 'btn-outline'
                      }`}
                    >
                      {t.short} ({count})
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => startExam('practice')}
                className="btn-primary w-full py-2.5 px-4 rounded-xl text-xs inline-flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" /> Mulai Latihan ({filteredPool.length} Soal)
              </button>
            </div>

            {/* Mode 2: Full Timed Tryout */}
            <div className="card-surface-alt p-5 space-y-4 border-2 border-[var(--uii-gold)]/50">
              <div className="flex items-center gap-2 font-bold text-base">
                <Clock className="w-5 h-5 text-[var(--uii-gold)]" />
                Mode Tryout Ujian CPMK 3 (25 Menit)
              </div>
              <p className="text-xs text-[var(--text-secondary)] m-0">
                Simulasi suasana ujian sungguhan: seluruh {EXAM_BANK.length} soal gabungan dikerjakan berwaktu, lalu sistem menganalisis skor dan kelemahan per indikator!
              </p>
              <ul className="m-0 pl-5 text-xs text-[var(--text-secondary)] space-y-1">
                <li>Diagram Crow’s Foot &amp; skema relasional</li>
                <li>Diagnosis Dependensi, 1NF–3NF, BCNF, &amp; Denormalisasi</li>
                <li>Prediksi Output Query &amp; Pemilihan Query SQL</li>
              </ul>
              <button
                type="button"
                onClick={() => startExam('timed')}
                className="btn-gold w-full py-2.5 px-4 rounded-xl text-xs inline-flex items-center justify-center gap-2"
              >
                <Target className="w-4 h-4" /> Mulai Tryout Penuh ({EXAM_BANK.length} Soal · 25 Menit)
              </button>
            </div>
          </div>

          {/* Past attempts */}
          {examHistory.length > 0 && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                Riwayat Percobaan Terakhir
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {examHistory.slice(0, 6).map((h, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold">
                        {h.mode === 'timed' ? 'Tryout CPMK 3' : 'Latihan Topik'}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">{h.date}</div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-base font-extrabold ${
                          h.score >= 75 ? 'text-emerald-500' : 'text-amber-500'
                        }`}
                      >
                        {h.score}%
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {h.correct}/{h.total}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = questions[currentIdx];
    const picked = answers[q.id];
    const answeredCount = Object.keys(answers).length;
    const showImmediate = mode === 'practice' && picked !== undefined;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 card-surface p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-[var(--uii-navy)] text-white font-mono font-bold">
                Soal {currentIdx + 1} / {questions.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] font-semibold">
                {EXAM_TOPICS[q.topic]?.label}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)] font-bold">
                {q.difficulty}
              </span>
            </div>
            {mode === 'timed' && (
              <div className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold px-3 py-1 rounded-lg bg-[var(--danger-bg)] text-[var(--danger-text)]">
                <Clock className="w-4 h-4" />
                {formatTime(secondsLeft)}
              </div>
            )}
          </div>

          {q.crowsFootDiagram && (
            <div className="p-3 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
              <CrowsFootSvg {...q.crowsFootDiagram} compact />
            </div>
          )}

          {q.tablePreview && (
            <DataTable headers={q.tablePreview.headers} rows={q.tablePreview.rows} />
          )}

          {q.sql && <SqlCodeBlock title="Cuplikan SQL" code={q.sql} />}

          <p className="text-sm sm:text-base font-bold leading-relaxed m-0">{q.question}</p>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selected = picked === idx;
              const isCorrect = idx === q.correctIndex;
              let cls =
                'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]';
              if (showImmediate) {
                if (isCorrect) {
                  cls =
                    'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                } else if (selected) {
                  cls = 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]';
                }
              } else if (selected) {
                cls = 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)] font-semibold';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${cls}`}
                >
                  <span className="font-mono font-bold mr-2">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {showImmediate && (
            <div className="p-4 rounded-xl bg-[var(--info-bg)] border border-[var(--info-border)] text-xs sm:text-sm space-y-1">
              <div className="font-bold text-[var(--info-text)]">
                {picked === q.correctIndex ? '✓ Jawaban Benar!' : '✗ Kurang Tepat — Pembahasan:'}
              </div>
              <p className="m-0 leading-relaxed text-[var(--text-primary)]">{q.explanation}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
              className="btn-outline px-4 py-2 rounded-xl text-xs disabled:opacity-40"
            >
              ← Sebelumnya
            </button>
            <div className="flex items-center gap-2">
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="btn-primary px-4 py-2 rounded-xl text-xs"
                >
                  Soal Berikutnya →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishExam}
                  className="btn-gold px-5 py-2 rounded-xl text-xs"
                >
                  Selesai &amp; Lihat Skor
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Question Navigator */}
        <div className="lg:col-span-4 card-surface p-4 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold">Navigasi Nomor Soal</span>
            <span className="text-[var(--text-muted)]">
              Terjawab: {answeredCount}/{questions.length}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((item, idx) => {
              const ans = answers[item.id];
              const isCurr = idx === currentIdx;
              let color = 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)]';
              if (mode === 'practice' && ans !== undefined) {
                color =
                  ans === item.correctIndex
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 text-white border-rose-600';
              } else if (ans !== undefined) {
                color = 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]';
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`py-2 rounded-lg text-xs font-mono font-bold border cursor-pointer ${color} ${
                    isCurr ? 'ring-2 ring-[var(--uii-gold)]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={finishExam}
            className="btn-gold w-full py-2.5 rounded-xl text-xs"
          >
            Kumpulkan &amp; Nilai Sekarang
          </button>
        </div>
      </div>
    );
  }

  // RESULT PHASE
  let totalCorrect = 0;
  const byTopic = {};
  questions.forEach((q) => {
    if (!byTopic[q.topic]) byTopic[q.topic] = { correct: 0, total: 0 };
    byTopic[q.topic].total += 1;
    if (answers[q.id] === q.correctIndex) {
      totalCorrect += 1;
      byTopic[q.topic].correct += 1;
    }
  });
  const score = questions.length ? Math.round((totalCorrect / questions.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="card-surface p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[var(--uii-navy)] text-[var(--uii-gold)] flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold m-0">
                Skor Akhir: {score}% ({totalCorrect}/{questions.length} Benar)
              </h2>
              <p className="text-xs text-[var(--text-secondary)] m-0 mt-0.5">
                {score >= 80
                  ? 'Luar biasa! Pemahaman CPMK 3 Anda sudah sangat matang untuk ujian P22.'
                  : score >= 60
                    ? 'Cukup baik! Fokus ulangi indikator yang masih di bawah 75% di bawah ini.'
                    : 'Masih perlu penguatan — gunakan pembahasan di bawah & ulangi Lab Interaktif terkait.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="btn-primary px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Kembali ke Menu Ujian
          </button>
        </div>

        {/* Topic Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {Object.entries(byTopic).map(([tKey, stat]) => {
            const pct = Math.round((stat.correct / stat.total) * 100);
            return (
              <div key={tKey} className="card-surface-alt p-3.5 space-y-1.5">
                <div className="text-xs font-bold">{EXAM_TOPICS[tKey]?.short}</div>
                <div className="text-lg font-extrabold">{pct}%</div>
                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {stat.correct} / {stat.total} benar
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Review */}
      <div className="space-y-3">
        <h3 className="text-base font-bold m-0">Pembahasan Lengkap Setiap Soal</h3>
        {questions.map((q, idx) => {
          const userPick = answers[q.id];
          const ok = userPick === q.correctIndex;
          return (
            <div
              key={q.id}
              className={`card-surface p-4 border-l-4 space-y-2 ${
                ok ? 'border-l-emerald-500' : 'border-l-rose-500'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-sm font-bold">
                  #{idx + 1}. {q.question}
                </div>
                {ok ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </div>
              <div className="text-xs space-y-1">
                <div>
                  <strong>Jawaban Anda:</strong>{' '}
                  {userPick !== undefined ? q.options[userPick] : '(Tidak dijawab)'}
                </div>
                {!ok && (
                  <div className="text-[var(--success-text)]">
                    <strong>Kunci Benar:</strong> {q.options[q.correctIndex]}
                  </div>
                )}
                <div className="text-[var(--text-secondary)] pt-1">
                  <strong>Pembahasan:</strong> {q.explanation}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
