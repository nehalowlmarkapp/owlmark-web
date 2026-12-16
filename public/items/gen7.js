/* Owlmark Grade 7 math (FAST Mathematics Grade 7). All questions come from seeded generators (gen68-core.js).
   Reporting categories and benchmarks checked 2026-12-16 against the FLDOE FAST Mathematics Test Design Summary:
   Number Sense and Operations and Algebraic Reasoning 25-31%, Proportional Reasoning and Relationships 22-31%,
   Geometric Reasoning 22-28%, Data Analysis and Probability 22-28%; 36-40 items, up to 100 minutes (PM1/PM2),
   scientific calculator on most items. Explanations teach every step. Original Owlmark items. */
{
const { add, each, ri, rnz, pick, pickN, coin, gcd, lcm, fix, N, P, D, $, fr, frI, NAMES, cap } = window.OWL_G68;
const g = '7', A = 'nsa', R = 'prop', G = 'geo', S = 'dp';
window.OWL_BANK[g] = {
  short: 'FAST Math', test: 'FAST Mathematics practice', style: 'fast', minutes: 100, shuffle: false, ms: true,
  about: 'Covers all four FAST Grade 7 math areas, with the same kinds of questions as test day. Have scratch paper and a calculator ready (the real test has an on-screen scientific calculator for most questions). Use 3.14 for π.',
  cats: { nsa: 'Number Sense and Operations and Algebraic Reasoning', prop: 'Proportional Reasoning and Relationships', geo: 'Geometric Reasoning', dp: 'Data Analysis and Probability' },
  mix: { nsa: 28, prop: 26, geo: 23, dp: 23 }, len: { full: 38, sample: 10 },
  tips: { nsa: 'Practice with negative numbers using money owed or temperatures, and solve "think of a number" puzzles with two steps.',
    prop: 'Compare prices per ounce at the store, figure out tips and sale prices together, and double or halve recipes.',
    geo: 'Measure round things at home (plates, cans) to find circumference and area, and read the scale on a map.',
    dp: 'Flip coins or roll dice 20 times and compare what happened with what you expected. Talk about graphs you see in the news.' },
  items: []
};
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
const sum = a => a.reduce((x, y) => x + y, 0);
const sorted = a => a.slice().sort((x, y) => x - y);
const median = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const PI = 3.14, r2 = x => +(+x).toFixed(2);
const cx = (n, v = 'x') => (n === 1 ? '' : n === -1 ? '−' : N(n)) + v;              // coefficient with variable: 1x -> x
const lin = (a, b, v = 'x') => a === 0 ? N(b) : cx(a, v) + (b === 0 ? '' : b < 0 ? ` − ${N(-b)}` : ` + ${N(b)}`);

/* ===== Number Sense and Operations and Algebraic Reasoning ===== */
// MA.7.NSO.1.1 laws of exponents
each([1, 2, 3], d => add(g, A, 'MA.7.NSO.1.1', d, 'laws' + d, 14, d => { const b = pick([2, 3, 5, 7, 10]), m = ri(2, 6), n = ri(2, 5);
  if (d === 1) return { s: `Which expression is equivalent to ${b}${sup(m)} × ${b}${sup(n)}?`, a: `${b}${sup(m + n)}`, d: [`${b}${sup(m * n)}`, `${b * b}${sup(m + n)}`, `${b}${sup(Math.abs(m - n) || 1)}`], noTop: true,
    w: `${b}${sup(m)} is ${m} factors of ${b}, and ${b}${sup(n)} is ${n} more factors of ${b}.\nAltogether that is ${m} + ${n} = ${m + n} factors of ${b}.\nSo ${b}${sup(m)} × ${b}${sup(n)} = ${b}${sup(m + n)}.\nWhy add the exponents? Multiplying puts the factors together in one long row, so you count all of them.` };
  if (d === 2){ if (m <= n) return null; return coin() ? { s: `Which expression is equivalent to ${b}${sup(m + n)} ÷ ${b}${sup(n)}?`, a: `${b}${sup(m)}`, d: [`${b}${sup(m + 2 * n)}`, `1${sup(m)}`, `${b}${sup((m + n) * n)}`], noTop: true,
    w: `Write it as a fraction: ${m + n} factors of ${b} on top and ${n} factors of ${b} on the bottom.\nEach ${b} on the bottom cancels one ${b} on top (${b} ÷ ${b} = 1).\n${m + n} − ${n} = ${m} factors are left: ${b}${sup(m)}.\nWhy subtract? Dividing removes the matching factors.` }
    : { s: `Which expression is equivalent to (${b}${sup(m)})${sup(n)}?`, a: `${b}${sup(m * n)}`, d: [`${b}${sup(m + n)}`, `${b * n}${sup(m)}`, `${b}${sup(m)}${sup(n)}`.length > 6 ? `${b}${sup(m * n + 1)}` : `${b}${sup(m * n - 1)}`], noTop: true,
      w: `(${b}${sup(m)})${sup(n)} means ${b}${sup(m)} used as a factor ${n} times: ${Array(n).fill(`${b}${sup(m)}`).join(' × ')}.\nThat is ${n} groups of ${m} factors of ${b}: ${n} × ${m} = ${m * n} factors.\nSo (${b}${sup(m)})${sup(n)} = ${b}${sup(m * n)}.\nWhy multiply? A power of a power repeats the whole group of factors.` }; }
  const bb = pick([-2, -3, 0.5]), p = ri(1, 3), q = ri(1, 2), e = p + q, v = fix(bb ** e), sb = bb === .5 ? '1/2' : N(bb);
  return bb === .5 ? { s: `Evaluate: (1/2)${sup(p)} × (1/2)${sup(q)}`, a: fr(1, 2 ** e), d: [fr(1, 2 * e), fr(1, 2 ** (p * q)), fr(e, 2)], noTop: true,
    w: `Same base, so add the exponents: (1/2)${sup(p)} × (1/2)${sup(q)} = (1/2)${sup(e)}.\n(1/2)${sup(e)} = ${Array(e).fill('1/2').join(' × ')}.\nTops: 1. Bottoms: ${Array(e).fill(2).join(' × ')} = ${2 ** e}.\nSo the answer is 1/${2 ** e}.` }
    : { entry: true, s: `Evaluate: (${sb})${sup(p)} × (${sb})${sup(q)}`, a: v, w: `Same base, so add the exponents: (${sb})${sup(p)} × (${sb})${sup(q)} = (${sb})${sup(e)}.\n(${sb})${sup(e)} = ${Array(e).fill(`(${sb})`).join(' × ')}.\nSize: ${Array(e).fill(Math.abs(bb)).join(' × ')} = ${Math.abs(v)}.\nSign: ${e} negative factors is an ${e % 2 ? 'odd' : 'even'} number, so the answer is ${e % 2 ? 'negative' : 'positive'}: ${N(v)}.\nWhy count the negatives? Each pair of negatives makes a positive.` }; }));
// MA.7.NSO.1.2 rewrite rational numbers
each([1, 2, 3], d => add(g, A, 'MA.7.NSO.1.2', d, 'forms' + d, 14, d => {
  if (d === 1){ const w = ri(1, 9), [n, dd] = pick([[1, 8], [3, 8], [5, 8], [7, 8], [1, 4], [3, 4], [1, 5], [3, 20], [9, 25]]); return { entry: true, s: `Write ${w} ${n}/${dd} as a decimal.`, a: fix(w + n / dd),
    w: `The whole number ${w} stays in front of the decimal point.\nChange the fraction: ${n}/${dd} means ${n} ÷ ${dd} = ${N(n / dd)}.\nPut them together: ${w} + ${N(n / dd)} = ${N(fix(w + n / dd))}.\nWhy divide? A fraction bar means "divided by".` }; }
  if (d === 2){ const p = pick([105, 120, 125, 135, 150, 175, 240, 0.5, 2.5, 12.5]); return { s: `Which decimal is equal to ${N(p)}%?`, a: N(p / 100), d: [N(p / 10), N(p), N(p / 1000)], noTop: true,
    w: `Percent means "out of 100", so divide by 100.\nDividing by 100 moves the decimal point 2 places to the left.\n${N(p)}% = ${N(p)} ÷ 100 = ${N(p / 100)}.\n${p > 100 ? 'Why can a percent be over 100? ' : 'Why so small? '}${p > 100 ? `${N(p)}% is more than one whole, so the decimal is more than 1.` : `${N(p)}% is less than 1% of the whole, so the decimal is tiny.`}` }; }
  const [n, dd] = pick([[1, 3], [2, 3], [1, 6], [5, 6], [1, 9], [2, 9], [4, 11], [1, 12], [5, 12]]), dec = { '1/3': '0.3̅', '2/3': '0.6̅', '1/6': '0.16̅', '5/6': '0.83̅', '1/9': '0.1̅', '2/9': '0.2̅', '4/11': '0.3̅6̅', '1/12': '0.083̅', '5/12': '0.416̅' }[`${n}/${dd}`];
  return { s: `Which fraction is equal to the repeating decimal ${dec}?`, a: `${n}/${dd}`, d: pickN(['1/3', '2/3', '1/6', '5/6', '1/9', '2/9', '4/11', '1/12', '5/12', '3/10', '1/8'].filter(x => x !== `${n}/${dd}`), 3), noTop: true,
    w: `A bar over digits means they repeat forever.\nCheck each choice by dividing: ${n} ÷ ${dd} = ${(n / dd).toFixed(5)}...\nThe digits match ${dec}, so ${n}/${dd} is the answer.\nWhy does it repeat? ${dd} has factors other than 2 and 5, so the division never comes out even.` }; }));
// MA.7.NSO.2.1 order of operations with rational numbers
each([2, 3], d => add(g, A, 'MA.7.NSO.2.1', d, 'ooo' + d, 14, d => { const a = rnz(-9, 9), b = ri(2, 6), c = rnz(-9, 9), e = ri(2, 9);
  if (d === 2){ const v = a + b * Math.abs(c - e); return { entry: true, s: `Evaluate: ${N(a)} + ${b} × |${N(c)} − ${e}|`, a: v, w: `Work inside the absolute value bars first, like parentheses: ${N(c)} − ${e} = ${N(c - e)}.\nAbsolute value: |${N(c - e)}| = ${Math.abs(c - e)}.\nMultiply: ${b} × ${Math.abs(c - e)} = ${b * Math.abs(c - e)}.\nAdd: ${N(a)} + ${b * Math.abs(c - e)} = ${N(v)}.\nWhy do the bars first? Absolute value bars group things, just like parentheses.` }; }
  const x = -ri(2, 3), k = rnz(-5, 5) * b; const v = x ** 3 + k / b; return { entry: true, s: `Evaluate: (${N(x)})³ + ${P(k)} ÷ ${P(b)}`, a: v,
    w: `Exponent first: (${N(x)})³ = ${P(x)} × ${P(x)} × ${P(x)} = ${N(x ** 3)}.\nDivide next: ${N(k)} ÷ ${b} = ${N(k / b)}.\nAdd last: ${N(x ** 3)} + ${P(k / b)} = ${N(v)}.\nWhy this order? Exponents, then multiply and divide, then add and subtract.` }; }));
// MA.7.NSO.2.2 operations with rational numbers
each([1, 2, 3], d => add(g, A, 'MA.7.NSO.2.2', d, 'rat' + d, 14, d => {
  if (d === 1){ const a = rnz(-90, 90) / 10, b = rnz(-90, 90) / 10, sub = coin(), r = fix(sub ? a - b : a + b); return { entry: true, s: `Compute: ${N(a)} ${sub ? '−' : '+'} ${P(b)}`, a: r,
    w: `${sub ? `Subtracting is adding the opposite: ${N(a)} − ${P(b)} = ${N(a)} + ${P(-b)}.\n` : ''}${(a < 0) === ((sub ? -b : b) < 0) ? `Same signs: add the sizes, ${N(Math.abs(a))} + ${N(Math.abs(b))} = ${N(Math.abs(r))}, and keep the sign.` : `Different signs: subtract the sizes, ${N(Math.max(Math.abs(a), Math.abs(b)))} − ${N(Math.min(Math.abs(a), Math.abs(b)))} = ${N(Math.abs(r))}. The answer takes the sign of the number farther from 0.`}\nAnswer: ${N(r)}.\nWhy line up decimals? Tenths add to tenths, ones to ones.` }; }
  if (d === 2){ const a = rnz(-12, 12) / 4, b = rnz(-8, 8); const r = fix(a * b); if (Number.isInteger(a)) return null; return { entry: true, s: `Compute: ${N(a)} × ${P(b)}`, a: r,
    w: `Multiply the sizes: ${N(Math.abs(a))} × ${Math.abs(b)} = ${N(Math.abs(r))}.\nSigns: ${(a < 0) === (b < 0) ? 'same signs, so positive' : 'different signs, so negative'}.\nAnswer: ${N(r)}.\nWhy? The sign rules for decimals and fractions are the same as for integers.` }; }
  const [p, q] = pick([[1, 2], [3, 4], [2, 3], [5, 6], [3, 8]]), [s1, t] = pick([[1, 4], [1, 3], [5, 8], [1, 6], [2, 5]]), op = pick(['+', '−', '×', '÷']), a1 = -1, n1 = a1 * p;
  const res = op === '+' ? [n1 * t + s1 * q, q * t] : op === '−' ? [n1 * t - s1 * q, q * t] : op === '×' ? [n1 * s1, q * t] : [n1 * t, q * s1];
  return { s: `Compute: −${p}/${q} ${op} ${s1}/${t}`, a: fr(...res), d: [fr(-res[0], res[1]), op === '×' ? fr(n1 * t, q * s1) : fr(n1 * s1, q * t), op === '+' ? fr(n1 - s1, q + t) : fr(res[0] + res[1], res[1])], noTop: true,
    w: op === '+' || op === '−' ? `Use a common denominator: ${q * t}.\n−${p}/${q} = ${N(n1 * t)}/${q * t} and ${s1}/${t} = ${s1 * q}/${q * t}.\n${op === '+' ? 'Add' : 'Subtract'} the tops: ${N(n1 * t)} ${op} ${s1 * q} = ${N(res[0])}.\nAnswer: ${N(res[0])}/${res[1]} = ${fr(...res)}.\nWhy a common denominator? You can only add or subtract pieces of the same size.`
      : op === '×' ? `Multiply tops and bottoms: (−${p} × ${s1}) / (${q} × ${t}) = ${N(res[0])}/${res[1]}.\nSimplify: ${fr(...res)}.\nDifferent signs, so the answer is negative.\nWhy? A negative times a positive is negative.`
        : `Keep, change, flip: −${p}/${q} × ${t}/${s1}.\nMultiply: (−${p} × ${t}) / (${q} × ${s1}) = ${N(res[0])}/${res[1]} = ${fr(...res)}.\nDifferent signs, so the answer is negative.\nWhy flip? Dividing by a fraction is the same as multiplying by its reciprocal.` }; }));
// MA.7.NSO.2.3 real-world rational number problems
each([2, 3], d => add(g, A, 'MA.7.NSO.2.3', d, 'ratw' + d, 14, d => { const nm = pick(NAMES);
  if (d === 2){ const t0 = rnz(-8, 12), dr = ri(2, 5) + .5, h = ri(3, 6), t1 = fix(t0 - dr * h); return { entry: true, s: `The temperature was ${N(t0)}°F at midnight. It dropped ${N(dr)}°F each hour for ${h} hours. What was the temperature then?`, a: t1, u: '°F',
    w: `Total drop: ${N(dr)} × ${h} = ${N(fix(dr * h))} degrees.\nA drop means subtract: ${N(t0)} − ${N(fix(dr * h))} = ${N(t1)}.\nThe temperature was ${N(t1)}°F.\nWhy can it go below 0? Temperatures colder than zero are negative numbers.` }; }
  const bal = ri(20, 80) + .5, sp = [ri(15, 40) + .25, ri(10, 50) + .75], dep = ri(10, 40); const end = fix(bal - sp[0] - sp[1] + dep);
  return { entry: true, s: `${nm} has ${$(bal)} in an account. ${nm} spends ${$(sp[0])} and ${$(sp[1])}, then deposits $${dep}. What is the new balance in dollars? (A negative balance means money is owed.)`, a: end, u: 'dollars',
    w: `Start with the balance: ${$(bal)}.\nSpending subtracts: ${$(bal)} − ${$(sp[0])} − ${$(sp[1])} = ${$(fix(bal - sp[0] - sp[1]))}.\nA deposit adds: ${$(fix(bal - sp[0] - sp[1]))} + $${dep} = ${$(end)}.\nWhy can it be negative? If you spend more than you have, you owe the bank.` }; }));
// MA.7.AR.1.1 / 1.2 add, subtract and compare linear expressions
each([1, 2, 3], d => add(g, A, d === 3 ? 'MA.7.AR.1.2' : 'MA.7.AR.1.1', d, 'lexp' + d, 14, d => { const a = ri(2, 9), b = rnz(-9, 9), c = ri(1, 8), e = rnz(-9, 9);
  if (d === 1){ if (a + c === 1) return null; return { s: `Simplify: (${lin(a, b)}) + (${lin(c, e)})`, a: lin(a + c, b + e), d: [lin(a + c, b - e), lin(a - c, b + e), lin(a + c + b + e, 0)], noTop: true,
    w: `Remove the parentheses (adding does not change any signs): ${lin(a, b)} + ${lin(c, e)}.\nCombine the x terms: ${a}x + ${c}x = ${a + c}x.\nCombine the numbers: ${N(b)} + ${P(e)} = ${N(b + e)}.\nAnswer: ${lin(a + c, b + e)}.\nWhy keep them apart? x terms and plain numbers are different kinds of things, like apples and oranges.` }; }
  if (d === 2){ if (a === c) return null; return { s: `Simplify: (${lin(a, b)}) − (${lin(c, e)})`, a: lin(a - c, b - e), d: [lin(a - c, b + e), lin(a + c, b - e), lin(a - c, e - b)], noTop: true,
    w: `Subtracting a group means subtracting EVERY term in it. Change the signs inside the second group: −(${lin(c, e)}) = ${lin(-c, -e)}.\nNow combine x terms: ${a}x − ${c}x = ${cx(a - c)}.\nCombine numbers: ${N(b)} ${-e < 0 ? '−' : '+'} ${N(Math.abs(e))} = ${N(b - e)}.\nAnswer: ${lin(a - c, b - e)}.\nWhy change both signs? The minus sign in front applies to the whole group.` }; }
  const k = ri(2, 5), m = rnz(-6, 6); return { s: `Which expression is equivalent to ${k}(${lin(a, m)}) − ${c}x?`, a: lin(k * a - c, k * m), d: [lin(k * a - c, m), lin(k * a + c, k * m), lin(a - c, k * m)], noTop: true,
    w: `Distribute ${k}: ${k} × ${a}x = ${k * a}x and ${k} × ${P(m)} = ${N(k * m)}.\nNow you have ${lin(k * a, k * m)} − ${c}x.\nCombine the x terms: ${k * a}x − ${c}x = ${cx(k * a - c)}.\nAnswer: ${lin(k * a - c, k * m)}.\nTo check if two expressions are equivalent, pick x = 1 and see that both give the same value.` }; }));
// MA.7.AR.2.1 one-step inequalities
each([2, 3], d => add(g, A, 'MA.7.AR.2.1', d, 'ineq' + d, 14, d => { const k = d === 3 ? -ri(2, 9) : ri(2, 9), x = rnz(-8, 8), sym = pick(['<', '>', '≤', '≥']), flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  const out = k < 0 ? flip[sym] : sym; const fig = { k: 'zline', from: -10, to: 10, ray: { x, dir: out === '>' || out === '≥' ? '>' : '<', closed: out.length > 0 && (out === '≥' || out === '≤') } };
  return { s: `Solve:  ${N(k)}x ${sym} ${N(k * x)}`, a: `x ${out} ${N(x)}`, d: [`x ${k < 0 ? sym : flip[sym]} ${N(x)}`, `x ${out} ${N(-x)}`, `x ${out} ${N(k * k * x)}`], noTop: true,
    w: `Divide both sides by ${N(k)} to get x by itself: ${N(k * x)} ÷ ${P(k)} = ${N(x)}.\n${k < 0 ? `You divided by a NEGATIVE number, so flip the inequality sign: ${sym} becomes ${out}.` : `${N(k)} is positive, so the sign stays the same.`}\nAnswer: x ${out} ${N(x)}.\n${k < 0 ? `Why flip? Try a number: x = ${x + (out === '>' || out === '≥' ? 1 : -1)} works in the original, and it is ${out === '>' || out === '≥' ? 'greater' : 'less'} than ${N(x)}.` : `On a number line this is ${fig.ray.closed ? 'a closed' : 'an open'} circle at ${N(x)} shaded to the ${fig.ray.dir === '>' ? 'right' : 'left'}.`}` }; }));
// MA.7.AR.2.2 two-step equations
each([1, 2, 3], d => add(g, A, 'MA.7.AR.2.2', d, 'two' + d, 14, d => { const nm = pick(NAMES);
  if (d === 1){ const a = ri(2, 9), x = rnz(-10, 12), b = rnz(-15, 15); return { entry: true, s: `Solve:  ${lin(a, b)} = ${N(a * x + b)}`, a: x,
    w: `Undo the steps in reverse order. First undo the ${b < 0 ? 'subtracting' : 'adding'}: ${b < 0 ? 'add' : 'subtract'} ${Math.abs(b)} on both sides.\n${a}x = ${N(a * x + b)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${N(a * x)}.\nThen undo the multiplying: divide both sides by ${a}. x = ${N(a * x)} ÷ ${a} = ${N(x)}.\nCheck: ${a} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(a * x + b)}. ✓\nWhy reverse order? It is like taking off shoes: the last thing put on comes off first.` }; }
  if (d === 2){ const a = ri(2, 9) / 2, x = ri(2, 12) * 2, b = ri(1, 9) + .5; return { entry: true, s: `Solve:  ${N(a)}x + ${N(b)} = ${N(fix(a * x + b))}`, a: x,
    w: `Subtract ${N(b)} from both sides: ${N(a)}x = ${N(fix(a * x + b))} − ${N(b)} = ${N(fix(a * x))}.\nDivide both sides by ${N(a)}: x = ${N(fix(a * x))} ÷ ${N(a)} = ${x}.\nCheck: ${N(a)} × ${x} + ${N(b)} = ${N(fix(a * x + b))}. ✓\nWhy is a decimal okay? The same two steps work for any kind of number.` }; }
  const fee = ri(15, 60), per = ri(5, 25), n = ri(3, 12); return { entry: true, s: `A gym charges a $${fee} sign-up fee plus $${per} for each class. ${nm} paid $${fee + per * n} in all. How many classes did ${nm} take?`, a: n, u: 'classes',
    w: `Write an equation. Let c be the number of classes: ${per}c + ${fee} = ${fee + per * n}.\nSubtract the fee from both sides: ${per}c = ${fee + per * n} − ${fee} = ${per * n}.\nDivide by ${per}: c = ${per * n} ÷ ${per} = ${n}.\n${nm} took ${n} classes.\nWhy subtract the fee first? It is paid once, no matter how many classes there are.` }; }));

/* ===== Proportional Reasoning and Relationships ===== */
// MA.7.AR.3.1 multi-step percent problems
each([1, 2, 3], d => add(g, R, 'MA.7.AR.3.1', d, 'pct' + d, 16, d => { const nm = pick(NAMES);
  const kind = d === 1 ? pick(['tax', 'tip', 'off']) : d === 2 ? pick(['off', 'markup', 'incr']) : pick(['interest', 'decr', 'twostep']);
  if (kind === 'tax' || kind === 'tip'){ const p = ri(2, 9) * 5 + (kind === 'tax' ? 0 : 0), price = ri(12, 80), rate = kind === 'tax' ? pick([6, 7, 8]) : pick([15, 18, 20]), add1 = r2(price * rate / 100);
    return { entry: true, s: kind === 'tax' ? `A jacket costs $${price}. Sales tax is ${rate}%. What is the total cost in dollars?` : `A meal costs $${price}. ${nm} leaves a ${rate}% tip. What is the total, meal plus tip, in dollars?`, a: r2(price + add1), u: 'dollars',
      w: `Find the ${kind}: ${rate}% of $${price} = ${rate / 100} × ${price} = ${$(add1)}.\nAdd it to the price: $${price} + ${$(add1)} = ${$(price + add1)}.\nShortcut: ${100 + rate}% of $${price} = ${N((100 + rate) / 100)} × ${price} = ${$(price + add1)}.\nWhy add? A ${kind} is extra money on top of the price.` }; }
  if (kind === 'off'){ const price = ri(4, 30) * 5, p = pick([10, 15, 20, 25, 30, 40]), off = r2(price * p / 100); return { entry: true, s: `A game costs $${price}. It is on sale for ${p}% off. What is the sale price in dollars?`, a: r2(price - off), u: 'dollars',
    w: `Find the discount: ${p}% of $${price} = ${p / 100} × ${price} = ${$(off)}.\nSubtract: $${price} − ${$(off)} = ${$(price - off)}.\nShortcut: you pay ${100 - p}% of the price: ${N((100 - p) / 100)} × ${price} = ${$(price - off)}.\nWhy subtract? A discount takes money off.` }; }
  if (kind === 'markup'){ const cost = ri(5, 40) * 2, p = pick([25, 40, 50, 60, 75]); return { entry: true, s: `A store buys a lamp for $${cost} and marks the price up ${p}%. What is the selling price in dollars?`, a: r2(cost * (1 + p / 100)), u: 'dollars',
    w: `Markup: ${p}% of $${cost} = ${p / 100} × ${cost} = ${$(cost * p / 100)}.\nAdd it on: $${cost} + ${$(cost * p / 100)} = ${$(cost * (1 + p / 100))}.\nWhy add? A markup is the extra the store charges to make money.` }; }
  if (kind === 'incr' || kind === 'decr'){ const a = ri(4, 20) * 10, ch = pick([10, 20, 25, 30, 40, 50]) * a / 100, up = kind === 'incr', b = up ? a + ch : a - ch, p = ch / a * 100; if (!Number.isInteger(ch)) return null;
    return { entry: true, s: `The number of club members went from ${a} to ${b}. What is the percent ${up ? 'increase' : 'decrease'}?`, a: p, u: '%',
      w: `Find the change: ${up ? `${b} − ${a}` : `${a} − ${b}`} = ${ch}.\nCompare the change to the ORIGINAL amount: ${ch} ÷ ${a} = ${N(ch / a)}.\nChange to a percent: ${N(ch / a)} × 100 = ${N(p)}%.\nWhy divide by ${a}? Percent change is always measured from where you started.` }; }
  if (kind === 'interest'){ const pr = ri(4, 40) * 50, rate = pick([2, 3, 4, 5, 6]), t = ri(2, 5); return { entry: true, s: `${nm} puts $${N(pr)} in a savings account that earns ${rate}% simple interest each year. How much interest, in dollars, is earned after ${t} years?`, a: r2(pr * rate / 100 * t), u: 'dollars',
    w: `Simple interest = principal × rate × time.\nRate as a decimal: ${rate}% = ${rate / 100}.\nOne year: $${N(pr)} × ${rate / 100} = ${$(pr * rate / 100)}.\n${t} years: ${$(pr * rate / 100)} × ${t} = ${$(pr * rate / 100 * t)}.\nWhy "simple"? The same interest is earned every year, so you multiply by the years.` }; }
  const price = ri(8, 30) * 5, p = pick([20, 25, 30]), tax = pick([6, 7]), sale = price * (1 - p / 100), tot = r2(sale * (1 + tax / 100));
  return { entry: true, s: `Shoes cost $${price}. They are ${p}% off, and then ${tax}% sales tax is added to the sale price. What is the total in dollars?`, a: tot, u: 'dollars',
    w: `Step 1: sale price = ${100 - p}% of $${price} = ${N((100 - p) / 100)} × ${price} = ${$(sale)}.\nStep 2: tax = ${tax}% of ${$(sale)} = ${$(sale * tax / 100)}.\nStep 3: total = ${$(sale)} + ${$(sale * tax / 100)} = ${$(tot)}.\nWhy take the discount first? The tax is charged on what you actually pay.` }; }));
// MA.7.AR.3.2 proportions
each([1, 2], d => add(g, R, 'MA.7.AR.3.2', d, 'prop' + d, 14, d => {
  if (d === 1){ const a = ri(2, 9), b = ri(a + 1, 12), k = ri(2, 8); if (gcd(a, b) > 1) return null; return { entry: true, s: `Solve the proportion:  ${a}/${b} = x/${b * k}`, a: a * k,
    w: `Compare the bottoms: ${b} × ${k} = ${b * k}, so the second fraction is ${k} times bigger on the bottom.\nMultiply the top by the same number: ${a} × ${k} = ${a * k}.\nSo x = ${a * k}.\nAnother way: cross-multiply. ${a} × ${b * k} = ${b} × x, so x = ${a * b * k} ÷ ${b} = ${a * k}.\nWhy the same number? Equivalent fractions scale the top and bottom together.` }; }
  const cups = ri(2, 5), serv = ri(3, 8) * 2, want = serv * ri(2, 4) / 2 + serv; const ans = fix(cups * want / serv);
  return { entry: true, s: `A recipe uses ${cups} cups of rice for ${serv} servings. How many cups are needed for ${want} servings?`, a: ans, u: 'cups',
    w: `Set up a proportion: ${cups} cups / ${serv} servings = x cups / ${want} servings.\nUnit rate: ${cups} ÷ ${serv} = ${D(cups / serv, 4)} cup per serving.\nMultiply: ${D(cups / serv, 4)} × ${want} = ${N(ans)} cups.\nWhy a proportion? The rice and servings grow at the same rate.` }; }));
// MA.7.AR.3.3 converting between systems
add(g, R, 'MA.7.AR.3.3', 2, 'sys', 20, () => { const c = pick([['inches', 'centimeters', 2.54, '1 inch = 2.54 centimeters'], ['miles', 'kilometers', 1.6, '1 mile ≈ 1.6 kilometers'], ['kilograms', 'pounds', 2.2, '1 kilogram ≈ 2.2 pounds'], ['gallons', 'liters', 3.8, '1 gallon ≈ 3.8 liters'], ['feet', 'meters', 0.3, '1 foot ≈ 0.3 meter']]), x = ri(2, 30), back = coin();
  if (back){ const y = fix(x * c[2]); return { entry: true, s: `Use ${c[3]}. How many ${c[0]} are in ${N(y)} ${c[1]}?`, a: x, u: c[0], w: `Each ${c[0].replace(/s$/, '').replace('fee', 'foo').replace('inche', 'inch')} is ${c[2]} ${c[1]}.\nTo find how many ${c[0]}, divide: ${N(y)} ÷ ${c[2]} = ${x}.\nSo ${N(y)} ${c[1]} is ${x} ${c[0]}.\nCheck: ${x} × ${c[2]} = ${N(y)}. ✓` }; }
  return { entry: true, s: `Use ${c[3]}. How many ${c[1]} are in ${x} ${c[0]}?`, a: fix(x * c[2]), u: c[1], w: `Each ${c[0].replace(/s$/, '').replace('fee', 'foo').replace('inche', 'inch')} is ${c[2]} ${c[1]}.\nMultiply: ${x} × ${c[2]} = ${N(fix(x * c[2]))}.\nSo ${x} ${c[0]} is about ${N(fix(x * c[2]))} ${c[1]}.\nWhy multiply? You have ${x} groups, and each group is worth ${c[2]} ${c[1]}.` }; });
// MA.7.AR.4.1 identify proportional relationships
add(g, R, 'MA.7.AR.4.1', 2, 'isprop', 18, () => { const k = ri(2, 9), xs = sorted(pickN([1, 2, 3, 4, 5, 6, 8, 10], 4)), yes = coin(), b = yes ? 0 : ri(1, 5), ys = xs.map(x => k * x + b);
  return { s: 'Is the relationship in the table proportional?', a: yes ? `Yes. y ÷ x is always ${k}.` : `No. y ÷ x is not always the same.`, d: yes ? [`No. y ÷ x is not always the same.`, `Yes. y − x is always ${k}.`, `No. The y-values go up by different amounts.`] : [`Yes. y ÷ x is always ${k}.`, `Yes. Both columns go up.`, `Yes. y is always ${b} more than ${k}x, so it is proportional.`], noTop: true, fig: { k: 'xy', x: xs, y: ys },
    w: `A relationship is proportional when y ÷ x gives the SAME number (the constant of proportionality) every time.\nDivide each pair: ${xs.map((x, i) => `${ys[i]} ÷ ${x} = ${D(ys[i] / x, 2)}`).join(', ')}.\n${yes ? `Every quotient is ${k}, so it is proportional: y = ${k}x.` : `The quotients are different, so it is NOT proportional.`}\nAnother check: a proportional table would have y = 0 when x = 0. ${yes ? 'This one does.' : `This one would give y = ${b}.`}` }; });
// MA.7.AR.4.2 constant of proportionality
each([1, 2, 3], d => add(g, R, 'MA.7.AR.4.2', d, 'k' + d, 14, d => { const k = d === 3 ? ri(1, 9) / 2 : ri(2, 9), nm = pick(NAMES);
  if (d === 1){ const xs = sorted(pickN([2, 3, 4, 5, 6, 7, 8], 3)); return { entry: true, s: 'The table shows a proportional relationship. What is the constant of proportionality (y ÷ x)?', a: k, fig: { k: 'xy', x: xs, y: xs.map(x => k * x) },
    w: `The constant of proportionality is y ÷ x.\nUse any column: ${k * xs[0]} ÷ ${xs[0]} = ${k}.\nCheck another: ${k * xs[2]} ÷ ${xs[2]} = ${k}. ✓\nSo k = ${k}, and the equation is y = ${k}x.` }; }
  if (d === 2){ const x = ri(1, 3), n = Math.ceil(5 / k) + 1; if (k * x > 6) return null; return { entry: true, s: 'The graph shows a proportional relationship through the origin and point P. What is the constant of proportionality?', a: k, fig: { k: 'qplane', n: 6, lines: [[0, 0, x, k * x]], pts: [[x, k * x, 'P'], [0, 0, '']] },
    w: `Read point P: (${x}, ${k * x}).\nThe constant of proportionality is y ÷ x: ${k * x} ÷ ${x} = ${k}.\nIt means y is ${k} times x at every point on the line.\nWhy does the line go through (0, 0)? Proportional relationships always start at zero.` }; }
  const t = ri(2, 6); return { entry: true, s: `${nm} earns $${N(fix(k * t * 4))} for ${t * 4} hours of dog walking. What is the constant of proportionality in dollars per hour?`, a: k, u: 'dollars per hour',
    w: `Constant of proportionality = dollars ÷ hours.\n${N(fix(k * t * 4))} ÷ ${t * 4} = ${N(k)}.\nSo ${nm} earns ${$(k)} for each hour: d = ${N(k)}h.\nWhy divide? It finds the amount for ONE hour.` }; }));
// MA.7.AR.4.3 / 4.4 graphs, tables and equations of proportional relationships
each([1, 2], d => add(g, R, d === 1 ? 'MA.7.AR.4.4' : 'MA.7.AR.4.3', d, 'repr' + d, 16, d => { const k = ri(2, 9), nm = pick(NAMES);
  if (d === 1){ const p = ri(3, 12) + pick([0, .5, .25]), item = pick(['ticket', 'notebook', 'pound of apples', 'bracelet']); return { s: `Each ${item} costs $${N(p)}. Which equation shows the total cost c for n ${item.replace('pound of apples', 'pounds of apples').replace(/(ticket|notebook|bracelet)$/, '$1s')}?`, a: `c = ${N(p)}n`, d: [`n = ${N(p)}c`, `c = n + ${N(p)}`, `c = ${N(p)} ÷ n`], noTop: true,
    w: `The total cost depends on how many you buy.\nEach one costs $${N(p)}, so n of them cost ${N(p)} × n.\nEquation: c = ${N(p)}n.\nWhy multiply? Buying n of something at the same price is n equal groups of $${N(p)}.` }; }
  const x = ri(2, 6); return { s: `Which point is on the graph of y = ${k}x?`, a: `(${x}, ${k * x})`, d: [`(${k * x}, ${x})`, `(${x}, ${k + x})`, `(${x + 1}, ${k * x})`], noTop: true,
    w: `A point (x, y) is on the graph if it makes the equation true.\nTry (${x}, ${k * x}): ${k} × ${x} = ${k * x}. ✓\nThe other points do not work, for example (${k * x}, ${x}) gives ${k} × ${k * x} = ${k * k * x}, not ${x}.\nWhy test? Every point on the line is a pair of numbers that fits the rule y = ${k}x.` }; }));
// MA.7.AR.4.5 proportional relationship word problems
each([1, 2], d => add(g, R, 'MA.7.AR.4.5', d, 'propw' + d, 16, d => { const nm = pick(NAMES);
  if (d === 1){ const lb = ri(2, 5), pr = fix(lb * (ri(150, 400) / 100)), want = ri(6, 12); const unit = fix(pr / lb); if (String(unit).split('.')[1] && String(unit).split('.')[1].length > 2) return null;
    return { entry: true, s: `${lb} pounds of grapes cost ${$(pr)}. At the same price, how much do ${want} pounds cost in dollars?`, a: r2(unit * want), u: 'dollars', w: `Find the unit rate: ${$(pr)} ÷ ${lb} = ${$(unit)} per pound.\nMultiply by the new amount: ${$(unit)} × ${want} = ${$(unit * want)}.\nWhy unit rate? Once you know the price of 1 pound, any number of pounds is one multiplication.` }; }
  const a = ri(2, 5), b = ri(3, 9), ia = ri(6, 12); if (gcd(a, b) > 1) return null; return { entry: true, s: `A paint color uses ${a} cans of blue for every ${b} cans of white. How many cans of white are needed with ${a * ia} cans of blue?`, a: b * ia, u: 'cans',
    w: `The ratio blue : white is ${a} : ${b}.\n${a * ia} cans of blue is ${a * ia} ÷ ${a} = ${ia} times as much blue.\nUse ${ia} times as much white too: ${b} × ${ia} = ${b * ia} cans.\nWhy the same factor? The color only stays the same if both paints grow at the same rate.` }; }));

/* ===== Geometric Reasoning ===== */
// MA.7.GR.1.1 trapezoids, parallelograms, rhombi
each([1, 2], d => add(g, G, 'MA.7.GR.1.1', d, 'quad' + d, 14, d => { const u = pick(['inches', 'feet', 'meters', 'centimeters']);
  if (d === 1){ const b = ri(5, 15), h = ri(3, 10); return { entry: true, s: 'What is the area of the parallelogram?', a: b * h, u: 'square ' + u, fig: { k: 'quad', type: 'para', b1: b, h, unit: u },
    w: `Area of a parallelogram = base × height.\nThe height is the dashed line, straight up from the base: ${h} ${u}.\nArea = ${b} × ${h} = ${b * h} square ${u}.\nWhy not the slanted side? Slide the triangle from one end to the other and you get a rectangle with the same base and height.` }; }
  const b1 = ri(8, 16), b2 = ri(3, b1 - 2), h = ri(3, 10); if (((b1 + b2) * h) % 2) return null; return { entry: true, s: 'What is the area of the trapezoid?', a: (b1 + b2) * h / 2, u: 'square ' + u, fig: { k: 'quad', type: 'trap', b1, b2, h, unit: u },
    w: `Area of a trapezoid = (base 1 + base 2) ÷ 2 × height.\nAdd the two parallel sides: ${b1} + ${b2} = ${b1 + b2}.\nHalf of that is the average base: ${b1 + b2} ÷ 2 = ${N((b1 + b2) / 2)}.\nMultiply by the height: ${N((b1 + b2) / 2)} × ${h} = ${(b1 + b2) * h / 2} square ${u}.\nWhy average the bases? Two copies of the trapezoid fit together into a parallelogram with base ${b1 + b2}, so one trapezoid is half of that.` }; }));
// MA.7.GR.1.2 composite figures
add(g, G, 'MA.7.GR.1.2', 2, 'comp', 18, () => { const w = ri(6, 14), h = ri(4, 10), th = ri(2, 8) * 2 / 2, u = pick(['feet', 'meters']); if ((w * th) % 2) return null;
  return { entry: true, s: `A sign is shaped like a house: a rectangle ${w} ${u} wide and ${h} ${u} tall, with a triangle on top. The triangle has the same ${w}-${u.replace(/s$/, '').replace('fee', 'foo')} base and is ${th} ${u} tall. What is the total area?`, a: w * h + w * th / 2, u: 'square ' + u,
    w: `Split the shape into parts you know.\nRectangle: ${w} × ${h} = ${w * h} square ${u}.\nTriangle: 1/2 × ${w} × ${th} = ${w * th / 2} square ${u}.\nAdd the parts: ${w * h} + ${w * th / 2} = ${w * h + w * th / 2} square ${u}.\nWhy split it? Each piece has a formula, and the pieces cover the whole sign exactly once.` }; });
// MA.7.GR.1.3 circumference
each([1, 2], d => add(g, G, 'MA.7.GR.1.3', d, 'circ' + d, 14, d => { const u = pick(['inches', 'centimeters', 'feet']), r = ri(2, 15), show = coin() ? 'r' : 'd';
  if (d === 1) return { entry: true, s: `What is the circumference of the circle? Use 3.14 for π.`, a: r2(PI * 2 * r), u, fig: { k: 'circ', v: show === 'r' ? r : 2 * r, show, unit: u },
    w: `Circumference is the distance around the circle: C = π × diameter.\n${show === 'r' ? `The picture shows the radius, ${r} ${u}. The diameter is twice the radius: 2 × ${r} = ${2 * r} ${u}.` : `The picture shows the diameter: ${2 * r} ${u}.`}\nC = 3.14 × ${2 * r} = ${N(r2(PI * 2 * r))} ${u}.\nWhy π? For every circle, the distance around is a little more than 3 times the distance across.` };
  const C = r2(PI * 2 * r); return { entry: true, s: `A circular track has a circumference of ${N(C)} meters. What is its diameter? Use 3.14 for π.`, a: 2 * r, u: 'meters',
    w: `C = π × d, so d = C ÷ π.\nd = ${N(C)} ÷ 3.14 = ${2 * r} meters.\nCheck: 3.14 × ${2 * r} = ${N(C)}. ✓\nWhy divide? Dividing undoes the multiplying by π.` }; }));
// MA.7.GR.1.4 area of circles
each([1, 2], d => add(g, G, 'MA.7.GR.1.4', d, 'carea' + d, 14, d => { const u = pick(['inches', 'centimeters', 'feet', 'meters']), r = ri(2, 12), show = d === 1 ? 'r' : 'd';
  return { entry: true, s: 'What is the area of the circle? Use 3.14 for π.', a: r2(PI * r * r), u: 'square ' + u, fig: { k: 'circ', v: show === 'r' ? r : 2 * r, show, unit: u },
    w: `Area of a circle = π × radius × radius (πr²).\n${show === 'd' ? `The picture shows the diameter, ${2 * r} ${u}. The radius is half: ${2 * r} ÷ 2 = ${r} ${u}.` : `The radius is ${r} ${u}.`}\nr² = ${r} × ${r} = ${r * r}.\nA = 3.14 × ${r * r} = ${N(r2(PI * r * r))} square ${u}.\nWhy the radius, not the diameter? The formula uses the radius. Using the diameter would make the answer 4 times too big.` }; }));
// MA.7.GR.1.5 scale drawings
each([1, 2, 3], d => add(g, G, 'MA.7.GR.1.5', d, 'scale' + d, 14, d => { const s = ri(2, 9), dl = ri(2, 12) + (d > 1 ? .5 : 0), u = pick(['meters', 'feet']);
  if (d < 3) return { entry: true, s: `A map uses the scale 1 cm : ${s} ${u}. A path on the map is ${N(dl)} cm long. How long is the real path?`, a: fix(dl * s), u,
    w: `The scale means every 1 cm on the map stands for ${s} ${u} in real life.\nThe path is ${N(dl)} cm, so multiply: ${N(dl)} × ${s} = ${N(fix(dl * s))}.\nThe real path is ${N(fix(dl * s))} ${u}.\nWhy multiply? Each centimeter is worth ${s} ${u}.` };
  const k = ri(2, 4), a = ri(3, 9), b = ri(2, 8); return { entry: true, s: `A ${a} cm by ${b} cm rectangle is enlarged by a scale factor of ${k}. What is the area of the new rectangle?`, a: a * k * b * k, u: 'square cm',
    w: `Multiply EACH side by the scale factor: ${a} × ${k} = ${a * k} cm and ${b} × ${k} = ${b * k} cm.\nNew area: ${a * k} × ${b * k} = ${a * k * b * k} square cm.\nNotice: the old area was ${a * b}, and ${a * b} × ${k * k} = ${a * b * k * k}.\nWhy ${k * k} times bigger? Both the length and the width grew ${k} times, so the area grew ${k} × ${k} = ${k * k} times.` }; }));
// MA.7.GR.2.1 / 2.2 surface area of cylinders
each([2, 3], d => add(g, G, d === 2 ? 'MA.7.GR.2.1' : 'MA.7.GR.2.2', d, 'cylsa' + d, 14, d => { const r = ri(2, 8), h = ri(3, 12), u = pick(['inches', 'centimeters']), top = r2(PI * r * r), side = r2(2 * PI * r * h);
  return d === 2 ? { entry: true, s: 'What is the surface area of the cylinder? Use 3.14 for π.', a: r2(2 * top + side), u: 'square ' + u, fig: { k: 'cyl', r, h, unit: u },
    w: `Unroll the cylinder into a net: 2 circles and 1 rectangle.\nEach circle: πr² = 3.14 × ${r} × ${r} = ${N(top)}. Two circles: ${N(r2(2 * top))}.\nThe rectangle wraps around: its length is the circumference, 2 × 3.14 × ${r} = ${N(r2(2 * PI * r))}, and its height is ${h}. Area: ${N(r2(2 * PI * r))} × ${h} = ${N(side)}.\nTotal: ${N(r2(2 * top))} + ${N(side)} = ${N(r2(2 * top + side))} square ${u}.\nWhy is the rectangle that long? It wraps exactly once around the circle.` }
    : { entry: true, s: `A label wraps around the side of a can (not the top or bottom). The can has a radius of ${r} ${u} and a height of ${h} ${u}. What is the area of the label? Use 3.14 for π.`, a: side, u: 'square ' + u, fig: { k: 'cyl', r, h, unit: u },
      w: `The label is the curved side only. Unrolled, it is a rectangle.\nLength of the rectangle = circumference = 2 × 3.14 × ${r} = ${N(r2(2 * PI * r))} ${u}.\nHeight = ${h} ${u}.\nArea = ${N(r2(2 * PI * r))} × ${h} = ${N(side)} square ${u}.\nWhy leave out the circles? The label does not cover the top or bottom.` }; }));
// MA.7.GR.2.3 volume of cylinders
each([1, 2], d => add(g, G, 'MA.7.GR.2.3', d, 'cylv' + d, 14, d => { const r = ri(2, 8), h = ri(2, 12), u = pick(['inches', 'centimeters', 'feet']);
  return { entry: true, s: d === 1 ? 'What is the volume of the cylinder? Use 3.14 for π.' : `A water tank is a cylinder with a diameter of ${2 * r} ${u} and a height of ${h} ${u}. How much water can it hold? Use 3.14 for π.`, a: r2(PI * r * r * h), u: 'cubic ' + u, fig: d === 1 ? { k: 'cyl', r, h, unit: u } : undefined,
    w: `Volume of a cylinder = area of the base × height = πr²h.\n${d === 2 ? `The radius is half the diameter: ${2 * r} ÷ 2 = ${r} ${u}.\n` : ''}Base area: 3.14 × ${r} × ${r} = ${N(r2(PI * r * r))} square ${u}.\nMultiply by the height: ${N(r2(PI * r * r))} × ${h} = ${N(r2(PI * r * r * h))} cubic ${u}.\nWhy base × height? It is like stacking ${h} circle-shaped layers.` }; }));

/* ===== Data Analysis and Probability ===== */
// MA.7.DP.1.1 choose a measure of center or variation
add(g, S, 'MA.7.DP.1.1', 2, 'measure', 16, () => { const xs = Array.from({ length: 6 }, () => ri(20, 40)), big = ri(150, 300); xs.push(big); const t = pick(['prices of 7 houses on a street (in thousands of dollars)', 'times, in minutes, that 7 friends spent on homework', 'ages of 7 people at a party']);
  return { s: `Data on the ${t}: ${xs.join(', ')}. Which measure of center best describes the typical value?`, a: 'the median, because the data has an outlier', d: ['the mean, because it uses every value', 'the mean, because the data has an outlier', 'the range, because it shows the spread'], noTop: true,
    w: `Look for outliers: ${big} is far away from the other values (${sorted(xs).slice(0, 6).join(', ')}).\nThe mean is pulled toward the outlier: mean = ${D(sum(xs) / 7, 1)}, which is bigger than almost every value.\nThe median (middle value) is ${median(xs)}, close to most of the data.\nSo the median is the better choice.\nWhy? One extreme value changes the mean a lot but barely moves the median.` }; });
// MA.7.DP.1.2 compare two data sets
each([2, 3], d => add(g, S, 'MA.7.DP.1.2', d, 'cmp2' + d, 14, d => { const A1 = sorted(Array.from({ length: 7 }, () => ri(60, 95))), B1 = sorted(Array.from({ length: 7 }, () => ri(55, 99)));
  const ask = d === 2 ? 'median' : 'range', vA = ask === 'median' ? median(A1) : A1[6] - A1[0], vB = ask === 'median' ? median(B1) : B1[6] - B1[0]; if (vA === vB) return null;
  return { entry: true, s: `Quiz scores. Class A: ${pickN(A1, 7).join(', ')}. Class B: ${pickN(B1, 7).join(', ')}. How much greater is the ${ask} of the class with the greater ${ask}?`, a: Math.abs(vA - vB),
    w: `Put each class in order.\nA: ${A1.join(', ')}. B: ${B1.join(', ')}.\n${ask === 'median' ? `Medians (the middle, 4th value): A = ${vA}, B = ${vB}.` : `Ranges (largest − smallest): A = ${A1[6]} − ${A1[0]} = ${vA}, B = ${B1[6]} − ${B1[0]} = ${vB}.`}\nDifference: ${Math.max(vA, vB)} − ${Math.min(vA, vB)} = ${Math.abs(vA - vB)}.\nWhat it means: ${ask === 'median' ? `a typical score in class ${vA > vB ? 'A' : 'B'} is higher.` : `class ${vA > vB ? 'A' : 'B'}'s scores are more spread out.`}` }; }));
// MA.7.DP.1.3 predictions from samples
add(g, S, 'MA.7.DP.1.3', 2, 'sample', 18, () => { const n = pick([20, 25, 40, 50]), k = ri(3, n - 5), pop = pick([300, 400, 500, 600, 800, 1000, 1200]), ans = k * pop / n; if (!Number.isInteger(ans)) return null; const t = pick(['prefer pizza for lunch', 'walk to school', 'play a sport', 'have a pet']);
  return { entry: true, s: `In a random sample of ${n} students, ${k} ${t}. There are ${N(pop)} students at the school. About how many students at the school ${t}?`, a: ans, u: 'students',
    w: `In the sample, ${k} out of ${n} ${t}: that is ${k}/${n} = ${N(k / n)} = ${N(k / n * 100)}%.\nA random sample should look like the whole school, so use the same fraction.\n${N(k / n)} × ${N(pop)} = ${N(ans)} students.\nWhy random? If everyone in the sample were chosen from one club, the guess could be way off.` }; });
// MA.7.DP.1.4 circle graphs
add(g, S, 'MA.7.DP.1.4', 2, 'pie', 18, () => { const cats = pickN(['Soccer', 'Basketball', 'Swimming', 'Tennis', 'Baseball'], 4), p = [ri(3, 8) * 5, ri(2, 6) * 5, ri(2, 5) * 5]; p.push(100 - sum(p)); if (p[3] < 5) return null;
  const tot = pick([200, 300, 400, 500, 600]), i = ri(0, 3), ang = coin();
  return ang ? { entry: true, s: 'The circle graph shows the favorite sports of students. How many degrees is the ' + cats[i] + ' section?', a: fix(p[i] * 3.6), u: 'degrees', fig: { k: 'pie', title: 'Favorite sport', parts: cats.map((c, j) => [c, p[j]]) },
    w: `A whole circle is 360 degrees and the whole graph is 100%.\n${cats[i]} is ${p[i]}% of the circle: ${p[i] / 100} × 360.\n${p[i] / 100} × 360 = ${N(fix(p[i] * 3.6))} degrees.\nWhy 360? The sections share the full turn of the circle.` }
    : { entry: true, s: `${tot} students were surveyed. How many chose ${cats[i]}?`, a: p[i] * tot / 100, u: 'students', fig: { k: 'pie', title: 'Favorite sport', parts: cats.map((c, j) => [c, p[j]]) },
      w: `${cats[i]} is ${p[i]}% of the students.\nFind ${p[i]}% of ${tot}: ${p[i] / 100} × ${tot} = ${p[i] * tot / 100}.\nSo ${p[i] * tot / 100} students chose ${cats[i]}.\nWhy a percent? Each section shows a part of the whole group.` }; });
// MA.7.DP.1.5 choose an appropriate graph
add(g, S, 'MA.7.DP.1.5', 1, 'graph', 14, () => { const c = pick([['how a puppy\'s weight changed each month for a year', 'line graph', 'A line graph shows how something changes over time.'], ['what percent of a family budget goes to food, rent and fun', 'circle graph', 'A circle graph shows parts of one whole.'],
    ['how many students chose each flavor of ice cream', 'bar graph', 'A bar graph compares amounts in different categories.'], ['how the test scores of 120 students are spread out in groups of 10 points', 'histogram', 'A histogram shows how numerical data is spread across equal intervals.'],
    ['the temperature at noon each day for two weeks', 'line graph', 'A line graph shows how something changes over time.'], ['the number of cars of each color in a parking lot', 'bar graph', 'A bar graph compares amounts in different categories.']]);
  return { s: `Which graph is best to show ${c[0]}?`, a: c[1], d: ['line graph', 'circle graph', 'bar graph', 'histogram'].filter(x => x !== c[1]), noTop: true, w: `Think about what kind of data it is.\n${c[2]}\nSo the best choice is a ${c[1]}.\nWhy not the others? Each graph is made for one job: change over time, parts of a whole, comparing categories, or the spread of numbers.` }; });
// MA.7.DP.2.1 sample space
add(g, S, 'MA.7.DP.2.1', 1, 'space', 16, () => { const a = pick([['flip a coin', 2, 'heads or tails'], ['roll a number cube', 6, '1 to 6'], ['spin a spinner with 4 equal colors', 4, '4 colors'], ['spin a spinner with 3 equal sections', 3, '3 sections']]), b = pick([['flip a coin', 2, 'heads or tails'], ['pick a marble from a bag with 5 different colors', 5, '5 colors'], ['roll a number cube', 6, '1 to 6']]); if (a[0] === b[0]) return null;
  return { entry: true, s: `You ${a[0]} and ${b[0]}. How many outcomes are in the sample space?`, a: a[1] * b[1], u: 'outcomes',
    w: `The first action has ${a[1]} outcomes (${a[2]}).\nFor EACH of those, the second action has ${b[1]} outcomes (${b[2]}).\nMultiply: ${a[1]} × ${b[1]} = ${a[1] * b[1]} outcomes.\nWhy multiply? A tree diagram has ${a[1]} branches, and each one splits into ${b[1]} more.` }; });
// MA.7.DP.2.2 likelihood
add(g, S, 'MA.7.DP.2.2', 1, 'likely', 14, () => { const p = pick([0, 0.05, 0.1, 0.15, 0.5, 0.85, 0.9, 0.95, 1, 0.2, 0.8]), w = p === 0 ? 'impossible' : p === 1 ? 'certain' : p === .5 ? 'equally likely to happen or not happen' : p < .5 ? 'unlikely' : 'likely';
  return { s: `The probability of an event is ${N(p)}. How likely is the event?`, a: w, d: ['impossible', 'unlikely', 'equally likely to happen or not happen', 'likely', 'certain'].filter(x => x !== w).slice(0, 4), noTop: true,
    w: `Probabilities go from 0 (impossible) to 1 (certain). 0.5 is right in the middle.\n${N(p)} is ${p === 0 ? 'exactly 0' : p === 1 ? 'exactly 1' : p === .5 ? 'exactly in the middle' : p < .5 ? 'closer to 0' : 'closer to 1'}.\nSo the event is ${w}.\nWhy a number line from 0 to 1? It shows how close an event is to never or always happening.` }; });
// MA.7.DP.2.3 theoretical probability
each([1, 2], d => add(g, S, 'MA.7.DP.2.3', d, 'theo' + d, 14, d => { const c = { red: ri(1, 8), blue: ri(1, 8), green: ri(1, 8), yellow: ri(1, 6) }, t = sum(Object.values(c)), col = pick(Object.keys(c)), not = d === 2;
  const k = not ? t - c[col] : c[col];
  return { s: `A bag has ${c.red} red, ${c.blue} blue, ${c.green} green and ${c.yellow} yellow marbles. You pick one without looking. What is the probability it is ${not ? 'NOT ' : ''}${col}?`, a: fr(k, t), d: [fr(t - k, t), frI(k, Math.max(1, t - k)), fr(1, 4), fr(k + 1, t)], noTop: true,
    w: `Probability = favorable outcomes ÷ total outcomes.\nTotal marbles: ${c.red} + ${c.blue} + ${c.green} + ${c.yellow} = ${t}.\n${not ? `Marbles that are NOT ${col}: ${t} − ${c[col]} = ${k}.` : `${cap(col)} marbles: ${k}.`}\nProbability = ${k}/${t}${fr(k, t) !== `${k}/${t}` ? ` = ${fr(k, t)}` : ''}.\nWhy divide by ${t}? Every marble has the same chance of being picked.` }; }));
// MA.7.DP.2.4 experimental vs theoretical
each([2, 3], d => add(g, S, 'MA.7.DP.2.4', d, 'exp' + d, 14, d => { const n = pick([30, 40, 50, 60, 100]), side = ri(1, 6), got = ri(Math.round(n / 6) - 4, Math.round(n / 6) + 6);
  if (d === 2) return { s: `A number cube is rolled ${n} times. A ${side} comes up ${got} times. What is the experimental probability of rolling a ${side}?`, a: fr(got, n), d: [fr(1, 6), fr(got, 6), fr(side, n)], noTop: true,
    w: `Experimental probability uses what actually happened: times it happened ÷ total tries.\n${got} ÷ ${n} = ${got}/${n}${fr(got, n) !== `${got}/${n}` ? ` = ${fr(got, n)}` : ''}.\nThe theoretical probability is 1/6, because each of 6 sides is equally likely.\nWhy are they different? Real results wobble. The more times you roll, the closer they usually get to 1/6.` };
  const m = pick([60, 120, 180, 240, 300]); return { entry: true, s: `A fair number cube is rolled ${m} times. About how many times would you expect to roll a ${side}?`, a: m / 6, u: 'times',
    w: `The theoretical probability of a ${side} is 1/6 (1 favorable side out of 6).\nExpected count = probability × number of rolls: 1/6 × ${m}.\n${m} ÷ 6 = ${m / 6}.\nWhy "about"? Real rolls vary, but ${m / 6} is the best prediction.` }; }));
}
