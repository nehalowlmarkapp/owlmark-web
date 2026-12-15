// Owlmark Worker: serves the static site from public/ and the parent API.
//
// Privacy design (COPPA):
// - Only a parent (18+) has an account, identified by email. Children never sign in.
// - A child profile holds a nickname, a grade and practice results. Nothing else.
// - Before the first child profile, the parent gives consent (versioned). A delayed
//   confirmation email is sent later ("email plus"), with a link to revoke.
// - No IP addresses, analytics or third-party trackers. Data is used only to run Owlmark.
// - Parents can download everything, delete a child, or delete the whole account.
import { schema } from './schema.js';
import { billingOn, planOf, checkout, portal, closeBilling, webhook } from './billing.js';

const SITE = 'https://owlmarkapp.com';
const CONSENT_VERSION = 'coppa-2026-12-15';
const WAITLIST_VERSION = 'privacy-2026-12-15';
const GRADES = new Set(['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
const DAY = 86400000;
const SESSION_DAYS = 30, LINK_MINUTES = 20;

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers }
});
const fail = (status, error) => json({ ok: false, error }, status);
const now = () => Date.now();
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const token = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
const sha = async s => b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const newId = p => p + b64url(crypto.getRandomValues(new Uint8Array(9)));
const validEmail = e => e.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
const cleanNick = n => String(n || '').trim().replace(/\s+/g, ' ').slice(0, 20);
// Profile sticker: an index into the site's fixed set of animal stickers (stored in the kids.color column). No photos.
const STICKERS = 12;
const stickerOf = (v, dflt) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 && n < STICKERS ? n : dflt % STICKERS; };
const nickOk = n => n && !/@|\d{3,}|https?:/i.test(n);

let ready = false;
async function init(env) {
  if (ready) return;
  await env.DB.batch(schema.map(q => env.DB.prepare(q)));
  ready = true;
}

/* ---------- email (Resend) ---------- */
async function sendEmail(env, to, subject, text, html, replyTo) {
  if (!env.RESEND_API_KEY) {
    if (env.DEV_MAIL === '1') { console.log(`DEV MAIL to ${to}: ${subject}\n${text}`); return true; }
    throw new Error('Email is not set up yet.');
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Owlmark <hello@owlmarkapp.com>', to: [to], subject, text, html,
      reply_to: replyTo || 'admin@owlmarkapp.com' })
  });
  if (!r.ok) { console.error('email failed', r.status); throw new Error('We could not send the email. Please try again later.'); }
  return true;
}
const mailWrap = (title, body) => `<!doctype html><html><body style="margin:0;background:#e3f0f1;font-family:Arial,sans-serif;color:#10262d">
<div style="max-width:520px;margin:0 auto;padding:28px 20px"><table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:14px"><tr><td style="padding-right:10px"><img src="${SITE}/logo-email.png" width="52" height="52" alt="" style="display:block"></td><td style="font-size:24px;font-weight:bold;color:#0f4c5c">Owlmark</td></tr></table>
<div style="background:#fff;border-radius:14px;padding:24px"><h1 style="font-size:20px;margin:0 0 12px">${title}</h1>${body}</div>
<p style="font-size:12px;color:#4c6168;margin-top:16px">Owlmark, Big Data Analytics Consulting, LLC, 2811 Safe Harbor Dr, Tampa, FL 33618. Questions: privacy@owlmarkapp.com</p></div></body></html>`;
const button = (href, label) => `<p><a href="${href}" style="display:inline-block;background:#ffc93c;color:#10262d;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">${label}</a></p>`;

