import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { TRACK_VISUALS } from '../Layout/trackTheme';
import { CrowsFootLab } from './CrowsFootLab';
import { DependencyNormLab } from './DependencyNormLab';
import { QueryPipelineLab } from './QueryPipelineLab';
import { SqlSandboxLab } from './SqlSandboxLab';
import { PhpRunnerLab } from './PhpRunnerLab';
import { PhpSecurityLab } from './PhpSecurityLab';
import { PhpPdoCrudLab } from './PhpPdoCrudLab';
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
    { id: 'pdo_crud', label: '3. Koneksi PDO & CRUD Mahasiswa (P25)' },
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
  const visual = TRACK_VISUALS[activeTrack] || TRACK_VISUALS.cpmk1a;
  const tabs = LABS_BY_TRACK[activeTrack] || LABS_BY_TRACK.cpmk1a;
  const currentLab = tabs.some((t) => t.id === activeLab) ? activeLab : tabs[0].id;

  return (
    <div className="space-y-6 pb-8">
      <div className="card-surface overflow-hidden">
        <div className="h-1.5" style={{ backgroundColor: visual.accent }} />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: visual.accent }}>
                Laboratorium Interaktif · {track.shortCode}
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold m-0 mt-0.5">
                Lab Praktik · {track.name}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0 mt-1">
                Eksperimen langsung di browser tanpa takut salah — ubah kode dan lihat hasilnya seketika.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              {TRACK_LIST.map((t) => {
                const tv = TRACK_VISUALS[t.id] || TRACK_VISUALS.cpmk1a;
                const active = activeTrack === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onSelectTrack(t.id);
                      onSelectLab(t.defaultLab);
                    }}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                      active ? 'text-white border-transparent' : 'btn-outline'
                    }`}
                    style={active ? { backgroundColor: tv.accent } : undefined}
                  >
                    {t.shortCode}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
            {tabs.map((t) => {
              const active = currentLab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectLab(t.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                    active ? 'text-white border-transparent shadow-sm' : 'btn-outline'
                  }`}
                  style={active ? { backgroundColor: visual.accent } : undefined}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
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
      {currentLab === 'pdo_crud' && <PhpPdoCrudLab onCompleteLab={onCompleteLab} />}
    </div>
  );
}
