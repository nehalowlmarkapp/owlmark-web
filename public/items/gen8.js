/* Owlmark Grade 8 math (FAST Mathematics Grade 8). All questions come from seeded generators (gen68-core.js).
   Reporting categories and benchmarks checked 2026-12-16 against the FLDOE FAST Mathematics Test Design Summary:
   Number Sense and Operations and Probability 22-28%, Algebraic Reasoning 22-28%,
   Linear Relationships, Data Analysis, and Functions 25-31%, Geometric Reasoning 22-28%;
   36-40 items, up to 100 minutes (PM1/PM2), scientific calculator on most items. Original Owlmark items. */
{
const { add, each, ri, rnz, pick, pickN, coin, gcd, lcm, fix, N, P, D, $, fr, frI, NAMES, cap } = window.OWL_G68;
const g = '8', U = 'nsp', A = 'alg', L = 'lin', G = 'geo';
window.OWL_BANK[g] = {
  short: 'FAST Math', test: 'FAST Mathematics practice', style: 'fast', minutes: 100, shuffle: false, ms: true,
  about: 'Covers all four FAST Grade 8 math areas, with the same kinds of questions as test day. Have scratch paper and a calculator ready (the real test has an on-screen scientific calculator for most questions).',
  cats: { nsp: 'Number Sense and Operations and Probability', alg: 'Algebraic Reasoning', lin: 'Linear Relationships, Data Analysis, and Functions', geo: 'Geometric Reasoning' },
  mix: { nsp: 25, alg: 24, lin: 28, geo: 23 }, len: { full: 38, sample: 10 },
  tips: { nsp: 'Look up really big and really small numbers together (distance to the Sun, size of a cell) and write them in scientific notation.',
    alg: 'Solve "balance" puzzles: what you do to one side of an equation, you do to the other. Ask your child to explain each step out loud.',
    lin: 'Talk about rates you see every day, like a phone plan that costs a fee plus a price per month, and sketch the line together.',
    geo: 'Measure a TV or a ladder against a wall to try the Pythagorean theorem, and look for angle pairs in roads and fences.' },
  items: []
};
const sup = n => String(n).replace('-', '⁻').split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
const sum = a => a.reduce((x, y) => x + y, 0);
const sorted = a => a.slice().sort((x, y) => x - y);
const cx = (n, v = 'x') => (n === 1 ? '' : n === -1 ? '−' : N(n)) + v;
const lin = (a, b, v = 'x') => a === 0 ? N(b) : cx(a, v) + (b === 0 ? '' : b < 0 ? ` − ${N(-b)}` : ` + ${N(b)}`);
const sci = (m, e) => `${N(m)} × 10${sup(e)}`;
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29], [15, 20, 25], [10, 24, 26]];

/* ===== Number Sense and Operations and Probability ===== */
// MA.8.NSO.1.1 irrational numbers and estimating square roots
each([1, 2], d => add(g, U, 'MA.8.NSO.1.1', d, 'irr' + d, 16, d => {
  if (d === 1){ const n = pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 17, 20, 24]), sq = pickN([4, 9, 16, 25, 36, 49, 64, 81, 100], 1)[0];
    return { s: 'Which number is irrational?', a: `√${n}`, d: [`√${sq}`, pick(['0.75', '2/3', '−5', '0.1̅']), pick(['3.14', '8', '1/9', '−2.5'])], noTop: true,
      w: `A rational number can be written as a fraction of two integers. Its decimal either stops or repeats.\n√${sq} = ${Math.sqrt(sq)} exactly, so it is rational. Fractions, integers and repeating decimals are rational too.\n√${n} is not a perfect square: its decimal (${Math.sqrt(n).toFixed(4)}...) goes on forever without repeating.\nSo √${n} is irrational.\nWhy does 3.14 count as rational? 3.14 stops. Only π itself (3.14159...) is irrational.` }; }
  const n = ri(3, 120); const lo = Math.floor(Math.sqrt(n)); if (lo * lo === n) return null;
  return { s: `Between which two whole numbers is √${n}?`, a: `${lo} and ${lo + 1}`, d: [`${lo - 1} and ${lo}`, `${lo + 1} and ${lo + 2}`, `${Math.floor(n / 2)} and ${Math.floor(n / 2) + 1}`], noTop: true,
    w: `Find the perfect squares on each side of ${n}.\n${lo}² = ${lo * lo} and ${lo + 1}² = ${(lo + 1) ** 2}.\n${n} is between ${lo * lo} and ${(lo + 1) ** 2}, so √${n} is between ${lo} and ${lo + 1}.\nIt is closer to ${n - lo * lo < (lo + 1) ** 2 - n ? lo : lo + 1}, because ${n} is closer to ${n - lo * lo < (lo + 1) ** 2 - n ? lo * lo : (lo + 1) ** 2}.\nWhy not ${Math.floor(n / 2)}? A square root is not half the number. It is the number that times itself gives ${n}.` }; }));
// MA.8.NSO.1.2 compare and order rational and irrational numbers
add(g, U, 'MA.8.NSO.1.2', 2, 'order', 18, () => { const n = pick([5, 7, 8, 10, 11, 12, 14, 15, 17, 19, 20, 23]), r = Math.sqrt(n), lo = Math.floor(r);
  const vals = [[`√${n}`, r], [N(fix(lo + .5)), lo + .5], [`${lo} 1/4`, lo + .25], [lo === 3 ? 'π' : N(fix(lo + .9)), lo === 3 ? Math.PI : lo + .9]]; if (new Set(vals.map(v => v[1].toFixed(3))).size < 4) return null;
  const big = coin(), s = vals.slice().sort((a, b) => a[1] - b[1]), ans = big ? s[3] : s[0];
  return { s: `Which number is the ${big ? 'greatest' : 'least'}?  ${pickN(vals, 4).map(v => v[0]).join(',  ')}`, a: ans[0], d: vals.filter(v => v !== ans).map(v => v[0]), noTop: true,
    w: `Change every number to a decimal so you can compare.\n${vals.map(v => `${v[0]} ≈ ${v[1].toFixed(3)}`).join(', ')}.\n${`√${n}`}: ${lo}² = ${lo * lo} and ${lo + 1}² = ${(lo + 1) ** 2}, so √${n} is between ${lo} and ${lo + 1}, about ${r.toFixed(2)}.\nIn order: ${s.map(v => v[0]).join(' < ')}.\nSo the ${big ? 'greatest' : 'least'} is ${ans[0]}.` }; });
// MA.8.NSO.1.3 integer exponents
each([1, 2, 3], d => add(g, U, 'MA.8.NSO.1.3', d, 'iexp' + d, 14, d => { const b = pick([2, 3, 4, 5, 10]);
  if (d === 1){ const e = ri(1, b > 3 ? 2 : 3); return { s: `What is ${b}${sup(-e)}?`, a: fr(1, b ** e), d: [N(-(b ** e)), N(-b * e), fr(1, b * e)], noTop: true,
    w: `A negative exponent means "one over" the positive power: ${b}${sup(-e)} = 1/${b}${sup(e)}.\n${b}${sup(e)} = ${Array(e).fill(b).join(' × ')} = ${b ** e}.\nSo ${b}${sup(-e)} = 1/${b ** e}.\nWhy not negative? A negative exponent makes a fraction, not a negative number. Each step down divides by ${b}: ${b}², ${b}¹, ${b}⁰ = 1, ${b}⁻¹ = 1/${b}...` }; }
  if (d === 2){ const m = ri(2, 8), n = -ri(1, m + 2), e = m + n; if (e < 0 || b ** e > 1000) return null; return { entry: true, s: `Evaluate: ${b}${sup(m)} × ${b}${sup(n)}`, a: b ** e,
    w: `Same base, so add the exponents: ${m} + (${N(n)}) = ${e}.\n${b}${sup(m)} × ${b}${sup(n)} = ${b}${sup(e)}.\n${b}${sup(e)} = ${e === 0 ? '1 (any nonzero number to the 0 power is 1)' : b ** e}.\nWhy add? A negative exponent divides: each factor of ${b} on the bottom cancels one of the ${m} factors on top.` }; }
  const m = ri(1, 3), n = -ri(1, 2), e = m * n; return { s: `Which is equal to (${b}${sup(m)})${sup(n)}?`, a: fr(1, b ** -e), d: [fr(1, b ** (-n + m) > 1e5 ? 2 : b ** (m - n)), N(b ** -e), fr(1, b * -e)], noTop: true,
    w: `Power of a power: multiply the exponents. ${m} × (${N(n)}) = ${N(e)}.\n(${b}${sup(m)})${sup(n)} = ${b}${sup(e)}.\nA negative exponent means one over: ${b}${sup(e)} = 1/${b}${sup(-e)} = 1/${b ** -e}.\nWhy multiply? The group of ${m} factors is repeated ${-n} times, then flipped.` }; }));