/* ---------- sessions ---------- */
function cookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
const sessionCookie = (v, maxAge) => `owl_sid=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
async function parentFrom(req, env) {
  const sid = cookie(req, 'owl_sid'); if (!sid) return null;
  const row = await env.DB.prepare('SELECT p.id, p.email, p.consent_version, p.consent_at FROM sessions s JOIN parents p ON p.id = s.parent_id WHERE s.id_hash = ? AND s.expires_at > ?')
    .bind(await sha(sid), now()).first();
  return row || null;
}

/* ---------- handlers ---------- */
async function authStart(req, env) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (d.adult !== true) return fail(400, 'Only a parent or guardian 18 or older can have an account.');
  if (d.terms !== true) return fail(400, 'Please agree to the terms and privacy notice to continue.');
  // Rate limit: at most 5 sign-in emails per address per hour.
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM login_tokens WHERE email = ? AND created_at > ?').bind(email, now() - 3600000).first();
  if (recent && recent.n >= 5) return fail(429, 'Too many sign-in emails. Please wait a bit and try again.');
  const t = token();
  await env.DB.prepare('INSERT INTO login_tokens (hash, email, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha(t), email, now(), now() + LINK_MINUTES * 60000).run();
  // The token travels in the URL fragment, so it never reaches server logs, and email scanners that
  // prefetch links cannot use it: the page's script posts it to /api/auth/verify.
  const link = `${SITE}/signin.html#t=${t}`;
  await sendEmail(env, email, 'Your Owlmark sign-in link',
    `Use this link to sign in to Owlmark. It works once and expires in ${LINK_MINUTES} minutes:\n${link}\n\nIf you did not ask for this, you can ignore this email.`,
    mailWrap('Sign in to Owlmark', `<p>Tap the button to sign in. The link works once and expires in ${LINK_MINUTES} minutes.</p>${button(link, 'Sign in')}<p style="font-size:13px;color:#4c6168">If you did not ask for this, you can ignore this email.</p>`));
  return json({ ok: true });
}

async function authVerify(req, env) {
  const d = await req.json();
  const h = await sha(String(d.t || ''));
  const row = await env.DB.prepare('SELECT email, expires_at, used_at FROM login_tokens WHERE hash = ?').bind(h).first();
  if (!row || row.used_at || row.expires_at < now()) return fail(400, 'This sign-in link has expired or was already used. Please request a new one.');
  await env.DB.prepare('UPDATE login_tokens SET used_at = ? WHERE hash = ?').bind(now(), h).run();
  let p = await env.DB.prepare('SELECT id FROM parents WHERE email = ?').bind(row.email).first();
  if (!p) {
    p = { id: newId('p_') };
    await env.DB.prepare('INSERT INTO parents (id, email, created_at, terms_version) VALUES (?, ?, ?, ?)').bind(p.id, row.email, now(), WAITLIST_VERSION).run();
  }
  await env.DB.prepare('UPDATE parents SET last_login_at = ? WHERE id = ?').bind(now(), p.id).run();
  const sid = token();
  await env.DB.prepare('INSERT INTO sessions (id_hash, parent_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha(sid), p.id, now(), now() + SESSION_DAYS * DAY).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie(sid, SESSION_DAYS * 86400) });
}

async function logout(req, env) {
  const sid = cookie(req, 'owl_sid');
  if (sid) await env.DB.prepare('DELETE FROM sessions WHERE id_hash = ?').bind(await sha(sid)).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

async function me(p, env) {
  const kids = (await env.DB.prepare('SELECT id, nick, grade, color AS c FROM kids WHERE parent_id = ? ORDER BY created_at').bind(p.id).all()).results;
  const res = (await env.DB.prepare('SELECT kid_id, t0, t1, grade, test, mode, got, n, cats, missed FROM results WHERE parent_id = ? ORDER BY t0').bind(p.id).all()).results;
  const hist = {};
  for (const r of res) (hist[r.kid_id] = hist[r.kid_id] || []).push({ ...r, kid_id: undefined, cats: JSON.parse(r.cats || '{}'), missed: JSON.parse(r.missed || '[]') });
  return json({ ok: true, email: p.email, consent: p.consent_version === CONSENT_VERSION, consentVersion: CONSENT_VERSION, kids, hist, plan: await planOf(p, env) });
}

async function addKid(req, p, env) {
  const d = await req.json();
  const nick = cleanNick(d.nick), grade = String(d.grade || '');
  if (!nickOk(nick)) return fail(400, 'Please use a short nickname, not a full name, email or number.');
  if (!GRADES.has(grade)) return fail(400, 'Please choose a grade.');
  if (p.consent_version !== CONSENT_VERSION) {
    if (d.consent !== CONSENT_VERSION) return fail(400, 'Please give parental consent first.');
    await env.DB.prepare('UPDATE parents SET consent_version = ?, consent_at = ?, consent_confirm_sent_at = NULL WHERE id = ?').bind(CONSENT_VERSION, now(), p.id).run();
  }
  const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM kids WHERE parent_id = ?').bind(p.id).first();
  if (n.n >= 3) return fail(400, 'You can add up to 3 children.');
  const id = newId('k_');
  const sticker = stickerOf(d.sticker, n.n);
  await env.DB.prepare('INSERT INTO kids (id, parent_id, nick, grade, color, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(id, p.id, nick, grade, sticker, now()).run();
  return json({ ok: true, id });
}

async function editKid(req, p, env, id) {
  const d = await req.json();
  const nick = cleanNick(d.nick), grade = String(d.grade || '');
  if (!nickOk(nick)) return fail(400, 'Please use a short nickname, not a full name, email or number.');
  if (!GRADES.has(grade)) return fail(400, 'Please choose a grade.');
  const r = d.sticker == null
    ? await env.DB.prepare('UPDATE kids SET nick = ?, grade = ? WHERE id = ? AND parent_id = ?').bind(nick, grade, id, p.id).run()
    : await env.DB.prepare('UPDATE kids SET nick = ?, grade = ?, color = ? WHERE id = ? AND parent_id = ?').bind(nick, grade, stickerOf(d.sticker, 0), id, p.id).run();
  return r.meta.changes ? json({ ok: true }) : fail(404, 'Not found.');
}

async function delKid(p, env, id) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE kid_id = ? AND parent_id = ?').bind(id, p.id),
    env.DB.prepare('DELETE FROM kids WHERE id = ? AND parent_id = ?').bind(id, p.id)
  ]);
  return json({ ok: true });
}

