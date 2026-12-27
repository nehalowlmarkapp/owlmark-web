/* More FAST-style math formats for Grades 3-8 (second set): new skills in drop-down, select-all, table and typed-fraction
   form, so full tests can keep showing fresh new-format questions. Same builders and rules as m-types.js; ids g3v-, g4v-, ...
   Original content, fixed seed. Every why uses numbered steps; step 1 is the hint and never gives the answer away. */
{
const BANK = window.OWL_BANK;
let seed = 20261219;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const f = n => Number(n).toLocaleString('en-US');
const uniq = a => new Set(a.map(String)).size === a.length;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (n, d) => `${n}/${d}`;
const PIECE = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 12: 'twelfths' };
const money = x => '$' + (Number.isInteger(x) ? x : x.toFixed(2));
const tmin = s => { const m = s.match(/^(\d+):(\d\d)/); return m ? +m[1] * 60 + +m[2] : NaN; };
const report = { added: {}, bad: [] };

// Builders. cat comes from the bank: the category most items with this benchmark already use.
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
const out = {};
const sigs = new Set(); // same question twice (random numbers can repeat): keep the first
function put(key, it){
  const sig = key + JSON.stringify([it.stem, it.text, it.rows, it.choices, it.opts, it.answer]); if (sigs.has(sig)) return; sigs.add(sig);
  const cat = catFor(key, it.code); if (!cat){ report.bad.push(it.id + ': no category for ' + it.code); return; }
  const { code, ...rest } = it; (out[key] = out[key] || []).push({ ...rest, cat, align: { 'FL-BEST': code } });
}
// Select all: right and wrong answer lists, shuffled.
function MS(key, id, code, diff, stem, ok, no, why){
  no = no.filter(x => !ok.includes(x)); // a wrong choice that reads the same as a right one is dropped
  const all = shuf([...ok.map(c => [c, 1]), ...no.map(c => [c, 0])]);
  if (!uniq(all.map(x => x[0]))) { report.bad.push(id + ': repeated choice'); return; }
  put(key, { id, code, diff, type: 'multi', stem, choices: all.map(x => x[0]), answer: all.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), why });
}
// Table with one box per row (Yes / No, or other columns).
function TB(key, id, code, diff, stem, rows, why, cols = ['Yes', 'No']){
  rows = shuf(rows);
  put(key, { id, code, diff, type: 'match', grid: true, stem, opts: cols, rows: rows.map(r => [r[0]]), answer: rows.map(r => r[1] === true ? cols[0] : r[1] === false ? cols[1] : r[1]), why });
}
// Drop-down menus in a sentence: text with {0}, {1}; opts per blank (right answer listed first, then shuffled).
function DD(key, id, code, diff, stem, text, opts, why){
  const o = opts.map(l => l.map(String).filter((x, i, a) => a.indexOf(x) === i));
  for (const l of o) if (l.length < 2) { report.bad.push(id + ': drop-down needs 2+ options'); return; }
  const num = x => parseFloat(x.replace(/[$,]/g, '').replace('−', '-'));
  const sortL = l => l.every(x => !isNaN(tmin(x))) ? l.slice().sort((a, b) => tmin(a) - tmin(b))
    : l.every(x => /^[$\d.,−-]+$/.test(x)) ? l.slice().sort((a, b) => num(a) - num(b)) : shuf(l);
  put(key, { id, code, diff, type: 'drop', stem, text, opts: o.map(sortL), answer: o.map(l => l[0]), why });
}
// Typed fraction or number (equation editor).
function FE(key, id, code, diff, stem, value, shown, unit, why){ put(key, { id, code, diff, type: 'entry', frac: /\//.test(shown), stem, answer: value, shownAns: shown, unit: unit || '', why }); }
const id3 = (g, n) => `g${g}v-${String(n).padStart(4, '0')}`;
const N = n => n < 0 ? '−' + (-n) : String(n);
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
const R = 8; // versions per template (repeats are dropped)

/* ---------------- Grade 3 ---------------- */
{ const K = '3'; let n = 0; const id = () => id3(3, ++n);
  // Place value (NSO.1.1): name the place and value of a digit.
  for (let v = 0; v < R; v++){
    let x, k; do { x = ri(1023, 9987); k = ri(1, 3); } while (Math.floor(x / 10 ** k) % 10 === 0 || new Set(String(x)).size < 4);
    const d = Math.floor(x / 10 ** k) % 10;
    DD(K, id(), 'MA.3.NSO.1.1', 2, `Look at the number ${f(x)}. Complete the sentence.`, `In ${f(x)}, the digit ${d} is in the {0} place, so its value is {1}.`,
      [[PLACE[k], PLACE[k - 1], PLACE[k + 1] || 'ones', 'ones'], [f(d * 10 ** k), String(d), f(d * 10 ** (k - 1) || d * 10), f(d * 10 ** (k + 1))]],
      `Step 1: Name the places from the right: ones, tens, hundreds, thousands.\nStep 2: Count to the digit ${d}: it is in the ${PLACE[k]} place.\nStep 3: ${d} ${PLACE[k]} = ${d} × ${f(10 ** k)} = ${f(d * 10 ** k)}.\nWhy does the place matter? The same digit is worth 10 times more each place you move to the left.`);
  }
  // Compare 4-digit numbers (NSO.1.3): table.
  for (let v = 0; v < R; v++){
    const a = ri(2000, 9800), rows = [[`${f(a)} and ${f(a + ri(1, 9) * 100)}`, '<'], [`${f(a + 10)} and ${f(a + 1)}`, '>'], [`${f(a)} and ${f(Math.floor(a / 1000) * 1000 + a % 1000)}`, '='], [`${f(a + ri(1, 9) * 1000 > 9999 ? a - 1000 : a + 1000)} and ${f(a)}`, a + 1000 > 9999 ? '<' : '>']];
    TB(K, id(), 'MA.3.NSO.1.3', 2, 'Compare the first number to the second number in each row. Click >, < or =.', rows,
      `Step 1: Compare the digits from the left: thousands first, then hundreds, then tens, then ones.\nStep 2: The first place where the digits are different decides which number is greater.\nStep 3: ${rows.map(r => r[0].replace(' and ', ` ${r[1]} `)).join('; ')}.\nWhy start on the left? The left digit is worth the most, so it matters most.`, ['>', '<', '=']);
  }
  // Multiply by multiples of 10 (NSO.2.3): select all.
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), t = ri(2, 9) * 10, p = a * t;
    MS(K, id(), 'MA.3.NSO.2.3', 2, `Select all of the expressions that are equal to ${a} × ${t}.`,
      [`${a} × ${t / 10} × 10`, `${a * t / 10} tens`, `${t} × ${a}`],
      [`${a} × ${t / 10}`, `${a} + ${t}`, `${a} × ${t / 10} × 100`],
      `Step 1: ${t} is ${t / 10} tens, so first find ${a} × ${t / 10}.\nStep 2: ${a} × ${t / 10} = ${a * t / 10}, so ${a} × ${t} = ${a * t / 10} tens = ${p}.\nStep 3: ${a} × ${t / 10} × 10 = ${p}; ${a * t / 10} tens = ${p}; ${t} × ${a} = ${p}. The others are ${a * t / 10}, ${a + t} and ${f(p * 10)}.\nWhy think in tens? Multiplying by a multiple of 10 is a basic fact, then times 10.`);
  }
  // Unknown in multiplication / division (AR.2.3): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(3, 9), b = ri(3, 9), p = a * b, k = v % 2;
    DD(K, id(), 'MA.3.AR.2.3', 2, 'Complete the sentence.', k ? `In ${p} ÷ n = ${a}, the unknown n is {0}, because ${a} × {1} = ${p}.` : `In n × ${a} = ${p}, the unknown n is {0}, because ${p} ÷ ${a} = {1}.`,
      [[b, b + 1, p - a, a], [b, b + 1, p - a, a]].map(l => l.filter((x, i, A) => A.indexOf(x) === i && x > 0)),
      `Step 1: Use the fact family: multiplication and division undo each other.\nStep 2: ${k ? `${p} ÷ n = ${a} means ${a} × n = ${p}.` : `n × ${a} = ${p} means n = ${p} ÷ ${a}.`}\nStep 3: ${a} × ${b} = ${p}, so n = ${b}.\nWhy a fact family? ${a}, ${b} and ${p} go together in four facts: two times and two divides.`);
  }
  // Multiples and even/odd (AR.3.1 / AR.3.2): select all.
  for (let v = 0; v < R; v++){
    const m = ri(3, 9), ok = [m * ri(2, 4), m * ri(5, 7), m * ri(8, 10)], no = [m * ri(2, 9) + 1, m * ri(3, 9) - 1].filter(x => x % m);
    MS(K, id(), 'MA.3.AR.3.2', 2, `Select all of the numbers that are multiples of ${m}.`, ok.map(String), no.map(String),
      `Step 1: A multiple of ${m} is what you get when you skip count by ${m}, or multiply ${m} by a whole number.\nStep 2: ${ok.map(x => `${x} = ${m} × ${x / m}`).join(', ')}.\nStep 3: ${no.map(x => `${x} ÷ ${m} = ${Math.floor(x / m)} R ${x % m}`).join(', ')}, so ${no.length > 1 ? 'they are' : 'it is'} not a multiple.\nWhy check for a remainder? A multiple of ${m} divides by ${m} with nothing left over.`);
  }
  // Units (M.1.1): table.
  for (let v = 0; v < R; v++){
    const all = [['a paper clip', 'Grams'], ['a bag of potatoes', 'Kilograms'], ['a grape', 'Grams'], ['a bicycle', 'Kilograms'], ['a pencil', 'Grams'], ['a large dog', 'Kilograms'], ['a slice of bread', 'Grams'], ['a suitcase full of clothes', 'Kilograms']];
    const rows = shuf(all).slice(0, 4);
    TB(K, id(), 'MA.3.M.1.1', 1, 'Which unit is best for measuring the mass of each object? Click Grams or Kilograms.', rows,
      `Step 1: A gram is very light, like a paper clip. A kilogram is 1,000 grams, like a big bag of flour.\nStep 2: ${rows.map(r => `${r[0]}: ${r[1].toLowerCase()}`).join('; ')}.\nStep 3: Light things use grams; heavy things use kilograms.\nWhy pick the right unit? It keeps the numbers easy to read: a dog is about 30 kilograms, not 30,000 grams.`, ['Grams', 'Kilograms']);
  }
  // Quadrilaterals (GR.1.2): table.
  for (let v = 0; v < R; v++){
    const all = [['4 right angles and 4 sides of equal length', 'Square'], ['4 right angles, with opposite sides of equal length but not all 4 equal', 'Rectangle'], ['4 sides of equal length and no right angles', 'Rhombus'], ['Exactly one pair of parallel sides', 'Trapezoid']];
    const rows = shuf(all).slice(0, 3 + (v % 2));
    TB(K, id(), 'MA.3.GR.1.2', 2, 'Read each description of a quadrilateral. Click the best name for each one.', rows,
      `Step 1: Check the angles first (right angles or not), then the side lengths, then parallel sides.\nStep 2: ${rows.map(r => `${r[0]} → ${r[1].toLowerCase()}`).join('; ')}.\nStep 3: A square is also a rectangle and a rhombus, but "square" is the best name when it has both.\nWhy the BEST name? It tells the most about the shape.`, ['Square', 'Rectangle', 'Rhombus', 'Trapezoid']);
  }
  // Two-step word problems (AR.1.2): drop-down with the operations.
  for (let v = 0; v < R; v++){
    const g = ri(3, 8), e = ri(4, 9), u0 = ri(5, 25), u = u0 < g * e ? u0 : 6 + u0 % (g * e - 7), tot = g * e - u; // never uses more markers than there are
    DD(K, id(), 'MA.3.AR.1.2', 3, `A teacher buys ${g} boxes of markers with ${e} markers in each box. The class uses ${u} markers.`, `To find how many markers are left, first {0}, then {1}. There are {2} markers left.`,
      [[`multiply ${g} × ${e}`, `add ${g} + ${e}`, `divide ${g * e} ÷ ${g}`], [`subtract ${u}`, `add ${u}`, `multiply by ${u}`], [tot, g * e + u, g + e - u > 0 ? g + e + u : g * e, g * e]],
      `Step 1: Find how many markers there were: ${g} equal boxes of ${e} means multiply.\nStep 2: ${g} × ${e} = ${g * e} markers.\nStep 3: The class used some, so subtract: ${g * e} − ${u} = ${tot}.\nWhy multiply first? You need the total before you can take any away.`);
  }
}

