import { Moon, Sun } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Beranda' },
  { id: 'course', label: 'Materi' },
  { id: 'labs', label: 'Lab' },
  { id: 'exam', label: 'Tryout' },
  { id: 'cheatsheet', label: 'Ringkasan' },
];

export function Navbar({
  activeView,
  onNavigate,
  activeTrack,
  onSelectTrack,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Typographic Masthead (no boxed icon badge) */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-baseline gap-2 text-left bg-transparent border-0 text-[var(--text-primary)] cursor-pointer p-0 shrink-0"
        >
          <span className="font-serif-editorial text-lg font-semibold tracking-tight">
            PABW Notes
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)] hidden sm:inline">
            SIF302
          </span>
        </button>

        {/* Underlined Editorial Nav */}
        <nav
          className="flex items-center gap-4 sm:gap-6 h-full overflow-x-auto scroller"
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

        {/* Right: Track Switcher (CPMK 3 | CPMK 4) + Quiet Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-mono"
            role="group"
            aria-label="Pilih sesi CPMK"
          >
            {[
              { id: 'cpmk3', label: 'CPMK 3' },
              { id: 'cpmk4', label: 'CPMK 4' },
            ].map((t) => {
              const selected = activeTrack === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTrack(t.id)}
                  className={`px-2 py-1 rounded-[4px] border-0 cursor-pointer transition font-mono ${
                    selected
                      ? 'bg-[var(--uii-navy)] text-white font-semibold'
                      : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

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