async function addResult(req, p, env) {
  const d = await req.json();
  const kid = await env.DB.prepare('SELECT id FROM kids WHERE id = ? AND parent_id = ?').bind(String(d.kid || ''), p.id).first();
  if (!kid) return fail(404, 'Child not found.');
  const int = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const n = int(d.n, 200), got = Math.min(int(d.got, 200), n);
  if (!n || !GRADES.has(String(d.grade))) return fail(400, 'Bad result.');
  const cats = {};
  for (const [k, v] of Object.entries(d.cats || {}).slice(0, 8)) if (/^[a-z]{1,8}$/.test(k) && Array.isArray(v)) cats[k] = v[2] == null ? [int(v[0], 200), int(v[1], 200)] : [int(v[0], 200), int(v[1], 200), Math.max(1, Math.min(4, int(v[2], 4)))];
  const missed = (Array.isArray(d.missed) ? d.missed : []).map(String).filter(c => /^(MA\.[K0-9]{1,2}\.[A-Z]{1,3}|ELA\.[K0-9]{1,2}\.[A-Z]{1,2})\.\d\.\d$/.test(c)).slice(0, 60);
  await env.DB.prepare(`INSERT OR IGNORE INTO results (id, kid_id, parent_id, t0, t1, grade, test, mode, got, n, cats, missed, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(newId('r_'), kid.id, p.id, int(d.t0, 9e15), int(d.t1, 9e15), String(d.grade), String(d.test || '').slice(0, 30),
      d.mode === 'full' ? 'full' : /^topic:[a-z0-9]{1,12}$/.test(String(d.mode)) ? String(d.mode) : 'sample', got, n, JSON.stringify(cats), JSON.stringify(missed), now()).run();
  return json({ ok: true });
}

async function exportData(p, env) {
  const q = (s) => env.DB.prepare(s).bind(p.id).all().then(r => r.results);
  const data = {
    exported_at: new Date().toISOString(),
    parent: await env.DB.prepare('SELECT email, created_at, consent_version, consent_at FROM parents WHERE id = ?').bind(p.id).first(),
    children: await q('SELECT id, nick, grade, created_at FROM kids WHERE parent_id = ?'),
    results: await q('SELECT kid_id, t0, t1, grade, test, mode, got, n, cats, missed FROM results WHERE parent_id = ?'),
    subscription: await env.DB.prepare('SELECT status, interval, period_end, cancel_at_period_end FROM subscriptions WHERE parent_id = ?').bind(p.id).first()
  };
  return new Response(JSON.stringify(data, null, 2), { headers: {
    'content-type': 'application/json', 'cache-control': 'no-store', 'content-disposition': 'attachment; filename="owlmark-data.json"' } });
}

async function deleteAccount(p, env) {
  await closeBilling(p, env);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kids WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM sessions WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM login_tokens WHERE email = ?').bind(p.email),
    env.DB.prepare('DELETE FROM parents WHERE id = ?').bind(p.id)
  ]);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

// Revoke consent: removes all child data and stops collection. Linked from the confirmation email.
async function revokeConsent(req, p, env) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kids WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('UPDATE parents SET consent_version = NULL, consent_at = NULL WHERE id = ?').bind(p.id)
  ]);
  return json({ ok: true });
}

async function waitlist(req, env) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (d.adult !== true) return fail(400, 'Only a parent or guardian 18 or older can join.');
  if (d.consent !== true) return fail(400, 'Please agree to the privacy notice to continue.');
  const grades = (Array.isArray(d.grades) ? d.grades : []).map(String).filter(g => GRADES.has(g)).slice(0, 11).join(',');
  await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, grades, consent_version, created_at) VALUES (?, ?, ?, ?)')
    .bind(email, grades, WAITLIST_VERSION, new Date().toISOString()).run();
  return json({ ok: true });
}

/* ---------- contact form (adults only): saved for up to 1 year and emailed to admin@ ---------- */
const TOPICS_C = ['Question', 'Billing', 'Technical problem', 'Schools and districts', 'Privacy request', 'Other'];
async function contact(req, env) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase(), name = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const topic = TOPICS_C.includes(d.topic) ? d.topic : 'Other', message = String(d.message || '').trim().slice(0, 2000);
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (message.length < 5) return fail(400, 'Please write a short message.');
  if (d.adult !== true) return fail(400, 'This form is for parents, guardians and other adults 18 or older.');
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM contact_messages WHERE email = ? AND created_at > ?').bind(email, now() - 3600000).first();
  if (recent.n >= 3) return fail(429, 'Thanks! We already have your messages. Please wait a little before sending another.');
  await env.DB.prepare('INSERT INTO contact_messages (email, name, topic, message, created_at) VALUES (?, ?, ?, ?, ?)').bind(email, name, topic, message, now()).run();
  try { await sendEmail(env, 'admin@owlmarkapp.com', `Owlmark contact: ${topic}${name ? ' from ' + name : ''}`, `From: ${name || '(no name)'} <${email}>\nTopic: ${topic}\n\n${message}`, undefined, email); }
  catch (e) { console.error('contact email failed'); }
  return json({ ok: true });
}

/* ---------- delayed consent confirmation ("email plus") and cleanup, run by a daily cron ---------- */
async function daily(env) {
  await init(env);
  const due = (await env.DB.prepare('SELECT id, email FROM parents WHERE consent_version IS NOT NULL AND consent_confirm_sent_at IS NULL AND consent_at < ? LIMIT 50')
    .bind(now() - DAY).all()).results;
  for (const p of due) {
    try {
      await sendEmail(env, p.email, 'Please confirm: you allowed Owlmark to save your child\'s practice',
        `Hello,\n\nYesterday someone using this email address created a child profile on Owlmark and gave parental consent for us to save a nickname, grade and practice results for that child.\n\nWe use this only to show you your child's progress. We never sell it or share it for advertising.\n\nIf this was you, there is nothing to do.\nIf it was not you, or you changed your mind, sign in at ${SITE}/#family and choose "Withdraw consent", or reply to privacy@owlmarkapp.com, and we will delete the child data.\n\nPrivacy notice: ${SITE}/privacy`,
        mailWrap('Confirming your parental consent', `<p>Yesterday someone using this email address created a child profile on Owlmark and gave parental consent for us to save a <b>nickname, grade and practice results</b> for that child.</p><p>We use this only to show you your child's progress. We never sell it or share it for advertising.</p><p><b>If this was you, there is nothing to do.</b> If it was not you, or you changed your mind, sign in and choose "Withdraw consent", or email privacy@owlmarkapp.com, and we will delete the child data.</p>${button(SITE + '/#family', 'Open my account')}<p style="font-size:13px"><a href="${SITE}/privacy">Privacy notice</a></p>`));
      await env.DB.prepare('UPDATE parents SET consent_confirm_sent_at = ? WHERE id = ?').bind(now(), p.id).run();
    } catch (e) { console.error('confirm email failed'); }
  }
  // Retention: accounts with no sign-in for 24 months are deleted with all child data.
  const stale = (await env.DB.prepare(`SELECT id, email FROM parents WHERE COALESCE(last_login_at, created_at) < ?
    AND id NOT IN (SELECT parent_id FROM subscriptions WHERE status IN ('active', 'trialing', 'past_due')) LIMIT 50`).bind(now() - 730 * DAY).all()).results;
  for (const p of stale) await deleteAccount(p, env);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM login_tokens WHERE expires_at < ?').bind(now() - DAY),
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now()),
    env.DB.prepare('DELETE FROM contact_messages WHERE created_at < ?').bind(now() - 365 * DAY)
  ]);
}

