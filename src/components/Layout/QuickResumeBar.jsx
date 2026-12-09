import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { TRACK_VISUALS } from './trackTheme';

export function QuickResumeBar({
  visible,
  onDismiss,
  activeTrack,
  progress,
  onResumeLesson,
}) {
  if (!visible) return null;

  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const visual = TRACK_VISUALS[activeTrack] || TRACK_VISUALS.cpmk1a;

  const lastId = progress.lastLessonByTrack?.[activeTrack] || track.lessons[0].id;
  const resumeLesson = track.lessons.find((l) => l.id === lastId) || track.lessons[0];

  const totalStages = track.lessons.length * 3;
  const doneStages = track.lessons.reduce((acc, l) => {
    const st = progress.lessonStages?.[l.id] || {};
    return acc + (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
  }, 0);
  const pct = Math.round((doneStages / Math.max(1, totalStages)) * 100);

  return (
    <div
      className="border-b border-[var(--border-subtle)] text-xs"
      style={{ backgroundColor: visual.accentSoft }}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-white shrink-0"
            style={{ backgroundColor: visual.accent }}
          >
            {pct === 100 ? <CheckCircle2 className="w-3 h-3" /> : null}
            <span>{pct}%</span>
          </span>
          <span className="text-[var(--text-primary)] truncate">
            <strong className="font-semibold">{track.shortCode}:</strong>{' '}
            {doneStages > 0 ? (
              <>
                Lanjutkan materi terakhir — <span className="font-medium">{resumeLesson.title}</span>
              </>
            ) : (
              <>
                Siap mulai? Bab pertama: <span className="font-medium">{resumeLesson.title}</span>
              </>
            )}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onResumeLesson(resumeLesson.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold text-white border-0 cursor-pointer transition hover:brightness-110"
            style={{ backgroundColor: visual.accent }}
          >
            <span>{doneStages > 0 ? 'Lanjutkan Materi Terakhir' : 'Mulai Sekarang'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup bar lanjutkan cepat"
            className="w-6 h-6 rounded-md bg-transparent hover:bg-black/5 dark:hover:bg-white/10 border-0 text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