/* ---------------- Grade 4 ---------------- */
{ const K = '4'; let n = 0; const id = () => id3(4, ++n);
  // Rounding (NSO.1.3): drop-down.
  for (let v = 0; v < R; v++){
    let x; do { x = ri(12000, 98000) + ri(1, 999); } while (Math.floor(x / 100) % 10 === 5 || Math.floor(x / 10) % 10 === 5);
    const h = Math.round(x / 100) * 100, t = Math.round(x / 1000) * 1000;
    DD(K, id(), 'MA.4.NSO.1.3', 2, 'Complete the sentence.', `${f(x)} rounded to the nearest hundred is {0}, and rounded to the nearest thousand is {1}.`,
      [[f(h), f(h === Math.floor(x / 100) * 100 ? h + 100 : h - 100), f(t), f(Math.round(x / 10) * 10)], [f(t), f(t === Math.floor(x / 1000) * 1000 ? t + 1000 : t - 1000), f(h), f(Math.round(x / 10000) * 10000)]],
      `Step 1: To round, look at the digit one place to the right of the place you are rounding to.\nStep 2: Nearest hundred: the tens digit is ${Math.floor(x / 10) % 10}, so round ${Math.floor(x / 10) % 10 >= 5 ? 'up' : 'down'} to ${f(h)}.\nStep 3: Nearest thousand: the hundreds digit is ${Math.floor(x / 100) % 10}, so round ${Math.floor(x / 100) % 10 >= 5 ? 'up' : 'down'} to ${f(t)}.\nWhy 5 or more rounds up? Halfway and beyond is closer to the next one.`);
  }
  // Compare multi-digit numbers (NSO.1.4): table.
  for (let v = 0; v < R; v++){
    const a = ri(100000, 899999), rows = [[`${f(a)} and ${f(a + 10000)}`, '<'], [`${f(a + 9)} and ${f(a + 90)}`, '<'], [`${f(a)} and ${f(a)}`, '='], [`${f(a + 100000)} and ${f(a + 99999)}`, '>']];
    TB(K, id(), 'MA.4.NSO.1.4', 2, 'Compare the first number to the second number in each row. Click >, < or =.', rows,
      `Step 1: Line the numbers up by place and compare from the left.\nStep 2: Find the first place where the digits differ; the bigger digit there means the bigger number.\nStep 3: ${rows.map(r => r[0].replace(' and ', ` ${r[1]} `)).join('; ')}.\nWhy not just look at the last digits? The left digits are worth much more.`, ['>', '<', '=']);
  }
  // Division strategies (NSO.2.4): select all.
  for (let v = 0; v < R; v++){
    const d = ri(3, 8), q = ri(12, 29), N0 = d * q, t = Math.floor(q / 10) * 10, r = q - t;
    MS(K, id(), 'MA.4.NSO.2.4', 3, `Select all of the expressions that are equal to ${N0} ÷ ${d}.`,
      [`(${d * t} ÷ ${d}) + (${d * r} ÷ ${d})`, `${q}`, `${t} + ${r}`],
      [`${N0} ÷ ${d * 2}`, `(${d * t} ÷ ${d}) + ${d * r}`, `${q + 10}`],
      `Step 1: Break ${N0} into parts that are easy to divide by ${d}: ${d * t} and ${d * r}.\nStep 2: ${d * t} ÷ ${d} = ${t} and ${d * r} ÷ ${d} = ${r}.\nStep 3: ${t} + ${r} = ${q}, so ${N0} ÷ ${d} = ${q}.\nWhy break it apart? Dividing each part and adding gives the same answer as dividing all at once.`);
  }
  // Decimal and fraction equivalence (FR.1.2): table.
  for (let v = 0; v < R; v++){
    const t = ri(1, 9), rows = [[`${t}/10`, true], [`${t * 10}/100`, true], [`0.${t}0`, true], [`${t}/100`, false], [`0.0${t}`, false]];
    TB(K, id(), 'MA.4.FR.1.2', 2, `Is each number equal to 0.${t}? Click Yes or No for each one.`, rows.slice(v % 2, v % 2 + 4).concat(v % 2 ? [] : []),
      `Step 1: 0.${t} means ${t} tenths.\nStep 2: ${t} tenths = ${t}/10 = ${t * 10}/100 = 0.${t}0.\nStep 3: ${t}/100 and 0.0${t} are ${t} HUNDREDTHS, ten times smaller.\nWhy does 0.${t}0 still equal 0.${t}? A zero at the end after the decimal point adds no value.`);
  }
  // Compare decimals (NSO.1.5): table.
  for (let v = 0; v < R; v++){
    const a = ri(1, 9), b = ri(1, 8), rows = [[`0.${a} and 0.${a}${ri(1, 9)}`, '<'], [`0.${b + 1} and 0.${b}9`, '>'], [`0.${a}0 and 0.${a}`, '='], [`0.0${b} and 0.${b}`, '<']];
    TB(K, id(), 'MA.4.NSO.1.5', 2, 'Compare the first number to the second number in each row. Click >, < or =.', rows,
      `Step 1: Write both numbers with the same number of decimal places (add a zero if needed).\nStep 2: Then compare like whole numbers: tenths first, then hundredths.\nStep 3: ${rows.map(r => r[0].replace(' and ', ` ${r[1]} `)).join('; ')}.\nWhy add a zero? 0.${b + 1} = 0.${b + 1}0, which makes it easy to compare with 0.${b}9.`, ['>', '<', '=']);
  }
  // Angles that add (GR.1.3): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(25, 70), b = ri(20, 80), k = v % 2;
    DD(K, id(), 'MA.4.GR.1.3', 2, 'Complete the sentence.', k ? `A straight angle measures 180°. It is split into two angles. One is ${a + b}°, so the other is {0}°.` : `Angle ABC is split into two angles of ${a}° and ${b}°. Angle ABC measures {0}°.`,
      [k ? [180 - a - b, a + b, 90 - a - b > 0 ? 90 - a - b : 360 - a - b, 180 + a + b] : [a + b, Math.abs(a - b), 180 - a - b, a * 2]],
      `Step 1: When an angle is split into parts, the parts add up to the whole angle.\nStep 2: ${k ? `The whole is 180°, so subtract the part you know: 180 − ${a + b}.` : `Add the two parts: ${a} + ${b}.`}\nStep 3: The answer is ${k ? 180 - a - b : a + b}°.\nWhy add? Angle measures are additive, like lengths.`);
  }
  // Unknown factor (AR.2.2): select all.
  for (let v = 0; v < R; v++){
    const a = ri(4, 9), b = ri(6, 12), p = a * b;
    MS(K, id(), 'MA.4.AR.2.2', 2, `Select all of the equations where n = ${b} makes the equation true.`,
      [`n × ${a} = ${p}`, `${p} ÷ n = ${a}`, `${a} × n = ${p}`],
      [`n + ${a} = ${p}`, `${p} ÷ ${b} = n + ${a}`, `n × ${a + 1} = ${p}`],
      `Step 1: Put ${b} in place of n in each equation, then check both sides.\nStep 2: ${b} × ${a} = ${p}; ${p} ÷ ${b} = ${a}; ${a} × ${b} = ${p}.\nStep 3: ${b} + ${a} = ${a + b}, not ${p}; ${p} ÷ ${b} = ${a}, but ${b} + ${a} = ${a + b}; ${b} × ${a + 1} = ${b * (a + 1)}.\nWhy test each one? Only an equation that is true for n = ${b} counts.`);
  }
  // Measurement money/time (M.2.1): drop-down.
  for (let v = 0; v < R; v++){
    const p = ri(3, 9) + pick([0.25, 0.5, 0.75]), q = ri(2, 4), pay = 20 + 10 * (q * p > 20), tot = +(p * q).toFixed(2);
    DD(K, id(), 'MA.4.M.2.1', 3, `A ticket costs ${money(p)}. Ari buys ${q} tickets and pays with ${money(pay)}.`, `The tickets cost {0} in all, so Ari gets {1} in change.`,
      [[money(tot), money(p + q), money(+(tot + 1).toFixed(2)), money(+(pay - tot).toFixed(2))], [money(+(pay - tot).toFixed(2)), money(tot), money(+(pay - p).toFixed(2)), money(+(pay - tot + 1).toFixed(2))]],
      `Step 1: Find the total cost: ${q} tickets × ${money(p)} each.\nStep 2: ${q} × ${money(p)} = ${money(tot)}.\nStep 3: Change: ${money(pay)} − ${money(tot)} = ${money(+(pay - tot).toFixed(2))}.\nWhy subtract? Change is what is left of the money after paying.`);
  }
}

