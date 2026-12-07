import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  KeyRound,
  Route,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CROWS_FOOT_ENDS,
  CROWS_FOOT_PRESETS,
  ERD_BUG_CASES,
  ERD_PATH_TESTS,
} from '../../data/erdCases';
import { CrowsFootMiniGlyph, CrowsFootSvg, SqlCodeBlock } from '../Course/VisualBlocks';

function analyzeCrowsFoot(entityA, entityB, endA, endB, verbAB, verbBA) {
  const infoA = CROWS_FOOT_ENDS.find((e) => e.id === endA);
  const infoB = CROWS_FOOT_ENDS.find((e) => e.id === endB);
  const aMany = infoA.max === 'N';
  const bMany = infoB.max === 'N';

  const phraseB =
    endB === 'one_only'
      ? 'tepat satu'
      : endB === 'zero_or_one'
        ? 'nol atau satu'
        : endB === 'one_or_many'
          ? 'minimal satu atau banyak'
          : 'nol atau banyak';
  const phraseA =
    endA === 'one_only'
      ? 'tepat satu'
      : endA === 'zero_or_one'
        ? 'nol atau satu'
        : endA === 'one_or_many'
          ? 'minimal satu atau banyak'
          : 'nol atau banyak';

  const sentenceAB = `Setiap ${entityA.name} ${verbAB} ${phraseB} ${entityB.name}.`;
  const sentenceBA = `Setiap ${entityB.name} ${verbBA} ${phraseA} ${entityA.name}.`;

  // M:N
  if (aMany && bMany) {
    const bridge = `${entityA.name.toLowerCase()}_${entityB.name.toLowerCase()}`;
    return {
      cardinality: 'M:N (Banyak ke Banyak)',
      ruleBadge: 'Aturan 5 — Wajib Tabel Jembatan',
      sentenceAB,
      sentenceBA,
      fkPlacement: `TIDAK ada FK di ${entityA.name} maupun ${entityB.name}! Buat tabel jembatan baru: \`${bridge}\` berisi FK \`${entityA.pk}\` dan FK \`${entityB.pk}\` sebagai PK gabungan.`,
      nullability: 'Kedua FK di tabel jembatan wajib NOT NULL (karena keduanya bagian dari Primary Key gabungan).',
      tables: [
        { name: entityA.name.toLowerCase(), cols: [`PK ${entityA.pk}`, 'atribut_lain'] },
        { name: entityB.name.toLowerCase(), cols: [`PK ${entityB.pk}`, 'atribut_lain'] },
        {
          name: bridge,
          highlight: true,
          cols: [`PK/FK ${entityA.pk} NOT NULL`, `PK/FK ${entityB.pk} NOT NULL`, 'atribut_relasi'],
        },
      ],
      ddl: `CREATE TABLE ${bridge} (
  ${entityA.pk} INT NOT NULL,
  ${entityB.pk} INT NOT NULL,
  PRIMARY KEY (${entityA.pk}, ${entityB.pk}),
  FOREIGN KEY (${entityA.pk}) REFERENCES ${entityA.name.toLowerCase()}(${entityA.pk}),
  FOREIGN KEY (${entityB.pk}) REFERENCES ${entityB.name.toLowerCase()}(${entityB.pk})
) ENGINE=InnoDB;`,
      dbmsDemo: {
        allowed: `Satu ${entityA.name} dapat berpasangan dengan banyak ${entityB.name}, dan sebaliknya.`,
        rejected: `Pasangan (${entityA.pk}, ${entityB.pk}) yang kembar ditolak oleh PK gabungan.`,
      },
    };
  }

  // 1:N (A is 1, B is N)
  if (!aMany && bMany) {
    const fkNotNull = infoA.min === 1;
    const nullClause = fkNotNull ? 'NOT NULL' : 'NULL';
    return {
      cardinality: '1:N (Satu ke Banyak)',
      ruleBadge: `Aturan 4 — FK di Sisi Banyak (${entityB.name})`,
      sentenceAB,
      sentenceBA,
      fkPlacement: `Salin PK sisi "satu" (\`${entityA.pk}\`) sebagai Foreign Key di tabel sisi "banyak" (\`${entityB.name.toLowerCase()}\`).`,
      nullability: fkNotNull
        ? `Ujung ${entityA.name} bertanda \`||\` (wajib 1) → kolom \`${entityB.name.toLowerCase()}.${entityA.pk}\` WAJIB \`NOT NULL\`.`
        : `Ujung ${entityA.name} bertanda \`|o\` (boleh 0) → kolom \`${entityB.name.toLowerCase()}.${entityA.pk}\` BOLEH \`NULL\` (partisipasi parsial, seperti Grant di HR!).`,
      tables: [
        { name: entityA.name.toLowerCase(), cols: [`PK ${entityA.pk}`, 'atribut_a'] },
        {
          name: entityB.name.toLowerCase(),
          highlight: true,
          cols: [`PK ${entityB.pk}`, `FK ${entityA.pk} (${nullClause})`, 'atribut_b'],
        },
      ],
      ddl: `CREATE TABLE ${entityB.name.toLowerCase()} (
  ${entityB.pk} INT PRIMARY KEY,
  ${entityA.pk} INT ${nullClause},
  FOREIGN KEY (${entityA.pk}) REFERENCES ${entityA.name.toLowerCase()}(${entityA.pk})
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;`,
      dbmsDemo: {
        allowed: fkNotNull
          ? `Banyak baris ${entityB.name} merujuk \`${entityA.pk} = 1\`, dan ${entityA.name} baru boleh belum punya ${entityB.name} (${infoB.min === 0 ? 'boleh 0' : 'wajib min 1 di aplikasi'}).`
          : `Baris ${entityB.name} dengan \`${entityA.pk} = NULL\` DITERIMA DBMS karena partisipasi parsial (\`|o\`).`,
        rejected: fkNotNull
          ? `Memasukkan ${entityB.name} dengan \`${entityA.pk} = NULL\` atau ID yang tidak ada di ${entityA.name} DITOLAK DBMS!`
          : `Memasukkan \`${entityA.pk} = 999\` yang tidak ada di ${entityA.name} DITOLAK (pelanggaran integritas referensial)!`,
      },
    };
  }

  // N:1 (A is N, B is 1)
  if (aMany && !bMany) {
    const fkNotNull = infoB.min === 1;
    const nullClause = fkNotNull ? 'NOT NULL' : 'NULL';
    return {
      cardinality: 'N:1 (Banyak ke Satu)',
      ruleBadge: `Aturan 4 — FK di Sisi Banyak (${entityA.name})`,
      sentenceAB,
      sentenceBA,
      fkPlacement: `Karena kaki gagak ada di sisi ${entityA.name}, maka FK \`${entityB.pk}\` diletakkan di tabel \`${entityA.name.toLowerCase()}\`!`,
      nullability: fkNotNull
        ? `Ujung ${entityB.name} bertanda \`||\` (wajib 1) → kolom \`${entityA.name.toLowerCase()}.${entityB.pk}\` WAJIB \`NOT NULL\`.`
        : `Ujung ${entityB.name} bertanda \`|o\` (boleh 0) → kolom \`${entityA.name.toLowerCase()}.${entityB.pk}\` BOLEH \`NULL\`.`,
      tables: [
        {
          name: entityA.name.toLowerCase(),
          highlight: true,
          cols: [`PK ${entityA.pk}`, `FK ${entityB.pk} (${nullClause})`, 'atribut_a'],
        },
        { name: entityB.name.toLowerCase(), cols: [`PK ${entityB.pk}`, 'atribut_b'] },
      ],
      ddl: `CREATE TABLE ${entityA.name.toLowerCase()} (
  ${entityA.pk} INT PRIMARY KEY,
  ${entityB.pk} INT ${nullClause},
  FOREIGN KEY (${entityB.pk}) REFERENCES ${entityB.name.toLowerCase()}(${entityB.pk})
) ENGINE=InnoDB;`,
      dbmsDemo: {
        allowed: `Banyak ${entityA.name} boleh menunjuk satu ${entityB.name} yang sama.`,
        rejected: fkNotNull
          ? `${entityA.name} tanpa \`${entityB.pk}\` (NULL) DITOLAK oleh NOT NULL.`
          : `Merujuk \`${entityB.pk}\` yang tidak terdaftar di ${entityB.name} DITOLAK DBMS.`,
      },
    };
  }

  // 1:1
  const bTotal = infoA.min === 1;
  const fkNotNull = bTotal;
  const nullClause = fkNotNull ? 'NOT NULL' : 'NULL';
  return {
    cardinality: '1:1 (Satu ke Satu)',
    ruleBadge: 'Aturan 3 — FK di Sisi Total + WAJIB UNIQUE',
    sentenceAB,
    sentenceBA,
    fkPlacement: `Letakkan FK \`${entityA.pk}\` di tabel \`${entityB.name.toLowerCase()}\` (sisi yang bergantung/total) dan WAJIB tambahkan batasan \`UNIQUE\`!`,
    nullability: `Tanpa \`UNIQUE\`, relasi 1:1 ini diam-diam berubah menjadi 1:N! Kolom FK bersifat \`${nullClause}\` karena ujung ${entityA.name} adalah \`${infoA.symbol}\`.`,
    tables: [
      { name: entityA.name.toLowerCase(), cols: [`PK ${entityA.pk}`, 'atribut_a'] },
      {
        name: entityB.name.toLowerCase(),
        highlight: true,
        cols: [`PK ${entityB.pk}`, `FK + UNIQUE ${entityA.pk} (${nullClause})`, 'atribut_b'],
      },
    ],
    ddl: `CREATE TABLE ${entityB.name.toLowerCase()} (
  ${entityB.pk} INT PRIMARY KEY,
  ${entityA.pk} INT ${nullClause} UNIQUE,
  FOREIGN KEY (${entityA.pk}) REFERENCES ${entityA.name.toLowerCase()}(${entityA.pk})
) ENGINE=InnoDB;`,
    dbmsDemo: {
      allowed: `Satu ${entityA.name} hanya terhubung ke maksimal satu ${entityB.name}.`,
      rejected: `Memasukkan baris ${entityB.name} kedua dengan \`${entityA.pk}\` yang sudah dipakai DITOLAK oleh constraint UNIQUE!`,
    },
  };
}

