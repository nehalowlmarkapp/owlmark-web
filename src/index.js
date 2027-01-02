// Owlmark Worker: serves the static site from public/ and the parent API.
//
// Privacy design (COPPA):
// - Only a parent (18+) has an account, identified by email. Children never sign in.
// - A child profile holds a nickname, a grade and practice results. Nothing else.
// - Before the first child profile, the parent gives consent (versioned). A delayed
//   confirmation email is sent later ("email plus"), with a link to revoke.
// - No IP addresses, analytics or third-party trackers. Data is used only to run Owlmark.
// - Parents can download everything, delete a child, or delete the whole account.
import { hswClean, hswOf } from './hs-week.js';
import { listFor, tick, ticks, dueSoon } from './hs-dates.js';
import { schema, migrations } from './schema.js';
import { joinUpdates, leaveUpdates, approveUpdate, updatesDaily } from './updates.js';
import { weekly, reportState, reportApi, reportPublic, reportCleanup } from './reports.js';
import { voiceGet, voicePut } from './voice.js';
import { NOTES_FULL } from './notes-full.js';
import { bank } from './bank.js';
import { next } from './levels.js';
import { pick, meta, unseal } from './pick.js';
import { worksheet, KEEP_DAYS as SHEET_DAYS } from './worksheet.js';
import { billingOn, planOf, checkout, portal, closeBilling, webhook } from './billing.js';
import { videoGet } from './video.js';
import { subjFor, BANK_PRE } from './subject.js';
import { indexNow } from './indexnow.js';
import { sgOf, sgClean } from './grades.js';

const SITE = 'https://owlmarkapp.com';
const CONSENT_VERSION = 'coppa-2026-12-15';
const WAITLIST_VERSION = 'privacy-2026-12-15';
const GRADES = new Set(['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
const DAY = 86400000;
const SESSION_DAYS = 30, LINK_MINUTES = 60;

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers }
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
const STICKERS = 60; // 0-11, 24-35 and 48-59 stickers for K-5, 12-23 and 36-47 icons for grades 6-8 (AVATARS in public/app.js)
const stickerOf = (v, dflt) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 && n < STICKERS ? n : dflt % STICKERS; };
const US_STATES = new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY XX'.split(' '));
// Weekly goal: questions answered correctly per week (0 = no goal).
const goalOf = v => { const n = Math.round(Number(v)); return [0, 10, 25, 50, 100].includes(n) ? n : 0; };
const pgoalOf = v => { const n = Math.round(Number(v)); return n >= 0 && n <= 63 ? n : 3; }; // bits: 1 plan days, 2 weekly practice, 4 daily 10 minutes (5 days), 8 full test once a month, 16 one weak skill a week, 32 one new skill a week
const stateOf = v => US_STATES.has(String(v || '').toUpperCase()) ? String(v).toUpperCase() : null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nickOk = n => n && !/@|\d{3,}|https?:/i.test(n);

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ready = false;
// The setup statements (about 50, one at a time) took around 4 seconds on every new worker instance. The database now
// remembers the version it was set up with, so a new instance checks one row and skips them when nothing changed.
const SCHEMA_VER = (() => { let h = 0; for (const ch of schema.join('|') + '||' + migrations.join('|')) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0; return schema.length + '.' + migrations.length + '.' + (h >>> 0); })();
async function init(env) {
  if (ready) return;
  try { const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'schema'").first(); if (r && r.v === SCHEMA_VER) { ready = true; return; } } catch (e) { /* first run: no meta table yet */ }
  await env.DB.batch(schema.map(q => env.DB.prepare(q)));
  // "Already exists" is fine. After any other error the version is not written down, so the next worker instance tries again:
  // a column that is missing for good would stop every family's dashboard.
  let missed = false;
  for (const q of migrations) { try { await env.DB.prepare(q).run(); } catch (e) { if (!/duplicate column|already exists/i.test(String(e && e.message))) { missed = true; console.error('setup step failed: ' + q.slice(0, 80)); } } }
  if (!missed) await env.DB.prepare("INSERT INTO meta (k, v) VALUES ('schema', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(SCHEMA_VER).run();
  ready = true;
}

/* ---------- email (Resend) ---------- */
async function sendEmail(env, to, subject, text, html, replyTo, headers) {
  if (!env.RESEND_API_KEY) {
    if (env.DEV_MAIL === '1') { console.log(`DEV MAIL to ${to}: ${subject}\n${text}`); if (env.DEV_MAIL_HTML === '1' && html) console.log(`DEV HTML START\n${html}\nDEV HTML END`); return true; }
    throw new Error('Email is not set up yet.');
  }
  const post = () => fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Owlmark <hello@owlmarkapp.com>', to: [to], subject, text, html,
      reply_to: replyTo || 'admin@owlmarkapp.com', ...(headers ? { headers } : {}) })
  });
  let r = await post();
  // 429 = too many emails this second (many families joining at once): wait a moment and try again, up to twice.
  for (let i = 0; i < 2 && r.status === 429; i++) { await sleep(1000 * (i + 1)); r = await post(); }
  if (!r.ok) { console.error('email failed', r.status); throw new Error('We could not send the email. Please try again later.'); }
  return true;
}
const mailWrap = (title, body, width = 520) => `<!doctype html><html><body style="margin:0;background:#e3f0f1;font-family:Arial,sans-serif;color:#10262d">
<div style="max-width:${width}px;margin:0 auto;padding:28px 20px"><table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:14px"><tr><td style="padding-right:10px"><img src="${SITE}/logo-email.png" width="52" height="52" alt="" style="display:block"></td><td style="font-size:24px;font-weight:bold;color:#0f4c5c">Owlmark</td></tr></table>
<div style="background:#fff;border-radius:14px;padding:24px"><h1 style="font-size:20px;margin:0 0 12px">${title}</h1>${body}</div>
<p style="font-size:12px;color:#4c6168;margin-top:16px">Owlmark, OwlMark Technologies, 2811 Safe Harbor Dr, Tampa, FL 33618. Questions: privacy@owlmarkapp.com</p></div></body></html>`;
const button = (href, label) => `<p><a href="${href}" style="display:inline-block;background:#ffc93c;color:#10262d;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">${label}</a></p>`;

/* ---------- passwords (PBKDF2-SHA256, salted; only the hash is stored) ----------
   Strength: 600,000 rounds, the figure OWASP's Password Storage Cheat Sheet gives for PBKDF2-HMAC-SHA256 (raised from
   100,000 on 2026-12-26; Nick's card "Raise it now"). One call stays at 100,000 rounds, the size the live site has always
   run (Cloudflare's hosted runtime is reported to refuse larger single calls; the local runtime does not, tested
   2026-12-26), so the rounds run as PW_PASSES passes of PW_ITER: the first pass takes the password, every later pass takes the
   output of the pass before it, all with the same salt. Someone guessing passwords must do all 600,000 rounds per guess.
   Stored forms:
     pbkdf2c$<passes>$<rounds per pass>$<salt>$<hash>   current
     pbkdf2$<rounds>$<salt>$<hash>                      made before 2026-12-26 (one pass)
   An old hash IS the output of the first pass, so strongerPw() finishes the remaining passes from the stored value
   alone, without the password. That happens at the next sign-in and in the daily job, so nobody has to reset. */