/* ---------------- Grade 5 ---------------- */
{ const K = '5'; let n = 0; const id = () => id3(5, ++n);
  const DPL = ['tenths', 'hundredths', 'thousandths'];
  // Decimal place value (NSO.1.1): drop-down.
  for (let v = 0; v < R; v++){
    let x; do { x = ri(1, 9) + ri(101, 999) / 1000; } while (new Set(x.toFixed(3).replace('.', '')).size < 4);
    const s = x.toFixed(3), k = ri(0, 2), d = +s[2 + k];
    if (!d) continue;
    DD(K, id(), 'MA.5.NSO.1.1', 2, `Look at the number ${s}. Complete the sentence.`, `In ${s}, the digit ${d} is in the {0} place, so its value is {1}.`,
      [[DPL[k], ...DPL.filter((_, j) => j !== k), 'ones'], [(d / 10 ** (k + 1)).toFixed(k + 1), String(d), (d / 10 ** (k + 2)).toFixed(k + 2), (d / 10 ** k).toFixed(k)]],
      `Step 1: After the decimal point the places are tenths, hundredths, then thousandths.\nStep 2: The digit ${d} is ${k + 1} place${k ? 's' : ''} after the point: the ${DPL[k]} place.\nStep 3: ${d} ${DPL[k]} = ${(d / 10 ** (k + 1)).toFixed(k + 1)}.\nWhy smaller each place? Each place to the right is worth 1/10 of the place before it.`);
  }
  // Rounding decimals (NSO.1.5): drop-down.
  for (let v = 0; v < R; v++){
    let x; do { x = ri(1, 49) + ri(101, 999) / 1000; } while ([1, 2].some(k => Math.floor(x * 10 ** k) % 10 === 5) || Math.round(x * 1000) % 10 === 5);
    const t = (Math.round(x * 10) / 10).toFixed(1), h = (Math.round(x * 100) / 100).toFixed(2);
    DD(K, id(), 'MA.5.NSO.1.5', 2, 'Complete the sentence.', `${x.toFixed(3)} rounded to the nearest tenth is {0}, and rounded to the nearest hundredth is {1}.`,
      [[t, (Math.floor(x * 10) / 10 === +t ? +t + 0.1 : +t - 0.1).toFixed(1), String(Math.round(x)), h], [h, (Math.floor(x * 100) / 100 === +h ? +h + 0.01 : +h - 0.01).toFixed(2), t, x.toFixed(3)]],
      `Step 1: Look one place to the right of the place you round to.\nStep 2: Nearest tenth: the hundredths digit is ${Math.floor(x * 100) % 10}, so the answer is ${t}.\nStep 3: Nearest hundredth: the thousandths digit is ${Math.round(x * 1000) % 10}, so the answer is ${h}.\nWhy look one place over? That digit shows whether you are past the halfway point.`);
  }
  // Multiply/divide by powers of 10 (NSO.2.5): table.
  for (let v = 0; v < R; v++){
    const a = ri(11, 99) / 10, rows = [[`${a} × 10 = ${(a * 10).toFixed(0)}`, true], [`${a} × 100 = ${(a * 10).toFixed(0)}`, false], [`${a} ÷ 10 = ${(a / 10).toFixed(2)}`, true], [`${a} × 0.1 = ${(a * 10).toFixed(0)}`, false]];
    TB(K, id(), 'MA.5.NSO.2.5', 2, 'Is each equation true? Click Yes or No for each one.', rows,
      `Step 1: Times 10 moves each digit one place to the left; times 100 moves two places. Divide by 10 or times 0.1 moves one place to the right.\nStep 2: ${a} × 10 = ${(a * 10).toFixed(0)}, ${a} × 100 = ${(a * 100).toFixed(0)}, ${a} ÷ 10 = ${(a / 10).toFixed(2)}, ${a} × 0.1 = ${(a / 10).toFixed(2)}.\nStep 3: Compare each with the equation.\nWhy is × 0.1 the same as ÷ 10? Taking one tenth of a number divides it into 10 equal parts.`);
  }
  // Fractions as division (FR.1.1): drop-down.
  for (let v = 0; v < R; v++){
    const p = ri(3, 8), s = ri(2, 5); if (p === s) continue;
    DD(K, id(), 'MA.5.FR.1.1', 2, `${p} friends share ${s} pizzas equally. Complete the sentence.`, `Each friend gets ${s} ÷ ${p} = {0} of a pizza.`,
      [[`${s}/${p}`, `${p}/${s}`, `1/${p}`, `${s}/${p + s}`]],
      `Step 1: Sharing equally means divide: the pizzas ÷ the friends.\nStep 2: ${s} ÷ ${p} can be written as the fraction ${s}/${p}.\nStep 3: So each friend gets ${s}/${p} of a pizza${s > p ? ', which is more than one whole' : ''}.\nWhy is a fraction a division? The top number is shared into the bottom number of equal parts.`);
  }
  // Classify triangles (GR.1.1): table.
  for (let v = 0; v < R; v++){
    const a = ri(30, 70), b = ri(30, 75), obt = ri(95, 130), r2 = ri(25, 65);
    const rows = [[`${a}°, ${b}°, ${180 - a - b}°`, 180 - a - b > 90 ? 'Obtuse' : 180 - a - b === 90 ? 'Right' : 'Acute'], [`90°, ${r2}°, ${90 - r2}°`, 'Right'], [`${obt}°, ${ri(10, 180 - obt - 10)}°, and a third angle`, 'Obtuse']];
    TB(K, id(), 'MA.5.GR.1.1', 2, 'Classify each triangle by its angles. Click one box in each row.', rows,
      `Step 1: Find the biggest angle of each triangle and compare it with 90°.\nStep 2: All angles less than 90° = acute; one angle exactly 90° = right; one angle more than 90° = obtuse.\nStep 3: ${rows.map(r => `${r[0]} → ${r[1].toLowerCase()}`).join('; ')}.\nWhy only one big angle? The three angles add to 180°, so a triangle can have at most one angle of 90° or more.`, ['Acute', 'Right', 'Obtuse']);
  }
  // Conversions (M.1.1): drop-down.
  for (const [big, small, k, q] of [['kilometers', 'meters', 1000, 3.5], ['liters', 'milliliters', 1000, 2.25], ['kilograms', 'grams', 1000, 4.2], ['meters', 'centimeters', 100, 6.4], ['feet', 'inches', 12, 4.5], ['gallons', 'quarts', 4, 3.5], ['hours', 'minutes', 60, 2.5], ['pounds', 'ounces', 16, 2.5]]){
    DD(K, id(), 'MA.5.M.1.1', 2, 'Complete the sentence.', `${q} ${big} is equal to {0} ${small}.`,
      [[f(q * k), f(q * k / 10), f(q * k * 10), String(+(q / k).toFixed(4))]],
      `Step 1: One of the ${big} is ${f(k)} ${small}.\nStep 2: Going from a bigger unit to a smaller unit, multiply: ${q} × ${f(k)}.\nStep 3: ${q} × ${f(k)} = ${f(q * k)} ${small}.\nWhy multiply? Each big unit breaks into many small units, so the number gets bigger.`);
  }
  // Volume of combined prisms (GR.3.3): drop-down.
  for (let v = 0; v < R; v++){
    const [l1, w1, h1, l2, w2, h2] = [ri(3, 8), ri(2, 5), ri(2, 4), ri(2, 6), ri(2, 4), ri(2, 5)], V1 = l1 * w1 * h1, V2 = l2 * w2 * h2;
    DD(K, id(), 'MA.5.GR.3.3', 3, `A figure is made of two rectangular prisms. Prism A is ${l1} ft × ${w1} ft × ${h1} ft. Prism B is ${l2} ft × ${w2} ft × ${h2} ft.`, `Prism A has a volume of {0} cubic feet, and the whole figure has a volume of {1} cubic feet.`,
      [[V1, l1 + w1 + h1, l1 * w1, V2], [V1 + V2, V1 * V2 > 2000 ? V1 + V2 + 10 : V1 * V2, V1, Math.abs(V1 - V2) || V1 + V2 + 2]],
      `Step 1: Find the volume of each prism with length × width × height.\nStep 2: A: ${l1} × ${w1} × ${h1} = ${V1}. B: ${l2} × ${w2} × ${h2} = ${V2}.\nStep 3: Add them: ${V1} + ${V2} = ${V1 + V2} cubic feet.\nWhy add? The two prisms do not overlap, so the whole figure holds both.`);
  }
  // Expressions in words (AR.2.1): table.
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6);
    const rows = [[`Add ${a} and ${b}, then multiply by ${c}`, `(${a} + ${b}) × ${c}`], [`Multiply ${b} by ${c}, then add ${a}`, `${a} + ${b} × ${c}`], [`Subtract ${b} from ${a + b + 1}, then divide by ${c}`, `(${a + b + 1} − ${b}) ÷ ${c}`]];
    TB(K, id(), 'MA.5.AR.2.1', 2, 'Match each description to its expression. Click one box in each row.', rows,
      `Step 1: Look for the step that happens FIRST. If it is an add or subtract that comes before a multiply or divide, it needs parentheses.\nStep 2: ${rows.map(r => `"${r[0]}" → ${r[1]}`).join('; ')}.\nStep 3: "${a} + ${b} × ${c}" needs no parentheses because multiplication already comes first.\nWhy parentheses? They tell you to do that part first.`, rows.map(r => r[1]).sort());
  }
}

