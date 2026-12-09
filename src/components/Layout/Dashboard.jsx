import { ArrowRight, RotateCcw } from 'lucide-react';
import { ALL_LESSONS, MODULES } from '../../data/curriculum';
import { ALL_PHP_LESSONS, PHP_MODULES, PHP_UPCOMING_MODULES } from '../../data/phpCurriculum';

export function Dashboard({
  activeTrack,
  onSelectTrack,
  progress,
  onStartLesson,
  onOpenLab,
  onOpenExam,
  onOpenCheatSheet,
  onResetProgress,
}) {
  const isPhp = activeTrack === 'cpmk4';
  const modules = isPhp ? PHP_MODULES : MODULES;
  const lessons = isPhp ? ALL_PHP_LESSONS : ALL_LESSONS;

  const trackLastId = progress.lastLessonByTrack?.[activeTrack] || lessons[0].id;
  const resumeLesson = lessons.find((l) => l.id === trackLastId) || lessons[0];

  const stageUnitsTotal = lessons.length * 3;
  const stageUnitsDone = lessons.reduce((acc, l) => {
    const st = progress.lessonStages?.[l.id] || {};
    return acc + (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
  }, 0);
  const trackPct = Math.round((stageUnitsDone / Math.max(1, stageUnitsTotal)) * 100);
  const passedExams = lessons.filter((l) => progress.lessonStages?.[l.id]?.exam).length;

  return (
    <div className="max-w-[880px] mx-auto space-y-10 pb-10">
      {/* Open Editorial Intro (no boxed SaaS hero card) */}
      <section className="space-y-6 pb-8 border-b border-[var(--border-subtle)]">
        {/* Track Selector Tabs */}
        <div className="flex flex-wrap items-center gap-6 border-b border-[var(--border-subtle)]">
          {[
            { id: 'cpmk3', code: 'CPMK 3', name: 'Database (P19–P21)' },
            { id: 'cpmk4', code: 'CPMK 4', name: 'PHP & Keamanan (P23–P24)' },
          ].map((t) => {
            const active = activeTrack === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`relative pb-3 text-sm bg-transparent border-0 cursor-pointer transition flex items-baseline gap-2 ${
                  active
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="font-mono text-xs">{t.code}</span>
                <span>{t.name}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--uii-navy)]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-3 max-w-2xl">
          <h1 className="font-serif-editorial text-3xl sm:text-[34px] font-semibold m-0 leading-[1.2] text-[var(--text-primary)]">
            {isPhp
              ? 'PHP Modern, Form, Sesi, dan Keamanan Web dari dasar.'
              : 'Belajar Database dari nol: ERD, Normalisasi, hingga SQL.'}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] m-0 leading-relaxed">
            {isPhp
              ? 'Catatan belajar bertahap untuk CPMK 4 (Pertemuan 23–24). Mulai dari cara kerja PHP di server, PHP 8 modern, form & sesi, hingga pertahanan OWASP, CSRF, dan PDO anti-SQL Injection.'
              : 'Catatan belajar bertahap untuk CPMK 3 (Pertemuan 19–21). Tiap bab dibagi menjadi bacaan ringkas, praktek langsung dengan petunjuk, lalu ujian bab otomatis.'}
          </p>
        </div>

        {/* Minimal hairline progress + single action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="space-y-1.5 min-w-[240px] flex-1 max-w-sm">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Progres {isPhp ? 'CPMK 4' : 'CPMK 3'}</span>
              <span className="font-mono text-[var(--text-primary)]">
                {trackPct}% · {passedExams}/{lessons.length} ujian bab
              </span>
            </div>
            <div className="h-[3px] bg-[var(--border-subtle)] overflow-hidden rounded-full">
              <div
                className="h-full bg-[var(--uii-navy)] transition-all duration-300"
                style={{ width: `${trackPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onStartLesson(resumeLesson.id)}
              className="btn-primary px-4 py-2.5 text-sm inline-flex items-center gap-2"
            >
              <span>
                {stageUnitsDone > 0 ? 'Lanjutkan materi' : 'Mulai dari bab pertama'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenExam}
              className="btn-outline px-4 py-2.5 text-sm"
            >
              Tryout
            </button>
          </div>
        </div>
      </section>

      {/* Syllabus / Table of Contents (Clean editorial list, no card-in-card nesting) */}
      <section className="space-y-9">
        {modules.map((mod) => (
          <div key={mod.id} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs text-[var(--uii-navy-bright)] mr-2.5">
                  {mod.code}
                </span>
                <h2 className="font-serif-editorial text-xl font-semibold m-0 inline">
                  {mod.title}
                </h2>
                <p className="text-xs sm:text-[13px] text-[var(--text-muted)] m-0 mt-1">
                  {mod.subtitle}
                </p>
              </div>
            </div>

            <div className="border-t border-b border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)] rounded-md px-4 sm:px-5">
              {mod.lessons.map((l, idx) => {
                const st = progress.lessonStages?.[l.id] || {};
                const chapterNum = `${mod.id.replace('p', '')}.${idx + 1}`;
                const doneCount = (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onStartLesson(l.id)}
                    className="w-full py-3.5 text-left bg-transparent border-0 cursor-pointer flex items-start sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-mono text-xs text-[var(--text-muted)] w-8 shrink-0">
                        {chapterNum}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
                          {l.title}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-1">
                          {l.oneLine}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-0.5 sm:pt-0">
                      <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
                        {doneCount === 3 ? 'selesai' : `${doneCount}/3`}
                      </span>
                      <span className="inline-flex items-center gap-1" title="Teori · Praktek · Ujian">
                        {['theory', 'practice', 'exam'].map((k) => (
                          <span
                            key={k}
                            className={`w-1.5 h-1.5 rounded-full ${
                              st[k] ? 'bg-emerald-600' : 'bg-[var(--border-strong)]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Upcoming CPMK 4 roadmap ("cicilan") */}
        {isPhp && (
          <div className="space-y-2.5 pt-2">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              Rencana cicilan materi berikutnya (CPMK 4)
            </div>
            <div className="border border-dashed border-[var(--border-strong)] rounded-md divide-y divide-[var(--border-subtle)] px-4 sm:px-5">
              {PHP_UPCOMING_MODULES.map((u) => (
                <div key={u.id} className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="font-mono text-xs text-[var(--text-muted)] mr-2">{u.code}</span>
                    <span className="text-sm font-medium text-[var(--text-secondary)]">{u.title}</span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">{u.subtitle}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Quiet Utility Links Row */}
      <section className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-6">
        <button
          type="button"
          onClick={() => onOpenLab(isPhp ? 'php_runner' : 'crowsfoot')}
          className="text-left bg-transparent border-0 p-0 cursor-pointer group space-y-1"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
            {isPhp ? 'Lab PHP & Keamanan →' : 'Lab Eksperimen Database →'}
          </div>
          <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
            {isPhp
              ? 'Coba PHP 8, simulasikan XSS vs htmlspecialchars, SQL Injection vs PDO, hash bcrypt, dan token CSRF.'
              : 'Simulator Crow’s Foot, penguji dependensi 1NF–3NF, pipeline eksekusi SQL, dan playground 5 dataset.'}
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenExam}
          className="text-left bg-transparent border-0 p-0 cursor-pointer group space-y-1"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
            Tryout {isPhp ? 'CPMK 4 (20 Soal)' : 'CPMK 3 (25 Soal)'} →
          </div>
          <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
            Latihan per topik dengan pembahasan langsung atau simulasi ujian berwaktu lengkap dengan rekap skor.
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenCheatSheet}
          className="text-left bg-transparent border-0 p-0 cursor-pointer group space-y-1"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
            Catatan Ringkas H-1 →
          </div>
          <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
            {isPhp
              ? 'Rangkuman satu halaman: sintaks PHP 8, form/sesi, checklist OWASP 2025, dan 10 jebakan umum.'
              : 'Rangkuman satu halaman: Crow’s Foot, 7 aturan pemetaan, 1NF–BCNF, urutan SQL, dan 10 jebakan umum.'}
          </p>
        </button>
      </section>

      {(progress.completedLessons.length > 0 || progress.examHistory.length > 0) && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onResetProgress}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 bg-transparent border-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset seluruh progres lokal
          </button>
        </div>
      )}
    </div>
  );
}