const PW_ITER = 100000, PW_PASSES = 6, PW_MIN = 8, MAX_FAILS = 5, LOCK_MIN = 15;
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function pbkdf2(input, salt, iter) {
  const key = await crypto.subtle.importKey('raw', typeof input === 'string' ? new TextEncoder().encode(input) : input, 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256));
}
// Runs `passes` more passes on top of `input` (the password for a new hash, or the output of an earlier pass).
async function stretch(input, salt, passes, iter = PW_ITER) {
  let k = input; for (let i = 0; i < passes; i++) k = await pbkdf2(k, salt, iter);
  return k;
}
const b64 = u8 => btoa(String.fromCharCode(...u8));
const pwForm = (salt, hash) => `pbkdf2c$${PW_PASSES}$${PW_ITER}$${b64(salt)}$${b64(hash)}`;
async function hashPw(pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return pwForm(salt, await stretch(pw, salt, PW_PASSES));
}
// The parts of a stored hash, or null when it is not one of ours.
function pwParts(stored) {
  const f = String(stored || '').split('$');
  if (f[0] === 'pbkdf2c' && f.length === 5) return { passes: Number(f[1]), iter: Number(f[2]), salt: f[3], hash: f[4] };
  if (f[0] === 'pbkdf2' && f.length === 4) return { passes: 1, iter: Number(f[1]), salt: f[2], hash: f[3] };
  return null;
}
async function checkPw(pw, stored) {
  const s = pwParts(stored);
  if (!s || !s.hash || !(s.passes >= 1 && s.passes <= 20) || !(s.iter >= 1 && s.iter <= PW_ITER)) return false;
  const a = await stretch(pw, unb64(s.salt), s.passes, s.iter), b = unb64(s.hash);
  if (a.length !== b.length) return false;
  let diff = 0; for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
// A weaker stored hash brought up to today's strength, or null when it is already there (or cannot be upgraded).
async function strongerPw(stored) {
  const s = pwParts(stored);
  if (!s || !s.hash || s.iter !== PW_ITER || !(s.passes >= 1 && s.passes < PW_PASSES)) return null;
  const salt = unb64(s.salt);
  return pwForm(salt, await stretch(unb64(s.hash), salt, PW_PASSES - s.passes));
}
// Stores the stronger form of a hash, but only if the stored hash is still the one we read (a password change wins).
async function upgradePw(env, table, col, id, stored) {
  const next = await strongerPw(stored); if (!next) return false;
  await env.DB.prepare(`UPDATE ${table} SET ${col} = ? WHERE id = ? AND ${col} = ?`).bind(next, id, stored).run();
  return true;
}
// Sign-in for an unknown account does the same amount of work as a real check, so timing does not reveal who has an account.
const fakeCheck = pw => stretch(pw, new Uint8Array(16), PW_PASSES);
const pwProblem = pw => typeof pw !== 'string' || pw.length < PW_MIN ? `Please use a password of at least ${PW_MIN} characters.`
  : pw.length > 200 ? 'That password is too long.' : null;

/* ---------- sessions ---------- */
function cookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
const sessionCookie = (v, maxAge) => `owl_sid=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
async function parentFrom(req, env) {
  const sid = cookie(req, 'owl_sid'); if (!sid) return null;
  const row = await env.DB.prepare(`SELECT p.id, p.email, p.consent_version, p.consent_at, p.pw IS NOT NULL AS has_pw, p.email_verified_at IS NOT NULL AS verified, p.weekly_report, p.hs, p.hsr, p.hsw, p.created_at AS p_at, s.via, s.created_at AS s_at, s.id_hash, s.kid_id
    FROM sessions s JOIN parents p ON p.id = s.parent_id WHERE s.id_hash = ? AND s.expires_at > ?`)
    .bind(await sha(sid), now()).first();
  return row || null;
}

async function startSession(env, parentId, via, kidId) {
  if (!kidId) await env.DB.prepare('UPDATE parents SET last_login_at = ?, failed_logins = 0, locked_until = NULL WHERE id = ?').bind(now(), parentId).run();
  const sid = token();
  await env.DB.prepare('INSERT INTO sessions (id_hash, parent_id, created_at, expires_at, via, kid_id) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(await sha(sid), parentId, now(), now() + SESSION_DAYS * DAY, via, kidId || null).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie(sid, SESSION_DAYS * 86400) });
}

/* ---------- handlers ---------- */
// Emails a one-time link: 'signin', 'reset' (choose a new password) or 'verify' (confirm the email address).
// The token travels in the URL fragment, so it never reaches server logs, and email scanners that
// prefetch links cannot use it: the page posts it to /api/auth/verify only after the person taps the button.
async function mailLink(env, email, kind) {
  // Rate limit: at most 5 emails per address per hour.
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM login_tokens WHERE email = ? AND created_at > ?').bind(email, now() - 3600000).first();
  if (recent && recent.n >= 5) return false;
  const t = token(), mins = kind === 'verify' ? 24 * 60 : LINK_MINUTES;
  await env.DB.prepare('INSERT INTO login_tokens (hash, email, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha(t), email, now(), now() + mins * 60000).run();
  // Gmail stacks emails with the same subject into one conversation and hides repeated text, so a parent can end up
  // pressing an old, dead link. The time in the subject and body makes every email its own message.
  const at = new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }) + ' ET';
  const sent = `<p style="font-size:13px;color:#4c6168">Sent at ${at}. If you asked more than once, use the newest email.</p>`;
  const link = `${SITE}/signin.html#t=${t}${kind === 'signin' ? '' : '&' + kind + '=1'}`, ignore = '<p style="font-size:13px;color:#4c6168">If you did not ask for this, you can ignore this email.</p>';
  if (kind === 'reset') await sendEmail(env, email, `Set a new Owlmark password (sent ${at})`,
    `Sent at ${at}. Use this link to set a new password for Owlmark. It expires in ${LINK_MINUTES} minutes:\n${link}\n\nIf you did not ask for this, you can ignore this email. Your password has not changed.`,
    mailWrap('Set a new password', `<p>Tap the button to choose a new password. The link expires in ${LINK_MINUTES} minutes.</p>${button(link, 'Set a new password')}${sent}<p style="font-size:13px;color:#4c6168">If you did not ask for this, you can ignore this email. Your password has not changed.</p>`));
  else if (kind === 'verify') await sendEmail(env, email, `Confirm your email for Owlmark (sent ${at})`,
    `Welcome to Owlmark! Please confirm this is your email address. The link works once and expires in 24 hours:\n${link}\n\nIf you did not create an Owlmark account, you can ignore this email.`,
    mailWrap('Confirm your email', `<p>Welcome to Owlmark! Please confirm this is your email address so you can add your children and get their progress reports. The link expires in 24 hours.</p>${button(link, 'Confirm my email')}${sent}${ignore}`));
  else await sendEmail(env, email, `Your Owlmark sign-in link (sent ${at})`,
    `Sent at ${at}. Use this link to sign in to Owlmark. It expires in ${LINK_MINUTES} minutes:\n${link}\n\nIf you did not ask for this, you can ignore this email.`,
    mailWrap('Sign in to Owlmark', `<p>Tap the button to sign in. The link expires in ${LINK_MINUTES} minutes.</p>${button(link, 'Sign in')}${sent}${ignore}`));
  return true;
}

async function authStart(req, env) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  const reset = d.reset === true;
  if (reset) {
    // "Forgot password?": only for existing accounts. Answer the same either way, so the form does not reveal who has an account.
    if (!(await env.DB.prepare('SELECT id FROM parents WHERE email = ?').bind(email).first())) return json({ ok: true });
  } else {
    if (d.adult !== true) return fail(400, 'Only a parent or guardian 18 or older can have an account.');
    if (d.terms !== true) return fail(400, 'Please agree to the terms and privacy notice to continue.');
  }
  if (!(await mailLink(env, email, reset ? 'reset' : 'signin'))) return fail(429, 'Too many emails. Please wait a bit and try again.');
  return json({ ok: true });
}

async function authVerify(req, env) {
  const d = await req.json();
  const h = await sha(String(d.t || ''));
  const row = await env.DB.prepare('SELECT email, expires_at, used_at FROM login_tokens WHERE hash = ?').bind(h).first();
  // A link is often opened twice: a mail app's built-in browser first, then Safari or Chrome. Allow a short
  // second use, and tell a parent whose email is already confirmed just that, with no error.
  const again = row && row.used_at && now() - row.used_at < 10 * 60000 && row.expires_at >= now();
  if (row && row.used_at && !again && d.kind === 'verify') {
    const v = await env.DB.prepare('SELECT email_verified_at FROM parents WHERE email = ?').bind(row.email).first();
    if (v && v.email_verified_at) return json({ ok: true, already: true });
  }
  if (!row || (row.used_at && !again) || row.expires_at < now()) return fail(400, 'This link has expired or was already used.');
  await env.DB.prepare('UPDATE login_tokens SET used_at = ? WHERE hash = ?').bind(now(), h).run();
  let p = await env.DB.prepare('SELECT id FROM parents WHERE email = ?').bind(row.email).first();
  if (!p) {
    p = { id: newId('p_') };
    await env.DB.prepare('INSERT INTO parents (id, email, created_at, terms_version) VALUES (?, ?, ?, ?)').bind(p.id, row.email, now(), WAITLIST_VERSION).run();
  }
  await env.DB.prepare('UPDATE parents SET email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?').bind(now(), p.id).run();
  return startSession(env, p.id, 'link');
}

// Create an account with email and password. The email is verified later, by the first sign-in link
// or reset, only when needed; consent for child data is still collected before the first child profile.
async function register(req, env) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  const bad = pwProblem(d.password); if (bad) return fail(400, bad);
  if (d.adult !== true) return fail(400, 'Only a parent or guardian 18 or older can have an account.');
  if (d.terms !== true) return fail(400, 'Please agree to the terms and privacy notice to continue.');
  const ex = await env.DB.prepare('SELECT id FROM parents WHERE email = ?').bind(email).first();
  if (ex) return fail(409, 'There is already an account for this email. Please sign in, or use "Forgot password?" to set a new one.');
  const id = newId('p_');
  await env.DB.prepare('INSERT INTO parents (id, email, created_at, terms_version, pw) VALUES (?, ?, ?, ?, ?)')
    .bind(id, email, now(), WAITLIST_VERSION, await hashPw(d.password)).run();
  try { await mailLink(env, email, 'verify'); } catch (e) { console.error('verify email failed'); }
  return startSession(env, id, 'pw');
}

