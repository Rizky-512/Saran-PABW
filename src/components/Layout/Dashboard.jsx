import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronUp,
  Clock,
  List,
  Play,
  RotateCcw,
} from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import {
  MODULE_VISUALS,
  QUICK_TOPICS_BY_TRACK,
  sumDurationMinutes,
  TRACK_VISUALS,
} from './trackTheme';
import { StudyRhythmPanel } from '../Study/StudySessionBar';
import { WarmupCard } from '../Study/WarmupCard';

function getTrackStats(track, lessonStages = {}) {
  const totalUnits = track.lessons.length * 3;
  const doneUnits = track.lessons.reduce((acc, l) => {
    const st = lessonStages[l.id] || {};
    return acc + (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
  }, 0);
  const passedExams = track.lessons.filter((l) => lessonStages[l.id]?.exam).length;
  return {
    totalUnits,
    doneUnits,
    passedExams,
    pct: Math.round((doneUnits / Math.max(1, totalUnits)) * 100),
  };
}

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
  const [expandedModuleId, setExpandedModuleId] = useState(null);

  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const trackVisual = TRACK_VISUALS[activeTrack] || TRACK_VISUALS.cpmk1a;
  const stats = getTrackStats(track, progress.lessonStages);
  const quickTopics = QUICK_TOPICS_BY_TRACK[activeTrack] || [];

  const trackLastId = progress.lastLessonByTrack?.[activeTrack] || track.lessons[0].id;
  const resumeLesson = track.lessons.find((l) => l.id === trackLastId) || track.lessons[0];

  const handleTopicClick = (topic) => {
    const act = topic.action;
    if (act.type === 'lesson') onStartLesson(act.id);
    else if (act.type === 'lab') onOpenLab(act.id);
    else if (act.type === 'exam') onOpenExam();
    else if (act.type === 'cheatsheet') onOpenCheatSheet();
  };

  return (
    <div className="max-w-[1140px] mx-auto space-y-10 pb-12">
      {/* ================= HERO / TRACK SWITCHER HEADER ================= */}
      <section className="card-surface p-6 sm:p-8 space-y-6">
        {/* Clean 4-Track Pill Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {TRACK_LIST.map((t) => {
            const active = activeTrack === t.id;
            const tv = TRACK_VISUALS[t.id] || TRACK_VISUALS.cpmk1a;
            const tStats = getTrackStats(t, progress.lessonStages);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onSelectTrack(t.id);
                  setExpandedModuleId(null);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition ${
                  active
                    ? 'text-white border-transparent shadow-sm'
                    : 'bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
                style={active ? { backgroundColor: tv.accent } : undefined}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#ffffff' : tv.accent }}
                />
                <span>{t.shortCode}</span>
                <span className={active ? 'text-white/80 font-normal' : 'text-[var(--text-muted)] font-normal hidden sm:inline'}>
                  {t.tabCode}
                </span>
                <span
                  className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {tStats.pct}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Title, Description & Primary Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-2.5">
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: trackVisual.accent }}
            >
              {trackVisual.eyebrow}
            </div>
            <h1 className="font-display text-2xl sm:text-[32px] font-extrabold m-0 leading-tight text-[var(--text-primary)]">
              {track.headline}
            </h1>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] m-0 leading-relaxed max-w-2xl">
              {track.summary}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-secondary)]">
                  Progres {track.shortCode}
                </span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">
                  {stats.pct}% · {stats.passedExams}/{track.lessons.length} bab lulus
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.pct}%`, backgroundColor: trackVisual.accent }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onStartLesson(resumeLesson.id)}
                className="flex-1 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white border-0 inline-flex items-center justify-center gap-2 cursor-pointer transition hover:brightness-105 active:scale-[0.985]"
                style={{ backgroundColor: trackVisual.accent }}
              >
                <span>{stats.doneUnits > 0 ? 'Lanjutkan Materi' : 'Mulai Belajar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenExam}
                className="btn-outline px-3.5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Award className="w-4 h-4" />
                <span>Tryout ({track.examBank.length})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEARNING TRACKS — 3-COLUMN STACKED CARDS ================= */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Learning Tracks · {track.shortCode}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold m-0 mt-0.5">
              Pilih Modul Belajar ({track.modules.length} Modul · {track.lessons.length} Bab)
            </h2>
          </div>
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Titik terisi = tahap selesai</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-2">
          {track.modules.map((mod) => {
            const mv = MODULE_VISUALS[mod.id] || {
              accent: trackVisual.accent,
              icon: trackVisual.icon,
              label: mod.code,
            };
            const ModIcon = mv.icon;
            const estMinutes = sumDurationMinutes(mod.lessons);

            // Compute next unfinished lesson in this module for primary CTA
            const nextUnfinished =
              mod.lessons.find((l) => {
                const st = progress.lessonStages?.[l.id] || {};
                return !(st.theory && st.practice && st.exam);
              }) || mod.lessons[0];

            // Compute module stage dots (3 dots per lesson -> or 1 dot per lesson for clean scannability + tooltip)
            const lessonStatusList = mod.lessons.map((l) => {
              const st = progress.lessonStages?.[l.id] || {};
              const count = (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
              return { lesson: l, st, count };
            });

            const totalModStages = mod.lessons.length * 3;
            const doneModStages = lessonStatusList.reduce((acc, item) => acc + item.count, 0);
            const modComplete = doneModStages === totalModStages;
            const modStarted = doneModStages > 0;
            const isExpanded = expandedModuleId === mod.id;

            return (
              <article key={mod.id} className="track-card-stack flex flex-col overflow-hidden">
                {/* Colored Header Strip */}
                <div
                  className="px-4 py-3 text-white flex items-center justify-between gap-3"
                  style={{ backgroundColor: mv.accent }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-white/18 flex items-center justify-center shrink-0">
                      <ModIcon className="w-4 h-4 text-white" />
                    </span>

                    {/* Progress Dots (reflecting each stage across the module's lessons) */}
                    <div
                      className="flex items-center gap-1.5"
                      title={`${doneModStages} dari ${totalModStages} tahap selesai`}
                    >
                      {lessonStatusList.map(({ lesson: l, count }) => {
                        const done = count === 3;
                        const partial = count > 0 && count < 3;
                        return (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => onStartLesson(l.id)}
                            title={`${l.title} (${count}/3 tahap)`}
                            aria-label={`Buka ${l.title} (${count}/3 tahap)`}
                            className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center p-0 cursor-pointer transition-transform hover:scale-125 ${
                              done
                                ? 'bg-white border-white text-emerald-700'
                                : partial
                                  ? 'bg-white/45 border-white'
                                  : 'bg-transparent border-white/60 hover:border-white'
                            }`}
                          >
                            {done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 text-[11px] font-medium text-white/95 shrink-0">
                    <Clock className="w-3 h-3 opacity-85" />
                    <span>
                      {mod.lessons.length} Bab · {estMinutes} mnt
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {mv.label}
                      </span>
                      {modComplete ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--success-border)]">
                          <CheckCircle2 className="w-3 h-3" /> Selesai
                        </span>
                      ) : modStarted ? (
                        <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                          {Math.round((doneModStages / totalModStages) * 100)}%
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-[17px] font-bold m-0 leading-snug text-[var(--text-primary)]">
                      {mod.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] m-0 leading-relaxed line-clamp-2">
                      {mod.subtitle}
                    </p>
                  </div>

                  {/* Expandable Direct Chapter Picker */}
                  {isExpanded && (
                    <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1 animate-pop-in">
                      {lessonStatusList.map(({ lesson: l, st, count }, idx) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => onStartLesson(l.id)}
                          className="w-full text-left px-2.5 py-2 rounded-lg bg-[var(--bg-surface-alt)] hover:bg-[var(--border-subtle)]/60 border-0 cursor-pointer flex items-center justify-between gap-2 transition text-xs"
                        >
                          <span className="truncate text-[var(--text-primary)] font-medium">
                            <span className="font-mono text-[11px] text-[var(--text-muted)] mr-1.5">
                              {idx + 1}.
                            </span>
                            {l.title}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0" title="Teori · Praktek · Ujian">
                            {count === 3 ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              ['theory', 'practice', 'exam'].map((k) => (
                                <span
                                  key={k}
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    st[k] ? 'bg-emerald-500' : 'bg-[var(--border-strong)]'
                                  }`}
                                />
                              ))
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStartLesson(nextUnfinished.id)}
                      className="px-4 py-2 rounded-lg text-xs font-semibold text-white border-0 inline-flex items-center gap-1.5 cursor-pointer transition hover:brightness-110 active:scale-[0.98]"
                      style={{ backgroundColor: mv.accent }}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>
                        {modComplete ? 'Ulangi Modul' : modStarted ? 'Lanjutkan' : 'Mulai Belajar'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? 'Tutup daftar bab' : `Lihat ${mod.lessons.length} bab di modul ini`}
                      title={isExpanded ? 'Tutup daftar bab' : 'Lihat daftar bab'}
                      className="w-9 h-9 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-alt)] border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer transition"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <List className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Upcoming roadmap cards for CPMK 4 ("cicilan") */}
          {track.upcoming?.map((u) => (
            <div
              key={u.id}
              className="rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-surface-alt)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                  {u.code}
                </span>
                <h3 className="font-display text-base font-bold m-0 text-[var(--text-secondary)]">
                  {u.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
                  {u.subtitle}
                </p>
              </div>
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                Slot siap ditambah saat materi perkuliahan tiba
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TOPICS QUICK GRID — 2 COL MOBILE / 4 COL DESKTOP ================= */}
      <section className="space-y-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Topics &amp; Akses Cepat
          </div>
          <h2 className="font-display text-xl font-bold m-0 mt-0.5">
            Loncat Langsung ke Topik &amp; Lab {track.shortCode}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {quickTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleTopicClick(topic)}
                className="topic-card p-3.5 text-left cursor-pointer flex items-center gap-3 group"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: `${topic.color}18`,
                    color: topic.color,
                  }}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                    {topic.title}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                    {topic.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= 1-HOUR STUDY RHYTHM & ACTIVE RECALL WARMUP ================= */}
      <section className="space-y-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Kebiasaan Belajar · 1 Jam / Hari
          </div>
          <h2 className="font-display text-xl font-bold m-0 mt-0.5">
            Ritme Fokus &amp; Pemanasan Cepat
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <StudyRhythmPanel session={session} />
          </div>
          <div className="lg:col-span-5">
            <WarmupCard questions={track.examBank} trackLabel={track.shortCode} />
          </div>
        </div>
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