/* ---------- router ---------- */
async function api(req, env, url) {
  await init(env);
  const path = url.pathname, m = req.method;
  // Stripe calls this server to server; it is authenticated by its signature, not a cookie.
  if (path === '/api/stripe/webhook' && m === 'POST') return webhook(req, env, json, fail);
  if (path === '/api/config' && m === 'GET') return json({ ok: true, billing: billingOn(env) });
  if (m !== 'GET') {
    // CSRF guard: state-changing calls must come from our own pages as JSON.
    const origin = req.headers.get('origin');
    if (origin && new URL(origin).host !== url.host) return fail(403, 'Forbidden');
    if (!(req.headers.get('content-type') || '').includes('application/json')) return fail(415, 'Expected JSON');
  }
  if (path === '/api/waitlist' && m === 'POST') return waitlist(req, env);
  if (path === '/api/contact' && m === 'POST') return contact(req, env);
  if (path === '/api/auth/start' && m === 'POST') return authStart(req, env);
  if (path === '/api/auth/verify' && m === 'POST') return authVerify(req, env);
  if (path === '/api/auth/logout' && m === 'POST') return logout(req, env);

  const p = await parentFrom(req, env);
  if (!p) return fail(401, 'Please sign in.');
  if (path === '/api/me' && m === 'GET') return me(p, env);
  if (path === '/api/export' && m === 'GET') return exportData(p, env);
  if (path === '/api/kids' && m === 'POST') return addKid(req, p, env);
  const k = path.match(/^\/api\/kids\/(k_[A-Za-z0-9_-]+)$/);
  if (k && m === 'PUT') return editKid(req, p, env, k[1]);
  if (k && m === 'DELETE') return delKid(p, env, k[1]);
  if (path === '/api/results' && m === 'POST') return addResult(req, p, env);
  if (path === '/api/consent/revoke' && m === 'POST') return revokeConsent(req, p, env);
  if (path === '/api/account' && m === 'DELETE') return deleteAccount(p, env);
  if (path === '/api/billing/checkout' && m === 'POST') return checkout(req, p, env, url, json, fail);
  if (path === '/api/billing/portal' && m === 'POST') return portal(p, env, url, json, fail);
  return fail(404, 'Not found');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === 'www.owlmarkapp.com') { url.hostname = 'owlmarkapp.com'; return Response.redirect(url.toString(), 301); }
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, url); }
      catch (e) {
        console.error('api error', url.pathname, e && e.message);
        return fail(500, e && /Email|email|Payments/.test(e.message) ? e.message : 'Something went wrong. Please try again later.');
      }
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(daily(env)); }
};
