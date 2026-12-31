/* ===== Owl Notes, grade 6 math: the richer layer (Nick 2026-12-21: "Make it richer") =====
   Adds to each note in notes-6.js: a picture or table, a second, harder test-style example, where the skill shows
   up in real life, how tests ask about it, linked skills and two more quick checks (the last one a challenge).
   Pictures are small inline SVGs drawn here (currentColor, so they print and work in dark mode). All original. */
(function(){
const NOTES = (window.OWL_NOTES || {})['6']; if (!NOTES) return;
const SUN = '#ffc93c', W = 320;
const svg = (h, body) => `<svg viewBox="0 0 ${W} ${h}" role="img" aria-hidden="true" font-family="Nunito Sans, system-ui, sans-serif" font-size="11" fill="currentColor" stroke="currentColor">${body}</svg>`;
const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" ${o}>${s}</text>`;
// Number line from a to b. pts: [[value, label]]; jumps: [[from, to, label]]; ray: [value, dir (1 or -1), closed]; box: [min, q1, med, q3, max]; dots: [values]
function nl(a, b, o = {}){
  const step = o.step || 1, y = o.y || 70, x = v => 20 + (v - a) / (b - a) * 280; let s = `<line x1="8" y1="${y}" x2="312" y2="${y}" stroke-width="1.5"/>`;
  for (let v = a; v <= b + 1e-9; v += step) s += `<line x1="${x(v)}" y1="${y - 4}" x2="${x(v)}" y2="${y + 4}"/>` + T(x(v), y + 17, String(v).replace('-', '−'));
  (o.jumps || []).forEach(([f, t, lab], i) => { const x1 = x(f), x2 = x(t), top = y - 26 - i * 14;
    s += `<path d="M${x1} ${y - 6} Q${(x1 + x2) / 2} ${top - 12} ${x2} ${y - 6}" fill="none" stroke-width="1.5"/><path d="M${x2} ${y - 5} l${x2 > x1 ? -7 : 7} -3 l${x2 > x1 ? 2 : -2} -6 z" stroke="none"/>` + T((x1 + x2) / 2, top - 8, lab, 'font-weight="700"'); });
  if (o.ray){ const [v, d, c] = o.ray; s += `<line x1="${x(v)}" y1="${y}" x2="${d > 0 ? 306 : 14}" y2="${y}" stroke="${SUN}" stroke-width="5"/><path d="M${d > 0 ? 314 : 6} ${y} l${d > 0 ? -10 : 10} -6 v12 z" fill="${SUN}" stroke="none"/><circle cx="${x(v)}" cy="${y}" r="6" fill="${c ? SUN : 'var(--bg, #fff)'}" stroke-width="2"/>`; }
  (o.pts || []).forEach(([v, lab]) => { s += `<circle cx="${x(v)}" cy="${y}" r="5" fill="${SUN}"/>` + (lab ? T(x(v), y - 11, lab, 'font-weight="700"') : ''); });
  if (o.box){ const [mn, q1, md, q3, mx] = o.box, by = y - 44; s += `<line x1="${x(mn)}" y1="${by + 12}" x2="${x(q1)}" y2="${by + 12}" stroke-width="1.5"/><line x1="${x(q3)}" y1="${by + 12}" x2="${x(mx)}" y2="${by + 12}" stroke-width="1.5"/><rect x="${x(q1)}" y="${by}" width="${x(q3) - x(q1)}" height="24" fill="${SUN}" fill-opacity=".45" stroke-width="1.5"/><line x1="${x(md)}" y1="${by}" x2="${x(md)}" y2="${by + 24}" stroke-width="2.5"/><line x1="${x(mn)}" y1="${by + 5}" x2="${x(mn)}" y2="${by + 19}"/><line x1="${x(mx)}" y1="${by + 5}" x2="${x(mx)}" y2="${by + 19}"/>`
    + [['least', mn], ['Q1', q1], ['median', md], ['Q3', q3], ['greatest', mx]].map(([l, v]) => T(x(v), by - 6, l, 'font-size="9.5"')).join(''); }
  if (o.dots){ const n = {}; o.dots.forEach(v => { n[v] = (n[v] || 0) + 1; s += `<circle cx="${x(v)}" cy="${y - 2 - n[v] * 13}" r="5" fill="${SUN}"/>`; }); }
  return svg(y + 26, s);
}
const tbl = (head, rows) => `<table class="on-tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const grid = pts => { const c = v => 110 + v * 18, d = v => 110 - v * 18; let s = '';
  for (let v = -5; v <= 5; v++) s += `<line x1="${c(v)}" y1="20" x2="${c(v)}" y2="200" stroke-opacity=".18"/><line x1="20" y1="${d(v)}" x2="200" y2="${d(v)}" stroke-opacity=".18"/>` + (v && v % 2 === 0 ? T(c(v), 123, String(v).replace('-', '−'), 'font-size="9"') + T(100, d(v) + 3, String(v).replace('-', '−'), 'font-size="9"') : '');
  s += `<line x1="20" y1="110" x2="200" y2="110" stroke-width="1.5"/><line x1="110" y1="20" x2="110" y2="200" stroke-width="1.5"/>` + T(206, 114, 'x', 'font-style="italic"') + T(110, 14, 'y', 'font-style="italic"')
    + T(160, 40, 'I', 'opacity=".5"') + T(60, 40, 'II', 'opacity=".5"') + T(60, 190, 'III', 'opacity=".5"') + T(160, 190, 'IV', 'opacity=".5"');
  pts.forEach(([px, py, lab, dx = 0]) => { s += `<circle cx="${c(px)}" cy="${d(py)}" r="5" fill="${SUN}"/><text x="${c(px) + 9 + dx}" y="${d(py) + 4}" stroke="none" font-weight="700">${lab}</text>`; });
  return `<svg viewBox="0 0 300 212" role="img" aria-hidden="true" font-family="Nunito Sans, system-ui, sans-serif" font-size="11" fill="currentColor" stroke="currentColor">${s}</svg>`; };
const P = {
  tri: svg(130, `<polygon points="40,105 240,105 170,25" fill="${SUN}" fill-opacity=".35" stroke-width="1.5"/><line x1="170" y1="25" x2="170" y2="105" stroke-dasharray="5 4" stroke-width="1.5"/><path d="M170 95 h10 v10" fill="none"/>` + T(140, 122, 'base = 10 cm', 'font-weight="700"') + T(268, 62, 'height = 6 cm', 'font-weight="700"')),
  box: svg(130, `<polygon points="50,50 190,50 190,110 50,110" fill="${SUN}" fill-opacity=".35" stroke-width="1.5"/><polygon points="50,50 90,20 230,20 190,50" fill="${SUN}" fill-opacity=".2" stroke-width="1.5"/><polygon points="190,50 230,20 230,80 190,110" fill="${SUN}" fill-opacity=".55" stroke-width="1.5"/>` + T(120, 125, '5 in', 'font-weight="700"') + T(232, 108, '3 in', 'font-weight="700"') + T(250, 55, '2 in', 'font-weight="700"')),
  bar: svg(74, [0, 1, 2, 3].map(i => `<rect x="${30 + i * 65}" y="22" width="65" height="26" fill="${SUN}" fill-opacity="${i ? '.12' : '.8'}" stroke-width="1.5"/>` + T(62 + i * 65, 39, '$10') + T(62 + i * 65, 64, '25%', 'font-size="10"')).join('') + T(160, 14, 'Whole price: $40 (100%)', 'font-weight="700"')),
  frac: svg(70, [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${32 + i * 32}" y="20" width="32" height="26" fill="${SUN}" fill-opacity="${i < 6 ? '.8' : '.1'}" stroke-width="1.5"/>` + T(48 + i * 32, 37, '1⁄8', 'font-size="10"')).join('') + `<path d="M32 52 v6 h192 v-6" fill="none"/>` + T(128, 68, '3⁄4 of the ribbon = six 1⁄8 pieces', 'font-weight="700"')),
  dist: svg(96, `<rect x="50" y="24" width="90" height="46" fill="${SUN}" fill-opacity=".7" stroke-width="1.5"/><rect x="140" y="24" width="130" height="46" fill="${SUN}" fill-opacity=".25" stroke-width="1.5"/>` + T(95, 51, '2x', 'font-weight="700" font-size="14"') + T(205, 51, '8', 'font-weight="700" font-size="14"') + T(95, 16, 'x') + T(205, 16, '4') + T(38, 51, '2') + T(160, 88, '2(x + 4) = 2x + 8', 'font-weight="700"'))
};
window.OWL_NOTE_DRAW = { nl, tbl, svg, T, SUN };
const X = (k, pic, cap, ex2, life, test, links, more) => { const n = NOTES[k]; if (!n) return; Object.assign(n, { pic, cap, ex2, life, test, links }); n.quick = n.quick.concat(more); };

