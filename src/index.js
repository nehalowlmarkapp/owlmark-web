// Owlmark Worker: serves the static site from public/ and handles the parent waitlist.
// Only adults' emails are collected here. No IP addresses or other identifiers are stored.
const CONSENT_VERSION = 'privacy-2026-12-15';
const GRADES = new Set(['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

async function waitlist(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405);
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: 'Bad request' }, 400); }
  if (d.website) return json({ ok: true }); // honeypot: bots fill hidden fields

  const email = String(d.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (d.adult !== true) return json({ ok: false, error: 'Only a parent or guardian 18 or older can join.' }, 400);
  if (d.consent !== true) return json({ ok: false, error: 'Please agree to the privacy notice to continue.' }, 400);
  const grades = (Array.isArray(d.grades) ? d.grades : []).map(String).filter(g => GRADES.has(g)).slice(0, 11).join(',');

  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS waitlist (
    email TEXT PRIMARY KEY, grades TEXT, consent_version TEXT NOT NULL, created_at TEXT NOT NULL)`).run();
  // INSERT OR IGNORE: joining twice is harmless, and the reply never reveals whether an email was already on the list.
  await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, grades, consent_version, created_at) VALUES (?, ?, ?, ?)')
    .bind(email, grades, CONSENT_VERSION, new Date().toISOString()).run();
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.owlmarkapp.com') { url.hostname = 'owlmarkapp.com'; return Response.redirect(url.toString(), 301); }
    if (url.pathname === '/api/waitlist') {
      try { return await waitlist(request, env); }
      catch (e) { console.error('waitlist error', e && e.message); return json({ ok: false, error: 'Something went wrong. Please try again later.' }, 500); }
    }
    return env.ASSETS.fetch(request);
  }
};