// MA.8.NSO.1.4 scientific notation: write and compare
each([1, 2, 3], d => add(g, U, 'MA.8.NSO.1.4', d, 'sci' + d, 14, d => {
  if (d === 1){ const m = ri(11, 99) / 10, e = ri(4, 9), n = Math.round(m * 10 ** e); return { s: `Which shows ${N(n)} in scientific notation?`, a: sci(m, e), d: [sci(m, e - 1), sci(fix(m * 10), e - 1), sci(m, -e)], noTop: true,
    w: `Scientific notation is (a number from 1 to less than 10) × (a power of 10).\nMove the decimal point to get a number from 1 to 10: ${N(n)} → ${N(m)}.\nYou moved it ${e} places to the left, so multiply by 10${sup(e)}.\nAnswer: ${sci(m, e)}.\nWhy not ${sci(fix(m * 10), e - 1)}? ${N(fix(m * 10))} is not less than 10.` }; }
  if (d === 2){ const m = ri(11, 99) / 10, e = -ri(3, 7), n = (m * 10 ** e).toFixed(-e + 1).replace(/0+$/, ''); return { s: `Which shows ${n} in scientific notation?`, a: sci(m, e), d: [sci(m, -e), sci(m, e + 1), sci(fix(m * 10), e)], noTop: true,
    w: `Move the decimal point to the right until you get a number from 1 to 10: ${n} → ${N(m)}.\nYou moved it ${-e} places to the right, so the exponent is negative: 10${sup(e)}.\nAnswer: ${sci(m, e)}.\nWhy negative? The number is less than 1, so it is ${N(m)} divided by 10 ${-e} times.` }; }
  const a = ri(2, 9), b = ri(1, a - 1) || 1, e1 = ri(6, 10), e2 = e1 - ri(2, 4); if (a % b) return null; return { s: `How many times larger is ${sci(a, e1)} than ${sci(b, e2)}?`, a: N(a / b * 10 ** (e1 - e2)), d: [N(a / b * 10 ** (e1 - e2 - 1)), N(fix(a - b) * 10 ** (e1 - e2)), N(a / b * (e1 - e2))], noTop: true,
    w: `Divide the big number by the small one.\nDivide the front numbers: ${a} ÷ ${b} = ${a / b}.\nDivide the powers of 10 by subtracting exponents: 10${sup(e1)} ÷ 10${sup(e2)} = 10${sup(e1 - e2)} = ${N(10 ** (e1 - e2))}.\nMultiply: ${a / b} × ${N(10 ** (e1 - e2))} = ${N(a / b * 10 ** (e1 - e2))} times larger.` }; }));
// MA.8.NSO.1.5 operations with scientific notation
each([1, 2, 3], d => add(g, U, 'MA.8.NSO.1.5', d, 'scop' + d, 14, d => { const e1 = ri(2, 8), e2 = ri(2, 6);
  if (d === 1){ const a = ri(2, 4), b = ri(1, 2); return { s: `What is (${sci(a, e1)}) × (${sci(b, e2)})?`, a: sci(a * b, e1 + e2), d: [sci(a * b, e1 * e2), sci(a + b, e1 + e2), sci(a * b, e1 + e2 - 1)], noTop: true,
    w: `Multiply the front numbers: ${a} × ${b} = ${a * b}.\nMultiply the powers of 10 by adding exponents: 10${sup(e1)} × 10${sup(e2)} = 10${sup(e1 + e2)}.\nAnswer: ${sci(a * b, e1 + e2)}.\nWhy add exponents? Each power of 10 is a string of 10s, and multiplying joins the strings.` }; }
  if (d === 2){ const b = ri(2, 4), q = ri(2, 4), a = b * q; if (e1 <= e2) return null; return { s: `What is (${sci(a, e1)}) ÷ (${sci(b, e2)})?`, a: sci(q, e1 - e2), d: [sci(q, e1 + e2), sci(a - b, e1 - e2), sci(q, e1 - e2 + 1)], noTop: true,
    w: `Divide the front numbers: ${a} ÷ ${b} = ${q}.\nDivide the powers of 10 by subtracting exponents: 10${sup(e1)} ÷ 10${sup(e2)} = 10${sup(e1 - e2)}.\nAnswer: ${sci(q, e1 - e2)}.\nWhy subtract? Dividing cancels the matching 10s.` }; }
  const a = ri(31, 69) / 10, b = ri(31, 69) / 10, s1 = fix(a + b); const res = s1 >= 10 ? sci(fix(s1 / 10), e1 + 1) : sci(s1, e1);
  return { s: `What is (${sci(a, e1)}) + (${sci(b, e1)}) in scientific notation?`, a: res, d: [sci(s1, e1 * 2), sci(s1, e1 + 1), s1 >= 10 ? sci(s1, e1) : sci(fix(s1 / 10), e1)], noTop: true,
    w: `The powers of 10 match (both 10${sup(e1)}), so add the front numbers: ${N(a)} + ${N(b)} = ${N(s1)}.\nKeep the power: ${sci(s1, e1)}.\n${s1 >= 10 ? `${N(s1)} is 10 or more, so move the decimal one place: ${sci(fix(s1 / 10), e1 + 1)}.` : `${N(s1)} is between 1 and 10, so it is already in scientific notation.`}\nWhy not add the exponents? You are adding amounts of the same size, like adding 3 thousands and 4 thousands.` }; }));
// MA.8.NSO.1.6 real-world scientific notation
add(g, U, 'MA.8.NSO.1.6', 3, 'sciw', 16, () => { const c = pick([['A hard drive holds {a} bytes. A photo uses {b} bytes. How many photos fit on the drive?', 'photos'], ['A country has {a} people and {b} schools. On average, how many people are there for each school?', 'people'], ['A star is {a} kilometers away. A space probe travels {b} kilometers each year. How many years would it take?', 'years']]);
  const q = pick([2, 3, 4, 5, 6, 8]), b = ri(1, 4), e2 = ri(3, 6), e1 = e2 + ri(1, 3), a = q * b; const ans = q * 10 ** (e1 - e2);
  return { entry: true, s: c[0].replace('{a}', sci(a, e1)).replace('{b}', sci(b, e2)), a: ans, u: c[1],
    w: `"How many fit" or "for each" means divide: (${sci(a, e1)}) ÷ (${sci(b, e2)}).\nFront numbers: ${a} ÷ ${b} = ${q}.\nPowers of 10: 10${sup(e1)} ÷ 10${sup(e2)} = 10${sup(e1 - e2)}.\nAnswer: ${sci(q, e1 - e2)} = ${N(ans)} ${c[1]}.` }; });
// MA.8.NSO.1.7 order of operations with exponents and roots
each([2, 3], d => add(g, U, 'MA.8.NSO.1.7', d, 'ooo' + d, 14, d => { const r = ri(2, 12), a = ri(2, 5), e = ri(2, 3), b = ri(2, 4);
  if (d === 2) return { entry: true, s: `Evaluate: ${a} × √${r * r} − ${b}${sup(e)}`, a: a * r - b ** e, w: `Roots and exponents come first.\n√${r * r} = ${r}, because ${r} × ${r} = ${r * r}.\n${b}${sup(e)} = ${b ** e}.\nMultiply: ${a} × ${r} = ${a * r}.\nSubtract: ${a * r} − ${b ** e} = ${N(a * r - b ** e)}.` };
  const c = rnz(-6, 6), k = ri(2, 4); return { entry: true, s: `Evaluate: (${N(c)} + ∛${k ** 3})²`, a: (c + k) ** 2, w: `Work inside the parentheses first.\n∛${k ** 3} = ${k}, because ${k} × ${k} × ${k} = ${k ** 3}.\n${N(c)} + ${k} = ${N(c + k)}.\nSquare it: (${N(c + k)})² = ${(c + k) ** 2}.\n${c + k < 0 ? 'Why positive? A negative times a negative is positive.' : 'Why do the parentheses first? They group what gets squared.'}` }; }));
// MA.8.DP.2.1 sample space of repeated experiments
add(g, U, 'MA.8.DP.2.1', 1, 'space', 14, () => { const c = pick([['flip a coin', 2], ['spin a spinner with 3 equal parts', 3], ['roll a number cube', 6], ['spin a spinner with 4 equal parts', 4]]), t = c[1] === 6 ? 2 : ri(2, 3);
  return { entry: true, s: `You ${c[0]} ${t === 2 ? 'twice' : '3 times'}. How many outcomes are in the sample space?`, a: c[1] ** t, u: 'outcomes',
    w: `Each try has ${c[1]} possible outcomes.\nFor every outcome of the first try, the next try has ${c[1]} more, so multiply.\n${Array(t).fill(c[1]).join(' × ')} = ${c[1] ** t} outcomes.\nWhy multiply? Draw a tree diagram: each branch splits into ${c[1]} new branches every time.` }; });
