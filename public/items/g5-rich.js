/* Owlmark Grade 5 math: richer, multi-step, real-life questions for every Grade 5 topic.
   Added 2026-12-16 after Nick asked for classwork-level rigor ("too simplistic and basic").
   Every story, number and wording here is original Owlmark content. Fixed seed keeps ids stable.
   Explanations are numbered "Step N:" lines so the hint can show step 1 only. */
{
const G = '5', b = window.OWL_BANK[G];
let s = 51216;
const R = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, z) => a + Math.floor(R() * (z - a + 1)), pick = a => a[Math.floor(R() * a.length)];
const N = n => typeof n === 'number' ? n.toLocaleString('en-US', { maximumFractionDigits: 3 }) : n;
const $ = n => '$' + n.toFixed(2);
const NM = ['Ava', 'Leo', 'Maya', 'Omar', 'Zoe', 'Ravi', 'Lena', 'Theo', 'Nia', 'Sam', 'Ivy', 'Jon', 'Rosa', 'Eli', 'Kai', 'Mila', 'Ana', 'Ben'];
const two = () => { const a = pick(NM); return [a, pick(NM.filter(x => x !== a))]; };
let k = 0; const out = [];
const cat = code => /^MA\.5\.(NSO\.1|NSO\.2\.[12])/.test(code) ? 'whole' : /FR|AR\.1\.2|NSO\.2\.[3-5]/.test(code) ? 'fd' : /AR/.test(code) ? 'alg' : 'geo';
const CATS = Object.keys(window.OWL_BANK[G].cats || {}); const fixCat = c => CATS.length && !CATS.includes(c) ? CATS[0] : c;
const E = (code, diff, stem, answer, unit, why, x = {}) => out.push({ id: 'g5r-' + (++k), cat: fixCat(cat(code)), type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const M = (code, diff, stem, right, wrongs, why, x = {}) => {
  const fv = v => { const m = /^(\d+)\/(\d+)$/.exec(String(v)); return m ? +m[1] / +m[2] : null; };
  const seen = new Set([String(N(right))]), ws = [];
  for (const w of wrongs) { const v = String(N(w)); if (fv(v) != null && fv(v) === fv(right)) continue; if (!seen.has(v) && !(typeof w === 'number' && w < 0)) { seen.add(v); ws.push(v); } }
  for (let d = 1; ws.length < 3 && d < 50; d++) for (const v of typeof right === 'number' ? [right + 10 * d, right - d] : []) { if (ws.length < 3 && v >= 0 && !seen.has(String(N(v)))) { seen.add(String(N(v))); ws.push(String(N(v))); } }
  if (ws.length < 3) return;
  const at = k % 4, c = ws.slice(0, 3); c.splice(at, 0, String(N(right)));
  out.push({ id: 'g5r-' + (++k), cat: fixCat(cat(code)), type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices: c, answer: at, why, ...x });
};



const gcd = (a, c) => c ? gcd(c, a % c) : a;
const D = (x, p = 2) => String(+x.toFixed(p));            // tidy decimal text
const mixed = (n, d) => { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), r = n % d; return r ? (w ? `${w} ${r}/${d}` : `${r}/${d}`) : `${w}`; };
const FN = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths', 12: 'twelfths' };

/* Decimal place value: build a number from parts, with a regroup */
for (let i = 0; i < 10; i++){
  const t = ri(1, 9), o = ri(2, 9), te = ri(1, 9), hu = ri(11, 19), n = pick(NM), v = t * 10 + o + te / 10 + hu / 100;
  E('MA.5.NSO.1.2', 3, `${n}'s science group measured a plant. They wrote the height as ${t} tens, ${o} ones, ${te} tenths and ${hu} hundredths of a centimeter. What is the height as a decimal?`, +v.toFixed(2), 'centimeters',
    `Step 1: find what each part is worth: ${t} tens = ${t * 10}, ${o} ones = ${o}, ${te} tenths = ${D(te / 10)}, ${hu} hundredths = ${D(hu / 100)}.\nStep 2: add the parts: ${t * 10} + ${o} + ${D(te / 10)} + ${D(hu / 100)} = ${D(v)}.\nBe careful: ${hu} hundredths is more than 9 hundredths, so it makes 1 tenth and ${hu - 10} hundredths.`);
}
/* Place value: times as much, with tenths/hundredths/thousandths */
const PL = [['ones', 1], ['tenths', 0.1], ['hundredths', 0.01], ['thousandths', 0.001]];
for (let i = 0; i < 8; i++){
  const d = ri(2, 9), j = ri(0, 1), gap = ri(1, 3 - j), hi = PL[j], lo = PL[j + gap], times = Math.round(hi[1] / lo[1]);
  const digits = [d, d, d, d], num = `${digits[0]}.${digits[1]}${digits[2]}${digits[3]}`, n = pick(NM);
  M('MA.5.NSO.1.1', 2, `A scale shows that ${n}'s rock has a mass of ${num} kilograms. How many times greater is the value of the ${d} in the ${hi[0]} place than the value of the ${d} in the ${lo[0]} place?`, times, [times === 10 ? 100 : 10, '1/10', times * 10],
    `Step 1: the ${d} in the ${hi[0]} place is worth ${D(d * hi[1], 3)}.\nStep 2: the ${d} in the ${lo[0]} place is worth ${D(d * lo[1], 3)}.\nStep 3: each place to the left is 10 times greater. The ${hi[0]} place is ${gap} place${gap > 1 ? 's' : ''} to the left, so it is ${Array(gap).fill(10).join(' × ')}${gap > 1 ? ` = ${times}` : ''} times greater.`);
}
/* Compare decimals in a table */
for (let i = 0; i < 10; i++){
  const NMs = []; while (NMs.length < 4){ const x = pick(NM); if (!NMs.includes(x)) NMs.push(x); }
  const w = ri(2, 4), t = ri(1, 8), vals = [w + t / 10, w + t / 10 - ri(1, 9) / 100 + 0.1 * 0, w + (t - 1) / 10 + ri(1, 9) / 1000 * 0 + ri(10, 99) / 1000, w + t / 10 + ri(1, 9) / 1000].map(v => +v.toFixed(3)).map(v => [R(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  if (new Set(vals).size < 4) continue;
  const best = vals.indexOf(Math.max(...vals));
  M('MA.5.NSO.1.4', 3, `The table shows how far each student jumped in the long jump, in meters. Who jumped the farthest?`, NMs[best], NMs.filter((_, j) => j !== best),
    `Step 1: all the jumps have ${w} whole meters. Write each one with 3 decimal places: ${vals.map(v => v.toFixed(3)).join(', ')}.\nStep 2: compare tenths, then hundredths, then thousandths. In order from greatest to least: ${[...vals].sort((x, y) => y - x).map(v => v.toFixed(3)).join(' > ')}.\nStep 3: the greatest is ${D(vals[best], 3)} meters, so ${NMs[best]} jumped the farthest.\nBe careful: a number with more digits is not always greater.`,
    { fig: { k: 'tbl', h: ['Student', 'Jump (meters)'], rows: NMs.map((x, j) => [x, D(vals[j], 3)]) } });
}
/* Add, then round */
for (let i = 0; i < 10; i++){
  const a = ri(105, 389) / 100, c = ri(105, 389) / 100, s2 = +(a + c).toFixed(2), r1 = Math.round(s2 * 10) / 10, mon = pick(['March', 'April', 'May', 'June']);
  if (Math.abs(s2 * 10 - Math.round(s2 * 10)) < 0.001) continue;
  E('MA.5.NSO.1.5', 3, `It rained ${D(a)} inches in the first half of ${mon} and ${D(c)} inches in the second half. The weather report rounds the total to the nearest tenth of an inch. What number does the report show?`, r1, 'inches',
    `Step 1: add the two amounts: ${D(a)} + ${D(c)} = ${D(s2)} inches.\nStep 2: to round to the nearest tenth, look at the hundredths digit: ${Math.round(s2 * 100) % 10}.\nStep 3: ${Math.round(s2 * 100) % 10 >= 5 ? '5 or more, so round up' : 'less than 5, so the tenths digit stays'}: ${D(r1, 1)} inches.`);
}
/* Multi-digit multiplication, two steps */
for (let i = 0; i < 10; i++){
  const bx = ri(14, 36), per = ri(120, 250), used = ri(300, 900), n = pick(['A school', 'A library', 'An art center']);
  E('MA.5.NSO.2.1', 3, `${n} buys ${bx} boxes of pencils with ${per} pencils in each box. By winter break, ${N(used)} pencils have been used. How many pencils are left?`, bx * per - used, 'pencils',
    `Step 1: multiply to find all the pencils: ${per} × ${bx} = ${N(per * bx)}.\nStep 2: subtract the pencils used: ${N(per * bx)} − ${N(used)} = ${N(bx * per - used)} pencils.`);
}
for (let i = 0; i < 8; i++){
  const [a, c] = two(), qa = ri(18, 35), pa = ri(24, 48), qb = ri(18, 35), pb = ri(24, 48);
  if (qa * pa === qb * pb) continue;
  const more = qa * pa > qb * pb ? a : c;
  M('MA.5.NSO.2.1', 3, `${a}'s class sold ${qa} tickets for $${pa} each. ${c}'s class sold ${qb} tickets for $${pb} each. Which class raised more money, and how much more?`, `${more}'s class, $${N(Math.abs(qa * pa - qb * pb))} more`,
    [`${more === a ? c : a}'s class, $${N(Math.abs(qa * pa - qb * pb))} more`, `${more}'s class, $${N(Math.abs(qa * pa - qb * pb) + 100)} more`, `${more}'s class, $${N(Math.abs((qa - qb) * (pa - pb)) || 10)} more`],
    `Step 1: ${a}'s class: ${qa} × $${pa} = $${N(qa * pa)}.\nStep 2: ${c}'s class: ${qb} × $${pb} = $${N(qb * pb)}.\nStep 3: subtract: $${N(Math.max(qa * pa, qb * pb))} − $${N(Math.min(qa * pa, qb * pb))} = $${N(Math.abs(qa * pa - qb * pb))}, so ${more}'s class raised more.`);
}
/* Division by 2-digit numbers, remainder decides */
for (let i = 0; i < 10; i++){
  const per = pick([24, 32, 36, 45, 48, 52]), q = ri(21, 60), r = ri(1, per - 1), tot = q * per + r;
  E('MA.5.NSO.2.2', 3, `${N(tot)} fans are going to a game by bus. Each bus holds ${per} people. How many buses are needed so every fan has a seat?`, q + 1, 'buses',
    `Step 1: divide: ${N(tot)} ÷ ${per}. Estimate first: about ${N(Math.round(tot / 100) * 100)} ÷ ${Math.round(per / 10) * 10}.\nStep 2: ${per} × ${q} = ${N(per * q)}, and ${N(tot)} − ${N(per * q)} = ${r}, so ${N(tot)} ÷ ${per} = ${q} R${r}.\nStep 3: the ${r} extra ${r === 1 ? 'fan needs' : 'fans need'} one more bus: ${q} + 1 = ${q + 1} buses.`);
}
for (let i = 0; i < 8; i++){
  const kids = pick([12, 15, 16, 18, 24, 25]), each = ri(30, 80), give = ri(4, 12), tot = kids * each;
  E('MA.5.NSO.2.2', 3, `A club shares ${N(tot)} stickers equally among ${kids} members. Then each member gives ${give} stickers to a younger student. How many stickers does each member have now?`, each - give, 'stickers',
    `Step 1: share equally means divide: ${N(tot)} ÷ ${kids} = ${each} stickers each.\nStep 2: each member gives away ${give}: ${each} − ${give} = ${each - give} stickers.\nCheck: ${each} × ${kids} = ${N(tot)}.`);
}
/* Decimal add/subtract: shopping change and jumps */
const ITEM = [['notebook', 'markers', 'glue stick'], ['sandwich', 'juice', 'banana'], ['paint set', 'brush', 'sketch pad']];
for (let i = 0; i < 10; i++){
  const it3 = ITEM[i % 3], p = [ri(250, 899), ri(150, 699), ri(49, 199)].map(x => x / 100), tot = +(p[0] + p[1] + p[2]).toFixed(2), paid = tot < 20 ? 20 : 50, n = pick(NM);
  E('MA.5.NSO.2.3', 3, `${n} buys a ${it3[0]} for ${$(p[0])}, ${it3[1]} for ${$(p[1])} and a ${it3[2]} for ${$(p[2])}. ${n} pays with a $${paid} bill. How much change should ${n} get? (Write dollars like 4.35.)`, +(paid - tot).toFixed(2), 'dollars',
    `Step 1: add the prices, lining up the decimal points: ${$(p[0])} + ${$(p[1])} + ${$(p[2])} = ${$(tot)}.\nStep 2: subtract from $${paid}.00: $${paid}.00 − ${$(tot)} = ${$(paid - tot)}.\nCheck: ${$(tot)} + ${$(paid - tot)} = $${paid}.00.`);
}
for (let i = 0; i < 8; i++){
  const [a, c] = two(), j1 = ri(250, 340) / 100, more = ri(5, 40) / 100, j2 = +(j1 + more).toFixed(2), cj = +(j2 + ri(3, 50) / 100).toFixed(2);
  E('MA.5.NSO.2.3', 3, `${a} jumped ${D(j1)} meters on the first try and ${D(more)} meter farther on the second try. ${c} jumped ${D(cj)} meters. How much farther did ${c} jump than ${a}'s second try?`, +(cj - j2).toFixed(2), 'meters',
    `Step 1: find ${a}'s second jump: ${D(j1)} + ${D(more)} = ${D(j2)} meters.\nStep 2: compare by subtracting: ${D(cj)} − ${D(j2)} = ${D(cj - j2)} meters.\nBe careful: line up the decimal points${D(more) !== more.toFixed(2) ? `. Write ${D(more)} as ${more.toFixed(2)} if it helps` : ', so tenths are under tenths and hundredths are under hundredths'}.`);
}
/* Multiply and divide decimals */
for (let i = 0; i < 8; i++){
  const q1 = ri(3, 8), p1 = pick([1.25, 1.5, 0.75, 2.25, 1.75]), q2 = ri(2, 5), p2 = pick([2.4, 3.2, 1.6, 2.8]), tot = +(q1 * p1 + q2 * p2).toFixed(2), n = pick(NM);
  E('MA.5.NSO.2.4', 3, `For a picnic, ${n} buys ${q1} bottles of water at ${$(p1)} each and ${q2} bags of fruit at ${$(p2)} each. How much does ${n} spend in all? (Write dollars like 4.35.)`, tot, 'dollars',
    `Step 1: water: ${q1} × ${$(p1)} = ${$(q1 * p1)}.\nStep 2: fruit: ${q2} × ${$(p2)} = ${$(q2 * p2)}.\nStep 3: add: ${$(q1 * p1)} + ${$(q2 * p2)} = ${$(tot)}.`);
}
for (let i = 0; i < 8; i++){
  const pcs = pick([3, 4, 5, 6, 8]), each = ri(12, 45) / 10, len = +(pcs * each).toFixed(1), n = pick(NM);
  E('MA.5.NSO.2.4', 3, `${n} has a rope that is ${D(len, 1)} meters long. ${n} cuts it into ${pcs} pieces of equal length. How long is each piece?`, each, 'meters',
    `Step 1: equal pieces means divide: ${D(len, 1)} ÷ ${pcs}.\nStep 2: think of tenths: ${D(len, 1)} is ${Math.round(len * 10)} tenths, and ${Math.round(len * 10)} ÷ ${pcs} = ${Math.round(each * 10)} tenths.\nStep 3: ${Math.round(each * 10)} tenths = ${D(each, 1)} meters.\nCheck: ${D(each, 1)} × ${pcs} = ${D(len, 1)}.`);
}
for (let i = 0; i < 8; i++){
  const g0 = pick([0.45, 0.38, 1.2, 0.06, 2.5, 0.7]), m = pick([10, 100, 1000]), obj = pick(['paper clip', 'bead', 'button']);
  E('MA.5.NSO.2.5', 3, `One ${obj} has a mass of ${D(g0)} gram${g0 >= 1 ? 's' : ''}. A box holds ${N(m)} of them. What is the mass of all the ${obj}s in the box, in grams?`, +(g0 * m).toFixed(2), 'grams',
    `Step 1: multiply: ${D(g0)} × ${N(m)}.\nStep 2: multiplying by ${N(m)} moves each digit ${String(m).length - 1} place${m > 10 ? 's' : ''} to the left (${String(m).length - 1} zero${m > 10 ? 's' : ''} in ${N(m)}).\nStep 3: ${D(g0)} × ${N(m)} = ${N(+(g0 * m).toFixed(2))} grams.`);
}
/* Fractions as division */
for (let i = 0; i < 10; i++){
  const d = pick([3, 4, 5, 6, 8]), nn = ri(d + 1, 3 * d), n = pick(NM); if (nn % d === 0) continue;
  const ans = mixed(nn, d), w = Math.floor(nn / d), rr = nn % d;
  M('MA.5.FR.1.1', 3, `${n} has ${nn} pizzas for a party. The pizzas are shared equally among ${d} tables. How many pizzas does each table get?`, `${ans} pizzas`,
    [`${d}/${nn} pizza`, `${w} pizzas`, `${w + 1} ${rr}/${d} pizzas`.replace(/ (\d+)\/(\d+)/, (x, p, q) => ' ' + mixed(+p, +q))],
    `Step 1: sharing equally means divide: ${nn} ÷ ${d}.\nStep 2: a division can be written as a fraction: ${nn} ÷ ${d} = ${nn}/${d}.\nStep 3: ${nn} ÷ ${d} = ${w} R${rr}, so ${nn}/${d} = ${w} ${rr}/${d}${mixed(nn, d) !== `${w} ${rr}/${d}` ? ` = ${ans}` : ''} pizzas for each table.`);
}
for (let i = 0; i < 8; i++){
  const len = ri(2, 7), pcs = pick([3, 4, 5, 8, 9]); if (len % pcs === 0 || gcd(len, pcs) > 1) continue;
  M('MA.5.FR.1.1', 2, `A ${len}-meter ribbon is cut into ${pcs} equal pieces for a craft. How long is each piece?`, `${mixed(len, pcs)} meter${len >= pcs ? 's' : ''}`, [`${pcs}/${len} meter`, `${len}/${pcs * len} meter`, `${pcs - len > 0 ? 1 : len - pcs} meter`, `1/${pcs} meter`],
    `Step 1: equal pieces means divide: ${len} ÷ ${pcs}.\nStep 2: a division can be written as a fraction: ${len} ÷ ${pcs} = ${len}/${pcs}.\nStep 3: each piece is ${mixed(len, pcs)} meter${len >= pcs ? 's' : ''} long.`);
}
/* Add/subtract unlike fractions */
const UN = [[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [4, 5], [6, 8], [2, 8], [3, 8], [5, 10]];
for (let i = 0; i < 10; i++){
  const [d1, d2] = UN[i % UN.length], n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1), L = d1 * d2 / gcd(d1, d2), a1 = n1 * L / d1, a2 = n2 * L / d2, n = pick(NM);
  M('MA.5.FR.2.1', 3, `${n} spent ${n1}/${d1} hour reading and ${n2}/${d2} hour drawing. How many hours did ${n} spend on both?`, `${mixed(a1 + a2, L)} hour${a1 + a2 > L ? 's' : ''}`,
    [`${n1 + n2}/${d1 + d2} hour`, `${n1 + n2}/${L} hour`, `${mixed(a1 + a2 + 1, L)} hour${a1 + a2 + 1 > L ? 's' : ''}`],
    `Step 1: the denominators ${d1} and ${d2} are different, so first find a common denominator (a number that both ${d1} and ${d2} divide into evenly).\nStep 2: use ${L}: ${n1}/${d1} = ${a1}/${L} and ${n2}/${d2} = ${a2}/${L}.\nStep 3: add: ${a1}/${L} + ${a2}/${L} = ${a1 + a2}/${L}${mixed(a1 + a2, L) !== `${a1 + a2}/${L}` ? ` = ${mixed(a1 + a2, L)}` : ''} hour${a1 + a2 > L ? 's' : ''}.\nBe careful: never add the denominators.`);
}
for (let i = 0; i < 10; i++){
  const w = ri(2, 4), [d1, d2] = pick([[2, 4], [3, 6], [4, 8], [2, 6], [4, 12], [3, 12]]), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1), L = d2, a1 = n1 * L / d1, n = pick(NM);
  const tot = w * L + a1 - n2, ans = mixed(tot, L);
  M('MA.5.AR.1.2', 3, `${n} had ${w} ${n1}/${d1} cups of flour. ${n} used ${n2}/${d2} cup for a batch of muffins. How much flour is left?`, `${ans} cups`,
    [`${mixed(w * L + a1 + n2, L)} cups`, `${w} ${Math.abs(n1 - n2) || 1}/${Math.abs(d2 - d1)} cups`, `${mixed(tot - L > 0 ? tot - L : tot + L, L)} cups`],
    `Step 1: the denominators ${d1} and ${d2} are different, so rewrite ${w} ${n1}/${d1} in ${FN[L]}: ${w} ${n1}/${d1} = ${w} ${a1}/${L}.\nStep 2: ${a1 >= n2 ? `subtract: ${w} ${a1}/${L} − ${n2}/${L} = ${w} ${a1 - n2}/${L}` : `${a1}/${L} is less than ${n2}/${L}, so trade 1 whole: ${w} ${a1}/${L} = ${w - 1} ${a1 + L}/${L}. Then ${w - 1} ${a1 + L}/${L} − ${n2}/${L} = ${w - 1} ${a1 + L - n2}/${L}`}.\nStep 3: simplify if you can: ${ans} cups.`);
}
/* Multiply fractions */
for (let i = 0; i < 10; i++){
  const [p, q] = pick([[2, 3], [3, 4], [1, 2], [3, 5], [5, 6]]), [r, t] = pick([[3, 4], [2, 3], [4, 5], [1, 2], [5, 8]]), n = pick(NM), crop = pick(['tomatoes', 'corn', 'beans']);
  if (p === r && q === t) continue;
  M('MA.5.FR.2.2', 3, `${n}'s garden is ${r}/${t} of an acre. ${n} plants ${crop} on ${p}/${q} of the garden. What part of an acre has ${crop}?`, `${mixed(p * r, q * t)} acre`,
    [`${p + r}/${q + t} acre`, `${p * t}/${q * r} acre`.replace(/(\d+)\/(\d+)/, (x, a, c) => mixed(+a, +c)), `${p * r}/${q + t} acre`],
    `Step 1: "${p}/${q} of ${r}/${t}" means multiply: ${p}/${q} × ${r}/${t}.\nStep 2: multiply the numerators and the denominators: ${p} × ${r} = ${p * r} and ${q} × ${t} = ${q * t}, so ${p * r}/${q * t}.\nStep 3: ${mixed(p * r, q * t) !== `${p * r}/${q * t}` ? `simplify: ${p * r}/${q * t} = ${mixed(p * r, q * t)}. So ` : 'so '}${mixed(p * r, q * t)} of an acre has ${crop}.`);
}
for (let i = 0; i < 8; i++){
  const w = ri(2, 6), [p, q] = pick([[1, 2], [3, 4], [1, 4], [2, 3], [1, 3]]), L = ri(4, 12), area = (w * q + p) * L, ans = mixed(area, q);
  M('MA.5.FR.2.2', 3, `A rectangular rug is ${w} ${p}/${q} feet wide and ${L} feet long. What is the area of the rug?`, `${ans} square feet`,
    [`${mixed((w + p / q) * 2 * q + 2 * L * q, q)} square feet`, `${w * L} ${p}/${q} square feet`, `${mixed(area + q * L, q)} square feet`],
    `Step 1: area = length × width, so multiply ${L} by ${w} ${p}/${q}.\nStep 2: break the mixed number apart: ${L} × ${w} = ${L * w} and ${L} × ${p}/${q} = ${L * p}/${q}.${mixed(L * p, q) !== `${L * p}/${q}` ? ` Change ${L * p}/${q} to ${mixed(L * p, q)}.` : ''}\nStep 3: add: ${L * w} + ${mixed(L * p, q)} = ${ans} square feet.`);
}
/* Divide unit fractions and whole numbers */
for (let i = 0; i < 10; i++){
  const tot = ri(2, 6), u = pick([2, 3, 4, 5, 8]), n = pick(NM), food = pick(['trail mix', 'birdseed', 'rice']);
  E('MA.5.FR.2.4', 3, `${n} has ${tot} pounds of ${food}. ${n} fills bags that each hold 1/${u} pound. How many bags can ${n} fill?`, tot * u, 'bags',
    `Step 1: the question asks how many 1/${u}s are in ${tot}, so divide: ${tot} ÷ 1/${u}.\nStep 2: each pound has ${u} parts of 1/${u} pound.\nStep 3: ${tot} pounds × ${u} = ${tot * u} bags.`);
}
for (let i = 0; i < 8; i++){
  const u = pick([2, 3, 4]), k2 = pick([2, 3, 4, 5]), n = pick(NM);
  M('MA.5.FR.2.4', 3, `${n} has 1/${u} of a pan of brownies left. ${n} shares it equally among ${k2} friends. What fraction of the whole pan does each friend get?`, `1/${u * k2}`, [`${k2}/${u}`, `1/${u + k2}`, `${u}/${k2}`],
    `Step 1: sharing equally means divide: 1/${u} ÷ ${k2}.\nStep 2: splitting each ${FN[u].replace(/s$/, '')} into ${k2} equal parts makes ${u} × ${k2} = ${u * k2} parts in the whole pan.\nStep 3: each friend gets 1/${u * k2} of the whole pan.`);
}
/* Multi-step word problems */
for (let i = 0; i < 10; i++){
  const ad = ri(80, 160), ch = ri(40, 110), pa = ri(6, 9), pc = ri(3, 5), cost = ri(150, 400);
  E('MA.5.AR.1.1', 3, `A school play sold ${ad} adult tickets for $${pa} each and ${ch} student tickets for $${pc} each. The costumes and stage set cost $${cost}. How much money did the play make after paying for the costumes and set?`, ad * pa + ch * pc - cost, 'dollars',
    `Step 1: adult tickets: ${ad} × $${pa} = $${N(ad * pa)}.\nStep 2: student tickets: ${ch} × $${pc} = $${N(ch * pc)}.\nStep 3: add, then subtract the cost: $${N(ad * pa)} + $${N(ch * pc)} = $${N(ad * pa + ch * pc)}, and $${N(ad * pa + ch * pc)} − $${cost} = $${N(ad * pa + ch * pc - cost)}.`);
}
for (let i = 0; i < 8; i++){
  const w1 = ri(150, 400), n = pick(NM), goal = ri(1500, 2500), w2 = w1 * 2, w3 = ri(150, 400);
  if (goal <= w1 + w2 + w3) continue;
  E('MA.5.AR.1.1', 3, `A class wants to collect ${N(goal)} cans for a food drive. They collected ${w1} cans in week 1, twice as many in week 2, and ${w3} cans in week 3. How many more cans do they need to reach their goal?`, goal - w1 - w2 - w3, 'cans',
    `Step 1: week 2 is twice week 1: 2 × ${w1} = ${w2} cans.\nStep 2: add all three weeks: ${w1} + ${w2} + ${w3} = ${N(w1 + w2 + w3)} cans.\nStep 3: subtract from the goal: ${N(goal)} − ${N(w1 + w2 + w3)} = ${N(goal - w1 - w2 - w3)} cans.`);
  void n;
}
/* Expressions and equations */
for (let i = 0; i < 10; i++){
  const pk = ri(3, 8), per = ri(6, 15), give = ri(2, 9), n = pick(NM);
  M('MA.5.AR.2.1', 3, `${n} buys ${pk} packs of cards with ${per} cards in each pack. Then ${n} gives away ${give} cards. Which expression shows how many cards ${n} has now?`, `${pk} × ${per} − ${give}`,
    [`${pk} × (${per} − ${give})`, `(${pk} + ${per}) − ${give}`, `${pk} × ${per} + ${give}`],
    `Step 1: ${pk} packs of ${per} cards is ${pk} × ${per}.\nStep 2: giving away cards means subtract: ${pk} × ${per} − ${give}.\nStep 3: no parentheses are needed, because multiplication is done before subtraction. (${pk} × ${per} − ${give} = ${pk * per - give} cards.)`);
}
for (let i = 0; i < 8; i++){
  const n = pick(NM), per = ri(6, 14), days = ri(4, 9), have = ri(10, 40), tot = per * days + have;
  E('MA.5.AR.2.4', 3, `${n} is reading ${/^(8|11|18)/.test(String(tot)) ? 'an' : 'a'} ${tot}-page book. ${n} read ${have} pages on the first day, then the same number of pages each day for ${days} more days to finish. Solve ${have} + ${days} × p = ${tot} to find p, the pages read each of those days.`, per, 'pages',
    `Step 1: undo the adding: ${tot} − ${have} = ${tot - have}, so ${days} × p = ${tot - have}.\nStep 2: undo the multiplying: ${tot - have} ÷ ${days} = ${per}.\nStep 3: p = ${per} pages. Check: ${have} + ${days} × ${per} = ${tot}.`);
}
for (let i = 0; i < 8; i++){
  const a = ri(30, 90), c = ri(2, 9), d = ri(2, 6);
  const tot = (a - c) * d;
  E('MA.5.AR.2.2', 3, `${pick(NM)} wrote the expression (${a} − ${c}) × ${d} to show the cost, in dollars, of ${d} tickets after a $${c} discount on each $${a} ticket. What is the value of the expression?`, tot, 'dollars',
    `Step 1: work inside the parentheses first: ${a} − ${c} = ${a - c}.\nStep 2: then multiply: ${a - c} × ${d} = ${tot}.\nBe careful: if you multiply first you get ${a} − ${c * d} = ${a - c * d}, which is not right.`);
}
/* Patterns and rules */
for (let i = 0; i < 10; i++){
  const ra = ri(2, 5), m = pick([2, 3, 4]), rb = ra * m, stop = ra * ri(5, 9);
  E('MA.5.AR.3.1', 3, `Pattern A starts at 0 and adds ${ra} each time. Pattern B starts at 0 and adds ${rb} each time. When Pattern A reaches ${stop}, what number is Pattern B at?`, stop * m, '',
    `Step 1: count the steps in Pattern A: ${stop} ÷ ${ra} = ${stop / ra} steps.\nStep 2: Pattern B takes the same number of steps: ${stop / ra} × ${rb} = ${stop * m}.\nStep 3: every term in B is ${m} times the matching term in A: ${stop} × ${m} = ${stop * m}.`);
}
for (let i = 0; i < 8; i++){
  const m = ri(2, 6), a = ri(1, 9), x = ri(12, 40), xs = [1, 2, 3, 4];
  E('MA.5.AR.3.2', 3, `The table shows a rule. What is the output when the input is ${x}?`, m * x + a, '',
    `Step 1: find the rule. Each time the input goes up 1, the output goes up ${m}, so multiply by ${m}. Then ${m} × 1 = ${m}, and the output is ${m + a}, so add ${a}.\nStep 2: the rule is: multiply by ${m}, then add ${a}.\nStep 3: ${x} × ${m} + ${a} = ${m * x} + ${a} = ${m * x + a}.`,
    { fig: { k: 'tbl', h: ['Input', 'Output'], rows: xs.map(v => [String(v), String(m * v + a)]) } });
}
/* Volume */
for (let i = 0; i < 10; i++){
  const a = [ri(4, 9), ri(3, 8), ri(2, 6)], c = [ri(4, 9), ri(3, 8), ri(2, 6)], va = a[0] * a[1] * a[2], vc = c[0] * c[1] * c[2];
  if (va === vc) continue;
  E('MA.5.GR.3.2', 3, `Box A is ${a[0]} inches long, ${a[1]} inches wide and ${a[2]} inches tall. Box B is ${c[0]} inches long, ${c[1]} inches wide and ${c[2]} inches tall. How many more cubic inches does the larger box hold?`, Math.abs(va - vc), 'cubic inches',
    `Step 1: Box A: ${a[0]} × ${a[1]} × ${a[2]} = ${va} cubic inches.\nStep 2: Box B: ${c[0]} × ${c[1]} × ${c[2]} = ${vc} cubic inches.\nStep 3: subtract: ${Math.max(va, vc)} − ${Math.min(va, vc)} = ${Math.abs(va - vc)} cubic inches.`);
}
for (let i = 0; i < 8; i++){
  const l = ri(5, 12), w = ri(3, 8), h = ri(2, 9), v = l * w * h;
  E('MA.5.GR.3.3', 3, `A fish tank shaped like a rectangular prism holds ${v} cubic inches of water when full. Its base is ${l} inches by ${w} inches. How tall is the tank?`, h, 'inches',
    `Step 1: volume = length × width × height, so ${l} × ${w} × height = ${v}.\nStep 2: area of the base: ${l} × ${w} = ${l * w} square inches.\nStep 3: divide: ${v} ÷ ${l * w} = ${h} inches.`);
}
for (let i = 0; i < 8; i++){
  const L = ri(6, 10), W0 = ri(4, 7), h1 = ri(2, 4), l2 = ri(2, L - 2), h2 = ri(2, 5), v1 = L * W0 * h1, v2 = l2 * W0 * h2;
  E('MA.5.GR.3.3', 3, `A stage is made of two rectangular prisms. The bottom block is ${L} feet long, ${W0} feet wide and ${h1} feet tall. A smaller block on top is ${l2} feet long, ${W0} feet wide and ${h2} feet tall. What is the total volume of the stage?`, v1 + v2, 'cubic feet',
    `Step 1: bottom block: ${L} × ${W0} × ${h1} = ${v1} cubic feet.\nStep 2: top block: ${l2} × ${W0} × ${h2} = ${v2} cubic feet.\nStep 3: add: ${v1} + ${v2} = ${v1 + v2} cubic feet.`);
}
/* Area with fractions and decimals */
for (let i = 0; i < 10; i++){
  const L = ri(6, 14), w = ri(3, 8), cost = ri(3, 9), n = pick(NM);
  E('MA.5.GR.2.1', 3, `${n} is putting new tiles on a patio that is ${L} feet long and ${w} 1/2 feet wide. What is the area of the patio, in square feet?`, L * w + L / 2, 'square feet',
    `Step 1: area = length × width, so multiply ${L} by ${w} 1/2.\nStep 2: break it apart: ${L} × ${w} = ${L * w} and ${L} × 1/2 = ${D(L / 2, 1)}.\nStep 3: add: ${L * w} + ${D(L / 2, 1)} = ${D(L * w + L / 2, 1)} square feet.`);
  void cost;
}
/* Shapes */
const QUADS = [['exactly one pair of parallel sides', 'trapezoid', ['parallelogram', 'rectangle', 'rhombus']], ['2 pairs of parallel sides, 4 right angles and 4 equal sides', 'square', ['rhombus', 'trapezoid', 'kite']], ['2 pairs of parallel sides and 4 right angles, but not all sides equal', 'rectangle', ['square', 'rhombus', 'trapezoid']], ['2 pairs of parallel sides and 4 equal sides, but no right angles', 'rhombus', ['square', 'rectangle', 'trapezoid']], ['2 pairs of parallel sides, no right angles and not all sides equal', 'parallelogram', ['rectangle', 'rhombus', 'trapezoid']]];
QUADS.forEach(([p, r, w]) => M('MA.5.GR.1.1', 2, `${pick(NM)} drew a quadrilateral with ${p}. What is the BEST name for the shape?`, r, w,
  `Step 1: list what you know: ${p}.\nStep 2: check each name. ${r === 'trapezoid' ? 'A trapezoid has at least one pair of parallel sides' : r === 'square' ? 'A square is a rectangle with all sides equal' : r === 'rectangle' ? 'A rectangle is a parallelogram with 4 right angles' : r === 'rhombus' ? 'A rhombus is a parallelogram with 4 equal sides' : 'A parallelogram has 2 pairs of parallel sides'}.\nStep 3: the best (most exact) name is ${r}.`));
const TRI = [[90, 'two equal sides', 'right isosceles triangle'], [90, 'no equal sides', 'right scalene triangle'], [110, 'two equal sides', 'obtuse isosceles triangle'], [120, 'no equal sides', 'obtuse scalene triangle'], [60, 'three equal sides', 'acute equilateral triangle']];
TRI.forEach(([ang, sd, r]) => M('MA.5.GR.1.1', 3, `A triangle has a largest angle of ${ang}° and ${sd}. Which name describes it by BOTH its angles and its sides?`, r, TRI.map(x => x[2]).filter(x => x !== r).slice(0, 3),
  `Step 1: name it by its largest angle: ${ang === 90 ? '90° is a right angle, so it is right' : ang > 90 ? `${ang}° is more than 90°, so it is obtuse` : 'every angle is less than 90°, so it is acute'}.\nStep 2: name it by its sides: ${sd} makes it ${r.split(' ')[1]}.\nStep 3: put both together: ${r}.`));
/* Coordinate plane */
for (let i = 0; i < 10; i++){
  const x = ri(1, 4), y = ri(1, 4), dx = ri(1, 4), dy = ri(1, 4), place = pick(['library', 'park', 'pool', 'museum']);
  M('MA.5.GR.4.2', 3, `On a town map, the school is at point S (${x}, ${y}). The ${place} is ${dx} units to the right and ${dy} units up from the school. What are the coordinates of the ${place}?`, `(${x + dx}, ${y + dy})`, [`(${y + dy}, ${x + dx})`, `(${x + dy}, ${y + dx})`, `(${dx}, ${dy})`],
    `Step 1: moving right changes the x-coordinate: ${x} + ${dx} = ${x + dx}.\nStep 2: moving up changes the y-coordinate: ${y} + ${dy} = ${y + dy}.\nStep 3: write x first, then y: (${x + dx}, ${y + dy}).`,
    { fig: { k: 'coord', max: 9, pts: [[x, y, 'S']] } });
}
for (let i = 0; i < 8; i++){
  const x = ri(1, 7), y1 = ri(0, 3), y2 = ri(5, 9), u = pick([2, 5, 10]);
  E('MA.5.GR.4.2', 3, `On a park map, the gate is at (${x}, ${y1}) and the fountain is at (${x}, ${y2}). Each unit on the map stands for ${u} meters. How many meters is it from the gate straight to the fountain?`, (y2 - y1) * u, 'meters',
    `Step 1: the x-coordinates are the same, so the path is straight up. Subtract the y-coordinates: ${y2} − ${y1} = ${y2 - y1} units.\nStep 2: each unit is ${u} meters: ${y2 - y1} × ${u} = ${(y2 - y1) * u} meters.`,
    { fig: { k: 'coord', max: 9, pts: [[x, y1, 'G'], [x, y2, 'F']] } });
}
/* Measurement conversions, multi-step */
for (let i = 0; i < 8; i++){
  const lap = pick([400, 250, 200]), laps = ri(3, 9), km = lap * laps / 1000, n = pick(NM);
  E('MA.5.M.1.1', 3, `The school track is ${lap} meters around. ${n} runs ${laps} laps. How many kilometers does ${n} run?`, km, 'kilometers',
    `Step 1: find the meters: ${lap} × ${laps} = ${N(lap * laps)} meters.\nStep 2: 1 kilometer = 1,000 meters, so divide by 1,000: ${N(lap * laps)} ÷ 1,000 = ${D(km, 3)}.\nStep 3: ${n} runs ${D(km, 3)} kilometers.`);
}
for (let i = 0; i < 8; i++){
  const gal = ri(2, 5), cup = pick([1, 2]), n = pick(NM), tot = gal * 16;
  E('MA.5.M.1.1', 3, `${n} makes ${gal} gallons of lemonade for a class party. Each glass holds ${cup === 1 ? '1 cup' : '2 cups'}. How many glasses can ${n} fill? (1 gallon = 4 quarts, 1 quart = 2 pints, 1 pint = 2 cups.)`, tot / cup, 'glasses',
    `Step 1: change gallons to cups: 1 gallon = 4 × 2 × 2 = 16 cups, so ${gal} gallons = ${gal} × 16 = ${tot} cups.\nStep 2: ${cup === 1 ? `each glass holds 1 cup, so ${tot} glasses` : `each glass holds 2 cups: ${tot} ÷ 2 = ${tot / 2} glasses`}.`);
}
/* Money: budgets and better buys */
for (let i = 0; i < 10; i++){
  const n = pick(NM), q = ri(2, 4), sh = pick([8.75, 9.5, 12.25, 7.99]), hat = pick([6.5, 11.25, 4.75]), bud = Math.ceil((q * sh + hat + 5) / 5) * 5, left = +(bud - q * sh - hat).toFixed(2);
  E('MA.5.M.2.1', 3, `${n} has $${bud} to spend. ${n} buys ${q} T-shirts for ${$(sh)} each and a hat for ${$(hat)}. How much money does ${n} have left? (Write dollars like 4.35.)`, left, 'dollars',
    `Step 1: T-shirts: ${q} × ${$(sh)} = ${$(q * sh)}.\nStep 2: add the hat: ${$(q * sh)} + ${$(hat)} = ${$(q * sh + hat)}.\nStep 3: subtract from $${bud}.00: $${bud}.00 − ${$(q * sh + hat)} = ${$(left)}.`);
}
for (let i = 0; i < 8; i++){
  const a = pick([4, 5, 6]), pa = pick([0.6, 0.75, 0.8, 0.9]), b2 = pick([8, 10, 12]), pb = pick([0.55, 0.7, 0.85]); if (pa === pb) continue;
  const ca = +(a * pa).toFixed(2), cb = +(b2 * pb).toFixed(2), best = pb < pa ? `${b2} for ${$(cb)}` : `${a} for ${$(ca)}`;
  M('MA.5.M.2.1', 3, `A store sells granola bars two ways: ${a} bars for ${$(ca)} or ${b2} bars for ${$(cb)}. Which is the better buy (the lower price for each bar)?`, best, [pb < pa ? `${a} for ${$(ca)}` : `${b2} for ${$(cb)}`, 'They cost the same for each bar', 'You cannot tell without more information'],
    `Step 1: price of 1 bar in the small pack: ${$(ca)} ÷ ${a} = ${$(pa)}.\nStep 2: price of 1 bar in the big pack: ${$(cb)} ÷ ${b2} = ${$(pb)}.\nStep 3: ${$(Math.min(pa, pb))} is less, so ${best} is the better buy.`);
}
/* Data: mean, median, line graph */
for (let i = 0; i < 10; i++){
  const cnt = 5, mean = ri(70, 92), vals = Array.from({ length: cnt - 1 }, () => mean + ri(-8, 8)); vals.push(mean * cnt - vals.reduce((a, c) => a + c, 0));
  if (vals[4] < 50 || vals[4] > 100) continue;
  const n = pick(NM);
  E('MA.5.DP.1.2', 3, `${n}'s spelling test scores were ${vals.join(', ')}. What is the mean (average) score?`, mean, 'points',
    `Step 1: add all the scores: ${vals.join(' + ')} = ${mean * cnt}.\nStep 2: count the scores: ${cnt}.\nStep 3: divide: ${mean * cnt} ÷ ${cnt} = ${mean}.`);
}
for (let i = 0; i < 8; i++){
  const hrs = ['8 a.m.', '9 a.m.', '10 a.m.', '11 a.m.', '12 p.m.'], v = [ri(60, 66)]; for (let j = 1; j < 5; j++) v.push(v[j - 1] + ri(1, 8));
  const rises = v.slice(1).map((x, j) => x - v[j]), mx = Math.max(...rises); if (rises.filter(x => x === mx).length > 1) continue;
  const j0 = rises.indexOf(mx);
  M('MA.5.DP.1.1', 3, `The line graph shows the temperature on a spring morning. Between which two times did the temperature go up the most?`, `${hrs[j0]} and ${hrs[j0 + 1]}`, rises.map((_, j) => `${hrs[j]} and ${hrs[j + 1]}`).filter((_, j) => j !== j0),
    `Step 1: find each rise by subtracting: ${rises.map((x, j) => `${v[j + 1]} − ${v[j]} = ${x}`).join(', ')}.\nStep 2: the biggest rise is ${mx} degrees.\nStep 3: the biggest rise is from ${hrs[j0]} to ${hrs[j0 + 1]}, which is the steepest part of the line on the graph.`,
    { fig: { k: 'lgraph', labels: hrs.map(h => h.replace(' ', '')), v, title: 'Temperature (°F)' } });
}
/* Scaling: compare a product to a factor without multiplying */
for (let i = 0; i < 10; i++){
  const base = pick([24, 36, 48, 60]), n = pick(NM), [p, q] = pick([[3, 4], [5, 4], [2, 3], [7, 6], [1, 2], [3, 2]]), more = p > q;
  M('MA.5.FR.2.3', 3, `A recipe makes ${base} cookies. ${n} makes ${p}/${q} of the recipe. Without multiplying, how will the number of cookies compare to ${base}?`, more ? `More than ${base}, because ${p}/${q} is greater than 1` : `Fewer than ${base}, because ${p}/${q} is less than 1`,
    [more ? `Fewer than ${base}, because ${p}/${q} is a fraction` : `More than ${base}, because multiplying always makes a number bigger`, `Exactly ${base}, because ${p}/${q} is close to 1`, `It depends on the size of the cookies`],
    `Step 1: compare the fraction with one whole: is the numerator ${p} greater or less than the denominator ${q}?\nStep 2: ${p}/${q} is ${more ? 'greater' : 'less'} than 1. Multiplying by a number ${more ? 'greater' : 'less'} than 1 makes the product ${more ? 'greater' : 'less'} than the number you started with.\nStep 3: so ${n} will make ${more ? 'more' : 'fewer'} than ${base} cookies (${p}/${q} × ${base} = ${p * base / q}).`);
}
/* Solids: faces, edges and vertices */
const SOL = [['rectangular prism', 6, 12, 8], ['cube', 6, 12, 8], ['square pyramid', 5, 8, 5], ['triangular prism', 5, 9, 6]];
SOL.forEach(([nm, f, e, v]) => {
  E('MA.5.GR.1.2', 3, `${pick(NM)} is building a ${nm} out of straws for the edges and clay balls for the corners (vertices). How many straws and clay balls are needed in all?`, e + v, 'pieces',
    `Step 1: count the edges of a ${nm}: ${e}, so ${e} straws.\nStep 2: count the vertices: ${v}, so ${v} clay balls.\nStep 3: add: ${e} + ${v} = ${e + v} pieces.`);
  M('MA.5.GR.1.2', 2, `A solid figure has ${f} faces, ${e} edges and ${v} vertices.${nm === 'cube' ? ' All of its faces are squares.' : nm === 'rectangular prism' ? ' Its faces are rectangles, and not all of them are squares.' : ''} Which solid is it?`, nm, SOL.map(x => x[0]).filter(x => x !== nm).concat(['cylinder']).slice(0, 3),
    `Step 1: list what you know: ${f} faces, ${e} edges and ${v} vertices.\nStep 2: ${nm === 'square pyramid' ? 'a square pyramid has 1 square base and 4 triangle faces that meet at 1 top vertex' : nm === 'triangular prism' ? 'a triangular prism has 2 triangle bases and 3 rectangle faces' : 'a rectangular prism and a cube both have 6 faces, 12 edges and 8 vertices; a cube has all square faces'}.\nStep 3: so the solid is a ${nm}.`);
});
b.items.push(...out);
}
