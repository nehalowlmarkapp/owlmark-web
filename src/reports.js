import { planOf } from './billing.js';
// Weekly progress report email, sent on Sunday mornings to the parent and to up to 2 other adults
// the parent adds (e.g. the other parent), after each of them confirms their address.
// It holds only what the parent already sees: each child's nickname, grade and practice results.
const DAY = 86400000, WEEK = 7 * DAY, MAX_RECIPIENTS = 2;
const SITE = 'https://owlmarkapp.com';
const escH = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (got, n) => n ? Math.round(got / n * 100) : 0;
const gname = g => g === 'K' ? 'Kindergarten' : 'Grade ' + g;
const sleep = ms => new Promise(r => setTimeout(r, ms));

let names = null;
async function skillNames(env) {
  if (names) return names;
  try { names = await (await env.ASSETS.fetch(new Request(SITE + '/items/skills.json'))).json(); }
  catch (e) { names = { codes: {}, topics: {}, shorts: {} }; }
  return names;
}
function bankOf(nm, r) {
  return Object.keys(nm.shorts).find(k => nm.shorts[k] === r.test && (k === r.grade || k === 'R' + r.grade));
}
const subjectOf = (nm, r) => { const k = bankOf(nm, r); return k && k[0] === 'R' ? 'Reading' : 'Math'; };

// One child's week, from the results table.
function kidWeek(nm, kid, rows, t) {
  const week = rows.filter(r => r.t0 >= t - WEEK), prev = rows.filter(r => r.t0 >= t - 2 * WEEK && r.t0 < t - WEEK);
  const sum = (a, f) => a.reduce((s, r) => s + f(r), 0);
  const n = sum(week, r => r.n), got = sum(week, r => r.got), pn = sum(prev, r => r.n), pgot = sum(prev, r => r.got);
  const mins = Math.round(sum(week, r => r.t1 && r.t1 > r.t0 ? Math.min(r.t1 - r.t0, 90 * 60000) : 0) / 60000);
  const subjects = [...new Set(week.map(r => subjectOf(nm, r)))];
  const strong = [], seen = new Set();
  for (const r of week) if (String(r.mode).startsWith('topic:') && pct(r.got, r.n) >= 80) {
    const k = bankOf(nm, r), name = k && nm.topics[k] && nm.topics[k][r.mode.slice(6)];
    if (name && !seen.has(name)) { seen.add(name); strong.push(`${name} (${pct(r.got, r.n)}%)`); }
  }
  const miss = {};
  for (const r of week) for (const c of JSON.parse(r.missed || '[]')) { const name = nm.codes[c]; if (name) miss[name] = (miss[name] || 0) + 1; }
  const next = Object.entries(miss).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(x => !seen.has(x)).slice(0, 3);
  const full = week.filter(r => r.mode === 'full').map(r => `${r.test}: ${pct(r.got, r.n)}%`);
  const weeklyDone = week.some(r => r.mode === 'weekly');
  // Daily 10 minutes: days done this week, and the streak (weekends don't break it), from saved results.
  const dk = x => new Date(x).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const dset = new Set(rows.filter(r => r.mode === 'daily').map(r => dk(r.t1 || r.t0)));
  const dailyDays = new Set(week.filter(r => r.mode === 'daily').map(r => dk(r.t1 || r.t0))).size;
  let streak = 0; { const d = new Date(t); if (!dset.has(dk(+d))) d.setTime(+d - DAY);
    for (let i = 0; i < 60; i++, d.setTime(+d - DAY)) { const wd = new Date(dk(+d) + 'T12:00:00Z').getUTCDay(); if (dset.has(dk(+d))) streak++; else if (wd !== 0 && wd !== 6) break; } }
  return { kid, goalGot: got, weeklyDone, dailyDays, streak, sets: week.length, n, score: pct(got, n), prev: pn ? pct(pgot, pn) : null, mins, subjects, strong: strong.slice(0, 3), next, full };
}

// Readiness estimate per subject, same rule as the child page (last 8 weeks, recent work counts more, full tests 1.5x).
function readiness(nm, rows, t) {
  const out = {};
  for (const subj of ['Math', 'Reading']) {
    const acc = {}; let total = 0;
    for (const r of rows) {
      if (r.t0 < t - 56 * DAY || subjectOf(nm, r) !== subj) continue;
      const w = Math.pow(0.5, (t - r.t0) / (21 * DAY)) * (r.mode === 'full' ? 1.5 : 1);
      let cats = {}; try { cats = JSON.parse(r.cats || '{}'); } catch (e) {}
      for (const [c, v] of Object.entries(cats)) { if (!v || !v[1]) continue; const a = acc[c] = acc[c] || { g: 0, n: 0, raw: 0 }; a.g += w * v[0]; a.n += w * v[1]; a.raw += v[1]; total += v[1]; }
    }
    const ok = Object.values(acc).filter(a => a.raw >= 5);
    if (total < 30 || ok.length < 2) continue;
    const p = Math.round(ok.reduce((s, a) => s + a.g / a.n * 100, 0) / ok.length);
    out[subj] = { p, lv: p >= 75 ? 'On track' : p >= 60 ? 'Close' : 'Needs work' };
  }
  return out;
}

