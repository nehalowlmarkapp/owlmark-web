#!/usr/bin/env node
// Stores a video for the home page as 1 MiB pieces that src/video.js can serve with byte ranges (see the note there).
//   node tools/mkvideo.cjs <video.mp4> <name> [poster.jpg]
// writes public/video/<name>/000.bin ... and meta.json, and with a poster: public/video/<name>-poster.jpg (720 wide)
// and <name>-thumb.jpg (216 wide), which need ffmpeg. The page plays /api/video/<name>.mp4.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const [src, name, poster] = process.argv.slice(2);
if (!src || !/^[a-z0-9-]{1,40}$/.test(name || '')) { console.error('usage: node tools/mkvideo.cjs <video.mp4> <name> [poster.jpg]'); process.exit(1); }
const PART = 1 << 20, dir = path.join(__dirname, '..', 'public', 'video'), out = path.join(dir, name);
const buf = fs.readFileSync(src);
// The index of the video ("moov") must come before its pictures and sound ("mdat"), or nothing plays until the whole file has arrived.
const moov = buf.indexOf('moov'), mdat = buf.indexOf('mdat');
if (moov < 0 || mdat < 0 || moov > mdat) { console.error('This file is not made for streaming (its index is at the end). Remake it with: ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4'); process.exit(1); }
// Cloudflare takes files up to 25 MiB each and the pieces are 1 MiB, so the limit here is only about the size of the site and of the repository.
if (buf.length > 60 * PART) { console.error(`The video is ${(buf.length / PART).toFixed(1)} MiB. Keep a home page video under 60 MiB.`); process.exit(1); }
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const n = Math.ceil(buf.length / PART);
for (let i = 0; i < n; i++) fs.writeFileSync(path.join(out, String(i).padStart(3, '0') + '.bin'), buf.subarray(i * PART, (i + 1) * PART));
const tag = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ size: buf.length, part: PART, n, tag }) + '\n');
if (poster) for (const [w, f] of [[720, 'poster'], [216, 'thumb']]) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', poster, '-vf', `scale=${w}:-2`, '-q:v', '4', path.join(dir, `${name}-${f}.jpg`)]);
console.log(`${name}: ${n} pieces, ${(buf.length / PART).toFixed(1)} MiB, tag ${tag}${poster ? ', poster and thumbnail written' : ''}`);
