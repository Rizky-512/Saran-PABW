import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { CrowsFootLab } from './CrowsFootLab';
import { DependencyNormLab } from './DependencyNormLab';
import { QueryPipelineLab } from './QueryPipelineLab';
import { SqlSandboxLab } from './SqlSandboxLab';
import { PhpRunnerLab } from './PhpRunnerLab';
import { PhpSecurityLab } from './PhpSecurityLab';
import { FrontendLayoutLab } from './FrontendLayoutLab';
import { HtmlCssSandboxLab } from './HtmlCssSandboxLab';
import { JsConsoleLab } from './JsConsoleLab';
import { DomStateLab } from './DomStateLab';

const LABS_BY_TRACK = {
  cpmk1a: [
    { id: 'frontend_layout', label: '1. Flexbox, Grid & Viewport (360–1024px)' },
    { id: 'html_css_sandbox', label: '2. Box Model, URL/HTTP & Editor HTML/CSS' },
  ],
  cpmk1b: [
    { id: 'js_console_lab', label: '1. JS Modern, Array Methods & fetch() Lab' },
    { id: 'dom_state_lab', label: '2. State Tunggal, localStorage & Vue 3' },
  ],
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
  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const tabs = LABS_BY_TRACK[activeTrack] || LABS_BY_TRACK.cpmk1a;
  const currentLab = tabs.some((t) => t.id === activeLab) ? activeLab : tabs[0].id;

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial text-2xl font-semibold m-0">
              Lab Praktik · {track.name}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] m-0 mt-1">
              Eksperimen interaktif langsung di browser — ubah kode, lihat dampaknya seketika.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {TRACK_LIST.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onSelectTrack(t.id);
                  onSelectLab(t.defaultLab);
                }}
                className={`px-2.5 py-1 rounded border cursor-pointer ${
                  activeTrack === t.id
                    ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                    : 'btn-outline'
                }`}
              >
                {t.shortCode}
              </button>
            ))}
          </div>
        </div>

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

      {currentLab === 'frontend_layout' && <FrontendLayoutLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'html_css_sandbox' && <HtmlCssSandboxLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'js_console_lab' && <JsConsoleLab onCompleteLab={onCompleteLab} />}
      {currentLab === 'dom_state_lab' && <DomStateLab onCompleteLab={onCompleteLab} />}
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
