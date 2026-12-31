// POST /api/pick: the questions of a practice, one step at a time. The picking itself is in src/pick-rules.js (nothing of it goes to the page).
// The page keeps a ticket: the whole practice (the questions planned but not asked yet, too), sealed with a key only this server has. So a practice
// can go on later, or on another device, and a question's number alone never opens a question. Only a new practice looks at the account.
//   start    a new practice: the first question (or the first text with its questions)
//   next     the answers so far, right or wrong: the next question. all: the time is up, so the rest comes for the report
//   open     the page was opened again: the questions asked so far
//   done     the practice is over: words for the report
//   recheck  after a full test: two new questions on each skill where points were lost
//   old      a practice started before this was here (December 2026): a ticket for it
//   sheet    a worksheet to print, or (id) the questions of one this family has made
// Nothing is saved here and nothing is logged.
import make from './pick-engine.js';
import { access, files } from './bank.js';

let P = null, key = null;
const picker = () => P || (P = make());
const enc = new TextEncoder(), dec = new TextDecoder(), HEAD = { 'cache-control': 'no-store' };
const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
// The key is made once, by the first request ever, and stays in the database.
async function theKey(env) {
  if (key) return key;
  const get = () => env.DB.prepare(`SELECT v FROM meta WHERE k = 'pick'`).first(); let r = await get();
  if (!r) { await env.DB.prepare(`INSERT OR IGNORE INTO meta (k, v) VALUES ('pick', ?)`).bind(b64(crypto.getRandomValues(new Uint8Array(32)))).run(); r = await get(); }
  return key = await crypto.subtle.importKey('raw', un64(r.v), 'AES-GCM', false, ['encrypt', 'decrypt']);
}
export async function seal(T, env) {
  const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await theKey(env), enc.encode(JSON.stringify(T)))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o);
}
export async function unseal(s, env) {
  try { const a = un64(String(s)); return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: a.subarray(0, 12) }, await theKey(env), a.subarray(12)))); } catch (e) { return null; }
}
// Runs one request; the bank's files are read only when this copy of the server does not have them ready.
async function run(q, T, env) { let r = picker().handle(q, T, null); if (r.wait) r = picker().handle(q, T, await files(env, T.t, T.p, T.k, T.s)); return r; }
export const meta = async (env, tier, ptier, u, g, s) => { const T = picker().begin({ a: 'meta', u, g, s }, tier, ptier, Date.now()); return T ? (await run({ a: 'meta' }, T, env)).o.meta : null; };

export async function pick(p, env, req, json, fail, alert) {
  const t = await req.text(); if (t.length > 40000) return fail(413, 'Too long.');
  let q; try { q = JSON.parse(t); } catch (e) { q = null; } if (!q || typeof q !== 'object') return fail(400, 'Bad request.');
  const send = async r => !r.o ? fail(400, 'Bad request.') : json({ ok: true, ...r.o, ...(r.T ? { tk: await seal(r.T, env) } : {}) }, 200, HEAD);
  if (['next', 'open', 'done', 'recheck'].includes(q.a)) {
    const T = await unseal(q.tk, env); if (!T || T.v !== 1) return fail(410, 'This practice cannot be opened any more.');
    // The rest of a test comes only when its time can really be over.
    if (q.all) { const r = await run({ a: 'open' }, T, env); if (!r.o || Date.now() - T.at < picker().minutes(T) * 54000) q.all = 0; }
    return send(await run(q, T, env));
  }
  if (!['start', 'old', 'sheet'].includes(q.a)) return fail(400, 'Bad request.');
  if (q.a === 'sheet') {
    if (!p) return fail(401, 'Please sign in.');
    if (q.id) { // the questions of a worksheet of this family
      const r = await env.DB.prepare('SELECT w.grade, w.qs, k.state FROM worksheets w LEFT JOIN kids k ON k.id = w.kid_id WHERE w.id = ? AND w.parent_id = ?').bind(String(q.id).toUpperCase(), p.id).first(); if (!r) return fail(404, 'Not found.');
      Object.assign(q, { u: 'math', g: r.grade, s: r.state || '', qs: JSON.parse(r.qs) }); }
    else delete q.qs;
  }
  const a = await access(p, env, String(q.u), String(q.g), String(q.s || ''), alert); if (!a) return fail(404, 'No questions for that grade yet.');
  if (q.a === 'sheet' && a.tier !== 'full' && !q.id) return fail(403, 'Worksheets come with a paid plan that includes math.');
  const T = picker().begin(q, q.a === 'sheet' && q.id ? 'full' : a.tier, a.ptier, Date.now()); if (!T) return fail(400, 'Bad request.');
  const r = await run(q, T, env); if (q.a === 'sheet' && r.o && !q.id) r.T = { v: 2, qs: r.o.qs }; // the sheet that is saved can hold only these questions
  return send(r);
}
