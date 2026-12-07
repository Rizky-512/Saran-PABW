import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';
import { ALL_LESSONS, MODULES } from '../../data/curriculum';

export function Dashboard({
  progress,
  overallPct,
  onStartLesson,
  onOpenLab,
  onOpenExam,
  onOpenCheatSheet,
  onResetProgress,
}) {
  const resumeLesson =
    ALL_LESSONS.find((l) => l.id === progress.lastLessonId) || ALL_LESSONS[0];

  const passedExamsCount = ALL_LESSONS.filter(
    (l) => progress.lessonStages?.[l.id]?.exam
  ).length;

  return (
    <div className="max-w-[1020px] mx-auto space-y-8 pb-8">
      {/* Calm Welcome Card (Zero glare, clear single primary focus) */}
      <section className="card-surface p-6 sm:p-9 space-y-6">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-semibold text-[var(--uii-navy-bright)]">
            Belajar Database dari 0 · Persiapan Ujian CPMK 3 (PABW)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold m-0 tracking-tight leading-snug">
            Satu langkah kecil setiap kali — dari nol sampai paham ERD, Normalisasi, dan SQL.
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] m-0 leading-relaxed">
            Tidak perlu hafal istilah rumit dulu. Setiap bab dimulai dari analogi sehari-hari, lalu langsung praktik coding/desain dengan petunjuk, dan ditutup ujian mini otomatis.
          </p>
        </div>

        {/* Simple Progress Bar */}
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Progres belajar Anda</span>
            <span className="font-mono font-bold text-[var(--text-primary)]">
              {overallPct}% · {passedExamsCount}/{ALL_LESSONS.length} ujian bab lulus
            </span>
          </div>
          <div className="h-2 rounded-full bg-[var(--bg-surface-alt)] overflow-hidden">
            <div
              className="h-full bg-[var(--uii-navy)] rounded-full transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onStartLesson(resumeLesson.id)}
            className="btn-primary px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {progress.completedLessons.length > 0
                ? `Lanjutkan: ${resumeLesson.title}`
                : 'Mulai dari Bab 1 (Dari 0)'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenExam}
            className="btn-outline px-4 py-3 rounded-xl text-sm inline-flex items-center gap-2"
          >
            <Award className="w-4 h-4" /> Tryout CPMK 3
          </button>
        </div>
      </section>

      {/* Clean 3-Part Learning Path */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold m-0">Jalur Belajar Bertahap (KISS)</h2>
          <span className="text-xs text-[var(--text-muted)]">
            Titik hijau: Teori · Praktek · Ujian
          </span>
        </div>

        <div className="space-y-4">
          {MODULES.map((mod) => (
            <div key={mod.id} className="card-surface p-5 sm:p-6 space-y-4">
              <div>
                <div className="text-xs font-bold text-[var(--uii-navy-bright)]">
                  {mod.code}
                </div>
                <h3 className="text-base sm:text-lg font-bold m-0 mt-0.5">{mod.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0 mt-0.5">
                  {mod.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {mod.lessons.map((l, idx) => {
                  const st = progress.lessonStages?.[l.id] || {};
                  const allDone = st.theory && st.practice && st.exam;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onStartLesson(l.id)}
                      className="text-left p-4 rounded-xl bg-[var(--bg-surface-alt)]/70 hover:bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] cursor-pointer transition flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="text-sm font-semibold leading-snug">
                          {idx + 1}. {l.title}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] line-clamp-1">
                          {l.oneLine}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 pt-1 shrink-0">
                        {allDone ? (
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
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Complementary Tools Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onOpenLab('crowsfoot')}
          className="card-surface p-5 text-left hover:border-[var(--border-strong)] cursor-pointer transition space-y-1.5"
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <FlaskConical className="w-4 h-4 text-[var(--uii-navy-bright)]" />
            <span>Lab Eksperimen Bebas</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
            Simulator Crow’s Foot, Penguji Dependensi, Pipeline SQL, &amp; SQL Playground 5 database.
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenExam}
          className="card-surface p-5 text-left hover:border-[var(--border-strong)] cursor-pointer transition space-y-1.5"
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <Award className="w-4 h-4 text-[var(--uii-navy-bright)]" />
            <span>Tryout Penuh CPMK 3</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
            25 soal gabungan ERD, Normalisasi 1NF–BCNF, &amp; SQL dua arah lengkap dengan analisis skor.
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenCheatSheet}
          className="card-surface p-5 text-left hover:border-[var(--border-strong)] cursor-pointer transition space-y-1.5"
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <BookMarked className="w-4 h-4 text-[var(--uii-navy-bright)]" />
            <span>Ringkasan Kilat H-1</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
            1 halaman contekan bersih: Crow’s Foot, 7 Aturan Pemetaan, 1NF–BCNF, &amp; 10 jebakan SQL.
          </p>
        </button>
      </section>

      {progress.completedLessons.length > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onResetProgress}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 bg-transparent border-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset progres belajar
          </button>
        </div>
      )}
    </div>
  );
}
