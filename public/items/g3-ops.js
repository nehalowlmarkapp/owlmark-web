/* Owlmark Grade 3 math: "which operation?" and two-step story problems, plus data tables with
   4-digit numbers. Added 2026-12-16 after Nick shared school worksheets as a reference for the KINDS
   of problems kids meet (rest-then-multiply, groups plus extra, two kinds of items, tables).
   All stories, numbers and wording are original Owlmark content, not copied from any worksheet or test.
   Numbers come from a fixed seed so question ids stay the same on every device (seen-question sync). */
{
const b = window.OWL_BANK['3'];
let s = 20261216;
const R = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, z) => a + Math.floor(R() * (z - a + 1)), pick = a => a[Math.floor(R() * a.length)];
const N = n => n.toLocaleString('en-US');
const NAMES = ['Ava', 'Leo', 'Maya', 'Omar', 'Zoe', 'Ravi', 'Lena', 'Theo', 'Nia', 'Sam', 'Ivy', 'Jon', 'Rosa', 'Eli', 'Kai', 'Mila'];
let k = 0;
const out = [];
const E = (code, diff, stem, answer, unit, why, x = {}) => out.push({ id: 'g3ops-' + (++k), cat: 'add', type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const M = (code, diff, stem, choices, why, x = {}) => { // choices[0] is right; place it at a rotating spot
  const at = k % choices.length, c = choices.slice(1); c.splice(at, 0, choices[0]);
  out.push({ id: 'g3ops-' + (++k), cat: 'add', type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices: c, answer: at, why, ...x });
};
const TWO = 'MA.3.AR.1.2';

// 1. Some are done; each one left takes the same time. (rest, then multiply)
const REST = [
  ['paint', 'rooms', 'room', 'hours'], ['paint', 'fence boards', 'board', 'minutes'], ['wrap', 'gifts', 'gift', 'minutes'],
  ['build', 'birdhouses', 'birdhouse', 'hours'], ['fold', 'paper cranes', 'crane', 'minutes'], ['wash', 'cars', 'car', 'minutes'],
  ['sew', 'patches', 'patch', 'minutes'], ['decorate', 'cupcakes', 'cupcake', 'minutes']];
for (let i = 0; i < 16; i++){
  const [v, th, one, u] = REST[i % REST.length], nm = pick(NAMES), left = ri(3, 9), done = ri(2, 9), t = left + done, e = u === 'hours' ? ri(2, 5) : pick([3, 4, 5, 6, 8, 10]);
  E(TWO, i < 8 ? 2 : 3, `${nm} needs to ${v} ${t} ${th}. ${nm} has already finished ${done} of them. Each ${one} takes ${e} ${u}. How many ${u} will it take to ${v} the rest?`, left * e, u,
    `Step 1: find how many ${th} are left: ${t} − ${done} = ${left} ${th}.\nStep 2: each ${one} takes ${e} ${u}, so multiply: ${left} × ${e} = ${left * e} ${u}.\nWhy subtract first? Only the ${th} that are left still need time. The ${done} finished ones are already done.`);
}
// 2. Equal groups, plus some extra.
const GRP = [['trays', 'muffins'], ['bags', 'oranges'], ['boxes', 'crayons'], ['shelves', 'books'], ['vases', 'flowers'], ['jars', 'buttons'], ['packs', 'stickers'], ['rows', 'chairs']];
for (let i = 0; i < 16; i++){
  const [g, th] = GRP[i % GRP.length], nm = pick(NAMES), a = ri(3, 9), e = ri(4, 9), x = ri(3, 15);
  E(TWO, i < 8 ? 2 : 3, `${nm} has ${a} ${g} with ${e} ${th} in each. ${nm} also has ${x} loose ${th}. How many ${th} does ${nm} have in all?`, a * e + x, th,
    `Step 1: find the ${th} in the ${g}. ${a} ${g} of ${e} is equal groups, so multiply: ${a} × ${e} = ${a * e} ${th}.\nStep 2: add the loose ones: ${a * e} + ${x} = ${a * e + x} ${th}.\nWhy multiply first? The ${g} are equal groups. The loose ${th} are not in a group, so they are added at the end.`);
}
// 3. Start amount, then the same amount earned several times.
const EARN = [['tickets', 'played', 'games', 'game'], ['points', 'finished', 'levels', 'level'], ['stars', 'did', 'chores', 'chore'],
  ['coins', 'solved', 'puzzles', 'puzzle'], ['stickers', 'read', 'books', 'book'], ['beads', 'went to', 'craft classes', 'class']];
for (let i = 0; i < 14; i++){
  const [th, vb, evs, ev] = EARN[i % EARN.length], nm = pick(NAMES), st = ri(4, 30), times = ri(3, 9), e = ri(2, 9);
  E(TWO, i < 7 ? 2 : 3, `${nm} had ${st} ${th}. Then ${nm} ${vb} ${times} ${evs} and got ${e} ${th} for each ${ev}. How many ${th} does ${nm} have now?`, st + times * e, th,
    `Step 1: find the new ${th}. ${times} ${evs} with ${e} ${th} each is equal groups, so multiply: ${times} × ${e} = ${times * e} ${th}.\nStep 2: add them to what ${nm} had at the start: ${st} + ${times * e} = ${st + times * e} ${th}.\nWhy not add ${st} + ${e} + ${times}? ${nm} got ${e} ${th} ${times} separate times, so that part is ${times} × ${e}.`);
}
// 4. Two kinds of items, each with its own amount.
const KINDS = [ // unit, item, items, other item, other items
  ['ounces of cheese', 'sandwich', 'sandwiches', 'salad', 'salads'], ['cups of flour', 'loaf of bread', 'loaves of bread', 'tray of cookies', 'trays of cookies'],
  ['feet of ribbon', 'gift box', 'gift boxes', 'bow', 'bows'], ['dollars', 'notebook', 'notebooks', 'pen', 'pens'],
  ['minutes', 'math page', 'math pages', 'reading page', 'reading pages'], ['grams of clay', 'pot', 'pots', 'cup', 'cups']];
for (let i = 0; i < 14; i++){
  const [u, p, ps, q, qs] = KINDS[i % KINDS.length], nm = pick(NAMES), pa = ri(2, 9), qa = ri(2, 6), pn = ri(2, 8), qn = ri(1, 6);
  const cost = u === 'dollars', stem = cost
    ? `A ${p} costs $${pa}, and a ${q} costs $${qa}. ${nm} buys ${pn} ${ps} and ${qn} ${qn > 1 ? qs : q}. How many dollars does ${nm} spend?`
    : `It takes ${pa} ${u} for each ${p} and ${qa} ${u} for each ${q}. ${nm} ${u === "minutes" ? "does" : "makes"} ${pn} ${ps} and ${qn} ${qn > 1 ? qs : q}. How many ${u} does ${nm} need in all?`;
  E(TWO, i < 7 ? 2 : 3, stem, pa * pn + qa * qn, u,
    `Step 1: find the ${u} for the ${ps}: ${pn} × ${pa} = ${pn * pa} ${u}.\nStep 2: find the ${u} for the ${qs}: ${qn} × ${qa} = ${qn * qa} ${u}.\nStep 3: add the two parts: ${pn * pa} + ${qn * qa} = ${pa * pn + qa * qn} ${u}.\nWhy work out each kind on its own? Each kind has its own amount, so each needs its own multiplication.`);
}
// 5. Equal groups, then some whole groups are given away.
for (let i = 0; i < 10; i++){
  const [g, th] = GRP[(i + 3) % GRP.length], nm = pick(NAMES), a = ri(6, 12), away = ri(2, a - 2), e = ri(3, 9);
  E(TWO, 3, `${nm} had ${a} ${g} of ${th}, with ${e} ${th} in each. ${nm} gave ${away} of the ${g} to a friend. How many ${th} does ${nm} have left?`, (a - away) * e, th,
    `Step 1: find how many ${g} are left: ${a} − ${away} = ${a - away} ${g}.\nStep 2: each has ${e} ${th}, so multiply: ${a - away} × ${e} = ${(a - away) * e} ${th}.\nAnother way: all the ${th} were ${a} × ${e} = ${a * e}. The ${g} given away held ${away} × ${e} = ${away * e}. ${a * e} − ${away * e} = ${(a - away) * e}. Both ways give the same answer.`);
}
// 6. Equal groups, then some are used.
for (let i = 0; i < 10; i++){
  const [g, th] = GRP[(i + 5) % GRP.length], a = ri(3, 9), e = ri(4, 9), used = ri(2, a * e - 3), nm = pick(NAMES);
  E(TWO, 2, `There are ${a} ${g} with ${e} ${th} in each. ${nm} uses ${used} of the ${th}. How many ${th} are left?`, a * e - used, th,
    `Step 1: find all the ${th}: ${a} × ${e} = ${a * e} ${th}.\nStep 2: ${used} were used, so subtract: ${a * e} − ${used} = ${a * e - used} ${th}.\nWhy this order? You need the whole amount before you can take some away.`);
}
// 7. Put two amounts together, then share equally.
for (let i = 0; i < 8; i++){
  const [, th] = GRP[i % GRP.length], g = ri(2, 6), each = ri(3, 9), tot = g * each, a = ri(Math.ceil(tot / 3), tot - 2), bb = tot - a, n1 = pick(NAMES), n2 = pick(NAMES.filter(x => x !== n1));
  E(TWO, 3, `${n1} has ${a} ${th} and ${n2} has ${bb} ${th}. They put them together and share them equally into ${g} baskets. How many ${th} go in each basket?`, each, th,
    `Step 1: put the ${th} together: ${a} + ${bb} = ${tot} ${th}.\nStep 2: share equally into ${g} baskets, so divide: ${tot} ÷ ${g} = ${each} ${th}.\nCheck: ${g} × ${each} = ${tot}.`);
}
// 8. What's the operation? Pick the equation that matches a one-step story.
const OPS = [ // each gives [story, first number, second number, operation, why]
  (a, e, nm) => [`${nm} has ${a * e} marbles and puts ${e} marbles in each cup. How many cups does ${nm} fill?`, a * e, e, '÷', 'Putting the same number in each cup makes equal groups from a total, so divide.'],
  (a, e, nm) => [`${nm} pours ${e} spoons of water into each of ${a} small cups. How many spoons of water is that in all?`, a, e, '×', 'The same amount goes into each cup: equal groups, so multiply.'],
  (a, e, nm) => { const x = a * 371 + 2000, y = e * 213 + 900; return [`${nm} scored ${N(x)} points, and a friend scored ${N(y)} points. How many more points did ${nm} score?`, x, y, '−', '"How many more" compares two amounts, so subtract.']; },
  (a, e, nm) => { const x = a * 231 + 1200, y = e * 317 + 850; return [`One library shelf has ${N(x)} pages of comics, and another has ${N(y)} pages. How many pages are on the two shelves together?`, x, y, '+', '"Together" means join the two amounts, so add.']; },
  (a, e, nm) => [`${nm} has ${a * e} stickers and shares them equally among ${a} friends. How many stickers does each friend get?`, a * e, a, '÷', 'Sharing equally means divide.'],
  (a, e, nm) => [`A bus has ${a} rows with ${e} seats in each row. How many seats are on the bus?`, a, e, '×', 'Rows with the same number of seats are equal groups, so multiply.'],
  (a, e, nm) => { const x = a * 120 + 500, y = e * 90 + 100; return [`${nm} had ${N(x)} beads and used ${N(y)} of them. How many beads are left?`, x, y, '−', 'Using some up takes them away, so subtract.']; }];
for (let i = 0; i < 21; i++){
  const [stem, x, y, op, why] = OPS[i % OPS.length](ri(3, 9), ri(2, 9), pick(NAMES));
  const eq = o => `${N(x)} ${o} ${N(y)} = ?`, right = eq(op), wrong = ['+', '−', '×', '÷'].filter(o => o !== op).map(eq);
  M(TWO, 1, `${stem} Which equation solves the problem?`, [right, ...wrong],
    `Step 1: ask what happens in the story. Are things joined (add), taken away or compared (subtract), put in equal groups (multiply), or shared equally (divide)?\nStep 2: ${why}\nSo the equation is ${right.replace(' = ?', '')}.\nWhy does the operation matter? The same two numbers give a different answer with each operation, so the story decides.`);
}
// 9. Data tables with 4-digit numbers: total of two rows, or difference between two rows.
const TBL = [['Team', 'Points', ['Owls', 'Foxes', 'Bears', 'Hawks']], ['Section', 'Books', ['Animals', 'Space', 'Sports', 'History']],
  ['Grade', 'Cans collected', ['Grade 2', 'Grade 3', 'Grade 4', 'Grade 5']], ['Day', 'Visitors', ['Friday', 'Saturday', 'Sunday', 'Monday']],
  ['Farm', 'Apples picked', ['Hill Farm', 'Creek Farm', 'Pine Farm', 'Oak Farm']]];
const noBorrow = (a, c) => { let r = 0, p = 1; while (a || c){ r += Math.abs(a % 10 - c % 10) * p; a = Math.floor(a / 10); c = Math.floor(c / 10); p *= 10; } return r; };
for (let i = 0; i < 20; i++){
  const [h1, h2, rows] = TBL[i % TBL.length], vals = rows.map(() => ri(1200, 6900)), [p, q] = [i % 4, (i + 1 + (i % 3)) % 4], unit = h2.toLowerCase().replace(/ collected| picked/, '');
  const fig = { k: 'tbl', h: [h1, h2], rows: rows.map((r, j) => [r, N(vals[j])]) };
  if (i % 2 === 0){
    const [hi, lo] = vals[p] >= vals[q] ? [p, q] : [q, p], d = vals[hi] - vals[lo], nb = noBorrow(vals[hi], vals[lo]);
    const ds = [...new Set([d, vals[hi] + vals[lo], nb !== d ? nb : d + 100, d + 1000 <= 9999 ? d + 1000 : d - 100, d + 10])].filter(v => v !== d).slice(0, 3);
    M('MA.3.NSO.2.1', 2, `The table shows ${h2.toLowerCase()} for each ${h1.toLowerCase()}. How many more ${unit} does ${rows[hi]} have than ${rows[lo]}?`, [N(d), ...ds.map(N)],
      `Step 1: "How many more" compares two amounts, so subtract: ${rows[hi]} − ${rows[lo]}.\nStep 2: read the two rows: ${N(vals[hi])} and ${N(vals[lo])}.\nStep 3: subtract place by place, regrouping when the top digit is smaller: ${N(vals[hi])} − ${N(vals[lo])} = ${N(d)}.\nCheck by adding back: ${N(d)} + ${N(vals[lo])} = ${N(vals[hi])}.`, { fig });
  } else {
    const t = vals[p] + vals[q], ds = [...new Set([t - 1000, t + 100, Math.abs(vals[p] - vals[q]), t - 10])].filter(v => v !== t && v > 0).slice(0, 3);
    M('MA.3.NSO.2.1', 2, `The table shows ${h2.toLowerCase()} for each ${h1.toLowerCase()}. What is the total for ${rows[p]} and ${rows[q]}?`, [N(t), ...ds.map(N)],
      `Step 1: "Total" means put the amounts together, so add: ${rows[p]} + ${rows[q]}.\nStep 2: read the two rows: ${N(vals[p])} and ${N(vals[q])}.\nStep 3: add place by place, carrying when a place makes 10 or more: ${N(vals[p])} + ${N(vals[q])} = ${N(t)}.\nWhy check the rows twice? It is easy to read the number from the wrong row.`, { fig });
  }
}
b.items.push(...out);
}
// Two-column data table figure (rows of label + value).
{ const F = window.OWL_FIGS = window.OWL_FIGS || {};
  // Tables whose cells hold sentences (social studies and science source sets) are left-aligned (class txt).
  // A column of words (most cells without a digit) is left-aligned too; numbers stay on the right.
  // (The build copies this function alone, so it must not use helpers from outside.)
  F.tbl = (f, { esc }) => { const need = f.h.reduce((t, x, i) => t + Math.max(...[x, ...f.rows.map(r => r[i])].map(v => Math.max(...String(v == null ? '' : v).split(/\s+/).map(y => y.length)))), 0), m = f.h.length, wd = need * 9.9 + m * 15 > 298 ? (need * 7.9 + m * 12 > 308 ? ' w2' : ' w1') : ''; /* long words: smaller type on a phone, so that no column is cut off */
  return `<table class="sl tbl${wd}${f.txt || f.rows.some(r => r.slice(1).some(x => String(x).length > 30)) ? ' txt' : ''}">${f.title ? `<caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">${esc(f.title)}</caption>` : ''}<thead><tr>${f.h.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${f.rows.map(r => `<tr>${r.map((x, i) => `<td${i && f.rows.filter(q => !/\d/.test(String(q[i]))).length > f.rows.length / 2 ? ' style="text-align:left"' : ''}>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }; }
