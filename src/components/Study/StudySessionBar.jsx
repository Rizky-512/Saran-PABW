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
      className="border-b border-[var(--border-subtle)] bg-[var(--success-bg)] px-4 py-2.5 text-xs"
    >
      <div className="max-w-[1140px] mx-auto flex flex-wrap items-center justify-between gap-3">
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
    <section className="card-surface p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-[var(--text-primary)]">
            Ritme Belajar Harian · Target 1 Jam (3 × 18 menit + jeda mata)
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            Dibagi sesi pendek agar fokus tetap terjaga tanpa kelelahan kognitif.
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-semibold px-2.5 py-1 rounded bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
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
                <Play className="w-3.5 h-3.5" /> Mulai 18 mnt
              </>
            )}
          </button>
          <button
            type="button"
            onClick={session.triggerEyeBreak}
            title="Istirahatkan mata 2 menit (aturan 20-20-20)"
            className="btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
          >
            <Eye className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Jeda mata</span>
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

      {/* Daily progress hairline + quiet 7-day consistency */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
        <div className="sm:col-span-7 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-secondary)]">
              Hari ini: <strong className="font-mono">{session.todayMinutes} / {session.dailyGoalMinutes} menit</strong>
              {session.sprintsCompletedToday > 0 && (
                <span className="text-[var(--text-muted)]">
                  {' '}· {session.sprintsCompletedToday} sprint selesai
                </span>
              )}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {session.dailyPct}%
            </span>
          </div>
          <div className="h-[3px] bg-[var(--border-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${session.dailyPct}%` }}
            />
          </div>
        </div>

        <div className="sm:col-span-5 flex items-center justify-start sm:justify-end gap-2">
          {session.last7Days.map((d) => {
            const level =
              d.mins >= 45
                ? 'bg-emerald-600'
                : d.mins >= 15
                  ? 'bg-emerald-500/60'
                  : d.mins > 0
                    ? 'bg-[var(--uii-navy)]/55'
                    : 'bg-[var(--border-subtle)]';
            return (
              <div
                key={d.key}
                className="flex flex-col items-center gap-1"
                title={`${d.label} (${d.key}): ${d.mins} menit`}
              >
                <span
                  className={`w-5 h-2 rounded-[2px] ${level} ${
                    d.isToday ? 'ring-1 ring-[var(--text-primary)] ring-offset-1 ring-offset-[var(--bg-surface)]' : ''
                  }`}
                />
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
