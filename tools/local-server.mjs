// Local test bed: the real Worker (src/) over a SQLite file, serving dist/ (run tools/build-site.cjs first). No real keys, emails or payments.
// Usage: node tools/local-server.mjs [port] [fresh] [ship]   Sign in with the cookie owl_sid=psid (parent) or ksid (the child Maya).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { DatabaseSync } from 'node:sqlite'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { helpers, staticApp } = createRequire(import.meta.url)('./pick-src.cjs');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), PORT = +(process.argv[2] || 8822), TMP = '/tmp/owl-local-' + PORT, SRC = TMP + '/src', FILE = TMP + '/db.sqlite';
fs.rmSync(SRC, { recursive: true, force: true }); fs.mkdirSync(SRC, { recursive: true });
for (const f of fs.readdirSync(ROOT + '/src')) { let s = fs.readFileSync(`${ROOT}/src/${f}`, 'utf8'); if (f.endsWith('.js')) s = s.replace("import ix from './bank-index.json';", "import ix from './bank-index.json' with { type: 'json' };"); fs.writeFileSync(`${SRC}/${f}`, s); }
// The check scripts call the app's own functions, which the published app.js hides (tools/shrink.cjs), so they get the readable one. "ship" serves the published one.
const TYPES = { html: 'text/html; charset=utf-8', js: 'application/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain', xml: 'application/xml', mp3: 'audio/mpeg' };
const SHIP = process.argv.includes('ship');
// "static": public/ as plain files with every question in the page and the picking code next to them (for mksamples.cjs, skills-map.js, mkthumbs.cjs).
if (process.argv.includes('static')) { http.createServer((rq, rs) => { let p = decodeURIComponent(new URL(rq.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; let f = path.join(ROOT, 'public', p); if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(ROOT + '/public') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end(); return; } rs.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); rs.end(p === '/app.js' ? staticApp() : fs.readFileSync(f)); }).listen(PORT, () => console.log('static on ' + PORT)); await new Promise(() => {}); }
if (process.argv.includes('fresh')) fs.rmSync(FILE, { force: true });
const db = new DatabaseSync(FILE);
const fix = a => a.map(v => v === undefined ? null : typeof v === 'boolean' ? (v ? 1 : 0) : v);
const stmt = (q, args = []) => ({ q, args, bind: (...a) => stmt(q, a),
  async run() { const r = db.prepare(q).run(...fix(args)); return { success: true, meta: { changes: Number(r.changes) } }; },
  async first() { const r = db.prepare(q).get(...fix(args)); return r === undefined ? null : { ...r }; },
  async all() { return { results: db.prepare(q).all(...fix(args)).map(r => ({ ...r })) }; } });
