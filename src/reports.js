import { planOf } from './billing.js';
import { gradeFor } from './grades.js';
import { hswOf, offOn } from './hs-week.js';
import { subjFor, BANK_PRE } from './subject.js';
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
// The bank a result came from: K, R4, S3, HK5 ... (r.subj is filled in by reportFor, see src/subject.js).
function bankOf(nm, r) { const k = (BANK_PRE[r.subj] || '') + r.grade; return nm.topics[k] ? k : undefined; }
// What a family reads for a subject. Massachusetts grade 8 keeps its own key ('Civics', bank V8) inside this file, but its
// subject is social studies; Civics is the name of the state's test (Nehal, 2026-12-27).
const shown = S => S === 'Civics' ? 'Social Studies' : S;
const subjectOf = (nm, r) => r.subj === 'read' ? 'Reading' : r.subj === 'sci' ? 'Science' : r.subj === 'civ' ? 'Civics' : /^soc/.test(r.subj) ? 'Social Studies' : 'Math';

// One child's week, from the results table.
// Monday 00:00 New York time of the week holding t: the week the app's goals use (they reset every Monday).
function mondayOf(t) {
  const ymd = new Date(t).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }), wd = new Date(ymd + 'T12:00:00Z').getUTCDay();
  const mon = new Date(Date.parse(ymd + 'T12:00:00Z') - ((wd + 6) % 7) * DAY).toISOString().slice(0, 10);
  const guess = Date.parse(mon + 'T05:00:00Z'), hr = +new Date(guess).toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }) % 24;
  return guess - hr * 3600000; // 05:00Z is midnight in winter (EST), 1 AM in summer (EDT)
}
// Midnight New York time on the 1st of the month holding t.
function monthOf(t) {
  const ym = new Date(t).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }).slice(0, 7), guess = Date.parse(ym + '-01T05:00:00Z');
  return guess - (+new Date(guess).toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }) % 24) * 3600000;
}
// Same rules as fullMonth and weakWin in public/app.js.
const testDone = r => r.mode === 'full' && !(r.blank != null ? r.blank > 50 : r.got / Math.max(1, r.n) < .1);
function weakWin(list, ws) {
  const last = {}; let won = 0;
  for (const x of list.filter(x => /^topic:(?!sim-)/.test(x.mode) && x.n >= 5 && x.t0 >= ws - 56 * DAY).sort((a, b) => a.t0 - b.t0)) {
    const key = x.subj + '|' + x.grade + '|' + x.mode, p = x.got / x.n * 100; if (p >= 70 && last[key] < 70 && x.t0 >= ws) won = 1; last[key] = p; }
  return won ? 1 : Object.values(last).some(p => p < 70) ? 0 : null;
}
// A skill first tried this week, with one topic practice at 80% or more. old: skills tried before this list starts. Same rule in public/app.js.
function newWin(list, ws, old = new Set()){
  const t = list.filter(x => /^topic:(?!sim-)/.test(x.mode) && x.n >= 5), key = x => (x.subj || '') + '|' + x.grade + '|' + x.mode, was = new Set([...old, ...t.filter(x => x.t0 < ws).map(key)]);
  return t.some(x => x.t0 >= ws && x.got / x.n >= .8 && !was.has(key(x)));
}
// One child's week in one subject. rows = that subject's results from the last 8 weeks.
function kidWeek(nm, kid, rows, t, old, hsw) {
  const ws = mondayOf(t), week = rows.filter(r => r.t0 >= ws), prev = rows.filter(r => r.t0 >= ws - WEEK && r.t0 < ws);
  const sum = (a, f) => a.reduce((s, r) => s + f(r), 0);
  const n = sum(week, r => r.n), got = sum(week, r => r.got), pn = sum(prev, r => r.n), pgot = sum(prev, r => r.got);
  const mins = Math.round(sum(week, r => r.t1 && r.t1 > r.t0 ? Math.min(r.t1 - r.t0, Math.max(1, r.n || 0) * 3 * 60000) : 0) / 60000);
  const J = (v, d) => { try { return JSON.parse(v || '') || d; } catch (e) { return d; } };
  // By day, Monday to Sunday (New York time).
  const byDay = Array.from({ length: 7 }, () => ({ n: 0, got: 0 }));
  for (const r of week) { const i = Math.min(6, Math.floor((r.t0 - ws) / DAY)); byDay[i].n += r.n; byDay[i].got += r.got; }
  // Skills: per-skill right/total saved with each result; older results fall back to the topic set's own score.
  const skillsOf = list => { const sk = {};
  const addSk = (name, g, m) => { if (!name || !m) return; const a = sk[name] = sk[name] || { g: 0, n: 0, miss: 0 }; a.g += g; a.n += m; };
  for (const r of list) {
    // By skill when the result says which one: two skills can share a standard (commas and grammar).
    const s = J(r.skills, {}), k0 = bankOf(nm, r), tn = (k0 && nm.topics[k0]) || {}, tp = Object.entries(J(r.tops, {})).filter(([id]) => tn[id]), one = String(r.mode).startsWith('topic:') && tn[r.mode.slice(6)];
    if (one) { addSk(one, r.got, r.n); continue; }
    if (tp.length) { for (const [id, v] of tp) addSk(tn[id], v[0], v[1]); continue; }
    if (Object.keys(s).length) for (const [c, v] of Object.entries(s)) addSk(nm.codes[c], v[0], v[1]);
    else if (String(r.mode).startsWith('topic:')) { const k = bankOf(nm, r); addSk(k && nm.topics[k] && nm.topics[k][r.mode.slice(6)], r.got, r.n); }
    for (const c of J(r.missed, [])) { const name = nm.codes[c]; if (name) { (sk[name] = sk[name] || { g: 0, n: 0, miss: 0 }).miss++; } }
  } return sk; };
  const sk = skillsOf(week), skPrev = skillsOf(prev);
  const skills = Object.entries(sk).filter(([, a]) => a.n).map(([name, a]) => ({ name, g: a.g, n: a.n, p: pct(a.g, a.n), was: a.n >= 5 && skPrev[name] && skPrev[name].n >= 5 ? pct(skPrev[name].g, skPrev[name].n) : null })).sort((a, b) => b.n - a.n || b.p - a.p);
  const next = Object.entries(sk).map(([name, a]) => ({ name, miss: a.n ? a.n - a.g : a.miss, p: a.n ? pct(a.g, a.n) : 0 }))
    .filter(x => x.miss > 0 && x.p < 80).sort((a, b) => b.miss - a.miss || a.p - b.p).slice(0, 3).map(x => x.name);
  // Test areas (reporting categories) this week.
  const ca = {};
  for (const r of week) { const k = bankOf(nm, r), names = (nm.cats || {})[k] || {}; for (const [c, v] of Object.entries(J(r.cats, {}))) { if (!names[c] || !v || !v[1]) continue; const a = ca[names[c]] = ca[names[c]] || { g: 0, n: 0 }; a.g += v[0]; a.n += v[1]; } }
  const cats = Object.entries(ca).map(([name, a]) => ({ name, g: a.g, n: a.n, p: pct(a.g, a.n) }));
  // Days practiced over the last 4 weeks (Monday rows), questions per day.
  const heat = Array.from({ length: 4 }, (_, w) => Array.from({ length: 7 }, (_, d) => { const a = ws - (3 - w) * WEEK + d * DAY; return { t: a, n: sum(rows.filter(r => r.t0 >= a && r.t0 < a + DAY), r => r.n) }; }));
  // Last 6 weeks, oldest first.
  const trend = Array.from({ length: 6 }, (_, i) => { const a = ws - (5 - i) * WEEK, b = a + WEEK, w = rows.filter(r => r.t0 >= a && r.t0 < b); const q = sum(w, r => r.n); return q ? pct(sum(w, r => r.got), q) : null; });
  const what = r => { const m = String(r.mode); if (m.startsWith('topic:')) { const k = bankOf(nm, r); if (m.startsWith('topic:sim-')) return 'Simulation practice'; return 'Topic set: ' + ((k && nm.topics[k] && nm.topics[k][m.slice(6)]) || 'practice'); }
    return { daily: 'Daily 10 minutes', weekly: 'Weekly practice', full: `Full-length ${r.test} practice test`, sample: 'Quick sample' }[m] || 'Practice'; };
  const log = week.slice().sort((a, b) => a.t0 - b.t0).slice(-10).map(r => ({ day: new Date(r.t0).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'America/New_York' }), what: what(r), g: r.got, n: r.n, p: pct(r.got, r.n) }));
  const full = week.filter(r => r.mode === 'full').map(r => `${r.test}: ${pct(r.got, r.n)}%`);
  const weeklyDone = week.some(r => r.mode === 'weekly');
  const dk = x => new Date(x).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  // Days that count as "10 minutes done": a daily mix, or topic practice that adds up to 8 scored points or 10 minutes
  // that day (20 minutes at most per result). Same rule as tenDays in public/app.js (Nehal 2026-12-27).
  const tenDays = list => { const out = new Set(), acc = {};
    for (const r of list) { const m = String(r.mode), d = dk(r.t1 || r.t0);
      if (m === 'daily') out.add(d);
      else if (m.startsWith('topic:')) { const a = acc[d] = acc[d] || [0, 0]; a[0] += r.n || 0; a[1] += Math.max(0, Math.min(20 * 60000, (r.t1 || r.t0) - r.t0)); if (a[0] >= 8 || a[1] >= 10 * 60000) out.add(d); } }
    return out; };
  const dset = tenDays(rows);
  const dailyDays = tenDays(week).size;
  let streak = 0; { const d = new Date(t); if (!dset.has(dk(+d))) d.setTime(+d - DAY);
    for (let i = 0; i < 60; i++, d.setTime(+d - DAY)) { const wd = new Date(dk(+d) + 'T12:00:00Z').getUTCDay(); if (dset.has(dk(+d))) streak++; else if (wd !== 0 && wd !== 6 && !offOn(hsw, dk(+d))) break; } }
  return { kid, goalGot: got, weeklyDone, fullMon: rows.some(r => testDone(r) && (r.t1 || r.t0) >= monthOf(t)), weak: weakWin(rows, ws), fresh: newWin(rows, ws, old), mon: new Date(t).toLocaleDateString('en-US', { month: 'long', timeZone: 'America/New_York' }), dailyDays, streak, sets: week.length, n, score: pct(got, n), prev: n >= 10 && pn >= 10 ? pct(pgot, pn) : null, mins,
    days: byDay.filter(d => d.n).length, byDay, heat, ws, log, skills, next, cats, trend, full };
}