X('rat', nl(-4, 4, { pts: [[-3, '−3'], [-1.5, '−1.5'], [0.5, '1⁄2'], [2, '2']] }), 'The four numbers from the first example. Reading left to right gives least to greatest.',
  { q: 'Which is greater, −3⁄4 or −0.8?', steps: ['Write both the same way: −3⁄4 = −0.75.', 'Compare −0.75 and −0.80. Both are negative.', 'For negatives, the one closer to 0 is greater. −0.75 is closer to 0.'], a: '−3⁄4 is greater' },
  'You see negative numbers in temperatures below zero, floors below ground level, money owed and golf scores under par.',
  'Tests often mix fractions, decimals and negatives in one list. Change them all to decimals first, then picture the number line.',
  ['abs', 'int', 'coord'], [['Order −2, 1.5 and −2.5 from least to greatest.', '−2.5, −2, 1.5'], ['Challenge: Name a number between −1 and −2.', 'Any number such as −1.5 or −1 1⁄4']]);
X('abs', nl(-6, 6, { pts: [[-5, ''], [5, '']], jumps: [[0, -5, '5 units'], [0, 5, '5 units']] }), '−5 and 5 are both 5 units from 0, so |−5| = |5| = 5.',
  { q: 'Three bank balances are −$25, −$40 and $30. Which account owes the most money?', steps: ['Money owed is the size of a negative balance, so use absolute value.', '|−25| = 25 and |−40| = 40. The $30 balance owes nothing.', 'Compare: 40 > 25.'], a: 'The −$40 account. It is the LEAST number but the GREATEST debt.' },
  'Use absolute value any time you care about "how far" or "how much" and not the direction. Examples are distance, depth, the size of a debt and how far off a guess was.',
  'Watch for statements like "−40 is less than −25, so the debt is less than $25." The number is less, but the debt is greater.',
  ['rat', 'int', 'coord'], [['|−3| + |3| = ?', '6'], ['Challenge: Which two numbers have an absolute value of 8?', '8 and −8']]);
