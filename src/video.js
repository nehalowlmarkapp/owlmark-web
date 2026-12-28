// The home page video, served with byte ranges (Nehal 2026-12-28: the 2-minute tour goes on the home page).
//
// Cloudflare's static file service answers every request with the whole file: it never sends "206 Partial Content"
// (checked on the live site 2026-12-28, and it is an open report against Cloudflare's tooling, workers-sdk issue 8967).
// iPhones and iPads refuse to play a video from a server like that, and other browsers cannot skip ahead in it.
// So tools/mkvideo.cjs stores the video as 1 MiB pieces under /video/<name>/, and this route puts the asked-for part
// together. No account, no database, no cookies: the same video for everyone.
const metas = new Map(); // per Worker instance: name -> { size, part, n, tag }
const asset = (env, f) => env.ASSETS.fetch(new Request('https://assets.local/video/' + f));
async function metaOf(env, name) {
  if (metas.has(name)) return metas.get(name);
  const r = await asset(env, name + '/meta.json'); if (!r.ok) return null;
  const m = await r.json(); if (!(m.size > 0 && m.part > 0 && m.n > 0)) return null;
  metas.set(name, m); return m;
}
const piece = async (env, name, i) => { const r = await asset(env, `${name}/${String(i).padStart(3, '0')}.bin`); if (!r.ok) throw new Error('video piece missing'); return new Uint8Array(await r.arrayBuffer()); };
// The bytes start..end (both counted in), one piece at a time. The next piece is already on its way while one is being sent.
async function* bytes(env, name, m, start, end) {
  const last = Math.floor(end / m.part), get = i => { const g = i <= last ? piece(env, name, i) : null; if (g) g.catch(() => {}); return g; };
  let next = get(Math.floor(start / m.part));
  for (let i = Math.floor(start / m.part); i <= last; i++) {
    const now = next; next = get(i + 1);
    const p = await now, at = i * m.part;
    yield p.subarray(Math.max(0, start - at), Math.min(p.length, end - at + 1));
  }
}
// "bytes=a-b", "bytes=a-" or "bytes=-n". Returns [start, end], null for no range (or one we do not serve, such as several ranges), false for one past the end.
function rangeOf(h, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((h || '').trim()); if (!m || (!m[1] && !m[2])) return null;
  if (!m[1]) { const n = +m[2]; return n ? [Math.max(0, size - n), size - 1] : false; }
  const a = +m[1], b = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  return a >= size || a > b ? false : [a, b];
}
export async function videoGet(req, env, ctx, path) {
  const nm = /^\/api\/video\/([a-z0-9-]{1,40})\.mp4$/.exec(path), m = nm && await metaOf(env, nm[1]);
  if (!m) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  const name = nm[1], etag = `"${m.tag}"`;
  const head = { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', etag, 'cache-control': 'public, max-age=3600, no-transform', 'x-content-type-options': 'nosniff' };
  if (req.headers.get('if-none-match') === etag && !req.headers.get('range')) return new Response(null, { status: 304, headers: head });
  // A range that was made for another version of the file (If-Range with an old tag) gets the whole new file.
  const ifr = req.headers.get('if-range'), r = ifr && ifr !== etag ? null : rangeOf(req.headers.get('range'), m.size);
  if (r === false) return new Response(null, { status: 416, headers: { ...head, 'content-range': `bytes */${m.size}` } });
  const [start, last] = r || [0, m.size - 1];
  // "From here to the end" is answered with at most 4 MiB, and the player asks for the next part when it needs it. Otherwise one
  // connection stays open for the whole film, and the picture stops when it is cut, for example by a new version of the site
  // going live (Nehal saw pauses on 2026-12-28). Only for browsers built on Chromium (Chrome, Edge), where this was tested: Safari
  // asks for its own parts, and Firefox could not be tested.
  const end = r && /-\s*$/.test(req.headers.get('range')) && /Chrom(e|ium)\//.test(req.headers.get('user-agent') || '') ? Math.min(last, start + 4 * 1048576 - 1) : last, len = end - start + 1;
  if (r) head['content-range'] = `bytes ${start}-${end}/${m.size}`;
  head['content-length'] = String(len);
  if (req.method === 'HEAD') return new Response(null, { status: r ? 206 : 200, headers: head });
  if (len <= 2 * m.part) { // short answers are put together whole
    const out = new Uint8Array(len); let at = 0; for await (const c of bytes(env, name, m, start, end)) { out.set(c, at); at += c.length; }
    return new Response(out, { status: r ? 206 : 200, headers: head });
  }
  // Long answers are streamed piece by piece. FixedLengthStream is how a Worker sends a stream with a known length.
  const { readable, writable } = typeof FixedLengthStream === 'function' ? new FixedLengthStream(len) : new TransformStream();
  const pump = (async () => { const w = writable.getWriter();
    try { for await (const c of bytes(env, name, m, start, end)) await w.write(c); await w.close(); } catch (e) { try { await w.abort(e); } catch (x) { /* the viewer went away */ } } })();
  if (ctx && ctx.waitUntil) ctx.waitUntil(pump);
  return new Response(readable, { status: r ? 206 : 200, headers: head });
}
