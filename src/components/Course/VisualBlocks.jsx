import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Renders one end of a Crow's Foot connector.
 * side = 'left' means attached to Entity A (at x = xBase, extending right)
 * side = 'right' means attached to Entity B (at x = xBase, extending left)
 */
function CrowsFootEndGlyph({ end, side, xBase, yMid }) {
  const dir = side === 'left' ? 1 : -1;
  const stroke = 'currentColor';

  const isMany = end === 'one_or_many' || end === 'zero_or_many';
  const isZero = end === 'zero_or_one' || end === 'zero_or_many';

  // Outer marker (closer to entity box): crow's foot or vertical bar
  const outerX1 = xBase;
  const outerX2 = xBase + dir * 18;
  // Inner marker (further from entity box): vertical bar (1) or circle (0)
  const innerX = xBase + dir * 26;

  return (
    <g stroke={stroke} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {isMany ? (
        <>
          <line x1={outerX2} y1={yMid} x2={outerX1} y2={yMid - 11} />
          <line x1={outerX2} y1={yMid} x2={outerX1} y2={yMid} />
          <line x1={outerX2} y1={yMid} x2={outerX1} y2={yMid + 11} />
        </>
      ) : (
        <line x1={xBase + dir * 11} y1={yMid - 10} x2={xBase + dir * 11} y2={yMid + 10} />
      )}

      {isZero ? (
        <circle
          cx={innerX}
          cy={yMid}
          r="6.5"
          fill="var(--bg-surface)"
          stroke={stroke}
          strokeWidth="2.4"
        />
      ) : (
        <line x1={innerX - dir * 4} y1={yMid - 10} x2={innerX - dir * 4} y2={yMid + 10} />
      )}
    </g>
  );
}

export function CrowsFootSvg({
  entityA = 'PELANGGAN',
  entityB = 'SEWA',
  endA = 'one_only',
  endB = 'zero_or_many',
  verb = 'melakukan',
  compact = false,
}) {
  const width = compact ? 520 : 620;
  const height = compact ? 102 : 120;
  const boxW = compact ? 148 : 172;
  const boxH = compact ? 52 : 60;
  const boxY = (height - boxH) / 2 + 6;
  const lineY = boxY + boxH / 2;
  const leftBoxX = 12;
  const rightBoxX = width - 12 - boxW;
  const lineStart = leftBoxX + boxW;
  const lineEnd = rightBoxX;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[640px] mx-auto block"
        role="img"
        aria-label={`Diagram Crow's Foot: ${entityA} ${verb} ${entityB}`}
      >
        {/* Main horizontal relationship line */}
        <line
          x1={lineStart}
          y1={lineY}
          x2={lineEnd}
          y2={lineY}
          stroke="var(--uii-navy-bright)"
          strokeWidth="2.4"
        />

        {/* Verb label */}
        <text
          x={width / 2}
          y={lineY - 14}
          textAnchor="middle"
          fontSize="13"
          fontStyle="italic"
          fontWeight="600"
          fill="var(--text-secondary)"
        >
          {verb}
        </text>

        {/* Crow's foot ends */}
        <g style={{ color: 'var(--uii-navy-bright)' }}>
          <CrowsFootEndGlyph end={endA} side="left" xBase={lineStart} yMid={lineY} />
          <CrowsFootEndGlyph end={endB} side="right" xBase={lineEnd} yMid={lineY} />
        </g>

        {/* Entity A box */}
        <g>
          <rect
            x={leftBoxX}
            y={boxY}
            width={boxW}
            height={boxH}
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--uii-navy-bright)"
            strokeWidth="2"
          />
          <text
            x={leftBoxX + boxW / 2}
            y={lineY + 5}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill="var(--text-primary)"
          >
            {entityA}
          </text>
        </g>

        {/* Entity B box */}
        <g>
          <rect
            x={rightBoxX}
            y={boxY}
            width={boxW}
            height={boxH}
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--uii-navy-bright)"
            strokeWidth="2"
          />
          <text
            x={rightBoxX + boxW / 2}
            y={lineY + 5}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill="var(--text-primary)"
          >
            {entityB}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function CrowsFootMiniGlyph({ end }) {
  return (
    <svg viewBox="0 0 74 32" className="w-[74px] h-[32px] shrink-0" aria-hidden="true">
      <line x1="6" y1="16" x2="68" y2="16" stroke="var(--uii-navy-bright)" strokeWidth="2.4" />
      <g style={{ color: 'var(--uii-navy-bright)' }}>
        <CrowsFootEndGlyph end={end} side="left" xBase={6} yMid={16} />
      </g>
    </svg>
  );
}

export function CrowsFootLegendCard() {
  const items = [
    { end: 'one_only', code: '||', label: 'Tepat satu (1..1)', desc: 'Wajib ada, tepat 1 → FK NOT NULL' },
    { end: 'zero_or_one', code: '|o', label: 'Nol atau satu (0..1)', desc: 'Opsional, maks 1 → FK boleh NULL' },
    { end: 'one_or_many', code: '|<', label: 'Satu atau banyak (1..N)', desc: 'Sisi banyak (wajib min 1)' },
    { end: 'zero_or_many', code: 'o<', label: 'Nol atau banyak (0..N)', desc: 'Sisi banyak (boleh 0)' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
      {items.map((item) => (
        <div
          key={item.end}
          className="card-surface-alt p-3 flex items-center gap-3"
        >
          <div className="rounded-lg px-2 py-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <CrowsFootMiniGlyph end={item.end} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold flex items-center gap-1.5">
              <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)]">
                {item.code}
              </span>
              <span>{item.label}</span>
            </div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SqlCodeBlock({ code, title = 'SQL' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-code)] text-slate-100 my-3 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-black/25 text-xs text-slate-300">
        <span className="font-mono font-semibold text-slate-200">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer border transition ${
            copied
              ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
              : 'bg-white/5 border-white/10 hover:bg-white/15 text-slate-200'
          }`}
          aria-label="Salin kode"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Disalin!' : 'Salin Kode'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[0.84rem] leading-relaxed m-0 font-mono text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DataTable({
  headers = [],
  rows = [],
  caption,
  highlightCols = [],
  rowClassName,
}) {
  const highlightSet = new Set(highlightCols);
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={caption || 'Tabel data'}
      className="table-wrapper my-2"
    >
      <table className="data-table">
        {caption && (
          <caption className="text-left px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] bg-[var(--bg-surface-alt)] border-b border-[var(--border-subtle)]">
            {caption}
          </caption>
        )}
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={`${h}-${i}`}
                className={
                  highlightSet.has(h)
                    ? '!bg-amber-600 !text-white'
                    : ''
                }
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={Math.max(1, headers.length)} className="text-center py-6 text-[var(--text-muted)]">
                (0 baris hasil)
              </td>
            </tr>
          ) : (
            rows.map((row, rIdx) => (
              <tr key={rIdx} className={rowClassName ? rowClassName(row, rIdx) : ''}>
                {row.map((cell, cIdx) => {
                  const isNull = cell === null || cell === undefined || cell === 'NULL';
                  return (
                    <td
                      key={cIdx}
                      className={
                        highlightSet.has(headers[cIdx])
                          ? 'bg-[var(--uii-gold-soft)] font-semibold'
                          : ''
                      }
                    >
                      {isNull ? <span className="null-pill">NULL</span> : String(cell)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
