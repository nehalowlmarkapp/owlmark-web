/* Shared question-generator helpers for Grades 6-8 math (gen6.js, gen7.js, gen8.js).
   Same idea as gen.js: each template is an original Owlmark item pattern for one Florida B.E.S.T. benchmark.
   A seeded random generator fills in numbers and contexts and every answer is computed, so variants are
   always correct and an id always means the same question. Negative numbers print with a real minus sign (−).
   Not copied or adapted from any released or secure test item. */
{
const BANK = window.OWL_BANK;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R = rng('owl');
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const rnz = (a, b) => { let x = 0; while (!x) x = ri(a, b); return x; };       // non-zero integer
const pick = a => a[Math.floor(R() * a.length)];
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const coin = (p = .5) => R() < p;
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const fix = x => +(+x).toFixed(6);
// Numbers for display: thousands commas, decimals without trailing zeros, real minus sign.
const N = x => { x = fix(x); const s = Number.isInteger(x) ? Math.abs(x).toLocaleString('en-US') : String(Math.abs(x)).replace(/^(\d{4,})/, d => (+d).toLocaleString('en-US')); return (x < 0 ? '−' : '') + s; };
const P = x => fix(x) < 0 ? `(${N(x)})` : N(x);                                  // negative in parentheses inside an expression
const D = (x, p = 3) => N(+(+x).toFixed(p));
const $ = x => (x < 0 ? '−' : '') + '$' + Math.abs(+x).toFixed(2);
// Fractions: simplest form, optional mixed number, sign in front.
const fr = (n, d, mixed = true) => { if (d < 0){ n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; const sg = n < 0 ? '−' : ''; n = Math.abs(n);
  if (d === 1) return sg + n; if (mixed && n > d){ const w = Math.floor(n / d); return `${sg}${w} ${n - w * d}/${d}`; } return `${sg}${n}/${d}`; };
const frI = (n, d) => fr(n, d, false);                                                  // improper form
const NAMES = ['Ava', 'Leo', 'Mia', 'Sam', 'Zoe', 'Eli', 'Nia', 'Omar', 'Ivy', 'Max', 'Lila', 'Ben', 'Rosa', 'Kai', 'Jada', 'Theo', 'Ana', 'Jay', 'Lucy', 'Dev', 'Maya', 'Luis', 'Grace', 'Ravi'];
const each = (ds, f) => ds.forEach(f);
const cap = s => s[0].toUpperCase() + s.slice(1);
const word = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] || N(n);

/* add(grade, cat, code, diff, key, count, fn): fn(diff) returns a question or null.
   { s: stem, a: answer, d: [distractors], f: formatter, entry: true (typed answer), u: unit,
     w: explanation lines joined by \n (last line may start with "Why"), fig, step, noTop, neg }.
   Multiple choice always gets 4 choices; numeric answers fill missing distractors with nearby values. */
function add(g, cat, code, diff, key, count, fn){
  const b = BANK[g]; if (!b) return;
  R = rng('owl-' + g + '-' + key); const nC = 4, seen = new Set();
  for (let i = 0, tries = 0; i < count && tries < count * 30; tries++){
    const q = fn(diff); if (!q) continue;
    const sig = q.s + '|' + JSON.stringify(q.fig || '') + '|' + q.a; if (seen.has(sig)) continue;
    const id = `${g}gen-${key}-${String(i + 1).padStart(2, '0')}`;
    let it;
    if (q.entry){ if (typeof q.a !== 'number' || !isFinite(q.a)) continue; it = { id, cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem: q.s, answer: fix(q.a), unit: q.u || '', why: q.w }; }
    else {
      const f = q.f || (x => typeof x === 'number' ? N(x) : String(x)), ans = f(q.a), ds = [], neg = q.neg || (typeof q.a === 'number' && q.a < 0);
      for (const d of q.d || []){ if (d == null || (typeof d === 'number' && (!isFinite(d) || (d < 0 && !neg)))) continue; const s = f(d); if (s !== ans && !ds.includes(s)) ds.push(s); }
      if (typeof q.a === 'number' && !q.noTop) for (let k = 1; ds.length < nC - 1 && k < 60; k++) for (const c of [q.a + k * (q.step || 1), q.a - k * (q.step || 1)]){ const s = f(fix(c)); if ((c >= 0 || neg) && ds.length < nC - 1 && s !== ans && !ds.includes(s)) ds.push(s); }
      if (ds.length < nC - 1) continue;
      const choices = pickN(ds, nC - 1), pos = Math.floor(R() * nC); choices.splice(pos, 0, ans);
      it = { id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem: q.s, choices, answer: pos, why: q.w };
    }
    const one = t => String(t).replace(/(^|[^\d.,])1 ((?:more |fewer )?)(vote|unit|point|space|step|place|block|cube|marble|apple|book|bag|car|child|student|ticket|sticker|page|inch|foot|mile|minute|hour|day|week|dollar|cent)s\b/g, '$11 $2$3'); // "1 unit up", not "1 units up" (weekly review 2026-12-20)
    it.stem = one(it.stem); it.why = one(it.why);
    if (q.fig) it.fig = q.fig;
    seen.add(sig); b.items.push(it); i++;
  }
}
window.OWL_G68 = { add, each, ri, rnz, pick, pickN, coin, gcd, lcm, fix, N, P, D, $, fr, frI, NAMES, cap, word, rand: () => R() };
}
