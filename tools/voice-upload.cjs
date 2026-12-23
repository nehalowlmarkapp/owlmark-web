// Sends read-aloud clips to the site's storage (src/voice.js). Already sent files are remembered in <dir>/sent.txt.
// node tools/voice-upload.cjs <folder of hash.mp3> <private key .pem> [site]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [,, dir, keyFile, site = 'https://owlmarkapp.com'] = process.argv;
const key = crypto.createPrivateKey(fs.readFileSync(keyFile)), log = path.join(dir, `sent-${new URL(site).hostname}.txt`);
const sent = new Set(fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n') : []);
const todo = fs.readdirSync(dir).filter(f => /^[0-9a-f]{14}\.mp3$/.test(f) && !sent.has(f)).map(f => f.slice(0, 14));
async function send(ids) {
  const body = Buffer.from(JSON.stringify({ clips: Object.fromEntries(ids.map(id => [id, fs.readFileSync(path.join(dir, id + '.mp3')).toString('base64')])) }));
  for (let i = 0; ; i++) {
    const ts = Date.now(), sum = crypto.createHash('sha256').update(body).digest('hex'), sign = crypto.sign(null, Buffer.from(`${ts}.${sum}`), key).toString('base64');
    try {
      const r = await fetch(site + '/api/voice/put', { method: 'POST', headers: { 'content-type': 'application/json', 'x-voice-time': String(ts), 'x-voice-sign': sign }, body });
      if (r.ok) { fs.appendFileSync(log, ids.map(x => x + '.mp3\n').join('')); return; }
      if (i >= 4 || r.status < 500) throw new Error(r.status + ' ' + (await r.text()).slice(0, 200));
    } catch (e) { if (i >= 4 || /^4/.test(e.message)) throw e; }
    await new Promise(f => setTimeout(f, 2000 * (i + 1)));
  }
}
(async () => {
  const packs = []; for (let i = 0; i < todo.length; i += 200) packs.push(todo.slice(i, i + 200));
  let n = 0; await Promise.all([0, 1, 2].map(async () => { for (let p; (p = packs.shift());) { await send(p); n += p.length; } }));
  console.log('sent', n, 'before', sent.size);
})().catch(e => { console.error('stopped:', e.message); process.exit(1); });