// MA.8.DP.2.2 / 2.3 probability of repeated experiments and predictions
each([2, 3], d => add(g, U, d === 2 ? 'MA.8.DP.2.2' : 'MA.8.DP.2.3', d, 'rep' + d, 16, d => { // The action is a whole verb phrase (weekly review 2026-12-20: "You use a spinner with 5 equal parts, 2 blue twice" was garbled).
  const c = pick([['flip a fair coin', 'heads', 1, 2], ['roll a number cube', 'an even number', 3, 6], ['spin a spinner with 4 equal parts (1 part is red)', 'red', 1, 4], ['roll a number cube', 'a 6', 1, 6], ['spin a spinner with 5 equal parts (2 parts are blue)', 'blue', 2, 5], ['spin a spinner with 3 equal parts (1 part is green)', 'green', 1, 3], ['roll a number cube', 'a number greater than 4', 2, 6]]);
  const p = fr(c[2] * c[2], c[3] * c[3]), t3 = d === 2 && coin(), p3 = fr(c[2] ** 3, c[3] ** 3);
  if (t3) return { s: `You ${c[0]} 3 times. What is the probability of getting ${c[1]} all 3 times?`, a: p3, d: [fr(c[2], c[3]), p, fr(3 * c[2], c[3] ** 3), fr(c[2], 3 * c[3])], noTop: true,
    w: `The chance of ${c[1]} on one try is ${fr(c[2], c[3])}.\nThe tries do not affect each other, so multiply three times: ${fr(c[2], c[3])} × ${fr(c[2], c[3])} × ${fr(c[2], c[3])} = ${p3}.\nThe sample space has ${c[3]} × ${c[3]} × ${c[3]} = ${c[3] ** 3} equal outcomes.\nWhy so small? Every extra try is another thing that has to go right.` };
  if (d === 2) return { s: `You ${c[0]} twice. What is the probability of getting ${c[1]} both times?`, a: p, d: [fr(c[2], c[3]), fr(2 * c[2], c[3] * c[3]), fr(c[2], 2 * c[3]), fr(c[2] * c[2], 2 * c[3]), fr(1, c[3] * c[3] + 1)], noTop: true,
    w: `The chance of ${c[1]} on one try is ${fr(c[2], c[3])}.\nThe two tries do not affect each other, so multiply: ${fr(c[2], c[3])} × ${fr(c[2], c[3])} = ${p}.\nCheck with the sample space: ${c[3]} × ${c[3]} = ${c[3] * c[3]} equal outcomes, and ${c[2]} × ${c[2]} = ${c[2] * c[2]} of them are ${c[1]} both times.\nWhy is it smaller? Getting it twice in a row is harder than once.` };
  const n = c[3] * c[3] * ri(2, 10); return { entry: true, s: `You ${c[0]} twice, and repeat this ${n} times. About how many times would you expect ${c[1]} both times?`, a: n * c[2] * c[2] / (c[3] * c[3]), u: 'times',
    w: `Probability of ${c[1]} both times: ${fr(c[2], c[3])} × ${fr(c[2], c[3])} = ${p}.\nExpected count = probability × number of trials: ${p} × ${n}.\n(${n} ÷ ${c[3] * c[3]}) × ${c[2] * c[2]} = ${n * c[2] * c[2] / (c[3] * c[3])}.\nWhy "about"? Real results vary, but this is the best prediction.` }; }));

/* ===== Algebraic Reasoning ===== */
// MA.8.AR.1.1 exponent laws with monomials
each([1, 2], d => add(g, A, 'MA.8.AR.1.1', d, 'mono' + d, 16, d => { const a = ri(2, 6), b = ri(2, 5), m = ri(2, 6), n = ri(2, 5), t = d === 1 ? pick(['mul', 'pow']) : 'div';
  if (t === 'mul') return { s: `Simplify: (${a}x${sup(m)})(${b}x${sup(n)})`, a: `${a * b}x${sup(m + n)}`, d: [`${a * b}x${sup(m * n)}`, `${a + b}x${sup(m + n)}`, `${a * b}x${sup(m + n - 1)}`], noTop: true,
    w: `Multiply the numbers: ${a} × ${b} = ${a * b}.\nMultiply the x parts by adding exponents: x${sup(m)} × x${sup(n)} = x${sup(m + n)}.\nAnswer: ${a * b}x${sup(m + n)}.\nWhy add? x${sup(m)} is ${m} x's multiplied, and x${sup(n)} is ${n} more.` };
  if (t === 'pow') return { s: `Simplify: (${a}x${sup(m)})²`, a: `${a * a}x${sup(2 * m)}`, d: [`${a}x${sup(2 * m)}`, `${a * a}x${sup(m + 2)}`, `${2 * a}x${sup(2 * m)}`], noTop: true,
    w: `Squaring means multiply it by itself: (${a}x${sup(m)})(${a}x${sup(m)}).\nNumbers: ${a} × ${a} = ${a * a}.\nx parts: x${sup(m)} × x${sup(m)} = x${sup(2 * m)}.\nAnswer: ${a * a}x${sup(2 * m)}.\nWhy square the ${a} too? Everything inside the parentheses gets squared.` };
  const q = a * b, e = m + n; return { s: `Simplify: ${q}x${sup(e)} ÷ ${b}x${sup(n)}`, a: `${a}x${sup(m)}`, d: [`${a}x${sup(e * n)}`.replace(sup(e * n), sup(Math.round(e / n) || 1)), `${q - b}x${sup(m)}`, `${a}x${sup(e + n)}`], noTop: true,
    w: `Divide the numbers: ${q} ÷ ${b} = ${a}.\nDivide the x parts by subtracting exponents: x${sup(e)} ÷ x${sup(n)} = x${sup(m)}.\nAnswer: ${a}x${sup(m)}.\nWhy subtract? ${n} of the x's on top cancel with the ${n} on the bottom.` }; }));
