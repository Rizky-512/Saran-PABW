/**
 * Lightweight deterministic client-side PHP 8 evaluator & auto-grader
 * Designed for PABW CPMK 4 (Pertemuan 23 & 24):
 * - Mixed HTML + <?php ... ?> + <?= ... ?>
 * - Variables, single vs double quote interpolation, arrays (indexed & assoc)
 * - Operators: == vs ===, != vs !==, <=>, ??, ?:, ., .=, arithmetic, logical
 * - Control flow: if/elseif/else, switch, PHP 8 match (strict ===), for, while, foreach
 * - Functions: defaults, typed params + declare(strict_types=1), named arguments
 * - Superglobals: $_GET, $_POST, $_SERVER, $_SESSION
 * - Web security helpers: htmlspecialchars, filter_var, trim, password_hash/verify,
 *   hash_equals, random_bytes/bin2hex, header, http_response_code, exit/die
 */

const FILTER_CONSTANTS = {
  FILTER_VALIDATE_EMAIL: 274,
  FILTER_VALIDATE_INT: 257,
  FILTER_VALIDATE_URL: 273,
  FILTER_VALIDATE_IP: 275,
  ENT_QUOTES: 3,
  PASSWORD_DEFAULT: '2y',
  PASSWORD_BCRYPT: '2y',
};

function phpHtmlSpecialChars(str, flags = 3) {
  let out = String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  if (flags === 3 || flags === 'ENT_QUOTES') {
    out = out.replace(/'/g, '&#039;');
  }
  return out;
}

function phpFilterVar(val, filter) {
  const s = String(val ?? '').trim();
  if (filter === FILTER_CONSTANTS.FILTER_VALIDATE_EMAIL) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? s : false;
  }
  if (filter === FILTER_CONSTANTS.FILTER_VALIDATE_INT) {
    if (/^[+-]?\d+$/.test(s)) return parseInt(s, 10);
    return false;
  }
  if (filter === FILTER_CONSTANTS.FILTER_VALIDATE_URL) {
    try {
      const u = new URL(s);
      return u.protocol === 'http:' || u.protocol === 'https:' ? s : false;
    } catch {
      return false;
    }
  }
  if (filter === FILTER_CONSTANTS.FILTER_VALIDATE_IP) {
    const parts = s.split('.');
    if (parts.length !== 4) return false;
    return parts.every((p) => /^\d+$/.test(p) && Number(p) >= 0 && Number(p) <= 255) ? s : false;
  }
  return val;
}

function simpleBcryptLikeHash(password, saltSeed = null) {
  const chars = './ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let salt = saltSeed;
  if (!salt) {
    salt = '';
    for (let i = 0; i < 22; i += 1) {
      salt += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  // Deterministic mix of salt + password into 31 base64-like chars
  const input = `${salt}::${String(password)}`;
  let h1 = 2166136261;
  let h2 = 1315423911;
  for (let i = 0; i < input.length; i += 1) {
    h1 ^= input.charCodeAt(i);
    h1 = Math.imul(h1, 16777619) >>> 0;
    h2 = ((h2 << 5) + h2 + input.charCodeAt(i) + i) >>> 0;
  }
  let digest = '';
  let state = (h1 ^ h2) >>> 0;
  for (let i = 0; i < 31; i += 1) {
    state = ((Math.imul(state ^ (i + 17), 2654435761) >>> 0) ^ (h1 >>> (i % 13))) >>> 0;
    digest += chars[state % chars.length];
  }
  return `$2y$10$${salt}${digest}`;
}

export function phpPasswordHash(password) {
  return simpleBcryptLikeHash(password);
}

export function phpPasswordVerify(password, hash) {
  if (typeof hash !== 'string' || !hash.startsWith('$2y$10$') || hash.length !== 60) {
    return false;
  }
  const salt = hash.slice(7, 29);
  return simpleBcryptLikeHash(password, salt) === hash;
}

function phpLooseEq(a, b) {
  if (a === b) return true;
  if (a === null && b === '') return true;
  if (b === null && a === '') return true;
  if (typeof a === 'boolean' || typeof b === 'boolean') return Boolean(a) === Boolean(b);
  if (
    (typeof a === 'number' || (typeof a === 'string' && a.trim() !== '' && !Number.isNaN(Number(a)))) &&
    (typeof b === 'number' || (typeof b === 'string' && b.trim() !== '' && !Number.isNaN(Number(b))))
  ) {
    return Number(a) === Number(b);
  }
  return String(a) === String(b);
}

function phpToString(val) {
  if (val === null || val === undefined) return '';
  if (val === true) return '1';
  if (val === false) return '';
  if (Array.isArray(val) || (typeof val === 'object' && val !== null)) return 'Array';
  return String(val);
}

function formatVarDump(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'boolean') return `bool(${val ? 'true' : 'false'})`;
  if (typeof val === 'number') {
    return Number.isInteger(val) ? `int(${val})` : `float(${val})`;
  }
  if (typeof val === 'string') return `string(${val.length}) "${val}"`;
  if (Array.isArray(val)) {
    const inner = val.map((v, i) => `  [${i}]=> ${formatVarDump(v)}`).join('\n');
    return `array(${val.length}) {\n${inner}\n}`;
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val);
    const inner = entries.map(([k, v]) => `  ["${k}"]=> ${formatVarDump(v)}`).join('\n');
    return `array(${entries.length}) {\n${inner}\n}`;
  }
  return String(val);
}

// ---------- Tokenizer & Recursive-Descent Parser ----------

function stripCommentsOutsideStrings(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "'" || ch === '"') {
      const q = ch;
      out += ch;
      i += 1;
      while (i < src.length) {
        if (src[i] === '\\' && i + 1 < src.length) {
          out += src[i] + src[i + 1];
          i += 2;
        } else if (src[i] === q) {
          out += q;
          i += 1;
          break;
        } else {
          out += src[i];
          i += 1;
        }
      }
    } else if (src.slice(i, i + 2) === '//') {
      while (i < src.length && src[i] !== '\n') i += 1;
    } else if (ch === '#') {
      while (i < src.length && src[i] !== '\n') i += 1;
    } else if (src.slice(i, i + 2) === '/*') {
      i += 2;
      while (i < src.length && src.slice(i, i + 2) !== '*/') i += 1;
      i += 2;
    } else {
      out += ch;
      i += 1;
    }
  }
  return out;
}

