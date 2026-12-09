import { BookOpen, Moon, Pause, Play, Sun } from 'lucide-react';
import { TRACK_LIST } from '../../data/tracks';
import { TRACK_VISUALS } from './trackTheme';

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
  const visual = TRACK_VISUALS[activeTrack] || TRACK_VISUALS.cpmk1a;

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Clean Brand Mark */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left bg-transparent border-0 text-[var(--text-primary)] cursor-pointer p-0 shrink-0 group"
        >
          <span
            className="w-8 h-8 rounded-lg text-white flex items-center justify-center shadow-sm transition-transform group-hover:scale-105"
            style={{ backgroundColor: visual.accent }}
          >
            <BookOpen className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-[15px] font-bold tracking-tight">PABW Notes</div>
            <div className="text-[11px] text-[var(--text-muted)] hidden sm:block">
              SIF302 · Belajar Web Bertahap
            </div>
          </div>
        </button>

        {/* Center Navigation */}
        <nav
          className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scroller py-1"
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
                className={`px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap cursor-pointer border-0 transition ${
                  active
                    ? 'font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-alt)]'
                    : 'font-medium text-[var(--text-muted)] bg-transparent hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]/70'
                }`}
                style={
                  active
                    ? {
                        backgroundColor: visual.accentSoft,
                        color: theme === 'dark' ? visual.accentDarkText : visual.accent,
                      }
                    : undefined
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Track Switcher + Sprint Timer + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex items-center">
            <span
              className="w-2 h-2 rounded-full absolute left-2.5 pointer-events-none"
              style={{ backgroundColor: visual.accent }}
              aria-hidden="true"
            />
            <select
              value={activeTrack}
              onChange={(e) => onSelectTrack(e.target.value)}
              aria-label="Pilih blok materi CPMK"
              className="pl-6 pr-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-medium text-xs cursor-pointer"
            >
              {TRACK_LIST.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortCode} · {t.tabCode}
                </option>
              ))}
            </select>
          </div>

          {session && (
            <button
              type="button"
              onClick={session.toggleTimer}
              title={`Timer fokus 18 menit (${session.todayMinutes}/${session.dailyGoalMinutes} menit hari ini)`}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer transition"
            >
              {session.running ? (
                <Pause className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>{fmtShortClock(session.phaseSecondsLeft)}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-lg bg-[var(--bg-surface-alt)] hover:bg-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer transition"
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
