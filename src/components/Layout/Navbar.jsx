import { Moon, Pause, Play, Sun } from 'lucide-react';
import { TRACK_LIST } from '../../data/tracks';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Beranda' },
  { id: 'course', label: 'Materi' },
  { id: 'labs', label: 'Lab' },
  { id: 'exam', label: 'Tryout' },
  { id: 'cheatsheet', label: 'Ringkasan' },
];

function fmtShortClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function Navbar({
  activeView,
  onNavigate,
  activeTrack,
  onSelectTrack,
  theme,
  onToggleTheme,
  session,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Typographic Masthead */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-baseline gap-2 text-left bg-transparent border-0 text-[var(--text-primary)] cursor-pointer p-0 shrink-0"
        >
          <span className="font-serif-editorial text-lg font-semibold tracking-tight">
            PABW Notes
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)] hidden lg:inline">
            SIF302
          </span>
        </button>

        {/* Underlined Editorial Nav */}
        <nav
          className="flex items-center gap-3.5 sm:gap-5 h-full overflow-x-auto scroller"
          aria-label="Navigasi utama"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative h-full inline-flex items-center px-0.5 text-[13px] whitespace-nowrap cursor-pointer bg-transparent border-0 transition ${
                  active
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] font-normal'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--uii-navy)]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Track Selector + Quiet Sprint Clock + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={activeTrack}
            onChange={(e) => onSelectTrack(e.target.value)}
            aria-label="Pilih blok materi CPMK"
            className="px-2 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-[11px] cursor-pointer"
          >
            {TRACK_LIST.map((t) => (
              <option key={t.id} value={t.id}>
                {t.shortCode} · {t.tabCode}
              </option>
            ))}
          </select>

          {session && (
            <button
              type="button"
              onClick={session.toggleTimer}
              title={`Timer fokus 18 menit (${session.todayMinutes}/${session.dailyGoalMinutes} menit hari ini)`}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-alt)] text-[11px] font-mono text-[var(--text-secondary)] cursor-pointer transition"
            >
              {session.running ? (
                <Pause className="w-3 h-3 text-emerald-600" />
              ) : (
                <Play className="w-3 h-3" />
              )}
              <span>{fmtShortClock(session.phaseSecondsLeft)}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-md bg-transparent hover:bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent hover:border-[var(--border-subtle)] flex items-center justify-center cursor-pointer transition"
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