/* ---------------- Grade 6 ---------------- */
{ const K = '6'; let n = 0; const id = () => id3(6, ++n);
  // Absolute value (NSO.1.3): table.
  for (let v = 0; v < R; v++){
    const a = ri(2, 15), b = ri(2, 15), rows = [[`|−${a}| = ${a}`, true], [`|${b}| = −${b}`, false], [`|−${a}| > |${a - 1}|`, true], [`−${b} > |−${b}|`, false]];
    TB(K, id(), 'MA.6.NSO.1.3', 2, 'Is each statement true? Click Yes or No for each one.', rows,
      `Step 1: Absolute value is the distance from 0, so it is never negative.\nStep 2: |−${a}| = ${a} and |${b}| = ${b}. |−${a}| = ${a} is more than ${a - 1}.\nStep 3: −${b} is less than 0, but |−${b}| = ${b} is more than 0.\nWhy never negative? A distance can't be less than zero.`);
  }
  // GCF and LCM (NSO.3.1): drop-down.
  for (let v = 0; v < R; v++){
    const g = ri(2, 9), a = g * ri(2, 5), b0 = g * ri(2, 7); const b = gcd(a, b0) === g && a !== b0 ? b0 : g * (a / g + 1);
    if (gcd(a, b) !== g || a === b) continue;
    const L = a * b / g;
    DD(K, id(), 'MA.6.NSO.3.1', 2, 'Complete the sentence.', `The greatest common factor of ${a} and ${b} is {0}, and the least common multiple is {1}.`,
      [[g, 1, Math.min(a, b), g * 2 <= Math.min(a, b) && a % (g * 2) && b % (g * 2) ? g * 2 : a + b], [L, a * b === L ? L * 2 : a * b, Math.max(a, b), L / 2 % 1 ? L + g : L / 2]],
      `Step 1: List factors to find the GCF; list multiples to find the LCM.\nStep 2: Factors: the biggest number that divides both ${a} and ${b} is ${g}.\nStep 3: Multiples: the smallest number both go into is ${L} (${a} × ${L / a} and ${b} × ${L / b}).\nWhy is the LCM at least as big as both? A multiple of a number can't be smaller than the number.`);
  }
  // Exponents (NSO.3.3): select all.
  for (let v = 0; v < R; v++){
    const b = ri(2, 6), e = b > 3 ? 2 : ri(2, 4), V = b ** e;
    MS(K, id(), 'MA.6.NSO.3.3', 2, `Select all of the expressions that are equal to ${V}.`,
      [`${b}${'⁰¹²³⁴'[e]}`, Array(e).fill(b).join(' × '), String(V)],
      [`${b} × ${e}`, `${e}${'⁰¹²³⁴⁵⁶'[b]}`, `${b} + ${b}${e > 2 ? ' + ' + b : ''}`].filter(x => x !== `${e}${'⁰¹²³⁴⁵⁶'[b]}` || e ** b !== V),
      `Step 1: An exponent tells how many times to multiply the base by itself.\nStep 2: ${b}${'⁰¹²³⁴'[e]} = ${Array(e).fill(b).join(' × ')} = ${V}.\nStep 3: ${b} × ${e} = ${b * e}, ${e}${'⁰¹²³⁴⁵⁶'[b]} = ${e ** b}, and adding ${b}s gives ${b * e}.\nWhy not ${b} × ${e}? The exponent counts factors, it is not a factor itself.`);
  }
  // Fractions, decimals, percents (NSO.3.5): table.
  for (let v = 0; v < R; v++){
    const P = pick([[1, 4, '0.25', '25%'], [3, 4, '0.75', '75%'], [1, 5, '0.2', '20%'], [2, 5, '0.4', '40%'], [1, 8, '0.125', '12.5%'], [3, 10, '0.3', '30%'], [7, 20, '0.35', '35%']]);
    const rows = [[`${P[2]}`, true], [`${P[3]}`, true], [`${P[0]}.${P[1]}`, false], [`${P[0] / P[1] * 10}%`, P[0] / P[1] * 10 === P[0] / P[1] * 100]];
    TB(K, id(), 'MA.6.NSO.3.5', 2, `Is each number equal to ${P[0]}/${P[1]}? Click Yes or No for each one.`, rows,
      `Step 1: A fraction means divide: ${P[0]} ÷ ${P[1]}.\nStep 2: ${P[0]} ÷ ${P[1]} = ${P[2]}.\nStep 3: As a percent, multiply by 100: ${P[3]}. "${P[0]}.${P[1]}" just puts the numbers next to each other, which is not division.\nWhy times 100? Percent means "out of 100".`);
  }
  // Integer operations (NSO.4.1 / 4.2): table.
  for (let v = 0; v < R; v++){
    const a = ri(3, 12), b = ri(2, 9), rows = [[`−${a} + ${a + b} = ${b}`, true], [`−${a} − ${b} = −${a - b > 0 ? a - b : a + b + 1}`, false], [`−${a * b} ÷ (−${b}) = ${a}`, true], [`${a} × (−${b}) = ${a * b}`, false]];
    TB(K, id(), 'MA.6.NSO.4.1', 2, 'Is each equation true? Click Yes or No for each one.', rows,
      `Step 1: Use a number line for adding and subtracting, and the sign rules for multiplying and dividing.\nStep 2: −${a} + ${a + b} = ${b}; −${a} − ${b} = −${a + b}.\nStep 3: Negative ÷ negative = positive, so −${a * b} ÷ (−${b}) = ${a}; positive × negative = negative, so ${a} × (−${b}) = −${a * b}.\nWhy does subtracting make −${a} smaller? Taking away moves left on the number line, further below zero.`);
  }
  // Inequalities (AR.1.2 / AR.2.x): select all.
  for (let v = 0; v < R; v++){
    const k = ri(4, 15), gt = v % 2;
    MS(K, id(), 'MA.6.AR.1.2', 2, `Select all of the values that make the inequality x ${gt ? '>' : '≤'} ${k} true.`,
      gt ? [k + 1, k + ri(3, 9), k * 2].map(String) : [k, k - 1, ri(0, k - 2)].map(String).filter((x, i, A) => A.indexOf(x) === i),
      gt ? [k, k - 1, ri(0, k - 2)].map(String).filter((x, i, A) => A.indexOf(x) === i) : [k + 1, k + ri(3, 9)].map(String),
      `Step 1: Read the symbol: ${gt ? '> means "greater than"' : '≤ means "less than or equal to"'}.\nStep 2: Check each value against ${k}.\nStep 3: ${gt ? `Only values above ${k} work; ${k} itself does not.` : `${k} and everything below it work.`}\nWhy does the line under ≤ matter? It adds "or equal to", so the boundary number counts.`);
  }
  // Unit conversions with ratios (AR.3.5): drop-down.
  for (const [q, big, small, k] of [[48, 'ounces', 'pounds', 16], [90, 'minutes', 'hours', 60], [27, 'feet', 'yards', 3], [10, 'quarts', 'gallons', 4], [3500, 'grams', 'kilograms', 1000], [54, 'inches', 'feet', 12], [250, 'centimeters', 'meters', 100], [5000, 'milliliters', 'liters', 1000]]){
    DD(K, id(), 'MA.6.AR.3.5', 2, 'Complete the sentence.', `${f(q)} ${big} = {0} ${small}, because there are ${f(k)} ${big} in 1 of the ${small}.`,
      [[String(q / k), String(q * k), String(+(q / k * 10).toFixed(2)), String(q - k)]].map(l => l.map(x => f(+x))),
      `Step 1: Use the rate ${f(k)} ${big} = 1 of the ${small}.\nStep 2: Going to a bigger unit means fewer of them, so divide: ${f(q)} ÷ ${f(k)}.\nStep 3: ${f(q)} ÷ ${f(k)} = ${q / k} ${small}.\nWhy divide? Each of the ${small} uses up ${f(k)} ${big}.`);
  }
  // Statistics (DP.1.1, 1.4): table.
  for (let v = 0; v < R; v++){
    const all = [['How many hours of sleep do students in my class get each night?', true], ['How tall is the school flagpole?', false], ['How many pets do families on our street have?', true], ['What time does the library open?', false], ['How long does each student take to get to school?', true], ['How many days are in a leap year?', false]];
    const rows = shuf(all).slice(0, 4);
    TB(K, id(), 'MA.6.DP.1.1', 1, 'Is each one a statistical question? Click Yes or No for each one.', rows,
      `Step 1: A statistical question expects answers that VARY, so you would collect data to answer it.\nStep 2: ${rows.map(r => `"${r[0]}" ${r[1] ? 'has many different answers' : 'has one answer'}`).join('; ')}.\nStep 3: Only the questions with varying answers are statistical.\nWhy does variety matter? Statistics describes a spread of data, not a single fact.`);
  }
}

