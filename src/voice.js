/* Read-aloud recordings (voice D), kept in the R2 bucket owlmark-voice.
   GET  /api/voice/D/<hash>.mp3   a clip; <hash> is made from the spoken text (clipId in public/app.js), nothing about the child.
   POST /api/voice/put            adds clips: { clips: { "<hash>": "<base64 mp3>" } }, signed with the private key that belongs to PUB.
   A missing clip is a plain 404: the app then uses the device's own voice. */
const PUB = 'Y1vROEw27j8LXarmXA8Ts1gP/0k28/Mmc+yZFoy49PA=';
const KEY = /^[0-9a-f]{14}$/, MAX = 30e6;
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));

export async function voiceGet(req, env, ctx, path) {
  const m = path.match(/^\/api\/voice\/D\/([0-9a-f]{14})\.mp3$/), none = () => new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  if (!m || !env.VOICE) return none();
  const cache = caches.default, key = new Request(new URL(path, req.url)), hit = await cache.match(key);
  if (hit) return hit;
  const o = await env.VOICE.get(`D/${m[1]}.mp3`); if (!o) return none();
  const r = new Response(o.body, { headers: { 'content-type': 'audio/mpeg', 'content-length': String(o.size), 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' } });
  ctx.waitUntil(cache.put(key, r.clone())); return r;
}

export async function voicePut(req, env, json, fail) {
  if (!env.VOICE) return fail(503, 'No voice storage');
  const ts = Number(req.headers.get('x-voice-time')), sig = req.headers.get('x-voice-sign') || '';
  if (!ts || Math.abs(Date.now() - ts) > 300000 || !sig || Number(req.headers.get('content-length') || 0) > MAX) return fail(403, 'Forbidden');
  const body = await req.arrayBuffer(); if (body.byteLength > MAX) return fail(413, 'Too large');
  let ok = false;
  try {
    const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', body)), hex = [...sum].map(x => x.toString(16).padStart(2, '0')).join('');
    const pub = await crypto.subtle.importKey('raw', bytes(PUB), { name: 'Ed25519' }, false, ['verify']);
    ok = await crypto.subtle.verify({ name: 'Ed25519' }, pub, bytes(sig), new TextEncoder().encode(`${ts}.${hex}`));
  } catch (e) { ok = false; }
  if (!ok) return fail(403, 'Forbidden');
  const clips = Object.entries(JSON.parse(new TextDecoder().decode(body)).clips || {});
  if (clips.length > 500 || clips.some(([k]) => !KEY.test(k))) return fail(400, 'Bad clips');
  for (let i = 0; i < clips.length; i += 6) await Promise.all(clips.slice(i, i + 6).map(([k, v]) => env.VOICE.put(`D/${k}.mp3`, bytes(v), { httpMetadata: { contentType: 'audio/mpeg' } })));
  return json({ ok: true, saved: clips.length });
}
