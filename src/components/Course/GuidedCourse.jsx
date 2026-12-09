import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  List,
  Maximize2,
  Minimize2,
  X,
  XCircle,
} from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import {
  CrowsFootLegendCard,
  CrowsFootSvg,
  DataTable,
  SqlCodeBlock,
} from './VisualBlocks';
import { InteractiveTaskWidget } from './InteractiveTaskWidget';

const PIPELINE_MINI = [
  '1. FROM / JOIN',
  '2. WHERE',
  '3. GROUP BY',
  '4. HAVING',
  '5. SELECT',
  '6. ORDER BY',
];

function CalloutNote({ callout }) {
  if (!callout) return null;
  const accent =
    callout.type === 'warning'
      ? 'border-l-[var(--uii-gold)] bg-[var(--uii-gold-soft)]'
      : callout.type === 'tip'
        ? 'border-l-emerald-600 bg-[var(--success-bg)]'
        : 'border-l-[var(--uii-navy)] bg-[var(--bg-surface-alt)]';

  return (
    <aside className={`px-4 py-3 rounded-r-md border-l-2 text-sm space-y-1 ${accent}`}>
      <div className="font-semibold text-xs uppercase tracking-wide text-[var(--text-primary)]">
        {callout.title}
      </div>
      <p className="m-0 leading-relaxed text-[13.5px] text-[var(--text-secondary)]">
        {callout.text}
      </p>
    </aside>
  );
}