X('int', nl(-6, 5, { jumps: [[-5, 4, '+ 9'], [4, -2, '− 6']] }), 'The temperature example: start at −5, jump right 9 to reach 4, then jump left 6 to reach −2.',
  { q: 'A submarine is at −120 feet. It rises 45 feet and then dives 30 feet. Where is it now?', steps: ['Rising adds and diving subtracts: −120 + 45 − 30.', '−120 + 45: sizes 120 and 45 differ by 75, and 120 is bigger, so −75.', '−75 − 30 is −75 + (−30). Same signs: add the sizes and keep the sign.'], a: '−105 feet' },
  'You add and subtract integers with bank accounts (deposits and withdrawals), temperature changes, elevations and yards gained or lost in football.',
  'You may be shown a number line with jumps and asked which expression it shows. Start point first, then right is plus and left is minus.',
  ['abs', 'intmd', 'rat'], [['−9 + 9 = ?', '0'], ['Challenge: −4 − 6 + (−3) = ?', '−13']]);
X('intmd', tbl(['Signs', 'Answer is', 'Example'], [['positive × positive', 'positive', '3 × 4 = 12'], ['negative × negative', 'positive', '(−3) × (−4) = 12'], ['positive × negative', 'negative', '3 × (−4) = −12'], ['negative × positive', 'negative', '(−3) × 4 = −12']]), 'The same table works for division.',
  { q: 'The temperature changed by −24° over 6 hours, falling the same amount each hour. What was the change each hour?', steps: ['Share the total change equally: −24 ÷ 6.', 'Size: 24 ÷ 6 = 4.', 'Signs are different, so the answer is negative.'], a: '−4° each hour' },
  'These rules describe repeated losses or drops: the same withdrawal every week, a diver going down at a steady rate or a temperature that falls each hour.',
  'Some questions only ask for the SIGN of an answer. Count the negatives: an even count is positive, an odd count is negative.',
  ['int', 'exp', 'eq'], [['(−5) × (−5) = ?', '25'], ['Challenge: (−2) × (−3) × (−5) = ?', '−30']]);
