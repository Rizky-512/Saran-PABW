import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import { DATASETS } from './datasets';

let sqlPromise = null;
const dbCache = new Map();

async function getSQL() {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      const mod = await import('sql.js');
      const initSqlJs = typeof mod === 'function' ? mod : mod.default || mod.initSqlJs;
      return initSqlJs({
        locateFile: () => wasmUrl,
      });
    })();
  }
  return sqlPromise;
}

export async function getDatabase(datasetId = 'hr', forceReset = false) {
  const SQL = await getSQL();
  if (!forceReset && dbCache.has(datasetId)) {
    return dbCache.get(datasetId);
  }
  const dataset = DATASETS[datasetId];
  if (!dataset) {
    throw new Error(`Dataset "${datasetId}" tidak ditemukan.`);
  }
  if (dbCache.has(datasetId)) {
    try {
      dbCache.get(datasetId).close();
    } catch {
      // ignore close error
    }
  }
  const db = new SQL.Database();
  db.run('PRAGMA foreign_keys = ON;');
  db.run(dataset.sql);
  dbCache.set(datasetId, db);
  return db;
}

/**
 * Translates MySQL ANY / ALL subquery predicates so students can run
 * Slide P21 examples like `WHERE salary < ANY (SELECT salary FROM ...)`
 * seamlessly on SQLite (sql.js).
 */
