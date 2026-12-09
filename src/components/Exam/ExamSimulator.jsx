import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { CrowsFootSvg, DataTable, SqlCodeBlock } from '../Course/VisualBlocks';
import { TRACK_VISUALS } from '../Layout/trackTheme';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamSimulator({ activeTrack, onSelectTrack, examHistory = [], onRecordResult }) {
  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const { examBank: bank, examTopics: topics, timedMinutes } = track;
  const trackVis = TRACK_VISUALS[track.id] || TRACK_VISUALS.cpmk3;
  const TrackIcon = trackVis.icon;

  const [phase, setPhase] = useState('setup');
  const [mode, setMode] = useState('practice');
  const [topicFilter, setTopicFilter] = useState('all');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(timedMinutes * 60);

  useEffect(() => {
    setPhase('setup');
    setTopicFilter('all');
  }, [activeTrack]);

  const filteredPool = useMemo(() => {
    if (topicFilter === 'all') return bank;
    return bank.filter((q) => q.topic === topicFilter);
  }, [bank, topicFilter]);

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
    const pool = chosenMode === 'timed' ? [...bank] : [...filteredPool];
    setMode(chosenMode);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(timedMinutes * 60);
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
      track: activeTrack,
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
      <div className="max-w-[960px] mx-auto space-y-6 pb-8">
        <div className="card-surface overflow-hidden">
          <div className="h-1.5 w-full" style={{ backgroundColor: trackVis.accent }} />
          <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
                style={{ backgroundColor: trackVis.accent }}
              >
                <TrackIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Tryout &amp; Simulasi Ujian · {track.tabCode}
                </div>
                <h1 className="font-serif-editorial text-xl sm:text-[24px] font-bold m-0 mt-0.5 leading-snug">
                  Tryout {track.shortCode} — {track.name}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0 mt-1">
                  {bank.length} soal latihan &amp; simulasi ujian berbasis materi kuliah PABW ({track.tabCode}).
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
              {TRACK_LIST.map((t) => {
                const tVis = TRACK_VISUALS[t.id] || TRACK_VISUALS.cpmk3;
                const isActive = activeTrack === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTrack(t.id)}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer font-semibold transition inline-flex items-center gap-1.5 ${
                      isActive ? 'text-white shadow-xs' : 'btn-outline'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: tVis.accent, borderColor: tVis.accent }
                        : undefined
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: isActive ? '#ffffff' : tVis.accent }}
                    />
                    {t.shortCode} ({t.examBank.length})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card-surface overflow-hidden flex flex-col justify-between">
            <div>
              <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Mode 1 · Bebas Waktu
                </span>
                <span className="font-mono font-semibold" style={{ color: trackVis.accent }}>
                  {filteredPool.length} Soal
                </span>
              </div>
              <div className="p-5 space-y-3.5">
                <div>
                  <h2 className="font-serif-editorial text-lg font-bold m-0">
                    Latihan Per Topik (Pembahasan Langsung)
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] m-0 mt-1 leading-relaxed">
                    Tanpa batas waktu. Setiap pilihan langsung menampilkan kunci dan penjelasannya.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTopicFilter('all')}
                    className={`px-2.5 py-1 rounded-md text-xs cursor-pointer border font-medium transition ${
                      topicFilter === 'all' ? 'text-white' : 'btn-outline'
                    }`}
                    style={
                      topicFilter === 'all'
                        ? { backgroundColor: trackVis.accent, borderColor: trackVis.accent }
                        : undefined
                    }
                  >
                    Semua ({bank.length})
                  </button>
                  {Object.values(topics).map((t) => {
                    const count = bank.filter((q) => q.topic === t.id).length;
                    const active = topicFilter === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTopicFilter(t.id)}
                        className={`px-2.5 py-1 rounded-md text-xs cursor-pointer border font-medium transition ${
                          active ? 'text-white' : 'btn-outline'
                        }`}
                        style={
                          active
                            ? { backgroundColor: trackVis.accent, borderColor: trackVis.accent }
                            : undefined
                        }
                      >
                        {t.short} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => startExam('practice')}
                className="btn-outline w-full py-2.5 px-4 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> Mulai Latihan ({filteredPool.length} Soal)
              </button>
            </div>
          </div>

          <div className="card-surface overflow-hidden flex flex-col justify-between">
            <div>
              <div
                className="px-5 py-3 text-white flex items-center justify-between text-xs"
                style={{ backgroundColor: trackVis.accent }}
              >
                <span className="font-mono font-semibold uppercase tracking-wider text-white/90">
                  Mode 2 · Simulasi Penuh
                </span>
                <span className="font-mono font-semibold">
                  {bank.length} Soal · {timedMinutes}m
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h2 className="font-serif-editorial text-lg font-bold m-0">
                  Simulasi Ujian ({timedMinutes} Menit)
                </h2>
                <p className="text-xs text-[var(--text-secondary)] m-0 mt-1 leading-relaxed">
                  Seluruh {bank.length} soal dikerjakan sekaligus dengan pengatur waktu. Pembahasan dan analisis per topik ditampilkan setelah dikumpulkan.
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => startExam('timed')}
                className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold text-white cursor-pointer transition hover:brightness-110 active:scale-[0.99] inline-flex items-center justify-center gap-1.5 shadow-xs"
                style={{ backgroundColor: trackVis.accent }}
              >
                <Clock className="w-3.5 h-3.5" /> Mulai Simulasi ({bank.length} Soal · {timedMinutes} Menit)
              </button>
            </div>
          </div>
        </div>

        {examHistory.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <div className="text-xs font-mono text-[var(--text-muted)] uppercase">Riwayat Terakhir</div>
            <div className="card-surface divide-y divide-[var(--border-subtle)]">
              {examHistory.slice(0, 6).map((h, i) => (
                <div key={i} className="px-4 py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {(h.track || 'cpmk3').toUpperCase()}
                    </span>
                    <span className="font-medium">
                      {h.mode === 'timed' ? 'Simulasi Ujian' : 'Latihan Topik'}
                    </span>
                    <span className="text-[var(--text-muted)]">{h.date}</span>
                  </div>
                  <div className="font-mono font-semibold">
                    <span className={h.score >= 75 ? 'text-emerald-600' : 'text-[var(--uii-gold-text)]'}>
                      {h.score}%
                    </span>{' '}
                    <span className="text-[var(--text-muted)] font-normal">
                      ({h.correct}/{h.total})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'running') {
    const q = questions[currentIdx];
    const picked = answers[q.id];
    const answeredCount = Object.keys(answers).length;
    const showImmediate = mode === 'practice' && picked !== undefined;
    const codeLabel = activeTrack === 'cpmk4' ? 'PHP' : activeTrack === 'cpmk1b' ? 'JavaScript' : 'Kode';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 card-surface p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)] text-xs">
            <div className="flex items-center gap-2.5 font-mono">
              <span className="font-semibold text-[var(--text-primary)]">
                Soal {currentIdx + 1}/{questions.length}
              </span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--text-secondary)] font-sans">{topics[q.topic]?.label}</span>
              <span className="text-[var(--text-muted)]">({q.difficulty})</span>
            </div>
            {mode === 'timed' && (
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[var(--danger-bg)] text-[var(--danger-text)]">
                <Clock className="w-3.5 h-3.5" />
                {formatTime(secondsLeft)}
              </div>
            )}
          </div>

          {q.crowsFootDiagram && (
            <div className="p-3 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
              <CrowsFootSvg {...q.crowsFootDiagram} compact />
            </div>
          )}

          {q.tablePreview && <DataTable headers={q.tablePreview.headers} rows={q.tablePreview.rows} />}
          {q.sql && <SqlCodeBlock title="SQL" code={q.sql} />}
          {q.code && <SqlCodeBlock title={codeLabel} code={q.code} />}

          <p className="text-sm sm:text-[15px] font-medium leading-relaxed m-0">{q.question}</p>

          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const selected = picked === idx;
              const isCorrect = idx === q.correctIndex;
              let cls = 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]';
              if (showImmediate) {
                if (isCorrect) {
                  cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-medium';
                } else if (selected) {
                  cls = 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]';
                }
              } else if (selected) {
                cls = 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)] font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left p-3.5 rounded-md border text-xs sm:text-sm cursor-pointer transition ${cls}`}
                >
                  <span className="font-mono font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {showImmediate && (
            <div className="p-3.5 rounded-md bg-[var(--bg-surface-alt)] border-l-2 border-l-[var(--uii-navy)] text-xs sm:text-sm space-y-1">
              <div className="font-semibold">
                {picked === q.correctIndex ? 'Benar.' : 'Belum tepat — pembahasannya:'}
              </div>
              <p className="m-0 leading-relaxed text-[var(--text-secondary)]">{q.explanation}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
              className="btn-outline px-3.5 py-2 text-xs disabled:opacity-40"
            >
              ← Sebelumnya
            </button>
            <div className="flex items-center gap-2">
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  Berikutnya →
                </button>
              ) : (
                <button type="button" onClick={finishExam} className="btn-primary px-4 py-2 text-xs">
                  Selesai &amp; Lihat Skor
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 card-surface p-4 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Nomor Soal</span>
            <span className="font-mono text-[var(--text-muted)]">
              {answeredCount}/{questions.length} dijawab
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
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
                  className={`py-1.5 rounded text-xs font-mono border cursor-pointer ${color} ${
                    isCurr ? 'ring-2 ring-[var(--uii-gold)]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={finishExam} className="btn-primary w-full py-2 text-xs">
            Kumpulkan Sekarang
          </button>
        </div>
      </div>
    );
  }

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
    <div className="max-w-[920px] mx-auto space-y-6 pb-8">
      <div className="card-surface p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="font-mono text-xs text-[var(--text-muted)]">Hasil {track.shortCode}</div>
            <h2 className="font-serif-editorial text-2xl font-semibold m-0 mt-0.5">
              Skor {score}% ({totalCorrect} dari {questions.length} benar)
            </h2>
            <p className="text-xs text-[var(--text-secondary)] m-0 mt-1">
              {score >= 80
                ? 'Hasil bagus — sebagian besar materi sudah dikuasai.'
                : score >= 60
                  ? 'Cukup baik. Cek lagi indikator yang masih di bawah 75% di bawah ini.'
                  : 'Perlu pengulangan di beberapa topik — baca pembahasan di bawah lalu coba ulang lab terkait.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Kembali ke menu tryout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(byTopic).map(([tKey, stat]) => {
            const pct = Math.round((stat.correct / stat.total) * 100);
            return (
              <div key={tKey} className="p-3.5 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-1.5">
                <div className="text-xs font-medium">{topics[tKey]?.short}</div>
                <div className="font-mono text-lg font-semibold">{pct}%</div>
                <div className="h-[3px] bg-[var(--border-subtle)] overflow-hidden rounded-full">
                  <div
                    className={`h-full ${
                      pct >= 75 ? 'bg-emerald-600' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                  {stat.correct}/{stat.total} benar
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-serif-editorial text-lg font-semibold m-0">Pembahasan Soal</h3>
        <div className="card-surface divide-y divide-[var(--border-subtle)]">
          {questions.map((q, idx) => {
            const userPick = answers[q.id];
            const ok = userPick === q.correctIndex;
            return (
              <div key={q.id} className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-medium">
                    <span className="font-mono text-xs text-[var(--text-muted)] mr-1.5">#{idx + 1}</span>
                    {q.question}
                  </div>
                  {ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </div>
                <div className="text-xs space-y-1 text-[var(--text-secondary)]">
                  <div>
                    <strong>Jawaban Anda:</strong>{' '}
                    {userPick !== undefined ? q.options[userPick] : '(tidak dijawab)'}
                  </div>
                  {!ok && (
                    <div className="text-[var(--success-text)]">
                      <strong>Kunci:</strong> {q.options[q.correctIndex]}
                    </div>
                  )}
                  <div>
                    <strong>Pembahasan:</strong> {q.explanation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
