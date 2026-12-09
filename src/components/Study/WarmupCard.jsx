import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

export function WarmupCard({ questions = [], trackLabel }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    setIdx(0);
    setPicked(null);
  }, [trackLabel]);

  if (!questions.length) return null;
  const q = questions[idx % questions.length];
  const isRight = picked === q.correctIndex;

  const nextQuestion = () => {
    setIdx((n) => (n + 1) % questions.length);
    setPicked(null);
  };

  return (
    <div className="card-surface p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-[var(--text-primary)]">
            Pemanasan Active Recall (1 soal cepat sebelum membaca)
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            Memancing ingatan dulu selama 30 detik bikin otak lebih cepat menangkap materi {trackLabel}.
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-outline px-3 py-1.5 text-xs"
        >
          {open ? 'Tutup pemanasan' : 'Coba 1 soal cepat'}
        </button>
      </div>

      {open && (
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
          <div className="text-sm font-medium leading-relaxed">{q.question}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.options.map((opt, i) => {
              const selected = picked === i;
              const reveal = picked !== null && i === q.correctIndex;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPicked(i)}
                  className={`text-left p-2.5 rounded-md border text-xs cursor-pointer transition leading-relaxed ${
                    reveal
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-medium'
                      : selected
                        ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="font-mono font-semibold mr-1.5">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="flex flex-wrap items-start justify-between gap-3 pt-1 text-xs">
              <p className="m-0 text-[var(--text-secondary)] leading-relaxed flex-1">
                <strong className={isRight ? 'text-emerald-600' : 'text-rose-600'}>
                  {isRight ? 'Benar. ' : 'Belum pas. '}
                </strong>
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={nextQuestion}
                className="btn-outline px-2.5 py-1 text-xs inline-flex items-center gap-1 shrink-0"
              >
                <RefreshCw className="w-3 h-3" /> Soal lain
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