// Readiness estimate per subject, same rule as the child page (last 8 weeks, recent work counts more, full tests 1.5x).
function readiness(nm, rows, t) {
  const out = {};
  for (const subj of ['Math', 'Reading', 'Science']) {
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

// Email-safe charts: tables and inline styles only (Gmail and Outlook drop SVG, CSS classes and scripts).
const C = { teal: '#0f4c5c', ink: '#10262d', soft: '#4c6168', line: '#d6e3e5', pale: '#f1f7f8', ok: '#1f7a55', mid: '#e0a100', low: '#e8492e', sun: '#ffc93c', blue: '#2f6fd6' };
const lvColor = p => p >= 75 ? C.ok : p >= 60 ? C.mid : C.low;
const lvWord = p => p >= 75 ? 'On track' : p >= 60 ? 'Close' : 'Needs work';
const stars = p => { const n = p >= 90 ? 5 : p >= 80 ? 4 : p >= 70 ? 3 : p >= 60 ? 2 : 1; return `<span style="color:${C.sun};font-size:15px;letter-spacing:1px">${'★'.repeat(n)}</span><span style="color:${C.line};font-size:15px;letter-spacing:1px">${'★'.repeat(5 - n)}</span>`; };
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const T = (inner, extra = '', fixed = false) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;${fixed ? 'table-layout:fixed;' : ''}${extra}">${inner}</table>`;
const hbar = (p, color, w = 100) => T(`<tr><td style="background:${color};height:10px;width:${Math.max(2, Math.round(p * w / 100))}%;font-size:0;line-height:0;border-radius:5px 0 0 5px">&nbsp;</td><td style="background:${C.line};height:10px;font-size:0;line-height:0;border-radius:0 5px 5px 0">&nbsp;</td></tr>`);
const secHead = (txt, color) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0 8px"><tr><td style="background:${color};width:5px;border-radius:3px">&nbsp;</td><td style="padding-left:9px;font-size:12px;font-weight:bold;letter-spacing:1.5px;color:${C.teal};text-transform:uppercase">${txt}</td></tr></table>`;
// Vertical bars: values 0-100 (or null), labels under, the last one highlighted.
function vbars(vals, labels, { hiLast = false, max = 100, fmt = v => v + '%', color } = {}) {
  const H = 46, cells = vals.map((v, i) => { const h = v == null ? 0 : Math.max(3, Math.round(v / max * H)), c = color ? color(v, i) : (hiLast && i === vals.length - 1 ? C.ok : '#c9dadd');
    return `<td valign="bottom" align="center" style="padding:0 3px;height:${H + 18}px;vertical-align:bottom"><div style="font-size:11px;font-weight:bold;color:${C.ink};margin-bottom:2px">${v == null ? '–' : fmt(v)}</div>${h ? `<div style="background:${c};height:${h}px;border-radius:5px 5px 0 0;font-size:0;line-height:0">&nbsp;</div>` : ''}</td>`; }).join('');
  return T(`<tr>${cells}</tr><tr>${labels.map(l => `<td align="center" style="font-size:11px;color:${C.soft};padding-top:4px;border-top:1px solid ${C.line}">${l}</td>`).join('')}</tr>`, '', true);
}
const tile = (big, small, color = C.ink) => `<td align="center" style="background:${C.pale};border-radius:10px;padding:10px 4px;width:25%"><div style="font-size:22px;font-weight:bold;color:${color}">${big}</div><div style="font-size:11px;color:${C.soft};margin-top:2px">${small}</div></td>`;
const shortDate = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });

