import { useState } from 'react';
import { Search } from 'lucide-react';
import { TRACK_LIST, TRACKS_BY_ID } from '../../data/tracks';
import { CHEAT_SHEET_DATA } from '../../data/cheatSheet';
import { PHP_CHEAT_SHEET_DATA } from '../../data/phpCheatSheet';
import { FE1_CHEAT_SHEET_DATA } from '../../data/fe1CheatSheet';
import { FE2_CHEAT_SHEET_DATA } from '../../data/fe2CheatSheet';
import { CrowsFootMiniGlyph, DataTable } from '../Course/VisualBlocks';
import { TRACK_VISUALS } from '../Layout/trackTheme';

function KeyDetailList({ rows }) {
  return (
    <div className="card-surface divide-y divide-[var(--border-subtle)]">
      {rows.map((r) => (
        <div key={r.item} className="px-4 py-3 text-xs sm:text-[13px] grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
          <div className="sm:col-span-3 font-semibold text-[var(--text-primary)]">{r.item}</div>
          <div className="sm:col-span-9 text-[var(--text-secondary)] leading-relaxed">{r.detail}</div>
        </div>
      ))}
    </div>
  );
}

export function CheatSheetView({ activeTrack, onSelectTrack }) {
  const [filter, setFilter] = useState('');
  const track = TRACKS_BY_ID[activeTrack] || TRACK_LIST[0];
  const trackVis = TRACK_VISUALS[track.id] || TRACK_VISUALS.cpmk3;
  const TrackIcon = trackVis.icon;

  const traps =
    activeTrack === 'cpmk1a'
      ? FE1_CHEAT_SHEET_DATA.topTraps
      : activeTrack === 'cpmk1b'
        ? FE2_CHEAT_SHEET_DATA.topTraps
        : activeTrack === 'cpmk4'
          ? PHP_CHEAT_SHEET_DATA.topTraps
          : CHEAT_SHEET_DATA.topTraps;

  const filteredTraps = traps.filter((t) => t.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="max-w-[960px] mx-auto space-y-7 pb-8">
      <div className="card-surface overflow-hidden">
        <div className="h-1.5 w-full" style={{ backgroundColor: trackVis.accent }} />
        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
              style={{ backgroundColor: trackVis.accent }}
            >
              <TrackIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Ringkasan Cepat H-1 · {track.tabCode}
              </div>
              <h1 className="font-serif-editorial text-xl sm:text-[24px] font-bold m-0 mt-0.5 leading-snug">
                Catatan Ringkas — {track.shortCode} ({track.name})
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0 mt-1">
                Rangkuman padat satu halaman untuk tinjauan cepat sebelum ujian ({track.tabCode}).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {TRACK_LIST.map((t) => {
              const tVis = TRACK_VISUALS[t.id] || TRACK_VISUALS.cpmk3;
              const isActive = activeTrack === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSelectTrack(t.id);
                    setFilter('');
                  }}
                  className={`px-3 py-1.5 rounded-lg border cursor-pointer font-semibold transition inline-flex items-center gap-1.5 ${
                    isActive ? 'text-white shadow-xs' : 'btn-outline'
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: tVis.accent, borderColor: tVis.accent }
                      : undefined
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: isActive ? '#ffffff' : tVis.accent }}
                  />
                  {t.shortCode}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===================== CPMK 1 BLOK 1 (P2-P6) ===================== */}
      {activeTrack === 'cpmk1a' && (
        <>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              1. Sejarah Web, URL, HTTP &amp; Status Code (P2)
            </h2>
            <KeyDetailList rows={FE1_CHEAT_SHEET_DATA.webHttp} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              2. HTML5 Semantik, Form, Media &amp; WCAG 2.2 (P3)
            </h2>
            <KeyDetailList rows={FE1_CHEAT_SHEET_DATA.htmlA11y} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              3. CSS Token, Flexbox, Grid &amp; Responsive Mobile-First (P4–P6)
            </h2>
            <KeyDetailList rows={FE1_CHEAT_SHEET_DATA.cssLayout} />
          </section>
        </>
      )}

      {/* ===================== CPMK 1 BLOK 2 (P8-P12) ===================== */}
      {activeTrack === 'cpmk1b' && (
        <>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              1. JavaScript Modern, Fungsi Murni &amp; Array Methods (P8)
            </h2>
            <KeyDetailList rows={FE2_CHEAT_SHEET_DATA.jsCore} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              2. DOM, Event Delegation, fetch &amp; JSON (P9–P10)
            </h2>
            <KeyDetailList rows={FE2_CHEAT_SHEET_DATA.domAsync} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              3. Modul ES, State, localStorage &amp; Vite/Vue 3 (P11–P12)
            </h2>
            <KeyDetailList rows={FE2_CHEAT_SHEET_DATA.modulesVue} />
          </section>
        </>
      )}

      {/* ===================== CPMK 3 (DATABASE P19-P21) ===================== */}
      {activeTrack === 'cpmk3' && (
        <>
          <section className="space-y-3">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              1. Simbol Ujung Crow’s Foot &amp; Dampaknya ke Tabel
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CHEAT_SHEET_DATA.crowsFoot.map((item) => (
                <div key={item.id} className="card-surface p-3.5 flex items-center gap-3">
                  <div className="rounded px-2 py-1 bg-[var(--bg-surface-alt)] border border-[var(--border-subtle)]">
                    <CrowsFootMiniGlyph end={item.id} />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <div className="font-semibold text-sm">
                      <span className="font-mono text-xs text-[var(--uii-navy-bright)] mr-2">
                        {item.symbol}
                      </span>
                      {item.name}
                    </div>
                    <div className="text-[var(--text-secondary)]">{item.tableImpact}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="font-serif-editorial text-lg font-semibold m-0">
                2. Diagnosis Normalisasi (1NF → 2NF → 3NF → BCNF)
              </h2>
              <DataTable
                headers={['Bentuk', 'Syarat Utama & Pelanggaran', 'Perbaikan']}
                rows={CHEAT_SHEET_DATA.normalForms.map((n) => [n.nf, n.rule, n.fix])}
              />
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h2 className="font-serif-editorial text-lg font-semibold m-0">
                3. Urutan Eksekusi Logis SQL
              </h2>
              <div className="card-surface divide-y divide-[var(--border-subtle)]">
                {CHEAT_SHEET_DATA.executionOrder.map((ex) => (
                  <div key={ex.step} className="flex items-start gap-3 px-3.5 py-2.5 text-xs">
                    <span className="font-mono font-semibold text-[var(--text-muted)] w-4 shrink-0">
                      {ex.step}.
                    </span>
                    <div>
                      <div className="font-mono font-semibold text-[var(--uii-navy-bright)]">
                        {ex.clause}
                      </div>
                      <div className="text-[var(--text-secondary)] mt-0.5">{ex.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              4. Tujuh Aturan Pemetaan ERD → Skema Relasional
            </h2>
            <DataTable
              headers={['#', 'Kasus pada ERD', 'Hasil Pemetaan ke Tabel']}
              rows={CHEAT_SHEET_DATA.mappingRules.map((r) => [r.num, r.erd, r.result])}
            />
          </section>
        </>
      )}

      {/* ===================== CPMK 4 (PHP P23-P25) ===================== */}
      {activeTrack === 'cpmk4' && (
        <>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              1. Inti Sintaks &amp; Fitur PHP 8 Modern (P23)
            </h2>
            <DataTable
              headers={['Topik', 'Pola Sintaks', 'Catatan Penting']}
              rows={PHP_CHEAT_SHEET_DATA.php8Core.map((r) => [r.topic, r.syntax, r.note])}
            />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              2. Struktur File, .env, Form &amp; Validasi (P23–P24)
            </h2>
            <KeyDetailList rows={PHP_CHEAT_SHEET_DATA.formAndFiles} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              3. Lima Fungsi Akses Data PDO CRUD — mahasiswa_repo.php (P25)
            </h2>
            <DataTable
              headers={['Fungsi Repo', 'Perintah SQL', 'Nilai Balik', 'Dipanggil Oleh']}
              rows={PHP_CHEAT_SHEET_DATA.pdoCrudRepo.map((r) => [r.fn, r.sql, r.ret, r.caller])}
            />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              4. Koneksi PDO, Pemisahan Lapisan &amp; 7 Cek Keamanan CRUD (P25)
            </h2>
            <KeyDetailList rows={PHP_CHEAT_SHEET_DATA.pdoLayers} />
          </section>
          <section className="space-y-2.5">
            <h2 className="font-serif-editorial text-lg font-semibold m-0">
              5. Peta OWASP Top 10:2025 &amp; Pertahanan PHP (P24–P25)
            </h2>
            <DataTable
              headers={['OWASP 2025', 'Ancaman', 'Penawar di PHP']}
              rows={PHP_CHEAT_SHEET_DATA.securityChecklist.map((s) => [s.owasp, s.threat, s.defense])}
            />
          </section>
        </>
      )}

      {/* Top 10 Traps */}
      <section className="space-y-3 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-editorial text-lg font-semibold m-0">
            Sepuluh Jebakan Umum {track.shortCode}
          </h2>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Cari kata kunci..."
              aria-label="Filter jebakan"
              className="pl-8 pr-3 py-1.5 rounded-md text-xs bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
            />
          </div>
        </div>
        <ol className="m-0 p-0 list-none card-surface divide-y divide-[var(--border-subtle)]">
          {filteredTraps.map((trap, i) => (
            <li key={i} className="px-4 py-3 text-xs sm:text-[13px] leading-relaxed flex items-baseline gap-3">
              <span className="font-mono text-xs text-[var(--text-muted)] w-6 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-[var(--text-primary)]">{trap}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
