import { ArrowRight, RotateCcw } from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { StudyRhythmPanel } from '../Study/StudySessionBar';
import { WarmupCard } from '../Study/WarmupCard';

export function Dashboard({
  activeTrack,
  onSelectTrack,
  progress,
  session,
  onStartLesson,
  onOpenLab,
  onOpenExam,
  onOpenCheatSheet,
  onResetProgress,
}) {
  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const { modules, lessons } = track;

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
    <div className="max-w-[900px] mx-auto space-y-8 pb-10">
      {/* Open Editorial Header + 4-Block Track Switcher */}
      <section className="space-y-6 pb-7 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-5 overflow-x-auto scroller border-b border-[var(--border-subtle)]">
          {TRACK_LIST.map((t) => {
            const active = activeTrack === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`relative pb-3 text-xs sm:text-sm whitespace-nowrap bg-transparent border-0 cursor-pointer transition flex items-baseline gap-1.5 ${
                  active
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="font-mono text-[11px]">{t.shortCode}</span>
                <span>{t.tabCode}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--uii-navy)]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5 max-w-2xl">
          <h1 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold m-0 leading-[1.2] text-[var(--text-primary)]">
            {track.headline}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] m-0 leading-relaxed">
            {track.summary}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="space-y-1.5 min-w-[240px] flex-1 max-w-sm">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Progres {track.shortCode}</span>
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
              <span>{stageUnitsDone > 0 ? 'Lanjutkan materi' : 'Mulai dari bab pertama'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={onOpenExam} className="btn-outline px-4 py-2.5 text-sm">
              Tryout
            </button>
          </div>
        </div>
      </section>

      {/* Evidence-based 1-Hour Daily Study Rhythm + Low-Friction Active Recall Warmup */}
      <div className="space-y-3">
        <StudyRhythmPanel session={session} />
        <WarmupCard questions={track.examBank} trackLabel={track.shortCode} />
      </div>

      {/* Clean Syllabus / Table of Contents */}
      <section className="space-y-8">
        {modules.map((mod) => (
          <div key={mod.id} className="space-y-2.5">
            <div>
              <span className="font-mono text-xs text-[var(--uii-navy-bright)] mr-2.5">
                {mod.code}
              </span>
              <h2 className="font-serif-editorial text-xl font-semibold m-0 inline">{mod.title}</h2>
              <p className="text-xs sm:text-[13px] text-[var(--text-muted)] m-0 mt-0.5">
                {mod.subtitle}
              </p>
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

        {track.upcoming?.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              Rencana cicilan materi berikutnya ({track.shortCode})
            </div>
            <div className="border border-dashed border-[var(--border-strong)] rounded-md divide-y divide-[var(--border-subtle)] px-4 sm:px-5">
              {track.upcoming.map((u) => (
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

      {/* Quiet Utility Row */}
      <section className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-6">
        <button
          type="button"
          onClick={() => onOpenLab(track.defaultLab)}
          className="text-left bg-transparent border-0 p-0 cursor-pointer group space-y-1"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
            Lab Praktik {track.shortCode} →
          </div>
          <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
            Eksperimen langsung tanpa takut salah — semua kode dan simulasi jalan lokal di browser.
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenExam}
          className="text-left bg-transparent border-0 p-0 cursor-pointer group space-y-1"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--uii-navy-bright)] transition">
            Tryout {track.shortCode} ({track.examBank.length} Soal) →
          </div>
          <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
            Latihan per topik dengan pembahasan langsung atau simulasi ujian berwaktu.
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
            Rangkuman satu halaman padat berisi pola inti &amp; 10 jebakan yang paling sering muncul.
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
            <RotateCcw className="w-3.5 h-3.5" /> Reset progres belajar
          </button>
        </div>
      )}
    </div>
  );
}
