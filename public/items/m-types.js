/* FAST-style math question formats for Grades 3-8, all original and generated with a fixed seed (ids stay stable).
   FLDOE's FAST Mathematics item types (Statewide Assessments Guide 2026-27) include, besides multiple choice:
   multiselect ("select all"), editing task choice (drop-down menus in a sentence), matching tables (one box per row)
   and the equation editor (typed numbers, fractions and expressions). The 2025 released tests were about half
   multiple choice, a quarter typed answers and a fifth multiselect / table / drop-down.
   This file adds questions in those formats to each grade's bank (ids g3t-, g4t-, ... ), tagged with the benchmark
   and the bank's reporting category for that benchmark. app.js extend() mixes the kinds in full tests.
   Every explanation uses numbered steps; step 1 never gives the answer away (it is the hint). */
{
const BANK = window.OWL_BANK;
let seed = 20261216;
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
const id3 = (g, n) => `g${g}t-${String(n).padStart(4, '0')}`;

/* ---------------- Grade 3 ---------------- */
{ const K = '3'; let n = 0; const id = () => id3(3, ++n);
  // Add and subtract within 1,000: select all with a given value.
  for (let v = 0; v < 9; v++){
    const S = ri(420, 980), a = ri(120, S - 150), b = ri(110, S - 160), e = ri(15, 90);
    MS(K, id(), 'MA.3.NSO.2.1', v < 2 ? 2 : 3, `Select all of the expressions that have a value of ${f(S)}.`,
      [`${a} + ${S - a}`, `${b} + ${S - b}`, `${S + e} − ${e}`],
      [`${a} + ${S - a + 10}`, `${b} + ${S - b - 100}`, `${S + e} − ${e + 10}`],
      `Step 1: Work out each expression, one at a time. Line up the ones, tens and hundreds.\nStep 2: ${a} + ${S - a} = ${S}, ${b} + ${S - b} = ${S} and ${S + e} − ${e} = ${S}.\nStep 3: The others are 10 or 100 away: ${a} + ${S - a + 10} = ${S + 10}, ${b} + ${S - b - 100} = ${S - 100}, ${S + e} − ${e + 10} = ${S - 10}.\nWhy check every choice? "Select all" questions can have more than one right answer, so never stop at the first one.`);
  }
  // Rounding with drop-downs.
  for (let v = 0; v < 9; v++){
    let x; do { x = ri(112, 988); } while (x % 10 === 5 || x % 10 === 0 || Math.floor(x / 10) % 10 === 5);
    const t = Math.round(x / 10) * 10, h = Math.round(x / 100) * 100;
    DD(K, id(), 'MA.3.NSO.1.4', 2, 'Complete the sentence.', `${x} rounded to the nearest ten is {0}. ${x} rounded to the nearest hundred is {1}.`,
      [[t, t === Math.floor(x / 10) * 10 ? t + 10 : t - 10, Math.floor(x / 100) * 100 === h ? h : h - 100].filter((y, i, a) => a.indexOf(y) === i).concat([h + (h === Math.round(x / 100) * 100 ? 100 : 0)]).filter((y, i, a) => a.indexOf(y) === i).slice(0, 4),
       [h, h === Math.floor(x / 100) * 100 ? h + 100 : h - 100, t, x]].map(l => l.filter((y, i, a) => a.indexOf(y) === i)),
      `Step 1: For the nearest ten, look at the ones digit of ${x}. For the nearest hundred, look at the tens digit.\nStep 2: The ones digit is ${x % 10}. ${x % 10 < 5 ? 'Less than 5, so round down' : '5 or more, so round up'}: ${t}.\nStep 3: The tens digit is ${Math.floor(x / 10) % 10}. ${Math.floor(x / 10) % 10 < 5 ? 'Less than 5, so round down' : '5 or more, so round up'}: ${h}.\nWhy look one place to the right? That digit tells you if the number is closer to the lower or the higher ten (or hundred).`);
  }
  // Multiplication and division facts: true or false table.
  for (let v = 0; v < 9; v++){
    const rows = [], used = new Set();
    while (rows.length < 4){
      const a = ri(3, 9), b = ri(4, 12), p = a * b, ok = rows.filter(r => r[1]).length < 2 ? (rows.length % 2 === 0) : false;
      const kind = rows.length < 2 ? 'x' : '÷'; const wrong = p + pick([a, -a, b, 10]);
      const s = kind === 'x' ? `${a} × ${b} = ${ok ? p : wrong}` : `${ok ? p : wrong} ÷ ${a} = ${b}`;
      if (used.has(s) || (!ok && wrong % a === 0 && kind === '÷')) continue; used.add(s); rows.push([s, ok]);
    }
    TB(K, id(), 'MA.3.NSO.2.4', 2, 'Is each equation true? Click Yes or No for each one.', rows,
      `Step 1: Check each multiplication with a fact you know, and check each division by multiplying back.\nStep 2: ${rows.map(r => r[0] + (r[1] ? ' is true.' : ' is false.')).join(' ')}\nWhy multiply back? Division undoes multiplication: if 42 ÷ 6 = 7, then 6 × 7 must equal 42.`);
  }
  // Properties: select all with the same value as a × b.
  for (let v = 0; v < 9; v++){
    const a = ri(3, 9), b = ri(6, 9), c = ri(2, b - 2);
    MS(K, id(), 'MA.3.AR.1.1', 3, `Select all of the expressions that have the same value as ${a} × ${b}.`,
      [`${b} × ${a}`, `(${a} × ${c}) + (${a} × ${b - c})`, `(${a} × ${b - 1}) + ${a}`],
      [`${a} + ${b}`, `(${a} × ${c}) + ${b - c}`, `${a} × ${b + 1}`],
      `Step 1: Find the value of ${a} × ${b} first: ${a} × ${b} = ${a * b}.\nStep 2: ${b} × ${a} = ${a * b} (you can switch the order). ${a} × ${c} = ${a * c} and ${a} × ${b - c} = ${a * (b - c)}, which add to ${a * b}. ${a} × ${b - 1} = ${a * (b - 1)}, plus one more ${a} makes ${a * b}.\nStep 3: The others: ${a} + ${b} = ${a + b}; ${a * c} + ${b - c} = ${a * c + b - c}; ${a} × ${b + 1} = ${a * (b + 1)}.\nWhy does breaking apart work? ${a} groups of ${b} is the same as ${a} groups of ${c} plus ${a} groups of ${b - c}.`);
  }
  // Area with drop-downs (area is in the multiplication category in Grade 3).
  for (let v = 0; v < 9; v++){
    const L = ri(4, 9), W = ri(2, L - 1);
    DD(K, id(), 'MA.3.GR.2.2', 2, 'A rectangle is ' + L + ' units long and ' + W + ' units wide. Complete the sentence.', `The area of the rectangle is {0} square units, because it covers {1} rows of ${L} unit squares.`,
      [[L * W, 2 * L + 2 * W, L + W, L * W + L], [W, L, L * W, 2]],
      `Step 1: Area counts the unit squares that cover the rectangle. Picture rows of squares.\nStep 2: Each row has ${L} squares, and there are ${W} rows.\nStep 3: ${W} × ${L} = ${L * W} square units.\nWhy not ${2 * L + 2 * W}? That adds the sides, which is the perimeter (the distance around), not the area.`);
  }
  // Equivalent fractions: select all.
  for (const [a, b] of [[1, 2], [1, 3], [2, 3], [3, 4]]){
    const eq = [2, 3, 4].map(k => fr(a * k, b * k)).filter(s => +s.split('/')[1] <= 12), no = [fr(a + 1, b + 1), fr(a, b * 2), fr(a * 2, b * 2 + 1), fr(a + 2, b + 2)].filter(s => !eq.includes(s) && s.split('/')[0] / s.split('/')[1] !== a / b && +s.split('/')[1] <= 12);
    MS(K, id(), 'MA.3.FR.2.2', 2, `Select all of the fractions that are equal to ${fr(a, b)}.`, eq.slice(0, 3), no.slice(0, 2),
      `Step 1: A fraction is equal to ${fr(a, b)} if you can get it by multiplying the top AND the bottom of ${fr(a, b)} by the SAME number.\nStep 2: ${eq.slice(0, 3).map(s => `${fr(a, b)} = ${s} (× ${s.split('/')[1] / b})`).join('; ')}.\nStep 3: ${no.slice(0, 2).join(' and ')} cannot be made that way, so they are not equal.\nWhy the same number? Cutting every piece into the same number of smaller pieces changes how many pieces there are, not how much is shaded.`);
  }
  // Comparing fractions with drop-downs.
  for (let v = 0; v < 9; v++){
    const sameD = v % 2 === 0, d = pick([4, 6, 8, 10, 12]), nA = ri(1, d - 2), nB = ri(nA + 1, d - 1), num = ri(1, 3), dA = pick([3, 4, 6]), dB = dA * 2;
    if (sameD) DD(K, id(), 'MA.3.FR.2.1', 2, 'Complete the sentence.', `${fr(nB, d)} is {0} ${fr(nA, d)}, because both fractions have ${d} equal parts and ${fr(nB, d)} has {1} of them.`,
      [['greater than', 'less than', 'equal to'], ['more', 'fewer', 'the same number']],
      `Step 1: The denominators are the same, so the pieces are the same size.\nStep 2: Compare the numerators: ${nB} pieces and ${nA} pieces.\nStep 3: ${nB} > ${nA}, so ${fr(nB, d)} is greater.\nWhy only the top numbers? When the pieces are the same size, more pieces means more.`);
    else DD(K, id(), 'MA.3.FR.2.1', 3, 'Complete the sentence.', `${fr(num, dA)} is {0} ${fr(num, dB)}, because each of ${dB} equal parts is {1} than each of ${dA} equal parts of the same whole.`,
      [['greater than', 'less than', 'equal to'], ['smaller', 'bigger']],
      `Step 1: The numerators are the same (${num}), so compare the SIZE of the pieces.\nStep 2: A whole cut into ${dB} parts has smaller pieces than a whole cut into ${dA} parts.\nStep 3: ${num} bigger pieces is more than ${num} smaller pieces, so ${fr(num, dA)} > ${fr(num, dB)}.\nWhy is the bigger denominator smaller? Sharing one pizza with more people means each slice is smaller.`);
  }
  // Fractions greater than a benchmark, same numerator or denominator only (Grade 3).
  for (let v = 0; v < 7; v++){
    const d = pick([6, 8, 10, 12]), m = ri(2, Math.min(5, d - 3)), big = ri(m + 1, d - 1), small = ri(1, m - 1), dS = pick([3, 4, 6].filter(x => x < d && x > m)), dL = d + 2;
    TB(K, id(), 'MA.3.FR.2.1', 3, `Is each fraction greater than ${fr(m, d)}? Click Yes or No for each one.`,
      [[fr(big, d), true], [fr(small, d), false], [fr(m, dS), true], [fr(m, dL), false]],
      `Step 1: Look for a matching part: the same denominator (${d}) or the same numerator (${m}).\nStep 2: Same denominator: more pieces is greater, so ${fr(big, d)} > ${fr(m, d)} and ${fr(small, d)} < ${fr(m, d)}.\nStep 3: Same numerator: bigger pieces win, so ${fr(m, dS)} > ${fr(m, d)} (${PIECE[dS]} are bigger than ${PIECE[d]}) and ${fr(m, dL)} < ${fr(m, d)}.\nWhy two rules? Same-size pieces: count them. Same number of pieces: compare their size.`);
  }
  // Perimeter table.
  for (let v = 0; v < 9; v++){
    const P = pick([16, 20, 24, 28, 30]), h = P / 2, l1 = ri(Math.ceil(h / 2), h - 1), l2 = ri(Math.ceil(h / 2), h - 1), w1 = h - l1, w2 = h - l2, l3 = ri(3, 9), w3 = ri(2, 8);
    const rows = [[`${l1} units by ${w1} units`, true], [`${l3} units by ${w3} units`, 2 * (l3 + w3) === P], [`${l2} units by ${w2} units`, true], [`${h} units by ${h - 2} units`, false]];
    if (!uniq(rows.map(r => r[0]))) continue;
    TB(K, id(), 'MA.3.GR.2.3', 3, `Does each rectangle have a perimeter of ${P} units? Click Yes or No for each one.`, rows,
      `Step 1: Perimeter is the distance around: add all four sides, or add length + width and double it.\nStep 2: ${rows.map(r => { const [L, W] = r[0].match(/\d+/g).map(Number); return `${L} + ${W} = ${L + W}, doubled = ${2 * (L + W)}`; }).join('; ')}.\nStep 3: Only the rectangles that come to ${P} get a Yes.\nWhy double? A rectangle has two lengths and two widths.`);
  }
  // Elapsed time drop-down.
  for (let v = 0; v < 9; v++){
    const h = ri(1, 4), m = pick([10, 15, 20, 25, 35, 40, 45]), d = pick([25, 35, 40, 50]), tot = m + d, eh = h + Math.floor(tot / 60), em = tot % 60;
    const t = (H, M) => `${H}:${String(M).padStart(2, '0')} p.m.`;
    const menu = [t(eh, em), t(h, em), t(eh + 1, em), t(eh, (em + 10) % 60), t(eh, (em + 50) % 60)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
    DD(K, id(), 'MA.3.M.2.2', 3, 'Complete the sentence.', `Art club starts at ${t(h, m)} and lasts ${d} minutes. It ends at {0}`,
      [menu],
      `Step 1: Start at ${t(h, m)} and count forward ${d} minutes. Count to the next hour first if you can.\nStep 2: ${tot >= 60 ? `From ${t(h, m)} to ${t(h + 1, 0)} is ${60 - m} minutes. ${d} − ${60 - m} = ${d - (60 - m)} more minutes.` : `${m} + ${d} = ${tot} minutes past ${h}.`}\nStep 3: The club ends at ${t(eh, em)}\nWhy stop at the hour? Clocks start over at 60 minutes, so crossing the hour is where most mistakes happen.`);
  }
}

/* ---------------- Grade 4 ---------------- */
{ const K = '4'; let n = 0; const id = () => id3(4, ++n);
  // Place value: value of a digit is 10 times the place to its right (drop-down).
  for (let v = 0; v < 9; v++){
    const d = ri(2, 9), x = d * 1100 + ri(0, 9) * 10 + ri(0, 9) + ri(1, 9) * 10000;
    DD(K, id(), 'MA.4.NSO.1.1', 3, `Look at the number ${f(x)}. Complete the sentence.`, `In ${f(x)}, the ${d} in the thousands place has a value of {0}, which is {1} times the value of the ${d} in the hundreds place.`,
      [[f(d * 1000), f(d * 100), String(d), f(d * 10000)], ['10', '100', '1,000', '1']],
      `Step 1: Find each ${d}. Say its place: thousands, then hundreds.\nStep 2: ${d} thousands = ${f(d * 1000)}. ${d} hundreds = ${d * 100}.\nStep 3: ${f(d * 1000)} ÷ ${d * 100} = 10.\nWhy 10? Each place is worth 10 times the place to its right.`);
  }
  // Multiplication estimates and exact: true/false table.
  for (let v = 0; v < 9; v++){
    const a = ri(21, 89), b = ri(12, 48), p = a * b, q = ri(213, 987), r = ri(3, 9);
    TB(K, id(), 'MA.4.NSO.2.3', 3, 'Is each equation true? Click Yes or No for each one.',
      [[`${a} × ${b} = ${f(p)}`, true], [`${q} × ${r} = ${f(q * r + 10)}`, false], [`${b} × ${a} = ${f(p)}`, true], [`${a} × ${b} = ${f(a * (b % 10) + a * Math.floor(b / 10))}`, a * (b % 10) + a * Math.floor(b / 10) === p]],
      `Step 1: Multiply each one with partial products (break the second number into tens and ones).\nStep 2: ${a} × ${b} = ${a} × ${Math.floor(b / 10) * 10} + ${a} × ${b % 10} = ${f(a * Math.floor(b / 10) * 10)} + ${a * (b % 10)} = ${f(p)}. ${q} × ${r} = ${f(q * r)}, not ${f(q * r + 10)}.\nStep 3: ${a} × ${b} = ${f(a * (b % 10) + a * Math.floor(b / 10))} is not true. It forgot that the tens digit means ${Math.floor(b / 10) * 10}, not ${Math.floor(b / 10)}.\nWhy is ${b} × ${a} also ${f(p)}? Switching the order of the factors does not change the product.`);
  }
  // Remainders in context: drop-down.
  for (let v = 0; v < 9; v++){
    const g = pick([6, 8, 12]), N = g * ri(5, 11) + ri(1, g - 1), q = Math.floor(N / g), r = N % g;
    DD(K, id(), 'MA.4.AR.1.1', 3, 'Complete the sentence.', `${N} students are going on a trip. Each van holds ${g} students. The school needs {0} vans, because ${N} ÷ ${g} = ${q} R ${r} and the {1} students still need a ride.`,
      [[q + 1, q, r, q + r], [r, q, g, N - g]],
      `Step 1: Divide to find how many full vans: ${N} ÷ ${g}.\nStep 2: ${g} × ${q} = ${g * q}, and ${N} − ${g * q} = ${r} left over. So ${N} ÷ ${g} = ${q} R ${r}.\nStep 3: The ${r} extra students need one more van: ${q} + 1 = ${q + 1}.\nWhy round up? Nobody can be left behind, so a remainder means one more van.`);
  }
  // Factors and primes: select all.
  for (const N of [24, 36, 30, 48]){
    const fs = []; for (let i = 2; i < N; i++) if (N % i === 0) fs.push(i);
    const ok = shuf(fs).slice(0, 3), no = shuf([5, 7, 9, 10, 14, 15, 16, 18, 20].filter(x => N % x)).slice(0, 2);
    MS(K, id(), 'MA.4.AR.3.1', 2, `Select all of the numbers that are factors of ${N}.`, ok.map(String), no.map(String),
      `Step 1: A number is a factor of ${N} if ${N} divided by it has no remainder.\nStep 2: ${ok.map(x => `${N} ÷ ${x} = ${N / x}`).join(', ')}.\nStep 3: ${no.map(x => `${N} ÷ ${x} = ${Math.floor(N / x)} R ${N % x}`).join(', ')}, so ${no.join(' and ')} are not factors.\nWhy check with division? Factors come in pairs that multiply to ${N}.`);
  }
  // Equivalent fractions and comparing (different denominators): table.
  for (const [a, b] of [[1, 2], [2, 3], [3, 4], [3, 5]]){
    const cand = [[a * 2 + 1, b * 2], [a * 3 - 1, b * 3], [a * 4, b * 4], [a * 2 - 1, b * 2], [a + 1, b + 2]].filter(([x, y]) => y <= 12 && x / y !== a / b).slice(0, 3);
    const rows = [[fr(a * 2, b * 2), 'Equal'], ...cand.map(([x, y]) => [fr(x, y), x / y > a / b ? 'Greater' : 'Less'])];
    TB(K, id(), 'MA.4.FR.1.4', 3, `Compare each fraction to ${fr(a, b)}. Click Greater, Less or Equal for each one.`, shuf(rows),
      `Step 1: Rewrite ${fr(a, b)} with the same denominator as the fraction you are comparing (multiply top and bottom by the same number).\nStep 2: ${rows.map(([s]) => { const [x, y] = s.split('/').map(Number), k = y / b; return Number.isInteger(k) ? `${fr(a, b)} = ${fr(a * k, y)}, compare with ${s}` : `${fr(a, b)} = ${fr(a * y, b * y)} and ${s} = ${fr(x * b, y * b)}`; }).join('; ')}.\nStep 3: With the same denominator, the bigger numerator is the greater fraction.\nWhy a common denominator? Then the pieces are the same size and you can just count them.`, ['Greater', 'Less', 'Equal']);
  }
  // Adding and subtracting fractions: typed answer (equation editor).
  for (let v = 0; v < 10; v++){
    const d = pick([5, 6, 8, 10, 12]), a = ri(1, d - 2), b = ri(1, d - a - 1), sub = v % 2;
    const x = sub ? a + b : a, y = b, r = sub ? a : a + b;
    FE(K, id(), sub ? 'MA.4.FR.2.2' : 'MA.4.FR.2.2', 2, `${sub ? 'Subtract' : 'Add'}: ${fr(x, d)} ${sub ? '−' : '+'} ${fr(y, d)}. Type your answer as a fraction.`, r / d, fr(r, d), '',
      `Step 1: The denominators are the same (${PIECE[d]}), so ${sub ? 'subtract' : 'add'} only the numerators. The denominator stays ${d}.\nStep 2: ${x} ${sub ? '−' : '+'} ${y} = ${r}.\nStep 3: The answer is ${fr(r, d)}${gcd(r, d) > 1 ? ` (which can also be written as ${fr(r / gcd(r, d), d / gcd(r, d))})` : ''}.\nWhy does the denominator stay ${d}? It names the size of the pieces. ${sub ? 'Taking pieces away' : 'Putting pieces together'} does not change their size.`);
  }
  // Fraction times whole number: typed.
  for (let v = 0; v < 9; v++){
    const d = pick([3, 4, 5, 6, 8]), a = ri(1, d - 1), w = ri(2, 6);
    FE(K, id(), 'MA.4.FR.2.4', 3, `A recipe uses ${fr(a, d)} cup of oats for one batch. How many cups of oats are needed for ${w} batches? Type your answer as a fraction.`, a * w / d, fr(a * w, d), 'cups',
      `Step 1: ${w} batches means ${w} groups of ${fr(a, d)}, so multiply: ${w} × ${fr(a, d)}.\nStep 2: Multiply the whole number by the numerator: ${w} × ${a} = ${a * w}. Keep the denominator: ${fr(a * w, d)}.\nStep 3: ${fr(a * w, d)} cups${a * w >= d ? ` (that is ${Math.floor(a * w / d)}${a * w % d ? ` ${fr(a * w % d, d)}` : ''} as a ${a * w % d ? 'mixed' : 'whole'} number)` : ''}.\nWhy keep ${d}? You are counting more ${PIECE[d]}, so the piece size stays the same.`);
  }
  // Angles: table (acute / right / obtuse).
  for (let v = 0; v < 7; v++){
    const rows = shuf([[`${ri(15, 80)}°`, 'Acute'], ['90°', 'Right'], [`${ri(95, 170)}°`, 'Obtuse'], [`${ri(20, 85)}°`, 'Acute']]);
    TB(K, id(), 'MA.4.GR.1.1', 1, 'What kind of angle has each measure? Click one box in each row.', rows,
      `Step 1: Compare each angle to a right angle, 90°.\nStep 2: Less than 90° is acute. Exactly 90° is right. More than 90° but less than 180° is obtuse.\nStep 3: ${rows.map(r => `${r[0]} is ${r[1].toLowerCase()}`).join('; ')}.\nWhy 90°? A right angle is the square corner we measure all others against.`, ['Acute', 'Right', 'Obtuse']);
  }
  // Area and perimeter: select all.
  for (const A of [24, 36, 48, 60]){
    const prs = []; for (let w = 2; w * w <= A; w++) if (A % w === 0) prs.push([A / w, w]);
    const ok = prs.slice(0, 3).map(([l, w]) => `${l} ft by ${w} ft`), no = [[A / 2, 3], [A / 3 + 1, 3]].filter(([l, w]) => l * w !== A).map(([l, w]) => `${l} ft by ${w} ft`);
    MS(K, id(), 'MA.4.GR.2.1', 2, `A garden must have an area of ${A} square feet. Select all of the rectangles that could be the garden.`, ok, no,
      `Step 1: Area of a rectangle = length × width. Multiply each pair.\nStep 2: ${[...ok, ...no].map(s => { const [l, w] = s.match(/\d+/g).map(Number); return `${l} × ${w} = ${l * w}`; }).join('; ')}.\nStep 3: Only the rectangles that make ${A} square feet work.\nWhy can different rectangles have the same area? ${A} can be split into equal rows in more than one way.`);
  }
  // Conversions: drop-down.
  for (const [big, small, k, q] of [['feet', 'inches', 12, 5], ['yards', 'feet', 3, 7], ['pounds', 'ounces', 16, 3], ['meters', 'centimeters', 100, 4], ['hours', 'minutes', 60, 3], ['gallons', 'quarts', 4, 6]]){
    DD(K, id(), 'MA.4.M.1.2', 2, 'Complete the sentence.', `${q} ${big} is equal to {0} ${small}, because each one of the ${big} is {1} ${small}.`,
      [[q * k, q + k, Math.round(q * k / 10), q * k * 10], [k, q, q * k, 10]],
      `Step 1: Find how many ${small} are in ONE of the ${big}: 1 = ${k} ${small}.\nStep 2: There are ${q} of them, so multiply: ${q} × ${k}.\nStep 3: ${q} × ${k} = ${q * k} ${small}.\nWhy multiply? Going from a bigger unit to a smaller unit takes more of the smaller units.`);
  }
}

/* ---------------- Grade 5 ---------------- */
{ const K = '5'; let n = 0; const id = () => id3(5, ++n);
  // Comparing decimals: table.
  for (let v = 0; v < 9; v++){
    const a = ri(1, 9), base = a + ri(100, 899) / 1000;
    const rows = [[`${(base).toFixed(3)} and ${(base).toFixed(2)}${'0'}`, (base).toFixed(3) === (+(base).toFixed(2)).toFixed(3) ? '=' : (base > +(base).toFixed(2) ? '>' : '<')],
      [`${(a + 0.4).toFixed(1)} and ${(a + 0.389).toFixed(3)}`, '>'], [`${(a + 0.07).toFixed(2)} and ${(a + 0.7).toFixed(1)}`, '<'], [`${(a + 0.5).toFixed(1)} and ${(a + 0.500).toFixed(3)}`, '=']];
    TB(K, id(), 'MA.5.NSO.1.4', 2, 'Compare the first number to the second number in each row. Click >, < or =.', rows,
      `Step 1: Line up the decimal points and add zeros so both numbers have the same number of decimal places.\nStep 2: Compare digit by digit from the left: ones, then tenths, then hundredths, then thousandths.\nStep 3: ${rows.map(r => r[0].replace(' and ', ` ${r[1]} `)).join('; ')}.\nWhy add zeros? ${(a + 0.4).toFixed(1)} = ${(a + 0.4).toFixed(3)}, which makes it easy to see it is greater than ${(a + 0.389).toFixed(3)}.`, ['>', '<', '=']);
  }
  // Order of operations: select all equal to a value.
  for (let v = 0; v < 9; v++){
    const a = ri(2, 6), b = ri(2, 5); let c; do { c = ri(3, 9); } while (c === a); const V = a + b * c;
    MS(K, id(), 'MA.5.AR.2.2', 3, `Select all of the expressions that have a value of ${V}.`,
      [`${a} + ${b} × ${c}`, `${b} × ${c} + ${a}`, `${V * 2} ÷ 2`],
      [`(${a} + ${b}) × ${c}`, `${a} × ${b} + ${c}`, `${V} − ${a} × 0 + 1`],
      `Step 1: Use the order of operations: parentheses first, then multiply and divide from left to right, then add and subtract.\nStep 2: ${a} + ${b} × ${c} = ${a} + ${b * c} = ${V}. ${b} × ${c} + ${a} = ${V}. ${V * 2} ÷ 2 = ${V}.\nStep 3: (${a} + ${b}) × ${c} = ${(a + b) * c}; ${a} × ${b} + ${c} = ${a * b + c}; ${V} − ${a} × 0 + 1 = ${V + 1}.\nWhy multiply first? Without parentheses, multiplication comes before addition, so ${a} + ${b} × ${c} is not (${a} + ${b}) × ${c}.`);
  }
  // Adding fractions with unlike denominators: typed.
  for (const [a, b, c, d] of [[1, 2, 1, 3], [2, 3, 1, 4], [3, 4, 1, 6], [1, 5, 1, 2], [3, 8, 1, 4], [5, 6, 1, 4]]){
    const L = b * d / gcd(b, d), N = a * L / b + c * L / d, g = gcd(N, L);
    FE(K, id(), 'MA.5.FR.2.1', 3, `Add: ${fr(a, b)} + ${fr(c, d)}. Type your answer as a fraction.`, N / L, fr(N / g, L / g), '',
      `Step 1: The denominators are different, so find a common denominator. ${L} is a multiple of both ${b} and ${d}.\nStep 2: ${fr(a, b)} = ${fr(a * L / b, L)} and ${fr(c, d)} = ${fr(c * L / d, L)}.\nStep 3: ${a * L / b} + ${c * L / d} = ${N}, so the sum is ${fr(N, L)}${g > 1 ? ` = ${fr(N / g, L / g)}` : ''}.\nWhy a common denominator? You can only add pieces that are the same size.`);
  }
  // Fraction times fraction: typed.
  for (const [a, b, c, d] of [[2, 3, 3, 4], [1, 2, 4, 5], [3, 5, 2, 3], [3, 4, 2, 9]]){
    const N = a * c, D = b * d, g = gcd(N, D);
    FE(K, id(), 'MA.5.FR.2.2', 3, `Multiply: ${fr(a, b)} × ${fr(c, d)}. Type your answer as a fraction.`, N / D, fr(N / g, D / g), '',
      `Step 1: To multiply fractions, multiply the numerators together and the denominators together.\nStep 2: ${a} × ${c} = ${N} and ${b} × ${d} = ${D}, so the product is ${fr(N, D)}.\nStep 3: ${g > 1 ? `Simplify: ${fr(N, D)} = ${fr(N / g, D / g)}.` : `${fr(N, D)} is already in simplest form.`}\nWhy is the answer smaller than both fractions? Taking a part of a part gives a smaller part.`);
  }
  // Scaling without multiplying: table.
  for (let v = 0; v < 9; v++){
    const N = ri(12, 60), rows = shuf([[`${N} × ${fr(3, 4)}`, 'Less than ' + N], [`${N} × ${fr(5, 4)}`, 'Greater than ' + N], [`${N} × ${fr(4, 4)}`, 'Equal to ' + N], [`${N} × 1 ${fr(1, 3)}`, 'Greater than ' + N]]);
    TB(K, id(), 'MA.5.FR.2.3', 3, `Without multiplying, decide whether each product is less than, greater than, or equal to ${N}.`, rows,
      `Step 1: Compare the fraction you multiply by with 1.\nStep 2: Times a number less than 1 makes it smaller; times exactly 1 keeps it the same; times more than 1 makes it bigger.\nStep 3: ${fr(3, 4)} < 1, ${fr(4, 4)} = 1, ${fr(5, 4)} and 1 ${fr(1, 3)} are more than 1.\nWhy does this work? Multiplying by ${fr(3, 4)} means taking only part of ${N}.`, ['Less than ' + N, 'Equal to ' + N, 'Greater than ' + N]);
  }
  // Volume: select all prisms with a given volume.
  for (const V of [24, 36, 48, 60]){
    const ok = []; for (let l = 2; l <= 6 && ok.length < 3; l++) for (let w = 2; w <= l && ok.length < 3; w++) if (V % (l * w) === 0 && V / (l * w) >= 2 && V / (l * w) <= 6) ok.push([l, w, V / (l * w)]);
    const no = [[3, 3, Math.round(V / 9) + 1], [2, 5, V / 10 + 1]].filter(([a, b, c]) => a * b * c !== V && Number.isInteger(c));
    MS(K, id(), 'MA.5.GR.3.2', 2, `Select all of the rectangular prisms that have a volume of ${V} cubic inches.`, ok.map(p => p.join(' in. × ') + ' in.'), no.map(p => p.join(' in. × ') + ' in.'),
      `Step 1: Volume of a rectangular prism = length × width × height.\nStep 2: ${[...ok, ...no].map(p => `${p.join(' × ')} = ${p[0] * p[1] * p[2]}`).join('; ')}.\nStep 3: Only the prisms that make ${V} cubic inches are right.\nWhy multiply all three? Length × width is how many cubes fit on the bottom layer, and the height is how many layers.`);
  }
  // Decimal operations: true/false table.
  for (let v = 0; v < 9; v++){
    const a = ri(12, 89) / 10, b = ri(105, 499) / 100, c = ri(2, 9);
    TB(K, id(), 'MA.5.NSO.2.3', 3, 'Is each equation true? Click Yes or No for each one.',
      [[`${a.toFixed(1)} + ${b.toFixed(2)} = ${(a + b).toFixed(2)}`, true], [`${a.toFixed(1)} + ${b.toFixed(2)} = ${(a + b * 10 / 10 + 0.09).toFixed(2)}`, false], [`${(a + b).toFixed(2)} − ${b.toFixed(2)} = ${a.toFixed(1)}`, true], [`${a.toFixed(1)} × 10 = ${(a * 100).toFixed(0)}`, false]],
      `Step 1: Line up the decimal points before you add or subtract. For × 10, move each digit one place to the left.\nStep 2: ${a.toFixed(1)} + ${b.toFixed(2)} = ${a.toFixed(2)} + ${b.toFixed(2)} = ${(a + b).toFixed(2)}, and subtracting ${b.toFixed(2)} gets back to ${a.toFixed(1)}.\nStep 3: ${a.toFixed(1)} × 10 = ${(a * 10).toFixed(0)}, not ${(a * 100).toFixed(0)}.\nWhy line up the points? Then you add tenths to tenths and hundredths to hundredths.`);
  }
  // Coordinates: drop-down.
  for (let v = 0; v < 9; v++){
    const x = ri(1, 7), y = ri(1, 7), dx = ri(2, 4), dy = ri(1, 3);
    DD(K, id(), 'MA.5.GR.4.2', 2, 'Complete the sentence.', `On a map, the park is at (${x}, ${y}). The pool is ${dx} units to the right and ${dy} unit${dy > 1 ? "s" : ""} up from the park. The pool is at ({0}, {1}).`,
      [[x + dx, x, x + dy, y + dx], [y + dy, y, y + dx, x + dy]].map(l => l.filter((z, i, a) => a.indexOf(z) === i)),
      `Step 1: Moving right changes the first number (x). Moving up changes the second number (y).\nStep 2: x: ${x} + ${dx} = ${x + dx}. y: ${y} + ${dy} = ${y + dy}.\nStep 3: The pool is at (${x + dx}, ${y + dy}).\nWhy x first? An ordered pair always goes (across, up).`);
  }
  // Patterns / expressions: drop-down.
  for (const [m, b] of [[3, 4], [4, 1], [6, 2], [5, 3]]){
    DD(K, id(), 'MA.5.AR.3.2', 3, 'The table rule is "multiply by ' + m + ', then add ' + b + '." Complete the sentence.', `When the input is 7, the output is {0}. When the output is ${m * 10 + b}, the input is {1}.`,
      [[m * 7 + b, (7 + b) * m, m * 7, 7 + m + b], [10, m * 10 + b - b, 10 + b, Math.round((m * 10 + b) / m)]].map(l => l.filter((z, i, a) => a.indexOf(z) === i)),
      `Step 1: Use the rule in order: multiply first, then add.\nStep 2: Input 7: ${m} × 7 = ${m * 7}, then + ${b} = ${m * 7 + b}.\nStep 3: Output ${m * 10 + b}: work backward. Subtract ${b} to get ${m * 10}, then divide by ${m} to get 10.\nWhy work backward in reverse order? To undo "times then plus," you undo the plus first, then the times.`);
  }
}

/* ---------------- Grade 6 ---------------- */
{ const K = '6'; let n = 0; const id = () => id3(6, ++n);
  // Integers on the number line: table.
  for (let v = 0; v < 9; v++){
    const a = -ri(2, 9), b = ri(1, 9), c = -ri(2, 9), d = c - ri(1, 5);
    TB(K, id(), 'MA.6.NSO.1.1', 2, 'Compare the first number to the second number in each row. Click >, < or =.',
      [[`${a} and ${b}`, '<'], [`${c} and ${d}`, '>'], [`|${a}| and ${-a}`, '='], [`${-b} and 0`, '<']].map(r => [r[0].replace(/-/g, '−'), r[1]]),
      `Step 1: Picture a number line. Numbers to the right are greater.\nStep 2: Every negative number is less than 0 and less than every positive number. Between two negatives, the one closer to 0 is greater.\nStep 3: |${a}| means the distance from 0, which is ${-a}.\nWhy is ${c} greater than ${d}? ${c} is closer to 0, so it is farther right.`.replace(/-(\d)/g, '−$1'), ['>', '<', '=']);
  }
  // Equivalent expressions: select all.
  for (let v = 0; v < 9; v++){
    const a = ri(2, 6), b = ri(2, 9);
    MS(K, id(), 'MA.6.AR.1.4', 3, `Select all of the expressions that are equivalent to ${a}(x + ${b}).`,
      [`${a}x + ${a * b}`, `${a * b} + ${a}x`, `(x + ${b}) + ${a - 1 === 1 ? '' : a - 1}(x + ${b})`],
      [`${a}x + ${b}`, `${a + b}x`, `x + ${a * b}`],
      `Step 1: Use the distributive property: multiply ${a} by EACH term inside the parentheses.\nStep 2: ${a} × x = ${a}x and ${a} × ${b} = ${a * b}, so ${a}(x + ${b}) = ${a}x + ${a * b}. Switching the order of the terms gives ${a * b} + ${a}x.\nStep 3: 1 group of (x + ${b}) plus ${a - 1} more groups is ${a} groups, so that one is equivalent too.\nWhy is ${a}x + ${b} wrong? It multiplies only the x by ${a} and forgets the ${b}.`);
  }
  // Ratios: drop-down.
  for (let v = 0; v < 9; v++){
    const r1 = ri(2, 5), r2 = ri(r1 + 1, 9), k = ri(3, 8), g = gcd(r1, r2);
    if (g > 1) continue;
    DD(K, id(), 'MA.6.AR.3.3', 2, 'Complete the sentence.', `A trail mix uses ${r1} cups of nuts for every ${r2} cups of raisins. To keep the same ratio with ${r1 * k} cups of nuts, you need {0} cups of raisins, because ${r1 * k} is {1} times ${r1}.`,
      [[r2 * k, r2 + r1 * k - r1, r1 * k + 1, r2 * r1], [k, r1, r2, k + 1]].map(l => l.filter((z, i, a) => a.indexOf(z) === i)),
      `Step 1: Find what ${r1} was multiplied by to get ${r1 * k}.\nStep 2: ${r1 * k} ÷ ${r1} = ${k}.\nStep 3: Multiply the raisins by the same number: ${r2} × ${k} = ${r2 * k} cups.\nWhy not add? Equal ratios grow by MULTIPLYING both parts by the same number.`);
  }
  // Percent: table.
  for (let v = 0; v < 9; v++){
    const N = pick([40, 60, 80, 120, 200]);
    const rows = [[`25% of ${N}`, N / 4], [`10% of ${N}`, N / 10], [`50% of ${N}`, N / 2], [`75% of ${N}`, N * 3 / 4]];
    const T = pick([N / 4, N / 2]);
    TB(K, id(), 'MA.6.AR.3.4', 2, `Is each value equal to ${f(T)}? Click Yes or No for each one.`, rows.map(r => [r[0], r[1] === T]),
      `Step 1: Turn each percent into a fraction you know: 10% = 1/10, 25% = 1/4, 50% = 1/2, 75% = 3/4.\nStep 2: ${rows.map(r => `${r[0]} = ${f(r[1])}`).join('; ')}.\nStep 3: Only the one equal to ${f(T)} is Yes.\nWhy use fractions? Percent means "out of 100," and these percents are easy fractions of the whole.`);
  }
  // Solving one-step equations: select all with solution x = s.
  for (let v = 0; v < 9; v++){
    const s = ri(3, 12), a = ri(2, 7), b = ri(4, 15), bs = ri(1, s - 1);
    MS(K, id(), 'MA.6.AR.2.3', 2, `Select all of the equations that have the solution x = ${s}.`,
      [`x + ${b} = ${s + b}`, `${a}x = ${a * s}`, `x ÷ ${a} = ${s / a}`].filter(e => !/\./.test(e)).concat(s % a ? [`x − ${bs} = ${s - bs}`] : []),
      [`x − ${b} = ${s + b}`, `${a}x = ${s + a}`],
      `Step 1: Put ${s} in for x in each equation and check whether both sides match.\nStep 2: ${s} + ${b} = ${s + b}; ${a} × ${s} = ${a * s}${s % a ? `; ${s} − ${bs} = ${s - bs}` : `; ${s} ÷ ${a} = ${s / a}`}.\nStep 3: ${s} − ${b} = ${s - b}, not ${s + b}; ${a} × ${s} = ${a * s}, not ${s + a}.\nWhy substitute? A solution is the number that makes the equation true.`.replace(/(\D)-(\d)/g, '$1−$2'));
  }
  // Area of triangles and parallelograms: drop-down.
  for (let v = 0; v < 9; v++){
    const b = ri(4, 14), h = ri(3, 10);
    DD(K, id(), 'MA.6.GR.2.1', 2, 'Complete the sentence.', `A triangle has a base of ${b} cm and a height of ${h} cm. Its area is {0} square centimeters, which is {1} the area of a rectangle that is ${b} cm by ${h} cm.`,
      [[b * h / 2, b * h, b + h, b * h * 2], ['half', 'the same as', 'twice']],
      `Step 1: Area of a triangle = 1/2 × base × height.\nStep 2: ${b} × ${h} = ${b * h}.\nStep 3: Half of ${b * h} is ${b * h / 2} square centimeters.\nWhy half? Two copies of the triangle fit together to make a parallelogram with the same base and height.`);
  }
  // Mean and median: table.
  for (let v = 0; v < 9; v++){
    let d; do { d = Array.from({ length: 5 }, () => ri(2, 20)); } while (d.reduce((s, x) => s + x, 0) % 5);
    const s = d.slice().sort((a, b) => a - b), mean = d.reduce((x, y) => x + y, 0) / 5, med = s[2], rng = s[4] - s[0];
    if (new Set([mean, med, rng]).size < 3) continue;
    TB(K, id(), 'MA.6.DP.1.2', 3, `Data: ${d.join(', ')}. Is each statement true? Click Yes or No.`,
      [[`The mean is ${mean}.`, true], [`The median is ${d[2]}.`, d[2] === med], [`The range is ${rng}.`, true], [`The median is ${med}.`, true]].filter((r, i, a) => a.findIndex(x => x[0] === r[0]) === i),
      `Step 1: Put the data in order: ${s.join(', ')}.\nStep 2: Mean: add and divide by 5: ${d.reduce((x, y) => x + y, 0)} ÷ 5 = ${mean}. Median: the middle value is ${med}. Range: ${s[4]} − ${s[0]} = ${rng}.\nStep 3: Check each statement against these numbers.\nWhy order first? The median is the middle of the ORDERED list, not the middle of the list as it was given.`);
  }
}

/* ---------------- Grade 7 ---------------- */
{ const K = '7'; let n = 0; const id = () => id3(7, ++n);
  // Proportional tables: table.
  for (let v = 0; v < 9; v++){
    const k = ri(2, 9), b = ri(1, 4);
    const T = (m, c) => [1, 2, 3].map(x => `(${x}, ${m * x + c})`).join(', ');
    const rows = shuf([[T(k, 0), true], [T(k, b), false], [T(k + 1, 0), true], [`(1, ${k}), (2, ${k * 2 + 1}), (3, ${k * 3})`, false]]);
    TB(K, id(), 'MA.7.AR.4.1', 2, 'Each list shows (x, y) pairs. Is the relationship proportional? Click Yes or No.', rows,
      `Step 1: Divide y by x for every pair. A proportional relationship has the SAME value of y ÷ x every time.\nStep 2: ${rows.map(r => r[1] ? `${r[0]}: y ÷ x is the same each time` : `${r[0]}: y ÷ x changes`).join('; ')}.\nStep 3: Yes only where y ÷ x never changes.\nWhy y ÷ x? It is the constant of proportionality, k, in y = kx.`);
  }
  // Percent change: drop-down.
  for (const [P, p] of [[80, 25], [60, 20], [50, 10], [40, 15]]){
    const off = P * p / 100, sale = P - off;
    DD(K, id(), 'MA.7.AR.3.1', 2, 'Complete the sentence.', `${P === 80 ? 'An' : 'A'} $${P} jacket is on sale for ${p}% off. The discount is {0}, so the sale price is {1}.`,
      [[money(off), money(p), money(P - p), money(off * 10)], [money(sale), money(P - p), money(P + off), money(off)]].map(l => l.filter(x => x !== '$0')).map(l => l.filter((z, i, a) => a.indexOf(z) === i)),
      `Step 1: Find ${p}% of $${P}: change ${p}% to ${p / 100} and multiply.\nStep 2: ${p / 100} × ${P} = ${off}, so the discount is ${money(off)}.\nStep 3: $${P} − ${money(off)} = ${money(sale)}.\nWhy subtract? "Off" means the discount is taken away from the price.`);
  }
  // Equivalent expressions (combining like terms): select all.
  for (let v = 0; v < 9; v++){
    const a = ri(3, 7), b = ri(2, 8), c = ri(1, a - 1), k = a - c === 1 ? '' : a - c, cx = (c === 1 ? '' : c) + 'x';
    MS(K, id(), 'MA.7.AR.1.2', 3, `Select all of the expressions that are equivalent to ${a}(x + ${b}) − ${cx}.`,
      [`${k}x + ${a * b}`, `${a * b} + ${k}x`, `${a}x − ${cx} + ${a * b}`],
      [`${a + c}x + ${a * b}`, `${k}x + ${b}`, `${a}x + ${b} − ${cx}`],
      `Step 1: Distribute first: ${a}(x + ${b}) = ${a}x + ${a * b}.\nStep 2: Combine like terms: ${a}x − ${cx} = ${k}x. So the expression is ${k}x + ${a * b}.\nStep 3: ${a * b} + ${k}x is the same terms in another order, and ${a}x − ${cx} + ${a * b} is the step before combining.\nWhy is ${a}x + ${b} − ${cx} wrong? It forgot to multiply ${b} by ${a}.`);
  }
  // Rational number operations: table.
  for (let v = 0; v < 9; v++){
    const a = ri(2, 9), b = ri(2, 9), c = ri(10, 40) / 10;
    TB(K, id(), 'MA.7.NSO.2.2', 2, 'Is each equation true? Click Yes or No for each one.',
      [[`−${a} − ${b} = −${a + b}`, true], [`−${a} × (−${b}) = −${a * b}`, false], [`${c.toFixed(1)} − (−${b}) = ${(c + b).toFixed(1)}`, true], [`−${a * b} ÷ ${b} = ${a}`, false]],
      `Step 1: Use the sign rules. Subtracting a negative is adding. Two negatives multiplied or divided give a positive; one negative gives a negative.\nStep 2: −${a} − ${b} = −${a + b}. ${c.toFixed(1)} − (−${b}) = ${c.toFixed(1)} + ${b} = ${(c + b).toFixed(1)}.\nStep 3: −${a} × (−${b}) = +${a * b}, and −${a * b} ÷ ${b} = −${a}.\nWhy is negative times negative positive? Multiplying by a negative flips the sign, and flipping twice brings it back.`);
  }
  // Circles: drop-down.
  for (const r of [3, 5, 6, 8]){
    const C = +(2 * 3.14 * r).toFixed(2), A = +(3.14 * r * r).toFixed(2);
    DD(K, id(), 'MA.7.GR.1.4', 3, 'Use 3.14 for π. Complete the sentence.', `A circle has a radius of ${r} m. Its circumference is {0} meters and its area is {1} square meters.`,
      [[C, A, +(3.14 * r).toFixed(2), +(3.14 * 2 * r * 2 * r).toFixed(2)], [A, C, +(3.14 * r).toFixed(2), +(3.14 * 2 * r * 2 * r).toFixed(2)]].map(l => l.filter((z, i, a) => a.indexOf(z) === i)),
      `Step 1: Circumference = 2 × π × r. Area = π × r × r.\nStep 2: Circumference: 2 × 3.14 × ${r} = ${C} m.\nStep 3: Area: 3.14 × ${r} × ${r} = 3.14 × ${r * r} = ${A} square meters.\nWhy square units for area? Area counts squares that cover the circle; circumference is a length around it.`);
  }
  // Probability: table.
  for (let v = 0; v < 9; v++){
    const R = ri(2, 6), B = ri(2, 6), G = ri(1, 5), T = R + B + G;
    TB(K, id(), 'MA.7.DP.2.3', 2, `A bag has ${R} red, ${B} blue and ${G} green marbles. One marble is picked without looking. Is each statement true? Click Yes or No for each one.`,
      [[`P(red) = ${R}/${T}`, true], [`P(blue) = ${B}/${R + G}`, false], [`P(not green) = ${R + B}/${T}`, true], [`P(red or blue) = ${R + B}/${T + 1}`, false]],
      `Step 1: Probability = (number of ways it can happen) ÷ (total number of marbles). There are ${R} + ${B} + ${G} = ${T} marbles.\nStep 2: P(red) = ${R}/${T}. P(blue) = ${B}/${T}. P(not green) = (${R} + ${B})/${T} = ${R + B}/${T}.\nStep 3: The two false ones used the wrong total.\nWhy the total of ALL marbles? Any marble could be picked, so every marble counts in the bottom number.`);
  }
  // Solving two-step equations: drop-down.
  for (let v = 0; v < 9; v++){
    const x = ri(-6, 9) || 4, a = ri(2, 7), b = ri(-9, 12) || 5, c = a * x + b;
    DD(K, id(), 'MA.7.AR.2.2', 3, `Solve ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c}. Complete the sentence.`.replace(/-(\d)/g, '−$1'), `First ${b < 0 ? 'add' : 'subtract'} ${Math.abs(b)} on both sides to get ${a}x = ${c - b}. Then {0} both sides by ${a}, so x = {1}.`.replace(/-(\d)/g, '−$1'),
      [['divide', 'multiply', 'subtract'], [x, c - b, (c + b) / a % 1 ? -x : (c + b) / a, x + 1].map(z => String(z).replace('-', '−')).filter((z, i, a) => a.indexOf(z) === i)],
      `Step 1: Undo the ${b < 0 ? 'subtraction' : 'addition'} first, then undo the multiplication.\nStep 2: ${a}x = ${c} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${c - b}.\nStep 3: x = ${c - b} ÷ ${a} = ${x}.\nWhy undo in reverse order? The equation multiplied by ${a} first and then ${b < 0 ? 'subtracted' : 'added'}, so you undo the last step first.`.replace(/-(\d)/g, '−$1'));
  }
}

/* ---------------- Grade 8 ---------------- */
{ const K = '8'; let n = 0; const id = () => id3(8, ++n);
  const sup = s => String(s).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  // Rational or irrational: table.
  for (let v = 0; v < 9; v++){
    const sq = pick([16, 25, 36, 49, 64, 81]), ns = pick([2, 3, 5, 7, 10, 11, 15]);
    const rows = [[`√${sq}`, 'Rational'], [`√${ns}`, 'Irrational'], ['π', 'Irrational'], [`${ri(1, 9)}/${pick([3, 7, 11])}`, 'Rational'], [`0.${ri(1, 9)}${ri(1, 9)}${ri(1, 9)}... (the three digits repeat forever)`, 'Rational']];
    TB(K, id(), 'MA.8.NSO.1.1', 2, 'Is each number rational or irrational? Click one box in each row.', rows,
      `Step 1: A rational number can be written as a fraction of two integers. Its decimal either stops or repeats.\nStep 2: Square roots of perfect squares are whole numbers, so √${sq} = ${Math.sqrt(sq)} is rational. Fractions and repeating decimals are rational.\nStep 3: √${ns} is not a perfect square and π never repeats, so they are irrational.\nWhy does √${ns} not work? No fraction multiplied by itself makes exactly ${ns}.`, ['Rational', 'Irrational']);
  }
  // Exponent rules: select all.
  for (let v = 0; v < 9; v++){
    const b = pick([2, 3, 5, 10]), m = ri(2, 6), k = ri(3, 5);
    MS(K, id(), 'MA.8.NSO.1.3', 3, `Select all of the expressions that are equal to ${b}${sup(m + k)}.`,
      [`${b}${sup(m)} × ${b}${sup(k)}`, `${b}${sup(m + k + 2)} ÷ ${b}${sup(2)}`, `(${b}${sup(m + k)})¹`],
      [`${b}${sup(m)} + ${b}${sup(k)}`, `${b}${sup(m * k)}`, `(${b}${sup(m)})${sup(k)}`],
      `Step 1: Use the rules: same base multiplied → add exponents; divided → subtract exponents; power of a power → multiply exponents.\nStep 2: ${b}${sup(m)} × ${b}${sup(k)} = ${b}${sup(m + k)}. ${b}${sup(m + k + 2)} ÷ ${b}${sup(2)} = ${b}${sup(m + k)}. Anything to the first power is itself.\nStep 3: (${b}${sup(m)})${sup(k)} = ${b}${sup(m * k)}, and adding powers does not add exponents.\nWhy add exponents when multiplying? ${b}${sup(m)} × ${b}${sup(k)} is ${m} factors of ${b} times ${k} more factors of ${b}.`);
  }
  // Scientific notation: drop-down.
  for (let v = 0; v < 9; v++){
    const a = ri(2, 9), e = ri(5, 9), x = a * 10 ** e; let c, e2; do { c = ri(11, 99) / 10; e2 = ri(4, 8); } while (e2 === e && c === a);
    DD(K, id(), 'MA.8.NSO.1.4', 2, 'Complete the sentence.', `${f(x)} written in scientific notation is ${a} × 10 to the power of {0}, and ${c} × 10${sup(e2)} is {1} than ${f(x)}.`,
      [[e, e - 1, e + 1, a], [c * 10 ** e2 > x ? 'greater' : 'less', c * 10 ** e2 > x ? 'less' : 'greater']],
      `Step 1: Count how many places the decimal point moves to get a number between 1 and 10.\nStep 2: ${f(x)} = ${a} followed by ${e} zeros, so it is ${a} × 10${sup(e)}.\nStep 3: Compare the powers of 10 first: 10${sup(e2)} vs 10${sup(e)}. ${e2 === e ? `They are equal, so compare ${c} and ${a}.` : `The bigger power is the bigger number.`}\nWhy compare powers first? Each power of 10 is ten times bigger than the one before it.`);
  }
  // Functions: table.
  for (let v = 0; v < 9; v++){
    const rel = [[`{(1, ${ri(2, 9)}), (2, ${ri(2, 9)}), (3, ${ri(2, 9)})}`, true], [`{(4, 1), (4, ${ri(2, 9)}), (5, 3)}`, false], [`y = ${ri(2, 6)}x − ${ri(1, 9)}`, true], [`{(0, 5), (1, 5), (2, 5)}`, true], [`{(${ri(1, 3)}, 2), (6, 1), (${ri(1, 3) + 3}, 0), (6, 4)}`, false]];
    const rows = shuf(rel).slice(0, 4);
    TB(K, id(), 'MA.8.F.1.1', 2, 'Is each relation a function? Click Yes or No for each one.', rows,
      `Step 1: A function gives exactly ONE output for each input. Look for an x-value that repeats with different y-values.\nStep 2: ${rows.map(r => `${r[0]}: ${r[1] ? 'no input repeats with a new output' : 'an input repeats with two outputs'}`).join('; ')}.\nStep 3: Outputs may repeat; inputs may not get two different outputs.\nWhy can (0, 5), (1, 5), (2, 5) be a function? Different inputs can share an output. Each input still has only one.`);
  }
  // Slope: drop-down.
  for (let v = 0; v < 9; v++){
    const x1 = ri(-4, 3), y1 = ri(-5, 5), dx = ri(1, 4), m = pick([-3, -2, 2, 3, 4]), x2 = x1 + dx, y2 = y1 + m * dx;
    const s = n => String(n).replace('-', '−');
    DD(K, id(), 'MA.8.AR.3.2', 2, 'Complete the sentence.', `The line through (${s(x1)}, ${s(y1)}) and (${s(x2)}, ${s(y2)}) has a slope of {0}, so the line goes {1} from left to right.`,
      [[m, -m, dx, m * dx].map(s).filter((z, i, a) => a.indexOf(z) === i), [m > 0 ? 'up' : 'down', m > 0 ? 'down' : 'up', 'straight across']],
      `Step 1: Slope = (change in y) ÷ (change in x) = (y₂ − y₁) ÷ (x₂ − x₁).\nStep 2: Change in y: ${s(y2)} − ${s(y1)} = ${s(y2 - y1)}. Change in x: ${s(x2)} − ${s(x1)} = ${dx}.\nStep 3: ${s(y2 - y1)} ÷ ${dx} = ${s(m)}.\nWhy does the sign tell the direction? A positive slope rises as x grows; a negative slope falls.`);
  }
  // Pythagorean theorem: select all right triangles.
  for (let v = 0; v < 9; v++){
    const T = shuf([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]).slice(0, 2), F = shuf([[4, 5, 6], [5, 6, 8], [6, 7, 9], [3, 5, 7]]).slice(0, 2);
    MS(K, id(), 'MA.8.GR.1.1', 3, 'Select all of the side lengths that make a right triangle.', T.map(t => t.join(', ')), F.map(t => t.join(', ')),
      `Step 1: Use the Pythagorean theorem: a right triangle has a² + b² = c², where c is the longest side.\nStep 2: ${[...T, ...F].map(([a, b, c]) => `${a}² + ${b}² = ${a * a + b * b}; ${c}² = ${c * c}`).join('. ')}.\nStep 3: Only the sets where the two numbers match make right triangles.\nWhy use the longest side as c? The hypotenuse is always the longest side, across from the right angle.`);
  }
  // Solving equations: number of solutions table.
  for (let v = 0; v < 7; v++){
    const a = ri(2, 6), b = ri(1, 9), c = ri(1, 9);
    TB(K, id(), 'MA.8.AR.2.1', 3, 'How many solutions does each equation have? Click one box in each row.',
      [[`${a}x + ${b} = ${a}x + ${b + c}`, 'No solution'], [`${a}(x + ${b}) = ${a}x + ${a * b}`, 'Infinitely many'], [`${a}x + ${b} = ${a + 1}x + ${b}`, 'One solution'], [`${a + 2}x − ${c} = ${a}x + ${c}`, 'One solution']],
      `Step 1: Simplify both sides and try to get x alone.\nStep 2: If the x-terms cancel and the numbers left are different (like ${b} = ${b + c}), there is no solution. If everything cancels to a true statement, there are infinitely many.\nStep 3: If the x-terms do not cancel, there is exactly one solution.\nWhy does ${a}(x + ${b}) = ${a}x + ${a * b} work for every x? Both sides are the same expression after distributing.`, ['One solution', 'No solution', 'Infinitely many']);
  }
}

// Add to the banks.
for (const key in out){ if (!BANK[key]) continue; BANK[key].items.push(...out[key]); report.added[key] = out[key].length; }
// Self-check: answers must be valid.
for (const key in out) for (const it of out[key]){
  if (it.type === 'multi' && (!it.answer.length || it.answer.length === it.choices.length)) report.bad.push(it.id + ': select-all needs right and wrong choices');
  if (it.type === 'drop') it.answer.forEach((a, k) => { if (!it.opts[k].includes(a)) report.bad.push(it.id + ': answer not in menu'); });
  if (it.type === 'match') it.answer.forEach(a => { if (!it.opts.includes(a)) report.bad.push(it.id + ': answer not a column'); });
  if (it.type === 'entry' && !isFinite(it.answer)) report.bad.push(it.id + ': bad number');
  if (/NaN|undefined|Infinity/.test(JSON.stringify(it))) report.bad.push(it.id + ': NaN/undefined in text');
}
if (report.bad.length) console.warn('m-types.js:', report.bad);
Object.defineProperty(BANK, '_mathTypes', { value: report, enumerable: false });
}