export function preprocessMySqlCompatibility(rawSql) {
  let sql = rawSql.trim();

  // Rewrite `<expr> <op> ANY (SELECT ...)` -> EXISTS (SELECT 1 FROM (SELECT ... AS _v) WHERE <expr> <op> _v)
  // Actually simpler & safer with scalar sub-aggregates for <, <=, >, >= and IN for =
  const anyAllRegex =
    /([a-zA-Z_][\w.]*)\s*(=|<>|!=|<=|>=|<|>)\s*(ANY|ALL)\s*\(\s*(SELECT[\s\S]*?)\)/gi;

  sql = sql.replace(anyAllRegex, (match, lhs, op, quant, subquery) => {
    const q = quant.toUpperCase();
    const cleanSub = subquery.trim().replace(/;$/, '');
    if (q === 'ANY') {
      if (op === '=') return `${lhs} IN (${cleanSub})`;
      if (op === '<') return `${lhs} < (SELECT MAX(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '<=') return `${lhs} <= (SELECT MAX(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '>') return `${lhs} > (SELECT MIN(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '>=') return `${lhs} >= (SELECT MIN(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
    } else if (q === 'ALL') {
      if (op === '<>' || op === '!=') return `${lhs} NOT IN (${cleanSub})`;
      if (op === '<') return `${lhs} < (SELECT MIN(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '<=') return `${lhs} <= (SELECT MIN(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '>') return `${lhs} > (SELECT MAX(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
      if (op === '>=') return `${lhs} >= (SELECT MAX(_v) FROM (SELECT (${extractFirstSelectExpr(cleanSub)}) AS _v ${extractAfterSelect(cleanSub)}))`;
    }
    return match;
  });

  return sql;
}

function extractFirstSelectExpr(selectSql) {
  const m = selectSql.match(/^SELECT\s+(?:DISTINCT\s+)?([\s\S]+?)\s+FROM\s+/i);
  return m ? m[1].trim() : '*';
}

function extractAfterSelect(selectSql) {
  const m = selectSql.match(/^SELECT\s+(?:DISTINCT\s+)?[\s\S]+?(\s+FROM\s+[\s\S]+)$/i);
  return m ? m[1] : '';
}

export async function runQuery(datasetId, rawSql) {
  const trimmed = rawSql.trim();
  if (!trimmed) {
    return { ok: false, error: 'Query masih kosong. Tulis perintah SQL terlebih dahulu.' };
  }

  const db = await getDatabase(datasetId);
  const processed = preprocessMySqlCompatibility(trimmed);

  try {
    const start = performance.now();
    const results = db.exec(processed);
    const elapsedMs = Math.max(0.1, Number((performance.now() - start).toFixed(1)));

    if (!results || results.length === 0) {
      return {
        ok: true,
        columns: [],
        rows: [],
        rowCount: 0,
        elapsedMs,
        message: 'Query berhasil dijalankan, menghasilkan 0 baris.',
      };
    }

    const last = results[results.length - 1];
    return {
      ok: true,
      columns: last.columns,
      rows: last.values,
      rowCount: last.values.length,
      elapsedMs,
    };
  } catch (err) {
    return {
      ok: false,
      error: friendlySqlError(err.message || String(err)),
      rawError: err.message || String(err),
    };
  }
}

function friendlySqlError(msg) {
  if (/ambiguous column name:\s*(\S+)/i.test(msg)) {
    const col = msg.match(/ambiguous column name:\s*(\S+)/i)[1];
    return `Kolom ambigu: '${col}' ada di lebih dari satu tabel. Beri awalan alias tabel (contoh: e.${col} atau d.${col}).`;
  }
  if (/no such column:\s*(\S+)/i.test(msg)) {
    const col = msg.match(/no such column:\s*(\S+)/i)[1];
    return `Kolom '${col}' tidak ditemukan. Cek ejaan nama kolom, atau pastikan nilai teks diapit petik tunggal (contoh: '${col}').`;
  }
  if (/no such table:\s*(\S+)/i.test(msg)) {
    const tbl = msg.match(/no such table:\s*(\S+)/i)[1];
    return `Tabel '${tbl}' tidak ada pada dataset aktif. Periksa daftar tabel di panel Skema.`;
  }
  if (/misuse of aggregate/i.test(msg)) {
    return `Fungsi agregat (COUNT/SUM/AVG/MAX/MIN) tidak boleh dipakai di klausa WHERE! Pindahkan syarat agregat ke klausa HAVING setelah GROUP BY.`;
  }
  if (/subquery returns more than 1 row/i.test(msg)) {
    return `Subquery mengembalikan lebih dari 1 baris untuk operator tunggal (=, >, <). Ganti dengan IN, ANY, atau ALL.`;
  }
  return msg;
}

function normalizeCell(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') {
    return Number(val.toFixed(2)).toString();
  }
  const num = Number(val);
  if (!Number.isNaN(num) && String(val).trim() !== '') {
    return Number(num.toFixed(2)).toString();
  }
  return String(val).trim().toLowerCase();
}

export function compareResults(userRes, expectedRes, { ordered = false } = {}) {
  if (!userRes.ok) {
    return { passed: false, reason: `Query gagal dijalankan: ${userRes.error}` };
  }
  if (userRes.columns.length !== expectedRes.columns.length) {
    return {
      passed: false,
      reason: `Jumlah kolom belum tepat: hasil Anda ${userRes.columns.length} kolom (${userRes.columns.join(', ')}), seharusnya ${expectedRes.columns.length} kolom (${expectedRes.columns.join(', ')}).`,
    };
  }
  if (userRes.rows.length !== expectedRes.rows.length) {
    return {
      passed: false,
      reason: `Jumlah baris belum tepat: hasil Anda ${userRes.rows.length} baris, seharusnya ${expectedRes.rows.length} baris.`,
    };
  }

  const userRows = userRes.rows.map((r) => r.map(normalizeCell).join('|'));
  const expRows = expectedRes.rows.map((r) => r.map(normalizeCell).join('|'));

  if (ordered) {
    for (let i = 0; i < expRows.length; i++) {
      if (userRows[i] !== expRows[i]) {
        return {
          passed: false,
          reason: `Urutan atau isi baris ke-${i + 1} belum sesuai dengan target. Cek klausa ORDER BY atau syarat filter Anda.`,
        };
      }
    }
    return { passed: true, reason: 'Tepat! Jumlah kolom, isi data, dan urutan baris 100% cocok.' };
  }

  const sortedUser = [...userRows].sort();
  const sortedExp = [...expRows].sort();
  for (let i = 0; i < sortedExp.length; i++) {
    if (sortedUser[i] !== sortedExp[i]) {
      return {
        passed: false,
        reason: 'Isi data belum sama persis dengan hasil yang diharapkan. Periksa syarat WHERE, JOIN, atau perhitungan Anda.',
      };
    }
  }
  return { passed: true, reason: 'Tepat! Seluruh kolom dan baris hasil cocok dengan kunci jawaban.' };
}

/**
 * Translates common MySQL 8 DDL syntax (ENGINE=InnoDB, AUTO_INCREMENT, CHARSET,
 * ENUM, TINYINT, BIGINT, etc.) into SQLite-compatible DDL while preserving
 * PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, DEFAULT, CHECK, and ON DELETE rules.
 */
export function normalizeMySqlDdl(rawDdl) {
  let ddl = rawDdl.trim();
  // Remove CREATE DATABASE / USE statements if student writes them
  ddl = ddl.replace(/CREATE\s+DATABASE[\s\S]*?;/gi, '');
  ddl = ddl.replace(/USE\s+[\w`]+;/gi, '');
  // Remove table-level MySQL options after closing paren
  ddl = ddl.replace(/\)\s*(?:ENGINE\s*=\s*\w+|DEFAULT\s+CHARSET\s*=\s*\w+|CHARACTER\s+SET\s+\w+|COLLATE\s*=?\s*\w+|\s)+;/gi, ');');
  // Convert INT/BIGINT/SMALLINT AUTO_INCREMENT PRIMARY KEY -> INTEGER PRIMARY KEY AUTOINCREMENT
  ddl = ddl.replace(/\b(?:BIGINT|INT|INTEGER|SMALLINT|TINYINT)\s+AUTO_INCREMENT\s+PRIMARY\s+KEY\b/gi, 'INTEGER PRIMARY KEY AUTOINCREMENT');
  ddl = ddl.replace(/\b(?:BIGINT|INT|INTEGER|SMALLINT|TINYINT)\s+PRIMARY\s+KEY\s+AUTO_INCREMENT\b/gi, 'INTEGER PRIMARY KEY AUTOINCREMENT');
  ddl = ddl.replace(/\bAUTO_INCREMENT\b/gi, '');
  // Convert ENUM('a','b') to TEXT CHECK(col IN ('a','b'))? Simpler: replace ENUM(...) with TEXT so DDL parses cleanly; check constraints remain intact
  ddl = ddl.replace(/(\b\w+)\s+ENUM\s*\(([^)]+)\)/gi, '$1 TEXT CHECK ($1 IN ($2))');
  // Strip inline MySQL INDEX idx_name (col) inside CREATE TABLE if any
  ddl = ddl.replace(/,\s*INDEX\s+\w+\s*\([^)]+\)/gi, '');
  return ddl.trim();
}

/**
 * Executes student's SQL DDL in a fresh isolated SQLite DB with FOREIGN KEYS ON,
 * then runs automated behavioral constraint tests (valid inserts & invalid constraint violations).
 */
export async function runDdlTestSuite(rawDdl, testSuite) {
  const trimmed = rawDdl.trim();
  if (!trimmed) {
    return {
      ok: false,
      passed: false,
      compileError: 'Kode DDL masih kosong. Tulis perintah CREATE TABLE terlebih dahulu.',
      results: [],
    };
  }

  const SQL = await getSQL();
  const db = new SQL.Database();
  const normalizedDdl = normalizeMySqlDdl(trimmed);

  try {
    db.run('PRAGMA foreign_keys = ON;');
    db.run(normalizedDdl);
  } catch (err) {
    db.close();
    return {
      ok: false,
      passed: false,
      compileError: `DDL gagal dijalankan: ${err.message || String(err)}`,
      results: [],
    };
  }

  const results = [];
  let allPassed = true;

  // Check required tables exist
  try {
    const existingTables = new Set(
      (db.exec("SELECT lower(name) FROM sqlite_master WHERE type='table';")[0]?.values || []).map(
        (r) => r[0]
      )
    );
    for (const reqTable of testSuite.requiredTables || []) {
      const exists = existingTables.has(reqTable.toLowerCase());
      if (!exists) allPassed = false;
      results.push({
        label: `Tabel \`${reqTable}\` berhasil dibuat`,
        passed: exists,
        detail: exists
          ? 'Struktur tabel ditemukan di skema.'
          : `Tabel \`${reqTable}\` tidak ditemukan. Cek kembali nama tabel Anda.`,
      });
    }

    if (!allPassed) {
      db.close();
      return { ok: true, passed: false, results };
    }

    // Run each behavioral test case
    for (const tc of testSuite.tests || []) {
      let succeeded = false;
      let errMsg = '';
      try {
        db.run(tc.sql);
        succeeded = true;
      } catch (e) {
        succeeded = false;
        errMsg = e.message || String(e);
      }

      const expectedPass = tc.expect === 'pass';
      const passed = expectedPass ? succeeded : !succeeded;
      if (!passed) allPassed = false;

      results.push({
        label: tc.label,
        passed,
        detail: passed
          ? expectedPass
            ? 'Berhasil diterima DBMS sesuai harapan.'
            : `Tepat! DBMS menolak data ilegal (${errMsg}).`
          : expectedPass
            ? `Seharusnya diterima DBMS, tapi gagal: ${errMsg}`
            : `Seharusnya DITOLAK oleh batasan (PK/FK/NOT NULL/UNIQUE/CHECK), tetapi malah lolos! Periksa constraint Anda.`,
      });
    }
  } finally {
    try {
      db.close();
    } catch {
      // ignore
    }
  }

  return {
    ok: true,
    passed: allPassed,
    results,
  };
}
