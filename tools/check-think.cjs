/* Checks the hand-written thinking questions (public/items/*-think.js): four or more different choices, no repeated question, numbered steps
   and a "why" line, a first step that does not give the answer away, the answer stated in the explanation, and every plain sum in it
   worked out again. Some flags are false alarms (a claim that is wrong on purpose, a sum read from the middle): look at each one.
   Usage: node tools/check-think.cjs [part of a file name] */
const fs = require('fs'), path = require('path'), vm = require('vm'), PUB = path.join(__dirname, '../public');
const files = [...fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').matchAll(/<script src="(items\/[^"]+)"><\/script>/g)].map(m => m[1]);
const w = { console: { log() {}, warn() {}, error() {}, info() {} }, document: { createElement: () => ({ style: {} }), addEventListener() {} } }; w.window = w; vm.createContext(w);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), w, { filename: f });
// A file that is not on the page yet can be checked before it is linked.
const want = process.argv[2] || ''; for (const f of fs.readdirSync(path.join(PUB, 'items'))) if (/-think\w*\.js$/.test(f) && f.includes(want) && !files.includes('items/' + f)) vm.runInContext(fs.readFileSync(path.join(PUB, 'items', f), 'utf8'), w, { filename: f });
let n = 0, bad = 0; const say = (i, m) => { bad++; console.log(i.id, m); }, esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), bare = s => String(s).replace(/,(?=\d{3})/g, '').replace(/\$/g, '');
const grade = (want.match(/^g?([K1-8]|k)/) || [])[1];
for (const [k, b] of Object.entries(w.OWL_BANK)) { if (grade && !k.endsWith(grade.toUpperCase())) continue; const stems = new Set();
  for (const i of b.items) { if (!i.think) continue; n++;
    const lists = i.type === 'ebsr' ? i.parts.map(p => p.choices) : i.type === 'entry' ? [] : i.choices ? [i.choices] : [];
    for (const ch of lists) { if (ch.length < 4) say(i, 'has only ' + ch.length + ' choices'); if (new Set(ch).size !== ch.length) say(i, 'has the same choice twice'); }
    const st = i.stem + (i.fig ? JSON.stringify(i.fig) : '') + (i.psg || ''); if (stems.has(st)) say(i, 'repeats a question'); stems.add(st);
    const why = String(i.why || ''); if (!/^Step 1: /.test(why)) say(i, 'has no Step 1'); if (!/\n(Why|What|How|Who|When|Where|Is|Does|Did|Can)[^\n]*\?/.test(why)) say(i, 'has no "why" line');
    const s1 = bare(why.split('\n')[0].slice(8)), ans = i.type === 'entry' ? bare(i.answer) : i.type === 'mc' && i.choices ? bare(i.choices[i.answer]) : null;
    if (i.type === 'multi' && (new Set(i.answer).size !== i.answer.length || i.answer.some(a => !i.choices[a]) || i.choices.length % 2 === 0)) say(i, 'select-all choices or answers are off');
    if (ans && ans.length < 40 && !bare(i.stem).includes(ans) && new RegExp('(^|[^\\w./])' + esc(ans) + '($|[^\\w/])').test(s1)) say(i, 'Step 1 gives away ' + ans);
    if (i.type === 'entry' && !bare(why).replace(/−/g, '-').includes(bare(i.answer))) say(i, 'explanation does not state ' + i.answer);
    if (/—|–/.test(i.stem + why)) say(i, 'has a dash');
    for (const m of bare(why).matchAll(/(?<![\d/.×÷+−*^²³(] ?)(?<![\d)%a-z²³] [×÷+−] )((?:\d+(?:\.\d+)?)(?: [×÷+−] \d+(?:\.\d+)?)+) = (−?\d+(?:\.\d+)?)(?![\d/%a-z²³]| \d+\/| [×÷+−R])/g)) { const v = eval(m[1].replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')); if (Math.abs(v - +m[2].replace('−', '-')) > 1e-6) say(i, 'check: ' + m[0]); }
  } }
console.log(n, 'thinking questions,', bad, 'flags');