export function GuidedCourse({
  activeTrack,
  activeLessonId,
  completedLessons,
  lessonStages = {},
  zenMode = false,
  onToggleZenMode,
  onSelectLesson,
  onMarkStage,
  onOpenLab,
}) {
  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const { modules, lessons, exercises: exerciseMap } = track;

  const foundIdx = lessons.findIndex((l) => l.id === activeLessonId);
  const currentIndex = foundIdx >= 0 ? foundIdx : 0;
  const lesson = lessons[currentIndex];
  const exercise = exerciseMap[lesson.id];
  const stageState = lessonStages[lesson.id] || {
    theory: false,
    practice: false,
    exam: false,
  };

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stage, setStage] = useState('theory');
  const [cardIdx, setCardIdx] = useState(0);
  const [pickedCheckpoint, setPickedCheckpoint] = useState(null);
  const [showQuickRef, setShowQuickRef] = useState(false);

  const [examConceptAns, setExamConceptAns] = useState({});
  const [examCodingPassed, setExamCodingPassed] = useState(false);

  const totalCards = lesson.steps.length + 1;
  const isCheckCard = cardIdx === lesson.steps.length;

  useEffect(() => {
    setStage('theory');
    setCardIdx(0);
    setPickedCheckpoint(null);
    setShowQuickRef(false);
    setExamConceptAns({});
    setExamCodingPassed(false);
  }, [lesson.id]);

  // Keyboard navigation for calm card-by-card reading + Z for Zen Focus Mode
  useEffect(() => {
    if (drawerOpen) return;
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      if (stage === 'theory') {
        if (e.key === 'ArrowRight' && cardIdx < totalCards - 1) {
          setCardIdx((c) => c + 1);
        } else if (e.key === 'ArrowLeft' && cardIdx > 0) {
          setCardIdx((c) => c - 1);
        }
      }
      if (e.key === 'Escape' && zenMode) {
        onToggleZenMode?.(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, drawerOpen, cardIdx, totalCards, zenMode, onToggleZenMode]);

  const cp = lesson.checkpoint;
  const checkpointCorrect = pickedCheckpoint === cp.correctIndex;

  const handleCheckpoint = (idx) => {
    setPickedCheckpoint(idx);
    if (idx === cp.correctIndex) {
      onMarkStage?.(lesson.id, 'theory', exercise?.topicKey);
    }
  };

  const conceptQs = exercise?.miniExam?.conceptQuestions || [];
  const conceptCorrectCount = conceptQs.filter(
    (q) => examConceptAns[q.id] === q.correctIndex
  ).length;
  const examTotalPoints = conceptQs.length + 2;
  const examEarnedPoints = conceptCorrectCount + (examCodingPassed ? 2 : 0);
  const examPct = Math.round((examEarnedPoints / Math.max(1, examTotalPoints)) * 100);
  const examPassed = examCodingPassed && conceptCorrectCount >= 1;

  useEffect(() => {
    if (examPassed) {
      onMarkStage?.(lesson.id, 'exam', exercise?.topicKey);
    }
  }, [examPassed, lesson.id, exercise?.topicKey, onMarkStage]);

  const goLesson = (id) => {
    onSelectLesson(id);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goPrevLesson = () => {
    if (currentIndex > 0) goLesson(lessons[currentIndex - 1].id);
  };

  const goNextLesson = () => {
    if (currentIndex < lessons.length - 1) goLesson(lessons[currentIndex + 1].id);
  };

  const currentStep = !isCheckCard ? lesson.steps[cardIdx] : null;
  const completedInTrack = lessons.filter((l) => completedLessons.includes(l.id)).length;

  const defaultCodeTitle =
    activeTrack === 'cpmk4'
      ? 'Contoh PHP'
      : activeTrack === 'cpmk3'
        ? 'Contoh SQL'
        : activeTrack === 'cpmk1b'
          ? 'Contoh JavaScript'
          : 'Contoh HTML / CSS';

  return (
    <div className="space-y-6 pb-10">
      {/* Slide-out Chapter Index Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Daftar Bab">
          <div className="fixed inset-0 bg-black/30" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 w-full max-w-sm bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] h-full overflow-y-auto scroller p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-sm font-semibold">
                  Daftar Bab · {track.shortCode}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {completedInTrack} dari {lessons.length} bab selesai
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-md bg-transparent hover:bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer text-[var(--text-primary)]"
                aria-label="Tutup daftar bab"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5">
              {modules.map((mod) => (
                <div key={mod.id} className="space-y-1.5">
                  <div className="font-mono text-[11px] text-[var(--text-muted)] uppercase">
                    {mod.code} — {mod.title}
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                    {mod.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      const st = lessonStages[l.id] || {};
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => goLesson(l.id)}
                          className={`w-full text-left py-2.5 px-2 text-xs cursor-pointer border-0 bg-transparent transition flex items-center justify-between gap-2 ${
                            active
                              ? 'text-[var(--uii-navy-bright)] font-semibold'
                              : 'text-[var(--text-primary)] hover:text-[var(--uii-navy-bright)]'
                          }`}
                        >
                          <span className="leading-snug">{l.title}</span>
                          <span className="inline-flex items-center gap-1 shrink-0">
                            {['theory', 'practice', 'exam'].map((k) => (
                              <span
                                key={k}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  st[k] ? 'bg-emerald-600' : 'bg-[var(--border-strong)]'
                                }`}
                              />
                            ))}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Minimal Top Context Bar + Mode Fokus */}
      <div className="max-w-[860px] mx-auto pb-3 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
        >
          <List className="w-3.5 h-3.5" />
          <span>Daftar Bab ({currentIndex + 1}/{lessons.length})</span>
        </button>

        {/* Clean underlined 3-stage navigation */}
        <div className="flex items-center gap-5">
          {[
            { id: 'theory', label: '1. Pahami', done: stageState.theory },
            { id: 'practice', label: '2. Praktek', done: stageState.practice },
            { id: 'exam', label: '3. Ujian Bab', done: stageState.exam },
          ].map((tab) => {
            const active = stage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStage(tab.id)}
                className={`relative pb-1.5 text-xs inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 transition ${
                  active
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.done && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />}
                {active && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--uii-navy)]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleZenMode?.(!zenMode)}
            title={zenMode ? 'Keluar Mode Fokus (Esc)' : 'Mode Fokus: sembunyikan navigasi agar tenang membaca'}
            className="btn-outline px-2.5 h-8 text-xs inline-flex items-center gap-1"
          >
            {zenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{zenMode ? 'Keluar Fokus' : 'Fokus'}</span>
          </button>
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={goPrevLesson}
            className="btn-outline w-8 h-8 flex items-center justify-center disabled:opacity-35"
            aria-label="Bab sebelumnya"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={currentIndex === lessons.length - 1}
            onClick={goNextLesson}
            className="btn-outline w-8 h-8 flex items-center justify-center disabled:opacity-35"
            aria-label="Bab berikutnya"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ===================== STAGE 1: PAHAMI (KISS CARD-BY-CARD) ===================== */}
      {stage === 'theory' && (
        <div className="max-w-[720px] mx-auto space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-xs text-[var(--text-muted)]">
              {lesson.moduleCode} · {lesson.duration}
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-[30px] font-semibold m-0 leading-snug">
              {lesson.title}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] m-0">{lesson.oneLine}</p>

            <div className="pt-3 space-y-1.5">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalCards }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCardIdx(idx)}
                    aria-label={`Bagian ${idx + 1} dari ${totalCards}`}
                    className={`h-[3px] flex-1 border-0 cursor-pointer transition-all rounded-full ${
                      idx === cardIdx
                        ? 'bg-[var(--uii-navy)]'
                        : idx < cardIdx
                          ? 'bg-emerald-600/75'
                          : 'bg-[var(--border-subtle)] hover:bg-[var(--border-strong)]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>
                  {String(cardIdx + 1).padStart(2, '0')} / {String(totalCards).padStart(2, '0')}
                  {isCheckCard ? ' · cek pemahaman' : ` · ${currentStep.tag.toLowerCase()}`}
                </span>
                <span className="hidden sm:inline font-sans">Panah ← / → untuk pindah</span>
              </div>
            </div>
          </div>

          {!isCheckCard && currentStep && (
            <article className="card-surface p-6 sm:p-8 space-y-5">
              <div className="space-y-2.5">
                <div className="font-mono text-[11px] text-[var(--uii-navy-bright)] uppercase tracking-wide">
                  {currentStep.tag}
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-[23px] font-semibold m-0 leading-snug">
                  {currentStep.heading}
                </h2>
                <p className="text-[15px] leading-[1.78] text-[var(--text-primary)] m-0">
                  {currentStep.story}
                </p>
              </div>

              {currentStep.highlights && (
                <ul className="m-0 pl-5 space-y-2 text-[14.5px] leading-[1.7] text-[var(--text-primary)]">
                  {currentStep.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}

              {currentStep.crowsFootLegend && <CrowsFootLegendCard />}

              {currentStep.crowsFootExample && (
                <div className="p-4 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                  <CrowsFootSvg {...currentStep.crowsFootExample} compact />
                </div>
              )}

              {currentStep.pipelinePreview && (
                <div className="flex flex-wrap items-center gap-2 py-1">
                  {PIPELINE_MINI.map((p, i) => (
                    <span key={p} className="inline-flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-strong)] font-mono text-xs">
                        {p}
                      </span>
                      {i < PIPELINE_MINI.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      )}
                    </span>
                  ))}
                </div>
              )}

              {currentStep.table && (
                <DataTable headers={currentStep.table.headers} rows={currentStep.table.rows} />
              )}

              {currentStep.sql && (
                <SqlCodeBlock code={currentStep.sql} title={currentStep.sqlTitle || defaultCodeTitle} />
              )}

              {currentStep.takeaway && (
                <div className="px-4 py-3 bg-[var(--bg-surface-alt)] border-l-2 border-l-[var(--uii-navy)] text-sm leading-relaxed">
                  <strong>Intinya:</strong> {currentStep.takeaway}
                </div>
              )}

              <CalloutNote callout={currentStep.callout} />

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={cardIdx === 0}
                  onClick={() => setCardIdx((c) => c - 1)}
                  className="btn-outline px-3.5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-35"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                </button>
                <button
                  type="button"
                  onClick={() => setCardIdx((c) => c + 1)}
                  className="btn-primary px-5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  {cardIdx === lesson.steps.length - 1 ? 'Cek Pemahaman' : 'Lanjut'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )}

          {isCheckCard && (
            <div className="card-surface p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] text-[var(--uii-gold-text)] uppercase tracking-wide">
                  Cek Pemahaman
                </div>
                <h2 className="font-serif-editorial text-lg sm:text-xl font-semibold m-0 leading-snug">
                  {cp.question}
                </h2>
              </div>

              <div className="space-y-2">
                {cp.options.map((opt, idx) => {
                  const selected = pickedCheckpoint === idx;
                  const isRight = pickedCheckpoint !== null && idx === cp.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCheckpoint(idx)}
                      className={`w-full text-left p-3.5 rounded-md border text-sm cursor-pointer transition leading-relaxed ${
                        isRight
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-medium'
                          : selected
                            ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="font-mono font-semibold mr-2.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {pickedCheckpoint !== null && (
                <div
                  className={`p-3.5 rounded-md border text-sm space-y-1 ${
                    checkpointCorrect
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
                      : 'bg-[var(--danger-bg)] border-[var(--danger-border)]'
                  }`}
                >
                  <div className="font-semibold flex items-center gap-1.5 text-xs">
                    {checkpointCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="text-[var(--success-text)]">Benar — konsep dasarnya sudah pas.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span className="text-[var(--danger-text)]">Belum tepat — penjelasannya:</span>
                      </>
                    )}
                  </div>
                  <p className="m-0 text-xs sm:text-[13px] text-[var(--text-primary)] leading-relaxed">
                    {cp.explanation}
                  </p>
                </div>
              )}

              {lesson.references?.length > 0 && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="text-xs text-[var(--text-muted)]">Bacaan lanjutan (opsional):</div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {lesson.references.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[var(--uii-navy-bright)] hover:underline"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCardIdx((c) => c - 1)}
                  className="btn-outline px-3.5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kartu sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onMarkStage?.(lesson.id, 'theory', exercise?.topicKey);
                    setStage('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-primary px-5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  Lanjut ke Praktek <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================== STAGE 2: PRAKTEK TERBIMBING ===================== */}
      {stage === 'practice' && exercise?.practice && (
        <div className="max-w-[860px] mx-auto space-y-4">
          <div className="card-surface p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="space-y-1">
                <div className="font-mono text-xs text-[var(--text-muted)]">
                  Tahap 2 · Praktek Terbimbing
                </div>
                <h2 className="font-serif-editorial text-xl font-semibold m-0">
                  {exercise.practice.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {stageState.practice && (
                  <span className="font-mono text-xs text-[var(--success-text)]">✓ lulus</span>
                )}
                <button
                  type="button"
                  onClick={() => setShowQuickRef((v) => !v)}
                  className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1"
                >
                  <span>Ringkasan bab</span>
                  {showQuickRef ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {showQuickRef && (
              <div className="p-4 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2 text-xs">
                <div className="font-semibold text-[var(--text-primary)]">{lesson.oneLine}</div>
                <ul className="m-0 pl-4 space-y-1 text-[var(--text-secondary)]">
                  {lesson.steps.map((s, i) => (
                    <li key={i}>
                      <strong>{s.heading}:</strong> {s.takeaway || s.story}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <InteractiveTaskWidget
              key={`practice-${lesson.id}`}
              task={exercise.practice}
              examMode={false}
              onPass={() => onMarkStage?.(lesson.id, 'practice', exercise.topicKey)}
            />

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStage('theory')}
                  className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke teori
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLab(lesson.recommendedLab)}
                  className="btn-outline px-3.5 py-2 text-xs"
                >
                  Buka Lab terkait
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStage('exam');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary px-4 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                Lanjut ke Ujian Bab <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STAGE 3: UJIAN BAB ===================== */}
      {stage === 'exam' && exercise?.miniExam && (
        <div className="max-w-[820px] mx-auto space-y-5">
          <div className="pb-4 border-b border-[var(--border-subtle)] flex flex-wrap items-baseline justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[var(--text-muted)]">
                Tahap 3 · Ujian Mandiri Bab (Tanpa Petunjuk)
              </div>
              <h2 className="font-serif-editorial text-2xl font-semibold m-0">{lesson.title}</h2>
              <p className="text-xs text-[var(--text-muted)] m-0">
                Jawab 2 pertanyaan pemahaman dan selesaikan 1 tugas praktik di bawah.
              </p>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-mono text-[var(--text-muted)]">Skor Bab</div>
              <div
                className={`text-2xl font-mono font-semibold ${
                  examPassed ? 'text-emerald-600' : 'text-[var(--text-primary)]'
                }`}
              >
                {examPct}%
              </div>
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-wide m-0 text-[var(--text-muted)]">
              Bagian A — Pertanyaan Pemahaman ({conceptCorrectCount}/{conceptQs.length} benar)
            </h3>
            <div className="space-y-5 divide-y divide-[var(--border-subtle)]">
              {conceptQs.map((q, qIdx) => {
                const picked = examConceptAns[q.id];
                const isOk = picked === q.correctIndex;
                return (
                  <div key={q.id} className={qIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}>
                    <div className="text-sm font-medium leading-relaxed">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="space-y-1.5">
                      {q.options.map((opt, idx) => {
                        const selected = picked === idx;
                        const revealRight = picked !== undefined && idx === q.correctIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setExamConceptAns((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`w-full text-left p-3 rounded-md border text-xs sm:text-sm cursor-pointer transition ${
                              revealRight
                                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-medium'
                                : selected
                                  ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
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
                    {picked !== undefined && (
                      <div className="text-xs text-[var(--text-secondary)]">
                        <strong className={isOk ? 'text-emerald-600' : 'text-rose-600'}>
                          {isOk ? 'Benar: ' : 'Penjelasan: '}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="text-sm font-semibold m-0">
                  Bagian B — {exercise.miniExam.codingTask.title}
                </h3>
                <div className="text-xs text-[var(--text-muted)]">Dinilai otomatis</div>
              </div>
              {examCodingPassed && (
                <span className="font-mono text-xs text-[var(--success-text)]">✓ lulus</span>
              )}
            </div>

            <InteractiveTaskWidget
              key={`exam-${lesson.id}`}
              task={exercise.miniExam.codingTask}
              examMode={true}
              onPass={() => setExamCodingPassed(true)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStage('practice')}
              className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke praktek
            </button>
            {currentIndex < lessons.length - 1 ? (
              <button
                type="button"
                onClick={goNextLesson}
                className={`${examPassed ? 'btn-primary' : 'btn-outline'} px-4 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5`}
              >
                Lanjut ke bab berikutnya <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="text-xs sm:text-sm font-medium text-[var(--success-text)]">
                Seluruh bab {track.shortCode} selesai — siap lanjut ke Tryout.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
