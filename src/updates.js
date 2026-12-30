// The updates list ("Updates and requests" form on the home page): sign-up, welcome email, notice to the team, unsubscribe,
// and update emails. An update email goes out only after the owner presses "Send it" on the page linked from the preview.
import { UPDATES } from './update-letters.js';

const SITE = 'https://owlmarkapp.com', ADMIN = 'admin@owlmarkapp.com', DAY = 864e5;
const WELCOME_CAP = 500, NOTICE_CAP = 50, BATCH_NOW = 60, BATCH_DAILY = 500;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const escH = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const soft = 'font-size:12px;color:#4c6168;border-top:1px solid #e3eaec;padding-top:12px;margin-top:18px';
const pageLink = tok => `${SITE}/report.html#n=${tok}`;
// Mail apps show their own "Unsubscribe" button from these two headers (RFC 8058); it posts to our address without opening a page.
const offHeaders = tok => ({ 'List-Unsubscribe': `<${SITE}/api/updates/off?t=${tok}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });
const footText = tok => `You get this because this address was used to sign up for updates at owlmarkapp.com. Unsubscribe: ${pageLink(tok)}`;
const footHtml = tok => `<p style="${soft}">You get this because this address was used to sign up for updates at owlmarkapp.com. <a href="${tok ? pageLink(tok) : SITE}">Unsubscribe</a></p>`;
const gradeText = g => g ? g.split(',').map(x => x === 'K' ? 'Kindergarten' : 'Grade ' + x).join(', ') : 'no grades picked';

/* ---------- sign-up ---------- */
export async function joinUpdates(env, h, ctx, email, grades, version) {
  const add = await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, grades, consent_version, created_at, token) VALUES (?, ?, ?, ?, ?)')
    .bind(email, grades, version, new Date().toISOString(), h.token()).run();
  // Already on the list: keep the newest grades. No second welcome email, and the page answers the same either way.
  if (!add.meta.changes) { if (grades) await env.DB.prepare('UPDATE waitlist SET grades = ? WHERE email = ?').bind(grades, email).run(); return; }
  const job = Promise.allSettled([welcome(env, h, email), notice(env, h, email, grades)]);
  if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
}

async function welcome(env, h, email) {
  const r = await env.DB.prepare('SELECT token FROM waitlist WHERE email = ? AND welcomed_at IS NULL').bind(email).first();
  if (!r || !r.token) return false;
  const day = await env.DB.prepare('SELECT COUNT(*) AS n FROM waitlist WHERE welcomed_at > ?').bind(Date.now() - DAY).first();
  if (day.n >= WELCOME_CAP) return false; // a flood of made-up sign-ups must not turn into a flood of emails
  // Claimed first, so two runs at once cannot both send it.
  const mine = await env.DB.prepare('UPDATE waitlist SET welcomed_at = ? WHERE email = ? AND welcomed_at IS NULL').bind(Date.now(), email).run();
  if (!mine.meta.changes) return false;
  const start = SITE + '/#practice', notes = SITE + '/owl-notes';
  try {
    await h.sendEmail(env, email, 'You\'re on the Owlmark updates list',
      `Thank you for signing up. We'll write when we add new tests, subjects and features. No spam.\n\nOwlmark is open now. Children in Kindergarten to grade 8 can practice for free, without an account: ${start}\n\nFree study guides (Owl Notes) for Kindergarten to grade 8: ${notes}\n\nIs there a state, grade or subject you'd like us to add? Just reply to this email.\n\n${footText(r.token)}\n\nIf you didn't sign up, someone may have typed your address by mistake. Unsubscribe with the link above and we'll delete it.`,
      h.mailWrap('You\'re on the list', `<p>Thank you for signing up. We'll write when we add new tests, subjects and features. No spam.</p>
<p><b>Owlmark is open now.</b> Children in Kindergarten to grade 8 can practice for free, without an account.</p>${h.button(start, 'Start free practice')}
<p>We also have free study guides, called <a href="${notes}">Owl Notes</a>, for Kindergarten to grade 8.</p>
<p>Is there a state, grade or subject you'd like us to add? Just reply to this email.</p>${footHtml(r.token)}
<p style="font-size:12px;color:#4c6168">If you didn't sign up, someone may have typed your address by mistake. Unsubscribe with the link above and we'll delete it.</p>`), undefined, offHeaders(r.token));
    return true;
  } catch (e) {
    console.error('updates welcome failed');
    await env.DB.prepare('UPDATE waitlist SET welcomed_at = NULL WHERE email = ?').bind(email).run(); // the daily job tries again
    return false;
  }
}

async function notice(env, h, email, grades) {
  const n = await env.DB.prepare('SELECT COUNT(*) AS n, SUM(CASE WHEN created_at > ? THEN 1 ELSE 0 END) AS d FROM waitlist').bind(new Date(Date.now() - DAY).toISOString()).first();
  if (n.d > NOTICE_CAP) return;
  await h.sendEmail(env, ADMIN, `Owlmark updates list: new sign-up (${n.n} in all)`, `${email} joined the updates list.\nGrades: ${gradeText(grades)}\nPeople on the list: ${n.n}`);
}

/* ---------- unsubscribe: the address is deleted from the list ---------- */
export async function leaveUpdates(env, tok) {
  if (String(tok || '').length < 20) return false;
  return !!(await env.DB.prepare('DELETE FROM waitlist WHERE token = ?').bind(String(tok)).run()).meta.changes;
}

/* ---------- update emails ---------- */
function letter(u, tok, h) {
  const text = `${u.paras.join('\n\n')}\n\n${u.link[0]}: ${u.link[1]}\n\n`, html = u.paras.map(p => `<p>${escH(p)}</p>`).join('') + h.button(u.link[1], escH(u.link[0]));
  return { text: text + (tok ? footText(tok) : 'Each parent\'s email has an unsubscribe link here.'), html: h.mailWrap(escH(u.title), html + footHtml(tok)) };
}
const due = (env, row) => env.DB.prepare('SELECT COUNT(*) AS n FROM waitlist WHERE upd < ? AND created_at < ?').bind(row.n, new Date(row.approved_at || Date.now()).toISOString()).first();

// Emails each new letter to the owner once, with a link to the page where it can be sent.
async function previews(env, h) {
  for (const u of UPDATES) {
    const tok = h.token();
    const mine = await env.DB.prepare('INSERT OR IGNORE INTO updates (n, token, drafted_at) VALUES (?, ?, ?)').bind(u.n, tok, Date.now()).run();
    if (!mine.meta.changes) continue;
    const go = `${SITE}/report.html#a=${tok}`, e = letter(u, '', h), n = (await due(env, { n: u.n })).n;
    const top = `Nothing has been sent yet. This is the next update email, for ${n} ${n === 1 ? 'person' : 'people'} on the updates list. To send it, open the page below and press "Send it". To change it or skip it, just don't press the button.`;
    try {
      await h.sendEmail(env, ADMIN, `Please check: "${u.subject}"`, `${top}\n\n${go}\n\n----------\nSubject: ${u.subject}\n\n${e.text}`,
        e.html.replace(/(<body[^>]*>)/, (m) => `${m}<div style="max-width:520px;margin:0 auto;padding:20px 20px 0"><div style="background:#fff8e1;border-left:4px solid #ffc93c;border-radius:0 8px 8px 0;padding:14px 16px"><p style="margin:0 0 8px"><b>For you only.</b> ${escH(top)}</p>${h.button(go, 'Check and send')}<p style="margin:0">Subject: <b>${escH(u.subject)}</b></p></div></div>`));
    } catch (x) { console.error('update preview failed'); await env.DB.prepare('DELETE FROM updates WHERE n = ? AND approved_at IS NULL').bind(u.n).run(); }
  }
}

