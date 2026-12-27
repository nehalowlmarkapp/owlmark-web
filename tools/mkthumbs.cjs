// Small pictures of one free, printable Owl Note per grade and subject, shown at the foot of each Owl Notes hub page.
// Run after tools/mknotes.cjs, with the site served locally:  (cd public && python3 -m http.server 8811) & node tools/mkthumbs.cjs
// Writes public/notes-img/<hub>.jpg (450 x 582, shown at up to 220 wide). Needs Playwright and Python with Pillow.
const ONLY = process.argv.slice(2); // sets to redo (all when none is named), for example: node tools/mkthumbs.cjs H7 HD4
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'public/notes-img'), BASE = process.env.OWL_BASE || 'http://localhost:8811';
const win = {}; global.window = win; require(path.join(ROOT, 'public/items/owl-notes-data.js'));
const DATA = path.join(ROOT, 'public/owl-notes/data'); for (const f of fs.readdirSync(DATA).sort()) require(path.join(DATA, f)); // each state's own social studies sets
const R = require(path.join(ROOT, 'public/owl-notes.js'))(win.OWL_NOTES, win.OWL_NOTE_GROUPS, win.OWL_NOTE_FREE, { paid: false });
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'owlthumb-'));
  const pg = await b.newPage({ viewport: { width: 816, height: 1056 } }); await pg.emulateMedia({ media: 'print' });
  fs.mkdirSync(OUT, { recursive: true }); let n = 0;
  for (const g of Object.keys(win.OWL_NOTES)){
    const k = (win.OWL_NOTE_FREE[g] || [])[0]; if (!k || (ONLY.length && !ONLY.includes(g))) continue;
    const png = path.join(tmp, g + '.png'), jpg = path.join(OUT, R.gpath(g).split('/').pop() + '.jpg');
    await pg.goto(BASE + R.npath(g, k) + '.html', { waitUntil: 'load' }); await pg.screenshot({ path: png });
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").resize((450, 582), Image.LANCZOS).save(sys.argv[2], quality=62, optimize=True)', png, jpg]); n++;
  }
  await b.close(); fs.rmSync(tmp, { recursive: true, force: true }); console.log('Owl Notes pictures:', n);
})();
