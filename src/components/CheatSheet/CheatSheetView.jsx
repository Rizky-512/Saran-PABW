import { useState } from 'react';
import { AlertTriangle, BookMarked, Search } from 'lucide-react';
import { CHEAT_SHEET_DATA } from '../../data/cheatSheet';
import { CrowsFootMiniGlyph, DataTable } from '../Course/VisualBlocks';

export function CheatSheetView() {
  const [filter, setFilter] = useState('');

  const filteredTraps = CHEAT_SHEET_DATA.topTraps.filter((t) =>
    t.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="card-surface p-5 flex flex-wrap items-center justify-between gap-3 border-l-4 border-l-[var(--uii-gold)]">
        <div>
          <h2 className="text-xl font-extrabold m-0 flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-[var(--uii-gold)]" />
            Cheat Sheet Kilat H-1 Ujian CPMK 3
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0 mt-1">
            Ringkasan padat seluruh inti P19 (Crow’s Foot), P20 (1NF–BCNF &amp; 7 Aturan Pemetaan), dan P21 (Urutan Eksekusi SQL &amp; 10 Jebakan Terpopuler).
          </p>
        </div>
      </div>

      {/* 1. Crow's Foot Quick Visual Legend */}
      <div className="card-surface p-5 space-y-3">
        <h3 className="text-base font-bold m-0 text-[var(--uii-navy-bright)]">
          1. Simbol Ujung Crow’s Foot &amp; Dampaknya ke Tabel
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CHEAT_SHEET_DATA.crowsFoot.map((item) => (
            <div key={item.id} className="card-surface-alt p-3.5 flex items-center gap-3">
              <div className="rounded-lg px-2 py-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <CrowsFootMiniGlyph end={item.id} />
              </div>
              <div className="text-xs space-y-0.5">
                <div className="font-bold text-sm">
                  <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)] mr-1.5">
                    {item.symbol}
                  </span>
                  {item.name}
                </div>
                <div className="text-[var(--text-secondary)]">{item.tableImpact}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Normal Forms Matrix + Execution Order */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 card-surface p-5 space-y-3">
          <h3 className="text-base font-bold m-0 text-[var(--uii-navy-bright)]">
            2. Alur Diagnosis Normalisasi (1NF → 2NF → 3NF → BCNF)
          </h3>
          <DataTable
            headers={['Bentuk', 'Syarat Utama & Ciri Pelanggaran', 'Cara Perbaikan']}
            rows={CHEAT_SHEET_DATA.normalForms.map((n) => [n.nf, n.rule, n.fix])}
          />
        </div>

        <div className="lg:col-span-5 card-surface p-5 space-y-3">
          <h3 className="text-base font-bold m-0 text-[var(--uii-navy-bright)]">
            3. Urutan Eksekusi Logis SQL (Bukan Urutan Tulis!)
          </h3>
          <div className="space-y-2">
            {CHEAT_SHEET_DATA.executionOrder.map((ex) => (
              <div
                key={ex.step}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-xs"
              >
                <span className="w-6 h-6 rounded-full bg-[var(--uii-navy)] text-white font-mono font-bold flex items-center justify-center shrink-0">
                  {ex.step}
                </span>
                <div>
                  <div className="font-mono font-bold text-[var(--uii-navy-bright)]">{ex.clause}</div>
                  <div className="text-[var(--text-secondary)]">{ex.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 7 Mapping Rules */}
      <div className="card-surface p-5 space-y-3">
        <h3 className="text-base font-bold m-0 text-[var(--uii-navy-bright)]">
          4. Tujuh Aturan Pemetaan ERD → Skema Relasional (Urut 1 s.d. 7)
        </h3>
        <DataTable
          headers={['#', 'Kasus pada ERD', 'Hasil Pemetaan ke Tabel']}
          rows={CHEAT_SHEET_DATA.mappingRules.map((r) => [r.num, r.erd, r.result])}
        />
      </div>

      {/* 4. Top 10 Traps */}
      <div className="card-surface p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold m-0 text-[var(--uii-gold-text)] flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[var(--uii-gold)]" />
            5. Top 10 Jebakan Ujian CPMK 3 (Wajib Waspada!)
          </h3>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Cari kata kunci (mis. NULL, 2NF)..."
              aria-label="Filter jebakan ujian"
              className="pl-8 pr-3 py-1.5 rounded-lg text-xs bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {filteredTraps.map((trap, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-[var(--uii-gold-soft)] border border-[var(--uii-gold)]/40 text-xs leading-relaxed flex items-start gap-2.5"
            >
              <span className="font-mono font-extrabold text-[var(--uii-gold-text)] shrink-0">
                #{i + 1}
              </span>
              <span>{trap}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