/* ---------------- Grade 7 ---------------- */
{ const K = '7'; let n = 0; const id = () => id3(7, ++n);
  // Proportions (AR.3.2): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), b = ri(a + 1, 12), k = ri(2, 6); if (gcd(a, b) > 1) continue;
    DD(K, id(), 'MA.7.AR.3.2', 2, 'Complete the sentence.', `In the proportion ${a}/${b} = x/${b * k}, the scale factor is {0}, so x = {1}.`,
      [[k, b * k - b, a, k + 1], [a * k, a + b * k - b, b * k / a % 1 ? a * k + 1 : b * k / a, a * k + k]],
      `Step 1: Compare the denominators: what times ${b} is ${b * k}?\nStep 2: ${b * k} ÷ ${b} = ${k}.\nStep 3: Multiply the numerator by the same number: ${a} × ${k} = ${a * k}.\nWhy the same number? Equal ratios scale the top and bottom together.`);
  }
  // Inequalities (AR.2.1): select all.
  for (let v = 0; v < R; v++){
    const a = ri(2, 6), c = ri(2, 8), x0 = ri(-4, 6), rhs = a * x0 + c; // a x + c < rhs  →  x < x0
    MS(K, id(), 'MA.7.AR.2.1', 3, `Select all of the values of x that make ${a}x + ${c} < ${N(rhs)} true.`,
      [x0 - 1, x0 - 3, x0 - 6].map(N), [x0, x0 + 1, x0 + 4].map(N),
      `Step 1: Solve like an equation: subtract ${c} from both sides, then divide by ${a}.\nStep 2: ${a}x < ${N(rhs)} − ${c} = ${N(rhs - c)}, so x < ${N(x0)}.\nStep 3: Only values less than ${N(x0)} work; ${N(x0)} itself makes both sides equal, so it does not.\nWhy is ${N(x0)} not included? The symbol is <, not ≤.`);
  }
  // Scale drawings (GR.1.5): drop-down.
  for (let v = 0; v < R; v++){
    const s = ri(2, 9), L = ri(3, 12), W = ri(2, L - 1);
    DD(K, id(), 'MA.7.GR.1.5', 2, `A scale drawing uses 1 inch = ${s} feet. A room is ${L} inches by ${W} inches on the drawing.`, `The real room is {0} feet long, and its real area is {1} square feet.`,
      [[L * s, L + s, L, L * s * s], [L * W * s * s, L * W * s, L * W, (L + W) * 2 * s]],
      `Step 1: Change each drawing length to real feet: multiply by ${s}.\nStep 2: Length: ${L} × ${s} = ${L * s} ft. Width: ${W} × ${s} = ${W * s} ft.\nStep 3: Area: ${L * s} × ${W * s} = ${L * W * s * s} square feet.\nWhy not ${L * W} × ${s}? Both the length AND the width grow by ${s}, so the area grows by ${s} × ${s}.`);
  }
  // Rational numbers (NSO.1.2): table.
  for (let v = 0; v < R; v++){
    const P = shuf([['3/8', '0.375'], ['5/4', '1.25'], ['2/3', '0.666... (the 6 repeats)'], ['7/20', '0.35'], ['1/6', '0.1666... (the 6 repeats)'], ['9/5', '1.8']]).slice(0, 4);
    const rows = P.map(([fr2, d], j) => j % 2 ? [`${fr2} = ${P[(j + 1) % 4][1]}`, P[(j + 1) % 4][0] === fr2] : [`${fr2} = ${d}`, true]);
    TB(K, id(), 'MA.7.NSO.1.2', 2, 'Is each equation true? Click Yes or No for each one.', rows,
      `Step 1: To change a fraction to a decimal, divide the numerator by the denominator.\nStep 2: ${P.map(([a, d]) => `${a} = ${d}`).join('; ')}.\nStep 3: Compare each equation with these.\nWhy can a decimal repeat? Some divisions never come out even, so the same digits come back forever.`);
  }
  // Probability words (DP.2.2): table.
  for (let v = 0; v < R; v++){
    const rows = shuf([['0', 'Impossible'], ['1/2', 'Equally likely'], ['1', 'Certain'], [`0.${ri(1, 2)}`, 'Unlikely'], [`0.${ri(8, 9)}`, 'Likely']]).slice(0, 4);
    TB(K, id(), 'MA.7.DP.2.2', 1, 'Each number is the probability of an event. Click the word that best describes each one.', rows,
      `Step 1: Probability goes from 0 (can't happen) to 1 (sure to happen).\nStep 2: Near 0 = unlikely, 1/2 = equally likely, near 1 = likely.\nStep 3: ${rows.map(r => `${r[0]}: ${r[1].toLowerCase()}`).join('; ')}.\nWhy 1/2 in the middle? It is halfway between impossible and certain.`, ['Impossible', 'Unlikely', 'Equally likely', 'Likely', 'Certain']);
  }
  // Expected outcomes (DP.2.4): drop-down.
  for (let v = 0; v < R; v++){
    const sides = pick([4, 6, 8]), T = sides * ri(5, 15);
    DD(K, id(), 'MA.7.DP.2.4', 2, `A fair spinner has ${sides} equal parts numbered 1 to ${sides}. It is spun ${T} times.`, `The probability of landing on 1 is {0}, so 1 is expected about {1} times.`,
      [[`1/${sides}`, `1/${T}`, `${sides}/${T}`, '1/2'], [T / sides, sides, T - T / sides, T / 2]],
      `Step 1: Each of the ${sides} equal parts is equally likely, so P(1) = 1/${sides}.\nStep 2: Expected count = probability × number of spins: 1/${sides} × ${T}.\nStep 3: ${T} ÷ ${sides} = ${T / sides} times.\nWhy "about"? Real results vary; the probability predicts what happens on average.`);
  }
  // Cylinder volume (GR.2.3): drop-down.
  for (let v = 0; v < R; v++){
    const r = ri(2, 6), h = ri(3, 10), B = +(3.14 * r * r).toFixed(2), V = +(B * h).toFixed(2);
    DD(K, id(), 'MA.7.GR.2.3', 3, `A cylinder has a radius of ${r} cm and a height of ${h} cm. Use 3.14 for π.`, `The area of its base is {0} square cm, so its volume is {1} cubic cm.`,
      [[B, +(2 * 3.14 * r).toFixed(2), +(3.14 * r).toFixed(2), +(3.14 * r * r * 2).toFixed(2)], [V, +(2 * 3.14 * r * h).toFixed(2), +(B + h).toFixed(2), +(3.14 * r * h).toFixed(2)]],
      `Step 1: The base is a circle: area = π × r × r.\nStep 2: 3.14 × ${r} × ${r} = ${B} square cm.\nStep 3: Volume = base area × height = ${B} × ${h} = ${V} cubic cm.\nWhy base × height? The cylinder is layers of the circle stacked ${h} cm high.`);
  }
  // Order of operations with rationals (NSO.2.1): select all.
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), b = ri(2, 5), c = ri(2, 6), V = -a + b * c;
    MS(K, id(), 'MA.7.NSO.2.1', 3, `Select all of the expressions that have a value of ${N(V)}.`,
      [`−${a} + ${b} × ${c}`, `${b} × ${c} − ${a}`, `${b * c} + (−${a})`],
      [`(−${a} + ${b}) × ${c}`, `−${a} − ${b} × ${c}`, `${a} + ${b} × ${c}`].filter(x => x),
      `Step 1: Multiply before you add or subtract, and watch the signs.\nStep 2: ${b} × ${c} = ${b * c}, and −${a} + ${b * c} = ${N(V)}. Adding −${a} is the same as subtracting ${a}.\nStep 3: (−${a} + ${b}) × ${c} = ${N((-a + b) * c)}; −${a} − ${b * c} = ${N(-a - b * c)}; ${a} + ${b * c} = ${a + b * c}.\nWhy is (−${a} + ${b}) × ${c} different? The parentheses make you add first.`);
  }
}

