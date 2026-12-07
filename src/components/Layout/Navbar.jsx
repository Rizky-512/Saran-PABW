import {
  Award,
  BookMarked,
  BookOpen,
  Database,
  FlaskConical,
  LayoutDashboard,
  Moon,
  Sun,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
  { id: 'course', label: 'Belajar dari 0', icon: BookOpen },
  { id: 'labs', label: 'Lab Bebas', icon: FlaskConical },
  { id: 'exam', label: 'Tryout CPMK 3', icon: Award },
  { id: 'cheatsheet', label: 'Ringkasan H-1', icon: BookMarked },
];

export function Navbar({ activeView, onNavigate, overallPct, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left bg-transparent border-0 text-[var(--text-primary)] cursor-pointer p-0 shrink-0"
        >
          <div className="w-8 h-8 rounded-xl bg-[var(--uii-navy)] text-white flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight">PABW DB Mastery</div>
            <div className="text-[11px] text-[var(--text-muted)] hidden sm:block">
              Belajar Database dari 0 · CPMK 3
            </div>
          </div>
        </button>

        {/* Center Nav */}
        <nav
          className="flex items-center gap-1 overflow-x-auto scroller py-1"
          aria-label="Navigasi utama"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-medium whitespace-nowrap cursor-pointer border-0 transition ${
                  active
                    ? 'bg-[var(--info-bg)] text-[var(--uii-navy-bright)] font-semibold'
                    : 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Quiet Progress + Eye-care Theme Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
            title="Progres keseluruhan belajar"
          >
            <span className="font-mono font-bold text-[var(--uii-navy-bright)]">{overallPct}%</span>
            <span>selesai</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-xl bg-[var(--bg-surface-alt)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer transition"
            aria-label={theme === 'dark' ? 'Beralih ke mode kertas hangat (terang)' : 'Beralih ke mode gelap lembut'}
            title={theme === 'dark' ? 'Mode Kertas Hangat (Terang)' : 'Mode Gelap Lembut'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--text-secondary)]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
