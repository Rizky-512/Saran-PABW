import { useState } from 'react';

export function FrontendLayoutLab({ onCompleteLab }) {
  const [mode, setMode] = useState('grid'); // 'grid' | 'flex'
  const [viewportPx, setViewportPx] = useState(768);
  const [justify, setJustify] = useState('space-between');
  const [align, setAlign] = useState('center');
  const [wrap, setWrap] = useState('wrap');
  const [gridAutoMode, setGridAutoMode] = useState('auto-fit');
  const [minCardRem, setMinCardRem] = useState(12);
  const [itemCount, setItemCount] = useState(4);

  const breakpointLabel =
    viewportPx < 640 ? 'Ponsel (< 40rem)' : viewportPx < 960 ? 'Tablet (48rem)' : 'Desktop (≥ 60rem)';

  const generatedCss =
    mode === 'grid'
      ? `.galeri {\n  display: grid;\n  grid-template-columns: repeat(${gridAutoMode}, minmax(${minCardRem}rem, 1fr));\n  gap: 0.75rem;\n}`
      : `.baris {\n  display: flex;\n  justify-content: ${justify};\n  align-items: ${align};\n  flex-wrap: ${wrap};\n  gap: 0.75rem;\n}`;

  const markDone = () => onCompleteLab?.('frontend_layout');

  return (
    <div className="space-y-5">
      {/* Mode & Viewport Controls */}
      <div className="card-surface p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('grid');
                markDone();
              }}
              className={`px-3 py-1.5 text-xs rounded-md border cursor-pointer ${
                mode === 'grid' ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]' : 'btn-outline'
              }`}
            >
              CSS Grid (2D · auto-fit/fill)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('flex');
                markDone();
              }}
              className={`px-3 py-1.5 text-xs rounded-md border cursor-pointer ${
                mode === 'flex' ? 'bg-[var(--uii-navy)] text-white border-[var(--uii-navy)]' : 'btn-outline'
              }`}
            >
              Flexbox (1D · Main/Cross)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {[360, 768, 1024].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => {
                  setViewportPx(w);
                  markDone();
                }}
                className={`px-2.5 py-1 rounded border cursor-pointer ${
                  viewportPx === w
                    ? 'bg-[var(--uii-gold-soft)] border-[var(--uii-gold)] text-[var(--uii-gold-text)] font-semibold'
                    : 'btn-outline'
                }`}
              >
                {w}px
              </button>
            ))}
          </div>
        </div>

        {/* Viewport Slider */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <label className="md:col-span-6 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-[var(--text-secondary)]">Lebar wadah uji:</span>
              <span className="font-mono font-semibold">
                {viewportPx}px · {breakpointLabel}
              </span>
            </div>
            <input
              type="range"
              min={320}
              max={1024}
              step={8}
              value={viewportPx}
              onChange={(e) => {
                setViewportPx(Number(e.target.value));
                markDone();
              }}
              className="w-full"
            />
          </label>

          {mode === 'grid' ? (
            <div className="md:col-span-6 grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">Mode track</span>
                <select
                  value={gridAutoMode}
                  onChange={(e) => setGridAutoMode(e.target.value)}
                  className="w-full px-2 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-xs"
                >
                  <option value="auto-fit">auto-fit</option>
                  <option value="auto-fill">auto-fill</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">Min lebar ({minCardRem}rem)</span>
                <input
                  type="range"
                  min={8}
                  max={18}
                  value={minCardRem}
                  onChange={(e) => setMinCardRem(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">Jumlah kartu ({itemCount})</span>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={itemCount}
                  onChange={(e) => setItemCount(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
          ) : (
            <div className="md:col-span-6 grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">justify-content</span>
                <select
                  value={justify}
                  onChange={(e) => setJustify(e.target.value)}
                  className="w-full px-2 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-xs"
                >
                  <option value="flex-start">flex-start</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-evenly">space-evenly</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">align-items</span>
                <select
                  value={align}
                  onChange={(e) => setAlign(e.target.value)}
                  className="w-full px-2 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-xs"
                >
                  <option value="stretch">stretch</option>
                  <option value="center">center</option>
                  <option value="flex-start">flex-start</option>
                  <option value="flex-end">flex-end</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="block text-[var(--text-muted)]">flex-wrap</span>
                <select
                  value={wrap}
                  onChange={(e) => setWrap(e.target.value)}
                  className="w-full px-2 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-xs"
                >
                  <option value="wrap">wrap</option>
                  <option value="nowrap">nowrap</option>
                </select>
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Live Resizable Stage */}
      <div className="overflow-x-auto pb-2">
        <div
          style={{ width: `${viewportPx}px`, maxWidth: '100%' }}
          className="mx-auto card-surface p-4 space-y-3 transition-all duration-150"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2">
            <span>Pratinjau Wadah ({viewportPx}px)</span>
            <span>{mode === 'grid' ? 'Grid 2D adaptif' : 'Flexbox 1D'}</span>
          </div>

          <div
            style={
              mode === 'grid'
                ? {
                    display: 'grid',
                    gridTemplateColumns: `repeat(${gridAutoMode}, minmax(${minCardRem}rem, 1fr))`,
                    gap: '0.75rem',
                  }
                : {
                    display: 'flex',
                    justifyContent: justify,
                    alignItems: align,
                    flexWrap: wrap,
                    gap: '0.75rem',
                    minHeight: '130px',
                  }
            }
            className="p-3 rounded bg-[var(--bg-surface-alt)] border border-dashed border-[var(--border-strong)]"
          >
            {Array.from({ length: itemCount }).map((_, i) => (
              <div
                key={i}
                style={mode === 'flex' ? { minWidth: '110px', padding: i === 1 ? '18px 12px' : '10px 12px' } : { minWidth: 0 }}
                className="p-3 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs space-y-1"
              >
                <div className="font-mono font-semibold text-[var(--uii-navy-bright)]">
                  Kartu #{i + 1}
                </div>
                <div className="text-[var(--text-secondary)]">
                  {i === 1 ? 'Teks sedikit lebih panjang untuk melihat perataan sumbu.' : 'Isi singkat.'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generated CSS */}
      <div className="card-surface p-4 space-y-1.5">
        <div className="text-xs font-semibold text-[var(--text-secondary)]">CSS yang sedang aktif:</div>
        <pre className="m-0 p-3 rounded bg-[var(--bg-code)] text-slate-100 font-mono text-xs overflow-x-auto">
          {generatedCss}
        </pre>
      </div>
    </div>
  );
}
