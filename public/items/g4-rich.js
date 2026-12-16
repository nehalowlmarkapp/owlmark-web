/* Owlmark Grade 4 math: richer, multi-step, real-life questions for every Grade 4 topic.
   Added 2026-12-16 after Nick asked for classwork-level rigor ("too simplistic and basic").
   Every story, number and wording here is original Owlmark content. Fixed seed keeps ids stable.
   Explanations are numbered "Step N:" lines so the hint can show step 1 only. */
{
const G = '4', b = window.OWL_BANK[G];
let s = 41216;
const R = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, z) => a + Math.floor(R() * (z - a + 1)), pick = a => a[Math.floor(R() * a.length)];
const N = n => typeof n === 'number' ? n.toLocaleString('en-US', { maximumFractionDigits: 3 }) : n;
const $ = n => '$' + n.toFixed(2);
const NM = ['Ava', 'Leo', 'Maya', 'Omar', 'Zoe', 'Ravi', 'Lena', 'Theo', 'Nia', 'Sam', 'Ivy', 'Jon', 'Rosa', 'Eli', 'Kai', 'Mila', 'Ana', 'Ben'];
const two = () => { const a = pick(NM); return [a, pick(NM.filter(x => x !== a))]; };
let k = 0; const out = [];
const cat = code => /^MA\.4\.(NSO\.1\.[1-4]|NSO\.2\.[1-5]|AR\.1\.1|AR\.2|AR\.3)/.test(code) ? 'whole' : /FR|AR\.1\.[23]|NSO\.2\.6|NSO\.2\.7|NSO\.1\.5|M\.2\.2/.test(code) ? 'fd' : 'geo';
const CATS = Object.keys(window.OWL_BANK[G].cats || {}); const fixCat = c => CATS.length && !CATS.includes(c) ? CATS[0] : c;
const E = (code, diff, stem, answer, unit, why, x = {}) => out.push({ id: 'g4r-' + (++k), cat: fixCat(cat(code)), type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const M = (code, diff, stem, right, wrongs, why, x = {}) => {
  const fv = v => { const m = /^(\d+)\/(\d+)$/.exec(String(v)); return m ? +m[1] / +m[2] : null; };
  const seen = new Set([String(N(right))]), ws = [];
  for (const w of wrongs) { const v = String(N(w)); if (fv(v) != null && fv(v) === fv(right)) continue; if (!seen.has(v) && !(typeof w === 'number' && w < 0)) { seen.add(v); ws.push(v); } }
  for (let d = 1; ws.length < 3 && d < 50; d++) for (const v of typeof right === 'number' ? [right + 10 * d, right - d] : []) { if (ws.length < 3 && v >= 0 && !seen.has(String(N(v)))) { seen.add(String(N(v))); ws.push(String(N(v))); } }
  if (ws.length < 3) return;
  const at = k % 4, c = ws.slice(0, 3); c.splice(at, 0, String(N(right)));
  out.push({ id: 'g4r-' + (++k), cat: fixCat(cat(code)), type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices: c, answer: at, why, ...x });
};

/* Place value to 1,000,000 */
for (let i = 0; i < 10; i++){
  const a = ri(2, 9), bb = ri(1, 9), c = ri(10, 19), n = a * 100000 + bb * 10000 + c * 100;
  E('MA.4.NSO.1.2', 3, `A stadium sold tickets for a season of games. The total was ${a} hundred thousands, ${bb} ten thousand${bb > 1 ? "s" : ""} and ${c} hundreds. How many tickets were sold? Write the number.`, n, 'tickets',
    `Step 1: find what each part is worth: ${a} hundred thousands = ${N(a * 100000)}, ${bb} ten thousand${bb > 1 ? "s" : ""} = ${N(bb * 10000)}, ${c} hundreds = ${N(c * 100)}.\nStep 2: add the parts: ${N(a * 100000)} + ${N(bb * 10000)} + ${N(c * 100)} = ${N(n)}.\nBe careful: ${c} hundreds is more than 9 hundreds, so it makes ${Math.floor(c / 10)} thousand and ${c % 10} hundreds.`);
}
for (let i = 0; i < 8; i++){
  const d = ri(2, 9), big = d * 10000 + ri(0, 9) * 1000 + d * 100 + ri(0, 9) * 10 + ri(0, 9);
  M('MA.4.NSO.1.1', 2, `A town library has ${N(big)} books. In this number, how many times greater is the value of the ${d} in the ten thousands place than the value of the ${d} in the hundreds place?`, 100, [10, 1000, 10000],
    `Step 1: the ${d} in the ten thousands place is worth ${N(d * 10000)}.\nStep 2: the ${d} in the hundreds place is worth ${N(d * 100)}.\nStep 3: ${N(d * 10000)} ÷ ${N(d * 100)} = 100. Each place to the left is 10 times greater, and the ten thousands place is 2 places to the left of the hundreds place: 10 × 10 = 100.`);
}
/* Comparing and rounding */
const CITY = ['Cedar Falls', 'Mapleton', 'Oak Ridge', 'Pine Bay'];
for (let i = 0; i < 10; i++){
  const base = ri(3, 8) * 100000 + ri(1, 9) * 10000, vals = [base + ri(1000, 9999), base + ri(100, 999) * 10, base - ri(1, 9) * 1000 + 999, base + ri(10, 99) * 100].map(v => Math.round(v)).map(v => [R(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  if (new Set(vals).size < 4) continue;
  const order = vals.map((v, j) => [v, CITY[j]]).sort((x, y) => x[0] - y[0]), right = order.map(x => x[1]).join(', ');
  M('MA.4.NSO.1.3', 3, `The table shows the populations of four cities. Which list orders the cities from least to greatest population?`, right,
    [order.slice().reverse().map(x => x[1]).join(', '), CITY.join(', '), [order[1], order[0], order[2], order[3]].map(x => x[1]).join(', ')],
    `Step 1: all four numbers have ${Math.floor(base / 100000)} hundred thousands. Compare the ten thousands, then thousands, then hundreds.\nStep 2: in order from least to greatest: ${order.map(x => N(x[0])).join(' < ')}.\nStep 3: so the cities are ${right}.`,
    { fig: { k: 'tbl', h: ['City', 'Population'], rows: CITY.map((c, j) => [c, N(vals[j])]) } });
}
for (let i = 0; i < 10; i++){
  const n = ri(1200, 9800), to = pick([100, 1000]), r = Math.round(n / to) * to, place = to === 100 ? 'hundred' : 'thousand';
  E('MA.4.NSO.1.4', 2, `A school counted ${N(n)} books in its library. For the newsletter, the principal rounds the number to the nearest ${place}. What number goes in the newsletter?`, r, 'books',
    `Step 1: to round to the nearest ${place}, look at the digit just to the right of the ${place}s place: ${Math.floor(n / (to / 10)) % 10}.\nStep 2: ${N(n)} is between ${N(Math.floor(n / to) * to)} and ${N(Math.floor(n / to) * to + to)}. The digit ${Math.floor(n / (to / 10)) % 10} is ${Math.floor(n / (to / 10)) % 10 >= 5 ? '5 or more, so round up' : 'less than 5, so round down'}.\nStep 3: the newsletter shows ${N(r)}.`);
}
/* Facts in context */
for (let i = 0; i < 8; i++){
  const a = ri(6, 9), bb = ri(6, 9), c = ri(3, 9), n = pick(NM);
  E('MA.4.NSO.2.1', 2, `${n} sets up ${a} tables with ${bb} chairs at each table. ${c} chairs are broken and taken away. How many chairs are left?`, a * bb - c, 'chairs',
    `Step 1: equal groups, so multiply: ${a} × ${bb} = ${a * bb} chairs.\nStep 2: take away the broken chairs: ${a * bb} − ${c} = ${a * bb - c} chairs.`);
}
/* Multi-digit multiplication */
const BUY = [['school', 'buses', 'seats'], ['bakery', 'trays', 'rolls'], ['farm', 'crates', 'apples'], ['store', 'boxes', 'pencils'], ['theater', 'rows', 'seats']];
for (let i = 0; i < 12; i++){
  const [pl, g, th] = BUY[i % BUY.length], a = ri(12, 48), e = ri(14, 36), x = ri(20, 90);
  E('MA.4.NSO.2.2', 3, `A ${pl} has ${a} ${g} with ${e} ${th} in each. It also has ${x} extra ${th}. How many ${th} does the ${pl} have in all?`, a * e + x, th,
    `Step 1: multiply the equal groups: ${a} × ${e}. Break it apart: ${a} × ${Math.floor(e / 10) * 10} = ${N(a * Math.floor(e / 10) * 10)} and ${a} × ${e % 10} = ${N(a * (e % 10))}.\nStep 2: add the partial products: ${N(a * Math.floor(e / 10) * 10)} + ${N(a * (e % 10))} = ${N(a * e)}.\nStep 3: add the extra ${th}: ${N(a * e)} + ${x} = ${N(a * e + x)} ${th}.`);
}
for (let i = 0; i < 8; i++){
  const p = ri(12, 29), q = ri(11, 25), c1 = ri(14, 35), c2 = ri(12, 30), [n1, n2] = two();
  if (p * c1 === q * c2) continue;
  const [hi, lo] = p * c1 > q * c2 ? [[n1, p, c1], [n2, q, c2]] : [[n2, q, c2], [n1, p, c1]];
  E('MA.4.NSO.2.3', 3, `${n1} sold ${p} boxes of cookies with ${c1} cookies in each box. ${n2} sold ${q} boxes with ${c2} cookies in each box. How many more cookies did ${hi[0]} sell than ${lo[0]}?`, hi[1] * hi[2] - lo[1] * lo[2], 'cookies',
    `Step 1: ${n1}: ${p} × ${c1} = ${N(p * c1)} cookies.\nStep 2: ${n2}: ${q} × ${c2} = ${N(q * c2)} cookies.\nStep 3: compare by subtracting: ${N(hi[1] * hi[2])} − ${N(lo[1] * lo[2])} = ${N(hi[1] * hi[2] - lo[1] * lo[2])} cookies.`);
}
/* Division with remainders: interpret */
const REM = [
  [(t, p) => `${N(t)} students are going on a field trip. Each van has seats for ${p} students. How many vans are needed so every student gets a seat?`, 'students', 'student', 'vans', 'van', 'up'],
  [(t, p) => `A farm collected ${N(t)} eggs. Each carton holds ${p} eggs. How many cartons can be filled completely?`, 'eggs', 'egg', 'cartons', 'carton', 'full'],
  [(t, p, n) => `${n} has ${N(t)} photos. Each album page holds ${p} photos. How many album pages can ${n} fill completely?`, 'photos', 'photo', 'album pages', 'album page', 'full'],
  [(t, p) => `A library is packing ${N(t)} books. Each box holds ${p} books. How many boxes are needed to pack all the books?`, 'books', 'book', 'boxes', 'box', 'up']];
for (let i = 0; i < 16; i++){
  const [stem, th, th1, g, g1, mode] = REM[i % REM.length], per = pick([6, 8, 9, 12, 7]), q = ri(12, 60), r = ri(1, per - 1), tot = q * per + r;
  const left = r === 1 ? `1 ${th1} is` : `${r} ${th} are`;
  if (mode === 'up') E('MA.4.AR.1.1', 3, stem(tot, per, pick(NM)), q + 1, g,
    `Step 1: divide: ${N(tot)} ÷ ${per} = ${q} R${r}.\nStep 2: ${q} ${g} are full, and ${left} still left over.\nStep 3: the leftover ${r === 1 ? th1 : th} need${r === 1 ? 's' : ''} one more ${g1}: ${q} + 1 = ${q + 1} ${g}.\nBe careful: the remainder tells you to round up here, because no one can be left out.`);
  else E('MA.4.AR.1.1', 3, stem(tot, per, pick(NM)), q, g,
    `Step 1: divide: ${N(tot)} ÷ ${per} = ${q} R${r}.\nStep 2: the ${left.replace(/ (is|are)$/, '')} left over ${r === 1 ? 'is' : 'are'} not enough to fill another ${g1}.\nStep 3: so ${q} ${g} are filled completely.\nBe careful: here the remainder is dropped, because the question asks for full ones only.`);
}
/* 4-digit by 1-digit division in context */
for (let i = 0; i < 10; i++){
  const d = ri(3, 9), q = ri(120, 999), tot = q * d, n = pick(NM);
  E('MA.4.NSO.2.4', 3, `A school raised $${N(tot)} at a fun run. The money is shared equally among ${d} classrooms. How many dollars does each classroom get?`, q, 'dollars',
    `Step 1: shared equally means divide: ${N(tot)} ÷ ${d}.\nStep 2: divide place by place, starting with the biggest place you can.\nStep 3: ${N(tot)} ÷ ${d} = ${q}.\nCheck: ${q} × ${d} = ${N(tot)}.`);
}
/* Estimating in context */
for (let i = 0; i < 10; i++){
  const a = ri(21, 89), e = ri(210, 890), ra = Math.round(a / 10) * 10, re = Math.round(e / 100) * 100, budget = ra * re + pick([-1, 1]) * ri(1, 3) * 1000;
  M('MA.4.NSO.2.5', 3, `A school orders ${a} boxes of paper. Each box has ${e} sheets. Estimate the number of sheets by rounding ${a} to the nearest ten and ${e} to the nearest hundred. Which is the best estimate?`, ra * re,
    [ra * re * 10, (ra + 10) * re, ra + re, Math.round(a * e / 1000) * 1000 === ra * re ? ra * re + 2000 : Math.round(a * e / 1000) * 1000],
    `Step 1: round: ${a} → ${ra}, and ${e} → ${re}.\nStep 2: multiply the rounded numbers: ${ra} × ${re}. Think ${ra / 10} × ${re / 100} = ${ra / 10 * re / 100}, then add 3 zeros.\nStep 3: the estimate is ${N(ra * re)} sheets.`);
}
/* Equations and unknowns */
for (let i = 0; i < 10; i++){
  const n = pick(NM), packs = ri(3, 9), per = ri(6, 12), extra = ri(4, 20), tot = packs * per + extra;
  M('MA.4.AR.2.2', 3, `${n} has ${tot} stickers. ${n} puts them into ${packs} packs with the same number in each pack and has ${extra} stickers left over. Which equation can be used to find p, the number of stickers in each pack?`,
    `${packs} × p + ${extra} = ${tot}`, [`${packs} + p + ${extra} = ${tot}`, `${packs} × ${extra} + p = ${tot}`, `p − ${packs} = ${tot} + ${extra}`],
    `Step 1: think about the story: the stickers go into equal packs, and some are left over.\nStep 2: the packs are equal groups: ${packs} packs of p stickers is ${packs} × p. The ${extra} left over are added on: ${packs} × p + ${extra}.\nStep 3: altogether that is ${tot}, so ${packs} × p + ${extra} = ${tot}. (p = ${per}, because ${packs} × ${per} + ${extra} = ${tot}.)`);
}
/* Factors in context */
for (let i = 0; i < 10; i++){
  const n = pick([24, 30, 36, 40, 48, 60, 72]), pairs = []; for (let a = 2; a * a <= n; a++) if (n % a === 0) pairs.push(a);
  E('MA.4.AR.3.1', 3, `A band has ${n} players. They want to march in rows with the same number of players in each row, with at least 2 rows and at least 2 players in each row. How many different numbers of rows can they choose?`, (() => { let c = 0; for (let a = 2; a <= n / 2; a++) if (n % a === 0) c++; return c; })(), 'choices',
    `Step 1: every row has the same number of players, so the number of rows must be a factor of ${n}.\nStep 2: list the factor pairs of ${n}: ${(() => { const p = []; for (let a = 1; a * a <= n; a++) if (n % a === 0) p.push(`${a} × ${n / a}`); return p.join(', '); })()}.\nStep 3: leave out 1 row and rows of 1 player (1 and ${n}).\nStep 4: count the factors that are left: ${(() => { const f = []; for (let a = 2; a <= n / 2; a++) if (n % a === 0) f.push(a); return f.join(', ') + ` (${f.length} choices)`; })()}.`);
}
/* Patterns */
for (let i = 0; i < 10; i++){
  const st = ri(2, 6), mult = pick([2, 3]), add = ri(1, 4), wk = 5, seq = [st]; for (let j = 1; j < wk; j++) seq.push(seq[j - 1] * mult + add);
  E('MA.4.AR.3.2', 3, `A plant shop uses this rule each week: multiply last week's number of plants by ${mult}, then add ${add}. In week 1 there are ${st} plants. How many plants are there in week ${wk}?`, seq[wk - 1], 'plants',
    `Step 1: week 2: ${st} × ${mult} + ${add} = ${seq[1]}.\nStep 2: week 3: ${seq[1]} × ${mult} + ${add} = ${seq[2]}. Week 4: ${seq[2]} × ${mult} + ${add} = ${seq[3]}.\nStep 3: week 5: ${seq[3]} × ${mult} + ${add} = ${seq[4]} plants.\nBe careful: always multiply first, then add, and use the number from the week before.`);
}
/* Fractions: equivalent, compare, add/subtract, multiply by whole */
for (let i = 0; i < 10; i++){
  const [n1, n2] = two(), d1 = pick([4, 5, 6, 8, 10, 12]), d2 = pick([3, 4, 6, 8, 12].filter(x => x !== d1)), a = ri(1, d1 - 1), c = ri(1, d2 - 1);
  if (a * d2 === c * d1) continue;
  const win = a / d1 > c / d2 ? n1 : n2, L = d1 * d2 / (function g(x, y){ return y ? g(y, x % y) : x; })(d1, d2);
  M('MA.4.FR.1.4', 3, `${n1} ran ${a}/${d1} of a mile. ${n2} ran ${c}/${d2} of a mile. Who ran farther?`, win, [win === n1 ? n2 : n1, 'They ran the same distance', 'You cannot tell without a picture'],
    `Step 1: make the denominators the same. Use ${L}: ${a}/${d1} = ${a * L / d1}/${L} and ${c}/${d2} = ${c * L / d2}/${L}.\nStep 2: compare the numerators: ${a * L / d1} ${a * L / d1 > c * L / d2 ? '>' : '<'} ${c * L / d2}.\nStep 3: so ${win} ran farther.`);
}
const SING = { 2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
const FN = { 4: 'fourths', 6: 'sixths', 8: 'eighths', 10: 'tenths', 12: 'twelfths' };
for (let i = 0; i < 10; i++){
  const d = pick([4, 6, 8, 10, 12]), w1 = ri(1, 3), n1 = ri(1, d - 1), w2 = ri(1, 3), n2 = ri(1, d - 1), n = pick(NM);
  let tw = w1 + w2, tn = n1 + n2; if (tn >= d) { tn -= d; tw += 1; }
  M('MA.4.FR.2.2', 3, `${n} used ${w1} ${n1}/${d} cups of flour for bread and ${w2} ${n2}/${d} cups for muffins. How many cups of flour did ${n} use in all?`, tn ? `${tw} ${tn}/${d}` : `${tw}`,
    [`${w1 + w2} ${n1 + n2}/${d + d}`, tn ? `${tw - 1} ${tn}/${d}` : `${tw - 1}`, `${w1 + w2} ${(n1 + n2) % d || 1}/${d}` === (tn ? `${tw} ${tn}/${d}` : `${tw}`) ? `${tw + 1} ${tn || 1}/${d}` : `${w1 + w2} ${(n1 + n2) % d || 1}/${d}`, `${tw} ${(tn + 1) % d || 1}/${d}`],
    `Step 1: add the whole numbers: ${w1} + ${w2} = ${w1 + w2}.\nStep 2: add the fractions: ${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d}.${n1 + n2 >= d ? (n1 + n2 === d ? ` That makes 1 whole.` : ` That is more than 1 whole: ${n1 + n2}/${d} = 1 ${n1 + n2 - d}/${d}.`) : ''}\nStep 3: put them together: ${tn ? `${tw} ${tn}/${d}` : tw} cups.\nBe careful: the denominator stays ${d}. You add ${FN[d]} to ${FN[d]}, not the bottoms.`);
}
for (let i = 0; i < 10; i++){
  const d = pick([3, 4, 5, 8]), n = ri(1, d - 1), times = ri(3, 9), who = pick(NM), tot = n * times, w = Math.floor(tot / d), r = tot % d;
  M('MA.4.FR.2.4', 3, `${who} walks ${n}/${d} of a mile on each trip to the park and back. How far does ${who} walk in ${times} trips?`, r ? (w ? `${w} ${r}/${d} miles` : `${r}/${d} miles`) : `${w} miles`,
    [`${tot}/${d * times} miles`, `${n * times}/${d * times} miles`, r ? `${w + 1} ${r}/${d} miles` : `${w + 1} miles`, `${n + times}/${d} miles`],
    `Step 1: ${times} trips of ${n}/${d} mile is ${times} × ${n}/${d}.\nStep 2: multiply the numerator by the whole number: ${times} × ${n} = ${tot}, so it is ${tot}/${d}.\nStep 3: change to a mixed number: ${tot} ÷ ${d} = ${w} R${r}, so ${tot}/${d} = ${r ? (w ? `${w} ${r}/${d}` : `${r}/${d}`) : w} miles.\nBe careful: the denominator stays ${d}.`);
}
for (let i = 0; i < 8; i++){
  const d = pick([6, 8, 10, 12]), a = ri(2, d - 2), half = d / 2, n = pick(NM);
  M('MA.4.FR.1.3', 2, `${n}'s class voted on a field trip. ${half}/${d} of the class voted for the zoo. ${n} says that is the same as half the class. Is ${n} right?`, `Yes, ${half}/${d} = 1/2`, [`No, ${half}/${d} is more than 1/2`, `No, ${half}/${d} is less than 1/2`, `Yes, ${half}/${d} = 1/${half}`],
    `Step 1: divide the numerator and denominator by the same number, ${half}: ${half} ÷ ${half} = 1 and ${d} ÷ ${half} = 2.\nStep 2: so ${half}/${d} = 1/2.\nStep 3: ${n} is right: half the class voted for the zoo.`);
  void a;
}
/* Decimals with money and measurement */
for (let i = 0; i < 12; i++){
  const n = pick(NM), a = ri(105, 899) / 100, bb = ri(105, 899) / 100, paid = a + bb < 9 ? 10 : 20;
  E('MA.4.NSO.2.6', 3, `${n} buys a book for ${$(a)} and a pen for ${$(bb)}. ${n} pays with a $${paid} bill. How much change does ${n} get? (Write the number of dollars, like 2.45.)`, Math.round((paid - a - bb) * 100) / 100, 'dollars',
    `Step 1: add the prices, lining up the decimal points: ${$(a)} + ${$(bb)} = ${$(a + bb)}.\nStep 2: subtract from the money paid: ${$(paid)} − ${$(a + bb)} = ${$(paid - a - bb)}.\nCheck: ${$(a + bb)} + ${$(paid - a - bb)} = ${$(paid)}.`);
}
for (let i = 0; i < 8; i++){
  const n = pick(NM), t = ri(2, 9), h = ri(10, 99);
  M('MA.4.FR.2.3', 3, `A plant grew ${t}/10 of a centimeter in the first week and ${h}/100 of a centimeter in the second week. How much did it grow in all, as a decimal?`, N((t * 10 + h) / 100), [N((t + h) / 100), N((t + h) / 10), N(t / 10 + h / 1000)],
    `Step 1: change tenths to hundredths: ${t}/10 = ${t * 10}/100.\nStep 2: add: ${t * 10}/100 + ${h}/100 = ${t * 10 + h}/100.\nStep 3: as a decimal, ${t * 10 + h}/100 = ${N((t * 10 + h) / 100)} centimeters.`);
  void n;
}
/* Angles */
for (let i = 0; i < 10; i++){
  const a = ri(25, 70), bb = ri(20, 90 - a - 5) , c = 90 - a - bb, whole = pick([90, 180]);
  if (whole === 90) E('MA.4.GR.1.3', 3, `A right angle is split into three smaller angles. Two of them measure ${a}° and ${bb}°. What is the measure of the third angle?`, c, 'degrees',
    `Step 1: a right angle measures 90°.\nStep 2: add the two angles you know: ${a}° + ${bb}° = ${a + bb}°.\nStep 3: subtract from 90°: 90° − ${a + bb}° = ${c}°.`);
  else { const x = ri(30, 80), y = ri(20, 180 - x - 20); E('MA.4.GR.1.3', 3, `Three angles together make a straight line. Two of them measure ${x}° and ${y}°. What is the measure of the third angle?`, 180 - x - y, 'degrees',
    `Step 1: angles that make a straight line add up to 180°.\nStep 2: add the two angles you know: ${x}° + ${y}° = ${x + y}°.\nStep 3: subtract from 180°: 180° − ${x + y}° = ${180 - x - y}°.`); }
}
/* Area and perimeter */
for (let i = 0; i < 10; i++){
  const L = ri(12, 30), W = ri(8, 20), cost = ri(3, 9); if (L === W) continue;
  E('MA.4.GR.2.1', 3, `A rectangular garden is ${L} feet long and ${W} feet wide. Fencing costs $${cost} for each foot. How much will it cost to put a fence around the whole perimeter of the garden?`, 2 * (L + W) * cost, 'dollars',
    `Step 1: perimeter = length + width + length + width = ${L} + ${W} + ${L} + ${W} = ${2 * (L + W)} feet.\nStep 2: each foot costs $${cost}, so multiply: ${2 * (L + W)} × ${cost} = $${N(2 * (L + W) * cost)}.`);
}
for (let i = 0; i < 10; i++){
  const W = ri(6, 15), L = ri(8, 25), A = L * W;
  E('MA.4.GR.2.2', 3, `A rectangular classroom rug has an area of ${A} square feet. Its width is ${W} feet. What is the perimeter of the rug?`, 2 * (L + W), 'feet',
    `Step 1: area = length × width, so length = ${A} ÷ ${W} = ${L} feet.\nStep 2: perimeter = ${L} + ${W} + ${L} + ${W} = ${2 * (L + W)} feet.\nBe careful: the question gives the area but asks for the perimeter. Find the missing side first.`);
}
/* Conversions */
const CONV = [['feet', 'inches', 12], ['yards', 'feet', 3], ['pounds', 'ounces', 16], ['gallons', 'quarts', 4], ['meters', 'centimeters', 100], ['kilograms', 'grams', 1000], ['hours', 'minutes', 60]];
for (let i = 0; i < 14; i++){
  const [big, sm, f] = CONV[i % CONV.length], a = ri(2, 9), bb = ri(1, f - 1), use = ri(1, a * f + bb - 1), n = pick(NM);
  E('MA.4.M.1.2', 3, big === 'hours' ? `${n} has ${a} ${big} ${bb} ${sm} of free time on Saturday. ${n} spends ${N(use)} ${sm} at the pool. How many ${sm} of free time are left?` : `${n} has ${big === 'feet' || big === 'yards' || big === 'meters' ? 'a rope' : big === 'pounds' || big === 'kilograms' ? 'a bag of flour' : 'a jug of juice'} that measures ${a} ${big} ${bb} ${sm}. ${n} uses ${N(use)} ${sm} of it. How many ${sm} are left?`, a * f + bb - use, sm,
    `Step 1: change to the smaller unit. 1 ${big.replace(/s$/, '').replace('feet', 'foot')} = ${f} ${sm}, so ${a} ${big} = ${a} × ${f} = ${N(a * f)} ${sm}.\nStep 2: add the extra: ${N(a * f)} + ${bb} = ${N(a * f + bb)} ${sm}.\nStep 3: subtract what was used: ${N(a * f + bb)} − ${N(use)} = ${N(a * f + bb - use)} ${sm}.`);
}
/* Time and money */
const fmt = m => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}`;
for (let i = 0; i < 10; i++){
  const st = ri(8, 10) * 60 + pick([5, 20, 35, 50]), dur = ri(95, 200), end = st + dur;
  M('MA.4.M.2.1', 3, `A field trip bus leaves at ${fmt(st)} a.m. The ride takes ${Math.floor(dur / 60)} hour${dur >= 120 ? 's' : ''} ${dur % 60} minutes. What time does the bus arrive?`, `${fmt(end)} ${end >= 720 ? 'p.m.' : 'a.m.'}`,
    [`${fmt(end - 60)} ${end - 60 >= 720 ? 'p.m.' : 'a.m.'}`, `${fmt(st + dur % 60)} a.m.`, `${fmt(end + 10)} ${end + 10 >= 720 ? 'p.m.' : 'a.m.'}`],
    `Step 1: add the hours first: ${fmt(st)} + ${Math.floor(dur / 60)} hour${dur >= 120 ? 's' : ''} = ${fmt(st + Math.floor(dur / 60) * 60)}.\nStep 2: add the minutes: ${fmt(st + Math.floor(dur / 60) * 60)} + ${dur % 60} minutes = ${fmt(end)}.\nStep 3: check a.m. or p.m.: after 12:00 noon it is p.m., so the bus arrives at ${fmt(end)} ${end >= 720 ? 'p.m.' : 'a.m.'}`);
}
for (let i = 0; i < 10; i++){
  const n = pick(NM), q = ri(2, 6), price = ri(125, 475) / 100, save = Math.max(1, Math.ceil(q * price) - ri(1, 3));
  E('MA.4.M.2.2', 3, `${n} wants to buy ${q} notebooks that cost ${$(price)} each. ${n} has saved $${save}. How much more money does ${n} need? (Write dollars like 1.25.)`, Math.round((q * price - save) * 100) / 100, 'dollars',
    `Step 1: find the cost: ${q} × ${$(price)} = ${$(q * price)}.\nStep 2: subtract what ${n} has: ${$(q * price)} − $${save}.00 = ${$(q * price - save)}.`);
}
/* Data: stem-and-leaf and line plots with two steps */
for (let i = 0; i < 10; i++){
  const s0 = ri(2, 6), data = Array.from({ length: ri(8, 11) }, () => ri(s0 * 10, s0 * 10 + 25)).sort((x, y) => x - y), cut = s0 * 10 + 10, over = data.filter(v => v >= cut).length;
  M('MA.4.DP.1.3', 3, `The stem-and-leaf plot shows points scored by a team in each game. What is the range of the scores, and in how many games did the team score ${cut} or more?`, `Range ${data[data.length - 1] - data[0]}; ${over} games`,
    [`Range ${data[data.length - 1] - data[0]}; ${data.length - over} games`, `Range ${data[data.length - 1]}; ${over} games`, `Range ${data[data.length - 1] - data[0] + 10}; ${over} games`],
    `Step 1: the range is greatest − least: ${data[data.length - 1]} − ${data[0]} = ${data[data.length - 1] - data[0]}.\nStep 2: ${cut} or more means stem ${Math.floor(cut / 10)} or higher. Count those leaves: ${over}.\nStep 3: so the range is ${data[data.length - 1] - data[0]} and there ${over === 1 ? 'is 1 game' : `are ${over} games`}.`,
    { fig: { k: 'stem', data, title: 'Points scored in each game' } });
}

/* ---- Second families: more kinds of problems per topic ---- */
const gcd = (a, b2) => b2 ? gcd(b2, a % b2) : a;
/* facts: two steps with equal groups */
for (let i = 0; i < 8; i++){
  const per = ri(4, 9), bags = ri(5, 9), cost = ri(2, 6), n = pick(NM), tot = per * bags;
  E('MA.4.NSO.2.1', 3, `${n} picked ${tot} apples and put ${per} apples in each bag. ${n} sells each bag for $${cost}. How much money will ${n} make if every bag is sold?`, bags * cost, 'dollars',
    `Step 1: find the number of bags: ${tot} ÷ ${per} = ${bags} bags.\nStep 2: each bag sells for $${cost}, so multiply: ${bags} × ${cost} = $${bags * cost}.`);
}
/* multi-digit multiplication: 3-digit × 1-digit then compare */
for (let i = 0; i < 8; i++){
  const [a, b2] = two(), pa = ri(125, 480), da = ri(3, 7), pb = ri(510, 960), db = ri(2, 4);
  if (pa * da === pb * db) continue;
  const big = pa * da > pb * db ? a : b2;
  E('MA.4.NSO.2.2', 3, `${a} read ${pa} pages each week for ${da} weeks. ${b2} read ${pb} pages each week for ${db} weeks. How many more pages did ${big} read?`, Math.abs(pa * da - pb * db), 'pages',
    `Step 1: ${a}: ${pa} × ${da} = ${N(pa * da)} pages.\nStep 2: ${b2}: ${pb} × ${db} = ${N(pb * db)} pages.\nStep 3: subtract the smaller from the larger: ${N(Math.max(pa * da, pb * db))} − ${N(Math.min(pa * da, pb * db))} = ${N(Math.abs(pa * da - pb * db))} pages.`);
}
/* division with remainder used in a sentence */
for (let i = 0; i < 8; i++){
  const per = ri(4, 8), q = ri(105, 240), r = ri(1, per - 1), tot = q * per + r, n = pick(NM);
  M('MA.4.NSO.2.4', 3, `${n} has ${N(tot)} beads to make bracelets. Each bracelet uses ${per} beads. Which statement is true?`, `${n} can make ${q} bracelets with ${r} bead${r > 1 ? 's' : ''} left over.`,
    [`${n} can make ${q + 1} bracelets with no beads left over.`, `${n} can make ${q} bracelets with ${per - r} bead${per - r > 1 ? 's' : ''} left over.`, `${n} can make ${q - 1} bracelets with ${r + per} beads left over.`],
    `Step 1: divide: ${N(tot)} ÷ ${per}.\nStep 2: ${per} × ${q} = ${N(q * per)}, and ${N(tot)} − ${N(q * per)} = ${r}, so ${N(tot)} ÷ ${per} = ${q} R${r}.\nStep 3: ${n} makes ${q} bracelets, and ${r} bead${r > 1 ? 's are' : ' is'} left over. The remainder must be less than ${per}.`);
}
/* equations: missing factor in a story */
for (let i = 0; i < 8; i++){
  const n = pick(NM), per = ri(6, 12), boxes = ri(4, 9), have = ri(3, 15), tot = per * boxes + have;
  E('MA.4.AR.2.2', 3, `${n} had ${have} marbles. Then ${n} bought ${boxes} bags of marbles with the same number in each bag. Now ${n} has ${tot} marbles. How many marbles were in each bag?`, per, 'marbles',
    `Step 1: write an equation: ${have} + ${boxes} × b = ${tot}.\nStep 2: take away the marbles ${n} already had: ${tot} − ${have} = ${tot - have}.\nStep 3: share them among the bags: ${tot - have} ÷ ${boxes} = ${per} marbles in each bag.`);
}
/* factors: prime or composite in a story */
const PR = [13, 17, 19, 23, 29, 31, 37, 41, 43, 47], CO = [12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48];
for (let i = 0; i < 8; i++){
  const p0 = PR[i % PR.length], co = [];
  while (co.length < 3){ const c = pick(CO); if (!co.includes(c)) co.push(c); }
  const f = c => { for (let d = 2; d < c; d++) if (c % d === 0) return `${d} × ${c / d}`; };
  M('MA.4.AR.3.1', 3, `A teacher wants to arrange desks in more than 1 row, with the same number of desks in each row and more than 1 desk in each row. Which number of desks CANNOT be arranged that way?`, p0, co,
    `Step 1: a number that can only make 1 row (1 × the number) has exactly two factors, 1 and itself. That kind of number is prime.\nStep 2: check each choice: ${co.map(c => `${c} = ${f(c)}`).join(', ')}, so those can make more than 1 row.\nStep 3: ${p0} has only the factors 1 and ${p0}, so it is prime.`);
}
/* patterns: table with a rule, find a later term */
for (let i = 0; i < 8; i++){
  const add = ri(3, 9), st = ri(2, 12), n = ri(10, 20), job = pick(['a garden club', 'a reading club', 'a chess club']);
  E('MA.4.AR.3.2', 3, `${job[0].toUpperCase() + job.slice(1)} has ${st} members in week 1. Every week, ${add} new members join. How many members will the club have in week ${n}?`, st + add * (n - 1), 'members',
    `Step 1: from week 1 to week ${n} there are ${n} − 1 = ${n - 1} weeks of new members.\nStep 2: new members: ${n - 1} × ${add} = ${(n - 1) * add}.\nStep 3: add the members from week 1: ${st} + ${(n - 1) * add} = ${st + add * (n - 1)} members.\nBe careful: in week 1 no one has joined yet, so multiply by ${n - 1}, not ${n}.`);
}
/* equivalent fractions: recipe with a missing numerator */
for (let i = 0; i < 8; i++){
  const [d, m] = pick([[2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 4], [4, 2], [4, 3], [5, 2], [6, 2]]), n0 = ri(1, d - 1), n = pick(NM);
  E('MA.4.FR.1.3', 3, `A recipe needs ${n0}/${d} cup of milk. ${n}'s measuring cup is marked in ${d * m}ths of a cup. How many ${d * m}ths of a cup should ${n} pour so the amount is the same?`.replace(/(\d+)ths/g, (x, y) => FN[y]), n0 * m, FN[d * m],
    `Step 1: compare the denominators: how many ${FN[d * m]} make one ${SING[d]}?\nStep 2: ${d} × ${m} = ${d * m}, so multiply the numerator by the same number: ${n0} × ${m} = ${n0 * m}.\nStep 3: so ${n0}/${d} = ${n0 * m}/${d * m}. ${n} pours ${n0 * m} ${FN[d * m]}.`);
}
/* comparing fractions: use 1/2 as a benchmark, three people */
for (let i = 0; i < 10; i++){
  const NMs = [pick(NM)]; while (NMs.length < 3){ const x = pick(NM); if (!NMs.includes(x)) NMs.push(x); }
  const fr = [[1, ri(5, 9)], [ri(7, 11), 12], [ri(5, 7), 8]].map(([a, d]) => [a, d]), v = fr.map(([a, d]) => a / d);
  if (new Set(v).size < 3) continue;
  const order = fr.map((f, j) => [v[j], NMs[j], f]).sort((x, y) => y[0] - x[0]);
  M('MA.4.FR.1.4', 3, `Three friends painted the same size fence. ${NMs[0]} painted ${fr[0][0]}/${fr[0][1]} of it, ${NMs[1]} painted ${fr[1][0]}/${fr[1][1]} and ${NMs[2]} painted ${fr[2][0]}/${fr[2][1]}. Who painted the most?`, order[0][1],
    [order[1][1], order[2][1], 'They all painted the same amount'],
    `Step 1: compare each fraction with 1/2. ${fr[0][0]}/${fr[0][1]} is less than 1/2, because ${fr[0][0]} is less than half of ${fr[0][1]}.\nStep 2: ${fr[1][0]}/12 and ${fr[2][0]}/8 are both more than 1/2. Use the same denominator, 24: ${fr[1][0]}/12 = ${fr[1][0] * 2}/24 and ${fr[2][0]}/8 = ${fr[2][0] * 3}/24.\nStep 3: the greatest is ${order[0][2][0]}/${order[0][2][1]}, so ${order[0][1]} painted the most.`);
}
/* decimals: compare times in a race table */
for (let i = 0; i < 8; i++){
  const NMs = [pick(NM)]; while (NMs.length < 4){ const x = pick(NM); if (!NMs.includes(x)) NMs.push(x); }
  const w = ri(10, 14), t = [w + ri(1, 9) / 10, w + ri(10, 99) / 100, w + ri(1, 9) / 10 + 0.05, w + ri(1, 9) / 100];
  if (new Set(t.map(x => x.toFixed(2))).size < 4) continue;
  const fast = t.indexOf(Math.min(...t));
  M('MA.4.NSO.1.5', 3, `The table shows race times in seconds. The fastest runner has the least time. Who was the fastest?`, NMs[fast], NMs.filter((_, j) => j !== fast),
    `Step 1: all the times have the same whole number, ${w}. Compare the tenths, then the hundredths.\nStep 2: in order from least to greatest: ${[...t].sort((x, y) => x - y).map(x => x.toFixed(2)).join(' < ')}.\nStep 3: the least time is ${t[fast].toFixed(2)} seconds, so ${NMs[fast]} was the fastest.\nBe careful: ${+t[0].toFixed(2)} is the same as ${t[0].toFixed(2)}. Write each time with 2 decimal places before you compare.`,
    { fig: { k: 'tbl', h: ['Runner', 'Time (seconds)'], rows: NMs.map((x, j) => [x, String(+t[j].toFixed(2))]) } });
}
/* fractions × whole numbers: recipe batches */
for (let i = 0; i < 8; i++){
  const d = pick([3, 4, 8]), n0 = ri(1, d - 1), b2 = ri(3, 7), n = pick(NM), tot = n0 * b2, w = Math.floor(tot / d), r = tot % d, ans = r ? (w ? `${w} ${r}/${d}` : `${r}/${d}`) : `${w}`;
  M('MA.4.FR.2.4', 3, `One batch of pancakes needs ${n0}/${d} cup of oil. ${n} makes ${b2} batches for a class breakfast. How many cups of oil does ${n} need?`, `${ans} cup${tot >= d ? 's' : ''}`,
    [`${tot}/${d * b2} cup`, `${n0 + b2}/${d} cups`, r ? `${w + 1} ${r}/${d} cups` : `${w + 1} cups`],
    `Step 1: ${b2} batches of ${n0}/${d} cup is ${b2} × ${n0}/${d}.\nStep 2: multiply the numerator: ${b2} × ${n0} = ${tot}, so it is ${tot}/${d}.\nStep 3: ${tot}/${d} = ${ans} cup${tot >= d ? 's' : ''}.\nBe careful: the denominator stays ${d}.`);
}
/* fractions: subtract mixed numbers in a story */
for (let i = 0; i < 8; i++){
  const d = pick([4, 6, 8]), w1 = ri(4, 7), n1 = ri(2, d - 1), w2 = ri(1, 3), n2 = ri(1, n1 - 1), n = pick(NM), tw = w1 - w2, tn = n1 - n2;
  M('MA.4.FR.2.2', 3, `${n} had a board ${w1} ${n1}/${d} feet long. ${n} cut off ${w2} ${n2}/${d} feet to make a shelf. How long is the board now?`, `${tw} ${tn}/${d} feet`,
    [`${w1 + w2} ${n1 + n2 > d ? n1 + n2 - d : n1 + n2}/${d} feet`, `${tw} ${tn}/0 feet`.replace(`${tn}/0`, `${tn}/${d * 2}`), `${tw - 1} ${tn}/${d} feet`],
    `Step 1: subtract the whole numbers: ${w1} − ${w2} = ${tw}.\nStep 2: subtract the fractions: ${n1}/${d} − ${n2}/${d} = ${tn}/${d}.\nStep 3: the board is now ${tw} ${tn}/${d} feet long.\nBe careful: the denominator stays ${d}.`);
}
/* angles: angle a door turns, add and subtract */
for (let i = 0; i < 8; i++){
  const a = ri(25, 70), b2 = ri(20, 60);
  E('MA.4.GR.1.3', 3, `Two angles fit together side by side with no gap and no overlap. One angle measures ${a}°. Together they make a ${a + b2}° angle. What is the measure of the other angle?`, b2, 'degrees',
    `Step 1: the two angles add up to the whole angle: ${a}° + ? = ${a + b2}°.\nStep 2: subtract to find the missing part: ${a + b2}° − ${a}° = ${b2}°.\nCheck: ${a}° + ${b2}° = ${a + b2}°.`);
}
/* area: L-shaped room = two rectangles */
for (let i = 0; i < 8; i++){
  const L = ri(10, 16), W0 = ri(8, 12), cw = ri(3, 5), ch = ri(3, 5), area = L * W0 - cw * ch;
  E('MA.4.GR.2.1', 3, `A rectangular room is ${L} feet long and ${W0} feet wide. A closet that is ${cw} feet by ${ch} feet takes up one corner and will not get carpet. How many square feet of carpet are needed for the rest of the room?`, area, 'square feet',
    `Step 1: area of the whole room: ${L} × ${W0} = ${L * W0} square feet.\nStep 2: area of the closet: ${cw} × ${ch} = ${cw * ch} square feet.\nStep 3: subtract: ${L * W0} − ${cw * ch} = ${area} square feet.`);
}
/* time: elapsed time between two times */
for (let i = 0; i < 8; i++){
  const st = ri(13, 15) * 60 + pick([10, 25, 40, 45]), dur = ri(70, 170), end = st + dur, n = pick(NM), hm = m => `${Math.floor(m / 60)} hour${m >= 120 ? 's' : ''} ${m % 60} minutes`;
  M('MA.4.M.2.1', 3, `${n}'s soccer practice started at ${fmt(st)} p.m. and ended at ${fmt(end)} p.m. How long was practice?`, hm(dur), [hm(dur + 60), hm(dur - 10), `${Math.floor(dur / 60)} hour${dur >= 120 ? 's' : ''} ${(60 - dur % 60) % 60 || 5} minutes`],
    `Step 1: start at ${fmt(st)} and count on by whole hours until the next hour would go past ${fmt(end)}.\nStep 2: ${fmt(st)} to ${fmt(st + Math.floor(dur / 60) * 60)} is ${Math.floor(dur / 60)} hour${dur >= 120 ? 's' : ''}.\nStep 3: count the minutes left: ${fmt(st + Math.floor(dur / 60) * 60)} to ${fmt(end)} is ${dur % 60} minutes. Practice was ${hm(dur)}.`);
}
/* line plot with fractions: total length */
for (let i = 0; i < 8; i++){
  const vals = ['1/4', '2/4', '3/4', '4/4'], cnt = vals.map(() => ri(0, 4)); if (cnt.reduce((a, b2) => a + b2) < 5) continue;
  const q = cnt.reduce((a, c, j) => a + c * (j + 1), 0), w = Math.floor(q / 4), r = q % 4;
  M('MA.4.DP.1.3', 3, `The line plot shows the lengths of pieces of ribbon, in yards. What is the total length of all the ribbon pieces?`, r ? `${w} ${r}/4 yards` : `${w} yards`,
    [`${cnt.reduce((a, b2) => a + b2)} yards`, r ? `${w + 1} ${r}/4 yards` : `${w + 1} yards`, `${q}/16 yards`],
    `Step 1: each X stands for one piece. Multiply each length by the number of X's above it.\nStep 2: ${vals.map((v, j) => cnt[j] ? `${cnt[j]} × ${v} = ${cnt[j] * (j + 1)}/4` : '').filter(Boolean).join(', ')}.\nStep 3: add them: ${q}/4. Change to a mixed number: ${q} ÷ 4 = ${w} R${r}, so the total is ${r ? `${w} ${r}/4` : w} yards.`,
    { fig: { k: 'lplot', label: 'Ribbon lengths (yards)', vals, cnt } });
}
b.items.push(...out);
}