X('frmd', P.frac, 'Why 3⁄4 ÷ 1⁄8 = 6: three fourths is the same as six eighths.',
  { q: 'One batch of muffins needs 2 1⁄2 cups of flour. How much flour is needed for 1 1⁄2 batches?', steps: ['"1 1⁄2 batches OF 2 1⁄2 cups" means multiply.', 'Change to fractions: 5⁄2 × 3⁄2.', 'Multiply across: 15⁄4. Change back: 15 ÷ 4 = 3 with 3 left over.'], a: '3 3⁄4 cups' },
  'You multiply and divide fractions in recipes (half a batch, a double batch), when you cut boards or ribbon into equal pieces and when you share leftovers.',
  'Decide the operation from the words. "A fraction OF something" means multiply. "How many of these fit in that?" means divide.',
  ['decmd', 'multi', 'rate'], [['3 ÷ 1⁄4 = ?', '12'], ['Challenge: 1 1⁄2 ÷ 3⁄4 = ?', '2']]);
X('decmd', tbl(['Problem', 'Decimal places in all', 'Answer'], [['4 × 6', '0', '24'], ['0.4 × 6', '1', '2.4'], ['0.4 × 0.6', '2', '0.24'], ['0.04 × 0.6', '3', '0.024']]), 'The digits stay 2 and 4. Only the place of the decimal point changes.',
  { q: 'A 4.5-meter rope is cut into pieces that are 0.75 meter long. How many pieces are there?', steps: ['Divide: 4.5 ÷ 0.75.', 'Make the divisor a whole number. Move both points two places: 450 ÷ 75.', '75 × 6 = 450.'], a: '6 pieces' },
  'Money is the most common use: prices per pound, gas per gallon, splitting a bill. Metric measurements use decimals too.',
  'Estimate before you calculate. Often only one answer choice is even close to the estimate.',
  ['frmd', 'multi', 'rate'], [['2.5 × 0.4 = ?', '1'], ['Challenge: 0.36 ÷ 0.012 = ?', '30']]);
X('multi', tbl(['Step', 'Ask yourself'], [['1. Read', 'What is the question asking for?'], ['2. Plan', 'Which facts do I need, and in what order?'], ['3. Solve', 'One step at a time, each with a label.'], ['4. Check', 'Is the answer close to my estimate?']]), 'A four-step plan that works for every long problem.',
  { q: 'A board is 6 1⁄2 feet long. Jo cuts off three pieces that are each 1 3⁄4 feet long. How much of the board is left?', steps: ['Total cut off: 3 × 1 3⁄4 = 3 × 7⁄4 = 21⁄4 = 5 1⁄4 feet.', 'Subtract from the board: 6 1⁄2 − 5 1⁄4.', 'Use fourths: 6 2⁄4 − 5 1⁄4 = 1 1⁄4.'], a: '1 1⁄4 feet' },
  'You solve multi-step problems when you shop with a budget, change a recipe, plan a building project or work out pay.',
  'Two-part questions often ask for a middle answer in Part A and the final answer in Part B. Writing each step with a label earns credit even if the last step slips.',
  ['frmd', 'decmd', 'pct'], [['3 pizzas are cut into eighths and 5 slices are eaten. How many slices are left?', '19'], ['Challenge: $50 − 4 × $8.25 − $6.50 = ?', '$10.50']]);