function subjectHtml(subj, x, w) {
  const color = subj === 'Math' ? C.low : subj === 'Science' ? C.ok : C.blue, out = []; // Reading, Social Studies and Civics share the blue
  out.push(`<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:22px 0 6px;border-collapse:collapse"><tr><td style="background:${color};color:#fff;font-size:16px;font-weight:bold;padding:8px 14px;border-radius:10px">${subj === 'Math' ? '🔢' : subj === 'Science' ? '🔬' : subj === 'Social Studies' ? '🗺️' : subj === 'Civics' ? '🏛️' : '📚'} ${shown(subj)}</td></tr></table>`);
  if (!x.sets) { out.push(`<p style="margin:6px 0;color:${C.soft}">No ${shown(subj).toLowerCase()} practice this week. The daily 10 minutes is the easiest way back in.</p>`); }
  else {
    const delta = x.prev == null ? '' : x.score - x.prev, dTxt = delta === '' ? 'correct' : delta > 0 ? `correct · ▲ ${delta}` : delta < 0 ? `correct · ▼ ${-delta}` : 'correct · same';
    const spq = x.n ? Math.round(x.mins * 60 / x.n) : 0;
    out.push(T(`<tr>${tile(x.n, 'questions')}<td style="width:6px"></td>${tile(x.score + '%', dTxt, lvColor(x.score))}<td style="width:6px"></td>${tile(x.days + '<span style="font-size:13px;color:#4c6168">/7</span>', 'days practiced')}<td style="width:6px"></td>${tile(x.mins, `minutes${spq ? ` · ${spq}s each` : ''}`)}</tr>`));
  }
  if (x.goals && x.goals.length) out.push(`<p style="margin:8px 0 0;font-size:13px"><b>Goals:</b> ${x.goals.map(([ok, l]) => `<span style="white-space:nowrap;margin-right:10px"><b style="color:${ok ? C.ok : C.soft}">${ok ? '✓' : '○'}</b> ${escH(l)}</span>`).join(' ')}</p>`);
  // Skills with stars and growth
  if (x.skills.length) {
    out.push(secHead('Top skills this week', color));
    out.push(T(x.skills.slice(0, 4).map(s => { const g = s.was == null || s.n < 3 ? '' : s.p - s.was;
      return `<tr><td style="padding:6px 0;border-bottom:1px solid ${C.line};font-size:14px">${escH(s.name)}<div style="font-size:11px;color:${C.soft}">${s.g} of ${s.n} right${s.was == null ? '' : ` · last week ${s.was}%`}</div></td>
        <td align="right" style="padding:6px 0;border-bottom:1px solid ${C.line};white-space:nowrap">${s.n >= 3 ? stars(s.p) : `<span style="font-size:11px;color:${C.soft}">too few to rate</span>`}<div style="font-size:12px;font-weight:bold;color:${lvColor(s.p)}">${s.p}%${g === '' || g === 0 ? '' : ` <span style="color:${g > 0 ? C.ok : C.soft}">${g > 0 ? '▲' : '▼'} ${Math.abs(g)}</span>`}</div></td></tr>`; }).join('')));
    out.push(`<p style="font-size:11px;color:${C.soft};margin:4px 0 0">★★★★★ 90%+ · ★★★★ 80%+ · ★★★ 70%+ · ★★ 60%+</p>`);
  }
  const r = (w.ready || {})[subj];
  if (r) out.push(`<p style="margin:10px 0 0;font-size:13px"><b>Test readiness:</b> <b style="color:${lvColor(r.p)}">${r.lv}</b>, ${r.p}% correct over the last 8 weeks <span style="color:${C.soft}">(an Owlmark estimate, not an official score)</span></p>`);
  // 6-week trend
  if (x.trend.some(v => v != null)) {
    out.push(secHead('Correct answers by week', color));
    out.push(vbars(x.trend, x.trend.map((_, i) => i === 5 ? '<b>This week</b>' : shortDate(x.ws - (5 - i) * WEEK)), { color: (v, i) => i === 5 ? lvColor(v) : v >= 75 ? '#9fd3b9' : v >= 60 ? '#f3d58a' : '#f4b1a4' }));
    out.push(`<p style="font-size:11px;color:${C.soft};margin:4px 0 0">Goal: 75% or more correct (on track). Earlier weeks are lighter.</p>`);
  }
  return out.join('');
}

