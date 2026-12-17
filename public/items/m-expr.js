/* Type-an-expression math questions for Grades 6-8, like FAST's equation editor (answers such as 3x + 2).
   app.js grades them by meaning (polyOf/exprOk): any equivalent expression counts, unless the question asks
   for a form: form 'simple' = like terms combined, no parentheses; form 'factor' = gcf times a sum (gcf given).
   Benchmarks: MA.6.AR.1.1 (words to expressions), MA.6.AR.1.4 (equivalent expressions), MA.7.AR.1.1 (add and
   subtract linear expressions), MA.7.AR.1.2 (equivalent linear expressions), MA.8.AR.1.1 (exponent laws, monomials),
   MA.8.AR.1.2 (multiply two linear expressions), MA.8.AR.1.3 (factor out a common monomial).
   Original content, fixed seed, ids g6x-, g7x-, g8x-. Step 1 of each why is the hint and never gives the answer. */
{
const BANK = window.OWL_BANK;
let seed = 20261217;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const rnz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
const pick = a => a[Math.floor(rnd() * a.length)];
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const N = n => n < 0 ? '−' + (-n) : String(n);
// Pretty text for a polynomial given as [[coef, 'x^2'], [coef, 'x'], [coef, '']].
const show = terms => { let s = ''; for (const [c, v] of terms){ if (!c) continue; const a = Math.abs(c), body = (a === 1 && v ? '' : String(a)) + v.replace(/\^2/, '²').replace(/\^3/, '³').replace(/\^(\d+)/, '^$1');
  s += s ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body; } return s || '0'; };
const raw = terms => terms.filter(t => t[0]).map(([c, v]) => (c < 0 ? '-' : '+') + Math.abs(c) + v).join('').replace(/^\+/, '') || '0';
const report = { added: {}, bad: [] };
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
const sigs = new Set();
function EX(key, id, code, diff, stem, terms, form, why, gcf, shown){
  const expr = raw(terms), sig = key + stem; if (sigs.has(sig)) return; sigs.add(sig);
  const cat = catFor(key, code); if (!cat){ report.bad.push(id + ': no category for ' + code); return; }
  const first = String(why).split('\n')[0];
  if (first.includes(shown || show(terms))) report.bad.push(id + ': step 1 gives the answer');
  BANK[key].items.push({ id, type: 'entry', expr, form, gcf, stem, answer: shown || show(terms), shownAns: shown || show(terms), unit: '', diff, cat, align: { 'FL-BEST': code }, why });
  report.added[key] = (report.added[key] || 0) + 1;
}
const id3 = (g, n) => `g${g}x-${String(n).padStart(4, '0')}`;
const R = 8;
const NAMES = ['Maya', 'Jamal', 'Sofia', 'Ethan', 'Priya', 'Luis', 'Grace', 'Omar', 'Hana', 'Noah'];

/* ---------------- Grade 6 ---------------- */
if (BANK['6']){ const K = '6'; let n = 0; const id = () => id3(6, ++n);
  // Words to expressions (6.AR.1.1), real-world.
  for (let v = 0; v < R; v++){
    const k = ri(3, 12), b = ri(5, 30), who = pick(NAMES);
    const s = pick([
      [`A climbing gym charges $${k} for each visit plus a one-time $${b} sign-up fee. Write an expression for the total cost, in dollars, of v visits.`, 'v', `The cost of v visits is ${k} times v. Then add the one-time fee.`],
      [`${who} has saved $${b} and adds $${k} each week. Write an expression for the amount ${who} has saved after w weeks.`, 'w', `Each week adds ${k} dollars, so w weeks add ${k} times w. Then add the ${b} dollars already saved.`],
      [`A plant is ${b} centimeters tall and grows ${k} centimeters each month. Write an expression for its height, in centimeters, after m months.`, 'm', `Growth is ${k} times m. Add the starting height of ${b}.`]
    ]);
    EX(K, id(), 'MA.6.AR.1.1', 2, s[0], [[k, s[1]], [b, '']], undefined,
      `Step 1: Find the part that changes (it depends on ${s[1]}) and the part that stays the same.\nStep 2: ${s[2]}\nStep 3: Write it with ${s[1]}: ${show([[k, s[1]], [b, '']])}.\nWhy? "Each" or "per" tells you to multiply by the letter; a one-time amount is added once.`);
  }
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), b = ri(1, 15), t = pick(['less', 'more']);
    const terms = [[a, 'n'], [t === 'less' ? -b : b, '']];
    EX(K, id(), 'MA.6.AR.1.1', 1, `Write an expression for "${b} ${t} than ${a} times a number n."`, terms, undefined,
      `Step 1: Start with the main part: ${a} times a number n.\nStep 2: "${b} ${t} than" means ${t === 'less' ? 'subtract' : 'add'} ${b} AFTER you have ${a}n.\nStep 3: The expression is ${show(terms)}.\nWhy? "${t === 'less' ? 'Less than' : 'More than'}" changes the amount that comes before it${t === 'less' ? ', so the ' + b + ' is taken away from ' + a + 'n, not the other way around' : ''}.`);
  }
  // Distributive property (6.AR.1.4).
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), b = ri(1, 9), x = pick(['x', 'y', 'k']);
    const terms = [[a, x], [a * b, '']];
    EX(K, id(), 'MA.6.AR.1.4', 2, `Use the distributive property to write an expression equivalent to ${a}(${x} + ${b}) with no parentheses.`, terms, 'simple',
      `Step 1: Multiply the number outside by EACH term inside the parentheses.\nStep 2: ${a} × ${x} = ${a}${x}, and ${a} × ${b} = ${a * b}.\nStep 3: Add the two parts: ${show(terms)}.\nWhy? ${a}(${x} + ${b}) means ${a} groups of (${x} + ${b}), so both ${x} and ${b} are counted ${a} times.`);
  }
  // Combine like terms (6.AR.1.4).
  for (let v = 0; v < R; v++){
    const a = ri(2, 9), c = ri(2, 9), b = ri(1, 12), d = ri(1, 12);
    const terms = [[a + c, 'x'], [b + d, '']];
    EX(K, id(), 'MA.6.AR.1.4', 2, `Write an expression equivalent to ${a}x + ${b} + ${c}x + ${d} by combining like terms.`, terms, 'simple',
      `Step 1: Group the terms with x together and the plain numbers together.\nStep 2: ${a}x + ${c}x = ${a + c}x, and ${b} + ${d} = ${b + d}.\nStep 3: The simpler expression is ${show(terms)}.\nWhy? Like terms have the same letter, so ${a} x's and ${c} x's make ${a + c} x's. A number with no letter cannot join an x term.`);
  }
  // Factor out the GCF (6.AR.1.4).
  for (let v = 0; v < R; v++){
    const g = ri(2, 9), p = ri(2, 7), q = ri(1, 9); if (gcd(p, q) > 1) continue;
    const terms = [[g * p, 'x'], [g * q, '']];
    EX(K, id(), 'MA.6.AR.1.4', 3, `Write ${g * p}x + ${g * q} as the greatest common factor of the terms times a sum.`, terms, 'factor',
      `Step 1: Find the greatest common factor (GCF) of ${g * p} and ${g * q}.\nStep 2: The GCF is ${g}. Divide each term by it: ${g * p}x ÷ ${g} = ${p}x and ${g * q} ÷ ${g} = ${q}.\nStep 3: Write the GCF outside the parentheses: ${g}(${p}x + ${q}).\nWhy? Check by distributing: ${g} × ${p}x = ${g * p}x and ${g} × ${q} = ${g * q}, the same expression.`, String(g), `${g}(${p}x + ${q})`);
  }
}