async function login(req, env) {
  const d = await req.json();
  const email = String(d.email || '').trim().toLowerCase(), pw = String(d.password || '');
  const wrong = () => fail(400, 'That email and password do not match. Try again, or use "Forgot password?".');
  if (!validEmail(email) || !pw) return wrong();
  const p = await env.DB.prepare('SELECT id, pw, failed_logins, locked_until FROM parents WHERE email = ?').bind(email).first();
  if (!p) { await fakeCheck(pw); return wrong(); }
  if (p.locked_until && p.locked_until > now()) return fail(429, `Too many tries. Please wait ${LOCK_MIN} minutes, or use "Forgot password?".`);
  if (!p.pw) return fail(400, 'This account does not have a password yet. Use "Forgot password?" and we will email you a link to set one.');
  if (!(await checkPw(pw, p.pw))) {
    const n = (p.failed_logins || 0) + 1;
    await env.DB.prepare('UPDATE parents SET failed_logins = ?, locked_until = ? WHERE id = ?')
      .bind(n >= MAX_FAILS ? 0 : n, n >= MAX_FAILS ? now() + LOCK_MIN * 60000 : null, p.id).run();
    return n >= MAX_FAILS ? fail(429, `Too many tries. Please wait ${LOCK_MIN} minutes, or use "Forgot password?".`) : wrong();
  }
  await upgradePw(env, 'parents', 'pw', p.id, p.pw); // a hash from before 2026-12-26 gets its remaining passes now
  return startSession(env, p.id, 'pw');
}

// Set or change the password. The current password is needed, unless the parent has none yet
// or just arrived from an email link (within 30 minutes), which is how "Forgot password?" works.
async function setPassword(req, p, env) {
  const d = await req.json();
  const bad = pwProblem(d.password); if (bad) return fail(400, bad);
  const fresh = p.via === 'link' && now() - p.s_at < 30 * 60000;
  if (p.has_pw && !fresh) {
    const row = await env.DB.prepare('SELECT pw FROM parents WHERE id = ?').bind(p.id).first();
    if (!(await checkPw(String(d.current || ''), row.pw))) return fail(400, 'Your current password is not right.');
  }
  await env.DB.batch([
    env.DB.prepare('UPDATE parents SET pw = ?, failed_logins = 0, locked_until = NULL WHERE id = ?').bind(await hashPw(d.password), p.id),
    // Sign out every other device.
    env.DB.prepare('DELETE FROM sessions WHERE parent_id = ? AND id_hash != ?').bind(p.id, p.id_hash)
  ]);
  return json({ ok: true });
}