const DB = { prepare: q => stmt(q), async batch(list) { const out = []; for (const s of list) { const sel = /^\s*select/i.test(s.q); out.push(sel ? await s.all() : await s.run()); } return out; } };
const ASSETS = { async fetch(req) { const u = new URL(typeof req === 'string' ? req : req.url); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  const go = fs.existsSync(ROOT + '/dist/_redirects') && fs.readFileSync(ROOT + '/dist/_redirects', 'utf8').split('\n').map(l => l.split(' ')).find(l => l[0] === p); if (go) return new Response(null, { status: +go[2], headers: { location: go[1] } });
  let f = path.join(ROOT, 'dist', p); if (!f.startsWith(ROOT + '/dist')) return new Response('no', { status: 403 });
  if (p === '/app.js' && !SHIP) f = path.join(ROOT, 'public', 'app.js');
  if ((!fs.existsSync(f) || fs.statSync(f).isDirectory()) && fs.existsSync(f + '.html')) f += '.html';
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return new Response('Not found', { status: 404 });
  if (p === '/app.js' && !SHIP) return new Response(fs.readFileSync(f) + helpers, { headers: { 'content-type': TYPES.js, 'cache-control': 'no-store' } });
  return new Response(fs.readFileSync(f), { headers: { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' } }); } };
const env = { DB, ASSETS, VOICE: { get: async () => null }, MAIL_FROM: 'Owlmark <hello@owlmarkapp.com>', ...(process.env.OWL_BILL ? { STRIPE_SECRET_KEY: 'sk_test_mock', STRIPE_WEBHOOK_SECRET: 'whsec_mock', STRIPE_API_BASE: process.env.STRIPE_API_BASE || 'http://127.0.0.1:8824' } : {}) };
if (!globalThis.crypto.subtle.timingSafeEqual) globalThis.crypto.subtle.timingSafeEqual = (x, y) => crypto.timingSafeEqual(Buffer.from(x), Buffer.from(y)); // Workers has this, Node does not
const worker = (await import(SRC + '/index.js')).default;
const sha = s => crypto.createHash('sha256').update(s).digest('base64url');
async function seed() { const t = Date.now();
  await worker.fetch(new Request(`http://localhost:${PORT}/api/config`), env, { waitUntil() {} });
  db.prepare(`INSERT OR IGNORE INTO parents (id, email, created_at, terms_version, consent_version, consent_at, email_verified_at) VALUES ('p_test', 'parent@example.com', ?, '1', 'coppa-2026-12-15', ?, ?)`).run(t, t, t);
  for (const [id, nick, g, st] of [['k_maya', 'Maya', '5', 'MD'], ['k_leo', 'Leo', '3', 'FL']]) db.prepare(`INSERT OR IGNORE INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES (?, 'p_test', ?, ?, 0, ?, ?)`).run(id, nick, g, t, st);
  db.prepare(`INSERT OR REPLACE INTO sessions (id_hash, parent_id, created_at, expires_at) VALUES (?, 'p_test', ?, ?)`).run(sha('psid'), t, t + 864e5);
  db.prepare(`INSERT OR REPLACE INTO sessions (id_hash, parent_id, created_at, expires_at, kid_id) VALUES (?, 'p_test', ?, ?, 'k_maya')`).run(sha('ksid'), t, t + 864e5); }
if (process.env.OWL_DAYS) { const real = Date.now.bind(Date); Date.now = () => real() + process.env.OWL_DAYS * 864e5; } // the server's clock some days ahead
await seed();
env.DEV_MAIL='1';
http.createServer(async (rq, rs) => { try {
  if (rq.url === '/__cron') { let w; await worker.scheduled({}, env, { waitUntil(p) { w = p; } }); await w; rs.end('cron ok'); return; }
  if (rq.url.startsWith('/__mail?')) { env.DEV_MAIL = rq.url.slice(8); rs.end('mail ' + env.DEV_MAIL); return; }
  if (rq.url.startsWith('/__later?')) { const ms = +rq.url.slice(9), was = Date.now; Date.now = () => was() + ms; rs.end('ok'); return; } // the server's clock jumps ahead
  if (rq.url.startsWith('/__sql?')) { const q = decodeURIComponent(rq.url.slice(7)); const r = /^\s*select/i.test(q) ? db.prepare(q).all() : db.prepare(q).run(); rs.setHeader('content-type', 'application/json'); rs.end(JSON.stringify(r, (k, v) => typeof v === 'bigint' ? Number(v) : v)); return; }
  const chunks = []; for await (const c of rq) chunks.push(c); const body = Buffer.concat(chunks);
  const req = new Request(`http://localhost:${PORT}${rq.url}`, { method: rq.method, headers: rq.headers, body: ['GET', 'HEAD'].includes(rq.method) ? undefined : body });
  const r = await worker.fetch(req, env, { waitUntil(p) { Promise.resolve(p).catch(() => {}); } });
  const h = {}; r.headers.forEach((v, k) => { if (k !== 'set-cookie') h[k] = v; }); const sc = r.headers.getSetCookie ? r.headers.getSetCookie() : []; if (sc.length) h['set-cookie'] = sc.map(c => c.replace(/; Secure/i, ''));
  rs.writeHead(r.status, h); rs.end(Buffer.from(await r.arrayBuffer()));
} catch (e) { console.error('ERR', rq.url, e); rs.writeHead(500); rs.end(String(e)); } }).listen(PORT, () => console.log('listening', PORT));
