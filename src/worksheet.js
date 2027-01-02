// Printable worksheets (paid plans, math, Kindergarten to grade 8). A child earns one a day by finishing the Daily 10, and each child
// has one "weekly" sheet (kind "any") that needs no practice first (Nehal 2026-12-24). The app picks the questions and draws the
// pages; this file decides whether a sheet may be made, remembers which questions are on it (never any answers of the
// child), and hands that list back for a reprint or for the answer page behind the code on the sheet.
import { planOf } from './billing.js';
import { gradeFor } from './grades.js';

const DAY = 86400000, GRADES = new Set(['K', '1', '2', '3', '4', '5', '6', '7', '8']), MIN_Q = 4, MAX_Q = { day: 12, any: 20 }; // the weekly sheet is as long as the weekly practice test
export const KEEP_DAYS = 90;
const ZONES = new Set(['America/New_York', 'America/Detroit', 'America/Indiana/Indianapolis', 'America/Chicago', 'America/Denver', 'America/Boise',
  'America/Phoenix', 'America/Los_Angeles', 'America/Anchorage', 'Pacific/Honolulu']);
// The family's own day: "today" ends at midnight where they are. An unknown time zone counts as New York.
const dayIn = (t, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: ZONES.has(tz) ? tz : 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(t));
const monday = d => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - (x.getUTCDay() + 6) % 7); return x.toISOString().slice(0, 10); };
// Letters and digits that are not mistaken for each other on paper.
const newCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map(b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
const out = r => ({ id: r.id, kid: r.kid_id, kind: r.kind, slot: r.slot, grade: r.grade, qs: JSON.parse(r.qs), t: r.created_at });

export async function worksheet(p, env, url, req, json, fail, unseal) {
  const plan = await planOf(p, env), paid = plan.active && (!plan.subject || plan.subject === 'math'), m = req.method;
  // The answer page: only the family the sheet was made for. A child's own sign-in does not get the answers.
  const id = url.searchParams.get('id');
  if (m === 'GET' && id) {
    if (p.kid_id) return fail(403, 'The answers open in your grown-up\'s account. Ask them to check your worksheet with you.');
    const r = await env.DB.prepare('SELECT * FROM worksheets WHERE id = ? AND parent_id = ?').bind(id.toUpperCase(), p.id).first();
    if (!r) return fail(404, 'This worksheet was made for another family, or it is more than 90 days old, so its answers do not open here.');
    if (!paid) return fail(403, 'The answers open with a paid plan that includes math.');
    return json({ ok: true, sheet: out(r) });
  }
  const d = m === 'POST' ? await req.json() : {}, kidId = String((m === 'POST' ? d.kid : url.searchParams.get('kid')) || '');
  if (p.kid_id && p.kid_id !== kidId) return fail(403, 'Not allowed.');
  const kid = await env.DB.prepare('SELECT id, grade, sg FROM kids WHERE id = ? AND parent_id = ?').bind(kidId, p.id).first();
  if (!kid) return fail(404, 'Child not found.');
  kid.grade = gradeFor(kid, 'math'); // worksheets are math
  if (!paid) return fail(403, 'Worksheets come with a paid plan that includes math.');
  const tz = String((m === 'POST' ? d.tz : url.searchParams.get('tz')) || ''), today = dayIn(Date.now(), tz), week = monday(today);
  const slotOf = { day: today, any: week };
  const now = async () => (await env.DB.prepare(`SELECT * FROM worksheets WHERE kid_id = ? AND ((kind = 'day' AND slot = ?) OR (kind = 'any' AND slot = ?))`).bind(kid.id, today, week).all()).results.map(out);
  if (m === 'GET') {
    // Questions already printed for this child, so a new sheet has new ones.
    const old = (await env.DB.prepare('SELECT qs FROM worksheets WHERE kid_id = ? ORDER BY created_at DESC LIMIT 60').bind(kid.id).all()).results.flatMap(r => JSON.parse(r.qs));
    return json({ ok: true, now: await now(), used: [...new Set(old)] });
  }
  const kind = d.kind === 'any' ? 'any' : 'day';
  const qs = Array.isArray(d.qs) ? [...new Set(d.qs.map(String))] : [];
  if (!GRADES.has(kid.grade)) return fail(400, 'Worksheets are ready for Kindergarten to grade 8.');
  // The questions must come from the list our server picked for this sheet (src/pick.js), so nobody can ask for a question by its number.
  const tk = await unseal(d.tk, env); if (!tk || tk.v !== 2 || !qs.every(q => tk.qs.includes(q))) return fail(400, 'Please reload the page and try again.');
  if (qs.length < MIN_Q || qs.length > MAX_Q[kind] || !qs.every(q => /^[A-Za-z0-9_-]{1,40}$/.test(q))) return fail(400, 'Please try again.');
  if (kind === 'any' && p.kid_id) return fail(403, 'Ask your grown-up for this one.');
  if (kind === 'day') {
    // "10 minutes done" today: a daily mix, or topic practice that adds up to 8 scored points or 10 minutes (20 minutes at
    // most per result). Same rule as tenDays in public/app.js (Nehal 2026-12-27: topic practice counts toward the daily 10).
    const done = (await env.DB.prepare(`SELECT COALESCE(t1, t0) AS t, t0, mode, n FROM results WHERE kid_id = ? AND (mode = 'daily' OR mode LIKE 'topic:%') AND COALESCE(t1, t0) > ?`).bind(kid.id, Date.now() - 2 * DAY).all()).results.filter(r => dayIn(r.t, tz) === today);
    const tp = done.filter(r => r.mode !== 'daily'), pts = tp.reduce((a, r) => a + (r.n || 0), 0), ms = tp.reduce((a, r) => a + Math.max(0, Math.min(20 * 60000, r.t - r.t0)), 0);
    if (!done.some(r => r.mode === 'daily' && r.n >= 5) && pts < 8 && ms < 10 * 60000) return fail(403, 'Finish today\'s 10 minutes first. Then this worksheet unlocks.');
  }
  // One row per child and day (or week): a second tap, or a second device, gets the sheet that is already there.
  await env.DB.prepare('INSERT OR IGNORE INTO worksheets (id, parent_id, kid_id, kind, slot, grade, qs, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(newCode(), p.id, kid.id, kind, slotOf[kind], kid.grade, JSON.stringify(qs), Date.now()).run();
  const r = await env.DB.prepare('SELECT * FROM worksheets WHERE kid_id = ? AND kind = ? AND slot = ?').bind(kid.id, kind, slotOf[kind]).first();
  return json({ ok: true, sheet: out(r) });
}