async function logout(req, env) {
  const sid = cookie(req, 'owl_sid');
  if (sid) await env.DB.prepare('DELETE FROM sessions WHERE id_hash = ?').bind(await sha(sid)).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

// A parent can change a child's grade up to 3 times in any 12 months (e.g. to move up to next-grade content).
const GRADE_MAX = 3, GRADE_WIN = 365 * 86400000;
const gradeLog = s => { try { return (JSON.parse(s || '[]') || []).filter(t => now() - t < GRADE_WIN); } catch (e) { return []; } };
async function me(p, env) {
  const kids = (await env.DB.prepare('SELECT id, nick, grade, sg, color AS c, state, login, goal, pgoal AS pg, tts, wsave, carry, grade_log, reward, hsc FROM kids WHERE parent_id = ? ORDER BY created_at').bind(p.id).all()).results
    .map(({ grade_log, reward, hsc, ...k }) => { const l = gradeLog(grade_log); return { ...k, ...(p.hs ? { hsl: listFor({ ...k, hsc }, now()) } : {}), sg: sgOf(k.sg), reward: rewardOf(reward), rewards: rewardsOf(reward), gradeLeft: Math.max(0, GRADE_MAX - l.length), gradeNext: l.length >= GRADE_MAX ? Math.min(...l) + GRADE_WIN : null }; });
  const res = (await env.DB.prepare('SELECT kid_id, t0, t1, grade, test, subj, mode, got, n, cats, missed, skills, mk, tops, blank FROM results WHERE parent_id = ? ORDER BY t0').bind(p.id).all()).results;
  const hist = {}, home = Object.fromEntries(kids.map(k => [k.id, k.state]));
  for (const r of res) (hist[r.kid_id] = hist[r.kid_id] || []).push({ ...r, kid_id: undefined, subj: subjFor(r, home[r.kid_id]), cats: JSON.parse(r.cats || '{}'), missed: JSON.parse(r.missed || '[]'), skills: JSON.parse(r.skills || '{}'), mk: r.mk ? JSON.parse(r.mk) : null, tops: r.tops ? JSON.parse(r.tops) : null });
  const fb = await env.DB.prepare('SELECT MAX(created_at) AS t FROM feedback WHERE parent_id = ?').bind(p.id).first();
  return json({ ok: true, hs: !!p.hs, hsr: !!p.hsr, ...(p.hs ? { hsw: hswOf(p.hsw) } : {}), email: p.email, since: p.p_at, fbAt: fb && fb.t || null, hasPw: !!p.has_pw, verified: !!p.verified, report: await reportState(p, env), viaLink: p.via === 'link' && now() - p.s_at < 30 * 60000, consent: p.consent_version === CONSENT_VERSION, consentVersion: CONSENT_VERSION, kids, hist, plan: await planOf(p, env) });
}

/* ---------- kid logins ---------- */
const KID_WORDS = ('apple bear berry bird boat bubble bunny cake candy cloud comet cookie corn daisy dino dolphin dragon drum duck eagle earth feather fern fish flower fox frog galaxy gecko ghost giraffe grape hippo honey horse igloo jelly kite koala lemon lion llama mango maple melon moon moose mouse noodle ocean octopus orange otter owl panda parrot peach pear penguin pepper pickle pirate pizza planet plum pony puppy rabbit rainbow robot rocket ruby seal shark sky snow sparkle star sun taco tiger toast tulip turtle unicorn violet waffle whale wizard yoyo zebra').split(' ');
const rnd = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const kidPassword = () => KID_WORDS[rnd(KID_WORDS.length)] + (10 + rnd(90));
async function newKidLogin(env, nick) {
  const base = (nick.normalize('NFD').replace(/[^A-Za-z]/g, '') || 'Owl').slice(0, 10);
  const stem = base[0].toUpperCase() + base.slice(1).toLowerCase();
  for (let i = 0; i < 20; i++) {
    const login = stem + (100 + rnd(900));
    if (!(await env.DB.prepare('SELECT 1 FROM kids WHERE login = ?').bind(login.toLowerCase()).first())) return login;
  }
  return stem + Date.now().toString().slice(-6);
}
// Makes (or remakes) a child's login. The password is shown to the parent once; only its hash is stored.
async function setKidLogin(env, kidId, nick, keepLogin) {
  const login = keepLogin || await newKidLogin(env, nick), password = kidPassword();
  await env.DB.prepare('UPDATE kids SET login = ?, kpw = ?, kfail = 0, klocked = NULL WHERE id = ?').bind(login.toLowerCase(), await hashPw(password), kidId).run();
  await env.DB.prepare('DELETE FROM sessions WHERE kid_id = ?').bind(kidId).run(); // old kid sign-ins end
  return { login, password };
}
// Emails a child's username and password to the parent (new login or new password).
async function mailKidLogin(env, email, nick, cred, isNew) {
  const lead = isNew ? `${nick} can now sign in to Owlmark on any device.` : `You made a new Owlmark password for ${nick}. The old password no longer works, and ${nick} was signed out on other devices.`;
  try {
    await sendEmail(env, email, isNew ? `${nick}'s Owlmark login` : `${nick}'s new Owlmark password`,
      `${lead}\n\nGo to ${SITE}/#kid and enter:\nUsername: ${cred.login}\nPassword: ${cred.password}\n\nYou can make a new password any time on your Account page.`,
      mailWrap(isNew ? `${esc(nick)}'s login is ready` : `${esc(nick)}'s new password`, `<p>${esc(lead)} Go to <b>owlmarkapp.com</b>, choose <b>Kid sign in</b>, and enter:</p><p style="font-size:18px">Username: <b>${cred.login}</b><br>Password: <b>${cred.password}</b></p><p style="font-size:13px;color:#4c6168">Kids can only practice when they sign in this way. They can't see your account or billing. You can make a new password any time on your Account page.</p>${button(SITE + '/#kid', 'Open kid sign in')}`));
    return true;
  } catch (e) { console.error('kid login email failed'); return false; }
}
const showLogin = l => l ? l.replace(/^[a-z]/, c => c.toUpperCase()) : null;

async function kidSignIn(req, env) {
  const d = await req.json();
  const login = String(d.login || '').trim().toLowerCase(), pw = String(d.password || '').trim().toLowerCase();
  const wrong = () => fail(400, 'That username and password do not match. Ask your grown-up to check them.');
  if (!login || !pw) return wrong();
  const k = await env.DB.prepare('SELECT id, parent_id, kpw, kfail, klocked FROM kids WHERE login = ?').bind(login).first();
  if (!k || !k.kpw) { await fakeCheck(pw); return wrong(); }
  if (k.klocked && k.klocked > now()) return fail(429, 'Too many tries. Please wait 15 minutes or ask your grown-up.');
  if (!(await checkPw(pw, k.kpw))) {
    const n = (k.kfail || 0) + 1;
    await env.DB.prepare('UPDATE kids SET kfail = ?, klocked = ? WHERE id = ?').bind(n >= MAX_FAILS ? 0 : n, n >= MAX_FAILS ? now() + LOCK_MIN * 60000 : null, k.id).run();
    return wrong();
  }
  await env.DB.prepare('UPDATE kids SET kfail = 0, klocked = NULL WHERE id = ?').bind(k.id).run();
  await upgradePw(env, 'kids', 'kpw', k.id, k.kpw);
  return startSession(env, k.parent_id, 'kid', k.id);
}

async function kidMe(p, env) {
  const k = await env.DB.prepare('SELECT id, nick, grade, sg, color AS c, state, goal, pgoal AS pg, tts, wsave, carry, picked, reward FROM kids WHERE id = ? AND parent_id = ?').bind(p.kid_id, p.id).first();
  if (!k) return fail(401, 'Please sign in.');
  k.sg = sgOf(k.sg); k.rewards = rewardsOf(k.reward); k.reward = k.rewards[0] || null;
  const res = (await env.DB.prepare('SELECT t0, t1, grade, test, subj, mode, got, n, cats, missed, skills, mk, tops, blank FROM results WHERE kid_id = ? ORDER BY t0').bind(k.id).all()).results
    .map(r => ({ ...r, subj: subjFor(r, k.state), cats: JSON.parse(r.cats || '{}'), missed: JSON.parse(r.missed || '[]'), skills: JSON.parse(r.skills || '{}'), mk: r.mk ? JSON.parse(r.mk) : null, tops: r.tops ? JSON.parse(r.tops) : null }));
  return json({ ok: true, kidMode: true, ...(p.hs && hswOf(p.hsw) ? { hsw: { b: hswOf(p.hsw).b } } : {}), consent: true, kids: [k], hist: { [k.id]: res }, plan: await planOf(p, env) });
}

async function addKid(req, p, env) {
  const d = await req.json();
  const nick = cleanNick(d.nick), grade = String(d.grade || '');
  if (!nickOk(nick)) return fail(400, 'Please use a short nickname, not a full name, email or number.');
  if (!GRADES.has(grade)) return fail(400, 'Please choose a grade.');
  // Consent is tied to a confirmed parent email, which also receives the next-day consent confirmation.
  if (!p.verified) return fail(403, 'Please confirm your email address first. We sent you a link when you created your account.');
  if (p.consent_version !== CONSENT_VERSION) {
    if (d.consent !== CONSENT_VERSION) return fail(400, 'Please give parental consent first.');
    await env.DB.prepare('UPDATE parents SET consent_version = ?, consent_at = ?, consent_confirm_sent_at = NULL WHERE id = ?').bind(CONSENT_VERSION, now(), p.id).run();
  }
  const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM kids WHERE parent_id = ?').bind(p.id).first();
  if (n.n >= 3) return fail(400, 'Every plan includes up to 3 children. To add an additional child, please contact us.');
  const id = newId('k_');
  const sticker = stickerOf(d.sticker, n.n);
  await env.DB.prepare('INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state, goal, pgoal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, p.id, nick, grade, sticker, now(), stateOf(d.state), goalOf(d.goal), pgoalOf(d.pgoal)).run();
  const cred = await setKidLogin(env, id, nick);
  await mailKidLogin(env, p.email, nick, cred, true);
  return json({ ok: true, id, ...cred });
}

/* Family reward: a parent-chosen treat for reaching a sticker target. Parents only. */
// Stored as one object (one reward, the form used since 2026-12-17) or a list of two. `reward` stays the first one
// for pages opened before the two-reward change; `rewards` is the whole list.
const rewardsOf = v => { let a = []; try { const r = JSON.parse(v || 'null'); a = Array.isArray(r) ? r : r ? [r] : []; } catch (e) {} return a.filter(r => r && r.t).slice(0, 2); };
const rewardOf = v => rewardsOf(v)[0] || null;
async function setReward(req, p, env, id) {
  const d = await req.json().catch(() => ({}));
  const row = await env.DB.prepare('SELECT reward FROM kids WHERE id = ? AND parent_id = ?').bind(id, p.id).first();
  if (!row) return fail(404, 'Not found.');
  const list = rewardsOf(row.reward), slot = parseInt(d.slot, 10) === 1 ? 1 : 0;
  if (d.text) {
    const t = String(d.text).replace(/\s+/g, ' ').trim().slice(0, 80), n = Math.max(1, Math.min(25, parseInt(d.goal, 10) || 0)), b = Math.max(0, Math.min(500, parseInt(d.base, 10) || 0));
    if (t.length < 2 || !n) return fail(400, 'Please write the reward and choose how many stickers.');
    if (/@|https?:|\d{3}[-. ]?\d{3}[-. ]?\d{4}/i.test(t)) return fail(400, 'Please describe the reward only, without emails, links or phone numbers.');
    const r = { t, n, b, at: now() };
    if (slot < list.length) list[slot] = r; else list.push(r);
  } else list.splice(slot, 1);
  const v = !list.length ? null : JSON.stringify(list.length === 1 ? list[0] : list);
  const r = await env.DB.prepare('UPDATE kids SET reward = ? WHERE id = ? AND parent_id = ?').bind(v, id, p.id).run();
  return r.meta.changes ? json({ ok: true }) : fail(404, 'Not found.');
}

async function editKid(req, p, env, id) {
  const d = await req.json();
  const nick = cleanNick(d.nick), grade = String(d.grade || '');
  if (!nickOk(nick)) return fail(400, 'Please use a short nickname, not a full name, email or number.');
  if (!GRADES.has(grade)) return fail(400, 'Please choose a grade.');
  // The grade is checked first: when it cannot change, nothing else on the form is saved either (a refused form used to save half).
  const cur = await env.DB.prepare('SELECT grade, sg, grade_log FROM kids WHERE id = ? AND parent_id = ?').bind(id, p.id).first();
  if (!cur) return fail(404, 'Not found.');
  // Another grade for one subject counts as a grade change too; setting both on one form is one change, and the first time is free.
  const sg = d.sg === undefined || !p.hs ? cur.sg : sgClean(d.sg, grade), sgNew = (sg || '{}') !== (cur.sg || '{}');
  if (cur.grade !== grade || (sgNew && cur.sg)) {
    const log = gradeLog(cur.grade_log);
    if (log.length >= GRADE_MAX) return fail(400, `You can change a child's grade up to ${GRADE_MAX} times a year. The next change opens on ${new Date(Math.min(...log) + GRADE_WIN).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.`);
    log.push(now());
    await env.DB.prepare('UPDATE kids SET grade_log = ? WHERE id = ? AND parent_id = ?').bind(JSON.stringify(log), id, p.id).run();
  }
  if (sgNew) await env.DB.prepare('UPDATE kids SET sg = ? WHERE id = ? AND parent_id = ?').bind(sg, id, p.id).run();
  if (d.goal !== undefined) await env.DB.prepare('UPDATE kids SET goal = ? WHERE id = ? AND parent_id = ?').bind(goalOf(d.goal), id, p.id).run();
  if (d.pgoal !== undefined) await env.DB.prepare('UPDATE kids SET pgoal = ? WHERE id = ? AND parent_id = ?').bind(pgoalOf(d.pgoal), id, p.id).run();
  if (d.tts !== undefined) await env.DB.prepare('UPDATE kids SET tts = ? WHERE id = ? AND parent_id = ?').bind(d.tts === true ? 1 : 0, id, p.id).run();
  // Saving written answers for parent scoring is the parent's choice for each child. Turning it off deletes what was saved.
  if (d.carry !== undefined) { await env.DB.prepare('UPDATE kids SET carry = ? WHERE id = ? AND parent_id = ?').bind(d.carry === true ? 1 : 0, id, p.id).run();
    if (d.carry !== true) await env.DB.prepare(`DELETE FROM kid_state WHERE kid_id = ? AND parent_id = ? AND k = 'wipc.s'`).bind(id, p.id).run(); }
  if (d.wsave !== undefined) { await env.DB.prepare('UPDATE kids SET wsave = ? WHERE id = ? AND parent_id = ?').bind(d.wsave === true ? 1 : 0, id, p.id).run();
    if (d.wsave !== true) await env.DB.prepare(`DELETE FROM kid_state WHERE kid_id = ? AND parent_id = ? AND k LIKE 'wa.%'`).bind(id, p.id).run(); }
  if (d.state !== undefined) await env.DB.prepare('UPDATE kids SET state = ? WHERE id = ? AND parent_id = ?').bind(stateOf(d.state), id, p.id).run();
  const r = d.sticker == null
    ? await env.DB.prepare('UPDATE kids SET nick = ?, grade = ? WHERE id = ? AND parent_id = ?').bind(nick, grade, id, p.id).run()
    : await env.DB.prepare('UPDATE kids SET nick = ?, grade = ?, color = ? WHERE id = ? AND parent_id = ?').bind(nick, grade, stickerOf(d.sticker, 0), id, p.id).run();
  return r.meta.changes ? json({ ok: true }) : fail(404, 'Not found.');
}

async function delKid(p, env, id) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE kid_id = ? AND parent_id = ?').bind(id, p.id),
    env.DB.prepare('DELETE FROM kid_state WHERE kid_id = ? AND parent_id = ?').bind(id, p.id),
    env.DB.prepare('DELETE FROM worksheets WHERE kid_id = ? AND parent_id = ?').bind(id, p.id),
    env.DB.prepare('DELETE FROM sessions WHERE kid_id = ? AND parent_id = ?').bind(id, p.id),   // sign the child out everywhere
    env.DB.prepare('DELETE FROM kids WHERE id = ? AND parent_id = ?').bind(id, p.id)
  ]);
  return json({ ok: true });
}