X('gcf', tbl(['Number', 'Prime factors'], [['12', '2 × 2 × 3'], ['18', '2 × 3 × 3'], ['Shared by both', '2 × 3 = 6, the GCF'], ['Enough to build both', '2 × 2 × 3 × 3 = 36, the LCM']]), 'The prime factors of 12 and 18 give both answers.',
  { q: 'Hot dogs come in packs of 10 and buns in packs of 8. What is the fewest packs of each you can buy to have the same number of hot dogs and buns?', steps: ['You need a number that both 10 and 8 divide into: the LCM.', 'Multiples of 10: 10, 20, 30, 40. Does 8 divide 40? Yes.', '40 ÷ 10 = 4 packs and 40 ÷ 8 = 5 packs.'], a: '4 packs of hot dogs and 5 packs of buns' },
  'Use the GCF to split things into the largest equal groups with nothing left over. Use the LCM to find when two repeating events will line up again.',
  'The word problem will not say "GCF" or "LCM." Ask: am I splitting things up (GCF), or waiting for things to match up (LCM)?',
  ['frmd', 'equiv', 'exp'], [['Use the GCF to rewrite 24 + 36.', '12(2 + 3)'], ['Challenge: Two bells ring every 6 minutes and every 15 minutes. They ring together now. When do they next ring together?', 'In 30 minutes']]);
X('exp', tbl(['Power', 'Means', 'Value'], [['2¹', '2', '2'], ['2²', '2 × 2', '4'], ['2³', '2 × 2 × 2', '8'], ['2⁴', '2 × 2 × 2 × 2', '16'], ['10³', '10 × 10 × 10', '1,000']]), 'Each step up multiplies by the base one more time.',
  { q: 'Find the value of 3 + 2³ × (6 − 4).', steps: ['Parentheses first: 6 − 4 = 2.', 'Exponent next: 2³ = 8.', 'Multiply: 8 × 2 = 16.', 'Add last: 3 + 16.'], a: '19' },
  'Area uses squares (a 5-foot square is 5² square feet), and volume uses cubes. Powers of 10 describe very large numbers.',
  'Expect the order of operations with an exponent tucked inside. Parentheses, then exponents, then × and ÷, then + and −.',
  ['intmd', 'expr', 'vol'], [['Write 7 × 7 × 7 with an exponent.', '7³'], ['Challenge: (4 + 2)² ÷ 9 = ?', '4']]);
X('fdp', tbl(['Fraction', 'Decimal', 'Percent'], [['1⁄2', '0.5', '50%'], ['1⁄4', '0.25', '25%'], ['3⁄4', '0.75', '75%'], ['1⁄5', '0.2', '20%'], ['1⁄10', '0.1', '10%'], ['1⁄100', '0.01', '1%']]), 'Benchmarks worth knowing by heart.',
  { q: 'Order 0.6, 58% and 5⁄8 from least to greatest.', steps: ['Write all three as decimals.', '58% = 0.58 and 5⁄8 = 5 ÷ 8 = 0.625. Write 0.6 as 0.600.', 'Compare 0.580, 0.600 and 0.625.'], a: '58%, 0.6, 5⁄8' },
  'You see fractions, decimals and percents on sale signs, test scores, battery levels, sports statistics and nutrition labels.',
  'When a question mixes forms, put everything in ONE form before you compare. Decimals are usually quickest.',
  ['pct', 'ratio', 'rat'], [['125% as a decimal?', '1.25'], ['Challenge: 3⁄8 as a percent?', '37.5%']]);
