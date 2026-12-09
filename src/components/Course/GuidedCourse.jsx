import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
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
import { MODULE_VISUALS, TRACK_VISUALS } from '../Layout/trackTheme';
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
      ? 'border-l-4 border-l-amber-500 bg-[var(--uii-gold-soft)] border-[var(--uii-gold)]/25'
      : callout.type === 'tip'
        ? 'border-l-4 border-l-emerald-500 bg-[var(--success-bg)] border-[var(--success-border)]'
        : 'border-l-4 border-l-blue-500 bg-[var(--info-bg)] border-[var(--info-border)]';

  return (
    <aside className={`px-4 py-3.5 rounded-xl border text-sm space-y-1 ${accent}`}>
      <div className="font-semibold text-xs uppercase tracking-wider text-[var(--text-primary)]">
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
  const trackVisual = TRACK_VISUALS[activeTrack] || TRACK_VISUALS.cpmk1a;
  const { modules, lessons, exercises: exerciseMap } = track;

  const foundIdx = lessons.findIndex((l) => l.id === activeLessonId);
  const currentIndex = foundIdx >= 0 ? foundIdx : 0;
  const lesson = lessons[currentIndex];
  const exercise = exerciseMap[lesson.id];
  const modVisual = MODULE_VISUALS[lesson.moduleId] || { accent: trackVisual.accent };
  const accentColor = modVisual.accent || trackVisual.accent;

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
  const [completionToast, setCompletionToast] = useState(null);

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
    setCompletionToast(null);
  }, [lesson.id]);

  // Auto-hide live completion feedback toast
  useEffect(() => {
    if (!completionToast) return;
    const id = setTimeout(() => setCompletionToast(null), 3200);
    return () => clearTimeout(id);
  }, [completionToast]);

  const notifyStageDone = (stageKey, label) => {
    const alreadyDone = Boolean(stageState[stageKey]);
    onMarkStage?.(lesson.id, stageKey, exercise?.topicKey);
    if (!alreadyDone) {
      setCompletionToast(label);
    }
  };

  // Keyboard navigation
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
      notifyStageDone('theory', 'Tahap Pahami selesai — titik progres diperbarui!');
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
      notifyStageDone('exam', 'Ujian bab lulus — semua progres bab tercatat!');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examPassed, lesson.id]);

  const goLesson = (id) => {
    onSelectLesson(id);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const currentStep = !isCheckCard ? lesson.steps[cardIdx] : null;
  const completedInTrack = lessons.filter((l) => completedLessons.includes(l.id)).length;
  const stageCountDone =
    (stageState.theory ? 1 : 0) + (stageState.practice ? 1 : 0) + (stageState.exam ? 1 : 0);

  const defaultCodeTitle =
    activeTrack === 'cpmk4'
      ? 'Contoh PHP'
      : activeTrack === 'cpmk3'
        ? 'Contoh SQL'
        : activeTrack === 'cpmk1b'
          ? 'Contoh JavaScript'
          : 'Contoh HTML / CSS';

  return (
    <div className="space-y-6 pb-12">
      {/* Live Completion Micro-Feedback Toast */}
      {completionToast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-lg flex items-center gap-2 animate-pop-in"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{completionToast}</span>
        </div>
      )}

      {/* Slide-out Chapter Index Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Daftar Bab">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 w-full max-w-sm bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] h-full overflow-y-auto scroller p-5 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <div className="font-display text-sm font-bold">
                  Silabus · {track.shortCode}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {completedInTrack} dari {lessons.length} bab selesai
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-lg bg-[var(--bg-surface-alt)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer text-[var(--text-primary)]"
                aria-label="Tutup daftar bab"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5">
              {modules.map((mod) => {
                const mv = MODULE_VISUALS[mod.id] || { accent: trackVisual.accent };
                return (
                  <div key={mod.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: mv.accent }} />
                      <span>
                        {mod.code} — {mod.title}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {mod.lessons.map((l) => {
                        const active = l.id === lesson.id;
                        const st = lessonStages[l.id] || {};
                        const doneAll = st.theory && st.practice && st.exam;
                        return (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => goLesson(l.id)}
                            className={`w-full text-left py-2.5 px-3 rounded-lg text-xs cursor-pointer border transition flex items-center justify-between gap-2 ${
                              active
                                ? 'bg-[var(--info-bg)] border-[var(--info-border)] text-[var(--text-primary)] font-semibold'
                                : 'bg-transparent border-transparent hover:bg-[var(--bg-surface-alt)] text-[var(--text-primary)]'
                            }`}
                          >
                            <span className="leading-snug">{l.title}</span>
                            <span className="inline-flex items-center gap-1 shrink-0">
                              {doneAll ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              ) : (
                                ['theory', 'practice', 'exam'].map((k) => (
                                  <span
                                    key={k}
                                    className={`w-2 h-2 rounded-full ${
                                      st[k] ? 'bg-emerald-500' : 'bg-[var(--border-strong)]'
                                    }`}
                                  />
                                ))
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Clean Elevated Top Toolbar */}
      <div className="max-w-[880px] mx-auto card-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
        >
          <List className="w-3.5 h-3.5" />
          <span>Silabus ({currentIndex + 1}/{lessons.length})</span>
        </button>

        {/* Stage Switcher with Live Green Checkmarks */}
        <div className="inline-flex items-center p-1 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] gap-1">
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
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border-0 transition ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.done ? (
                  <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                ) : null}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onToggleZenMode?.(!zenMode)}
          title={zenMode ? 'Keluar Mode Fokus (Esc)' : 'Mode Fokus: sembunyikan navigasi'}
          className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
        >
          {zenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{zenMode ? 'Keluar Fokus' : 'Mode Fokus'}</span>
        </button>
      </div>

      {/* ===================== STAGE 1: PAHAMI (KISS CARD-BY-CARD) ===================== */}
      {stage === 'theory' && (
        <div className="max-w-[760px] mx-auto space-y-5">
          {/* Lesson Title Card with Colored Accent Strip & Progress Dots */}
          <div className="card-surface overflow-hidden">
            <div
              className="px-6 py-2.5 text-white text-xs font-medium flex flex-wrap items-center justify-between gap-2"
              style={{ backgroundColor: accentColor }}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold">{lesson.moduleCode}</span>
                <span className="opacity-75">·</span>
                <span>{lesson.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] opacity-90">{stageCountDone}/3 tahap selesai</span>
                <span className="inline-flex items-center gap-1">
                  {['theory', 'practice', 'exam'].map((k) => (
                    <span
                      key={k}
                      className={`w-2.5 h-2.5 rounded-full border border-white ${
                        stageState[k] ? 'bg-white' : 'bg-transparent opacity-60'
                      }`}
                    />
                  ))}
                </span>
              </div>
            </div>

            <div className="p-6 sm:px-8 sm:py-6 space-y-4">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl sm:text-[28px] font-extrabold m-0 leading-snug text-[var(--text-primary)]">
                  {lesson.title}
                </h1>
                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] m-0 leading-relaxed">
                  {lesson.oneLine}
                </p>
              </div>

              {/* Segmented Step Progress Bar */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalCards }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCardIdx(idx)}
                      aria-label={`Kartu ${idx + 1} dari ${totalCards}`}
                      className="h-2 flex-1 border-0 cursor-pointer transition-all rounded-full"
                      style={{
                        backgroundColor:
                          idx === cardIdx
                            ? accentColor
                            : idx < cardIdx
                              ? '#10b981'
                              : 'var(--border-subtle)',
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="font-mono">
                    Kartu {cardIdx + 1}/{totalCards}
                    {isCheckCard ? ' · Cek Pemahaman' : ` · ${currentStep.tag}`}
                  </span>
                  <span className="hidden sm:inline">Gunakan panah ← / → di keyboard</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reading Sheet */}
          {!isCheckCard && currentStep && (
            <article className="card-surface p-6 sm:p-9 space-y-6 animate-pop-in">
              <div className="space-y-3">
                <span
                  className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: `${accentColor}16`, color: accentColor }}
                >
                  {currentStep.tag}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold m-0 leading-snug text-[var(--text-primary)]">
                  {currentStep.heading}
                </h2>
                <p className="text-[15.5px] leading-[1.82] text-[var(--text-primary)] m-0">
                  {currentStep.story}
                </p>
              </div>

              {currentStep.highlights && (
                <ul className="m-0 pl-5 space-y-2.5 text-[15px] leading-[1.75] text-[var(--text-primary)]">
                  {currentStep.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}

              {currentStep.crowsFootLegend && <CrowsFootLegendCard />}

              {currentStep.crowsFootExample && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                  <CrowsFootSvg {...currentStep.crowsFootExample} compact />
                </div>
              )}

              {currentStep.pipelinePreview && (
                <div className="flex flex-wrap items-center gap-2 py-1">
                  {PIPELINE_MINI.map((p, i) => (
                    <span key={p} className="inline-flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-strong)] font-mono text-xs font-medium">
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
                <div
                  className="px-4 py-3.5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] border-l-4 text-sm sm:text-[15px] leading-relaxed"
                  style={{ borderLeftColor: accentColor }}
                >
                  <strong>Intinya:</strong> {currentStep.takeaway}
                </div>
              )}

              <CalloutNote callout={currentStep.callout} />

              <div className="pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={cardIdx === 0}
                  onClick={() => setCardIdx((c) => c - 1)}
                  className="btn-outline px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-35"
                >
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>
                <button
                  type="button"
                  onClick={() => setCardIdx((c) => c + 1)}
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white border-0 inline-flex items-center gap-1.5 cursor-pointer transition hover:brightness-110"
                  style={{ backgroundColor: accentColor }}
                >
                  {cardIdx === lesson.steps.length - 1 ? 'Lanjut ke Cek Pemahaman' : 'Kartu Berikutnya'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          )}

          {isCheckCard && (
            <div className="card-surface p-6 sm:p-9 space-y-5 animate-pop-in">
              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                  Cek Pemahaman Kilat
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold m-0 leading-snug">
                  {cp.question}
                </h2>
              </div>

              <div className="space-y-2.5">
                {cp.options.map((opt, idx) => {
                  const selected = pickedCheckpoint === idx;
                  const isRight = pickedCheckpoint !== null && idx === cp.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCheckpoint(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm cursor-pointer transition leading-relaxed ${
                        isRight
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                          : selected
                            ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                            : 'bg-[var(--bg-surface-alt)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="font-mono font-bold mr-2.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {pickedCheckpoint !== null && (
                <div
                  className={`p-4 rounded-xl border text-sm space-y-1 animate-pop-in ${
                    checkpointCorrect
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
                      : 'bg-[var(--danger-bg)] border-[var(--danger-border)]'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5 text-xs">
                    {checkpointCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="text-[var(--success-text)]">Benar — konsep dasarnya sudah pas!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span className="text-[var(--danger-text)]">Belum tepat — penjelasannya:</span>
                      </>
                    )}
                  </div>
                  <p className="m-0 text-xs sm:text-[13.5px] text-[var(--text-primary)] leading-relaxed">
                    {cp.explanation}
                  </p>
                </div>
              )}

              {lesson.references?.length > 0 && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-xs font-semibold text-[var(--text-secondary)]">
                    Referensi Lanjutan (Opsional):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lesson.references.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--uii-navy-bright)] hover:border-[var(--border-strong)] no-underline transition"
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
                  className="btn-outline px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Kartu Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    notifyStageDone('theory', 'Tahap Pahami ditandai selesai!');
                    setStage('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white border-0 inline-flex items-center gap-1.5 cursor-pointer transition hover:brightness-110"
                  style={{ backgroundColor: accentColor }}
                >
                  Lanjut ke Tahap 2: Praktek <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================== STAGE 2: PRAKTEK TERBIMBING ===================== */}
      {stage === 'practice' && exercise?.practice && (
        <div className="max-w-[880px] mx-auto space-y-4">
          <div className="card-surface overflow-hidden">
            <div className="h-1.5" style={{ backgroundColor: accentColor }} />
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: accentColor }}>
                    Tahap 2 · Praktek Terbimbing
                  </div>
                  <h2 className="font-display text-xl font-bold m-0">
                    {exercise.practice.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  {stageState.practice && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-semibold animate-pop-in">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Lulus Praktek
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowQuickRef((v) => !v)}
                    className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1"
                  >
                    <span>Intip Ringkasan</span>
                    {showQuickRef ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {showQuickRef && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2 text-xs animate-pop-in">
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
                onPass={() => notifyStageDone('practice', 'Praktek terbimbing lulus!')}
              />

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStage('theory')}
                    className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Teori
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLab(lesson.recommendedLab)}
                    className="btn-outline px-3.5 py-2 text-xs"
                  >
                    Buka Lab Terkait
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStage('exam');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white border-0 inline-flex items-center gap-1.5 cursor-pointer transition hover:brightness-110"
                  style={{ backgroundColor: accentColor }}
                >
                  Lanjut ke Tahap 3: Ujian Bab <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STAGE 3: UJIAN BAB ===================== */}
      {stage === 'exam' && exercise?.miniExam && (
        <div className="max-w-[840px] mx-auto space-y-5">
          <div className="card-surface overflow-hidden">
            <div className="h-1.5" style={{ backgroundColor: accentColor }} />
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: accentColor }}>
                  Tahap 3 · Ujian Mandiri Bab (Tanpa Petunjuk)
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold m-0">{lesson.title}</h2>
                <p className="text-xs text-[var(--text-muted)] m-0">
                  Jawab 2 pertanyaan pemahaman dan selesaikan 1 tugas praktik di bawah.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">Skor Bab</div>
                  <div
                    className={`text-2xl font-mono font-bold ${
                      examPassed ? 'text-emerald-600' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {examPct}%
                  </div>
                </div>
                {examPassed && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold animate-pop-in">
                    <CheckCircle2 className="w-4 h-4" /> Lulus!
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="card-surface p-6 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider m-0 text-[var(--text-muted)]">
              Bagian A — Pertanyaan Pemahaman ({conceptCorrectCount}/{conceptQs.length} benar)
            </h3>
            <div className="space-y-5 divide-y divide-[var(--border-subtle)]">
              {conceptQs.map((q, qIdx) => {
                const picked = examConceptAns[q.id];
                const isOk = picked === q.correctIndex;
                return (
                  <div key={q.id} className={qIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}>
                    <div className="text-sm font-semibold leading-relaxed">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="space-y-2">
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
                            className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                              revealRight
                                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                                : selected
                                  ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                                  : 'bg-[var(--bg-surface-alt)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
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

          <div className="card-surface p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="font-display text-base font-bold m-0">
                  Bagian B — {exercise.miniExam.codingTask.title}
                </h3>
                <div className="text-xs text-[var(--text-muted)]">Dinilai otomatis</div>
              </div>
              {examCodingPassed && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--success-bg)] text-[var(--success-text)] text-xs font-semibold animate-pop-in">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Lulus Bagian B
                </span>
              )}
            </div>

            <InteractiveTaskWidget
              key={`exam-${lesson.id}`}
              task={exercise.miniExam.codingTask}
              examMode={true}
              onPass={() => setExamCodingPassed(true)}
            />
          </div>
        </div>
      )}

      {/* ================= PROMINENT PREVIOUS / NEXT LESSON NAVIGATION FOOTER ================= */}
      <nav
        aria-label="Navigasi antar materi"
        className="max-w-[880px] mx-auto pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {prevLesson ? (
          <button
            type="button"
            onClick={() => goLesson(prevLesson.id)}
            className="topic-card p-4 text-left cursor-pointer flex items-center gap-3"
          >
            <span className="w-9 h-9 rounded-full bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--text-secondary)]">
              <ArrowLeft className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Materi Sebelumnya
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate mt-0.5">
                {prevLesson.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <button
            type="button"
            onClick={() => goLesson(nextLesson.id)}
            className="topic-card p-4 text-right cursor-pointer flex items-center justify-end gap-3 border-2"
            style={{ borderColor: `${accentColor}55` }}
          >
            <div className="min-w-0">
              <div
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                Lanjut ke Materi Berikutnya
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate mt-0.5">
                {nextLesson.title}
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        ) : (
          <div className="card-surface p-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[var(--success-text)] bg-[var(--success-bg)] border-[var(--success-border)]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Seluruh bab {track.shortCode} selesai — siap lanjut ke Tryout!</span>
          </div>
        )}
      </nav>
    </div>
  );
}