function tokenizePhp(rawCode) {
  const code = stripCommentsOutsideStrings(rawCode);
  const tokens = [];
  let i = 0;

  const multiOps = ['===', '!==', '<=>', '??', '=>', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '**', '+=', '-=', '*=', '/=', '.=', '->'];
  const singlePunct = new Set(['(', ')', '{', '}', '[', ']', ';', ',', ':', '?', '+', '-', '*', '/', '%', '.', '=', '<', '>', '!']);

  while (i < code.length) {
    const ch = code[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    // String literal
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i += 1;
      let val = '';
      while (i < code.length && code[i] !== quote) {
        if (code[i] === '\\' && i + 1 < code.length) {
          const next = code[i + 1];
          if (quote === '"') {
            if (next === 'n') val += '\n';
            else if (next === 't') val += '\t';
            else if (next === 'r') val += '\r';
            else if (next === '"' || next === '\\' || next === '$') val += next;
            else val += '\\' + next;
          } else {
            val += next === "'" || next === '\\' ? next : '\\' + next;
          }
          i += 2;
        } else {
          val += code[i];
          i += 1;
        }
      }
      if (code[i] !== quote) throw new Error('Syntax error: kutip string tidak ditutup.');
      i += 1;
      tokens.push({ type: quote === '"' ? 'DSTRING' : 'SSTRING', value: val });
      continue;
    }

    // Variable $name
    if (ch === '$') {
      let j = i + 1;
      while (j < code.length && /[A-Za-z0-9_]/.test(code[j])) j += 1;
      if (j === i + 1) throw new Error('Syntax error: nama variabel setelah $ kosong.');
      tokens.push({ type: 'VAR', value: code.slice(i + 1, j) });
      i = j;
      continue;
    }

    // Number
    if (/\d/.test(ch)) {
      let j = i;
      while (j < code.length && /\d/.test(code[j])) j += 1;
      if (code[j] === '.' && /\d/.test(code[j + 1] || '')) {
        j += 1;
        while (j < code.length && /\d/.test(code[j])) j += 1;
        tokens.push({ type: 'NUM', value: parseFloat(code.slice(i, j)) });
      } else {
        tokens.push({ type: 'NUM', value: parseInt(code.slice(i, j), 10) });
      }
      i = j;
      continue;
    }

    // Multi-char operators
    const m3 = code.slice(i, i + 3);
    const m2 = code.slice(i, i + 2);
    if (multiOps.includes(m3)) {
      tokens.push({ type: 'OP', value: m3 });
      i += 3;
      continue;
    }
    if (multiOps.includes(m2)) {
      tokens.push({ type: 'OP', value: m2 });
      i += 2;
      continue;
    }

    // Identifiers / keywords
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < code.length && /[A-Za-z0-9_]/.test(code[j])) j += 1;
      tokens.push({ type: 'IDENT', value: code.slice(i, j) });
      i = j;
      continue;
    }

    if (singlePunct.has(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i += 1;
      continue;
    }

    throw new Error(`Syntax error: karakter tidak dikenali '${ch}'.`);
  }

  tokens.push({ type: 'EOF', value: '' });
  return tokens;
}

class ReturnSignal {
  constructor(value) {
    this.value = value;
  }
}
class BreakSignal {}
class ContinueSignal {}
class ExitSignal {
  constructor(msg = '') {
    this.msg = msg;
  }
}

function checkTypeStrict(val, typeName, strictTypes, paramName) {
  if (!typeName) return val;
  const t = typeName.toLowerCase().replace(/^\?/, '');
  const nullable = typeName.startsWith('?');
  if (val === null && nullable) return null;

  const actual =
    val === null
      ? 'null'
      : Array.isArray(val) || typeof val === 'object'
        ? 'array'
        : typeof val === 'number'
          ? Number.isInteger(val)
            ? 'int'
            : 'float'
          : typeof val;

  if (strictTypes) {
    if (t === 'float' && (actual === 'int' || actual === 'float')) return Number(val);
    if (actual === t) return val;
    throw new Error(
      `TypeError: Parameter $${paramName} harus bertipe ${t}, diberikan ${actual} (strict_types=1 aktif).`
    );
  }

  // Coercive mode (default PHP without strict_types=1)
  if (t === 'int') {
    if (typeof val === 'number') return Math.trunc(val);
    if (typeof val === 'string' && !Number.isNaN(Number(val))) return Math.trunc(Number(val));
    if (typeof val === 'boolean') return val ? 1 : 0;
  }
  if (t === 'float') {
    if (typeof val === 'number') return val;
    if (typeof val === 'string' && !Number.isNaN(Number(val))) return Number(val);
  }
  if (t === 'string') return phpToString(val);
  if (t === 'bool') return Boolean(val);
  if (t === 'array' && (Array.isArray(val) || (typeof val === 'object' && val !== null))) return val;
  throw new Error(`TypeError: Tidak bisa mengubah ${actual} menjadi ${t} pada $${paramName}.`);
}