X('ratio', tbl(['Blue cups', '2', '4', '6', '8'], [['White cups', '3', '6', '9', '12']]), 'A ratio table for the paint mix. Every column is the same ratio, 2 to 3.',
  { q: 'The ratio of boys to girls in a club is 3 to 5. There are 40 students in all. How many are girls?', steps: ['Add the parts: 3 + 5 = 8 equal parts in all.', 'Find one part: 40 ÷ 8 = 5 students.', 'Girls are 5 parts: 5 × 5.'], a: '25 girls' },
  'You use ratios in recipes, when you mix paint or juice, on map scales and in screen sizes.',
  'Check whether a ratio compares part to part or part to whole. "3 to 5" above is part to part; girls to all students is 5 to 8.',
  ['rate', 'fdp', 'pct'], [['Complete: 4:7 = ?:21', '12'], ['Challenge: Red to blue beads is 2:3 and there are 30 beads in all. How many are red?', '12']]);
X('rate', tbl(['Hours', '1', '2', '3', '4'], [['Miles', '50', '100', '150', '200']]), 'A unit rate of 50 miles per hour builds the whole table.',
  { q: 'A printer prints 90 pages in 4 minutes. At that rate, how many pages does it print in 10 minutes?', steps: ['Find the unit rate: 90 ÷ 4 = 22.5 pages each minute.', 'Multiply by the new time: 22.5 × 10.', 'Check: 10 minutes is 2.5 times as long as 4 minutes, and 90 × 2.5 = 225.'], a: '225 pages' },
  'Unit rates are everywhere: speed, price per ounce, pay per hour, heartbeats per minute and miles per gallon.',
  '"Better buy" questions want the unit price of each choice. Unit conversions use facts from the reference sheet, so know where to find them.',
  ['ratio', 'decmd', 'pct'], [['How many cups are in 3 quarts? (1 quart = 2 pints, 1 pint = 2 cups)', '12'], ['Challenge: 45 miles in 1.5 hours is what speed?', '30 miles per hour']]);
X('pct', P.bar, 'The jacket example. 25% is one of four equal parts of $40.',
  { q: 'A team won 60% of its games. It won 12 games. How many games did it play?', steps: ['12 is the part, 60% is the percent, and the whole is missing.', 'Whole = part ÷ percent: 12 ÷ 0.60.', '12 ÷ 0.6 = 120 ÷ 6 = 20. Check: 60% of 20 is 12.'], a: '20 games' },
  'You use percents with sales and coupons, tips, sales tax, test scores and survey results.',
  'First label the part, the whole and the percent. The whole usually comes right after the word "of."',
  ['fdp', 'ratio', 'multi'], [['What is 15% of 80?', '12'], ['Challenge: A $60 game is 20% off, then another $5 comes off. What is the final price?', '$43']]);
X('expr', tbl(['Words', 'Expression'], [['the sum of n and 8', 'n + 8'], ['6 less than n', 'n − 6'], ['the product of 4 and n', '4n'], ['n divided by 3', 'n ÷ 3'], ['twice n, increased by 5', '2n + 5']]), 'Turning words into symbols.',
  { q: 'A gym charges $20 to join plus $15 each month. Write an expression for the cost of m months, then find the cost of 6 months.', steps: ['The monthly part changes: 15 × m, or 15m.', 'The joining fee is added once: 15m + 20.', 'Put in m = 6: 15 × 6 + 20 = 90 + 20.'], a: 'The cost of m months is 15m + 20 dollars. For 6 months that is $110.' },
  'Expressions describe any cost with a fixed part and a part that grows: a phone plan, a taxi fare or saving the same amount each week.',
  'Know the vocabulary. In 15m + 20 the terms are 15m and 20, the coefficient is 15, and 20 is the constant.',
  ['equiv', 'eq', 'exp'], [['Evaluate x² + 1 when x = 4.', '17'], ['Challenge: Write an expression for the perimeter of a square with side length s.', '4s']]);
