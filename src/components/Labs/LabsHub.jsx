import { Code2, FlaskConical, GitBranch, Workflow } from 'lucide-react';
import { CrowsFootLab } from './CrowsFootLab';
import { DependencyNormLab } from './DependencyNormLab';
import { QueryPipelineLab } from './QueryPipelineLab';
import { SqlSandboxLab } from './SqlSandboxLab';

const LAB_TABS = [
  { id: 'crowsfoot', label: 'Lab 1: Crow’s Foot & ERD', icon: GitBranch },
  { id: 'normalization', label: 'Lab 2: Dependensi & 1NF–3NF', icon: FlaskConical },
  { id: 'pipeline', label: 'Lab 3: Pipeline Eksekusi SQL', icon: Workflow },
  { id: 'sqlsandbox', label: 'Lab 4: SQL Sandbox & Auto-Grader', icon: Code2 },
];

export function LabsHub({
  activeLab,
  onSelectLab,
  completedChallenges,
  onChallengeComplete,
  onCompleteLab,
}) {
  return (
    <div className="space-y-5">
      <div className="card-surface p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold m-0">Laboratorium Interaktif CPMK 3</h2>
          <p className="text-xs text-[var(--text-secondary)] m-0 mt-0.5">
            Eksperimen langsung tanpa takut salah — semua diagram, uji dependensi, dan SQL berjalan real-time di browser.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {LAB_TABS.map((t) => {
            const Icon = t.icon;
            const active = activeLab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectLab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border transition ${
                  active
                    ? 'bg-[var(--uii-gold)] text-[#0c1a38] border-[#d9a300]'
                    : 'btn-outline'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeLab === 'crowsfoot' && <CrowsFootLab onCompleteLab={onCompleteLab} />}
      {activeLab === 'normalization' && <DependencyNormLab onCompleteLab={onCompleteLab} />}
      {activeLab === 'pipeline' && <QueryPipelineLab onCompleteLab={onCompleteLab} />}
      {activeLab === 'sqlsandbox' && (
        <SqlSandboxLab
          completedChallenges={completedChallenges}
          onChallengeComplete={onChallengeComplete}
          onCompleteLab={onCompleteLab}
        />
      )}
    </div>
  );
}
