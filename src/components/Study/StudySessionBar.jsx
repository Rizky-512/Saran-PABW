import { Eye, Pause, Play, RotateCcw, X } from 'lucide-react';

function fmtClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function EyeBreakNotice({ session }) {
  if (!session.breakBanner) return null;
  return (
    <div
      role="status"
      className="border-b border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-2.5 text-xs animate-pop-in"
    >
      <div className="max-w-[1180px] mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[var(--success-text)]">
          <Eye className="w-4 h-4 shrink-0" />
          <span>
            <strong>Jeda mata 2 menit ({fmtClock(session.phaseSecondsLeft)}):</strong>{' '}
            Alihkan pandangan ke objek jauh (±6 meter) selama 20 detik, lemaskan bahu, lalu minum air.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={session.skipBreak}
            className="btn-outline px-2.5 py-1 text-[11px]"
          >
            Lanjut sprint berikutnya
          </button>
          <button
            type="button"
            onClick={session.dismissBreakBanner}
            aria-label="Tutup pengingat jeda"
            className="p-1 bg-transparent border-0 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function StudyRhythmPanel({ session }) {
  return (
    <div className="card-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-sm font-bold text-[var(--text-primary)]">
            Target 1 Jam / Hari (3 × 18 menit + jeda mata)
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            Sesi pendek menjaga daya serap tetap tinggi tanpa membuat mata lelah.
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-mono text-sm font-bold px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
            {session.phase === 'break' ? 'Jeda ' : ''}
            {fmtClock(session.phaseSecondsLeft)}
          </span>
          <button
            type="button"
            onClick={session.toggleTimer}
            className={`${session.running ? 'btn-outline' : 'btn-primary'} px-3 py-1.5 text-xs inline-flex items-center gap-1.5`}
          >
            {session.running ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Jeda
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Mulai
              </>
            )}
          </button>
          <button
            type="button"
            onClick={session.triggerEyeBreak}
            title="Istirahatkan mata 2 menit (aturan 20-20-20)"
            aria-label="Istirahatkan mata 2 menit"
            className="btn-outline w-8 h-8 flex items-center justify-center"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={session.resetSprint}
            title="Reset timer sesi"
            aria-label="Reset timer sesi"
            className="btn-outline w-8 h-8 flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Daily progress bar + 7-day strip */}
      <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-secondary)]">
              Hari ini:{' '}
              <strong className="font-mono text-[var(--text-primary)]">
                {session.todayMinutes} / {session.dailyGoalMinutes} menit
              </strong>
              {session.sprintsCompletedToday > 0 && (
                <span className="text-[var(--text-muted)]">
                  {' '}· {session.sprintsCompletedToday} sprint
                </span>
              )}
            </span>
            <span className="font-mono text-[11px] font-semibold text-emerald-600">
              {session.dailyPct}%
            </span>
          </div>
          <div className="h-2 bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${session.dailyPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {session.last7Days.map((d) => {
            const level =
              d.mins >= 45
                ? 'bg-emerald-500'
                : d.mins >= 15
                  ? 'bg-emerald-400/70'
                  : d.mins > 0
                    ? 'bg-[var(--uii-navy)]/60'
                    : 'bg-[var(--border-subtle)]';
            return (
              <div
                key={d.key}
                className="flex flex-col items-center gap-1"
                title={`${d.label} (${d.key}): ${d.mins} menit`}
              >
                <span
                  className={`w-5 h-2.5 rounded-sm ${level} ${
                    d.isToday ? 'ring-2 ring-[var(--uii-navy)] ring-offset-1 ring-offset-[var(--bg-surface)]' : ''
                  }`}
                />
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
