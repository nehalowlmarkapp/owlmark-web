/* Checks the Owl Notes sources (notes-src/) before publishing: every field is there, links lead to a note, no long dashes or
   untrue teacher claims, and sentences fit the grade (Nick's voice rule: about 18 words in grade 4, 20 in grade 5, 26 in grades 6 to 8).
   Usage: node tools/mknotes.cjs && node tools/check-notes.cjs [set ...]   (no sets named: every social studies set of a state) */
const fs = require('fs'), path = require('path'), vm = require('vm'), SRC = path.join(__dirname, '..', 'notes-src');
const win = {}, ctx = vm.createContext({ window: win, console });
fs.readdirSync(SRC).filter(f => f.endsWith('.js')).sort((a, b) => /-deep\.js$/.test(a) - /-deep\.js$/.test(b) || (a < b ? -1 : 1)).forEach(f => vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), ctx, { filename: f }));
const NOTES = win.OWL_NOTES, GROUPS = win.OWL_NOTE_GROUPS, SHARE = win.OWL_NOTE_SHARE || {}, ask = process.argv.slice(2);
const sets = ask.length ? ask : Object.keys(NOTES).filter(g => GROUPS[g].state), AVG = { 3: 16, 4: 18, 5: 20 };
// A box in a flow drawing must be wide enough for its longest word (the drawing helper never breaks a word).
const wide = pic => { const w = +(/<rect[^>]* width="([\d.]+)"/.exec(pic) || [])[1]; if (!w || !/<path/.test(pic)) return '';
  for (const m of pic.matchAll(/<text[^>]*?font-size="([\d.]+)"[^>]*>([^<]*)</g)) if (m[2].length * +m[1] * (m[0].includes('"700"') ? .58 : .53) > w + 1) return m[2]; return ''; };
let bad = 0; const say = (at, m) => { bad++; console.log(at + ': ' + m); };
for (const g of sets){ const all = new Set([...Object.keys(NOTES[g]), ...Object.keys(SHARE[g] || {})]), grade = +g.slice(-1), names = new Set(), lens = [];
  for (const [k, n] of Object.entries(NOTES[g])){ const at = g + '.' + k;
    for (const f of ['name', 'big', 'words', 'rules', 'pic', 'cap', 'ex', 'ex2', 'watch', 'tip', 'life', 'test', 'links', 'quick']) if (!n[f] || !n[f].length && !n[f].q) say(at, 'no ' + f);
    if (n.words.length !== 6) say(at, n.words.length + ' words to know'); if (n.rules.length !== 5) say(at, n.rules.length + ' rules');
    if (n.quick.length !== 5 || !/^Challenge: /.test(n.quick[4][0])) say(at, 'quick check needs five questions, the last a challenge');
    for (const x of [n.ex, n.ex2]) if (x.steps.length < 3 || !x.a) say(at, 'an example needs three steps and an answer'); if (!/^Test style\. /.test(n.ex2.q)) say(at, 'the second example is not marked "Test style."');
    for (const l of n.links) if (!all.has(l) || l === k) say(at, 'link ' + l); if (names.has(n.name)) say(at, 'the name is used twice'); names.add(n.name);
    if (wide(n.pic)) say(at, 'the words do not fit the box: ' + wide(n.pic));
    const t = [n.name, n.big, ...n.words.flat(), ...n.rules, n.pic.replace(/<[^>]+>/g, ' | '), n.cap, n.ex.q, ...n.ex.steps, n.ex.a, n.ex2.q, ...n.ex2.steps, n.ex2.a, n.watch, n.tip, n.life, n.test, ...n.quick.flat()];
    for (const s of t){ if (/[—]|undefined|\bmy students\b|\bteachers? (wrote|made)\b/i.test(s)) say(at, s.slice(0, 90)); }
    for (const s of [n.big, ...n.rules, n.watch, n.tip, n.life, n.test].join(' ').split(/(?<=[.!?])["']?\s+/)){ const w = s.split(/\s+/).length; lens.push(w); if (w > (AVG[grade] || 26) * 1.75) say(at, `${w} words: ${s.slice(0, 100)}`); }
    if (!/\byou(r|rs)?\b/i.test(n.big + n.life)) say(at, 'does not speak to the reader'); }
  const avg = lens.reduce((a, b) => a + b, 0) / (lens.length || 1); console.log(`${g}: ${Object.keys(NOTES[g]).length} written, ${Object.keys(SHARE[g] || {}).length} shared, ${avg.toFixed(1)} words a sentence`); }
console.log(bad ? bad + ' to fix' : 'all good'); process.exitCode = bad ? 1 : 0;