// Highlights and next week's goals, worked out from the numbers (no fixed praise).
function insights(w) {
  const off = w.off;
  const hi = [], next = [], subs = Object.entries(w.subj);
  for (const [subj, x] of subs) {
    if (!x.sets) { if (subs.some(([, y]) => y.sets)) next.push(`Do a few ${shown(subj).toLowerCase()} days too. The daily 10 minutes is an easy way to start.`); continue; }
    const best = x.skills.filter(s => s.n >= 5).sort((a, b) => b.p - a.p)[0];
    if (best && best.p >= 80) hi.push(`Strong in ${best.name} (${best.g} of ${best.n} right).`);
    const grow = x.skills.filter(s => s.was != null && s.n >= 3 && s.p - s.was >= 10).sort((a, b) => (b.p - b.was) - (a.p - a.was))[0];
    if (grow) hi.push(`${grow.name} went from ${grow.was}% to ${grow.p}%.`);
    if (x.prev != null && x.score - x.prev >= 5) hi.push(`${shown(subj)} accuracy is up ${x.score - x.prev} points from last week.`);
    if (x.streak >= 3) hi.push(`${x.streak}-day ${shown(subj).toLowerCase()} streak of daily 10 minutes.`);
    if (w.kid.goal && x.goalGot >= w.kid.goal) hi.push(`Reached the ${shown(subj).toLowerCase()} goal of ${w.kid.goal} correct answers.`);
    if (x.next.length) next.push(`${shown(subj)}: practice ${x.next.slice(0, 2).join(' and ')} (most missed this week).`);
    if (w.paid && (w.kid.pgoal & 4) && x.dailyDays < 5) next.push(`${shown(subj)}: do the daily 10 minutes on 5 days (${x.dailyDays} this week).`);
    if (w.paid && (w.kid.pgoal & 1) && x.plan && x.plan.need && x.plan.done < x.plan.need) next.push(`${shown(subj)}: finish all ${x.plan.need} plan days (${x.plan.done} done this week).`);
    if (w.paid && (w.kid.pgoal & 2) && !x.weeklyDone) next.push(`${shown(subj)}: take the weekly practice test.`);
    if (w.paid && (w.kid.pgoal & 8) && !x.fullMon) next.push(`${shown(subj)}: take a full-length practice test this month.`);
    if (w.paid && (w.kid.pgoal & 16) && x.weak === 0) next.push(`${shown(subj)}: bring one weak skill to 70% or more.`);
    if (w.paid && (w.kid.pgoal & 32) && !x.fresh) next.push(`${shown(subj)}: master one new skill with 80% or more.`);
    const spq = x.n ? x.mins * 60 / x.n : 0;
    if (x.n >= 10 && spq && spq < 15 && x.score < 70) next.push(`${shown(subj)}: slow down a little. About ${Math.round(spq)} seconds a question with ${x.score}% right; reading each question twice helps.`);
    if (x.days && x.days < 3) next.push(`${shown(subj)}: aim for 3 or more short days. Practiced ${x.days} day${x.days === 1 ? '' : 's'} this week.`);
  }
  // Mix the subjects so one subject's goals don't crowd out the other's.
  const bySub = next.reduce((o, l) => { const k = l.split(':')[0]; (o[k] = o[k] || []).push(l); return o; }, {}), mixed = [];
  for (let i = 0; mixed.length < next.length; i++) for (const k of Object.keys(bySub)) if (bySub[k][i]) mixed.push(bySub[k][i]);
  next.splice(0, next.length, ...mixed);
  if (off) next.splice(0, next.length, `Family break until ${new Date(off + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}. Enjoy it!`);
  if (!hi.length) hi.push('Got started this week. Every question helps.');
  return { hi: hi.slice(0, 3), next: next.slice(0, 3) };
}