async function addResult(req, p, env) {
  const d = await req.json();
  if (p.kid_id && String(d.kid) !== p.kid_id) return fail(403, 'Not allowed.');
  const kid = await env.DB.prepare('SELECT id FROM kids WHERE id = ? AND parent_id = ?').bind(String(d.kid || ''), p.id).first();
  if (!kid) return fail(404, 'Child not found.');
  const int = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const n = int(d.n, 200), got = Math.min(int(d.got, 200), n);
  if (!n || !GRADES.has(String(d.grade))) return fail(400, 'Bad result.');
  // Skill areas. Their short names come from each state's own test: c24 (Smarter Balanced), NBT, A-T, h1. Until 2026-12-30 only small
  // letters and at most 8 areas were kept, so most states' math areas were dropped here. tools/check-save.cjs tests every state.
  const cats = {};
  for (const [k, v] of Object.entries(d.cats || {}).slice(0, 24)) if (/^[A-Za-z][A-Za-z0-9-]{0,11}$/.test(k) && Array.isArray(v)) cats[k] = v[2] == null ? [int(v[0], 200), int(v[1], 200)] : [int(v[0], 200), int(v[1], 200), Math.max(1, Math.min(4, int(v[2], 4)))];
  const missed = (Array.isArray(d.missed) ? d.missed : []).map(String).filter(c => /^(MA\.[K0-9]{1,2}\.[A-Z]{1,3}|ELA\.[K0-9]{1,2}\.[A-Z]{1,2})\.\d\.\d$/.test(c)).slice(0, 60);
  const codeOk = c => /^(MA\.[K0-9]{1,2}\.[A-Z]{1,3}|ELA\.[K0-9]{1,2}\.[A-Z]{1,2})\.\d\.\d$/.test(c), skills = {};
  for (const [c, v] of Object.entries(d.skills && typeof d.skills === 'object' ? d.skills : {}).slice(0, 40)) if (codeOk(c) && Array.isArray(v)) { const sn = int(v[1], 200); if (sn) skills[c] = [Math.min(int(v[0], 200), sn), sn]; }
  const tops = {};
  for (const [k, v] of Object.entries(d.tops && typeof d.tops === 'object' ? d.tops : {}).slice(0, 60)) if (/^[a-z0-9]{1,12}$/.test(k) && Array.isArray(v)) { const tn = int(v[1], 200); if (tn) tops[k] = [Math.min(int(v[0], 200), tn), tn]; }
  const mk = {};
  for (const [k, v] of Object.entries(d.mk && typeof d.mk === 'object' ? d.mk : {}).slice(0, 20)) if (/^[a-zA-Z]{2,12}$/.test(k)) { const c = int(v, 200); if (c) mk[k] = c; }
  await env.DB.prepare(`INSERT OR IGNORE INTO results (id, kid_id, parent_id, t0, t1, grade, test, mode, got, n, cats, missed, created_at, skills, mk, tops, subj, blank)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(newId('r_'), kid.id, p.id, int(d.t0, 9e15), int(d.t1, 9e15), String(d.grade), String(d.test || '').slice(0, 60),
      d.mode === 'full' ? 'full' : d.mode === 'weekly' ? 'weekly' : d.mode === 'daily' ? 'daily' : /^topic:(sim-)?[a-z0-9]{1,12}$/.test(String(d.mode)) ? String(d.mode) : 'sample', got, n, JSON.stringify(cats), JSON.stringify(missed), now(), JSON.stringify(skills), JSON.stringify(mk), JSON.stringify(tops), BANK_PRE[d.subj] !== undefined ? d.subj : null, d.blank == null ? null : int(d.blank, 100)).run();
  return json({ ok: true });
}

/* ---------- cross-device progress (seen questions, plan checkmarks, free samples) ---------- */
const SYNC_KEY = /^(seen\.[A-Za-z0-9 _+-]{1,60}\.[K0-9]{1,2}|plan\.[A-Za-z0-9_-]{1,12}|samples\.[a-z]{1,8}\.\d{4}-\d{1,2}-\d{1,2}|goal\.wk|wp\.s|lp\.s|wipc\.s|wa\.\d{12,14})$/;
const SYNC_MAX = 120000;  // bytes per value (about 3,000 question ids)
// wa.<test start time>: one finished practice's written answers, kept only for a child whose parent turned on "save written
// answers" (kids.wsave), for WA_DAYS days after the practice. Everything else in kid_state is ids, counts and checkmarks.
const WA_DAYS = 30, WA_MAX = 60000;
// wipc.s: the child's one unfinished practice (chosen answers and the place in it, never typed writing), so it can go on another device,
// only for a child whose parent turned that on (kids.carry).
// Deleted when it is finished and saved over, and 30 days after the last change.
const WIP_MAX = 60000;
async function syncGet(p, env, url) {
  const since = Math.max(0, Number(url.searchParams.get('since')) || 0);
  const rows = p.kid_id
    ? (await env.DB.prepare('SELECT kid_id AS kid, k, v, t FROM kid_state WHERE kid_id = ? AND parent_id = ? AND t > ?').bind(p.kid_id, p.id, since).all()).results
    : (await env.DB.prepare('SELECT kid_id AS kid, k, v, t FROM kid_state WHERE parent_id = ? AND t > ?').bind(p.id, since).all()).results;
  return json({ ok: true, items: rows, now: now() });
}
async function syncPut(req, p, env) {
  const d = await req.json().catch(() => ({}));
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 60);
  const krows = (await env.DB.prepare('SELECT id, wsave, carry FROM kids WHERE parent_id = ?').bind(p.id).all()).results, kids = new Set(krows.map(r => r.id)), wsave = new Set(krows.filter(r => r.wsave).map(r => r.id)), carry = new Set(krows.filter(r => r.carry).map(r => r.id));
  const ok = [], t = now();
  for (const it of items) {
    const kid = String(it.kid || ''), k = String(it.k || ''), v = typeof it.v === 'string' ? it.v : '';
    if (!kids.has(kid) || (p.kid_id && kid !== p.kid_id) || !SYNC_KEY.test(k) || !v || v.length > SYNC_MAX) continue;
    try { JSON.parse(v); } catch (e) { continue; }
    if (k === 'wipc.s' && (!carry.has(kid) || v.length > WIP_MAX)) continue;
    if (k.startsWith('wa.') && (!wsave.has(kid) || v.length > WA_MAX || Number(k.slice(3)) < now() - WA_DAYS * DAY)) continue;
    ok.push(env.DB.prepare(`INSERT INTO kid_state (kid_id, parent_id, k, v, t) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(kid_id, k) DO UPDATE SET v = excluded.v, t = excluded.t`).bind(kid, p.id, k, v, t));
  }
  if (ok.length) await env.DB.batch(ok);
  // Old daily sample counters are useless after a few days.
  await env.DB.prepare(`DELETE FROM kid_state WHERE parent_id = ? AND k LIKE 'samples.%' AND t < ?`).bind(p.id, t - 3 * DAY).run();
  await env.DB.prepare(`DELETE FROM kid_state WHERE parent_id = ? AND k LIKE 'wa.%' AND CAST(substr(k, 4) AS INTEGER) < ?`).bind(p.id, t - WA_DAYS * DAY).run();
  await env.DB.prepare(`DELETE FROM kid_state WHERE parent_id = ? AND k = 'wipc.s' AND t < ?`).bind(p.id, t - WA_DAYS * DAY).run();
  return json({ ok: true, saved: ok.length, now: t });
}

async function exportData(p, env) {
  const q = (s) => env.DB.prepare(s).bind(p.id).all().then(r => r.results);
  const data = {
    exported_at: new Date().toISOString(),
    parent: await env.DB.prepare('SELECT email, created_at, consent_version, consent_at, hsw FROM parents WHERE id = ?').bind(p.id).first(),
    children: await q('SELECT id, nick, grade, sg, state, reward, tts, wsave, carry, hsc, created_at FROM kids WHERE parent_id = ?'),
    results: await q('SELECT kid_id, t0, t1, grade, test, subj, mode, got, n, cats, missed, skills, mk, tops, blank FROM results WHERE parent_id = ?'),
    worksheets: await q('SELECT id, kid_id, kind, slot, grade, qs, created_at FROM worksheets WHERE parent_id = ?'),
    progress: await q('SELECT kid_id, k, v, t FROM kid_state WHERE parent_id = ?'),
    feedback: await q('SELECT rating, good, fix, page, extra, created_at FROM feedback WHERE parent_id = ?'),
    subscription: await env.DB.prepare('SELECT status, interval, period_end, cancel_at_period_end FROM subscriptions WHERE parent_id = ?').bind(p.id).first()
  };
  return new Response(JSON.stringify(data, null, 2), { headers: {
    'content-type': 'application/json', 'cache-control': 'no-store', 'content-disposition': 'attachment; filename="owlmark-data.json"' } });
}

async function deleteAccount(p, env) {
  await closeBilling(p, env);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kid_state WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM worksheets WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kids WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM sessions WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM report_recipients WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM receipts WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM feedback WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM bank_use WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM login_tokens WHERE email = ?').bind(p.email),
    env.DB.prepare('DELETE FROM waitlist WHERE email = ?').bind(p.email),
    env.DB.prepare('DELETE FROM parents WHERE id = ?').bind(p.id)
  ]);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

// Revoke consent: removes all child data and stops collection. Linked from the confirmation email.
async function revokeConsent(req, p, env) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM results WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kid_state WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM worksheets WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('DELETE FROM kids WHERE parent_id = ?').bind(p.id),
    env.DB.prepare('UPDATE parents SET consent_version = NULL, consent_at = NULL WHERE id = ?').bind(p.id)
  ]);
  return json({ ok: true });
}

async function waitlist(req, env, ctx) {
  const d = await req.json();
  if (d.website) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (d.adult !== true) return fail(400, 'Only a parent or guardian 18 or older can join.');
  if (d.consent !== true) return fail(400, 'Please agree to the privacy notice to continue.');
  const grades = (Array.isArray(d.grades) ? d.grades : []).map(String).filter(g => GRADES.has(g)).slice(0, 11).join(',');
  await joinUpdates(env, H, ctx, email, grades, WAITLIST_VERSION);
  return json({ ok: true });
}

/* ---------- contact form (adults only): saved for up to 1 year and emailed to admin@ ---------- */
const TOPICS_C = ['Question', 'State, grade or subject request', 'Billing', 'Technical problem', 'Schools and districts', 'Privacy request', 'Other'];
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

/* ---------- in-app feedback (signed-in parents only, never kid sessions): rating + comments, kept up to 1 year, emailed to admin@ ---------- */
async function feedback(req, p, env) {
  const d = await req.json().catch(() => ({}));
  const rating = Number.isInteger(d.rating) && d.rating >= 1 && d.rating <= 5 ? d.rating : null;
  const clean = v => String(v || '').trim().slice(0, 1500), good = clean(d.good), fix = clean(d.fix);
  const page = String(d.page || '').replace(/[^a-z0-9#/_-]/gi, '').slice(0, 40);
  // Beta survey (#beta-feedback): fixed choices only, checked against this list.
  const BETA = { start: ['easy', 'ok', 'hard'], level: ['easy', 'right', 'hard'], like: ['yes', 'some', 'no', 'unsure'], explain: ['yes', 'some', 'no'], pay: ['yes', 'maybe', 'no'], minutes: ['0', '10', '20', '30'] };
  const USED = ['plan', 'topic', 'test', 'daily', 'lessons', 'notes'];
  let extra = null;
  if (d.beta && typeof d.beta === 'object') {
    extra = {};
    for (const k in BETA) if (BETA[k].includes(d.beta[k])) extra[k] = d.beta[k];
    if (Array.isArray(d.beta.used)) { const u = USED.filter(x => d.beta.used.includes(x)); if (u.length) extra.used = u; }
    if (Number.isInteger(d.beta.nps) && d.beta.nps >= 0 && d.beta.nps <= 10) extra.nps = d.beta.nps;
    if (!Object.keys(extra).length) extra = null;
  }
  if (!rating && good.length < 3 && fix.length < 3 && !extra) return fail(400, 'Please pick a rating or write a short note.');
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM feedback WHERE parent_id = ? AND created_at > ?').bind(p.id, now() - DAY).first();
  if (recent.n >= 5) return fail(429, 'Thanks! We already have your feedback for today.');
  await env.DB.prepare('INSERT INTO feedback (parent_id, rating, good, fix, page, created_at, extra) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(p.id, rating, good, fix, page, now(), extra ? JSON.stringify(extra) : null).run();
  const stars = rating ? '★'.repeat(rating) + '☆'.repeat(5 - rating) : '(no rating)';
  let survey = '';
  if (extra) {
    const kids = (await env.DB.prepare('SELECT grade, state FROM kids WHERE parent_id = ?').bind(p.id).all()).results;
    const L = { start: 'Getting started', used: 'Used', minutes: 'Minutes on a practice day', level: 'Question level', like: 'Feels like the state test', explain: 'Explanations clear', pay: 'Would keep paying', nps: 'Would recommend (0-10)' };
    survey = `\nChildren: ${kids.map(k => `grade ${k.grade} ${k.state || 'FL'}`).join(', ') || '-'}\n` + Object.keys(L).filter(k => extra[k] != null).map(k => `${L[k]}: ${[].concat(extra[k]).join(', ')}`).join('\n') + '\n';
  }
  try { await sendEmail(env, 'admin@owlmarkapp.com', `Owlmark ${extra ? 'beta survey' : 'feedback'} ${stars}`, `From: ${p.email}\nRating: ${stars}\nPage: ${page || '-'}\n${survey}\nWhat's working:\n${good || '-'}\n\nWhat to fix or add:\n${fix || '-'}`, undefined, p.email); }
  catch (e) { console.error('feedback email failed'); }
  return json({ ok: true });
}

/* ---------- "Report a problem" on a question: anonymous counts, emailed to admin@ ---------- */
// Owl Notes: the plan-only notes for one grade. Free notes ship with the public page; these never do.
async function notesFull(p, env, url) {
  const g = url.searchParams.get('g') || '';
  if (!Object.prototype.hasOwnProperty.call(NOTES_FULL, g)) return fail(404, 'No notes for that grade yet.');
  const pl = await planOf(p, env);
  if (!pl || !pl.active) return fail(402, 'These notes come with an Owlmark plan.');
  // A one-subject plan opens the notes of its own subject and of science; the Family plan opens every note
  // (Nick's decision 2026-12-24). Keys: "5" math, "R5" reading, "S5" science, anything else (H8, V8) is Family only.
  const ns = /^[\dK]/.test(g) ? 'math' : g[0] === 'R' ? 'read' : g[0] === 'S' ? 'sci' : 'other';
  if (pl.subject && ns !== pl.subject && ns !== 'sci' && ns !== 'other') // social studies and civics come with every paid plan too (Nehal 2026-12-28)
    return fail(402, ns === 'math' ? 'These notes come with the Math plan or the Family plan.' : ns === 'read' ? 'These notes come with the Reading plan or the Family plan.' : 'These notes come with the Family plan.');
  return json({ ok: true, grade: g, notes: NOTES_FULL[g] });
}

const QWHY = { a: 'The answer marked right is wrong', b: 'Two answers fit, or none does', c: 'The question is hard to understand', m: 'A picture, sound or button does not work', o: 'Something else' };
const dayOf = t => new Date(t).toISOString().slice(0, 10);
const qday = t => new Date(t).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // the day in Eastern time, YYYY-MM-DD
async function qreport(req, env, ctx) {
  const d = await req.json().catch(() => ({}));
  const qid = String(d.id || ''), why = String(d.why || ''), at = /^[A-Z]{2}-(K|[1-8])-[a-z]{2,8}-[a-z0-9]{2,12}$/.test(String(d.ctx || '')) ? String(d.ctx) : '';
  if (!/^[A-Za-z0-9._:+-]{1,60}$/.test(qid) || !QWHY[why]) return fail(400, 'That report could not be read.');
  if (qid === 'deploy-check') return json({ ok: true }); // our own check after a deploy, not a family's report
  const day = qday(now());
  const t = await env.DB.prepare('SELECT COALESCE(SUM(n), 0) AS n FROM qreports WHERE day = ?').bind(day).first();
  if (t.n < 2000) await env.DB.prepare('INSERT INTO qreports (qid, why, ctx, day, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT(qid, why, ctx, day) DO UPDATE SET n = n + 1').bind(qid, why, at, day).run();
  if (ctx && ctx.waitUntil) ctx.waitUntil(qreportDigest(env).catch(() => console.error('question report email failed')));
  return json({ ok: true });
}
// Emails every report that has not been emailed yet (Nehal 2026-12-28: a report made in the evening used to wait up to a day and a
// half). It runs right after a report, at most once in 15 minutes, and again in the daily job, which picks up whatever is left.
// qreports.sent is how many of a row's n were in an email, so a failed email is tried again and nothing is sent twice.
const QMAIL_GAP = 15 * 60 * 1000;
async function qreportDigest(env, force) {
  const t = now();
  const mine = await env.DB.prepare("INSERT INTO meta (k, v) VALUES ('qmail', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v WHERE CAST(meta.v AS INTEGER) <= ?")
    .bind(String(t), force ? t : t - QMAIL_GAP).run();
  if (!mine.meta.changes) return;
  const rows = (await env.DB.prepare('SELECT qid, why, ctx, day, n, sent FROM qreports WHERE n > sent AND day >= ? ORDER BY day DESC, n - sent DESC, qid LIMIT 200').bind(qday(t - 7 * DAY)).all()).results;
  if (!rows.length) { await env.DB.prepare("UPDATE meta SET v = '0' WHERE k = 'qmail'").run(); return; }
  const lines = rows.map(r => `${r.day}  |  ${r.n - r.sent} x  ${r.qid}  |  ${QWHY[r.why] || r.why}  |  ${r.ctx || '-'}`);
  await sendEmail(env, 'admin@owlmarkapp.com', `Owlmark: ${rows.length} question report${rows.length === 1 ? '' : 's'}`, `New question reports from families (day, count, question id, reason, state-grade-subject-mode):\n\n${lines.join('\n')}\n\nReports are anonymous counts. No account or child is attached.`);
  await env.DB.batch(rows.map(r => env.DB.prepare('UPDATE qreports SET sent = ? WHERE qid = ? AND why = ? AND ctx = ? AND day = ?').bind(r.n, r.qid, r.why, r.ctx, r.day)));
}

/* ---------- delayed consent confirmation ("email plus") and cleanup, run by a daily cron ---------- */
// Homeschool dates in the next 14 days, one email for the family and each date once. Only for parents who turned it on.
async function hsReminders(env) {
  const rows = (await env.DB.prepare(`SELECT p.id AS pid, p.email, k.id, k.nick, k.grade, k.state, k.hsc FROM parents p JOIN kids k ON k.parent_id = p.id
    WHERE p.hs = 1 AND p.hsr = 1 AND p.email_verified_at IS NOT NULL ORDER BY p.id, k.created_at LIMIT 3000`).all()).results, fams = new Map();
  for (const k of rows) { const due = dueSoon(k, now()); if (due.length) (fams.get(k.pid) || fams.set(k.pid, []).get(k.pid)).push({ k, due, l: listFor(k, now()) }); }
  const day = s => new Date(s + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  for (const list of fams.values()) {
    const note = 'We made this list from government websites. Rules change, and this is not legal advice, so check the official page first.', off = 'You turned these emails on. To stop them, open your account and choose Children.';
    try {
      await sendEmail(env, list[0].k.email, 'Homeschool dates coming up',
        `${list.map(({ k, due, l }) => `${k.nick} (${l.state})\n${due.map(r => `- ${day(r.due)}: ${r.text}`).join('\n')}\nState rules: ${SITE}/homeschool/${l.slug}`).join('\n\n')}\n\n${note}\n\n${off} ${SITE}/#account`,
        mailWrap('Homeschool dates coming up', `${list.map(({ k, due, l }) => `<p style="margin:16px 0 4px"><b>${esc(k.nick)}</b> (${esc(l.state)})</p><ul style="margin:0;padding-left:20px">${due.map(r => `<li style="margin:6px 0"><b>${day(r.due)}:</b> ${esc(r.text)}</li>`).join('')}</ul><p><a href="${SITE}/homeschool/${l.slug}">See the ${esc(l.state)} rules</a></p>`).join('')}${button(SITE + '/#child/' + list[0].k.id, 'Open the checklist')}<p style="font-size:12px;color:#5b6f76">${note}</p><p style="font-size:12px;color:#5b6f76">${off} <a href="${SITE}/#account">Your account</a></p>`));
      for (const { k, due } of list) await env.DB.prepare('UPDATE kids SET hsc = ? WHERE id = ?').bind(JSON.stringify([...ticks(k.hsc), ...due.map(r => 'm:' + r.key)]), k.id).run();
    } catch (e) { console.error('homeschool reminder failed'); }
    await sleep(200);
  }
}
async function daily(env) {
  await init(env);
  // First, so nothing slower in this job can hold it up.
  try { await qreportDigest(env, true); } catch (e) { console.error('question report email failed'); }
  const due = (await env.DB.prepare('SELECT id, email FROM parents WHERE consent_version IS NOT NULL AND consent_confirm_sent_at IS NULL AND consent_at < ? ORDER BY consent_at LIMIT 500')
    .bind(now() - DAY).all()).results;
  for (const p of due) {
    await sleep(150); // stay under the email provider's rate limit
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
    env.DB.prepare('DELETE FROM bank_use WHERE t < ?').bind(now() - 30 * DAY),
    env.DB.prepare('DELETE FROM worksheets WHERE created_at < ?').bind(now() - SHEET_DAYS * DAY),
    env.DB.prepare(`DELETE FROM kid_state WHERE k LIKE 'wa.%' AND CAST(substr(k, 4) AS INTEGER) < ?`).bind(now() - WA_DAYS * DAY),
    env.DB.prepare(`DELETE FROM kid_state WHERE k = 'wipc.s' AND t < ?`).bind(now() - WA_DAYS * DAY),
    env.DB.prepare('DELETE FROM contact_messages WHERE created_at < ?').bind(now() - 365 * DAY),
    env.DB.prepare('DELETE FROM feedback WHERE created_at < ?').bind(now() - 365 * DAY),
    env.DB.prepare('DELETE FROM qreports WHERE day < ?').bind(dayOf(now() - 365 * DAY)),
    reportCleanup(env)
  ]);
  // The live site only: branch test builds have no cron, and local runs set DEV_MAIL.
  if (env.DEV_MAIL !== '1') { try { await indexNow(env, SITE, now()); } catch (e) { console.error('indexnow failed'); } }
  try { await updatesDaily(env, H); } catch (e) { console.error('updates list job failed'); }
  await weekly(env, H);
  try { await hsReminders(env); } catch (e) { console.error('homeschool reminders failed'); }
  // Password hashes from before 2026-12-26 get their remaining passes (see hashPw), 60 of each kind a day, so
  // accounts that do not sign in are brought up to strength too. Stops by itself once none are left.
  // Last in the job: it is the heaviest part, and the emails above must go out even if it runs out of time.
  for (const [table, col] of [['parents', 'pw'], ['kids', 'kpw']]) {
    const weak = (await env.DB.prepare(`SELECT id, ${col} AS h FROM ${table} WHERE ${col} LIKE 'pbkdf2$%' LIMIT 60`).all()).results;
    for (const r of weak) { try { await upgradePw(env, table, col, r.id, r.h); } catch (e) { console.error('password upgrade failed'); } }
  }
}

// Helpers handed to src/reports.js.
const H = { json, fail, token, validEmail, sendEmail: (...a) => sendEmail(...a), mailWrap: (...a) => mailWrap(...a), button: (...a) => button(...a) };

/* ---------- router ---------- */
async function api(req, env, url, ctx) {
  await init(env);
  const path = url.pathname, m = req.method;
  // Stripe calls this server to server; it is authenticated by its signature, not a cookie.
  if (path === '/api/stripe/webhook' && m === 'POST') return webhook(req, env, json, fail, { send: sendEmail, wrap: mailWrap, button, esc, SITE });
  // The "Unsubscribe" button of a mail app posts here as a form, from its own servers. The random token is the key.
  if (path === '/api/updates/off' && m === 'POST') { await leaveUpdates(env, url.searchParams.get('t')); return json({ ok: true }); }
  if (path === '/api/updates/off' && m === 'GET') return Response.redirect('https://owlmarkapp.com/report.html#n=' + encodeURIComponent(url.searchParams.get('t') || ''), 302);
  // ?check=1: after a release, are the newest columns there? Answers yes or no and reads no family's data.
  if (path === '/api/config' && m === 'GET' && url.searchParams.get('check') === '1') return json({ ok: true, db: await env.DB.prepare('SELECT sg, hsc, carry, wsave, tts, pgoal, reward FROM kids LIMIT 0').all().then(() => true, () => false) });
  if (path === '/api/config' && m === 'GET') return json({ ok: true, billing: billingOn(env) });
  if (m !== 'GET') {
    // CSRF guard: state-changing calls must come from our own pages as JSON.
    const origin = req.headers.get('origin');
    if (origin && new URL(origin).host !== url.host) return fail(403, 'Forbidden');
    if (!(req.headers.get('content-type') || '').includes('application/json')) return fail(415, 'Expected JSON');
  }
  if (path === '/api/waitlist' && m === 'POST') return waitlist(req, env, ctx);
  if (path === '/api/updates/leave' && m === 'POST') return (await leaveUpdates(env, (await req.json()).t)) ? json({ ok: true }) : fail(400, 'We could not find this address on the list. You may already be unsubscribed.');
  if (path === '/api/updates/send' && m === 'POST') return approveUpdate(env, H, ctx, await req.json());
  if (path === '/api/contact' && m === 'POST') return contact(req, env);
  if (path === '/api/qreport' && m === 'POST') return qreport(req, env, ctx);
  if (path === '/api/auth/start' && m === 'POST') return authStart(req, env);
  if (path === '/api/auth/verify' && m === 'POST') return authVerify(req, env);
  if (path === '/api/auth/register' && m === 'POST') return register(req, env);
  if (path === '/api/auth/login' && m === 'POST') return login(req, env);
  if (path === '/api/auth/kid' && m === 'POST') return kidSignIn(req, env);
  if (path === '/api/auth/logout' && m === 'POST') return logout(req, env);
  if ((path === '/api/report/confirm' || path === '/api/report/stop') && m === 'POST') return reportPublic(req, env, H, path);

  const p = await parentFrom(req, env);
  if (path === '/api/bank' && m === 'GET') return bank(p, env, url, req, fail, (subj, text) => ctx.waitUntil(sendEmail(env, 'admin@owlmarkapp.com', subj, text).catch(() => console.error('bank email failed'))), meta); // no questions, only what the page must know before a practice
  if (path === '/api/pick' && m === 'POST') return pick(p, env, req, json, fail, (subj, text) => ctx.waitUntil(sendEmail(env, 'admin@owlmarkapp.com', subj, text).catch(() => console.error('bank email failed')))); // the questions of a practice, one step at a time
  if (!p) return fail(401, 'Please sign in.');
  if (path === '/api/worksheet' && (m === 'GET' || m === 'POST')) return worksheet(p, env, url, req, json, fail, unseal); // checks a child's own sign-in itself
  if (p.kid_id) {
    // A kid sign-in can only see its own practice and save its own results.
    if (path === '/api/me' && m === 'GET') return kidMe(p, env);
    if (path === '/api/notes' && m === 'GET') return notesFull(p, env, url);
    if (path === '/api/results' && m === 'POST') return addResult(req, p, env);
    if (path === '/api/sync' && m === 'GET') return syncGet(p, env, url);
    if (path === '/api/sync' && m === 'POST') return syncPut(req, p, env);
    if (path === '/api/kid/sticker' && m === 'POST') {
      const d = await req.json();
      await env.DB.prepare('UPDATE kids SET color = ?, picked = 1 WHERE id = ? AND parent_id = ?').bind(stickerOf(d.sticker, 0), p.kid_id, p.id).run();
      return json({ ok: true });
    }
    return fail(403, 'Ask your grown-up to sign in for this.');
  }
  if (path === '/api/me' && m === 'GET') return me(p, env);
  if (path === '/api/notes' && m === 'GET') return notesFull(p, env, url);
  const kl = path.match(/^\/api\/kids\/(k_[A-Za-z0-9_-]+)\/login$/);
  if (kl && m === 'POST') {
    const k = await env.DB.prepare('SELECT id, nick, login FROM kids WHERE id = ? AND parent_id = ?').bind(kl[1], p.id).first();
    if (!k) return fail(404, 'Not found.');
    const keep = showLogin(k.login), cred = await setKidLogin(env, k.id, k.nick, keep);
    const emailed = await mailKidLogin(env, p.email, k.nick, cred, !keep);
    return json({ ok: true, emailed, ...cred });
  }
  if (path === '/api/export' && m === 'GET') return exportData(p, env);
  if (path === '/api/account/homeschool/remind' && m === 'POST') { await env.DB.prepare('UPDATE parents SET hsr = ? WHERE id = ?').bind((await req.json()).on === true ? 1 : 0, p.id).run(); return json({ ok: true }); }
  if (path === '/api/account/homeschool/week' && m === 'POST') { // school days and family breaks
    if (!p.hs) return fail(404, 'Not found.');
    const v = hswClean(await req.json(), now()); if (typeof v === 'string') return fail(400, v);
    await env.DB.prepare('UPDATE parents SET hsw = ? WHERE id = ?').bind(JSON.stringify(v), p.id).run(); return json({ ok: true, hsw: v }); }
  const hk = path.match(/^\/api\/kids\/(k_[A-Za-z0-9_-]+)\/checklist$/);
  if (hk && m === 'POST') { // one tick on the state checklist
    const d = await req.json(), k = p.hs && await env.DB.prepare('SELECT id, grade, state, hsc FROM kids WHERE id = ? AND parent_id = ?').bind(hk[1], p.id).first(); if (!k) return fail(404, 'Not found.');
    const v = tick(k, String(d.key), d.on === true, now()); if (!v) return fail(400, 'This line is no longer on the list. Please reload the page.');
    await env.DB.prepare('UPDATE kids SET hsc = ? WHERE id = ?').bind(v, k.id).run(); return json({ ok: true, hsl: listFor({ ...k, hsc: v }, now()) }); }
  if (path === '/api/account/homeschool' && m === 'POST') { // off: every subject goes back to the child's own grade; '{}' keeps the yearly limit on grade changes
    const on = (await req.json()).on === true; await env.DB.prepare('UPDATE parents SET hs = ? WHERE id = ?').bind(on ? 1 : 0, p.id).run();
    if (!on) await env.DB.prepare(`UPDATE kids SET sg = '{}' WHERE parent_id = ? AND sg IS NOT NULL`).bind(p.id).run(); return json({ ok: true }); }
  if (path === '/api/account/password' && m === 'POST') return setPassword(req, p, env);
  if (path.startsWith('/api/account/re')) { const r = await reportApi(req, p, env, H, path, m); if (r) return r; }
  if (path === '/api/account/verify' && m === 'POST') {
    if (p.verified) return json({ ok: true });
    return (await mailLink(env, p.email, 'verify')) ? json({ ok: true }) : fail(429, 'We already sent a few emails. Please wait a bit and try again.');
  }
  if (path === '/api/feedback' && m === 'POST') return feedback(req, p, env);
  if (path === '/api/kids' && m === 'POST') return addKid(req, p, env);
  const k = path.match(/^\/api\/kids\/(k_[A-Za-z0-9_-]+)$/);
  if (k && m === 'PUT') return editKid(req, p, env, k[1]);
  if (k && m === 'DELETE') return delKid(p, env, k[1]);
  const kr = path.match(/^\/api\/kids\/(k_[A-Za-z0-9_-]+)\/reward$/);
  if (kr && m === 'POST') return setReward(req, p, env, kr[1]);
  if (path === '/api/results' && m === 'POST') return addResult(req, p, env);
  if (path === '/api/sync' && m === 'GET') return syncGet(p, env, url);
  if (path === '/api/sync' && m === 'POST') return syncPut(req, p, env);
  if (path === '/api/consent/revoke' && m === 'POST') return revokeConsent(req, p, env);
  if (path === '/api/account' && m === 'DELETE') return deleteAccount(p, env);
  if (path === '/api/billing/checkout' && m === 'POST') return checkout(req, p, env, url, json, fail);
  if (path === '/api/billing/portal' && m === 'POST') return portal(p, env, url, json, fail);
  return fail(404, 'Not found');
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // www pages are static and redirect themselves (see the <head> script); API calls from them are answered here
    // directly, because a redirect would turn a POST into a cross-site GET and the browser reports "Failed to fetch".
    if (url.hostname === 'www.owlmarkapp.com' && !url.pathname.startsWith('/api/')) { url.hostname = 'owlmarkapp.com'; return Response.redirect(url.toString(), 301); }
    if (url.pathname.startsWith('/api/')) {
      try {
        // The home page video needs no account and no database either (src/video.js says why it is not a plain file).
        if (url.pathname.startsWith('/api/video/')) return req.method === 'GET' || req.method === 'HEAD' ? await videoGet(req, env, ctx, url.pathname) : fail(405, 'Not allowed');
        // Read-aloud clips need no account and no database.
        if (url.pathname.startsWith('/api/voice/')) return req.method === 'GET' ? await voiceGet(req, env, ctx, url.pathname) : url.pathname === '/api/voice/put' && req.method === 'POST' ? await voicePut(req, env, json, fail) : fail(405, 'Not allowed');
        // How hard the next question should be (src/levels.js): no account, no database, nothing kept.
        if (url.pathname === '/api/next') return req.method === 'POST' ? await next(req, json, fail) : fail(405, 'Not allowed');
        return await api(req, env, url, ctx);
      }
      catch (e) {
        console.error('api error', url.pathname, e && e.message);
        return fail(500, e && /Email|email|Payments/.test(e.message) ? e.message : 'Something went wrong. Please try again later.');
      }
    }
    // The questions live in the published files under /_bank, for src/bank.js only. Decoded and in any letter case, so no
    // other spelling of the address gets through.
    let ap = url.pathname; try { ap = decodeURIComponent(ap); } catch (e) { /* leave it as it is */ }
    if (/_bank/i.test(ap)) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(daily(env)); }
};
