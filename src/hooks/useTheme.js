import { useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // ignore storage errors
  }
  return null;
}

function applyMetaScheme(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
}

export function useTheme() {
  const [stored, setStored] = useState(readStoredScheme);
  const [system, setSystem] = useState(getSystemScheme);

  const effective = stored ?? system;

  useEffect(() => {
    applyMetaScheme(stored);
  }, [stored]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMqChange = (e) => setSystem(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onMqChange);

    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setStored(next);
        applyMetaScheme(next);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Two-state toggle per Modern Web Guidance:
  // Target = opposite of currently rendered scheme; if target matches system, remove override
  const toggleTheme = () => {
    const currentEffective = stored ?? getSystemScheme();
    const target = currentEffective === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemScheme();

    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      setStored(null);
      applyMetaScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore
      }
      setStored(target);
      applyMetaScheme(target);
    }
  };

  return {
    theme: effective,
    isOverride: stored !== null,
    toggleTheme,
  };
}