function createRunner(tokens, initialEnv = {}) {
  let pos = 0;
  let output = '';
  let strictTypes = false;
  let steps = 0;
  const MAX_STEPS = 4000;

  const meta = {
    strictTypes: false,
    headers: [],
    statusCode: 200,
    exited: false,
    sessionRegenerated: false,
    sessionStarted: false,
    errorLogs: [],
  };

  const globals = {
    _GET: { ...(initialEnv._GET || {}) },
    _POST: { ...(initialEnv._POST || {}) },
    _SERVER: {
      REQUEST_METHOD: 'GET',
      SERVER_NAME: 'localhost',
      QUERY_STRING: '',
      HTTP_USER_AGENT: 'Mozilla/5.0 (PABW-Lab)',
      ...(initialEnv._SERVER || {}),
    },
    _SESSION: { ...(initialEnv._SESSION || {}) },
  };

  const functions = {};

  const peek = (offset = 0) => tokens[Math.min(pos + offset, tokens.length - 1)];
  const next = () => tokens[pos++];
  const isIdent = (tok, kw) => tok.type === 'IDENT' && tok.value.toLowerCase() === kw;
  const isOp = (tok, op) => tok.type === 'OP' && tok.value === op;

  function expectOp(op) {
    const t = next();
    if (!isOp(t, op)) {
      throw new Error(`Syntax error: diharapkan '${op}', ditemukan '${t.value || t.type}'.`);
    }
    return t;
  }

  function tick() {
    steps += 1;
    if (steps > MAX_STEPS) {
      throw new Error('Runtime error: loop terlalu panjang (kemungkinan infinite loop).');
    }
  }

  function interpolateDoubleString(str, scope) {
    return str.replace(
      /\{\$([A-Za-z_][A-Za-z0-9_]*)\s*\[\s*['"]([^'"]+)['"]\s*\]\}|\{\$([A-Za-z_][A-Za-z0-9_]*)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g,
      (_, arrName, arrKey, b1, b2) => {
        if (arrName && arrKey !== undefined) {
          const obj = arrName in scope ? scope[arrName] : globals[arrName];
          const val = obj && typeof obj === 'object' && arrKey in obj ? obj[arrKey] : null;
          return phpToString(val);
        }
        const name = b1 || b2;
        const val = name in scope ? scope[name] : globals[name];
        return phpToString(val);
      }
    );
  }

  function getVar(name, scope) {
    if (name in globals && name.startsWith('_')) return globals[name];
    if (name in scope) return scope[name];
    return null;
  }

  function setVar(name, val, scope) {
    if (name in globals && name.startsWith('_')) {
      globals[name] = val;
      return;
    }
    scope[name] = val;
  }

  // ---------- Parsing to AST ----------
  function parseBlockOrStmt() {
    if (isOp(peek(), '{')) {
      next();
      const body = [];
      while (peek().type !== 'EOF' && !isOp(peek(), '}')) {
        body.push(parseStmt());
      }
      expectOp('}');
      return { kind: 'Block', body };
    }
    return parseStmt();
  }

  function parseStmt() {
    const t = peek();

    // declare(strict_types=1);
    if (isIdent(t, 'declare')) {
      next();
      expectOp('(');
      const key = next();
      expectOp('=');
      const val = next();
      expectOp(')');
      if (isOp(peek(), ';')) next();
      return { kind: 'Declare', key: key.value.toLowerCase(), value: val.value };
    }

    // echo expr, expr;
    if (isIdent(t, 'echo')) {
      next();
      const args = [parseExpr()];
      while (isOp(peek(), ',')) {
        next();
        args.push(parseExpr());
      }
      if (isOp(peek(), ';')) next();
      return { kind: 'Echo', args };
    }

    // if / elseif / else
    if (isIdent(t, 'if')) {
      next();
      expectOp('(');
      const test = parseExpr();
      expectOp(')');
      const consequent = parseBlockOrStmt();
      let alternate = null;
      if (isIdent(peek(), 'elseif')) {
        // rewrite elseif as nested if
        tokens[pos] = { type: 'IDENT', value: 'if' };
        alternate = parseStmt();
      } else if (isIdent(peek(), 'else')) {
        next();
        alternate = parseBlockOrStmt();
      }
      return { kind: 'If', test, consequent, alternate };
    }

    // switch
    if (isIdent(t, 'switch')) {
      next();
      expectOp('(');
      const disc = parseExpr();
      expectOp(')');
      expectOp('{');
      const cases = [];
      while (peek().type !== 'EOF' && !isOp(peek(), '}')) {
        if (isIdent(peek(), 'case')) {
          next();
          const test = parseExpr();
          expectOp(':');
          const stmts = [];
          while (
            peek().type !== 'EOF' &&
            !isOp(peek(), '}') &&
            !isIdent(peek(), 'case') &&
            !isIdent(peek(), 'default')
          ) {
            stmts.push(parseStmt());
          }
          cases.push({ test, stmts });
        } else if (isIdent(peek(), 'default')) {
          next();
          expectOp(':');
          const stmts = [];
          while (peek().type !== 'EOF' && !isOp(peek(), '}')) {
            stmts.push(parseStmt());
          }
          cases.push({ test: null, stmts });
        } else {
          throw new Error(`Syntax error di dalam switch: '${peek().value}'.`);
        }
      }
      expectOp('}');
      return { kind: 'Switch', disc, cases };
    }

    // while
    if (isIdent(t, 'while')) {
      next();
      expectOp('(');
      const test = parseExpr();
      expectOp(')');
      const body = parseBlockOrStmt();
      return { kind: 'While', test, body };
    }

    // for
    if (isIdent(t, 'for')) {
      next();
      expectOp('(');
      const init = isOp(peek(), ';') ? null : parseExpr();
      expectOp(';');
      const test = isOp(peek(), ';') ? null : parseExpr();
      expectOp(';');
      const update = isOp(peek(), ')') ? null : parseExpr();
      expectOp(')');
      const body = parseBlockOrStmt();
      return { kind: 'For', init, test, update, body };
    }

    // foreach ($arr as $v) or foreach ($arr as $k => $v)
    if (isIdent(t, 'foreach')) {
      next();
      expectOp('(');
      const iterable = parseExpr();
      if (!isIdent(next(), 'as')) throw new Error("Syntax error: diharapkan 'as' pada foreach.");
      const firstVar = next();
      if (firstVar.type !== 'VAR') throw new Error('Syntax error: diharapkan variabel di foreach.');
      let keyVar = null;
      let valVar = firstVar.value;
      if (isOp(peek(), '=>')) {
        next();
        const secondVar = next();
        if (secondVar.type !== 'VAR') throw new Error('Syntax error: diharapkan variabel nilai di foreach.');
        keyVar = firstVar.value;
        valVar = secondVar.value;
      }
      expectOp(')');
      const body = parseBlockOrStmt();
      return { kind: 'Foreach', iterable, keyVar, valVar, body };
    }

    // function def
    if (isIdent(t, 'function')) {
      next();
      const nameTok = next();
      if (nameTok.type !== 'IDENT') throw new Error('Syntax error: nama fungsi tidak valid.');
      expectOp('(');
      const params = [];
      while (!isOp(peek(), ')') && peek().type !== 'EOF') {
        let paramType = null;
        if (isOp(peek(), '?') && peek(1).type === 'IDENT') {
          next();
          paramType = '?' + next().value;
        } else if (peek().type === 'IDENT' && peek(1).type === 'VAR') {
          paramType = next().value;
        }
        const pVar = next();
        if (pVar.type !== 'VAR') throw new Error('Syntax error: parameter fungsi harus diawali $.');
        let defaultExpr = null;
        if (isOp(peek(), '=')) {
          next();
          defaultExpr = parseExpr();
        }
        params.push({ name: pVar.value, type: paramType, defaultExpr });
        if (isOp(peek(), ',')) next();
      }
      expectOp(')');
      let returnType = null;
      if (isOp(peek(), ':')) {
        next();
        if (isOp(peek(), '?')) {
          next();
          returnType = '?' + next().value;
        } else {
          returnType = next().value;
        }
      }
      const body = parseBlockOrStmt();
      return { kind: 'FuncDef', name: nameTok.value.toLowerCase(), params, returnType, body };
    }

    // return
    if (isIdent(t, 'return')) {
      next();
      const expr = isOp(peek(), ';') ? null : parseExpr();
      if (isOp(peek(), ';')) next();
      return { kind: 'Return', expr };
    }

    if (isIdent(t, 'break')) {
      next();
      if (isOp(peek(), ';')) next();
      return { kind: 'Break' };
    }

    if (isIdent(t, 'continue')) {
      next();
      if (isOp(peek(), ';')) next();
      return { kind: 'Continue' };
    }

    if (isIdent(t, 'exit') || isIdent(t, 'die')) {
      next();
      let arg = null;
      if (isOp(peek(), '(')) {
        next();
        if (!isOp(peek(), ')')) arg = parseExpr();
        expectOp(')');
      }
      if (isOp(peek(), ';')) next();
      return { kind: 'Exit', arg };
    }

    // include / require (recognized cleanly without crashing)
    if (
      isIdent(t, 'include') ||
      isIdent(t, 'include_once') ||
      isIdent(t, 'require') ||
      isIdent(t, 'require_once')
    ) {
      const kw = next().value.toLowerCase();
      const target = parseExpr();
      if (isOp(peek(), ';')) next();
      return { kind: 'Include', kw, target };
    }

    if (isOp(t, ';')) {
      next();
      return { kind: 'Empty' };
    }

    const expr = parseExpr();
    if (isOp(peek(), ';')) next();
    return { kind: 'ExprStmt', expr };
  }

  function parseExpr() {
    return parseAssign();
  }

  function parseAssign() {
    const left = parseTernary();
    const t = peek();
    if (t.type === 'OP' && ['=', '+=', '-=', '*=', '/=', '.='].includes(t.value)) {
      const op = next().value;
      const right = parseAssign();
      return { kind: 'Assign', op, left, right };
    }
    return left;
  }

  function parseTernary() {
    let expr = parseNullCoalesce();
    if (isOp(peek(), '?')) {
      next();
      const consequent = parseExpr();
      expectOp(':');
      const alternate = parseTernary();
      return { kind: 'Ternary', test: expr, consequent, alternate };
    }
    return expr;
  }

  function parseNullCoalesce() {
    let left = parseOr();
    while (isOp(peek(), '??')) {
      next();
      const right = parseOr();
      left = { kind: 'Binary', op: '??', left, right };
    }
    return left;
  }

  function parseOr() {
    let left = parseAnd();
    while (isOp(peek(), '||') || isIdent(peek(), 'or')) {
      next();
      left = { kind: 'Binary', op: '||', left, right: parseAnd() };
    }
    return left;
  }

  function parseAnd() {
    let left = parseEquality();
    while (isOp(peek(), '&&') || isIdent(peek(), 'and')) {
      next();
      left = { kind: 'Binary', op: '&&', left, right: parseEquality() };
    }
    return left;
  }

  function parseEquality() {
    let left = parseCompare();
    while (peek().type === 'OP' && ['==', '===', '!=', '!==', '<=>'].includes(peek().value)) {
      const op = next().value;
      left = { kind: 'Binary', op, left, right: parseCompare() };
    }
    return left;
  }

  function parseCompare() {
    let left = parseAddConcat();
    while (peek().type === 'OP' && ['<', '<=', '>', '>='].includes(peek().value)) {
      const op = next().value;
      left = { kind: 'Binary', op, left, right: parseAddConcat() };
    }
    return left;
  }

  function parseAddConcat() {
    let left = parseMul();
    while (peek().type === 'OP' && ['+', '-', '.'].includes(peek().value)) {
      const op = next().value;
      left = { kind: 'Binary', op, left, right: parseMul() };
    }
    return left;
  }

  function parseMul() {
    let left = parsePow();
    while (peek().type === 'OP' && ['*', '/', '%'].includes(peek().value)) {
      const op = next().value;
      left = { kind: 'Binary', op, left, right: parsePow() };
    }
    return left;
  }

  function parsePow() {
    let left = parseUnary();
    if (isOp(peek(), '**')) {
      next();
      return { kind: 'Binary', op: '**', left, right: parsePow() };
    }
    return left;
  }

  function parseUnary() {
    const t = peek();
    // Type casts like (int), (float), (string), (bool)
    if (
      isOp(t, '(') &&
      peek(1).type === 'IDENT' &&
      ['int', 'integer', 'float', 'double', 'string', 'bool', 'boolean'].includes(
        peek(1).value.toLowerCase()
      ) &&
      isOp(peek(2), ')')
    ) {
      next();
      const castType = next().value.toLowerCase();
      next();
      return { kind: 'Cast', castType, arg: parseUnary() };
    }

    if (isOp(t, '!') || isOp(t, '-') || isOp(t, '+') || isOp(t, '++') || isOp(t, '--')) {
      const op = next().value;
      return { kind: 'Unary', op, arg: parseUnary(), prefix: true };
    }

    // print expr
    if (isIdent(t, 'print')) {
      next();
      return { kind: 'Print', arg: parseExpr() };
    }

    return parsePostfix();
  }

  function parsePostfix() {
    let expr = parsePrimary();
    while (true) {
      if (isOp(peek(), '[')) {
        next();
        const index = isOp(peek(), ']') ? null : parseExpr();
        expectOp(']');
        expr = { kind: 'Index', object: expr, index };
      } else if (isOp(peek(), '++') || isOp(peek(), '--')) {
        const op = next().value;
        expr = { kind: 'Unary', op, arg: expr, prefix: false };
      } else {
        break;
      }
    }
    return expr;
  }

  function parsePrimary() {
    const t = peek();

    if (t.type === 'NUM') {
      next();
      return { kind: 'Literal', value: t.value };
    }
    if (t.type === 'SSTRING') {
      next();
      return { kind: 'Literal', value: t.value };
    }
    if (t.type === 'DSTRING') {
      next();
      return { kind: 'DString', value: t.value };
    }
    if (t.type === 'VAR') {
      next();
      return { kind: 'Var', name: t.value };
    }

    // PHP 8 match expression
    if (isIdent(t, 'match')) {
      next();
      expectOp('(');
      const subject = parseExpr();
      expectOp(')');
      expectOp('{');
      const arms = [];
      while (peek().type !== 'EOF' && !isOp(peek(), '}')) {
        let conds = null;
        if (isIdent(peek(), 'default')) {
          next();
        } else {
          conds = [parseExpr()];
          while (isOp(peek(), ',')) {
            next();
            if (isOp(peek(), '=>')) break;
            conds.push(parseExpr());
          }
        }
        expectOp('=>');
        const value = parseExpr();
        arms.push({ conds, value });
        if (isOp(peek(), ',')) next();
      }
      expectOp('}');
      return { kind: 'Match', subject, arms };
    }

    // Array literal [...]
    if (isOp(t, '[')) {
      next();
      const items = [];
      while (!isOp(peek(), ']') && peek().type !== 'EOF') {
        const first = parseExpr();
        if (isOp(peek(), '=>')) {
          next();
          const val = parseExpr();
          items.push({ key: first, value: val });
        } else {
          items.push({ key: null, value: first });
        }
        if (isOp(peek(), ',')) next();
      }
      expectOp(']');
      return { kind: 'ArrayLit', items };
    }

    // Parenthesized expression
    if (isOp(t, '(')) {
      next();
      const inner = parseExpr();
      expectOp(')');
      return inner;
    }

    // Identifiers: true, false, null, constants, array(...), or function call
    if (t.type === 'IDENT') {
      const lower = t.value.toLowerCase();
      if (lower === 'true') {
        next();
        return { kind: 'Literal', value: true };
      }
      if (lower === 'false') {
        next();
        return { kind: 'Literal', value: false };
      }
      if (lower === 'null') {
        next();
        return { kind: 'Literal', value: null };
      }
      if (lower === 'array' && isOp(peek(1), '(')) {
        next();
        expectOp('(');
        const items = [];
        while (!isOp(peek(), ')') && peek().type !== 'EOF') {
          const first = parseExpr();
          if (isOp(peek(), '=>')) {
            next();
            const val = parseExpr();
            items.push({ key: first, value: val });
          } else {
            items.push({ key: null, value: first });
          }
          if (isOp(peek(), ',')) next();
        }
        expectOp(')');
        return { kind: 'ArrayLit', items };
      }
      if (isOp(peek(1), '(')) {
        const fnName = next().value;
        expectOp('(');
        const args = [];
        while (!isOp(peek(), ')') && peek().type !== 'EOF') {
          // PHP 8 named argument: name: expr
          if (peek().type === 'IDENT' && isOp(peek(1), ':')) {
            const argName = next().value;
            next(); // ':'
            args.push({ name: argName, expr: parseExpr() });
          } else {
            args.push({ name: null, expr: parseExpr() });
          }
          if (isOp(peek(), ',')) next();
        }
        expectOp(')');
        return { kind: 'Call', name: fnName, args };
      }
      if (t.value in FILTER_CONSTANTS) {
        next();
        return { kind: 'Literal', value: FILTER_CONSTANTS[t.value] };
      }
      next();
      return { kind: 'Literal', value: t.value };
    }

    throw new Error(`Syntax error: token tidak terduga '${t.value || t.type}'.`);
  }

  // ---------- Evaluator ----------
  function evalStmt(node, scope) {
    tick();
    switch (node.kind) {
      case 'Empty':
        return;
      case 'Declare':
        if (node.key === 'strict_types') {
          strictTypes = Number(node.value) === 1;
          meta.strictTypes = strictTypes;
        }
        return;
      case 'Block':
        for (const s of node.body) evalStmt(s, scope);
        return;
      case 'Echo':
        for (const a of node.args) output += phpToString(evalExpr(a, scope));
        return;
      case 'ExprStmt':
        evalExpr(node.expr, scope);
        return;
      case 'If':
        if (evalExpr(node.test, scope)) evalStmt(node.consequent, scope);
        else if (node.alternate) evalStmt(node.alternate, scope);
        return;
      case 'Switch': {
        const val = evalExpr(node.disc, scope);
        let matched = false;
        try {
          for (const c of node.cases) {
            if (!matched && (c.test === null || phpLooseEq(val, evalExpr(c.test, scope)))) {
              matched = true;
            }
            if (matched) {
              for (const s of c.stmts) evalStmt(s, scope);
            }
          }
        } catch (err) {
          if (!(err instanceof BreakSignal)) throw err;
        }
        return;
      }
      case 'While':
        while (evalExpr(node.test, scope)) {
          tick();
          try {
            evalStmt(node.body, scope);
          } catch (err) {
            if (err instanceof BreakSignal) break;
            if (err instanceof ContinueSignal) continue;
            throw err;
          }
        }
        return;
      case 'For':
        if (node.init) evalExpr(node.init, scope);
        while (!node.test || evalExpr(node.test, scope)) {
          tick();
          try {
            evalStmt(node.body, scope);
          } catch (err) {
            if (err instanceof BreakSignal) break;
            if (err instanceof ContinueSignal) {
              if (node.update) evalExpr(node.update, scope);
              continue;
            }
            throw err;
          }
          if (node.update) evalExpr(node.update, scope);
        }
        return;
      case 'Foreach': {
        const arr = evalExpr(node.iterable, scope);
        const entries = Array.isArray(arr)
          ? arr.map((v, i) => [i, v])
          : arr && typeof arr === 'object'
            ? Object.entries(arr)
            : [];
        for (const [k, v] of entries) {
          tick();
          if (node.keyVar) setVar(node.keyVar, k, scope);
          setVar(node.valVar, v, scope);
          try {
            evalStmt(node.body, scope);
          } catch (err) {
            if (err instanceof BreakSignal) break;
            if (err instanceof ContinueSignal) continue;
            throw err;
          }
        }
        return;
      }
      case 'FuncDef':
        functions[node.name] = node;
        return;
      case 'Return':
        throw new ReturnSignal(node.expr ? evalExpr(node.expr, scope) : null);
      case 'Break':
        throw new BreakSignal();
      case 'Continue':
        throw new ContinueSignal();
      case 'Exit': {
        meta.exited = true;
        const msg = node.arg ? phpToString(evalExpr(node.arg, scope)) : '';
        if (msg) output += msg;
        throw new ExitSignal(msg);
      }
      case 'Include':
        // Safe simulation in sandbox
        return;
      default:
        return;
    }
  }

  function assignTarget(left, value, scope) {
    if (left.kind === 'Var') {
      setVar(left.name, value, scope);
      return value;
    }
    if (left.kind === 'Index') {
      const obj = evalExpr(left.object, scope);
      if (obj && typeof obj === 'object') {
        if (left.index === null && Array.isArray(obj)) {
          obj.push(value);
        } else {
          const idx = evalExpr(left.index, scope);
          obj[idx] = value;
        }
      }
      return value;
    }
    throw new Error('Syntax error: sisi kiri assignment tidak valid.');
  }

  function evalExpr(node, scope) {
    tick();
    switch (node.kind) {
      case 'Literal':
        return node.value;
      case 'DString':
        return interpolateDoubleString(node.value, scope);
      case 'Var':
        return getVar(node.name, scope);
      case 'ArrayLit': {
        const isAssoc = node.items.some((it) => it.key !== null);
        if (isAssoc) {
          const obj = {};
          let autoIdx = 0;
          for (const it of node.items) {
            const k = it.key !== null ? evalExpr(it.key, scope) : autoIdx++;
            obj[k] = evalExpr(it.value, scope);
          }
          return obj;
        }
        return node.items.map((it) => evalExpr(it.value, scope));
      }
      case 'Index': {
        const obj = evalExpr(node.object, scope);
        if (obj == null) return null;
        const key = evalExpr(node.index, scope);
        return key in obj ? obj[key] : null;
      }
      case 'Assign': {
        const rhs = evalExpr(node.right, scope);
        if (node.op === '=') return assignTarget(node.left, rhs, scope);
        const cur = evalExpr(node.left, scope);
        let nextVal = rhs;
        if (node.op === '+=') nextVal = Number(cur) + Number(rhs);
        else if (node.op === '-=') nextVal = Number(cur) - Number(rhs);
        else if (node.op === '*=') nextVal = Number(cur) * Number(rhs);
        else if (node.op === '/=') nextVal = Number(cur) / Number(rhs);
        else if (node.op === '.=') nextVal = phpToString(cur) + phpToString(rhs);
        return assignTarget(node.left, nextVal, scope);
      }
      case 'Unary': {
        if (node.op === '!') return !evalExpr(node.arg, scope);
        if (node.op === '-') return -Number(evalExpr(node.arg, scope));
        if (node.op === '+') return +Number(evalExpr(node.arg, scope));
        if (node.op === '++' || node.op === '--') {
          const cur = Number(evalExpr(node.arg, scope));
          const updated = node.op === '++' ? cur + 1 : cur - 1;
          assignTarget(node.arg, updated, scope);
          return node.prefix ? updated : cur;
        }
        return null;
      }
      case 'Cast': {
        const v = evalExpr(node.arg, scope);
        if (node.castType === 'int' || node.castType === 'integer') {
          const n = parseInt(String(v ?? '0'), 10);
          return Number.isNaN(n) ? 0 : n;
        }
        if (node.castType === 'float' || node.castType === 'double') {
          const n = parseFloat(String(v ?? '0'));
          return Number.isNaN(n) ? 0 : n;
        }
        if (node.castType === 'string') return phpToString(v);
        if (node.castType === 'bool' || node.castType === 'boolean') return Boolean(v);
        return v;
      }
      case 'Print': {
        output += phpToString(evalExpr(node.arg, scope));
        return 1;
      }
      case 'Ternary':
        return evalExpr(node.test, scope)
          ? evalExpr(node.consequent, scope)
          : evalExpr(node.alternate, scope);
      case 'Match': {
        const subject = evalExpr(node.subject, scope);
        for (const arm of node.arms) {
          if (arm.conds === null) return evalExpr(arm.value, scope);
          for (const c of arm.conds) {
            // PHP 8 match ALWAYS uses strict === comparison!
            if (subject === evalExpr(c, scope)) {
              return evalExpr(arm.value, scope);
            }
          }
        }
        throw new Error(`UnhandledMatchError: Tidak ada cabang match yang cocok untuk nilai '${subject}'.`);
      }
      case 'Binary': {
        if (node.op === '??') {
          const l = evalExpr(node.left, scope);
          return l !== null && l !== undefined ? l : evalExpr(node.right, scope);
        }
        if (node.op === '&&') return Boolean(evalExpr(node.left, scope) && evalExpr(node.right, scope));
        if (node.op === '||') return Boolean(evalExpr(node.left, scope) || evalExpr(node.right, scope));
        const l = evalExpr(node.left, scope);
        const r = evalExpr(node.right, scope);
        switch (node.op) {
          case '.':
            return phpToString(l) + phpToString(r);
          case '+':
            return Number(l) + Number(r);
          case '-':
            return Number(l) - Number(r);
          case '*':
            return Number(l) * Number(r);
          case '/':
            return Number(l) / Number(r);
          case '%':
            return Number(l) % Number(r);
          case '**':
            return Number(l) ** Number(r);
          case '==':
            return phpLooseEq(l, r);
          case '!=':
            return !phpLooseEq(l, r);
          case '===':
            return l === r;
          case '!==':
            return l !== r;
          case '<':
            return l < r;
          case '<=':
            return l <= r;
          case '>':
            return l > r;
          case '>=':
            return l >= r;
          case '<=>':
            return l < r ? -1 : l > r ? 1 : 0;
          default:
            return null;
        }
      }
      case 'Call':
        return callFunction(node.name, node.args, scope);
      default:
        return null;
    }
  }

  function callFunction(rawName, rawArgs, scope) {
    const name = rawName.toLowerCase();

    // Special syntax-like constructs: isset / empty
    if (name === 'isset') {
      return rawArgs.every((a) => {
        const v = evalExpr(a.expr, scope);
        return v !== null && v !== undefined;
      });
    }
    if (name === 'empty') {
      const v = rawArgs[0] ? evalExpr(rawArgs[0].expr, scope) : null;
      return !v || v === '0' || (Array.isArray(v) && v.length === 0);
    }

    // User-defined function
    if (functions[name]) {
      const fn = functions[name];
      const localScope = {};
      const positional = [];
      const named = {};
      for (const a of rawArgs) {
        const val = evalExpr(a.expr, scope);
        if (a.name) named[a.name] = val;
        else positional.push(val);
      }

      let posIdx = 0;
      for (const p of fn.params) {
        let val;
        if (p.name in named) {
          val = named[p.name];
        } else if (posIdx < positional.length) {
          val = positional[posIdx++];
        } else if (p.defaultExpr) {
          val = evalExpr(p.defaultExpr, scope);
        } else {
          throw new Error(`ArgumentCountError: Parameter $${p.name} pada ${rawName}() belum diisi.`);
        }
        localScope[p.name] = checkTypeStrict(val, p.type, strictTypes, p.name);
      }

      try {
        evalStmt(fn.body, localScope);
      } catch (err) {
        if (err instanceof ReturnSignal) {
          return fn.returnType
            ? checkTypeStrict(err.value, fn.returnType, strictTypes, `return ${rawName}()`)
            : err.value;
        }
        throw err;
      }
      return null;
    }

    // Built-in functions
    const args = rawArgs.map((a) => evalExpr(a.expr, scope));
    switch (name) {
      case 'var_dump':
        output += args.map(formatVarDump).join('\n') + '\n';
        return null;
      case 'count':
        if (Array.isArray(args[0])) return args[0].length;
        if (args[0] && typeof args[0] === 'object') return Object.keys(args[0]).length;
        return 0;
      case 'strlen':
        return phpToString(args[0]).length;
      case 'trim':
        return phpToString(args[0]).trim();
      case 'strtoupper':
        return phpToString(args[0]).toUpperCase();
      case 'strtolower':
        return phpToString(args[0]).toLowerCase();
      case 'htmlspecialchars':
        return phpHtmlSpecialChars(args[0], args[1] ?? 3);
      case 'filter_var':
        return phpFilterVar(args[0], args[1]);
      case 'password_hash':
        return phpPasswordHash(args[0]);
      case 'password_verify':
        return phpPasswordVerify(args[0], args[1]);
      case 'hash_equals':
        return typeof args[0] === 'string' && typeof args[1] === 'string' && args[0] === args[1];
      case 'random_bytes': {
        const n = Math.max(1, Math.min(64, Number(args[0] || 16)));
        let s = '';
        for (let k = 0; k < n; k += 1) {
          s += String.fromCharCode(Math.floor(Math.random() * 256));
        }
        return s;
      }
      case 'bin2hex': {
        const str = phpToString(args[0]);
        let hex = '';
        for (let k = 0; k < str.length; k += 1) {
          hex += (str.charCodeAt(k) & 0xff).toString(16).padStart(2, '0');
        }
        return hex;
      }
      case 'implode':
        return Array.isArray(args[1]) ? args[1].join(phpToString(args[0])) : '';
      case 'explode':
        return phpToString(args[1]).split(phpToString(args[0]));
      case 'in_array':
        if (!Array.isArray(args[1])) return false;
        return args[2] ? args[1].includes(args[0]) : args[1].some((x) => phpLooseEq(x, args[0]));
      case 'round': {
        const prec = Number(args[1] || 0);
        const factor = 10 ** prec;
        return Math.round(Number(args[0]) * factor) / factor;
      }
      case 'number_format':
        return Number(args[0] || 0).toLocaleString('en-US', {
          minimumFractionDigits: Number(args[1] || 0),
          maximumFractionDigits: Number(args[1] || 0),
        });
      case 'is_numeric':
        return args[0] !== '' && args[0] !== null && !Number.isNaN(Number(args[0]));
      case 'session_start':
        meta.sessionStarted = true;
        return true;
      case 'session_regenerate_id':
        meta.sessionRegenerated = true;
        return true;
      case 'session_unset':
        globals._SESSION = {};
        return true;
      case 'session_destroy':
        globals._SESSION = {};
        return true;
      case 'header':
        meta.headers.push(phpToString(args[0]));
        return null;
      case 'http_response_code':
        if (args[0] !== undefined) meta.statusCode = Number(args[0]);
        return meta.statusCode;
      case 'error_log':
        meta.errorLogs.push(phpToString(args[0] || ''));
        return true;
      case 'preg_match': {
        const rawPat = phpToString(args[0] || '');
        const subj = phpToString(args[1] || '');
        const m = rawPat.match(/^\/(.+)\/([imsux]*)$/);
        if (!m) return 0;
        const jsFlags = m[2].replace(/[^ims]/g, '');
        const re = new RegExp(m[1], jsFlags);
        return re.test(subj) ? 1 : 0;
      }
      case 'date': {
        const fmt = phpToString(args[0] || 'Y-m-d');
        const d = new Date();
        return fmt
          .replace('Y', String(d.getFullYear()))
          .replace('m', String(d.getMonth() + 1).padStart(2, '0'))
          .replace('d', String(d.getDate()).padStart(2, '0'));
      }
      default:
        throw new Error(`Fatal error: Fungsi '${rawName}()' tidak dikenali di sandbox PHP ini.`);
    }
  }

  return {
    run() {
      const program = [];
      while (peek().type !== 'EOF') {
        program.push(parseStmt());
      }
      const rootScope = {};
      try {
        for (const stmt of program) {
          evalStmt(stmt, rootScope);
        }
      } catch (err) {
        if (!(err instanceof ExitSignal)) throw err;
      }
      return { output, meta, scope: rootScope, globals };
    },
  };
}

/**
 * Execute a PHP snippet (supports pure PHP or mixed HTML + <?php ... ?> + <?= ... ?>)
 */
export function runPhpCode(rawSource, env = {}) {
  const start = performance.now();
  try {
    const src = String(rawSource || '');
    // If the user wrote mixed HTML + PHP tags, split into segments and transform <?= ... ?> into echo
    const hasOpenTag = /<\?(php|=)/i.test(src);
    let combinedPhp = '';

    if (!hasOpenTag) {
      combinedPhp = src;
    } else {
      let i = 0;
      while (i < src.length) {
        const idxEcho = src.indexOf('<?=', i);
        const idxPhp = src.toLowerCase().indexOf('<?php', i);
        let nextTag = -1;
        let isShortEcho = false;

        if (idxEcho !== -1 && (idxPhp === -1 || idxEcho < idxPhp)) {
          nextTag = idxEcho;
          isShortEcho = true;
        } else if (idxPhp !== -1) {
          nextTag = idxPhp;
          isShortEcho = false;
        }

        if (nextTag === -1) {
          const htmlTail = src.slice(i);
          if (htmlTail) {
            combinedPhp += `\necho ${JSON.stringify(htmlTail)};\n`;
          }
          break;
        }

        const htmlChunk = src.slice(i, nextTag);
        if (htmlChunk) {
          combinedPhp += `\necho ${JSON.stringify(htmlChunk)};\n`;
        }

        const tagLen = isShortEcho ? 3 : 5;
        const closeIdx = src.indexOf('?>', nextTag + tagLen);
        const inner =
          closeIdx === -1 ? src.slice(nextTag + tagLen) : src.slice(nextTag + tagLen, closeIdx);

        if (isShortEcho) {
          combinedPhp += `\necho (${inner.trim()});\n`;
        } else {
          combinedPhp += `\n${inner}\n`;
        }

        if (closeIdx === -1) break;
        i = closeIdx + 2;
      }
    }

    const tokens = tokenizePhp(combinedPhp);
    const runner = createRunner(tokens, env);
    const res = runner.run();
    return {
      ok: true,
      output: res.output,
      meta: res.meta,
      globals: res.globals,
      elapsedMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || String(err),
      output: '',
      meta: {},
      elapsedMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

/**
 * Grade a student's PHP code against structural checks + runtime test cases.
 */
export function gradePhpCode(code, task) {
  const results = [];

  // 1. Structural checks (required/forbidden patterns)
  for (const rule of task.requiredPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'i');
    const ok = re.test(code);
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Sesuai pola yang diminta.' : rule.failMsg || 'Pola wajib belum ditemukan di kode Anda.',
    });
  }

  for (const rule of task.forbiddenPatterns || []) {
    const re = new RegExp(rule.pattern, rule.flags || 'i');
    const ok = !re.test(code);
    results.push({
      label: rule.label,
      passed: ok,
      detail: ok ? 'Aman — tidak memakai pola terlarang.' : rule.failMsg || 'Masih memakai pola yang tidak aman/dilarang.',
    });
  }

  // 2. Runtime execution test cases
  let previewRun = null;
  for (const tc of task.testCases || []) {
    const sourceToRun = tc.appendCode ? `${code}\n${tc.appendCode}` : code;
    const res = runPhpCode(sourceToRun, tc.env || {});
    if (!previewRun) previewRun = res;

    if (tc.expectError) {
      const ok = !res.ok && (!tc.errorIncludes || res.error.includes(tc.errorIncludes));
      results.push({
        label: tc.label,
        passed: ok,
        detail: ok
          ? `Sesuai: PHP menolak dengan ${res.error}`
          : res.ok
            ? `Seharusnya memunculkan ${tc.errorIncludes || 'error'}, tapi kode justru lolos (output: "${res.output.trim()}").`
            : `Error berbeda: ${res.error}`,
      });
      continue;
    }

    if (!res.ok) {
      results.push({
        label: tc.label,
        passed: false,
        detail: `Error saat dijalankan: ${res.error}`,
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
        : `Diharapkan "${tc.expectOutput.trim()}", tetapi kode menghasilkan "${actual}".`;
    } else if (tc.expectIncludes) {
      const missing = tc.expectIncludes.filter((sub) => !actual.includes(sub));
      ok = missing.length === 0;
      detail = ok
        ? `Output memuat seluruh teks yang diharapkan ("${actual}").`
        : `Output "${actual}" belum memuat: ${missing.join(', ')}`;
    }

    if (ok && tc.expectNotIncludes) {
      const foundBad = tc.expectNotIncludes.filter((sub) => actual.includes(sub));
      if (foundBad.length > 0) {
        ok = false;
        detail = `Output masih mengandung karakter/teks berbahaya: ${foundBad.join(', ')}`;
      }
    }

    if (ok && tc.expectStatusCode !== undefined) {
      ok = res.meta.statusCode === tc.expectStatusCode;
      if (!ok) {
        detail = `Kode status HTTP diharapkan ${tc.expectStatusCode}, ditemukan ${res.meta.statusCode}.`;
      }
    }

    if (ok && tc.expectHeaderIncludes) {
      ok = (res.meta.headers || []).some((h) => h.includes(tc.expectHeaderIncludes));
      if (!ok) {
        detail = `Header "${tc.expectHeaderIncludes}" belum dikirim.`;
      }
    }

    if (ok && tc.expectExited) {
      ok = Boolean(res.meta.exited);
      if (!ok) {
        detail = 'Jangan lupa memanggil `exit;` segera setelah redirect / penolakan akses!';
      }
    }

    results.push({ label: tc.label, passed: ok, detail });
  }

  // If task has no runtime test cases (e.g., pure PDO / .env syntax check), still give preview
  if (!previewRun && task.previewEnv) {
    previewRun = runPhpCode(code, task.previewEnv);
  }

  const passed = results.length > 0 && results.every((r) => r.passed);
  return {
    passed,
    previewRun,
    results,
  };
}
