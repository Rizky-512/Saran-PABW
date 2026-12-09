/**
 * Client-side evaluator for Front-End CPMK 1 (Blok 1 HTML/CSS & Blok 2 JS/DOM/Async/State)
 * Works identically in Browser and Node.js so every exercise can be unit-tested automatically.
 */

export function gradeWebCode(code, task) {
  const src = String(code || '');
  const results = [];

  for (const rule of task.requiredPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'is');
    const ok = re.test(src);
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Terpenuhi.' : rule.failMsg || 'Bagian yang diminta belum ditemukan di kode Anda.',
    });
  }

  for (const rule of task.forbiddenPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'is');
    const ok = !re.test(src);
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Aman — tidak memakai pola yang dihindari.' : rule.failMsg || 'Masih memakai pola yang sebaiknya dihindari.',
    });
  }

  return {
    passed: results.length > 0 && results.every((r) => r.passed),
    results,
  };
}

function formatLogArg(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

export async function runJsSandbox(code, env = {}) {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const logs = [];
  const errors = [];

  const virtualStore = new Map(Object.entries(env.storage || {}));
  const mockStorage = {
    getItem(k) {
      return virtualStore.has(String(k)) ? virtualStore.get(String(k)) : null;
    },
    setItem(k, v) {
      virtualStore.set(String(k), String(v));
    },
    removeItem(k) {
      virtualStore.delete(String(k));
    },
    clear() {
      virtualStore.clear();
    },
  };

  const mockConsole = {
    log: (...args) => logs.push(args.map(formatLogArg).join(' ')),
    info: (...args) => logs.push(args.map(formatLogArg).join(' ')),
    table: (data) => logs.push(formatLogArg(data)),
    error: (...args) => {
      const msg = args.map(formatLogArg).join(' ');
      errors.push(msg);
      logs.push(`ERROR: ${msg}`);
    },
    warn: (...args) => logs.push(`WARN: ${args.map(formatLogArg).join(' ')}`),
  };

  const mockFetch = async (url) => {
    const scenario = env.fetchScenario || { ok: true, status: 200, body: [{ id: 1, judul: 'Katalog' }] };
    if (scenario.networkError) {
      throw new TypeError('Failed to fetch (jaringan putus)');
    }
    const status = scenario.status ?? 200;
    const ok = scenario.ok !== undefined ? scenario.ok : status >= 200 && status < 300;
    const rawBody =
      typeof scenario.body === 'string' ? scenario.body : JSON.stringify(scenario.body ?? {});
    return {
      url,
      status,
      ok,
      headers: {
        get: (h) =>
          String(h).toLowerCase() === 'content-type'
            ? scenario.contentType || 'application/json'
            : null,
      },
      async text() {
        return rawBody;
      },
      async json() {
        return JSON.parse(rawBody);
      },
    };
  };

  // Strip simple `export ` keywords so classroom module snippets execute cleanly in sandbox
  const runnable = String(code || '')
    .replace(/\bexport\s+default\s+/g, '')
    .replace(/\bexport\s+(?=(const|let|var|function|async\s+function|class)\b)/g, '');

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction('console', 'fetch', 'localStorage', 'input', runnable);
    const returnVal = await fn(mockConsole, mockFetch, mockStorage, env.input ?? {});
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      ok: true,
      logs,
      errors,
      output: logs.join('\n'),
      returnVal,
      storage: Object.fromEntries(virtualStore.entries()),
      elapsedMs: Math.max(1, Math.round(end - start)),
    };
  } catch (err) {
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      ok: false,
      error: `${err.name || 'Error'}: ${err.message || String(err)}`,
      logs,
      errors,
      output: logs.join('\n'),
      storage: Object.fromEntries(virtualStore.entries()),
      elapsedMs: Math.max(1, Math.round(end - start)),
    };
  }
}

export async function gradeJsCode(code, task) {
  const results = [];

  for (const rule of task.requiredPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'i');
    const ok = re.test(String(code || ''));
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Sesuai pola yang diminta.' : rule.failMsg || 'Pola yang diminta belum ditemukan.',
    });
  }

  for (const rule of task.forbiddenPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'i');
    const ok = !re.test(String(code || ''));
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Aman — tidak memakai pola terlarang.' : rule.failMsg || 'Hindari pola ini.',
    });
  }

  let previewRun = null;
  for (const tc of task.testCases || []) {
    const fullCode = tc.appendCode ? `${code}\n${tc.appendCode}` : code;
    const res = await runJsSandbox(fullCode, tc.env || {});
    if (!previewRun) previewRun = res;

    if (tc.expectError) {
      const ok = !res.ok && (!tc.errorIncludes || res.error.includes(tc.errorIncludes));
      results.push({
        label: tc.label,
        passed: ok,
        detail: ok
          ? `Sesuai: galat tertangkap (${res.error}).`
          : res.ok
            ? `Seharusnya melempar error (${tc.errorIncludes || 'Error'}), tetapi kode tetap jalan.`
            : `Galat berbeda: ${res.error}`,
      });
      continue;
    }

    if (!res.ok) {
      results.push({
        label: tc.label,
        passed: false,
        detail: `Galat saat dijalankan: ${res.error}`,
      });
      continue;
    }

    const actual = res.output.trim();
    let ok = true;
    let detail = `Output: "${actual}"`;

    if (tc.expectOutput !== undefined) {
      ok = actual === tc.expectOutput.trim();
      detail = ok
        ? `Cocok: "${actual}"`
        : `Diharapkan "${tc.expectOutput.trim()}", hasil kode Anda "${actual}".`;
    } else if (tc.expectIncludes) {
      const missing = tc.expectIncludes.filter((s) => !actual.includes(s));
      ok = missing.length === 0;
      detail = ok
        ? `Output memuat seluruh hasil yang diharapkan.`
        : `Output "${actual}" belum memuat: ${missing.join(', ')}`;
    }

    if (ok && tc.expectStorageKey) {
      const raw = res.storage[tc.expectStorageKey];
      if (tc.expectStorageMissing) {
        ok = raw === undefined;
        if (!ok) detail = `Kunci localStorage "${tc.expectStorageKey}" seharusnya sudah dihapus.`;
      } else {
        ok = raw !== undefined && (!tc.expectStorageIncludes || raw.includes(tc.expectStorageIncludes));
        if (!ok) {
          detail = `localStorage["${tc.expectStorageKey}"] = ${raw ?? 'null'} belum sesuai.`;
        }
      }
    }

    results.push({ label: tc.label, passed: ok, detail });
  }

  return {
    passed: results.length > 0 && results.every((r) => r.passed),
    previewRun,
    results,
  };
}