// MA.8.AR.1.2 multiply two linear expressions
each([2, 3], d => add(g, A, 'MA.8.AR.1.2', d, 'binom' + d, 14, d => { const a = rnz(-9, 9), b = rnz(-9, 9), k = d === 3 ? ri(2, 4) : 1; const mid = a + k * b, last = a * b; if (mid === 0) return null;
  const ex = (x2, x1, c) => `${x2 === 1 ? '' : x2}x² ${x1 < 0 ? '−' : '+'} ${cx(Math.abs(x1))} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;
  return { s: `Multiply: (${k === 1 ? '' : k}x ${a < 0 ? '−' : '+'} ${Math.abs(a)})(x ${b < 0 ? '−' : '+'} ${Math.abs(b)})`, a: ex(k, mid, last), d: [ex(k, a + b * k === mid ? -mid : a + b, last), ex(k, mid, -last), `${k === 1 ? '' : k}x² ${last < 0 ? '−' : '+'} ${Math.abs(last)}`], noTop: true,
    w: `Multiply each term in the first group by each term in the second (4 products).\n${k === 1 ? '' : k}x × x = ${k === 1 ? '' : k}x². ${k === 1 ? '' : k}x × ${P(b)} = ${cx(k * b)}.\n${N(a)} × x = ${cx(a)}. ${N(a)} × ${P(b)} = ${N(last)}.\nCombine the middle terms: ${cx(k * b)} + ${P(a)}x = ${cx(mid)}.\nAnswer: ${ex(k, mid, last)}.\nWhy 4 products? Every piece of the first group meets every piece of the second, like an area model.` }; }));
// MA.8.AR.1.3 factor out a common monomial
add(g, A, 'MA.8.AR.1.3', 2, 'factor', 18, () => { const k = ri(2, 6), p = ri(1, 5), q = ri(1, 7); if (gcd(p, q) > 1) return null; const ux = coin();
  const t1 = `${k * p}x${ux ? '²' : ''}`, t2 = `${k * q}${ux ? 'x' : ''}`, f = ux ? `${k}x(${p === 1 ? '' : p}x + ${q})` : `${k}(${p === 1 ? '' : p}x + ${q})`;
  return { s: `Which expression is equivalent to ${t1} + ${t2}, written as the greatest common factor times a sum?`, a: f, d: ux ? [`${k}(${p}x² + ${q}x)`, `${k}x(${p}x + ${q}x)`, `x(${k * p}x + ${q})`] : [`${k}(${p}x + ${k * q})`, `${k}x(${p} + ${q})`, `${p}(${k}x + ${q})`], noTop: true,
    w: `Find what both terms share. Numbers: the GCF of ${k * p} and ${k * q} is ${k}.${ux ? `\nVariables: x² and x share one x.` : ''}\nSo the GCF is ${ux ? k + 'x' : k}.\nDivide each term by it: ${t1} ÷ ${ux ? k + 'x' : k} = ${p === 1 ? '' : p}x and ${t2} ÷ ${ux ? k + 'x' : k} = ${q}.\nAnswer: ${f}. Check by distributing: you get ${t1} + ${t2} back.` }; });
// MA.8.AR.2.1 multi-step equations
each([1, 2, 3], d => add(g, A, 'MA.8.AR.2.1', d, 'meq' + d, 14, d => { const x = rnz(-9, 12);
  if (d === 1){ const a = ri(3, 9), c = ri(1, a - 1), b = rnz(-15, 15), e = (a - c) * x + b; return { entry: true, s: `Solve:  ${lin(a, b)} = ${lin(c, e)}`, a: x,
    w: `Get the x terms on one side: subtract ${cx(c)} from both sides. ${cx(a - c)}${b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''} = ${N(e)}.\nGet the numbers on the other side: ${b < 0 ? 'add' : 'subtract'} ${Math.abs(b)}. ${cx(a - c)} = ${N(e - b)}.\nDivide by ${a - c}: x = ${N(e - b)} ÷ ${a - c} = ${N(x)}.\nCheck: left side ${N(a * x + b)}, right side ${N(c * x + e)}. ✓` }; }
  if (d === 2){ const k = ri(2, 5), m = rnz(-6, 6), b = rnz(-9, 9), c = ri(1, k - 1 || 1); if (c >= k) return null; const e = k * (x + m) + b - c * x; return { entry: true, s: `Solve:  ${k}(x ${m < 0 ? '−' : '+'} ${Math.abs(m)})${b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''} = ${lin(c, e)}`, a: x,
    w: `Step 1: distribute ${k}: ${lin(k, k * m)}${b ? (b < 0 ? ` − ${-b}` : ` + ${b}`) : ''} = ${lin(c, e)}.\nStep 2: combine numbers on the left: ${lin(k, k * m + b)} = ${lin(c, e)}.\nStep 3: subtract ${cx(c)} from both sides: ${lin(k - c, k * m + b)} = ${N(e)}.\nStep 4: ${k * m + b < 0 ? 'add' : 'subtract'} ${Math.abs(k * m + b)}: ${cx(k - c)} = ${N(e - k * m - b)}.${k - c > 1 ? ` Divide by ${k - c}: x = ${N(x)}.` : ''}\nCheck by putting ${N(x)} back into both sides.` }; }
  const [p, q] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), xx = q * rnz(-6, 8), b = rnz(-9, 9), rhs = p * xx / q + b; return { entry: true, s: `Solve:  (${p}/${q})x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(rhs)}`, a: xx,
    w: `Undo the ${b < 0 ? 'subtracting' : 'adding'}: ${b < 0 ? 'add' : 'subtract'} ${Math.abs(b)} on both sides. (${p}/${q})x = ${N(rhs - b)}.\nUndo multiplying by ${p}/${q}: multiply both sides by its flip, ${q}/${p}.\nx = ${N(rhs - b)} × ${q}/${p} = ${N(xx)}.\nCheck: ${p}/${q} × ${P(xx)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(rhs)}. ✓` }; }));
// MA.8.AR.2.2 two-step inequalities
add(g, A, 'MA.8.AR.2.2', 2, 'ineq', 20, () => { const k = rnz(-6, 6), x = rnz(-8, 8), b = rnz(-12, 12), sym = pick(['<', '>', '≤', '≥']), flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }; if (Math.abs(k) < 2) return null; const out = k < 0 ? flip[sym] : sym;
  return { s: `Solve:  ${lin(k, b)} ${sym} ${N(k * x + b)}`, a: `x ${out} ${N(x)}`, d: [`x ${k < 0 ? sym : flip[sym]} ${N(x)}`, `x ${out} ${N(-x)}`, `x ${out} ${N(fix((k * x + 2 * b) / k))}`], noTop: true,
    w: `Step 1: ${b < 0 ? 'add' : 'subtract'} ${Math.abs(b)} on both sides: ${cx(k)} ${sym} ${N(k * x)}.\nStep 2: divide both sides by ${N(k)}: x ${out} ${N(x)}.\n${k < 0 ? `You divided by a NEGATIVE number, so the sign flipped from ${sym} to ${out}.` : `${N(k)} is positive, so the sign stays the same.`}\nOn a number line: ${out.length && (out === '≥' || out === '≤') ? 'a closed' : 'an open'} circle at ${N(x)}, shaded to the ${out === '>' || out === '≥' ? 'right' : 'left'}.` }; });
// MA.8.AR.2.3 x² = p and x³ = q
each([1, 2], d => add(g, A, 'MA.8.AR.2.3', d, 'root' + d, 14, d => { const r = ri(2, 12);
  if (d === 1) return { s: `Solve:  x² = ${r * r}`, a: `x = ${r} or x = −${r}`, d: [`x = ${r} only`, `x = ${r * r / 2}`, `x = −${r} only`], noTop: true,
    w: `Ask: what number times itself is ${r * r}?\n${r} × ${r} = ${r * r}. Also (−${r}) × (−${r}) = ${r * r}.\nSo there are two solutions: x = ${r} or x = −${r}.\nWhy two? A negative times a negative is positive, so both signs work.` };
  const c = ri(1, 6) * (coin() ? -1 : 1); return { entry: true, s: `Solve:  x³ = ${N(c ** 3)}`, a: c,
    w: `Ask: what number times itself times itself is ${N(c ** 3)}?\n${P(c)} × ${P(c)} × ${P(c)} = ${N(c ** 3)}.\nSo x = ${N(c)}.\nWhy only one answer? Cubing keeps the sign: a negative cubed is negative, so only ${N(c)} works.` }; }));
// MA.8.AR.4.1 which ordered pair satisfies a system
add(g, A, 'MA.8.AR.4.1', 2, 'sysok', 18, () => { const x = rnz(-5, 6), y = rnz(-5, 6), a = rnz(-4, 4), c = rnz(-4, 4); if (a === c) return null; const b = y - a * x, e = y - c * x;
  return { s: `Which ordered pair is a solution to both equations?  y = ${lin(a, b)}  and  y = ${lin(c, e)}`, a: `(${N(x)}, ${N(y)})`, d: [`(${N(y)}, ${N(x)})`, `(${N(x + 1)}, ${N(a * (x + 1) + b)})`, `(${N(x - 1)}, ${N(c * (x - 1) + e)})`], noTop: true,
    w: `A solution must make BOTH equations true.\nTry (${N(x)}, ${N(y)}) in the first: ${N(a)} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(y)}. ✓\nTry it in the second: ${N(c)} × ${P(x)} ${e < 0 ? '−' : '+'} ${Math.abs(e)} = ${N(y)}. ✓\nThe other choices only work in one equation (or none).\nWhy both? A system's solution is where the two lines cross, so it is on both lines.` }; });
// MA.8.AR.4.2 number of solutions
add(g, A, 'MA.8.AR.4.2', 2, 'nsol', 18, () => { const m = rnz(-4, 4), b = rnz(-6, 6), t = pick(['one', 'none', 'inf']), m2 = t === 'one' ? m + rnz(-2, 2) : m, b2 = t === 'none' ? b + rnz(-4, 4) : t === 'inf' ? b : rnz(-6, 6); if (t === 'one' && m2 === m) return null;
  const k = t === 'inf' ? ri(2, 3) : 1, eq2 = t === 'inf' ? `${k}y = ${lin(k * m, k * b)}` : `y = ${lin(m2, b2)}`;
  const ans = { one: 'exactly one solution', none: 'no solution', inf: 'infinitely many solutions' }[t];
  return { s: `How many solutions does this system have?  y = ${lin(m, b)}  and  ${eq2}`, a: ans, d: ['exactly one solution', 'no solution', 'infinitely many solutions', 'exactly two solutions'].filter(x => x !== ans), noTop: true,
    w: `Write both in y = mx + b form and compare slopes (m) and y-intercepts (b).\nFirst line: slope ${N(m)}, intercept ${N(b)}.${t === 'inf' ? `\nSecond line: divide by ${k}: y = ${lin(m, b)}, slope ${N(m)}, intercept ${N(b)}.` : `\nSecond line: slope ${N(m2)}, intercept ${N(b2)}.`}\n${t === 'one' ? 'Different slopes: the lines cross at exactly one point.' : t === 'none' ? 'Same slope, different intercepts: the lines are parallel and never meet.' : 'Same slope AND same intercept: it is the same line, so every point works.'}\nSo the system has ${ans}.` }; });
// MA.8.AR.4.3 solve a system by graphing
add(g, A, 'MA.8.AR.4.3', 3, 'sysg', 18, () => { const x = rnz(-4, 4), y = rnz(-4, 4), a = rnz(-3, 3), c = rnz(-3, 3); if (a === c) return null; const b = y - a * x, e = y - c * x;
  return { s: `The graph shows the lines y = ${lin(a, b)} and y = ${lin(c, e)}. What is the solution of the system?`, a: `(${N(x)}, ${N(y)})`, d: [`(${N(y)}, ${N(x)})`, `(0, ${N(b)})`, `(0, ${N(e)})`, `(${N(x)}, 0)`], noTop: true, fig: { k: 'qplane', n: 6, lines: [[0, b, 1, a + b], [0, e, 1, c + e, '#e8492e']] },
    w: `The solution is the point where the two lines cross.\nFind the crossing point on the graph: (${N(x)}, ${N(y)}).\nCheck it in both equations: ${N(a)} × ${P(x)} + ${P(b)} = ${N(y)} ✓ and ${N(c)} × ${P(x)} + ${P(e)} = ${N(y)} ✓.\nWhy the crossing point? It is the only point on both lines.` }; });

/* ===== Linear Relationships, Data Analysis, and Functions ===== */
// MA.8.AR.3.1 proportional or not
add(g, L, 'MA.8.AR.3.1', 1, 'isprop', 16, () => { const k = ri(2, 9), b = rnz(-6, 6), list = [`y = ${k}x`, `y = ${lin(k, b)}`, `y = x + ${k}`, `y = ${k}x²`];
  return { s: 'Which equation shows a proportional relationship?', a: list[0], d: list.slice(1), noTop: true,
    w: `A proportional relationship has the form y = kx: a straight line through (0, 0).\ny = ${k}x fits: when x = 0, y = 0, and y is always ${k} times x.\ny = ${lin(k, b)} and y = x + ${k} are lines that do not go through (0, 0). y = ${k}x² is not a line.\nWhy (0, 0)? If you buy 0 items at a fixed price, you pay $0.` }; });
// MA.8.AR.3.2 slope
each([1, 2, 3], d => add(g, L, 'MA.8.AR.3.2', d, 'slope' + d, 14, d => { const x1 = rnz(-5, 4), dx = ri(1, 4) * (d === 3 ? 1 : 1), m = d === 1 ? rnz(-4, 4) : rnz(-6, 6) / pick([1, 2, 3]), y1 = rnz(-4, 4), x2 = x1 + dx, y2 = fix(y1 + m * dx);
  if (!Number.isInteger(y2)) return null; const mf = fr(y2 - y1, dx);
  if (d === 3){ const xs = [0, 1, 2, 3].map(i => x1 + i * dx), ys = xs.map(x => fix(y1 + m * (x - x1))); if (!ys.every(Number.isInteger)) return null;
    return { s: 'What is the slope of the line shown in the table?', a: mf, d: [fr(dx, y2 - y1 || 1), fr(-(y2 - y1), dx), N(ys[0])], noTop: true, fig: { k: 'xy', x: xs, y: ys },
      w: `Slope = change in y ÷ change in x (rise over run).\nFrom one column to the next, x goes up by ${dx}.\ny changes by ${N(ys[1])} − ${P(ys[0])} = ${N(fix(ys[1] - ys[0]))}.\nSlope = ${N(fix(ys[1] - ys[0]))} ÷ ${dx} = ${mf}.\nWhy the same everywhere? A line rises at a constant rate.` }; }
  return { s: `What is the slope of the line through (${N(x1)}, ${N(y1)}) and (${N(x2)}, ${N(y2)})?`, a: mf, d: [fr(dx, y2 - y1 || 1), fr(-(y2 - y1), dx), fr(y2 + y1, x2 + x1 || 1)], noTop: true,
    w: `Slope = (y₂ − y₁) ÷ (x₂ − x₁).\nChange in y: ${N(y2)} − ${P(y1)} = ${N(y2 - y1)}.\nChange in x: ${N(x2)} − ${P(x1)} = ${dx}.\nSlope = ${N(y2 - y1)}/${dx}${mf !== `${N(y2 - y1)}/${dx}` ? ` = ${mf}` : ''}.\n${y2 - y1 < 0 ? 'Negative slope: the line goes down from left to right.' : y2 === y1 ? 'Zero slope: the line is flat.' : 'Positive slope: the line goes up from left to right.'}` }; }));
// MA.8.AR.3.3 write y = mx + b
each([1, 2], d => add(g, L, 'MA.8.AR.3.3', d, 'write' + d, 16, d => { const m = rnz(-3, 3), b = rnz(-4, 4);
  if (d === 1) return { s: 'Which equation does the graph show?', a: `y = ${lin(m, b)}`, d: [`y = ${lin(b || 1, m)}`, `y = ${lin(-m, b)}`, `y = ${lin(m, -b || 2)}`], noTop: true, fig: { k: 'qplane', n: 6, lines: [[0, b, 1, m + b]], pts: [[0, b, ''], [1, m + b, '']] },
    w: `Slope-intercept form is y = mx + b.\nb is where the line crosses the y-axis: (0, ${N(b)}), so b = ${N(b)}.\nm is the slope. From (0, ${N(b)}) move 1 right and the line ${m > 0 ? 'goes up' : 'goes down'} ${Math.abs(m)}: m = ${N(m)}.\nSo the equation is y = ${lin(m, b)}.` };
  const fee = ri(2, 10) * 5, per = ri(3, 15), nm = pick(NAMES); return { s: `A climbing gym charges a $${fee} membership fee plus $${per} per visit. Which equation gives the total cost y for x visits?`, a: `y = ${per}x + ${fee}`, d: [`y = ${fee}x + ${per}`, `y = ${per + fee}x`, `y = ${per}x − ${fee}`], noTop: true,
    w: `The cost that changes with each visit is the slope: $${per} per visit, so m = ${per}.\nThe one-time fee is the starting amount (when x = 0): b = ${fee}.\ny = mx + b gives y = ${per}x + ${fee}.\nWhy is the fee b? You pay it even with 0 visits.` }; }));
// MA.8.AR.3.4 graph a linear equation: points on the line
add(g, L, 'MA.8.AR.3.4', 2, 'online', 18, () => { const m = rnz(-4, 4), b = rnz(-6, 6), x = rnz(-4, 5), y = m * x + b;
  return { s: `Which point is on the graph of y = ${lin(m, b)}?`, a: `(${N(x)}, ${N(y)})`, d: [`(${N(y)}, ${N(x)})`, `(${N(x)}, ${N(y + m)})`, `(${N(x)}, ${N(-y || 3)})`], noTop: true,
    w: `A point is on the line if its numbers make the equation true.\nPut x = ${N(x)} into the equation: y = ${N(m)} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(y)}.\nSo (${N(x)}, ${N(y)}) is on the line.\nTo graph the line, plot two points like this one and connect them with a straight line.` }; });
// MA.8.AR.3.5 interpret slope and intercept
add(g, L, 'MA.8.AR.3.5', 2, 'interp', 18, () => { const c = pick([['A taxi ride costs C = {m}d + {b}, where d is miles driven.', 'the cost per mile', 'the starting fee before any miles', 'the total cost of a one-mile ride', 'the number of miles driven'], ['A plant is h = {m}w + {b} centimeters tall after w weeks.', 'how many centimeters it grows each week', 'its height when it was planted', 'its height after one week', 'the number of weeks since it was planted'],
    ['A phone plan costs C = {m}m + {b} dollars for m months.', 'the cost each month', 'a one-time fee to start the plan', 'the total cost after one month', 'the number of months in the plan'], ['A pool has W = {b} − {m}t gallons after t minutes of draining.', 'the gallons drained each minute', 'the gallons in the pool at the start', 'the gallons left after one minute', 'the number of minutes it takes to empty the pool']]);
  const m = ri(2, 30), b = ri(10, 500), which = coin(); const stem = c[0].replace('{m}', m).replace('{b}', b);
  return { s: `${stem} What does the number ${which ? m : b} mean?`, a: which ? c[1] : c[2], d: which ? [c[2], c[3], c[4]] : [c[1], c[3], c[4]], noTop: true,
    w: `In y = mx + b, m (the number multiplied by the variable) is the rate of change, and b is the starting value.\nHere ${m} is multiplied by the variable, so it is ${c[1]}.\n${b} is added on by itself, so it is ${c[2]}.\nSo ${which ? m : b} means ${which ? c[1] : c[2]}.` }; });
// MA.8.F.1.1 functions, domain and range
each([1, 2], d => add(g, L, 'MA.8.F.1.1', d, 'func' + d, 14, d => { const xs = pickN([-3, -2, -1, 0, 1, 2, 3, 4, 5], 4), ys = xs.map(() => ri(-5, 8));
  if (d === 1){ const yes = coin(), xs2 = yes ? xs : [...xs.slice(0, 3), xs[0]]; const pairs = xs2.map((x, i) => `(${N(x)}, ${N(i === 3 && !yes ? ys[0] + 2 : ys[i])})`).join(', ');
    return { s: `Is this relation a function?  {${pairs}}`, a: yes ? 'Yes, because each x-value has exactly one y-value.' : `No, because x = ${N(xs[0])} has two different y-values.`, d: yes ? ['No, because some y-values could repeat.', 'No, because the x-values are not in order.', 'Yes, because there are 4 points.'] : ['Yes, because each x-value has exactly one y-value.', 'Yes, because there are 4 points.', 'No, because the y-values are not in order.'], noTop: true,
      w: `A function gives exactly ONE output (y) for each input (x).\nLook for an x-value that repeats with different y-values.\n${yes ? 'Every x-value appears only once, so it is a function.' : `x = ${N(xs[0])} appears twice, with y = ${N(ys[0])} and y = ${N(ys[0] + 2)}. That breaks the rule, so it is not a function.`}\nWhy can y repeat? Two inputs may share an output (like two kids the same age), but one input cannot have two outputs.` }; }
  const dom = sorted([...new Set(xs)]), rng = sorted([...new Set(ys)]), ask = coin() ? 'domain' : 'range', ans = `{${(ask === 'domain' ? dom : rng).map(N).join(', ')}}`;
  return { s: `What is the ${ask} of the function {${xs.map((x, i) => `(${N(x)}, ${N(ys[i])})`).join(', ')}}?`, a: ans, d: [`{${(ask === 'domain' ? rng : dom).map(N).join(', ')}}`, `{${sorted([...xs, ...ys]).filter((v, i, a) => a.indexOf(v) === i).map(N).join(', ')}}`, `{${(ask === 'domain' ? dom : rng).slice(0, -1).map(N).join(', ')}}`], noTop: true,
    w: `The domain is the set of all inputs (x-values). The range is the set of all outputs (y-values).\nx-values: ${dom.map(N).join(', ')}. y-values: ${rng.map(N).join(', ')}.\nSo the ${ask} is ${ans}.\nMemory trick: Domain comes first in the alphabet, and x comes first in the pair.` }; }));
// MA.8.F.1.2 linear or nonlinear
each([1, 2], d => add(g, L, 'MA.8.F.1.2', d, 'linr' + d, 14, d => { const k = ri(2, 5), b = rnz(-5, 5);
  if (d === 1){ const list = [`y = ${lin(k, b)}`, `y = x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `y = ${k}/x`, `y = ${k}x³`]; return { s: 'Which equation represents a linear function?', a: list[0], d: list.slice(1), noTop: true,
    w: `A linear function can be written y = mx + b, with x to the first power only.\ny = ${lin(k, b)} fits this form (m = ${k}, b = ${N(b)}).\nx², x³ and x in the bottom of a fraction make curves, not straight lines.\nWhy does it matter? A linear function changes by the same amount every step.` }; }
  const xs = [0, 1, 2, 3, 4], yes = coin(), ys = xs.map(x => yes ? k * x + b : x * x + b);
  return { s: 'Is the function in the table linear?', a: yes ? `Yes. y changes by ${k} every time x goes up by 1.` : 'No. y does not change by the same amount each time.', d: yes ? ['No. y does not change by the same amount each time.', `Yes. y is always ${k} times x.`, 'No. The table does not start at 0.'] : [`Yes. y changes by the same amount each time.`, 'Yes. The x-values go up by 1.', 'No. Some y-values are negative.'], noTop: true, fig: { k: 'xy', x: xs, y: ys },
    w: `Check how y changes each time x goes up by 1.\nChanges: ${ys.slice(1).map((y, i) => N(y - ys[i])).join(', ')}.\n${yes ? `They are all ${k}, a constant rate, so the function is linear.` : 'The changes are different, so the graph would curve. It is nonlinear.'}\nWhy? A straight line goes up (or down) the same amount for every step.` }; }));
// MA.8.F.1.3 increasing, decreasing, constant
add(g, L, 'MA.8.F.1.3', 2, 'incdec', 18, () => { const v = [ri(10, 30)]; const shape = pickN(['up', 'down', 'flat'], 3); for (const s of shape) for (let i = 0; i < 1; i++) v.push(v[v.length - 1] + (s === 'up' ? ri(10, 25) : s === 'down' ? -ri(5, Math.min(15, v[v.length - 1] - 5)) : 0));
  if (v.some(x => x < 5)) return null; const labels = ['0', '1', '2', '3'], want = pick(['up', 'down', 'flat']), i = shape.indexOf(want), word = { up: 'increasing', down: 'decreasing', flat: 'constant' }[want];
  return { s: `The graph shows the temperature (°F) of a pot of water over 3 hours. During which hour is the function ${word}?`, a: `from hour ${i} to hour ${i + 1}`, d: [0, 1, 2].filter(j => j !== i).map(j => `from hour ${j} to hour ${j + 1}`).concat(['the whole time']), noTop: true, fig: { k: 'lgraph', title: 'Water temperature (°F)', v, labels },
    w: `Read the graph from left to right.\n${shape.map((s, j) => `Hour ${j} to ${j + 1}: ${v[j]} to ${v[j + 1]}, so it is ${{ up: 'going up (increasing)', down: 'going down (decreasing)', flat: 'flat (constant)' }[s]}.`).join('\n')}\nSo the function is ${word} from hour ${i} to hour ${i + 1}.` }; });
// MA.8.DP.1.1 / 1.2 scatter plots and association
const scatEx = (pts, t) => { const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = s[0], hi = s[s.length - 1];
  if (t === 'none'){ for (const p of s){ const q = s.find(o => o[0] === p[0] && Math.abs(o[1] - p[1]) >= 25); if (q) return `For example, two points sit above x = ${p[0]}: one at ${Math.min(p[1], q[1])} and one at ${Math.max(p[1], q[1])}. The same x goes with a low score and a high score.\n`; } return ''; }
  if (hi[0] - lo[0] < 3 || (t === 'pos') !== (hi[1] > lo[1])) return '';
  return `For example, the point farthest left is (${lo[0]}, ${lo[1]}) and the point farthest right is (${hi[0]}, ${hi[1]}).\n`; };
each([1, 2], d => add(g, L, d === 1 ? 'MA.8.DP.1.1' : 'MA.8.DP.1.2', d, 'scat' + d, 16, d => { const t = pick(['pos', 'neg', 'none']), pts = []; const m = t === 'pos' ? ri(5, 9) : t === 'neg' ? -ri(5, 9) : 0, b = t === 'neg' ? ri(70, 95) : ri(10, 30);
  for (let i = 0; i < 10; i++){ const x = ri(1, 10); pts.push([x, Math.max(2, Math.min(98, t === 'none' ? ri(10, 90) : m * x + b + ri(-8, 8)))]); }
  const ans = { pos: 'positive association', neg: 'negative association', none: 'no association' }[t], ctx = { pos: ['Hours studied', 'Test score'], neg: ['Hours of video games', 'Test score'], none: ['Shoe size', 'Test score'] }[t];
  if (d === 1) return { s: `A scatter plot shows ${ctx[0].toLowerCase()} (x) and ${ctx[1].toLowerCase()} (y) for students. Which point shows a student with x = ${pts[0][0]} and a score of ${pts[0][1]}?`, a: `(${pts[0][0]}, ${pts[0][1]})`, d: [`(${pts[0][1]}, ${pts[0][0]})`, `(${pts[0][0]}, ${pts[0][0] + pts[0][1]})`, `(0, ${pts[0][1]})`], noTop: true,
    w: `In a scatter plot, each data pair becomes one point: (x, y).\nx is ${ctx[0].toLowerCase()}: ${pts[0][0]}. y is ${ctx[1].toLowerCase()}: ${pts[0][1]}.\nSo the point is (${pts[0][0]}, ${pts[0][1]}).\nWhy x first? The ordered pair always lists the horizontal value first.` };
  return { s: 'What kind of association does the scatter plot show?', a: ans, d: ['positive association', 'negative association', 'no association', 'a perfect straight line'].filter(x => x !== ans), noTop: true, fig: { k: 'scatter', pts, xl: ctx[0], yl: ctx[1], xmax: 10, ymax: 100, xstep: 2, ystep: 20 },
    w: `Look at the overall trend from left to right.\n${scatEx(pts, t)}${t === 'pos' ? 'As x gets bigger, y tends to get bigger too: the points rise. That is a positive association.' : t === 'neg' ? 'As x gets bigger, y tends to get smaller: the points fall. That is a negative association.' : 'The points are scattered with no up or down pattern. That is no association.'}\n${t === 'none' ? 'Why not positive or negative? Knowing x does not help you guess y.' : 'Why "tends to"? Not every point follows the pattern exactly, but most do.'}` }; }));
// MA.8.DP.1.3 line of fit
add(g, L, 'MA.8.DP.1.3', 3, 'fit', 18, () => { const m = ri(2, 8), b = ri(5, 40), x = ri(6, 12), pts = Array.from({ length: 8 }, () => { const xx = ri(1, 10); return [xx, Math.max(0, m * xx + b + ri(-6, 6))]; });
  return { entry: true, s: `A line of fit for the scatter plot is y = ${m}x + ${b}. Use it to predict y when x = ${x}.`, a: m * x + b, fig: { k: 'scatter', pts, xl: 'x', yl: 'y', xmax: 12, ymax: Math.ceil((m * 12 + b) / 20) * 20, xstep: 2, ystep: Math.ceil((m * 12 + b) / 100) * 10 || 10, line: [0, b, 12, m * 12 + b] },
    w: `A line of fit follows the trend of the data, so you can use it to predict.\nPut x = ${x} into the equation: y = ${m} × ${x} + ${b}.\n${m} × ${x} = ${m * x}, and ${m * x} + ${b} = ${m * x + b}.\nPrediction: about ${m * x + b}.\nCheck on the graph: go up from x = ${x} to the line, then straight across to the y-axis. You land near ${m * x + b}.\nWhy only a prediction? Real data points are scattered around the line, not exactly on it.` }; });

/* ===== Geometric Reasoning ===== */
// MA.8.GR.1.1 Pythagorean theorem
each([1, 2, 3], d => add(g, G, 'MA.8.GR.1.1', d, 'pyth' + d, 14, d => { const [a, b, c] = pick(TRIPLES), u = pick(['inches', 'feet', 'meters', 'centimeters']);
  if (d === 1) return { entry: true, s: 'What is the length of the hypotenuse?', a: c, u, fig: { k: 'rtri', a, b, c: '?', unit: u },
    w: `The Pythagorean theorem: leg² + leg² = hypotenuse².\n${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}.\nSo hypotenuse² = ${c * c}. Take the square root: √${c * c} = ${c}.\nThe hypotenuse is ${c} ${u}.\nWhy the longest side? The hypotenuse is across from the right angle, and it is always the longest side.` };
  if (d === 2) return { entry: true, s: 'What is the length of the missing leg?', a: b, u, fig: { k: 'rtri', a, b: '?', c, unit: u },
    w: `Use leg² + leg² = hypotenuse²: ${a}² + ?² = ${c}².\n${a * a} + ?² = ${c * c}.\nSubtract: ?² = ${c * c} − ${a * a} = ${b * b}.\nSquare root: √${b * b} = ${b} ${u}.\nWhy subtract? The hypotenuse is the biggest, so a leg must be smaller.` };
  return { entry: true, s: `A ${c}-foot ladder leans against a wall. Its bottom is ${a} feet from the wall. How high up the wall does the ladder reach?`, a: b, u: 'feet',
    w: `The wall, the ground and the ladder make a right triangle. The ladder is the hypotenuse (${c} ft).\n${a}² + h² = ${c}², so ${a * a} + h² = ${c * c}.\nh² = ${c * c} − ${a * a} = ${b * b}.\nh = √${b * b} = ${b} feet.` }; }));
// MA.8.GR.1.2 distance on the coordinate plane
add(g, G, 'MA.8.GR.1.2', 2, 'cdist', 18, () => { const [a, b, c] = pick(TRIPLES.slice(0, 5)), x1 = ri(-5, 0), y1 = ri(-5, 0), sx = coin() ? 1 : -1, sy = coin() ? 1 : -1; const x2 = x1 + a, y2 = y1 + b * sy; if (Math.abs(y2) > 12 || x2 > 12) return null;
  return { entry: true, s: `What is the distance between (${N(x1)}, ${N(y1)}) and (${N(x2)}, ${N(y2)})?`, a: c, u: 'units',
    w: `Draw a right triangle: one leg goes across, one goes up or down, and the distance is the hypotenuse.\nAcross: ${N(x2)} − ${P(x1)} = ${a}. Up or down: |${N(y2)} − ${P(y1)}| = ${b}.\n${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}.\nDistance = √${c * c} = ${c} units.\nWhy a triangle? The straight path between the points is the slanted side of a right triangle.` }; });
// MA.8.GR.1.3 triangle inequality and converse of the Pythagorean theorem
each([1, 2], d => add(g, G, 'MA.8.GR.1.3', d, 'tri' + d, 14, d => {
  if (d === 1){ const a = ri(2, 10), b = ri(2, 10), yes = coin(), c = yes ? ri(Math.abs(a - b) + 1, a + b - 1) : a + b + ri(0, 4); return { s: `Can three sticks with lengths ${a} cm, ${b} cm and ${c} cm form a triangle?`, ...tie(a, b, c, yes) }; }
  const t = pick(TRIPLES), right = coin(), s = right ? t : [t[0], t[1], t[2] + 1];
  return { s: `A triangle has sides ${s[0]}, ${s[1]} and ${s[2]}. Is it a right triangle?`, a: right ? `Yes, because ${s[0]}² + ${s[1]}² = ${s[2]}².` : `No, because ${s[0]}² + ${s[1]}² ≠ ${s[2]}².`, d: right ? [`No, because ${s[0]}² + ${s[1]}² ≠ ${s[2]}².`, `Yes, because ${s[0]} + ${s[1]} > ${s[2]}.`, `No, because the sides are different lengths.`] : [`Yes, because ${s[0]}² + ${s[1]}² = ${s[2]}².`, `Yes, because ${s[0]} + ${s[1]} > ${s[2]}.`, `Yes, because all sides are whole numbers.`], noTop: true,
    w: `Use the converse of the Pythagorean theorem: if the two short sides squared add up to the longest side squared, it is a right triangle.\n${s[0]}² + ${s[1]}² = ${s[0] ** 2} + ${s[1] ** 2} = ${s[0] ** 2 + s[1] ** 2}.\n${s[2]}² = ${s[2] ** 2}.\n${right ? 'They are equal, so it IS a right triangle.' : 'They are not equal, so it is NOT a right triangle.'}` }; }));
function tie(a, b, c, yes){ const s = [a, b, c].sort((x, y) => x - y);
  return { a: yes ? 'Yes. The two shorter sides add up to more than the longest side.' : 'No. The two shorter sides do not add up to more than the longest side.', d: yes ? ['No. The two shorter sides do not add up to more than the longest side.', 'No. All three sides must be equal.', 'Yes, any three lengths can form a triangle.'] : ['Yes. The two shorter sides add up to more than the longest side.', 'Yes, any three lengths can form a triangle.', 'No. A triangle needs a side longer than 10 cm.'], noTop: true,
    w: `Triangle rule: the two shorter sides must add up to MORE than the longest side, or they cannot meet.\nShorter sides: ${s[0]} + ${s[1]} = ${s[0] + s[1]}. Longest side: ${s[2]}.\n${s[0] + s[1] > s[2] ? `${s[0] + s[1]} > ${s[2]}, so the sticks can form a triangle.` : `${s[0] + s[1]} is not more than ${s[2]}, so the two short sticks lie flat along the long one and cannot close the triangle.`}` }; }
// MA.8.GR.1.4 angle pairs
each([1, 2], d => add(g, G, 'MA.8.GR.1.4', d, 'ang' + d, 14, d => { const a = ri(25, 155), kind = d === 1 ? pick(['v', 's']) : pick(['comp', 'eq']);
  if (kind === 'v' || kind === 's') return { entry: true, s: `Two lines cross. One angle measures ${a}°. What is the measure of angle x?`, a: kind === 'v' ? a : 180 - a, u: 'degrees', fig: { k: 'xang', deg: a, lab1: a + '°', lab2: 'x', ask: kind },
    w: kind === 'v' ? `Angle x is across from the ${a}° angle. Angles across from each other are vertical angles.\nVertical angles are always equal.\nSo x = ${a}°.\nWhy? Each one makes a straight line (180°) with the same neighbor angle.` : `Angle x and the ${a}° angle sit side by side on a straight line.\nAngles on a straight line add up to 180° (supplementary).\nx = 180 − ${a} = ${180 - a}°.\nWhy 180? A straight line is half a full turn.` };
  if (kind === 'comp'){ const b = ri(15, 75); return { entry: true, s: `Two angles are complementary. One measures ${b}°. What is the other?`, a: 90 - b, u: 'degrees', w: `Complementary angles add up to 90° (a right angle).\nOther angle = 90 − ${b} = ${90 - b}°.\nMemory trick: "C" for corner (90°), "S" for straight (180°).` }; }
  const k = ri(2, 4), x = ri(10, 30), c = 180 - (k + 1) * x; if (c <= 0) return null; return { entry: true, s: `Two supplementary angles measure (${k}x)° and (x + ${c})°. What is the value of x?`, a: (180 - c) / (k + 1),
    w: `Supplementary angles add up to 180°: ${k}x + x + ${c} = 180.\nCombine: ${k + 1}x + ${c} = 180.\nSubtract ${c}: ${k + 1}x = ${180 - c}.\nDivide by ${k + 1}: x = ${(180 - c) / (k + 1)}.\nCheck: ${k * x}° + ${x + c}° = 180°. ✓` }; }));
// MA.8.GR.1.5 triangle interior and exterior angles
each([1, 2], d => add(g, G, 'MA.8.GR.1.5', d, 'tang' + d, 14, d => { const A1 = ri(30, 80), B1 = ri(30, 80), C1 = 180 - A1 - B1; if (C1 < 20) return null;
  if (d === 1) return { entry: true, s: 'What is the measure of angle x?', a: C1, u: 'degrees', fig: { k: 'tang', a: [A1, B1, 'x'] },
    w: `The three angles inside any triangle add up to 180°.\nAdd the known angles: ${A1} + ${B1} = ${A1 + B1}.\nx = 180 − ${A1 + B1} = ${C1}°.\nWhy 180? Tear off the three corners and line them up: they make a straight line.` };
  return { entry: true, s: 'What is the measure of the exterior angle x?', a: A1 + C1, u: 'degrees', fig: { k: 'tang', a: [A1, 'B', C1], ext: 'x' },
    w: `An exterior angle equals the sum of the two inside angles that are NOT next to it.\nThe two far angles are ${A1}° and ${C1}°.\nx = ${A1} + ${C1} = ${A1 + C1}°.\nCheck: the inside angle at B is 180 − ${A1 + C1} = ${B1}°, and ${B1} + ${A1 + C1} = 180 on the straight line. ✓` }; }));
// MA.8.GR.1.6 interior angle sums of polygons
each([1, 2], d => add(g, G, 'MA.8.GR.1.6', d, 'poly' + d, 12, d => { const [nm, n] = pick([['pentagon', 5], ['hexagon', 6], ['octagon', 8], ['decagon', 10], ['heptagon', 7], ['nonagon', 9]]); const S1 = (n - 2) * 180;
  if (d === 1) return { entry: true, s: `What is the sum of the interior angles of a ${nm} (${n} sides)?`, a: S1, u: 'degrees', w: `Pick one corner and draw lines to every other corner. This splits the shape into ${n} − 2 = ${n - 2} triangles.\nEach triangle has 180°.\nSum = ${n - 2} × 180 = ${S1}°.\nWhy n − 2? The two sides touching your corner do not make new triangles.` };
  if (S1 % n) return null; return { entry: true, s: `What is the measure of each interior angle of a regular ${nm}?`, a: S1 / n, u: 'degrees', w: `First find the total: (${n} − 2) × 180 = ${S1}°.\nA regular ${nm} has ${n} equal angles, so divide: ${S1} ÷ ${n} = ${S1 / n}°.\nWhy divide? "Regular" means every angle is the same size.` }; }));
// MA.8.GR.2.1 identify a transformation
add(g, G, 'MA.8.GR.2.1', 2, 'which', 18, () => { const tri = [[1, 1], [4, 1], [1, 3]], t = pick(['rx', 'ry', 'tr', 'r180']), dx = rnz(-5, -2), dy = rnz(-5, -2);
  const map = { rx: ([x, y]) => [x, -y], ry: ([x, y]) => [-x, y], tr: ([x, y]) => [x + dx, y + dy], r180: ([x, y]) => [-x, -y] }, img = tri.map(map[t]);
  const name = { rx: 'a reflection across the x-axis', ry: 'a reflection across the y-axis', tr: 'a translation', r180: 'a rotation of 180° about the origin' }[t];
  return { s: 'The solid triangle is moved to the dashed triangle by one transformation. Which transformation is it?', a: name, d: ['a reflection across the x-axis', 'a reflection across the y-axis', 'a translation', 'a rotation of 180° about the origin', 'a dilation'].filter(x => x !== name), noTop: true, fig: { k: 'qplane', n: 6, poly: tri, poly2: img },
    w: `Compare a corner: (1, 1) moved to (${N(img[0][0])}, ${N(img[0][1])}). Compare another: (4, 1) moved to (${N(img[1][0])}, ${N(img[1][1])}).\n${{ rx: 'x stays the same and y changes sign: the shape flipped over the x-axis.', ry: 'y stays the same and x changes sign: the shape flipped over the y-axis.', tr: `Every point moved ${-dx} left and ${-dy} down, and the shape did not turn or flip: it slid.`, r180: 'Both x and y changed sign: the shape turned halfway around the origin.' }[t]}\nSo it is ${name}.\nThe size did not change, so it is not a dilation.` }; });
// MA.8.GR.2.2 scale factor of a dilation
add(g, G, 'MA.8.GR.2.2', 2, 'dil', 18, () => { const k = pick([2, 3, 4, 0.5, 1.5]), x = ri(1, 4) * 2, y = ri(1, 4) * 2;
  return { entry: true, s: `A dilation centered at the origin moves point A(${x}, ${y}) to A′(${N(k * x)}, ${N(k * y)}). What is the scale factor?`, a: k,
    w: `In a dilation from the origin, each coordinate is multiplied by the scale factor.\n${N(k * x)} ÷ ${x} = ${N(k)} and ${N(k * y)} ÷ ${y} = ${N(k)}.\nThe scale factor is ${N(k)}.\n${k > 1 ? 'It is more than 1, so the figure got bigger (an enlargement).' : 'It is less than 1, so the figure got smaller (a reduction).'}` }; });
// MA.8.GR.2.3 apply a transformation
each([1, 2], d => add(g, G, 'MA.8.GR.2.3', d, 'apply' + d, 14, d => { const x = rnz(-6, 6), y = rnz(-6, 6); if (Math.abs(x) === Math.abs(y)) return null;
  if (d === 1){ const dx = rnz(-5, 5), dy = rnz(-5, 5); return { s: `Point (${N(x)}, ${N(y)}) is translated ${Math.abs(dx)} units ${dx < 0 ? 'left' : 'right'} and ${Math.abs(dy)} units ${dy < 0 ? 'down' : 'up'}. Where does it land?`, a: `(${N(x + dx)}, ${N(y + dy)})`, d: [`(${N(x - dx)}, ${N(y - dy)})`, `(${N(x + dy)}, ${N(y + dx)})`, `(${N(x + dx)}, ${N(y - dy)})`], noTop: true,
    w: `Left and right change x. Up and down change y.\nx: ${N(x)} ${dx < 0 ? '−' : '+'} ${Math.abs(dx)} = ${N(x + dx)}.\ny: ${N(y)} ${dy < 0 ? '−' : '+'} ${Math.abs(dy)} = ${N(y + dy)}.\nNew point: (${N(x + dx)}, ${N(y + dy)}).` }; }
  const t = pick(['90', '180', 'rx']), img = t === '90' ? [-y, x] : t === '180' ? [-x, -y] : [x, -y], name = { 90: 'rotated 90° counterclockwise about the origin', 180: 'rotated 180° about the origin', rx: 'reflected across the x-axis' }[t];
  return { s: `Point (${N(x)}, ${N(y)}) is ${name}. What are the new coordinates?`, a: `(${N(img[0])}, ${N(img[1])})`, d: [`(${N(y)}, ${N(-x)})`, `(${N(-x)}, ${N(y)})`, `(${N(-x)}, ${N(-y)})`, `(${N(x)}, ${N(-y)})`, `(${N(-y)}, ${N(x)})`], noTop: true,
    w: `Use the rule for this move.\n${{ 90: 'Rotating 90° counterclockwise: (x, y) → (−y, x). Swap the numbers, then change the sign of the new first number.', 180: 'Rotating 180°: (x, y) → (−x, −y). Both signs change.', rx: 'Reflecting across the x-axis: (x, y) → (x, −y). Only y changes sign.' }[t]}\n(${N(x)}, ${N(y)}) → (${N(img[0])}, ${N(img[1])}).\nTip: sketch it on graph paper and turn the paper to check.` }; }));
// MA.8.GR.2.4 similar triangles
each([1, 2], d => add(g, G, 'MA.8.GR.2.4', d, 'sim' + d, 14, d => {
  if (d === 1){ const a = ri(3, 9), b = ri(4, 12), k = pick([2, 3, 1.5, 2.5]); if (!Number.isInteger(a * k) || !Number.isInteger(b * k)) return null; return { entry: true, s: `Triangle ABC is similar to triangle DEF. AB = ${a} and DE = ${N(a * k)}. BC = ${b}. What is EF?`, a: fix(b * k),
    w: `Similar triangles have matching sides in the same ratio.\nScale factor from ABC to DEF: DE ÷ AB = ${N(a * k)} ÷ ${a} = ${N(k)}.\nEF matches BC, so EF = ${b} × ${N(k)} = ${N(fix(b * k))}.\nWhy multiply? Every side of the bigger triangle is ${N(k)} times its matching side.` }; }
  const h = ri(4, 7), s = ri(3, 8), S1 = s * ri(3, 8); return { entry: true, s: `A ${h}-foot pole casts a ${s}-foot shadow. At the same time, a tree casts a ${S1}-foot shadow. How tall is the tree?`, a: h * S1 / s, u: 'feet',
    w: `The sun makes similar triangles: height and shadow are in the same ratio for both.\nSet up a proportion: ${h}/${s} = tree/${S1}.\nThe tree's shadow is ${S1} ÷ ${s} = ${S1 / s} times as long.\nTree = ${h} × ${S1 / s} = ${h * S1 / s} feet.` }; }));
}