const gradeLine = k => gname(k.grade) + [['math', 'Math'], ['read', 'Reading'], ['sci', 'Science']].filter(([s]) => gradeFor(k, s) !== k.grade).map(([s, n]) => ` · ${n}: ${gname(gradeFor(k, s))}`).join('');
function reportEmail(kids, footerText, footerHtml, mailWrap, button) {
  const t = Date.now(), f = d => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' }), range = `${f(mondayOf(t))} to ${f(t)}`;
  const txt = [], html = [];
  const box = (title, items, color) => `<td valign="top" style="border:1px solid ${C.line};border-radius:12px;padding:0;overflow:hidden"><div style="background:${color};color:#fff;font-size:12px;font-weight:bold;letter-spacing:1px;padding:7px 12px;border-radius:11px 11px 0 0">${title}</div><ul style="margin:8px 0;padding:0 12px 0 26px;font-size:13px">${items.map(i => `<li style="margin:4px 0">${escH(i)}</li>`).join('')}</ul></td>`;
  for (const w of kids) {
    const name = w.kid.nick, head = `${name}, ${gradeLine(w.kid)}`, subs = Object.entries(w.subj);
    const any = subs.some(([, x]) => x.sets || (w.paid && x.plan && x.plan.done));
    // Key facts strip
    const q = subs.reduce((s, [, x]) => s + x.n, 0), g = subs.reduce((s, [, x]) => s + x.goalGot, 0), days = new Set(subs.flatMap(([, x]) => x.byDay.map((d, i) => d.n ? i : -1)).filter(i => i >= 0)).size;
    html.push(`<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:22px 0 4px;border-collapse:collapse;background:${C.teal};border-radius:12px"><tr><td style="padding:14px 16px;color:#fff"><div style="font-size:20px;font-weight:bold">${escH(name)}</div><div style="font-size:12px;opacity:.85">${gradeLine(w.kid)} · ${range}</div></td>
      <td align="right" style="padding:14px 16px;color:#fff;font-size:12px;line-height:1.5"><b style="font-size:18px;color:${C.sun}">${days}</b> ${days === 1 ? 'day' : 'days'} practiced<br><b>${q}</b> questions · <b>${pct(g, q)}%</b> right</td></tr></table>`);
    if (!any) {
      txt.push(`${head}\nNo practice this week. Even 10 minutes helps: the daily 10 minutes is a great way to start.`);
      html.push(`<p>No practice this week. Even 10 minutes helps: the daily 10 minutes is a great way to start.</p>`);
      continue;
    }
    // This week at a glance: subject x day grid
    html.push(T(`<tr><td></td>${DAYS.map(d => `<td align="center" style="font-size:11px;color:${C.soft};padding:6px 0 4px">${d}</td>`).join('')}</tr>` + subs.map(([subj, x]) => `<tr><td style="font-size:12px;font-weight:bold;padding:3px 6px 3px 0">${shown(subj)}</td>${x.byDay.map(d => `<td align="center" style="padding:2px"><div style="background:${d.n ? (subj === 'Math' ? '#fde3dd' : '#dfe9fb') : C.pale};border-radius:6px;height:24px;line-height:24px;font-size:12px;font-weight:bold;color:${d.n ? (subj === 'Math' ? C.low : C.blue) : C.line}">${d.n ? '✓' : '·'}</div></td>`).join('')}</tr>`).join(''), 'margin:6px 0 4px'));
    // Parent summary: a few plain sentences from the numbers.
    { const bits = [], act = subs.filter(([, x]) => x.sets);
      bits.push(`${name} practiced on ${days} day${days === 1 ? '' : 's'} this week and answered ${q} question${q === 1 ? '' : 's'}, ${pct(g, q)}% correct.`);
      for (const [subj, x] of act) { const b = x.skills.filter(s => s.n >= 3).sort((a, b) => b.p - a.p); const top = b[0], low = b[b.length - 1];
        bits.push(`In ${shown(subj).toLowerCase()}, ${x.prev == null ? `${x.score}% correct` : x.score > x.prev ? `up to ${x.score}% from ${x.prev}%` : x.score < x.prev ? `${x.score}%, down from ${x.prev}%` : `steady at ${x.score}%`}${top && top.p >= 80 ? `, strongest in ${top.name}` : ''}${low && low !== top && low.p < 70 ? `, and ${low.name} needs more practice` : ''}.`); }
      const none = subs.filter(([, x]) => !x.sets).map(([s]) => s.toLowerCase()); if (none.length && act.length) bits.push(`No ${none.join(' or ')} this week.`);
      html.push(`<p style="font-size:14px;line-height:1.55;background:#fff8e1;border-left:4px solid ${C.sun};padding:10px 12px;margin:10px 0;border-radius:0 8px 8px 0"><b>At a glance:</b> ${escH(bits.join(' '))}</p>`); w.sum = bits.join(' '); }
    for (const [subj, x] of subs) { x.goals = [];
      if (w.paid && (w.kid.pgoal & 4)) x.goals.push([x.dailyDays >= 5, `daily 10 min ${Math.min(x.dailyDays, 5)}/5 days`]);
      if (w.paid && (w.kid.pgoal & 1) && x.plan && x.plan.need) x.goals.push([x.plan.done >= x.plan.need, `plan ${Math.min(x.plan.done, x.plan.need)}/${x.plan.need} days`]);
      if (w.paid && (w.kid.pgoal & 2)) x.goals.push([x.weeklyDone, 'weekly practice test']);
      if (w.paid && (w.kid.pgoal & 16) && x.weak != null) x.goals.push([!!x.weak, 'one weak skill improved']);
      if (w.paid && (w.kid.pgoal & 32)) x.goals.push([x.fresh, 'one new skill mastered']);
      if (w.paid && (w.kid.pgoal & 8)) x.goals.push([x.fullMon, `full-length test in ${x.mon}`]);
      if (w.kid.goal) x.goals.push([x.goalGot >= w.kid.goal, `${Math.min(x.goalGot, w.kid.goal)}/${w.kid.goal} correct`]); }
    const ins = insights(w);
    html.push(T(`<tr>${box('HIGHLIGHTS THIS WEEK', ins.hi, '#f39c12')}</tr><tr><td style="height:8px"></td></tr><tr>${box('GOALS FOR NEXT WEEK', ins.next.length ? ins.next : ['Keep the same rhythm: a few short days in each subject.'], C.blue)}</tr>`, 'margin:12px 0 4px'));
    const parts = [];
    for (const [subj, x] of subs) {
      html.push(subjectHtml(subj, x, w));
      const lines = x.sets ? [`${x.n} questions, ${x.score}% right${x.prev == null ? '' : ` (last week ${x.prev}%)`}, ${x.days} days, about ${x.mins} minutes`] : ['No practice this week'];
      if (x.skills.length) lines.push('Skills: ' + x.skills.slice(0, 5).map(s => `${s.name} ${s.p}%`).join(', '));
      if (x.dailyDays) lines.push(`Daily 10 minutes: ${x.dailyDays} day${x.dailyDays === 1 ? '' : 's'}${x.streak > 1 ? `, ${x.streak}-day streak` : ''}`);
      if (w.paid && (w.kid.pgoal & 1) && x.plan && x.plan.need) lines.push(`Weekly plan: ${Math.min(x.plan.done, x.plan.need)} of ${x.plan.need} days`);
      if (w.paid && (w.kid.pgoal & 2)) lines.push(`Weekly practice test: ${x.weeklyDone ? 'done' : 'not taken yet'}`);
      if (w.paid && (w.kid.pgoal & 16) && x.weak != null) lines.push(`One weak skill improved: ${x.weak ? 'done' : 'not yet'}`);
      if (w.paid && (w.kid.pgoal & 32)) lines.push(`One new skill mastered: ${x.fresh ? 'done' : 'not yet'}`);
      if (w.paid && (w.kid.pgoal & 8)) lines.push(`Full-length practice test in ${x.mon}: ${x.fullMon ? 'done' : 'not taken yet'}`);
      if (w.kid.goal) lines.push(`Correct answers goal: ${Math.min(x.goalGot, w.kid.goal)} of ${w.kid.goal}`);
      const r = (w.ready || {})[subj]; if (r) lines.push(`Test readiness: ${r.lv}, ${r.p}% (Owlmark estimate, not an official score)`);
      parts.push(`${shown(subj)}\n- ${lines.join('\n- ')}`);
    }
    txt.push(`${head}\n${w.sum}\n${parts.join('\n')}\nHighlights: ${ins.hi.join(' ')}\nNext week: ${ins.next.join(' ')}`);
  }
  const home = `${SITE}/#${kids.length === 1 ? 'child/' + kids[0].kid.id : 'family'}`;
  const text = `Your Owlmark weekly report, ${range}\n\n${txt.join('\n\n')}\n\nOpen Owlmark: ${home}\n\n${footerText}`;
  const body = `${html.join('')}${button(home, 'See all charts and practice')}<p style="font-size:12px;color:${C.soft}">Weeks run Monday to Sunday, the same as the goals on each child's page. Scores are from Owlmark practice and are not official test scores.</p><p style="font-size:12px;color:${C.soft};border-top:1px solid #e3eaec;padding-top:12px;margin-top:18px">${footerHtml}</p>`;
  const k1 = kids[0], tq = Object.values(k1.subj).reduce((a, x) => a + x.n, 0), tg = Object.values(k1.subj).reduce((a, x) => a + x.goalGot, 0);
  const subject = kids.length === 1 ? `${k1.kid.nick}'s week on Owlmark: ${tq ? `${tq} questions, ${pct(tg, tq)}% right` : 'no practice yet'}` : `Owlmark weekly report: ${kids.map(k => k.kid.nick).join(', ')}`;
  return { subject, text, html: mailWrap(kids.length === 1 ? `${escH(k1.kid.nick)}'s week` : 'Your weekly practice report', body, 600) };
}

