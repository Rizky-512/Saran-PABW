import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FlaskConical,
  Info,
  Lightbulb,
  List,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_LESSONS, MODULES } from '../../data/curriculum';
import { LESSON_EXERCISES } from '../../data/lessonExercises';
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

function CalloutBox({ callout }) {
  if (!callout) return null;
  const styles =
    callout.type === 'warning'
      ? 'bg-[var(--uii-gold-soft)] border-[var(--uii-gold)]/45'
      : callout.type === 'tip'
        ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
        : 'bg-[var(--info-bg)] border-[var(--info-border)]';

  return (
    <div className={`p-4 rounded-xl border text-sm space-y-1 ${styles}`}>
      <div className="font-semibold flex items-center gap-2 text-[var(--text-primary)]">
        {callout.type === 'warning' ? (
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
        ) : callout.type === 'tip' ? (
          <Lightbulb className="w-4 h-4 text-emerald-500 shrink-0" />
        ) : (
          <Info className="w-4 h-4 text-sky-500 shrink-0" />
        )}
        <span>{callout.title}</span>
      </div>
      <p className="m-0 leading-relaxed text-[var(--text-secondary)]">{callout.text}</p>
    </div>
  );
}

export function GuidedCourse({
  activeLessonId,
  completedLessons,
  lessonStages = {},
  onSelectLesson,
  onMarkStage,
  onOpenLab,
}) {
  const currentIndex = Math.max(
    0,
    ALL_LESSONS.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = ALL_LESSONS[currentIndex];
  const exercise = LESSON_EXERCISES[lesson.id];
  const stageState = lessonStages[lesson.id] || {
    theory: false,
    practice: false,
    exam: false,
  };

  // Focus states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stage, setStage] = useState('theory'); // 'theory' | 'practice' | 'exam'
  const [cardIdx, setCardIdx] = useState(0); // 0..steps.length (last index = Cek Kilat card)
  const [pickedCheckpoint, setPickedCheckpoint] = useState(null);
  const [showQuickRef, setShowQuickRef] = useState(false);

  // Mini-exam state
  const [examConceptAns, setExamConceptAns] = useState({});
  const [examCodingPassed, setExamCodingPassed] = useState(false);

  const totalCards = lesson.steps.length + 1; // steps + final Cek Kilat card
  const isCheckCard = cardIdx === lesson.steps.length;

  useEffect(() => {
    setStage('theory');
    setCardIdx(0);
    setPickedCheckpoint(null);
    setShowQuickRef(false);
    setExamConceptAns({});
    setExamCodingPassed(false);
  }, [lesson.id]);

  // Keyboard navigation for calm card-by-card reading
  useEffect(() => {
    if (stage !== 'theory' || drawerOpen) return;
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') return;
      if (e.key === 'ArrowRight' && cardIdx < totalCards - 1) {
        setCardIdx((c) => c + 1);
      } else if (e.key === 'ArrowLeft' && cardIdx > 0) {
        setCardIdx((c) => c - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, drawerOpen, cardIdx, totalCards]);

  const cp = lesson.checkpoint;
  const checkpointCorrect = pickedCheckpoint === cp.correctIndex;

  const handleCheckpoint = (idx) => {
    setPickedCheckpoint(idx);
    if (idx === cp.correctIndex) {
      onMarkStage?.(lesson.id, 'theory', exercise?.topicKey);
    }
  };

  // Mini-exam scoring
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
    if (currentIndex > 0) goLesson(ALL_LESSONS[currentIndex - 1].id);
  };

  const goNextLesson = () => {
    if (currentIndex < ALL_LESSONS.length - 1) goLesson(ALL_LESSONS[currentIndex + 1].id);
  };

  const currentStep = !isCheckCard ? lesson.steps[cardIdx] : null;

  return (
    <div className="space-y-6 pb-8">
      {/* Slide-out Chapter Drawer (Keeps main screen 100% calm & clutter-free!) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Bab Kursus"
        >
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-sm bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] h-full overflow-y-auto scroller p-5 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-sm font-bold">Daftar Bab (Mulai dari 0)</div>
                <div className="text-xs text-[var(--text-muted)]">
                  {completedLessons.length} dari {ALL_LESSONS.length} bab selesai
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer text-[var(--text-primary)]"
                aria-label="Tutup daftar bab"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5">
              {MODULES.map((mod) => (
                <div key={mod.id} className="space-y-2">
                  <div className="text-xs font-bold text-[var(--uii-navy-bright)] uppercase tracking-wide">
                    {mod.code} — {mod.title}
                  </div>
                  <div className="space-y-1.5">
                    {mod.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      const st = lessonStages[l.id] || {};
                      const doneAll = st.theory && st.practice && st.exam;
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => goLesson(l.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs cursor-pointer border transition flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[var(--info-bg)] border-[var(--uii-navy-bright)] text-[var(--text-primary)] font-semibold'
                              : 'bg-[var(--bg-surface-alt)]/60 border-transparent hover:border-[var(--border-strong)] text-[var(--text-primary)]'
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
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Quiet Top Focus Bar */}
      <div className="max-w-[920px] mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="btn-outline px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-2"
        >
          <List className="w-4 h-4" />
          <span>Daftar Bab ({currentIndex + 1}/{ALL_LESSONS.length})</span>
        </button>

        {/* Clean 3-Stage Pill Switcher */}
        <div className="inline-flex items-center p-1 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] gap-1">
          {[
            { id: 'theory', label: '1. Pahami', icon: BookOpen, done: stageState.theory },
            { id: 'practice', label: '2. Praktek', icon: Code2, done: stageState.practice },
            { id: 'exam', label: '3. Ujian Bab', icon: Award, done: stageState.exam },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = stage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStage(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border-0 transition ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Icon className="w-3.5 h-3.5" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={goPrevLesson}
            className="btn-outline w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-35"
            aria-label="Bab sebelumnya"
            title="Bab sebelumnya"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={currentIndex === ALL_LESSONS.length - 1}
            onClick={goNextLesson}
            className="btn-outline w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-35"
            aria-label="Bab berikutnya"
            title="Bab berikutnya"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ===================== STAGE 1: PAHAMI (KISS CARD-BY-CARD) ===================== */}
      {stage === 'theory' && (
        <div className="max-w-[740px] mx-auto space-y-5">
          {/* Calm Lesson Title & Step Progress Dots */}
          <div className="space-y-3 text-center sm:text-left">
            <div className="text-xs font-semibold text-[var(--uii-navy-bright)]">
              {lesson.moduleCode} · {lesson.duration}
            </div>
            <h1 className="text-2xl sm:text-[28px] font-extrabold m-0 tracking-tight leading-snug">
              {lesson.title}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] m-0">{lesson.oneLine}</p>

            {/* Step progress bar */}
            <div className="pt-2 space-y-1.5">
              <div className="flex items-center gap-2">
                {Array.from({ length: totalCards }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCardIdx(idx)}
                    aria-label={`Langkah ${idx + 1} dari ${totalCards}`}
                    className={`h-2 flex-1 rounded-full border-0 cursor-pointer transition-all ${
                      idx === cardIdx
                        ? 'bg-[var(--uii-navy)]'
                        : idx < cardIdx
                          ? 'bg-emerald-500/75'
                          : 'bg-[var(--border-subtle)] hover:bg-[var(--border-strong)]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>
                  Kartu {cardIdx + 1} dari {totalCards}
                  {isCheckCard ? ' · Cek Kilat' : ` · ${currentStep.tag}`}
                </span>
                <span className="hidden sm:inline">Gunakan tombol ← / → di keyboard</span>
              </div>
            </div>
          </div>

          {/* Single Focus Reading Card */}
          {!isCheckCard && currentStep && (
            <article className="card-surface p-6 sm:p-9 space-y-6">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[var(--info-bg)] text-[var(--info-text)]">
                  {currentStep.tag}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold m-0 leading-snug">
                  {currentStep.heading}
                </h2>
                <p className="text-[15.5px] sm:text-base leading-[1.8] text-[var(--text-primary)] m-0">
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
                      <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-strong)] font-mono text-xs font-semibold">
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
                <DataTable
                  headers={currentStep.table.headers}
                  rows={currentStep.table.rows}
                />
              )}

              {currentStep.sql && (
                <SqlCodeBlock code={currentStep.sql} title="Contoh SQL Singkat" />
              )}

              {currentStep.takeaway && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border-l-4 border-l-[var(--uii-navy)] text-sm sm:text-[15px] leading-relaxed">
                  <strong>Intinya:</strong> {currentStep.takeaway}
                </div>
              )}

              <CalloutBox callout={currentStep.callout} />

              {/* Calm Bottom Step Controls */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={cardIdx === 0}
                  onClick={() => setCardIdx((c) => c - 1)}
                  className="btn-outline px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5 disabled:opacity-35"
                >
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>
                <button
                  type="button"
                  onClick={() => setCardIdx((c) => c + 1)}
                  className="btn-primary px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5"
                >
                  {cardIdx === lesson.steps.length - 1 ? 'Lanjut ke Cek Kilat' : 'Lanjut'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          )}

          {/* Final Card: Cek Kilat + Internet References + Jump to Practice */}
          {isCheckCard && (
            <div className="card-surface p-6 sm:p-9 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                  <Sparkles className="w-3.5 h-3.5" /> Cek Pemahaman Kilat
                </span>
                <h2 className="text-lg sm:text-xl font-bold m-0 leading-snug">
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
                      className={`w-full text-left p-4 rounded-xl border text-sm cursor-pointer transition leading-relaxed ${
                        isRight
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                          : selected
                            ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                            : 'bg-[var(--bg-surface-alt)]/70 border-[var(--border-subtle)] hover:border-[var(--uii-navy-bright)]'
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
                  className={`p-4 rounded-xl border text-sm space-y-1 ${
                    checkpointCorrect
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
                      : 'bg-[var(--danger-bg)] border-[var(--danger-border)]'
                  }`}
                >
                  <div className="font-bold flex items-center gap-2">
                    {checkpointCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-[var(--success-text)]">Mantap! Konsep dasar bab ini sudah Anda pegang.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-500" />
                        <span className="text-[var(--danger-text)]">Belum tepat — tidak apa-apa, ini alasannya:</span>
                      </>
                    )}
                  </div>
                  <p className="m-0 text-[var(--text-primary)] leading-relaxed">{cp.explanation}</p>
                </div>
              )}

              {/* Authoritative Internet References */}
              {lesson.references?.length > 0 && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-xs font-bold text-[var(--text-secondary)]">
                    Referensi Tambahan dari Internet (Opsional untuk Pendalaman):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lesson.references.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--uii-navy-bright)] hover:underline no-underline"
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
                  className="btn-outline px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Baca Kartu Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onMarkStage?.(lesson.id, 'theory', exercise?.topicKey);
                    setStage('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-primary px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5"
                >
                  Lanjut ke Tahap 2: Praktek Langsung <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================== STAGE 2: PRAKTEK TERBIMBING ===================== */}
      {stage === 'practice' && exercise?.practice && (
        <div className="max-w-[920px] mx-auto space-y-4">
          <div className="card-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[var(--uii-navy-bright)]">
                  Tahap 2 · Praktek Terbimbing (Ada Petunjuk Bertahap)
                </div>
                <h2 className="text-xl font-bold m-0">{exercise.practice.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                {stageState.practice && (
                  <span className="px-3 py-1 rounded-full bg-[var(--success-bg)] text-[var(--success-text)] text-xs font-semibold">
                    ✓ Lulus Praktek
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowQuickRef((v) => !v)}
                  className="btn-outline px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5"
                >
                  <span>Intip Ringkasan KISS</span>
                  {showQuickRef ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {showQuickRef && (
              <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] space-y-2 text-sm">
                <div className="font-bold text-[var(--uii-navy-bright)]">
                  Ringkasan 1 Kalimat: {lesson.oneLine}
                </div>
                <ul className="m-0 pl-5 space-y-1 text-xs text-[var(--text-secondary)]">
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
                  className="btn-outline px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Teori
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLab(lesson.recommendedLab)}
                  className="btn-outline px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                >
                  <FlaskConical className="w-3.5 h-3.5" /> Buka Lab Bebas
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStage('exam');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                Lanjut ke Tahap 3: Ujian Bab <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STAGE 3: UJIAN BAB (TENANG & FOKUS) ===================== */}
      {stage === 'exam' && exercise?.miniExam && (
        <div className="max-w-[840px] mx-auto space-y-5">
          {/* Calm Score Header */}
          <div className="card-surface p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[var(--uii-navy-bright)]">
                Tahap 3 · Ujian Mandiri Bab (Tanpa Petunjuk)
              </div>
              <h2 className="text-xl font-bold m-0">{lesson.title}</h2>
              <p className="text-xs text-[var(--text-secondary)] m-0">
                Jawab 2 pertanyaan singkat + selesaikan 1 tugas coding/desain langsung di bawah ini.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[11px] text-[var(--text-muted)]">Skor Bab</div>
                <div
                  className={`text-2xl font-extrabold font-mono ${
                    examPassed ? 'text-emerald-500' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {examPct}%
                </div>
              </div>
              {examPassed && (
                <span className="px-3 py-1.5 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Lulus!
                </span>
              )}
            </div>
          </div>

          {/* Part A: 2 Short Concept Questions */}
          <div className="card-surface p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold m-0 text-[var(--text-secondary)]">
                Bagian A — 2 Pertanyaan Pemahaman ({conceptCorrectCount}/{conceptQs.length} benar)
              </h3>
            </div>
            <div className="space-y-5">
              {conceptQs.map((q, qIdx) => {
                const picked = examConceptAns[q.id];
                const isOk = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[var(--bg-surface-alt)]/70 border border-[var(--border-subtle)] space-y-3"
                  >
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
                            className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                              revealRight
                                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                                : selected
                                  ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--uii-navy-bright)]'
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
                      <div className="text-xs text-[var(--text-secondary)] pt-1">
                        <strong className={isOk ? 'text-emerald-500' : 'text-rose-500'}>
                          {isOk ? '✓ Benar: ' : '✗ Penjelasan: '}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part B: Hands-on Exam Task */}
          <div className="card-surface p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="text-base font-bold m-0">
                  Bagian B — {exercise.miniExam.codingTask.title}
                </h3>
                <div className="text-xs text-[var(--text-muted)]">
                  Dinilai otomatis tanpa petunjuk
                </div>
              </div>
              {examCodingPassed && (
                <span className="px-3 py-1 rounded-full bg-[var(--success-bg)] text-[var(--success-text)] text-xs font-semibold">
                  ✓ Lulus Bagian B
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

          {/* Calm Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStage('practice')}
              className="btn-outline px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Praktek
            </button>
            {currentIndex < ALL_LESSONS.length - 1 ? (
              <button
                type="button"
                onClick={goNextLesson}
                className={`${examPassed ? 'btn-primary' : 'btn-outline'} px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5`}
              >
                {examPassed ? 'Lulus! Lanjut ke Bab Berikutnya' : 'Lanjut ke Bab Berikutnya'}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-sm font-semibold text-[var(--success-text)]">
                Semua 12 bab selesai — Anda siap mencoba Tryout CPMK 3!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