/* ---------------- Grade 7 ---------------- */
if (BANK['7']){ const K = '7'; let n = 0; const id = () => id3(7, ++n);
  // Add or subtract linear expressions (7.AR.1.1).
  for (let v = 0; v < R * 2; v++){
    const a = ri(2, 9), b = rnz(-9, 9), c = ri(1, 8), d = rnz(-9, 9), sub = v % 2 === 1;
    const A = [[a, 'x'], [b, '']], B = [[c, 'x'], [d, '']];
    const terms = [[sub ? a - c : a + c, 'x'], [sub ? b - d : b + d, '']]; if (!terms[0][0]) continue;
    EX(K, id(), 'MA.7.AR.1.1', sub ? 3 : 2, `Write an expression equivalent to (${show(A)}) ${sub ? '−' : '+'} (${show(B)}). Combine like terms.`, terms, 'simple',
      `Step 1: ${sub ? 'Subtracting a group means subtracting EACH term in it, so change the sign of every term in the second parentheses.' : 'Remove the parentheses; adding a group adds each term.'}\nStep 2: ${sub ? `The expression becomes ${show(A)} ${c < 0 ? '+' : '−'} ${Math.abs(c)}x ${d < 0 ? '+' : '−'} ${Math.abs(d)}.` : `The expression becomes ${show(A)} + ${show(B)}.`}\nStep 3: Combine the x terms: ${a}x ${sub ? '−' : '+'} ${c}x = ${show([[terms[0][0], 'x']])}. Combine the numbers: ${N(b)} ${sub ? '−' : '+'} ${d < 0 ? '(' + N(d) + ')' : d} = ${N(terms[1][0])}.\nStep 4: The answer is ${show(terms)}.\nWhy? Like terms only combine with like terms: x terms with x terms, numbers with numbers.`);
  }
  // Distribute a negative (7.AR.1.2).
  for (let v = 0; v < R; v++){
    const a = ri(2, 8), b = ri(1, 9), x = pick(['x', 'n', 'p']);
    const terms = [[-a, x], [a * b, '']];
    EX(K, id(), 'MA.7.AR.1.2', 3, `Write an expression equivalent to −${a}(${x} − ${b}) with no parentheses.`, terms, 'simple',
      `Step 1: Multiply −${a} by each term inside the parentheses, and watch the signs.\nStep 2: −${a} × ${x} = −${a}${x}. Then −${a} × (−${b}) = +${a * b}, because a negative times a negative is positive.\nStep 3: The answer is ${show(terms)}.\nWhy? A common mistake is writing −${a}${x} − ${a * b}; the second sign flips because both numbers are negative.`);
  }
  // Perimeter story (7.AR.1.1).
  for (let v = 0; v < R; v++){
    const b = ri(2, 9), w = ri(3, 12);
    const terms = [[2, 'x'], [2 * b + 2 * w, '']];
    EX(K, id(), 'MA.7.AR.1.1', 2, `A rectangular garden is (x + ${b}) feet long and ${w} feet wide. Write an expression for its perimeter, in feet, with like terms combined.`, terms, 'simple',
      `Step 1: Perimeter is the distance all the way around: length + width + length + width.\nStep 2: (x + ${b}) + ${w} + (x + ${b}) + ${w}.\nStep 3: Combine: x + x = 2x, and ${b} + ${w} + ${b} + ${w} = ${2 * b + 2 * w}.\nStep 4: The perimeter is ${show(terms)} feet.\nWhy? A rectangle has two lengths and two widths, so each one is counted twice.`);
  }
  // Discount / percent expression (7.AR.1.2).
  for (let v = 0; v < R; v++){
    const pct = pick([10, 20, 25, 30, 40, 50]), keep = (100 - pct) / 100;
    const terms = [[keep, 'p']];
    EX(K, id(), 'MA.7.AR.1.2', 3, `A store takes ${pct}% off every price. The expression p − ${pct / 100}p gives the sale price of an item that costs p dollars. Write an equivalent expression with just one term.`, terms, 'simple',
      `Step 1: Think of p as 1p.\nStep 2: 1p − ${pct / 100}p = (1 − ${pct / 100})p.\nStep 3: 1 − ${pct / 100} = ${keep}, so the sale price is ${keep}p.\nWhy? Taking ${pct}% off leaves ${100 - pct}% of the price, and ${100 - pct}% = ${keep}.`);
  }
}