// One entry per child with everything the email shows. all = the family's results from the last 8 weeks.
async function familyWeeks(env, p, t) {
  const nm = await skillNames(env);
  const kids = (await env.DB.prepare('SELECT id, nick, grade, sg, state, goal, pgoal FROM kids WHERE parent_id = ? ORDER BY created_at').bind(p.id).all()).results;
  // Plan-day progress the app saved this week (goal.wk), and whether a paid plan is on.
  const paid = (await planOf(p, env)).active;
  const fw = await env.DB.prepare('SELECT hs, hsw FROM parents WHERE id = ?').bind(p.id).first(), hsw = fw && fw.hs ? hswOf(fw.hsw) : null;
  const off = (offOn(hsw, new Date(t + DAY).toLocaleDateString('en-CA', { timeZone: 'America/New_York' })) || [])[1]; // tomorrow is in a family break: its last day
  const sums = {};
  for (const r of (await env.DB.prepare(`SELECT kid_id, v FROM kid_state WHERE parent_id = ? AND k = 'goal.wk'`).bind(p.id).all()).results) {
    try { const v = JSON.parse(r.v); if (v && v.wk > t - 8 * DAY) sums[r.kid_id] = v; } catch (e) {}
  }
  if (!kids.length) return { weeks: [], all: [] };
  const all = (await env.DB.prepare('SELECT kid_id, t0, t1, grade, test, subj, mode, got, n, missed, cats, skills, tops, blank FROM results WHERE parent_id = ? AND t0 >= ?').bind(p.id, mondayOf(t) - 8 * WEEK).all()).results, home = Object.fromEntries(kids.map(k => [k.id, k.state]));
  for (const r of all) r.subj = subjFor(r, home[r.kid_id]);
  // Skills practiced before the weeks above, so an old skill never counts as a new one.
  const old = {};
  for (const r of (await env.DB.prepare("SELECT DISTINCT kid_id, grade, test, subj, mode FROM results WHERE parent_id = ? AND t0 < ? AND mode LIKE 'topic:%'").bind(p.id, mondayOf(t) - 8 * WEEK).all()).results)
    (old[r.kid_id] = old[r.kid_id] || new Set()).add((subjFor(r, home[r.kid_id]) || '') + '|' + r.grade + '|' + r.mode);
  const weeks = kids.map(k => { const mine = all.filter(r => r.kid_id === k.id), by = (sums[k.id] || {}).by || {};
    // Science and social studies join the report only for a child who has practiced it in the last 8 weeks (most states and grades have no science test).
    const subj = Object.fromEntries([['Math', 'math'], ['Reading', 'read'], ['Science', 'sci'], ['Social Studies', 'soc'], ['Civics', 'civ']].filter(([S]) => (S !== 'Science' && S !== 'Social Studies' && S !== 'Civics') || mine.some(r => subjectOf(nm, r) === S)).map(([S, s]) => [S, { ...kidWeek(nm, k, mine.filter(r => subjectOf(nm, r) === S), t, old[k.id], hsw), plan: by[s] }]));
    return { kid: k, subj, paid, off,
    ready: paid ? readiness(nm, all.filter(r => r.kid_id === k.id && r.grade === gradeFor(k, r.subj)), t) : null }; });
  return { weeks, all };
}