X('equiv', P.dist, 'An area model: a rectangle 2 tall and x + 4 wide has area 2x + 8.',
  { q: 'Are 4(2x + 1) − 3x and 5x + 4 equivalent?', steps: ['Distribute the 4: 8x + 4 − 3x.', 'Combine like terms: 8x − 3x = 5x.', 'Result: 5x + 4, which matches.'], a: 'Yes, they are equivalent.' },
  'You can work out a total in two ways. Three friends who each buy a $9 ticket and a $4 snack pay 3(9 + 4). That is the same as 3 × 9 + 3 × 4.',
  '"Select ALL the equivalent expressions" is common. Simplify each choice, and test with a number if you are unsure.',
  ['expr', 'eq', 'gcf'], [['5(2n − 1) = ?', '10n − 5'], ['Challenge: Factor 12x + 18y.', '6(2x + 3y)']]);
X('eq', tbl(['Left side', '', 'Right side'], [['x + 9', '=', '15'], ['x + 9 − 9', '=', '15 − 9'], ['x', '=', '6']]), 'Keeping the balance: the same step on both sides.',
  { q: 'Sam had some stickers. After giving away 14, he has 23 left. Write and solve an equation to find how many he started with.', steps: ['Let s be the starting number: s − 14 = 23.', 'Undo the subtraction by adding 14 to both sides.', 's = 23 + 14 = 37. Check: 37 − 14 = 23. ✓'], a: 'The equation is s − 14 = 23. Sam started with 37 stickers.' },
  'You can write an equation any time one number is unknown: a missing price, an age or how many more points you need.',
  'Many questions want the equation as well as the answer. Say in words what the variable stands for, then check by putting your answer back in.',
  ['expr', 'ineq', 'intmd'], [['0.5x = 9', 'x = 18'], ['Challenge: 2⁄3 x = 8', 'x = 12']]);
X('ineq', nl(44, 52, { ray: [48, 1, true], y: 40 }), 'h ≥ 48: a closed circle at 48 and everything to the right.',
  { q: 'Solve x + 5 < 12 and describe its graph.', steps: ['Solve it like an equation: subtract 5 from both sides.', 'x < 7.', 'Graph: open circle at 7, because 7 itself is not a solution, with the arrow pointing left.'], a: 'x < 7' },
  'Inequalities describe limits: speed limits, height limits on rides, spending limits and the minimum age or score for something.',
  'You may be asked to pick ALL the values that make an inequality true. Test each one, and take extra care with the boundary number.',
  ['eq', 'rat', 'expr'], [['Write an inequality: "You need more than 20 points."', 'p > 20'], ['Challenge: Solve 3x ≥ 12.', 'x ≥ 4']]);
X('coord', grid([[3, 5, '(3, 5)'], [3, -2, '(3, −2)'], [-4, 2, '(−4, 2)']]), 'The four quadrants. (3, 5) and (3, −2) are the points from the first example.',
  { q: 'A rectangle has corners at (−2, 1), (4, 1), (4, −3) and (−2, −3). What is its perimeter?', steps: ['Width: from x = −2 to x = 4 is 2 + 4 = 6 units.', 'Height: from y = −3 to y = 1 is 3 + 1 = 4 units.', 'Perimeter: 6 + 4 + 6 + 4.'], a: '20 units' },
  'Maps, video game screens, spreadsheets and seating charts all find things with two numbers.',
  'Reflections come up often. Across the x-axis, the sign of y changes. Across the y-axis, the sign of x changes.',
  ['rat', 'abs', 'area'], [['Reflect (2, −5) across the x-axis.', '(2, 5)'], ['Challenge: What is the area of the rectangle with corners (−2, 1), (4, 1), (4, −3) and (−2, −3)?', '24 square units']]);