export function CrowsFootLab({ onCompleteLab }) {
  const [subTab, setSubTab] = useState('simulator');

  // Simulator state
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = CROWS_FOOT_PRESETS[presetIdx];
  const [endA, setEndA] = useState(preset.endA);
  const [endB, setEndB] = useState(preset.endB);

  // Bug hunter state
  const [bugCaseIdx, setBugCaseIdx] = useState(0);
  const [foundBugs, setFoundBugs] = useState({});
  const [wrongClickMsg, setWrongClickMsg] = useState('');

  // Path tester state
  const [pathAnswers, setPathAnswers] = useState({});

  const selectPreset = (idx) => {
    setPresetIdx(idx);
    setEndA(CROWS_FOOT_PRESETS[idx].endA);
    setEndB(CROWS_FOOT_PRESETS[idx].endB);
    onCompleteLab?.('crowsfoot');
  };

  const analysis = analyzeCrowsFoot(
    preset.entityA,
    preset.entityB,
    endA,
    endB,
    preset.verbAB,
    preset.verbBA
  );

  const activeBugCase = ERD_BUG_CASES[bugCaseIdx];
  const foundSet = new Set(foundBugs[activeBugCase.id] || []);

  const handleBugClick = (bugId, label) => {
    if (!bugId) {
      setWrongClickMsg(`"${label}" sudah benar — bukan kesalahan! Cari elemen lain yang mencurigakan.`);
      return;
    }
    setWrongClickMsg('');
    if (!foundSet.has(bugId)) {
      const nextList = [...foundSet, bugId];
      setFoundBugs((prev) => ({ ...prev, [activeBugCase.id]: nextList }));
      if (nextList.length === activeBugCase.bugs.length) {
        onCompleteLab?.('erd_bugs');
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'simulator', label: 'Simulator Crow’s Foot ↔ Tabel', icon: GitBranch },
          { id: 'bughunter', label: 'Detektif Kesalahan ERD', icon: Search },
          { id: 'pathtest', label: 'Uji Jalur Relasi (FK → PK)', icon: Route },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition ${
                active
                  ? 'btn-primary'
                  : 'btn-outline'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CROW'S FOOT <-> TABLE SIMULATOR */}
      {subTab === 'simulator' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left: Interactive Diagram & Controls */}
          <div className="xl:col-span-7 space-y-4">
            <div className="card-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold m-0">Pilih Studi Kasus / Ubah Ujung Crow’s Foot</h3>
                  <p className="text-xs text-[var(--text-secondary)] m-0 mt-0.5">
                    Klik tombol simbol di kiri atau kanan untuk melihat dampak real-time ke struktur tabel!
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                  {analysis.cardinality}
                </span>
              </div>

              {/* Preset chips */}
              <div className="flex flex-wrap gap-2">
                {CROWS_FOOT_PRESETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectPreset(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition ${
                      idx === presetIdx
                        ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                        : 'bg-[var(--bg-surface-alt)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              {/* Live SVG Diagram */}
              <div className="rounded-xl p-4 bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                <CrowsFootSvg
                  entityA={preset.entityA.name}
                  entityB={preset.entityB.name}
                  endA={endA}
                  endB={endB}
                  verb={preset.verbAB}
                />
              </div>

              {/* Controls for End A and End B */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card-surface-alt p-3.5 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wide text-[var(--uii-navy-bright)]">
                    Ujung Sisi {preset.entityA.name} (Menentukan NULL/NOT NULL jika sisi 1)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CROWS_FOOT_ENDS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setEndA(opt.id);
                          onCompleteLab?.('crowsfoot');
                        }}
                        className={`p-2 rounded-lg border text-left cursor-pointer transition flex flex-col gap-1 ${
                          endA === opt.id
                            ? 'border-[var(--uii-gold)] bg-[var(--uii-gold-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold">{opt.symbol}</span>
                          <CrowsFootMiniGlyph end={opt.id} />
                        </div>
                        <span className="text-[11px] font-semibold leading-tight">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="card-surface-alt p-3.5 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wide text-[var(--uii-navy-bright)]">
                    Ujung Sisi {preset.entityB.name}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CROWS_FOOT_ENDS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setEndB(opt.id);
                          onCompleteLab?.('crowsfoot');
                        }}
                        className={`p-2 rounded-lg border text-left cursor-pointer transition flex flex-col gap-1 ${
                          endB === opt.id
                            ? 'border-[var(--uii-gold)] bg-[var(--uii-gold-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold">{opt.symbol}</span>
                          <CrowsFootMiniGlyph end={opt.id} />
                        </div>
                        <span className="text-[11px] font-semibold leading-tight">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2-way sentences */}
              <div className="rounded-xl p-3.5 bg-[var(--info-bg)] border border-[var(--info-border)] space-y-1.5 text-sm">
                <div className="font-bold text-[var(--info-text)] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Cara Membaca Dua Arah:
                </div>
                <div>• {analysis.sentenceAB}</div>
                <div>• {analysis.sentenceBA}</div>
              </div>
            </div>
          </div>

          {/* Right: Live Table Translation & DBMS Behavior */}
          <div className="xl:col-span-5 space-y-4">
            <div className="card-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold m-0 flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[var(--uii-gold)]" />
                  Terjemahan ke Tabel Fisik
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                  {analysis.ruleBadge}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <p className="m-0">
                  <strong>Letak FK:</strong> {analysis.fkPlacement}
                </p>
                <p className="m-0 text-[var(--text-secondary)]">
                  <strong>Aturan NULL / UNIQUE:</strong> {analysis.nullability}
                </p>
              </div>

              {/* Mini schema cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {analysis.tables.map((t) => (
                  <div
                    key={t.name}
                    className={`rounded-xl border overflow-hidden ${
                      t.highlight
                        ? 'border-[var(--uii-gold)] ring-2 ring-[var(--uii-gold)]/30'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div
                      className={`px-3 py-1.5 text-xs font-mono font-bold ${
                        t.highlight
                          ? 'bg-[var(--uii-gold)] text-[#0c1a38]'
                          : 'bg-[var(--uii-navy)] text-white'
                      }`}
                    >
                      {t.name} {t.highlight ? '★' : ''}
                    </div>
                    <ul className="m-0 p-2.5 list-none space-y-1 text-xs font-mono bg-[var(--bg-surface)]">
                      {t.cols.map((c) => (
                        <li key={c} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--uii-navy-bright)]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* DDL Output */}
              <SqlCodeBlock title="SQL DDL (MySQL 8)" code={analysis.ddl} />

              {/* DBMS Acceptance/Rejection */}
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="p-3 rounded-lg bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)]">
                  <strong>✓ Diterima DBMS:</strong> {analysis.dbmsDemo.allowed}
                </div>
                <div className="p-3 rounded-lg bg-[var(--danger-bg)] border border-[var(--danger-border)] text-[var(--danger-text)]">
                  <strong>✗ Ditolak DBMS:</strong> {analysis.dbmsDemo.rejected}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ERD BUG HUNTER */}
      {subTab === 'bughunter' && (
        <div className="card-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold m-0">{activeBugCase.title}</h3>
              <p className="text-xs text-[var(--text-secondary)] m-0 mt-1">{activeBugCase.context}</p>
            </div>
            <div className="flex items-center gap-2">
              {ERD_BUG_CASES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setBugCaseIdx(i);
                    setWrongClickMsg('');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                    i === bugCaseIdx
                      ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                      : 'btn-outline'
                  }`}
                >
                  Kasus {i + 1}
                </button>
              ))}
              <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                Ditemukan: {foundSet.size} / {activeBugCase.bugs.length}
              </span>
            </div>
          </div>

          {wrongClickMsg && (
            <div className="p-3 rounded-xl bg-[var(--info-bg)] border border-[var(--info-border)] text-xs text-[var(--info-text)]">
              {wrongClickMsg}
            </div>
          )}

          {/* Clickable ERD Canvas */}
          <div className="p-5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-center gap-4">
            {/* Entity 1 */}
            {activeBugCase.entities.map((ent, idx) => (
              <div key={ent.id} className="contents">
                <div className="w-full md:w-64 rounded-xl border-2 border-rose-500/50 bg-[var(--bg-surface)] overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => handleBugClick(ent.nameBugId, `Nama entitas ${ent.name}`)}
                    className={`w-full px-3.5 py-2.5 text-left font-bold text-sm flex items-center justify-between cursor-pointer transition ${
                      ent.nameBugId && foundSet.has(ent.nameBugId)
                        ? 'bg-emerald-700 text-white'
                        : 'bg-rose-800 text-white hover:bg-rose-700'
                    }`}
                  >
                    <span>{ent.name}</span>
                    {ent.nameBugId && foundSet.has(ent.nameBugId) && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </button>
                  <div className="p-2.5 space-y-1.5">
                    {ent.noPkBugId && (
                      <button
                        type="button"
                        onClick={() => handleBugClick(ent.noPkBugId, 'Tidak ada Primary Key')}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-dashed cursor-pointer transition flex items-center justify-between ${
                          foundSet.has(ent.noPkBugId)
                            ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                            : 'bg-[var(--bg-surface-alt)] border-amber-500 text-[var(--uii-gold-text)] hover:bg-[var(--uii-gold-soft)]'
                        }`}
                      >
                        <span>(Klik di sini jika PK hilang!)</span>
                        {foundSet.has(ent.noPkBugId) && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>
                    )}
                    {ent.attrs.map((a) => {
                      const isFound = a.bugId && foundSet.has(a.bugId);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => handleBugClick(a.bugId, a.text)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer border transition flex items-center justify-between ${
                            isFound
                              ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--uii-gold)]'
                          }`}
                        >
                          <span>{a.text}</span>
                          {isFound && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Relation Connector between Entity 1 and Entity 2 */}
                {idx === 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      handleBugClick(activeBugCase.relation.bugId, activeBugCase.relation.label)
                    }
                    className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold border-2 cursor-pointer transition ${
                      activeBugCase.relation.bugId && foundSet.has(activeBugCase.relation.bugId)
                        ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                        : 'bg-[var(--bg-surface)] border-[var(--uii-navy-bright)] text-[var(--uii-navy-bright)] hover:bg-[var(--uii-gold-soft)]'
                    }`}
                  >
                    {activeBugCase.relation.label}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Found bugs checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeBugCase.bugs.map((b, i) => {
              const found = foundSet.has(b.id);
              return (
                <div
                  key={b.id}
                  className={`p-3 rounded-xl border text-xs transition ${
                    found
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
                      : 'bg-[var(--bg-surface-alt)] border-[var(--border-subtle)] opacity-65'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {found ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <span>
                      Kesalahan #{i + 1}: {found ? b.label : 'Belum ditemukan — klik elemen pada diagram!'}
                    </span>
                  </div>
                  {found && <p className="m-0 mt-1 text-[var(--text-secondary)]">Perbaikan: {b.fix}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ERD PATH TESTER */}
      {subTab === 'pathtest' && (
        <div className="space-y-3">
          <div className="card-surface p-4 text-sm text-[var(--text-secondary)]">
            <strong>Prinsip Slide P19 (Menguji ERD):</strong> Setiap pertanyaan bisnis harus bisa dijawab dengan menelusuri garis FK → PK. Jika tidak ada jalurnya, berarti ada entitas, atribut, atau FK yang hilang!
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ERD_PATH_TESTS.map((item) => {
              const picked = pathAnswers[item.id];
              const isCorrect = picked !== undefined && picked === item.answerable;
              return (
                <div key={item.id} className="card-surface p-4 space-y-3">
                  <div className="text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface-alt)] px-2.5 py-1.5 rounded-lg">
                    {item.schema}
                  </div>
                  <div className="text-sm font-bold">{item.question}</div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPathAnswers((prev) => ({ ...prev, [item.id]: true }))}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold cursor-pointer border ${
                        picked === true
                          ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                          : 'btn-outline'
                      }`}
                    >
                      ✓ Bisa Dijawab (Ada Jalur)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPathAnswers((prev) => ({ ...prev, [item.id]: false }))}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold cursor-pointer border ${
                        picked === false
                          ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]'
                          : 'btn-outline'
                      }`}
                    >
                      ✗ Tidak Ada Jalur
                    </button>
                  </div>
                  {picked !== undefined && (
                    <div
                      className={`p-3 rounded-xl text-xs border space-y-1.5 ${
                        isCorrect
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                          : 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {isCorrect ? 'Analisis Tepat!' : 'Belum Tepat — Cek Jalurnya:'}
                      </div>
                      {item.path.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1 font-mono font-bold">
                          {item.path.map((node, idx) => (
                            <span key={node} className="inline-flex items-center gap-1">
                              <span className="px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                                {node}
                              </span>
                              {idx < item.path.length - 1 && <span>→</span>}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="m-0 text-[var(--text-primary)]">{item.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