/* ---------------- Grade 8 ---------------- */
{ const K = '8'; let n = 0; const id = () => id3(8, ++n);
  const sup = s => String(s).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  // Integer exponents (NSO.1.3): table.
  for (let v = 0; v < R; v++){
    const b = ri(2, 5), e = ri(2, 3), rows = [[`${b}${sup(-e)} = 1/${b ** e}`, true], [`${b}${sup(-e)} = −${b ** e}`, false], [`${b}⁰ = 1`, true], [`${b}⁰ = 0`, false]];
    TB(K, id(), 'MA.8.NSO.1.3', 2, 'Is each equation true? Click Yes or No for each one.', rows,
      `Step 1: A negative exponent means "one over" the positive power: ${b}${sup(-e)} = 1/${b}${sup(e)}.\nStep 2: ${b}${sup(e)} = ${b ** e}, so ${b}${sup(-e)} = 1/${b ** e}, a small positive number.\nStep 3: Any nonzero number to the power 0 is 1.\nWhy is it not negative? The minus sign is in the exponent, not on the number.`);
  }
  // Scientific notation operations (NSO.1.5): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(2, 4), b = ri(2, 4), e1 = ri(3, 8), e2 = ri(2, 6), p = a * b;
    DD(K, id(), 'MA.8.NSO.1.5', 3, 'Complete the sentence.', `(${a} × 10${sup(e1)}) × (${b} × 10${sup(e2)}) = ${p} × 10 to the power of {0}${p >= 10 ? ', which is ' + (p / 10) + ' × 10 to the power of {1}' : ''}.`,
      p >= 10 ? [[e1 + e2, e1 * e2, e1 + e2 + 1, Math.abs(e1 - e2)], [e1 + e2 + 1, e1 + e2, e1 + e2 - 1, e1 * e2]] : [[e1 + e2, e1 * e2, e1 + e2 + 1, Math.abs(e1 - e2)]],
      `Step 1: Multiply the numbers in front, and multiply the powers of 10 separately.\nStep 2: ${a} × ${b} = ${p}. 10${sup(e1)} × 10${sup(e2)} = 10${sup(e1 + e2)} (add the exponents).\nStep 3: ${p >= 10 ? `${p} is not between 1 and 10, so write ${p} = ${p / 10} × 10 and add 1 to the exponent: 10${sup(e1 + e2 + 1)}.` : `${p} × 10${sup(e1 + e2)} is already in scientific notation.`}\nWhy add exponents? 10${sup(e1)} × 10${sup(e2)} is ${e1} tens times ${e2} more tens.`);
  }
  // Square and cube roots (NSO.1.7 / AR.2.3): select all.
  for (let v = 0; v < R; v++){
    const s = ri(4, 12), c = ri(2, 5);
    MS(K, id(), 'MA.8.NSO.1.7', 2, `Select all of the expressions that are equal to ${s}.`,
      [`√${s * s}`, `∛${c ** 3}${' + ' + (s - c)}`, `√${s * s * 4} ÷ 2`],
      [`√${s * 2}`, `${s * s} ÷ ${s * 2}${s % 2 ? '' : ''}`, `∛${s * 3}`].filter(x => x !== `${s * s} ÷ ${s * 2}` || s * s / (s * 2) !== s),
      `Step 1: A square root asks "what number times itself makes this?" A cube root asks "what number used three times makes this?"\nStep 2: √${s * s} = ${s} because ${s} × ${s} = ${s * s}. ∛${c ** 3} = ${c}, and ${c} + ${s - c} = ${s}. √${s * s * 4} = ${2 * s}, and ${2 * s} ÷ 2 = ${s}.\nStep 3: √${s * 2} ${Number.isInteger(Math.sqrt(s * 2)) ? '= ' + Math.sqrt(s * 2) : '≈ ' + Math.sqrt(s * 2).toFixed(1)}, ${s * s} ÷ ${s * 2} = ${s / 2}, and ∛${s * 3} is not ${s}.\nWhy is √${s * 2} not ${s}? ${s} × ${s} = ${s * s}, not ${s * 2}.`);
  }
  // Linear equations: number of solutions (AR.2.1): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(2, 7), b = ri(1, 9), k = v % 3, rhs = k === 0 ? `${a}x + ${b + ri(1, 5)}` : k === 1 ? `${a}x + ${b}` : `${a + 1}x + ${b}`;
    DD(K, id(), 'MA.8.AR.2.1', 3, `Look at the equation ${a}x + ${b} = ${rhs}. Complete the sentence.`, `After subtracting ${a}x from both sides, the equation has {0}.`,
      [[k === 0 ? 'no solution' : k === 1 ? 'infinitely many solutions' : 'exactly one solution', ...['no solution', 'infinitely many solutions', 'exactly one solution'].filter((_, j) => j !== k)]],
      `Step 1: Subtract ${a}x from both sides and see what is left.\nStep 2: ${k === 0 ? `You get ${b} = ${rhs.split('+ ')[1]}, which is never true.` : k === 1 ? `You get ${b} = ${b}, which is always true.` : `You get ${b} = x + ${b}, so x = 0.`}\nStep 3: ${k === 0 ? 'No value of x works: no solution.' : k === 1 ? 'Every x works: infinitely many solutions.' : 'Only x = 0 works: exactly one solution.'}\nWhy look at what is left? If x disappears, the equation is either always true or never true.`);
  }
  // Angle relationships (GR.1.4 / 1.5): drop-down.
  for (let v = 0; v < R; v++){
    const a = ri(35, 145); if (a === 90) continue;
    DD(K, id(), 'MA.8.GR.1.4', 2, `Two lines cross and make four angles. One angle measures ${a}°.`, `The angle across from it (vertical angle) measures {0}°, and the angle next to it measures {1}°.`,
      [[a, 180 - a, 90 - a > 0 ? 90 - a : 360 - a, 360 - a], [180 - a, a, 360 - a, Math.abs(90 - a) || 45]],
      `Step 1: Vertical angles (across from each other) are equal. Angles next to each other on a straight line add to 180°.\nStep 2: The vertical angle is ${a}°.\nStep 3: The angle next to it is 180 − ${a} = ${180 - a}°.\nWhy 180? The two angles together make a straight line.`);
  }
  // Triangle inequality (GR.1.3): table.
  for (let v = 0; v < R; v++){
    const s1 = [ri(3, 6), ri(4, 7)], ok = [...s1, s1[0] + s1[1] - 1], no = [ri(2, 4), ri(3, 5)]; no.push(no[0] + no[1] + ri(0, 3));
    const eq = [ri(2, 5), ri(3, 6)]; eq.push(eq[0] + eq[1] + 2);
    const rows = [[ok.join(' cm, ') + ' cm', true], [no.join(' cm, ') + ' cm', false], [[5, 5, 5].join(' cm, ') + ' cm', true], [eq.join(' cm, ') + ' cm', false]];
    TB(K, id(), 'MA.8.GR.1.3', 2, 'Can these three side lengths make a triangle? Click Yes or No for each one.', rows,
      `Step 1: Add the two shorter sides and compare with the longest side.\nStep 2: A triangle works only if the two shorter sides add to MORE than the longest side.\nStep 3: ${rows.map(r => { const s = r[0].match(/\d+/g).map(Number).sort((x, y) => x - y); return `${s[0]} + ${s[1]} = ${s[0] + s[1]} ${s[0] + s[1] > s[2] ? '>' : '≤'} ${s[2]}`; }).join('; ')}.\nWhy must they be longer? If the short sides are too short, they can't reach each other to close the triangle.`);
  }
  // Associations (DP.1.2): table.
  for (let v = 0; v < R; v++){
    const all = [['Hours spent studying and test scores', 'Positive'], ['Outside temperature and hot drinks sold', 'Negative'], ['Shoe size and favorite color', 'No association'], ['Age of a car and its value', 'Negative'], ['Height of a plant and days since planting', 'Positive'], ['Birth month and height', 'No association']];
    const rows = shuf(all).slice(0, 4);
    TB(K, id(), 'MA.8.DP.1.2', 2, 'What kind of association would a scatter plot of each pair most likely show? Click one box in each row.', rows,
      `Step 1: Ask: when one goes up, what happens to the other?\nStep 2: Both go up = positive; one goes up while the other goes down = negative; no pattern = no association.\nStep 3: ${rows.map(r => `${r[0]}: ${r[1].toLowerCase()}`).join('; ')}.\nWhy "most likely"? Real data has some scatter, but the overall trend shows the association.`, ['Positive', 'Negative', 'No association']);
  }
  // Polynomial multiplication (AR.1.2): select all.
  for (let v = 0; v < R; v++){
    const a = ri(1, 6), b = ri(1, 7), s = a + b, p = a * b;
    MS(K, id(), 'MA.8.AR.1.2', 3, `Select all of the expressions that are equivalent to (x + ${a})(x + ${b}).`,
      [`x² + ${s}x + ${p}`, `x² + ${a}x + ${b}x + ${p}`, `${p} + ${s}x + x²`],
      [`x² + ${p}`, `x² + ${p}x + ${s}`, `2x + ${s}`],
      `Step 1: Multiply each term in the first parentheses by each term in the second.\nStep 2: x × x = x², x × ${b} = ${b}x, ${a} × x = ${a}x, ${a} × ${b} = ${p}.\nStep 3: Combine like terms: ${a}x + ${b}x = ${s}x, so x² + ${s}x + ${p}.\nWhy is x² + ${p} wrong? It skips the two middle products.`);
  }
}

// Add to the banks and self-check.
for (const key in out){ if (!BANK[key]) continue; BANK[key].items.push(...out[key]); report.added[key] = out[key].length; }
for (const key in out) for (const it of out[key]){
  if (it.type === 'multi' && (!it.answer.length || it.answer.length === it.choices.length)) report.bad.push(it.id + ': select-all needs right and wrong choices');
  if (it.type === 'drop') it.answer.forEach((a, k) => { if (!it.opts[k].includes(a)) report.bad.push(it.id + ': answer not in menu'); if (it.opts[k].length < 3 && !/^(greater|less|up|down)/.test(it.opts[k][0])) report.bad.push(it.id + ': short menu'); });
  if (it.type === 'match') it.answer.forEach(a => { if (!it.opts.includes(a)) report.bad.push(it.id + ': answer not a column'); });
  if (/NaN|undefined|Infinity/.test(JSON.stringify(it))) report.bad.push(it.id + ': NaN/undefined in text');
}
if (report.bad.length) console.warn('m-types2.js:', report.bad);
Object.defineProperty(BANK, '_mathTypes2', { value: report, enumerable: false });
}