X('area', P.tri, 'The height is the dashed line. It meets the base at a right angle.',
  { q: 'A room is a 10-foot by 8-foot rectangle with a 4-foot by 3-foot corner cut out. What is the area of the floor?', steps: ['Whole rectangle: 10 × 8 = 80 square feet.', 'Corner that is missing: 4 × 3 = 12 square feet.', 'Subtract: 80 − 12.'], a: '68 square feet' },
  'You find area when you buy carpet or tile, paint a wall or plan a garden bed.',
  'Pictures often show a slanted side length you do not need. Find the height that makes a right angle, and write square units.',
  ['coord', 'vol', 'expr'], [['Triangle: base 9, height 6. Area?', '27 square units'], ['Challenge: A parallelogram has an area of 48 and a base of 8. What is its height?', '6 units']]);
X('vol', P.box, 'The box from the first example. Three different faces can be seen, and each has a twin on the other side.',
  { q: 'A fish tank is 20 inches long, 10 inches wide and 12 inches tall. It is filled 3⁄4 full. What is the volume of the water?', steps: ['Whole tank: 20 × 10 × 12 = 2,400 cubic inches.', '3⁄4 of that: 2,400 ÷ 4 = 600, and 600 × 3 = 1,800.', 'Label with cubic units.'], a: '1,800 cubic inches' },
  'Volume tells how much a box, a tank or a pool holds. Surface area tells how much wrapping paper, paint or cardboard covers it.',
  'Edge lengths can be fractions, such as 2 1⁄2. A net (the solid unfolded flat) may be shown for surface area: find each face and add.',
  ['area', 'exp', 'frmd'], [['Volume of a box that is 2 1⁄2 by 4 by 2?', '20 cubic units'], ['Challenge: A cube has a volume of 27 cubic centimeters. How long is each edge?', '3 centimeters']]);
X('stats', nl(3, 10, { dots: [4, 6, 7, 9, 9], y: 52 }), 'The quiz scores as a dot plot. The mode, 9, is the tallest stack.',
  { q: 'Five test scores are 70, 75, 80, 85 and 30. Which describes the scores better, the mean or the median?', steps: ['Mean: 70 + 75 + 80 + 85 + 30 = 340, and 340 ÷ 5 = 68.', 'Median: in order, 30, 70, 75, 80, 85. The middle is 75.', 'The one low score, 30, pulls the mean below four of the five scores.'], a: 'The median, 75, describes the scores better, because the one low score of 30 pulls the mean down to 68.' },
  'You see these measures in grade averages, batting averages, typical house prices and average temperatures.',
  'Expect "which measure is best?" and "what happens to the mean if one more value is added?" An outlier moves the mean far more than the median.',
  ['plots', 'decmd', 'multi'], [['Mean of 10, 20, 30 and 40?', '25'], ['Challenge: Four scores have a mean of 8. Three of them are 6, 9 and 10. What is the fourth?', '7']]);
X('plots', nl(0, 18, { step: 2, box: [2, 5, 8, 11, 16] }), 'The box plot from the first example. The box holds the middle half of the data.',
  { q: 'Find the five numbers for a box plot of 3, 5, 6, 8, 9, 12, 14.', steps: ['The data are in order. The median is the middle value: 8.', 'Lower half: 3, 5, 6. Its middle is Q1 = 5.', 'Upper half: 9, 12, 14. Its middle is Q3 = 12.', 'Least is 3 and greatest is 14.'], a: 'Least 3, Q1 5, median 8, Q3 12 and greatest 14' },
  'Graphs let you compare two classes\' test scores, two cities\' temperatures or two teams\' points at a glance.',
  'Two box plots side by side is a favorite. Compare the medians for "which is higher," and the IQR or range for "which varies more."',
  ['stats', 'rat', 'fdp'], [['Least 4 and greatest 20. What is the range?', '16'], ['Challenge: What is the median of 2, 4, 6, 8, 10, 12?', '7']]);
})();
