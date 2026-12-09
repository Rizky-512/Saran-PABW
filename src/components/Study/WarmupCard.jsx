import { useEffect, useState } from 'react';
import { RefreshCw, Zap } from 'lucide-react';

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
    <div className="card-surface p-5 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[var(--uii-gold-soft)] text-[var(--uii-gold-text)] flex items-center justify-center shrink-0 mt-0.5">
            <Zap className="w-4 h-4" />
          </span>
          <div className="space-y-0.5">
            <div className="text-sm font-bold text-[var(--text-primary)]">
              Pemanasan Kilat ({trackLabel})
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              1 soal active recall 30 detik sebelum masuk materi.
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-outline px-3 py-1.5 text-xs shrink-0"
        >
          {open ? 'Tutup' : 'Coba'}
        </button>
      </div>

      {open && (
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3 animate-pop-in">
          <div className="text-xs sm:text-[13.5px] font-semibold leading-relaxed text-[var(--text-primary)]">
            {q.question}
          </div>
          <div className="space-y-1.5">
            {q.options.map((opt, i) => {
              const selected = picked === i;
              const reveal = picked !== null && i === q.correctIndex;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPicked(i)}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs cursor-pointer transition leading-relaxed ${
                    reveal
                      ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold'
                      : selected
                        ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
                        : 'bg-[var(--bg-surface-alt)]/70 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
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
            <div className="flex flex-wrap items-start justify-between gap-2 pt-1 text-xs animate-pop-in">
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
