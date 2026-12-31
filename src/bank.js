// The question bank. Questions are not public files: the build (tools/build-site.cjs) puts them in dist/_bank, the router
// refuses that folder to visitors, and this is the only way to get them. Who gets what, per bank ('3' = Grade 3 math,
// 'R3' reading, 'S5' science, 'H8' social studies, 'V8' civics, 'HD8' Delaware, 'HF7' Florida, 'HG8' Georgia, 'HI5' Indiana, 'HK8' Kentucky, 'HL8' Louisiana, 'HM8' Maryland, 'HN8' Michigan, 'HT8' Tennessee, 'HV7' Virginia and 'HW8' Wisconsin social studies):
//   guest  no account: a small sample
//   free   signed in: a larger sample and the idea and one worked example per skill (not the lessons, they come with a plan), for the grade of a child on the account and the one below (Nehal 2026-12-30); other grades as a guest
//   full   a paid plan that covers the subject, for the grade of a child on the account
//          (a Math or Reading plan also covers science)
// A family can open at most MAX_GRADES different grades in 30 days, so one plan cannot be used to copy every grade.
import { planOf } from './billing.js';
import ix from './bank-index.json';

const MAX_GRADES = 6, MAX_STATES = 8, DAY = 86400000, ORDER = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
const SUBJECT = { '': 'math', R: 'read', S: 'sci', H: 'soc', V: 'civ', HD: 'soc', HF: 'soc', HG: 'soc', HI: 'soc', HK: 'soc', HL: 'soc', HM: 'soc', HN: 'soc', HT: 'soc', HV: 'soc', HW: 'soc' };
const file = (env, f) => env.ASSETS.fetch(new Request(`https://assets.local/_bank/${ix.dir}/${f}`));
// The same rule as nearG in app.js: a grade without this subject uses the nearest lower grade that has it, else the first one.
function nearest(pre, g) {
  const have = ORDER.filter(x => ix.banks.includes(pre + x)); if (have.includes(g)) return g;
  return have.filter(x => ORDER.indexOf(x) <= ORDER.indexOf(g)).pop() || have[0];
}
// An account that goes through many grades or states in 30 days is not one family. One email to us, at most once in 30 days; the state limit only warns.
async function noteUse(p, env, what, alert) {
  const r = await env.DB.prepare('INSERT INTO bank_use (parent_id, grade, t) VALUES (?, ?, ?) ON CONFLICT(parent_id, grade) DO NOTHING').bind(p.id, 'mail', Date.now()).run();
  console.warn('bank: ' + what); if (r.meta && r.meta.changes) alert('Owlmark: unusual use of the question bank', `The account ${p.email} opened ${what} in 30 days. That is more than one family needs, so somebody may be copying questions.\n\nNothing was closed. You get this email at most once in 30 days for an account.`);
}
async function tierFor(p, env, pre, grade, state, alert) {
  if (!p) return { tier: 'guest' };
  const mine = (await env.DB.prepare('SELECT id, grade, state FROM kids WHERE parent_id = ?').bind(p.id).all()).results.filter(k => !p.kid_id || k.id === p.kid_id);
  const kids = mine.filter(k => nearest(pre, k.grade) === grade);
  // The grade just below stays open as a free account's sample: reports of a child who moved up still link to its lessons.
  if (!kids.length) return { tier: mine.some(k => ORDER.indexOf(k.grade) === ORDER.indexOf(grade) + 1) ? 'free' : 'guest' };
  const since = Date.now() - 30 * DAY, had = (await env.DB.prepare('SELECT grade FROM bank_use WHERE parent_id = ? AND t > ?').bind(p.id, since).all()).results.map(r => r.grade);
  const add = async x => { await env.DB.prepare('INSERT INTO bank_use (parent_id, grade, t) VALUES (?, ?, ?) ON CONFLICT(parent_id, grade) DO UPDATE SET t = excluded.t').bind(p.id, x, Date.now()).run(); };
  if (!had.includes(grade)) {
    if (had.filter(x => x.length === 1).length >= MAX_GRADES) { await noteUse(p, env, `more than ${MAX_GRADES} grades`, alert); return { tier: 'guest' }; }
    await add(grade);
  }
  if (kids.some(k => k.state === state) && !had.includes('st' + state)) { await add('st' + state); if (had.filter(x => x.startsWith('st')).length >= MAX_STATES) await noteUse(p, env, `questions for more than ${MAX_STATES} states`, alert); }
  const pl = await planOf(p, env);
  // A one-subject plan covers its own subject and science (science comes with the Math and Reading plans, Nick 2026-12-24).
  if (!pl.active || (pl.subject && pl.subject !== SUBJECT[pre] && !['sci', 'soc', 'civ'].includes(SUBJECT[pre]))) return { tier: 'free' }; // social studies and civics too (Nehal 2026-12-28)
  return { tier: 'full', states: kids.map(k => k.state || '') };
}
// GET /api/bank?k=<bank>&s=<state>[&only=p]. only=p sends just the state's own questions (the bank is already there).
export async function bank(p, env, url, req, fail, alert) {
  const k = url.searchParams.get('k') || '', s = url.searchParams.get('s') || '', only = url.searchParams.get('only') === 'p';
  if (!ix.banks.includes(k)) return fail(404, 'No questions for that grade yet.');
  const m = k.match(/^(H[DFGIKLMNTVW]|[RSHV]?)([K0-9])$/), t = await tierFor(p, env, m[1], m[2], s, alert);
  const list = Object.prototype.hasOwnProperty.call(ix.pools, `${s}|${k}`) ? ix.pools[`${s}|${k}`] : [];
  // The state's own questions come in full only for a state one of these children lives in.
  const ptier = t.tier === 'full' && !t.states.includes(s) ? 'free' : t.tier;
  const tag = `"${ix.v}-${t.tier}-${ptier}-${k}-${list.length ? s : ''}-${only ? 'p' : ''}"`;
  const head = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'private, no-cache', vary: 'Cookie', etag: tag, 'x-robots-tag': 'noindex' };
  if ((req.headers.get('if-none-match') || '').replace(/^W\//, '') === tag) return new Response(null, { status: 304, headers: head });
  const text = async f => { const r = await file(env, f); if (!r.ok) throw new Error('question file missing: ' + f); return r.text(); };
  const [b, ...ps] = await Promise.all([only ? 'null' : text(`${t.tier}/${k}.json`), ...list.map(x => text(`${ptier}/p/${x}.json`))]);
  // The files are already JSON, so they are joined as text (no parsing of a large file here).
  return new Response(`{"ok":true,"tier":"${t.tier}","bank":${b},"pools":{${list.map((x, i) => JSON.stringify(x) + ':' + ps[i]).join(',')}}}`, { headers: head });
}