/* ---------------- Grade 8 ---------------- */
if (BANK['8']){ const K = '8'; let n = 0; const id = () => id3(8, ++n);
  // Multiply two binomials (8.AR.1.2).
  for (let v = 0; v < R * 2; v++){
    const a = rnz(-9, 9), b = rnz(-9, 9), k = v % 2 ? ri(2, 4) : 1; if (a + k * b === 0) continue;
    const terms = [[k, 'x^2'], [a * k + b, 'x'], [a * b, '']];
    // (kx + b)(x + a) = kx² + (ka + b)x + ab
    const L = show([[k, 'x'], [b, '']]), Rr = show([[1, 'x'], [a, '']]);
    EX(K, id(), 'MA.8.AR.1.2', k > 1 ? 3 : 2, `Multiply and simplify: (${L})(${Rr}). Type your answer with like terms combined.`, terms, 'simple',
      `Step 1: Multiply each term in the first parentheses by each term in the second (four products).\nStep 2: ${k === 1 ? 'x' : k + 'x'} · x = ${show([[k, 'x^2']])}; ${k === 1 ? 'x' : k + 'x'} · ${N(a)} = ${show([[k * a, 'x']])}; ${N(b)} · x = ${show([[b, 'x']])}; ${N(b)} · ${N(a)} = ${N(a * b)}.\nStep 3: Combine the x terms: ${show([[k * a, 'x']])} and ${show([[b, 'x']])} make ${show([[k * a + b, 'x']])}.\nStep 4: The answer is ${show(terms)}.\nWhy? Every term in one factor must multiply every term in the other, or a piece of the area is missing.`);
  }
  // Exponent laws with monomials (8.AR.1.1).
  for (let v = 0; v < R; v++){
    const a = ri(2, 6), b = ri(2, 5), m = ri(2, 6), p = ri(2, 5);
    const terms = [[a * b, 'x^' + (m + p)]];
    EX(K, id(), 'MA.8.AR.1.1', 2, `Simplify (${a}x^${m})(${b}x^${p}). Write your answer as one term. Use ^ for the exponent.`, terms, 'simple',
      `Step 1: Multiply the numbers in front, and handle the powers of x separately.\nStep 2: ${a} × ${b} = ${a * b}.\nStep 3: x^${m} · x^${p} = x^${m + p}, because multiplying powers of the same base adds the exponents.\nStep 4: The answer is ${a * b}x^${m + p}.\nWhy add? x^${m} is ${m} x's multiplied together and x^${p} is ${p} more, so there are ${m + p} x's in all.`);
  }
  // Factor out a common monomial (8.AR.1.3).
  for (let v = 0; v < R; v++){
    const g = ri(2, 6), p = ri(1, 5), q = rnz(-9, 9); if (gcd(p, q) > 1) continue;
    const terms = [[g * p, 'x^2'], [g * q, 'x']];
    EX(K, id(), 'MA.8.AR.1.3', 3, `Rewrite ${show(terms)} as a common factor of ${g}x times a sum (or difference).`, terms, 'factor',
      `Step 1: Divide each term by the common factor ${g}x.\nStep 2: ${show([[g * p, 'x^2']])} ÷ ${g}x = ${show([[p, 'x']])}, and ${show([[g * q, 'x']])} ÷ ${g}x = ${N(q)}.\nStep 3: Write ${g}x outside the parentheses: ${g}x(${show([[p, 'x'], [q, '']])}).\nWhy? Distribute to check: ${g}x · ${show([[p, 'x']])} = ${show([[g * p, 'x^2']])} and ${g}x · ${N(q)} = ${show([[g * q, 'x']])}.`, g + 'x', `${g}x(${show([[p, 'x'], [q, '']])})`);
  }
}
Object.defineProperty(BANK, '_mathExpr', { value: report, enumerable: false });
if (report.bad.length) console.warn('m-expr.js:', report.bad);
}