// Sends an approved letter to everyone who joined before it was approved and has not had it. Safe to run twice.
async function sendDue(env, h, max) {
  for (const row of (await env.DB.prepare('SELECT n, approved_at FROM updates WHERE approved_at IS NOT NULL AND done_at IS NULL ORDER BY n').all()).results) {
    const u = UPDATES.find(x => x.n === row.n); if (!u) continue;
    const list = (await env.DB.prepare('SELECT email, token, upd FROM waitlist WHERE upd < ? AND created_at < ? ORDER BY created_at LIMIT ?').bind(u.n, new Date(row.approved_at).toISOString(), max).all()).results;
    for (const p of list) {
      const tok = p.token || h.token(); // people who joined before unsubscribe links existed get theirs now
      const mine = await env.DB.prepare('UPDATE waitlist SET upd = ?, token = ? WHERE email = ? AND upd < ?').bind(u.n, tok, p.email, u.n).run();
      if (!mine.meta.changes) continue;
      const e = letter(u, tok, h);
      try { await h.sendEmail(env, p.email, u.subject, e.text, e.html, undefined, offHeaders(tok)); await env.DB.prepare('UPDATE updates SET sent = sent + 1 WHERE n = ?').bind(u.n).run(); }
      catch (x) { console.error('update email failed'); await env.DB.prepare('UPDATE waitlist SET upd = ? WHERE email = ?').bind(p.upd, p.email).run(); }
      max--; await sleep(200); // stay under the email provider's rate limit
    }
    const left = (await due(env, row)).n;
    if (!left) {
      const end = await env.DB.prepare('UPDATE updates SET done_at = ? WHERE n = ? AND done_at IS NULL').bind(Date.now(), u.n).run();
      const s = await env.DB.prepare('SELECT sent FROM updates WHERE n = ?').bind(u.n).first();
      if (end.meta.changes) try { await h.sendEmail(env, ADMIN, `Sent: "${u.subject}"`, `Your update email went to ${s.sent} ${s.sent === 1 ? 'person' : 'people'} on the updates list.`); } catch (x) { /* only a note */ }
    }
    if (max <= 0) return;
  }
}

// The page behind the link in the preview: look = what would be sent, otherwise send it. The random token is the key.
export async function approveUpdate(env, h, ctx, d) {
  const t = String(d.t || ''), row = t.length < 20 ? null : await env.DB.prepare('SELECT n, approved_at, done_at, sent FROM updates WHERE token = ?').bind(t).first();
  const u = row && UPDATES.find(x => x.n === row.n);
  if (!u) return h.fail(400, 'This link does not work anymore.');
  if (d.look) return h.json({ ok: true, subject: u.subject, people: (await due(env, row)).n, approved: !!row.approved_at, sent: row.sent });
  await env.DB.prepare('UPDATE updates SET approved_at = ? WHERE n = ? AND approved_at IS NULL').bind(Date.now(), u.n).run();
  const job = sendDue(env, h, BATCH_NOW).catch(() => console.error('update emails failed')); // a long list is finished by the daily job
  if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
  return h.json({ ok: true });
}

export async function updatesDaily(env, h) {
  // Welcome emails that failed or were over the day's limit.
  const wait = (await env.DB.prepare('SELECT email FROM waitlist WHERE token IS NOT NULL AND welcomed_at IS NULL AND upd = 0 AND created_at > ? LIMIT 200').bind(new Date(Date.now() - 7 * DAY).toISOString()).all()).results;
  for (const w of wait) { await welcome(env, h, w.email); await sleep(200); }
  await previews(env, h);
  await sendDue(env, h, BATCH_DAILY);
}