function reportEmail(kids, footerText, footerHtml, mailWrap, button) {
  const range = (() => { const t = Date.now(), f = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' }); return `${f(t - 6 * DAY)} to ${f(t)}`; })();
  const txt = [], html = [];
  for (const w of kids) {
    const name = w.kid.nick, head = `${name}, ${gname(w.kid.grade)}`;
    if (!w.sets && !(w.plan && w.plan.done)) {
      txt.push(`${head}\nNo practice this week. Even 10 minutes helps: a quick sample is a great way to start.`);
      html.push(`<h2 style="font-size:18px;margin:22px 0 6px">${escH(head)}</h2><p>No practice this week. Even 10 minutes helps: a quick sample is a great way to start.</p>`);
      continue;
    }
    const trend = w.prev == null ? '' : w.score > w.prev ? ` (up from ${w.prev}%)` : w.score < w.prev ? ` (was ${w.prev}%)` : ' (same as last week)';
    const lines = [
      `${w.sets} practice session${w.sets === 1 ? '' : 's'}${w.subjects.length ? ' in ' + w.subjects.join(' and ').toLowerCase() : ''}, ${w.n} questions${w.mins ? `, about ${w.mins} minutes` : ''}`,
      `Correct answers: ${w.score}%${trend}`
    ];
    if (w.paid && (w.kid.pgoal & 1) && w.plan && w.plan.need) lines.push(`Weekly plan: ${Math.min(w.plan.done, w.plan.need)} of ${w.plan.need} plan days done${w.plan.done >= w.plan.need ? ' (goal reached!)' : ''}`);
    if (w.paid && (w.kid.pgoal & 2)) lines.push(`Weekly practice: ${w.weeklyDone ? 'done (goal reached!)' : 'not taken yet'}`);
    if (w.dailyDays) lines.push(`Daily 10 minutes: done on ${w.dailyDays} day${w.dailyDays === 1 ? '' : 's'} this week${w.streak > 1 ? `, ${w.streak}-day streak` : ''}`);
    if (w.kid.goal) lines.push(`Correct answers goal: ${Math.min(w.goalGot, w.kid.goal)} of ${w.kid.goal} correct answers${w.goalGot >= w.kid.goal ? ' (goal reached!)' : ''}`);
    for (const [subj, r] of Object.entries(w.ready || {})) lines.push(`Test readiness (${subj.toLowerCase()}): ${r.lv}, ${r.p}% correct lately (an Owlmark estimate from practice, not an official score)`);
    if (w.full.length) lines.push(`Full-length tests: ${w.full.join(', ')}`);
    if (w.strong.length) lines.push(`Doing well: ${w.strong.join(', ')}`);
    if (w.next.length) lines.push(`Practice next: ${w.next.join(', ')}`);
    txt.push(`${head}\n- ${lines.join('\n- ')}`);
    html.push(`<h2 style="font-size:18px;margin:22px 0 6px">${escH(head)}</h2><ul style="padding-left:20px;margin:0">${lines.map(l => {
      const [a, b] = l.includes(': ') ? [l.slice(0, l.indexOf(': ') + 1), l.slice(l.indexOf(': ') + 2)] : ['', l];
      return `<li style="margin:4px 0">${a ? `<b>${escH(a)}</b> ` : ''}${escH(b)}</li>`; }).join('')}</ul>`);
  }
  const text = `Your Owlmark weekly report, ${range}\n\n${txt.join('\n\n')}\n\nOpen Owlmark: ${SITE}/#family\n\n${footerText}`;
  const body = `<p style="margin:0 0 4px;color:#4c6168">${range}</p>${html.join('')}${button(SITE + '/#family', 'See progress and practice')}<p style="font-size:13px;color:#4c6168">Tip: topic sets and the weekly plan pick up the skills listed under "Practice next".</p><p style="font-size:12px;color:#4c6168;border-top:1px solid #e3f0f1;padding-top:10px">${footerHtml}</p>`;
  return { subject: `Owlmark weekly report: ${kids.map(k => k.kid.nick).join(', ')}`, text, html: mailWrap('Your weekly practice report', body) };
}

// Build and send one family's report to the parent (and confirmed recipients unless onlyParent).
async function sendFamily(env, h, p, onlyParent) {
  const t = Date.now(), nm = await skillNames(env);
  const kids = (await env.DB.prepare('SELECT id, nick, grade, goal, pgoal FROM kids WHERE parent_id = ? ORDER BY created_at').bind(p.id).all()).results;
  // Plan-day progress the app saved this week (goal.wk), and whether a paid plan is on.
  const paid = (await planOf(p, env)).active;
  const sums = {};
  for (const r of (await env.DB.prepare(`SELECT kid_id, v FROM kid_state WHERE parent_id = ? AND k = 'goal.wk'`).bind(p.id).all()).results) {
    try { const v = JSON.parse(r.v); if (v && v.wk > t - 8 * DAY) sums[r.kid_id] = v; } catch (e) {}
  }
  if (!kids.length) return 0;
  const all = (await env.DB.prepare('SELECT kid_id, t0, t1, grade, test, mode, got, n, missed, cats FROM results WHERE parent_id = ? AND t0 >= ?').bind(p.id, t - 8 * WEEK).all()).results;
  const rows = all.filter(r => r.t0 >= t - 2 * WEEK);
  const weeks = kids.map(k => ({ ...kidWeek(nm, k, rows.filter(r => r.kid_id === k.id), t), paid, plan: sums[k.id],
    ready: paid ? readiness(nm, all.filter(r => r.kid_id === k.id && r.grade === k.grade), t) : null }));
  let tok = p.unsub_token;
  if (!tok) { tok = h.token(); await env.DB.prepare('UPDATE parents SET unsub_token = ? WHERE id = ?').bind(tok, p.id).run(); }
  const stop = SITE + '/report.html#u=' + tok;
  const e = reportEmail(weeks, `You get this because you have an Owlmark parent account. Stop weekly reports: ${stop}`,
    `You get this because you have an Owlmark parent account. <a href="${stop}">Stop weekly reports</a> or change them in your <a href="${SITE}/#account">account</a>.`, h.mailWrap, h.button);
  await h.sendEmail(env, p.email, e.subject, e.text, e.html);
  let sent = 1;
  if (!onlyParent) {
    const rs = (await env.DB.prepare('SELECT email, token FROM report_recipients WHERE parent_id = ? AND confirmed_at IS NOT NULL').bind(p.id).all()).results;
    for (const r of rs) {
      await sleep(600);
      const s2 = SITE + '/report.html#u=' + r.token;
      const e2 = reportEmail(weeks, `${p.email} asked Owlmark to send you this report. Stop getting it: ${s2}`,
        `${escH(p.email)} asked Owlmark to send you this report. <a href="${s2}">Stop getting it</a>.`, h.mailWrap, h.button);
      try { await h.sendEmail(env, r.email, e2.subject, e2.text, e2.html, p.email); sent++; } catch (x) { console.error('report recipient email failed'); }
    }
  }
  return sent;
}

// Sunday run from the daily cron. Families with no practice in 2 weeks are skipped, so nobody gets nagged.
export async function weekly(env, h) {
  if (new Date().getUTCDay() !== 0 && env.REPORT_ANY_DAY !== '1') return; // REPORT_ANY_DAY: local testing only
  const t = Date.now();
  const due = (await env.DB.prepare(`SELECT id, email, unsub_token FROM parents p WHERE weekly_report = 1 AND email_verified_at IS NOT NULL
      AND (report_sent_at IS NULL OR report_sent_at < ?) AND EXISTS (SELECT 1 FROM results r WHERE r.parent_id = p.id AND r.t0 >= ?) LIMIT 300`)
    .bind(t - 6 * DAY, t - 2 * WEEK).all()).results;
  for (const p of due) {
    try { await sendFamily(env, h, p, false); } catch (e) { console.error('weekly report failed'); }
    await env.DB.prepare('UPDATE parents SET report_sent_at = ? WHERE id = ?').bind(t, p.id).run();
    await sleep(600); // stay under the email provider's rate limit
  }
}

/* ---------- API ---------- */
export async function reportState(p, env) {
  const rs = (await env.DB.prepare('SELECT id, email, confirmed_at FROM report_recipients WHERE parent_id = ? ORDER BY created_at').bind(p.id).all()).results;
  return { on: p.weekly_report !== 0, recipients: rs.map(r => ({ id: r.id, email: r.email, confirmed: !!r.confirmed_at })) };
}

export async function reportApi(req, p, env, h, path, m) {
  const { json, fail } = h;
  if (path === '/api/account/report' && m === 'POST') {
    const d = await req.json();
    await env.DB.prepare('UPDATE parents SET weekly_report = ? WHERE id = ?').bind(d.on ? 1 : 0, p.id).run();
    return json({ ok: true });
  }
  if (path === '/api/account/report/send' && m === 'POST') {
    const row = await env.DB.prepare('SELECT report_test_at, unsub_token FROM parents WHERE id = ?').bind(p.id).first();
    if (row.report_test_at && row.report_test_at > Date.now() - 10 * 60000) return fail(429, 'We just sent you a report. Please wait a few minutes before sending another.');
    if (!p.verified) return fail(403, 'Please confirm your email address first.');
    await env.DB.prepare('UPDATE parents SET report_test_at = ? WHERE id = ?').bind(Date.now(), p.id).run();
    const n = await sendFamily(env, h, { id: p.id, email: p.email, unsub_token: row.unsub_token }, true);
    return n ? json({ ok: true }) : fail(400, 'Add a child first. The report covers each child\'s practice.');
  }
  if (path === '/api/account/recipients' && m === 'POST') {
    const d = await req.json(), email = String(d.email || '').trim().toLowerCase();
    if (!h.validEmail(email)) return fail(400, 'Please enter a valid email address.');
    if (email === p.email) return fail(400, 'That is your own email. You already get the report.');
    if (d.adult !== true) return fail(400, 'Please confirm this person is an adult you trust with your child\'s progress.');
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM report_recipients WHERE parent_id = ?').bind(p.id).first();
    if (n.n >= MAX_RECIPIENTS) return fail(400, `You can add up to ${MAX_RECIPIENTS} other people.`);
    if (await env.DB.prepare('SELECT id FROM report_recipients WHERE parent_id = ? AND email = ?').bind(p.id, email).first()) return fail(400, 'That email is already on your list.');
    const tok = h.token(), id = 'rr_' + h.token().slice(0, 12);
    await env.DB.prepare('INSERT INTO report_recipients (id, parent_id, email, token, created_at) VALUES (?, ?, ?, ?, ?)').bind(id, p.id, email, tok, Date.now()).run();
    const link = SITE + '/report.html#c=' + tok;
    await h.sendEmail(env, email, `${p.email} wants to share Owlmark practice reports with you`,
      `${p.email} added you to get the weekly Owlmark practice report for their children. Owlmark is a math and reading practice site for kids.\n\nTo start getting the report, confirm here:\n${link}\n\nIf you don't know this person or don't want the report, ignore this email and you won't hear from us.`,
      h.mailWrap('Get weekly practice reports?', `<p><b>${escH(p.email)}</b> added you to get the weekly Owlmark practice report for their children. Owlmark is a math and reading practice site for kids.</p>${h.button(link, 'Yes, send me the reports')}<p style="font-size:13px;color:#4c6168">If you don't know this person or don't want the report, ignore this email and you won't hear from us.</p>`), p.email);
    return json({ ok: true });
  }
  const rm = path.match(/^\/api\/account\/recipients\/(rr_[A-Za-z0-9_-]+)$/);
  if (rm && m === 'DELETE') {
    await env.DB.prepare('DELETE FROM report_recipients WHERE id = ? AND parent_id = ?').bind(rm[1], p.id).run();
    return json({ ok: true });
  }
  return null;
}

// No sign-in needed: the random token in the email link is the key. Called by public/report.html.
export async function reportPublic(req, env, h, path) {
  const { json, fail } = h;
  const d = await req.json(), t = String(d.t || '');
  if (t.length < 20) return fail(400, 'This link is not complete.');
  if (path === '/api/report/confirm') {
    const r = await env.DB.prepare('UPDATE report_recipients SET confirmed_at = COALESCE(confirmed_at, ?) WHERE token = ?').bind(Date.now(), t).run();
    return r.meta.changes ? json({ ok: true }) : fail(400, 'This link has expired or the parent removed you from the list.');
  }
  if (path === '/api/report/stop') {
    const a = await env.DB.prepare('UPDATE parents SET weekly_report = 0 WHERE unsub_token = ?').bind(t).run();
    const b = await env.DB.prepare('DELETE FROM report_recipients WHERE token = ?').bind(t).run();
    return a.meta.changes || b.meta.changes ? json({ ok: true }) : fail(400, 'We could not find this report. You may already be unsubscribed.');
  }
  return fail(404, 'Not found');
}

// Pending invitations that were never confirmed are removed after 30 days.
export const reportCleanup = env => env.DB.prepare('DELETE FROM report_recipients WHERE confirmed_at IS NULL AND created_at < ?').bind(Date.now() - 30 * DAY);
