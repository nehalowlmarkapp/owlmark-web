/* Two-part math questions (Part A, Part B) worth 2 points, 1 per part, like the FAST Mathematics two-part items that
   give partial credit (Statewide Assessments Guide 2026-27). Original problems; ids g3e-, g4e-, ... ; fixed seed.
   Part A sets up the problem (which equation or first step); Part B finishes it. Each part is scored on its own
   (app.js credit()). Choices are written correct-first and shuffled here with a seed. Loaded after m-plot.js. */
{
const BANK = window.OWL_BANK;
let seed = 20261218;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const report = { added: {}, bad: [] }, out = {};
const money = x => '$' + (Number.isInteger(x) ? x : x.toFixed(2));
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
// Part from correct-first choices: drop repeats, shuffle, remember where the right one went.
function part(id, stem, ch){
  const c = ch.map(String).filter((x, i, a) => a.indexOf(x) === i); if (c.length < 4) report.bad.push(id + ': fewer than 4 choices in a part');
  const o = c.map((_, j) => j); for (let j = o.length - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [o[j], o[k]] = [o[k], o[j]]; }
  return { type: 'mc', stem, choices: o.map(j => c[j]), answer: o.indexOf(0), fixed: true };
}
function E(key, id, code, diff, setup, A, B, why){
  const cat = catFor(key, code); if (!cat){ report.bad.push(id + ': no category for ' + code); return; }
  (out[key] = out[key] || []).push({ id, cat, align: { 'FL-BEST': code }, diff, type: 'ebsr', points: 2,
    stem: setup + ' This question has two parts. Answer Part A, then Part B.', parts: [part(id + 'a', A[0], A[1]), part(id + 'b', B[0], B[1])], why });
}
const idf = (g, n) => `g${g}e-${String(n).padStart(4, '0')}`;

/* Grade 3 */
{ const K = '3'; let n = 0; const id = () => idf(3, ++n);
  [['stickers', 'A school store', 'sold', 640, 185, 230], ['seats', 'A theater', 'filled', 512, 148, 205]].forEach(([thing, who, verb, S, a, b]) => {
    E(K, id(), 'MA.3.AR.1.2', 3, `${who} had ${S} ${thing}. It ${verb} ${a} ${thing} in the morning and ${b} ${thing} in the afternoon.`,
      [`Which equation can be used to find n, the number of ${thing} left?`, [`${S} − ${a} − ${b} = n`, `${S} + ${a} − ${b} = n`, `${S} − ${a} + ${b} = n`, `${a} + ${b} − ${S} = n`]],
      [`How many ${thing} are left?`, [S - a - b, S - a + b, S - (a + b) + 100, a + b]],
      `Step 1: Both the morning and the afternoon take ${thing} away, so subtract both numbers from ${S}.\nStep 2: ${S} − ${a} = ${S - a}.\nStep 3: ${S - a} − ${b} = ${S - a - b} ${thing} left.\nWhy subtract twice? Each part of the day takes away more ${thing}; nothing is added back.`); });
  [[6, 8, 'rows', 'chairs', 5], [7, 4, 'packs', 'juice boxes', 3]].forEach(([r, c, g, thing, extra]) => {
    E(K, id(), 'MA.3.AR.1.1', 3, `There are ${r} ${g} with ${c} ${thing} in each. Then ${extra} more ${thing} are added.`,
      [`Which expression shows the number of ${thing} BEFORE the extra ones are added?`, [`${r} × ${c}`, `${r} + ${c}`, `${r} × ${c + extra}`, `${c} − ${r}`]],
      [`How many ${thing} are there in all after the extra ones are added?`, [r * c + extra, r * c, r * (c + extra), r + c + extra]],
      `Step 1: Equal groups mean multiply: ${r} ${g} of ${c}.\nStep 2: ${r} × ${c} = ${r * c} ${thing}.\nStep 3: Add the extra ones: ${r * c} + ${extra} = ${r * c + extra}.\nWhy multiply first? The ${extra} extra ${thing} are not in a ${g.replace(/s$/, '')}, so they are added once, at the end.`); });
}
/* Grade 4 */
{ const K = '4'; let n = 0; const id = () => idf(4, ++n);
  [[146, 8, 9, 'muffins', 'boxes'], [215, 6, 20, 'eggs', 'cartons']].forEach(([T, g, k, thing, box]) => { const q = Math.floor(T / g), r = T % g;
    E(K, id(), 'MA.4.AR.1.1', 3, `A bakery has ${T} ${thing}. It packs them into ${box} of ${g}. Only full ${box} can be sold. Then it sells ${k} full ${box}.`,
      [`How many full ${box} can the bakery pack?`, [q, q + 1, r, Math.round(T / 10)]],
      [`How many full ${box} are left after the sale?`, [q - k, q + 1 - k, q + k, q]],
      `Step 1: Divide to find how many groups of ${g} fit in ${T}: ${T} ÷ ${g}.\nStep 2: ${g} × ${q} = ${g * q}, with ${r} left over, so ${q} full ${box} (the ${r} extra ${thing} do not fill a box).\nStep 3: ${q} − ${k} = ${q - k} full ${box} are left.\nWhy not ${q + 1}? Only FULL ${box} count, and ${r} ${thing} are not enough to fill one.`); });
  [[3, 4, 8, 'Mia ran', 'mile'], [5, 4, 12, 'Leo poured', 'liter']].forEach(([a, b, d, nm, unit]) => {
    E(K, id(), 'MA.4.AR.1.2', 3, `${nm} ${a}/${d} ${unit} on Monday and ${b}/${d} ${unit} on Tuesday.`,
      [`Which expression shows the total amount?`, [`${a}/${d} + ${b}/${d}`, `${a}/${d} × ${b}/${d}`, `${a + b}/${d + d}`, `${b}/${d} − ${a}/${d}`]],
      [`What is the total amount, in ${unit}s?`, [`${a + b}/${d}`, `${a + b}/${2 * d}`, `${a * b}/${d}`, `${Math.abs(b - a)}/${d}`]],
      `Step 1: "Total" means add the two amounts. Both are ${d}ths of a ${unit}.\nStep 2: Same denominator: add the numerators, ${a} + ${b} = ${a + b}.\nStep 3: The total is ${a + b}/${d} ${unit}${a + b > d ? ` (more than 1 whole ${unit})` : ''}.\nWhy not ${a + b}/${2 * d}? The pieces stay the same size; you only count more of them.`); });
}
/* Grade 5 */
{ const K = '5'; let n = 0; const id = () => idf(5, ++n);
  [[6.75, 3.4, 20, 'a notebook', 'a pen'], [8.25, 4.6, 15, 'a sandwich', 'a juice']].forEach(([x, y, pay, a, b]) => { const s = +(x + y).toFixed(2), ch = +(pay - s).toFixed(2);
    E(K, id(), 'MA.5.M.2.1', 3, `Ana buys ${a} for ${money(x)} and ${b} for ${money(y)}. She pays with a ${money(pay)} bill.`,
      [`Which expression shows her change?`, [`${pay} − (${x.toFixed(2)} + ${y.toFixed(2)})`, `${pay} − ${x.toFixed(2)} + ${y.toFixed(2)}`, `(${x.toFixed(2)} + ${y.toFixed(2)}) − ${pay}`, `${pay} + ${x.toFixed(2)} − ${y.toFixed(2)}`]],
      [`How much change does she get?`, [money(ch), money(+(pay - x + y).toFixed(2)), money(s), money(+(ch + 1).toFixed(2))]],
      `Step 1: Find what she spends in all, then take that away from ${money(pay)}.\nStep 2: ${x.toFixed(2)} + ${y.toFixed(2)} = ${s.toFixed(2)}. Line up the decimal points.\nStep 3: ${pay}.00 − ${s.toFixed(2)} = ${ch.toFixed(2)}, so her change is ${money(ch)}.\nWhy the parentheses? Both items are paid for, so both prices come out of the ${money(pay)}.`); });
  [[3, 4, 2, 'cups of trail mix', 'snack bags', 'snack bag', 'cup'], [2, 3, 2, 'yards of ribbon', 'bows', 'bow', 'yard']].forEach(([w, f, k, thing, grp, one, unit]) => {
    E(K, id(), 'MA.5.FR.2.4', 3, `Sam has ${w} ${thing}. Each ${one} uses 1/${f} of a ${unit}. Sam makes as many ${grp} as possible, then gives away ${k} of them.`,
      [`Which expression shows how many ${grp} Sam can make?`, [`${w} ÷ 1/${f}`, `${w} × 1/${f}`, `1/${f} ÷ ${w}`, `${w} + ${f}`]],
      [`How many ${grp} does Sam have left?`, [w * f - k, w * f, w * f + k, w + f - k]],
      `Step 1: Find how many 1/${f} parts fit in ${w} wholes. Each whole has ${f} of them.\nStep 2: ${w} ÷ 1/${f} = ${w} × ${f} = ${w * f} ${grp}.\nStep 3: ${w * f} − ${k} = ${w * f - k} ${grp} left.\nWhy does dividing by 1/${f} give more? Small pieces fit many times into a whole.`); });
}
/* Grade 6 */
{ const K = '6'; let n = 0; const id = () => idf(6, ++n);
  [[6, 9, 8, 10, 'apples'], [4, 7, 6, 9.6, 'markers']].forEach(([n1, p1, n2, p2, thing]) => { const u1 = p1 / n1, u2 = p2 / n2, best = u1 < u2 ? 'Store A' : 'Store B';
    E(K, id(), 'MA.6.AR.3.2', 3, `Store A sells ${n1} ${thing} for ${money(p1)}. Store B sells ${n2} ${thing} for ${money(p2)}.`,
      [`What is the unit price at Store A?`, [money(u1), money(+(n1 / p1).toFixed(2)), money(p1 - n1), money(p1 * n1)]],
      [`Which store has the better buy, and why?`, [`${best}, because one costs ${money(Math.min(u1, u2))} there instead of ${money(Math.max(u1, u2))}`, `${best === 'Store A' ? 'Store B' : 'Store A'}, because one costs ${money(Math.min(u1, u2))} there instead of ${money(Math.max(u1, u2))}`, `Store ${n2 > n1 ? 'B' : 'A'}, because you get more ${thing}`, `Store ${p1 < p2 ? 'A' : 'B'}, because the total price is lower`]],
      `Step 1: A unit price is the cost of ONE: divide the price by the number of ${thing}.\nStep 2: Store A: ${p1} ÷ ${n1} = ${money(u1)}. Store B: ${p2} ÷ ${n2} = ${money(u2)}.\nStep 3: The lower unit price, ${money(Math.min(u1, u2))}, is the better buy: ${best}.\nWhy not just compare totals? The stores sell different numbers of ${thing}, so compare the price of one.`); });
  [[25, 32, 'students', 'ride a bike to school'], [40, 45, 'seeds', 'sprouted']].forEach(([p, N, thing, what]) => {
    E(K, id(), 'MA.6.AR.3.4', 2, `In a group of ${N} ${thing}, ${p}% ${what}.`,
      [`Which fraction is equal to ${p}%?`, [p === 25 ? '1/4' : '2/5', `1/${p}`, `${p}/10`, `1/${100 - p}`]],
      [`How many of the ${thing} ${what}?`, [N * p / 100, p, N - N * p / 100, N * p / 10]],
      `Step 1: Percent means "out of 100", so ${p}% = ${p}/100. Simplify it.\nStep 2: ${p}/100 = ${p === 25 ? '1/4' : '2/5'}.\nStep 3: ${p === 25 ? '1/4' : '2/5'} of ${N} = ${N} ÷ ${p === 25 ? 4 : 5}${p === 25 ? '' : ' × 2'} = ${N * p / 100} ${thing}.\nWhy turn the percent into a fraction? A simple fraction makes the multiplying easy.`); });
}
/* Grade 7 */
{ const K = '7'; let n = 0; const id = () => idf(7, ++n);
  [[48, 20, 'tip'], [60, 15, 'tip']].forEach(([M, t]) => { const tip = M * t / 100, tot = M + tip;
    E(K, id(), 'MA.7.AR.3.1', 2, `A family's dinner costs ${money(M)}. They leave a ${t}% tip.`,
      [`How much is the tip?`, [money(tip), money(t), money(M * t / 10), money(M - tip)]],
      [`What is the total cost with the tip?`, [money(tot), money(M - tip), money(M + t), money(tip)]],
      `Step 1: Change ${t}% to a decimal, ${t / 100}, and multiply by the cost.\nStep 2: ${t / 100} × ${M} = ${tip}, so the tip is ${money(tip)}.\nStep 3: ${money(M)} + ${money(tip)} = ${money(tot)}.\nWhy add? A tip is paid on top of the price.`); });
  [[80, 25, 8], [120, 30, 6]].forEach(([P, d, tax]) => { const sale = P * (1 - d / 100), withTax = +(sale * (1 + tax / 100)).toFixed(2);
    E(K, id(), 'MA.7.AR.3.1', 3, `A bike costs ${money(P)}. It is on sale for ${d}% off, and then ${tax === 8 ? 'an' : 'a'} ${tax}% sales tax is added to the sale price.`,
      [`What is the sale price before tax?`, [money(sale), money(P - d), money(P * d / 100), money(P * (1 + d / 100))]],
      [`What is the final price with tax?`, [money(withTax), money(+(P * (1 + tax / 100)).toFixed(2)), money(+(sale + tax).toFixed(2)), money(+(P * (1 - (d - tax) / 100)).toFixed(2))]],
      `Step 1: Find the discount first: ${d}% of ${money(P)}.\nStep 2: ${d / 100} × ${P} = ${P * d / 100}. ${money(P)} − ${money(P * d / 100)} = ${money(sale)}.\nStep 3: Tax: ${tax / 100} × ${sale} = ${(sale * tax / 100).toFixed(2)}. ${money(sale)} + ${money(+(sale * tax / 100).toFixed(2))} = ${money(withTax)}.\nWhy is tax on the sale price? Tax is charged on what you actually pay, after the discount.`); });
}
/* Grade 8 */
{ const K = '8'; let n = 0; const id = () => idf(8, ++n);
  [[30, 15, 10, 20], [24, 18, 60, 12]].forEach(([fa, ma, fb, mb]) => { const x = (fb - fa) / (ma - mb), y = fa + ma * x;
    E(K, id(), 'MA.8.AR.4.1', 3, `Gym A charges $${fa} to join and $${ma} per month. Gym B charges $${fb} to join and $${mb} per month. Let x be the number of months and y the total cost.`,
      [`Which system of equations shows the two gyms?`, [`y = ${ma}x + ${fa} and y = ${mb}x + ${fb}`, `y = ${fa}x + ${ma} and y = ${fb}x + ${mb}`, `y = ${ma}x − ${fa} and y = ${mb}x − ${fb}`, `y = ${ma + fa}x and y = ${mb + fb}x`]],
      [`After how many months do the two gyms cost the same?`, [x, x + 1, Math.abs(fb - fa), Math.round(y / 10)]],
      `Step 1: Each total = (cost per month × months) + joining fee, so y = ${ma}x + ${fa} and y = ${mb}x + ${fb}.\nStep 2: Set them equal: ${ma}x + ${fa} = ${mb}x + ${fb}, so ${ma - mb}x = ${fb - fa}.\nStep 3: x = ${fb - fa} ÷ ${ma - mb} = ${x}. Both cost $${y} after ${x} months.\nWhy set them equal? "Cost the same" means both y-values are equal, which is where the lines cross.`); });
  [[6, 8, 'A ladder', 'the wall', 'the ground'], [9, 12, 'A ramp', 'the platform', 'the floor']].forEach(([a, b, thing]) => { const c = Math.sqrt(a * a + b * b);
    E(K, id(), 'MA.8.GR.1.1', 2, `${thing} reaches ${b} feet up. Its bottom is ${a} feet out from the base. Together they make a right triangle.`,
      [`Which equation can find L, the length of ${thing.toLowerCase().replace(/^a /, 'the ')}?`, [`${a}² + ${b}² = L²`, `${a} + ${b} = L`, `${b}² − ${a}² = L²`, `${a}² + L² = ${b}²`]],
      [`How long is it?`, [`${c} feet`, `${a + b} feet`, `${Math.sqrt(b * b - a * a).toFixed(1)} feet`, `${a * a + b * b} feet`]],
      `Step 1: ${thing} is the hypotenuse, the side across from the right angle, so use a² + b² = c² with c = L.\nStep 2: ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}.\nStep 3: L = √${a * a + b * b} = ${c} feet.\nWhy is L the longest side? The side across from the right angle is always the longest.`); });
}

for (const key in out){ if (!BANK[key]) continue; BANK[key].items.push(...out[key]); report.added[key] = out[key].length; }
for (const key in out) for (const it of out[key]) if (/NaN|undefined|Infinity/.test(JSON.stringify(it))) report.bad.push(it.id + ': NaN/undefined in text');
if (report.bad.length) console.warn('m-two.js:', report.bad);
Object.defineProperty(BANK, '_mathTwo', { value: report, enumerable: false });
}