// The same emails, for the Account page: nothing is sent, and links are switched off (no stop link to press by accident).
async function previewFamily(env, h, p) {
  const { weeks } = await familyWeeks(env, p, Date.now()), foot = 'You get this because you have an Owlmark parent account. Stop weekly reports or change them in your account.';
  return weeks.map(w => { const e = reportEmail([w], foot, foot, h.mailWrap, h.button); return { nick: w.kid.nick, subject: e.subject, html: e.html.replace(/ href="[^"]*"/g, '') }; });
}

// Build and send one family's report to the parent (and confirmed recipients unless onlyParent).
async function sendFamily(env, h, p, onlyParent) {
  const t = Date.now(), { weeks, all } = await familyWeeks(env, p, t);
  // One email per child (Nick 2026-12-16), so each stays short. A child with no practice in 2 weeks gets none.
  const due = onlyParent ? weeks : weeks.filter(w => all.some(r => r.kid_id === w.kid.id && r.t0 >= t - 2 * WEEK)); // "send now" sends every child
  if (!due.length) return 0;
  let tok = p.unsub_token;
  if (!tok) { tok = h.token(); await env.DB.prepare('UPDATE parents SET unsub_token = ? WHERE id = ?').bind(tok, p.id).run(); }
  const stop = SITE + '/report.html#u=' + tok;
  const pf = `You get this because you have an Owlmark parent account. Stop weekly reports: ${stop}`,
    ph = `You get this because you have an Owlmark parent account. <a href="${stop}">Stop weekly reports</a> or change them in your <a href="${SITE}/#account">account</a>.`;
  const rs = onlyParent ? [] : (await env.DB.prepare('SELECT email, token FROM report_recipients WHERE parent_id = ? AND confirmed_at IS NOT NULL').bind(p.id).all()).results;
  let sent = 0;
  for (const w of due) {
    if (sent) await sleep(200);
    const e = reportEmail([w], pf, ph, h.mailWrap, h.button);
    await h.sendEmail(env, p.email, e.subject, e.text, e.html); sent++;
    for (const r of rs) {
      await sleep(200);
      const s2 = SITE + '/report.html#u=' + r.token;
      const e2 = reportEmail([w], `${p.email} asked Owlmark to send you this report. Stop getting it: ${s2}`,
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
      AND (report_sent_at IS NULL OR report_sent_at < ?) AND EXISTS (SELECT 1 FROM results r WHERE r.parent_id = p.id AND r.t0 >= ?) ORDER BY report_sent_at LIMIT 600`)
    .bind(t - 6 * DAY, t - 2 * WEEK).all()).results;
  for (const p of due) {
    try { await sendFamily(env, h, p, false); } catch (e) { console.error('weekly report failed'); }
    await env.DB.prepare('UPDATE parents SET report_sent_at = ? WHERE id = ?').bind(t, p.id).run();
    await sleep(200); // stay under the email provider's rate limit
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
  if (path === '/api/account/report/preview' && m === 'GET') return json({ ok: true, emails: await previewFamily(env, h, p) });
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
      `${p.email} added you to get the weekly Owlmark practice report for their children. Owlmark is a practice site for math, science and English Language Arts (ELA) reading, for Kindergarten to grade 8.\n\nTo start getting the report, confirm here:\n${link}\n\nIf you don't know this person or don't want the report, ignore this email and you won't hear from us.`,
      h.mailWrap('Get weekly practice reports?', `<p><b>${escH(p.email)}</b> added you to get the weekly Owlmark practice report for their children. Owlmark is a practice site for math, science and English Language Arts (ELA) reading, for Kindergarten to grade 8.</p>${h.button(link, 'Yes, send me the reports')}<p style="font-size:13px;color:#4c6168">If you don't know this person or don't want the report, ignore this email and you won't hear from us.</p>`), p.email);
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
