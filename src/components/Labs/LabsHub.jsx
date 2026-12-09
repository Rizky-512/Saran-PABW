import { CrowsFootLab } from './CrowsFootLab';
import { DependencyNormLab } from './DependencyNormLab';
import { QueryPipelineLab } from './QueryPipelineLab';
import { SqlSandboxLab } from './SqlSandboxLab';
import { PhpRunnerLab } from './PhpRunnerLab';
import { PhpSecurityLab } from './PhpSecurityLab';

const LABS_BY_TRACK = {
  cpmk3: [
    { id: 'crowsfoot', label: '1. Crow’s Foot & ERD' },
    { id: 'normalization', label: '2. Dependensi & 1NF–3NF' },
    { id: 'pipeline', label: '3. Pipeline SQL' },
    { id: 'sqlsandbox', label: '4. SQL Sandbox' },
  ],
  cpmk4: [
    { id: 'php_runner', label: '1. Server PHP 8 & Anti-XSS' },
    { id: 'php_security', label: '2. SQLi vs PDO, Hash & CSRF' },
  ],
};

export function LabsHub({
  activeTrack,
  onSelectTrack,
  activeLab,
  onSelectLab,
  completedChallenges,
  onChallengeComplete,
  onCompleteLab,
}) {
  const tabs = LABS_BY_TRACK[activeTrack] || LABS_BY_TRACK.cpmk3;
  const currentLab = tabs.some((t) => t.id === activeLab) ? activeLab : tabs[0].id;

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial text-2xl font-semibold m-0">
              {activeTrack === 'cpmk4'
                ? 'Lab Praktik PHP & Keamanan Web (CPMK 4)'
                : 'Lab Praktik Database & SQL (CPMK 3)'}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] m-0 mt-1">
              {activeTrack === 'cpmk4'
                ? 'Eksperimen langsung di browser: request–response PHP 8, escape XSS, perbandingan SQLi vs PDO, bcrypt salt, dan token CSRF.'
                : 'Eksperimen langsung di browser: diagram Crow’s Foot, uji dependensi fungsional, pipeline query, dan 5 dataset SQLite.'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                onSelectTrack('cpmk3');
                onSelectLab('crowsfoot');
              }}
              className={`px-2.5 py-1 rounded border cursor-pointer ${
                activeTrack === 'cpmk3'
                  ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                  : 'btn-outline'
              }`}
            >
              Lab CPMK 3
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectTrack('cpmk4');
                onSelectLab('php_runner');
              }}
              className={`px-2.5 py-1 rounded border cursor-pointer ${
                activeTrack === 'cpmk4'
                  ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                  : 'btn-outline'
              }`}
            >
              Lab CPMK 4
            </button>
          </div>
        </div>

        {/* Clean underline sub-tabs */}
        <div className="flex flex-wrap gap-5">
          {tabs.map((t) => {
            const active = currentLab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectLab(t.id)}
                className={`relative pb-2 text-xs sm:text-[13px] bg-transparent border-0 cursor-pointer transition ${
                  active
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--uii-navy)]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {currentLab === 'crowsfoot' && <CrowsFootLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'normalization' && <DependencyNormLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'pipeline' && <QueryPipelineLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'sqlsandbox' && (
        <SqlSandboxLab
          completedChallenges={completedChallenges}
          onChallengeComplete={onChallengeComplete}
          onCompleteLab={onCompleteLab}
        />
      )}
      {currentLab === 'php_runner' && <PhpRunnerLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'php_security' && <PhpSecurityLab onCompleteLab={onCompleteLab} />}
    </div>
  );
}
