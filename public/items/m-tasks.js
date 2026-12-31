/* Multi-step, two-part math tasks for full-length practice tests (Nick, 2026-12-20: full tests must be as rich as each
   state's own practice tests). Official practice tests are mostly longer story problems with several facts, many in two
   parts; these tasks follow that shape. Every task has a setup of several sentences, Part A (an in-between result or the
   plan) and Part B (the final answer), worth 2 points with 1 per part (app.js credit()). All contexts, numbers and
   wording are our own. ids g3k-, g4k-, ...; fixed seed so ids stay stable. Loaded after m-two.js.
   Self-check: OWL_BANK._mathTasks.bad must be []. */
{
const BANK = window.OWL_BANK;
let seed = 20261221;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const report = { added: {}, bad: [] }, out = {};
const fx = (x, d = 2) => { const s = (+x).toFixed(d); return s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s; };
const usd = x => '$' + (Number.isInteger(+(+x).toFixed(2)) ? fx(x) : (+x).toFixed(2));
const cm = n => Number(n).toLocaleString('en-US');
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
function part(id, stem, ch){
  const c = ch.map(String).filter((x, i, a) => a.indexOf(x) === i); if (c.length < 4 || c[0] !== String(ch[0])) report.bad.push(id + ': fewer than 4 different choices (' + ch.join(' | ') + ')');
  const o = c.map((_, j) => j); for (let j = o.length - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [o[j], o[k]] = [o[k], o[j]]; }
  return { type: 'mc', stem, choices: o.map(j => c[j]), answer: o.indexOf(0), fixed: true };
}
const N = {};
function T(g, code, diff, setup, A, B, why){
  const key = String(g), id = `g${g}k-${String(N[g] = (N[g] || 0) + 1).padStart(4, '0')}`, cat = catFor(key, `MA.${g}.${code}`);
  if (!cat){ report.bad.push(id + ': no category for ' + code); return; }
  if (!/^Step 1:/.test(why) || !/\nWhy /.test(why)) report.bad.push(id + ': explanation needs steps and a Why line');
  (out[key] = out[key] || []).push({ id, cat, align: { 'FL-BEST': `MA.${g}.${code}` }, diff, type: 'ebsr', points: 2,
    stem: setup + ' This question has two parts. Answer Part A, then Part B.', parts: [part(id + 'a', A[0], A[1]), part(id + 'b', B[0], B[1])], why });
}

/* ---------- Grade 3 ---------- */
[['library', 'visitors', 'Monday', 'Tuesday', 'Wednesday', 238, 195, 207, 800], ['nature center', 'visitors', 'Friday', 'Saturday', 'Sunday', 164, 289, 246, 900], ['school fair', 'tickets sold', 'Thursday', 'Friday', 'Saturday', 175, 268, 219, 750]].forEach(([pl, th, d1, d2, d3, a, b, c, G]) => { const s = a + b + c;
  T(3, 'AR.1.2', 3, `The ${pl} counted its ${th}. It counted ${a} on ${d1}, ${b} on ${d2} and ${c} on ${d3}. The goal for the three counts together is ${G}.`,
    [`What is the total for all three counts?`, [s, s - 100, s + 10, a + b]],
    [`How many more are needed to reach the goal of ${G}?`, [G - s, G - s + 100, G - a - b, s]],
    `Step 1: Add the three counts to find the total so far.\nStep 2: ${a} + ${b} = ${a + b}, and ${a + b} + ${c} = ${s}.\nStep 3: Subtract the total from the goal: ${G} − ${s} = ${G - s}.\nWhy subtract at the end? "How many more" asks for the gap between the goal and what is already counted.`); });
[['baker', 'muffins', 'trays', 6, 8, 12, 4, 'bags'], ['farmer', 'peaches', 'crates', 7, 9, 15, 6, 'baskets'], ['coach', 'tennis balls', 'buckets', 9, 6, 14, 8, 'tubes'], ['florist', 'roses', 'bunches', 8, 7, 16, 5, 'vases']].forEach(([who, th, gp, r, c, s, k, bag]) => { const m = r * c, left = m - s;
  T(3, 'AR.1.1', 3, `A ${who} has ${r} ${gp} with ${c} ${th} in each. The ${who} gives away ${s} ${th}. Then the ${who} puts the rest into ${bag}, with ${k} ${th} in each ${bag.replace(/s$/, '')}.`,
    [`How many ${th} did the ${who} have at the start?`, [m, r + c, m + r, m - c]],
    [`How many ${bag} does the ${who} fill?`, [left / k, Math.ceil(m / k) + 1, left, left / k - 2]],
    `Step 1: Equal groups mean multiply to find the starting amount.\nStep 2: ${r} × ${c} = ${m} ${th}.\nStep 3: Take away the ones given away: ${m} − ${s} = ${left}.\nStep 4: Share the rest in groups of ${k}: ${left} ÷ ${k} = ${left / k} ${bag}.\nWhy three steps? The story changes the amount three times: groups made, some given away, the rest packed.`); });
[[48, 6, 2, 'stickers', 'friends'], [56, 8, 3, 'marbles', 'cousins'], [63, 7, 4, 'trading cards', 'teammates'], [72, 9, 5, 'beads', 'classmates']].forEach(([Tt, n, g, th, fr]) => { const e = Tt / n;
  T(3, 'AR.2.3', 3, `${Tt} ${th} are shared equally among ${n} ${fr}. After sharing, each of the ${fr} gives ${g} of their ${th} to a younger child.`,
    [`Which equation can be used to find m, the number of ${th} each of the ${fr} gets at first?`, [`${n} × m = ${Tt}`, `${n} + m = ${Tt}`, `m − ${n} = ${Tt}`, `${Tt} × ${n} = m`]],
    [`How many ${th} does each of the ${fr} have after giving ${g} away?`, [e - g, e, e + g, Tt - n - g]],
    `Step 1: Sharing equally means ${n} equal groups make the whole amount.\nStep 2: ${n} × m = ${Tt}, so m = ${Tt} ÷ ${n} = ${e}.\nStep 3: Each one gives ${g} away: ${e} − ${g} = ${e - g}.\nWhy a multiplication equation? Division and multiplication are partners: ${n} groups of m make ${Tt}.`); });
[[9, 6, 4, 3, 'garden', 'feet'], [8, 7, 5, 2, 'patio', 'meters'], [10, 4, 6, 3, 'playroom floor', 'feet']].forEach(([L, W, l2, w2, th, u]) => { const a1 = L * W, a2 = l2 * w2;
  T(3, 'GR.2.4', 3, `A ${th} is made of two rectangles joined together. The large rectangle is ${L} ${u} long and ${W} ${u} wide. The small rectangle is ${l2} ${u} long and ${w2} ${u} wide. The rectangles do not overlap.`,
    [`What is the area of the large rectangle?`, [`${a1} square ${u}`, `${L + W} square ${u}`, `${2 * (L + W)} square ${u}`, `${a1 + L} square ${u}`]],
    [`What is the area of the whole ${th}?`, [`${a1 + a2} square ${u}`, `${a1 - a2} square ${u}`, `${a1 + l2 + w2} square ${u}`, `${L + W + l2 + w2} square ${u}`]],
    `Step 1: Find the area of each rectangle by multiplying its length by its width.\nStep 2: Large rectangle: ${L} × ${W} = ${a1} square ${u}.\nStep 3: Small rectangle: ${l2} × ${w2} = ${a2} square ${u}.\nStep 4: Add the two areas: ${a1} + ${a2} = ${a1 + a2} square ${u}.\nWhy add? The two rectangles do not overlap, so the whole area is the two parts together.`); });
[[24, 15, 4, 'yard', 'feet'], [32, 18, 3, 'dog park', 'meters'], [27, 16, 5, 'garden', 'feet']].forEach(([L, W, g, th, u]) => { const P = 2 * (L + W);
  T(3, 'GR.2.3', 3, `A rectangular ${th} is ${L} ${u} long and ${W} ${u} wide. A fence will go around the whole ${th}, except for a gate opening that is ${g} ${u} wide.`,
    [`What is the perimeter of the ${th}?`, [`${P} ${u}`, `${L + W} ${u}`, `${L * W} ${u}`, `${P + g} ${u}`]],
    [`How many ${u} of fence are needed?`, [`${P - g} ${u}`, `${P} ${u}`, `${L + W - g} ${u}`, `${P - 2 * g} ${u}`]],
    `Step 1: The perimeter is the distance around: add all four sides.\nStep 2: ${L} + ${W} + ${L} + ${W} = ${P} ${u}.\nStep 3: The gate opening needs no fence: ${P} − ${g} = ${P - g} ${u}.\nWhy not multiply ${L} × ${W}? That gives area, the space inside. A fence goes around the edge.`); });
[['3:15', 20, 35, '3:35', '4:10', '3:50', '4:00', '3:55', 'Soccer practice', 'warm-ups', 'drills'], ['9:40', 25, 30, '10:05', '10:35', '10:10', '10:25', '10:30', 'Art class', 'sketching', 'painting'], ['1:25', 15, 50, '1:40', '2:30', '2:15', '2:05', '1:75', 'Band practice', 'tuning', 'playing']].forEach(([t0, a, b, t1, t2, w1, w2, w3, ev, p1, p2]) => {
  T(3, 'M.2.1', 3, `${ev} starts at ${t0}. The first ${a} minutes are for ${p1}. After that, the ${p2} part lasts ${b} minutes, and then it is time to go home.`,
    [`At what time does the ${p2} part start?`, [t1, t0, w1, t2]],
    [`At what time does ${ev.toLowerCase()} end?`, [t2, t1, w2, w3]],
    `Step 1: Count forward from the start time by the minutes for the first part.\nStep 2: ${t0} plus ${a} minutes is ${t1}.\nStep 3: Count forward again: ${t1} plus ${b} minutes is ${t2}.\nWhy count in two jumps? Each part starts when the one before it ends. Remember that 60 minutes make a new hour.`); });
[[8, 3, 5, 'pizza', 'Ana', 'Ben'], [6, 2, 5, 'fruit bar', 'Kai', 'Lena'], [10, 7, 4, 'paper strip', 'Omar', 'Tess']].forEach(([d, a, b, th, n1, n2]) => { const big = a > b ? n1 : n2, sm = a > b ? n2 : n1, hi = Math.max(a, b), lo = Math.min(a, b);
  T(3, 'FR.2.1', 2, `${n1} and ${n2} each have a ${th} of the same size. Each ${th} is cut into ${d} equal pieces. ${n1} uses ${a} pieces and ${n2} uses ${b} pieces.`,
    [`Which statement is true?`, [`${big} used more, because ${hi}/${d} is greater than ${lo}/${d}.`, `${sm} used more, because ${lo}/${d} is greater than ${hi}/${d}.`, `They used the same amount, because both have ${d} equal pieces.`, `${sm} used more, because smaller numbers mean bigger pieces.`]],
    [`What fraction of ${n1}'s ${th} is left?`, [`${d - a}/${d}`, `${a}/${d}`, `${d - a}/${a}`, `${d}/${d - a}`]],
    `Step 1: Both ${th}s are cut into the same number of equal pieces, so the pieces are the same size. Compare how many pieces each used.\nStep 2: ${hi} pieces is more than ${lo} pieces, so ${hi}/${d} > ${lo}/${d}.\nStep 3: ${n1} started with ${d} pieces and used ${a}: ${d} − ${a} = ${d - a} pieces left, which is ${d - a}/${d}.\nWhy compare only the top numbers? When the bottom numbers match, the pieces are the same size, so more pieces means more.`); });
[['Zoo', 'Museum', 'Park', 'Farm', 14, 9, 6, 11, 'field trip'], ['Soccer', 'Tag', 'Kickball', 'Jump rope', 17, 8, 12, 5, 'recess game'], ['Apples', 'Grapes', 'Oranges', 'Pears', 13, 16, 7, 9, 'snack']].forEach(([c1, c2, c3, c4, a, b, c, d, th]) => { const tot = a + b + c + d, v = [a, b, c, d], hi = Math.max(...v), lo = Math.min(...v);
  T(3, 'DP.1.2', 2, `A class voted for a ${th}. The results were: ${c1}, ${a} votes; ${c2}, ${b} votes; ${c3}, ${c} votes; ${c4}, ${d} votes. Every student voted one time.`,
    [`How many students voted?`, [tot, tot - d, tot + 4, hi + lo]],
    [`How many more votes did the top choice get than the choice with the fewest votes?`, [hi - lo, hi, hi + lo, tot - hi]],
    `Step 1: Add the votes for all four choices to find how many students voted.\nStep 2: ${a} + ${b} + ${c} + ${d} = ${tot} students.\nStep 3: Find the greatest and the least number of votes, then subtract: ${hi} − ${lo} = ${hi - lo}.\nWhy subtract? "How many more" compares two amounts, and the difference is found by subtracting.`); });

/* ---------- Grade 4 ---------- */
[[4, 28, 6, 15, 'adult', 'child', 'museum'], [3, 36, 5, 18, 'adult', 'student', 'aquarium'], [2, 45, 7, 22, 'adult', 'youth', 'water park'], [5, 24, 4, 13, 'adult', 'child', 'science center']].forEach(([na, pa, nc, pc, ta, tc, pl]) => { const A = na * pa, C = nc * pc, tot = A + C, pay = Math.ceil(tot / 100) * 100;
  T(4, 'AR.1.1', 3, `A group goes to the ${pl}. The group buys ${na} ${ta} tickets for $${pa} each and ${nc} ${tc} tickets for $${pc} each. The group pays with $${pay}.`,
    [`What is the total cost of the tickets?`, [`$${tot}`, `$${A}`, `$${pa + pc}`, `$${tot + 10}`]],
    [`How much change does the group get back?`, [`$${pay - tot}`, `$${pay - A}`, `$${pay - tot + 10}`, `$${tot}`]],
    `Step 1: Find the cost of each kind of ticket by multiplying, then add the two costs.\nStep 2: ${na} × $${pa} = $${A} and ${nc} × $${pc} = $${C}.\nStep 3: $${A} + $${C} = $${tot}.\nStep 4: Change: $${pay} − $${tot} = $${pay - tot}.\nWhy multiply first? Each kind of ticket has its own price, so each group is counted on its own before adding.`); });
[[146, 8, 'muffins', 'boxes'], [221, 6, 'eggs', 'cartons'], [317, 9, 'crayons', 'packs'], [254, 7, 'bookmarks', 'bundles'], [190, 12, 'cupcakes', 'trays']].forEach(([Tt, g, th, bx]) => { const q = Math.floor(Tt / g), r = Tt % g;
  T(4, 'AR.1.1', 3, `A shop has ${Tt} ${th} to pack. Each of the ${bx} holds exactly ${g} ${th}. Only full ${bx} can be sold, and any ${th} left over are given away.`,
    [`How many full ${bx} can the shop sell?`, [q, q + 1, r, q - 1]],
    [`How many more ${th} would the shop need to fill one more of the ${bx}?`, [g - r, r, g, g + r]],
    `Step 1: Divide the total by the number in each of the ${bx} to see how many full ones there are and what is left over.\nStep 2: ${Tt} ÷ ${g} = ${q} with ${r} left over, because ${q} × ${g} = ${q * g}.\nStep 3: One more needs ${g}, and ${r} are already there: ${g} − ${r} = ${g - r} more.\nWhy not round up? Only full ${bx} can be sold, so the leftover ${th} do not make another one.`); });
[[3, 8, 7, 8, 2, 8, 'cup', 'flour', 'bread', 'muffins'], [5, 12, 11, 12, 7, 12, 'yard', 'ribbon', 'a bow', 'a banner'], [7, 10, 9, 10, 3, 10, 'mile', 'trail', 'the morning walk', 'the evening walk']].forEach(([a, d, b, d2, c, d3, u, th, u1, u2]) => { const s = a + b, left = s - c;
  const mx = x => { const W = Math.floor(x / d), R = x % d; return (W ? (R ? `${W} ${R}/${d}` : `${W}`) : `${R}/${d}`) + ' ' + u + (x > d ? 's' : ''); };
  T(4, 'FR.2.1', 3, `A plan calls for ${a}/${d} ${u} of ${th} for ${u1} and ${b}/${d} ${u} of ${th} for ${u2}. In the end, ${c}/${d} ${u} of the planned ${th} was not needed and was saved.`,
    [`How much ${th} was planned for ${u1} and ${u2} together?`, [mx(s), `${s}/${2 * d} ${u}`, mx(b - a), mx(s + 1)]],
    [`How much ${th} was really used?`, [mx(left), mx(s + c), `${left}/${2 * d} ${u}`, mx(left + 1)]],
    `Step 1: The pieces are all the same size (the bottom numbers match), so add the top numbers.\nStep 2: ${a}/${d} + ${b}/${d} = ${s}/${d}, which is ${mx(s)}.\nStep 3: Take away the part that was saved: ${s}/${d} − ${c}/${d} = ${left}/${d}${left >= d ? `, which is ${mx(left)}` : ` ${u}`}.\nWhy does the bottom number stay ${d}? It names the size of the pieces. Adding or subtracting changes how many pieces there are, not their size.`); });
[[12, 9, 3, 'garden', 'feet', 'fence'], [15, 8, 2, 'pool deck', 'meters', 'railing'], [14, 11, 4, 'chicken yard', 'feet', 'wire']].forEach(([L, W, c, th, u, f]) => { const P = 2 * (L + W), A = L * W;
  T(4, 'GR.2.1', 3, `A rectangular ${th} is ${L} ${u} long and ${W} ${u} wide. The owner wants to put ${f} around all four sides. The ${f} costs $${c} for each ${u.replace(/s$/, '').replace('feet', 'foot')}.`,
    [`What is the perimeter of the ${th}?`, [`${P} ${u}`, `${A} ${u}`, `${L + W} ${u}`, `${P + L} ${u}`]],
    [`What is the total cost of the ${f}?`, [`$${P * c}`, `$${A * c}`, `$${(L + W) * c}`, `$${P + c}`]],
    `Step 1: The ${f} goes around the edge, so find the perimeter: two lengths and two widths.\nStep 2: 2 × ${L} + 2 × ${W} = ${2 * L} + ${2 * W} = ${P} ${u}.\nStep 3: Each ${u.replace(/s$/, '').replace('feet', 'foot')} costs $${c}: ${P} × ${c} = $${P * c}.\nWhy perimeter and not area? Area (${L} × ${W} = ${A}) measures the ground inside. The ${f} only follows the outside edge.`); });
[[3.45, 2.8, 10, 'notebook', 'pen set'], [4.25, 1.9, 10, 'sandwich', 'juice'], [6.75, 2.4, 20, 'puzzle', 'sticker book'], [5.6, 3.15, 20, 'kite', 'ball']].forEach(([a, b, pay, i1, i2]) => { const s = +(a + b).toFixed(2), ch = +(pay - s).toFixed(2);
  T(4, 'NSO.2.6', 3, `Mia buys a ${i1} for ${usd(a)} and a ${i2} for ${usd(b)}. There is no tax. She pays with a $${pay} bill.`,
    [`What is the total cost of the two items?`, [usd(s), usd(s - 1), usd(+(a + b / 10).toFixed(2)), usd(s + 0.1)]],
    [`How much change does Mia get?`, [usd(ch), usd(ch + 1), usd(+(pay - a).toFixed(2)), usd(ch - 0.1)]],
    `Step 1: Line up the decimal points so dollars are under dollars and cents under cents, then add.\nStep 2: ${usd(a)} + ${usd(b)} = ${usd(s)}.\nStep 3: Subtract the total from the money paid: ${usd(pay)}.00 − ${usd(s)} = ${usd(ch)}.\nWhy line up the decimal points? It keeps each digit in its own place, so tenths are added to tenths and hundredths to hundredths.`); });
[[5, 2, 1, 46, 'multiply by 2, then add 1'], [3, 3, 2, 119, 'multiply by 3, then add 2'], [4, 2, 3, 53, 'multiply by 2, then add 3']].forEach(([s, m, a, bad, rule]) => { const t = [s]; for (let i = 0; i < 4; i++) t.push(t[i] * m + a);
  T(4, 'AR.3.2', 3, `A number pattern starts at ${t[0]}. The rule for getting each next term is "${rule}." So the second term is ${t[1]}. A student writes out the first five terms.`,
    [`What is the fourth term of the pattern?`, [t[3], t[2], t[3] + m, t[2] * m]],
    [`Which statement about the first five terms is true?`, [t.every(x => x % 2) ? 'Every term is an odd number.' : t.every(x => x % 2 === 0) ? 'Every term is an even number.' : 'The terms switch between odd and even numbers.', t.every(x => x % 2) ? 'Every term is an even number.' : 'Every term is an odd number.', `Every term is a multiple of ${m === 2 ? 4 : 6}.`, `Each term is ${t[1] - t[0]} more than the term before it.`]],
    `Step 1: Use the rule on each term to get the next one.\nStep 2: ${t[0]} → ${t[1]} → ${t[2]} → ${t[3]} → ${t[4]}.\nStep 3: The fourth term is ${t[3]}. Now look at all five terms for something they share.\nStep 4: ${t.join(', ')}: ${t.every(x => x % 2) ? 'each one is odd' : t.every(x => x % 2 === 0) ? 'each one is even' : 'they switch between odd and even'}.\nWhy check every term? A statement about a pattern is only true if it works for all the terms, not just the first two.`); });
[[1250, 3, 475, 'milliliters', 'liter', 'juice', 1000], [2400, 4, 850, 'grams', 'kilogram', 'flour', 1000], [1500, 5, 2250, 'milliliters', 'liter', 'water', 1000]].forEach(([per, n, used, su, bu, th, k]) => { const tot = per * n, left = tot - used;
  T(4, 'M.1.2', 3, `There are ${n} containers. Each one holds ${cm(per)} ${su} of ${th}. So far, ${cm(used)} ${su} have been used. (1 ${bu} = ${cm(k)} ${su})`,
    [`How many ${su} of ${th} were there at the start?`, [cm(tot), cm(per + n), cm(tot - per), cm(tot + used)]],
    [`About how much ${th} is left?`, [`between ${Math.floor(left / k)} and ${Math.floor(left / k) + 1} ${bu}s`, `between ${Math.floor(left / k) + 1} and ${Math.floor(left / k) + 2} ${bu}s`, `more than ${Math.floor(tot / k) + 1} ${bu}s`, `less than ${Math.max(1, Math.floor(left / k) - 1)} ${bu}${Math.floor(left / k) - 1 > 1 ? 's' : ''}`]],
    `Step 1: Multiply to find the starting amount in ${su}.\nStep 2: ${n} × ${cm(per)} = ${cm(tot)} ${su}.\nStep 3: Subtract what was used: ${cm(tot)} − ${cm(used)} = ${cm(left)} ${su}.\nStep 4: Every ${cm(k)} ${su} make 1 ${bu}, so ${cm(left)} ${su} is more than ${Math.floor(left / k)} and less than ${Math.floor(left / k) + 1} ${bu}s.\nWhy change units at the end? It is easier to work in one unit first, then compare with the larger unit.`); });
[[90, 35, 20], [180, 48, 65], [180, 27, 95]].forEach(([whole, a, b]) => { const t = whole - a - b;
  T(4, 'GR.1.3', 3, `A ${whole === 90 ? 'right angle (90°)' : 'straight angle (180°)'} is split into three smaller angles that do not overlap. The first angle measures ${a}°. The second angle measures ${b}°.`,
    [`What is the measure of the first two angles together?`, [`${a + b}°`, `${a + b + 10}°`, `${Math.abs(a - b)}°`, `${whole}°`]],
    [`What is the measure of the third angle?`, [`${t}°`, `${whole - a}°`, `${whole - b}°`, `${t + 10}°`]],
    `Step 1: Angles that do not overlap add up to the whole angle.\nStep 2: First two angles: ${a}° + ${b}° = ${a + b}°.\nStep 3: Third angle: ${whole}° − ${a + b}° = ${t}°.\nWhy subtract from ${whole}°? The three parts fill the whole angle exactly, so the missing part is what is left.`); });

/* ---------- Grade 5 ---------- */
[[132, 18, 12, 'boxes of pencils', 'shelves', 'A teacher'], [144, 16, 24, 'jars of paint', 'carts', 'An art teacher'], [108, 25, 15, 'library books', 'bookcases', 'A librarian']].forEach(([per, n, pk, th, sh, who]) => { const tot = per * n;
  T(5, 'NSO.2.1', 3, `${who} is storing ${th}. Each of the ${sh} holds ${per} ${th}, and there are ${n} ${sh}. After the ${sh} are full, the ${th} will be moved in loads of ${pk}.`,
    [`What is the greatest number of ${th} that fit on all ${n} ${sh}?`, [cm(tot), cm(per + n), cm(tot - per), cm(per * (n - 8) + per * 8 / 2 | 0)]],
    [`How many loads of ${pk} are needed to move all of them?`, [tot / pk, tot / pk - n, Math.round(per / pk) * 2, tot / pk + pk].map(x => fx(x))],
    `Step 1: Multiply the number on each of the ${sh} by the number of ${sh}.\nStep 2: ${per} × ${n} = ${cm(tot)}.\nStep 3: Divide by the size of one load: ${cm(tot)} ÷ ${pk} = ${tot / pk} loads.\nWhy multiply, then divide? First the equal groups are put together into one total, then that total is split into loads.`); });
[[2, 75, 55, 'tree', 'grew', 'meters', 'centimeters', 100], [3, 850, 925, 'runner', 'ran', 'kilometers', 'meters', 1000], [5, 1250, 1900, 'tank', 'was filled with', 'liters', 'milliliters', 1000]].forEach(([Tt, a, b, th, verb, bu, su, k]) => { const left = Tt * k - a - b;
  T(5, 'M.1.1', 3, `A ${th} ${verb} a total of ${Tt} ${bu} in three stages. The first stage was ${cm(a)} ${su}. The second stage was ${cm(b)} ${su}.`,
    [`What is the total for all three stages, in ${su}?`, [cm(Tt * k), cm(Tt * k / 10), cm(Tt + a + b), cm(Tt * k * 10)]],
    [`How much was the third stage, in ${bu}?`, [fx(left / k, 3), fx((a + b) / k, 3), fx(left / k * 10, 2), fx(left / k + 1, 3)]],
    `Step 1: Put everything in the same unit. There are ${cm(k)} ${su} in 1 ${bu.replace(/s$/, '')}.\nStep 2: ${Tt} ${bu} = ${cm(Tt * k)} ${su}.\nStep 3: Subtract the first two stages: ${cm(Tt * k)} − ${cm(a)} − ${cm(b)} = ${cm(left)} ${su}.\nStep 4: Change back: ${cm(left)} ÷ ${cm(k)} = ${fx(left / k, 3)} ${bu}.\nWhy change units first? Amounts can only be added or subtracted when they are measured in the same unit.`); });
[[3, 4, 2, 3, 6, 'cup', 'trail mix', 'oats', 'raisins', 'A camp'], [5, 6, 1, 4, 8, 'pound', 'potting mix', 'soil', 'sand', 'A garden club'], [2, 5, 1, 2, 5, 'liter', 'punch', 'juice', 'soda water', 'A school party']].forEach(([a, b, c, d, n, u, th, p1, p2, who]) => { const g = (x, y) => y ? g(y, x % y) : x, num = a * d + c * b, den = b * d, k = g(num, den), sn = num / k, sd = den / k, tn = sn * n, k2 = g(tn, sd), fn = tn / k2, fd = sd / k2;
  const mx = (p, q) => { const W = Math.floor(p / q), R = p % q; return (R ? (W ? `${W} ${R}/${q}` : `${R}/${q}`) : `${W}`) + ' ' + u + (p > q ? 's' : ''); };
  T(5, 'FR.2.1', 3, `One batch of ${th} uses ${a}/${b} ${u} of ${p1} and ${c}/${d} ${u} of ${p2}. ${who} needs ${n} batches.`,
    [`How much ${p1} and ${p2} together are in one batch?`, [mx(sn, sd), `${a + c}/${b + d} ${u}`, mx(a * d + c * b, b + d), mx(sn + sd, sd)]],
    [`How much ${p1} and ${p2} together are needed for ${n} batches?`, [mx(fn, fd), mx(sn * n, sd * n), mx(fn + fd, fd), mx((a + c) * n, b + d)]],
    `Step 1: To add fractions with different bottom numbers, rename them with a common denominator.\nStep 2: ${a}/${b} = ${a * d}/${den} and ${c}/${d} = ${c * b}/${den}, so the sum is ${num}/${den}${k > 1 ? ` = ${sn}/${sd}` : ''}${sn > sd ? `, which is ${mx(sn, sd)}` : ` ${u}`}.\nStep 3: ${n} batches means ${n} groups of ${sn}/${sd}. The pieces stay the same size, so multiply only the top number: ${n} × ${sn}/${sd} = ${tn}/${sd}.\nStep 4: Write it in simplest form: ${tn}/${sd} = ${mx(fn, fd)}.\nStep 5: Check: ${mx(sn * n, sd * n)} cannot be right, because it is equal to ${sn}/${sd}, the amount in just one batch.\nWhy a common denominator? Pieces with different bottom numbers are different sizes. Renaming makes all the pieces the same size so they can be counted together.`); });
[[12.5, 4, 1.75, 'ribbon', 'meters'], [18.6, 5, 2.45, 'rope', 'meters'], [9.6, 3, 1.85, 'wire', 'feet']].forEach(([Tt, n, cut, th, u]) => { const each = +(Tt / n).toFixed(3), left = +(each - cut).toFixed(3);
  T(5, 'NSO.2.5', 3, `A roll of ${th} is ${Tt} ${u} long. It is cut into ${n} equal pieces. Then ${cut} ${u} are trimmed from one of the pieces.`,
    [`How long is each of the ${n} equal pieces?`, [fx(each, 3), fx(each * 10, 2), fx(Tt - n, 2), fx(each + 1, 3)].map(x => `${x} ${u}`)],
    [`How long is that piece after it is trimmed?`, [fx(left, 3), fx(each + cut, 3), fx(left + 1, 3), fx(Tt - cut, 3)].map(x => `${x} ${u}`)],
    `Step 1: Divide the whole length by the number of equal pieces.\nStep 2: ${Tt} ÷ ${n} = ${fx(each, 3)} ${u}.\nStep 3: Subtract the trimmed part, lining up the decimal points: ${fx(each, 3)} − ${cut} = ${fx(left, 3)} ${u}.\nWhy line up decimal points? So tenths are subtracted from tenths and hundredths from hundredths.`); });
[[8, 5, 3, 2, 'aquarium', 'inches'], [12, 6, 4, 3, 'planter box', 'feet'], [10, 7, 5, 4, 'storage bin', 'inches']].forEach(([L, W, H, f, th, u]) => { const V = L * W * H, fill = L * W * f;
  T(5, 'GR.3.2', 3, `A rectangular ${th} is ${L} ${u} long, ${W} ${u} wide and ${H} ${u} tall. It is filled to a height of ${f} ${u}.`,
    [`What is the volume of the whole ${th}?`, [`${V} cubic ${u}`, `${L + W + H} cubic ${u}`, `${L * W} cubic ${u}`, `${V / 2} cubic ${u}`]],
    [`How much more can be added before the ${th} is full?`, [`${V - fill} cubic ${u}`, `${fill} cubic ${u}`, `${V} cubic ${u}`, `${(H - f) * L} cubic ${u}`]],
    `Step 1: Volume of a rectangular prism = length × width × height.\nStep 2: Whole ${th}: ${L} × ${W} × ${H} = ${V} cubic ${u}.\nStep 3: Filled part: ${L} × ${W} × ${f} = ${fill} cubic ${u}.\nStep 4: Space left: ${V} − ${fill} = ${V - fill} cubic ${u}.\nWhy subtract volumes? The empty space is the whole box minus the part that is already filled.`); });
[[4, 6, 3, 2, 'savings'], [5, 8, 2, 4, 'points'], [3, 9, 4, 5, 'pages']].forEach(([a, b, c, d, th]) => { const v = a * (b + c) - d, w1 = a * b + c - d, w2 = a * (b + c - d), w3 = a * b + a * c + d;
  T(5, 'AR.2.1', 3, `Jo writes this description: "Add ${b} and ${c}. Multiply the sum by ${a}. Then subtract ${d}."`,
    [`Which expression matches Jo's description?`, [`${a} × (${b} + ${c}) − ${d}`, `${a} × ${b} + ${c} − ${d}`, `${a} × (${b} + ${c} − ${d})`, `(${b} + ${c}) − ${d} × ${a}`]],
    [`What is the value of the expression that matches?`, [v, w1, w2, w3]],
    `Step 1: Parentheses show what to do first. The sum must be found before multiplying.\nStep 2: ${b} + ${c} = ${b + c}.\nStep 3: ${a} × ${b + c} = ${a * (b + c)}.\nStep 4: ${a * (b + c)} − ${d} = ${v}.\nWhy are parentheses needed? Without them, the multiplication would be done before the addition and the value would change.`); });
[[3, 2, 6, 5, 'east', 'north'], [4, 1, 9, 7, 'east', 'north'], [2, 3, 8, 6, 'east', 'north']].forEach(([x1, y1, x2, y2]) => {
  T(5, 'GR.4.2', 3, `On a map drawn on a coordinate plane, each unit is 1 block. The library is at (${x1}, ${y1}). The park is at (${x2}, ${y1}). The school is at (${x2}, ${y2}).`,
    [`How many blocks is it from the library to the park?`, [x2 - x1, x2 + x1, x2 - x1 + 1, x2]],
    [`Sam walks from the library to the park and then to the school. How many blocks does Sam walk?`, [x2 - x1 + y2 - y1, x2 + y2, (x2 - x1) * (y2 - y1), x2 - x1 + y2]],
    `Step 1: The library and the park have the same y-coordinate, so the distance is the difference of the x-coordinates.\nStep 2: ${x2} − ${x1} = ${x2 - x1} blocks.\nStep 3: The park and the school have the same x-coordinate: ${y2} − ${y1} = ${y2 - y1} blocks.\nStep 4: ${x2 - x1} + ${y2 - y1} = ${x2 - x1 + y2 - y1} blocks in all.\nWhy subtract coordinates? Points on the same line across or up differ in only one coordinate, and that difference is the distance.`); });
[[[2.5, 3, 3.5, 3, 4, 2.5, 2.5], 'inches of rain', 'weeks'], [[1.5, 2, 1.5, 2.5, 2, 1.5, 3], 'miles walked', 'days'], [[4.5, 5, 4, 5, 5.5, 5, 6], 'pounds of tomatoes picked', 'weeks']].forEach(([v, th, per]) => { const tot = v.reduce((a, b) => a + b, 0), hi = Math.max(...v), lo = Math.min(...v), mean = tot / v.length;
  T(5, 'DP.1.2', 3, `A student recorded ${th} for ${v.length} ${per}: ${v.join(', ')}. The student wants to describe the data with two numbers.`,
    [`What is the range of the data (greatest minus least)?`, [fx(hi - lo), fx(hi), fx(hi + lo), fx(tot)]],
    [`What is the mean of the data?`, [fx(mean), fx(mean + 0.5), fx(tot), fx(hi)]],
    `Step 1: Find the greatest and the least values in the list.\nStep 2: Greatest ${hi}, least ${lo}: ${hi} − ${lo} = ${fx(hi - lo)}.\nStep 3: For the mean, add all ${v.length} values: ${v.join(' + ')} = ${fx(tot)}.\nStep 4: Divide by how many values there are: ${fx(tot)} ÷ ${v.length} = ${fx(mean)}.\nWhy two numbers? The range tells how spread out the data are. The mean tells what each value would be if the total were shared equally.`); });

/* ---------- Grade 6 ---------- */
[[3, 4.5, 7, 'pounds of apples', 'pound'], [5, 8.75, 12, 'notebooks', 'notebook'], [4, 10.6, 9, 'gallons of paint', 'gallon'], [6, 15.9, 10, 'tickets', 'ticket']].forEach(([n, cost, m, th, u]) => { const r = +(cost / n).toFixed(3), tot = +(r * m).toFixed(2);
  T(6, 'AR.3.2', 3, `A store sells ${n} ${th} for ${usd(cost)}. The price for each ${u} stays the same no matter how many are bought. A customer wants to buy ${m} ${u}s.`,
    [`What is the unit rate?`, [`${usd(r)} per ${u}`, `${usd(cost)} per ${u}`, `${usd(+(n / cost).toFixed(2))} per ${u}`, `${usd(r + 1)} per ${u}`]],
    [`How much do ${m} ${u}s cost?`, [usd(tot), usd(+(cost * m).toFixed(2)), usd(+(cost + m).toFixed(2)), usd(+(tot - r).toFixed(2))]],
    `Step 1: A unit rate is the cost for 1. Divide the cost by the number bought.\nStep 2: ${usd(cost)} ÷ ${n} = ${usd(r)} per ${u}.\nStep 3: Multiply the unit rate by ${m}: ${m} × ${usd(r)} = ${usd(tot)}.\nWhy find the unit rate first? Once the cost of 1 is known, the cost of any amount is one multiplication away.`); });
[[40, 25, 6, 'jacket'], [60, 15, 8, 'pair of shoes'], [80, 30, 5, 'backpack'], [120, 20, 7, 'bike helmet']].forEach(([p, d, t, th]) => { const off = p * d / 100, sale = p - off, tax = +(sale * t / 100).toFixed(2), fin = +(sale + tax).toFixed(2);
  T(6, 'AR.3.4', 3, `A ${th} has a regular price of $${p}. It is on sale for ${d}% off. Sales tax of ${t}% is then added to the sale price.`,
    [`What is the sale price before tax?`, [usd(sale), usd(off), usd(p - d), usd(p + off)]],
    [`What is the final price with tax?`, [usd(fin), usd(+(sale + t).toFixed(2)), usd(+(p * (1 + t / 100)).toFixed(2)), usd(+(sale - tax).toFixed(2))]],
    `Step 1: Find the amount of the discount, then subtract it from the regular price.\nStep 2: ${d}% of $${p} = ${d / 100} × ${p} = ${usd(off)}, so the sale price is $${p} − ${usd(off)} = ${usd(sale)}.\nStep 3: Tax: ${t}% of ${usd(sale)} = ${usd(tax)}.\nStep 4: Final price: ${usd(sale)} + ${usd(tax)} = ${usd(fin)}.\nWhy is tax figured on the sale price? Tax is charged on what the buyer actually pays for the item, after the discount.`); });
[[-8, 5, 3, 'At 6 a.m.', 'noon', '9 p.m.', '°F'], [-12, 9, 6, 'On Monday', 'Tuesday', 'Wednesday', '°C'], [-5, 11, 14, 'At sunrise', 'mid-afternoon', 'midnight', '°F']].forEach(([s, up, dn, w0, w1, w2, u]) => { const a = s + up, b = a - dn;
  T(6, 'NSO.4.1', 3, `${w0} the temperature was ${s}${u}. By ${w1} it had risen ${up} degrees. By ${w2} it had dropped ${dn} degrees from the ${w1} temperature.`,
    [`What was the temperature ${/day$/.test(w1) ? 'on' : 'at'} ${w1}?`, [`${a}${u}`, `${s - up}${u}`, `${-a || 1}${u}`, `${up - s}${u}`]],
    [`What was the temperature ${/day$/.test(w2) ? 'on' : 'at'} ${w2}?`, [`${b}${u}`, `${a + dn}${u}`, `${-b || 2}${u}`, `${s - dn}${u}`]],
    `Step 1: A rise means add and a drop means subtract. Start at the first temperature.\nStep 2: ${s} + ${up} = ${a}.\nStep 3: ${a} − ${dn} = ${b}.\nWhy picture a number line? Rising moves right (up) and dropping moves left (down), which helps keep the signs straight when crossing zero.`); });
[[12, 3.5, 47, 'a membership fee', 'each class', 'classes', 'A community center'], [25, 4, 61, 'a sign-up fee', 'each lesson', 'lessons', 'A swim school'], [8, 2.25, 35, 'a delivery fee', 'each plant', 'plants', 'A garden shop']].forEach(([fee, per, tot, f, e, th, who]) => { const n = (tot - fee) / per;
  T(6, 'AR.2.3', 3, `${who} charges ${usd(fee)} as ${f} plus ${usd(per)} for ${e}. Ana paid a total of ${usd(tot)}. Let n stand for the number of ${th}.`,
    [`Which equation models the situation?`, [`${per}n + ${fee} = ${tot}`, `${fee}n + ${per} = ${tot}`, `${per}n − ${fee} = ${tot}`, `${per + fee}n = ${tot}`]],
    [`How many ${th} did Ana pay for?`, [n, +(tot / per).toFixed(0), n + fee, +((tot + fee) / per).toFixed(0)].map(x => fx(x, 1))],
    `Step 1: The fee is paid once. The other cost is multiplied by the number of ${th}.\nStep 2: ${per}n + ${fee} = ${tot}.\nStep 3: Subtract the fee from both sides: ${per}n = ${tot - fee}.\nStep 4: Divide both sides by ${per}: n = ${n}.\nWhy undo the fee first? The equation was built by multiplying and then adding, so it is solved by undoing those in reverse order.`); });
[[14, 9, 6, 'garden', 'feet'], [20, 12, 8, 'sail', 'meters'], [18, 10, 5, 'banner', 'inches']].forEach(([b, h, w, th, u]) => { const tri = b * h / 2, rect = b * w;
  T(6, 'GR.2.2', 3, `A ${th} is shaped like a rectangle with a triangle on top. The rectangle is ${b} ${u} wide and ${w} ${u} tall. The triangle has a base of ${b} ${u} and a height of ${h} ${u}.`,
    [`What is the area of the triangle?`, [`${tri} square ${u}`, `${b * h} square ${u}`, `${b + h} square ${u}`, `${tri / 2} square ${u}`]],
    [`What is the area of the whole ${th}?`, [`${tri + rect} square ${u}`, `${b * h + rect} square ${u}`, `${rect} square ${u}`, `${tri + b + w} square ${u}`]],
    `Step 1: Area of a triangle = 1/2 × base × height. Area of a rectangle = base × height.\nStep 2: Triangle: 1/2 × ${b} × ${h} = ${tri} square ${u}.\nStep 3: Rectangle: ${b} × ${w} = ${rect} square ${u}.\nStep 4: Whole shape: ${tri} + ${rect} = ${tri + rect} square ${u}.\nWhy half? A triangle is half of a rectangle with the same base and height.`); });
[[[12, 15, 9, 18, 11], 'points scored', 'games', 19], [[42, 38, 45, 35, 40], 'minutes of reading', 'days', 52], [[7, 9, 6, 10, 8], 'laps swum', 'practices', 14]].forEach(([v, th, per, nx]) => { const s = v.reduce((a, b) => a + b, 0), m = s / v.length, m2 = (s + nx) / (v.length + 1);
  T(6, 'DP.1.2', 3, `A student recorded ${th} for ${v.length} ${per}: ${v.join(', ')}. For the next one, the number was ${nx}.`,
    [`What is the mean for the first ${v.length} ${per}?`, [fx(m), fx(m + 1), fx([...v].sort((a, b) => a - b)[2] === m ? m - 1 : [...v].sort((a, b) => a - b)[2]), fx(s)]],
    [`What is the mean after the next one is included?`, [fx(m2), fx((m + nx) / 2), fx(m), fx(m2 + 1)]],
    `Step 1: The mean is the total divided by how many values there are.\nStep 2: ${v.join(' + ')} = ${s}, and ${s} ÷ ${v.length} = ${fx(m)}.\nStep 3: New total: ${s} + ${nx} = ${s + nx}. Now there are ${v.length + 1} values: ${s + nx} ÷ ${v.length + 1} = ${fx(m2)}.\nWhy not average ${fx(m)} and ${nx}? The old mean stands for ${v.length} values, so it has to count ${v.length} times, not once.`); });
[[7, 8, 1, 4, 'cup', 'flour', 'batch', 'batches', 'A baker'], [3, 4, 2, 5, 'mile', 'trail', 'lap', 'laps', 'A park'], [5, 6, 1, 3, 'yard', 'fabric', 'pillow', 'pillows', 'A sewing club']].forEach(([a, b, c, d, u, th, per, pers, who]) => { const g = (x, y) => y ? g(y, x % y) : x, qn = a * d, qd = b * c, k = g(qn, qd), n1 = qn / k, d1 = qd / k;
  const mx = (p, q) => { const W = Math.floor(p / q), R = p % q; return R ? (W ? `${W} ${R}/${q}` : `${R}/${q}`) : `${W}`; };
  T(6, 'NSO.2.2', 3, `${who} has ${a}/${b} ${u} of ${th}. Each ${per} uses ${c}/${d} ${u}. A worker wants to know how many ${pers} that is, counting any part of a ${per}.`,
    [`Which expression gives the number of ${pers}?`, [`${a}/${b} ÷ ${c}/${d}`, `${a}/${b} × ${c}/${d}`, `${c}/${d} ÷ ${a}/${b}`, `${a}/${b} − ${c}/${d}`]],
    [`What is the value of that expression?`, [mx(n1, d1), mx(a * c, b * d), mx(d1, n1), mx(n1 + d1, d1)]],
    `Step 1: "How many groups of ${c}/${d} fit in ${a}/${b}?" is a division question.\nStep 2: To divide by a fraction, multiply by its reciprocal: ${a}/${b} × ${d}/${c} = ${qn}/${qd}.\nStep 3: Write it in simplest form: ${qn}/${qd} = ${mx(n1, d1)}.\nWhy multiply by the reciprocal? Dividing by ${c}/${d} asks how many ${c}/${d}-size pieces fit, which is the same as multiplying by ${d}/${c}.`); });

/* ---------- Grade 7 ---------- */
[[45, 20, 8, 'restaurant meal', 'tip'], [64, 15, 6.5, 'haircut and style', 'tip'], [80, 18, 7, 'catering order', 'service charge']].forEach(([p, tp, tx, th, nm]) => { const tip = +(p * tp / 100).toFixed(2), tax = +(p * tx / 100).toFixed(2), tot = +(p + tip + tax).toFixed(2);
  T(7, 'AR.3.1', 3, `The price of a ${th} is $${p}. A ${nm} of ${tp}% and sales tax of ${tx}% are each figured on the $${p} price and then added to it.`,
    [`How much is the ${nm}?`, [usd(tip), usd(tax), usd(tp), usd(+(tip / 10).toFixed(2))]],
    [`What is the total amount paid?`, [usd(tot), usd(+(p + tip).toFixed(2)), usd(+(p + tp + tx).toFixed(2)), usd(+(p * (1 + tp / 100) * (1 + tx / 100) + 1).toFixed(2))]],
    `Step 1: Change each percent to a decimal and multiply by the price.\nStep 2: ${nm[0].toUpperCase() + nm.slice(1)}: ${tp / 100} × ${p} = ${usd(tip)}.\nStep 3: Tax: ${tx / 100} × ${p} = ${usd(tax)}.\nStep 4: Total: $${p} + ${usd(tip)} + ${usd(tax)} = ${usd(tot)}.\nWhy the same base? The problem says both percents are figured on the $${p} price, so both are multiplied by ${p}.`); });
[[250, 310, 'students', 'A school had'], [80, 68, 'dollars', 'A pair of headphones cost'], [1200, 1380, 'visitors', 'A museum had'], [50, 36, 'minutes', 'A bus ride took']].forEach(([a, b, u, th]) => { const ch = b - a, pct = Math.abs(ch) / a * 100, up = ch > 0;
  T(7, 'AR.3.1', 3, `${th} ${cm(a)} ${u} last year. This year the number is ${cm(b)} ${u}. A report needs to give the percent change.`,
    [`What is the amount of change?`, [`${up ? 'an increase' : 'a decrease'} of ${cm(Math.abs(ch))} ${u}`, `${up ? 'a decrease' : 'an increase'} of ${cm(Math.abs(ch))} ${u}`, `${up ? 'an increase' : 'a decrease'} of ${cm(a + b)} ${u}`, `no change`]],
    [`What is the percent change?`, [`${fx(pct, 1)}% ${up ? 'increase' : 'decrease'}`, `${fx(Math.abs(ch) / b * 100, 1)}% ${up ? 'increase' : 'decrease'}`, `${fx(Math.abs(ch), 1)}% ${up ? 'increase' : 'decrease'}`, `${fx(pct, 1)}% ${up ? 'decrease' : 'increase'}`]],
    `Step 1: Subtract to find the amount of change, and notice whether the number went up or down.\nStep 2: ${cm(b)} − ${cm(a)} = ${cm(ch)}.\nStep 3: Percent change = amount of change ÷ ORIGINAL amount: ${cm(Math.abs(ch))} ÷ ${cm(a)} = ${fx(pct / 100, 3)}.\nStep 4: ${fx(pct / 100, 3)} = ${fx(pct, 1)}%.\nWhy divide by the original? Percent change compares the change with where the number started, not where it ended.`); });
[[3, 4, 2, 5, 5, 'recipe', 'rice', 'water', 'cup'], [2, 3, 1, 2, 4, 'trail mix', 'nuts', 'raisins', 'cup'], [5, 8, 1, 4, 6, 'paint mix', 'blue paint', 'white paint', 'quart']].forEach(([a, b, c, d, n, th, x, y, u]) => { const g = (p, q) => q ? g(q, p % q) : p, un = a * d, ud = b * c, k = g(un, ud), u1 = un / k, u2 = ud / k, tn = u1 * n, k2 = g(tn, u2);
  const mx = (p, q) => { const W = Math.floor(p / q), R = p % q; return (R ? (W ? `${W} ${R}/${q}` : `${R}/${q}`) : `${W}`) + ' ' + u + (p > q ? 's' : ''); };
  T(7, 'AR.4.4', 3, `A ${th} uses ${a}/${b} ${u} of ${x} for every ${c}/${d} ${u} of ${y}. The relationship is proportional. A cook plans to use ${n} ${u}s of ${y}.`,
    [`How much ${x} is used for each 1 ${u} of ${y}?`, [mx(u1, u2), mx(u2, u1), mx(a * c, b * d), mx(u1 + u2, u2)]],
    [`How much ${x} is needed for ${n} ${u}s of ${y}?`, [mx(tn / k2, u2 / k2), mx(u2 * n, u1), mx(a * n, b), mx(tn / k2 + u2 / k2, u2 / k2)]],
    `Step 1: A unit rate compares to 1. Divide the first amount by the second.\nStep 2: ${a}/${b} ÷ ${c}/${d} = ${a}/${b} × ${d}/${c} = ${un}/${ud} = ${mx(u1, u2)}.\nStep 3: Multiply the unit rate by ${n}: ${n} × ${u1}/${u2} = ${mx(tn / k2, u2 / k2)}.\nWhy divide the fractions? The unit rate answers "how much for 1?", and dividing by ${c}/${d} scales ${c}/${d} up to 1.`); });
[[15, 4, 63, 'a base fee', 'each hour', 'hours', 'A bike shop'], [20, 6.5, 85, 'a setup fee', 'each guest', 'guests', 'A party room'], [9, 2.5, 44, 'a flat fee', 'each mile', 'miles', 'A shuttle']].forEach(([fee, per, bud, f, e, u, who]) => { const n = (bud - fee) / per;
  T(7, 'AR.2.1', 3, `${who} charges ${usd(fee)} as ${f} plus ${usd(per)} for ${e}. Dana can spend at most ${usd(bud)}. Let x stand for the number of ${u}.`,
    [`Which inequality models the situation?`, [`${per}x + ${fee} ≤ ${bud}`, `${per}x + ${fee} ≥ ${bud}`, `${fee}x + ${per} ≤ ${bud}`, `${per}x − ${fee} ≤ ${bud}`]],
    [`What is the greatest number of ${u} Dana can pay for?`, [n, n + 1, Math.floor(bud / per), Math.floor((bud + fee) / per)].map(x => fx(x, 1))],
    `Step 1: "At most" means less than or equal to. The fee is added once and the other cost is multiplied by x.\nStep 2: ${per}x + ${fee} ≤ ${bud}.\nStep 3: Subtract ${fee}: ${per}x ≤ ${bud - fee}.\nStep 4: Divide by ${per}: x ≤ ${n}, so the greatest number is ${n}.\nWhy ≤ and not ≥? Dana's cost has to stay at or below the money she has.`); });
[[7, 22, 'fountain', 'feet'], [14, 22, 'garden', 'meters'], [21, 22, 'stage', 'feet']].forEach(([r, _, th, u]) => { const C = 2 * 22 * r / 7, A = 22 * r * r / 7;
  T(7, 'GR.1.4', 3, `A circular ${th} has a radius of ${r} ${u}. A border will go around its edge, and a cover will be made for the whole inside. Use 22/7 for π.`,
    [`What is the circumference of the ${th}?`, [`${C} ${u}`, `${C / 2} ${u}`, `${A} ${u}`, `${C * 2} ${u}`]],
    [`What is the area of the ${th}?`, [`${A} square ${u}`, `${C} square ${u}`, `${A * 4} square ${u}`, `${A / r * 2 + r} square ${u}`]],
    `Step 1: Circumference = 2 × π × radius. Area = π × radius × radius.\nStep 2: Circumference: 2 × 22/7 × ${r} = ${C} ${u}.\nStep 3: Area: 22/7 × ${r} × ${r} = ${A} square ${u}.\nWhy two formulas? The border follows the distance around (circumference). The cover fills the space inside (area).`); });
[[4, 6, 10, 'red', 'blue', 'green', 'marbles'], [5, 3, 12, 'cherry', 'lemon', 'mint', 'candies'], [6, 2, 8, 'striped', 'plain', 'dotted', 'socks']].forEach(([a, b, c, n1, n2, n3, th]) => { const tot = a + b + c, g = (p, q) => q ? g(q, p % q) : p, fr = (p, q) => { const k = g(p, q); return `${p / k}/${q / k}`; }, trials = tot * 5;
  T(7, 'DP.2.3', 3, `A bag holds ${a} ${n1}, ${b} ${n2} and ${c} ${n3} ${th}. One is picked without looking, its kind is recorded, and it is put back. This is done ${trials} times.`,
    [`What is the probability of picking one that is ${n1}?`, [fr(a, tot), fr(a, b + c), fr(b + c, tot), fr(a + 1, tot + 1)]],
    [`About how many of the ${trials} picks should be ${n1}?`, [a * 5, a, trials - a * 5, a * 5 + tot]],
    `Step 1: Probability = number of favorable outcomes ÷ total number of outcomes.\nStep 2: There are ${a} ${n1} out of ${tot} in all: ${a}/${tot} = ${fr(a, tot)}.\nStep 3: Multiply the probability by the number of picks: ${fr(a, tot)} × ${trials} = ${a * 5}.\nWhy "about"? Probability predicts what happens in the long run. Real results are usually close to, but not exactly, the predicted number.`); });
[[-3.5, 2.25, 4, 'A diver', 'meters'], [-6.4, 1.8, 3, 'A submarine', 'meters'], [-12.5, 4.5, 2, 'A mine cart', 'feet']].forEach(([s, up, n, who, u]) => { const a = +(s + up).toFixed(2), b = +(a * n).toFixed(2);
  T(7, 'NSO.2.2', 3, `${who} is at ${s} ${u} compared with the surface and then rises ${up} ${u}. A second marker is placed ${n} times as far below the surface as the new position.`,
    [`What is the new position compared with the surface?`, [`${a} ${u}`, `${+(s - up).toFixed(2)} ${u}`, `${-a} ${u}`, `${+(up - s).toFixed(2)} ${u}`]],
    [`What is the position of the second marker?`, [`${b} ${u}`, `${-b} ${u}`, `${+(a + n).toFixed(2)} ${u}`, `${+(s * n).toFixed(2)} ${u}`]],
    `Step 1: Rising means adding a positive number to the starting position.\nStep 2: ${s} + ${up} = ${a}.\nStep 3: Multiply by ${n}: ${n} × (${a}) = ${b}.\nWhy is the answer still negative? A positive number times a negative number is negative, and the marker is below the surface.`); });

/* ---------- Grade 8 ---------- */
[[25, 15, 6, 'A gym', 'a joining fee', 'each month', 'months'], [40, 12.5, 8, 'A phone plan', 'a starting fee', 'each month', 'months'], [18, 7, 9, 'A kayak rental', 'a deposit', 'each hour', 'hours'], [60, 22, 5, 'A music school', 'a sign-up fee', 'each lesson', 'lessons']].forEach(([b, m, x, who, f, e, u]) => { const y = b + m * x;
  T(8, 'AR.3.2', 3, `${who} charges ${usd(b)} as ${f} and ${usd(m)} for ${e}. Let x be the number of ${u} and y be the total cost in dollars.`,
    [`Which equation models the total cost?`, [`y = ${m}x + ${b}`, `y = ${b}x + ${m}`, `y = ${m}x − ${b}`, `y = ${fx(m + b)}x`]],
    [`What is the total cost for ${x} ${u}?`, [usd(y), usd(b * x + m), usd(m * x), usd(y + m)]],
    `Step 1: In y = mx + b, the rate of change m is the cost that repeats, and b is the starting amount.\nStep 2: The repeating cost is ${usd(m)} and the one-time amount is ${usd(b)}: y = ${m}x + ${b}.\nStep 3: Put ${x} in for x: ${m} × ${x} + ${b} = ${fx(m * x)} + ${b} = ${fx(y)}.\nWhy is the fee not multiplied by x? It is paid only once, so it is the starting value, not the rate.`); });
[[2, 5, 6, 17], [1, 9, 4, 3], [3, 2, 7, 14], [1, 6, 5, -2]].forEach(([x1, y1, x2, y2]) => { const m = (y2 - y1) / (x2 - x1), b = y1 - m * x1, s = v => v < 0 ? `− ${-v}` : `+ ${v}`;
  T(8, 'AR.3.2', 3, `A line passes through the points (${x1}, ${y1}) and (${x2}, ${y2}). A student wants to write the equation of the line in slope-intercept form.`,
    [`What is the slope of the line?`, [fx(m), fx(-m), fx((x2 - x1) / (y2 - y1), 2), fx(m + 1)]],
    [`What is the equation of the line?`, [`y = ${fx(m)}x ${s(b)}`, `y = ${fx(m)}x ${s(y1)}`, `y = ${fx(-m)}x ${s(b)}`, `y = ${fx(b)}x ${s(m)}`]],
    `Step 1: Slope = change in y ÷ change in x.\nStep 2: (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${x2 - x1} = ${fx(m)}.\nStep 3: Use one point in y = mx + b: ${y1} = ${fx(m)} × ${x1} + b, so b = ${fx(b)}.\nStep 4: The equation is y = ${fx(m)}x ${s(b)}.\nWhy use a point to find b? The slope fixes the steepness, and the point fixes where the line sits on the graph.`); });
[[9, 12, 'ladder', 'feet'], [8, 15, 'ramp', 'feet'], [12, 16, 'zip line', 'meters'], [5, 12, 'wire', 'meters']].forEach(([a, b, th, u]) => { const c = Math.sqrt(a * a + b * b);
  T(8, 'GR.1.1', 3, `A ${th} runs from the top of a ${a}-${u.replace(/s$/, '').replace('feet', 'foot')} wall to a point on the ground ${b} ${u} from the bottom of the wall. The wall and the ground form a right angle.`,
    [`Which equation can be used to find c, the length of the ${th}?`, [`${a}² + ${b}² = c²`, `${a} + ${b} = c`, `${b}² − ${a}² = c²`, `${a}² + c² = ${b}²`]],
    [`How long is the ${th}?`, [`${c} ${u}`, `${a + b} ${u}`, `${a * a + b * b} ${u}`, `${fx(Math.sqrt(b * b - a * a), 1)} ${u}`]],
    `Step 1: In a right triangle, leg² + leg² = hypotenuse². The ${th} is the side across from the right angle.\nStep 2: ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}.\nStep 3: c = √${a * a + b * b} = ${c} ${u}.\nWhy not just add ${a} and ${b}? The ${th} cuts across the corner, so it is shorter than walking down the wall and along the ground.`); });
[[5, 0, 3, 20, 4], [6, 0, 2, 30, 5], [7, 0, 4, 19, 3], [5, 0, 2, 26, 7]].forEach(([a, b, c, d, x]) => { const rhs = c * x + d, lhsB = rhs - a * x, sol = x;
  T(8, 'AR.2.1', 3, `A student solves the equation ${a}x + ${lhsB} = ${c}x + ${d} and writes each step on a new line so a partner can follow the work.`,
    [`Which equation could be the student's next step?`, [`${a - c}x + ${lhsB} = ${d}`, `${a + c}x + ${lhsB} = ${d}`, `${a - c}x = ${d + lhsB}`, `${a}x = ${c}x + ${d + lhsB}`]],
    [`What is the solution?`, [`x = ${sol}`, `x = ${-sol}`, `x = ${sol + 2}`, `x = ${fx((d + lhsB) / (a - c), 2)}`]],
    `Step 1: Get the x terms on one side by subtracting ${c}x from both sides.\nStep 2: ${a - c}x + ${lhsB} = ${d}.\nStep 3: Subtract ${lhsB} from both sides: ${a - c}x = ${d - lhsB}.\nStep 4: Divide both sides by ${a - c}: x = ${sol}.\nWhy do the same thing to both sides? An equation is like a balance. It stays true only if both sides change in the same way.`); });
[[3.2, 4, 2, 7, 'bacteria in a dish', 'a second dish'], [4.5, 5, 3, 8, 'grains of sand in a jar', 'a sandbox'], [1.6, 3, 5, 6, 'ants in one colony', 'a whole forest']].forEach(([a, e1, k, e2, th, th2]) => { const prod = a * k, sci = prod >= 10 ? [prod / 10, e2 + 1] : [prod, e2];
  T(8, 'NSO.1.4', 3, `There are about ${a} × 10${sup(e1)} ${th}. Another count, for ${th2}, is ${k} × 10${sup(e2 - e1)} times as large.`,
    [`Which expression gives the second count?`, [`(${a} × ${k}) × 10${sup(e2)}`, `(${a} + ${k}) × 10${sup(e2)}`, `(${a} × ${k}) × 10${sup(e1 * (e2 - e1))}`, `(${a} × ${k}) × 10${sup(Math.abs(e1 - (e2 - e1)) || 1)}`]],
    [`What is the second count in scientific notation?`, [`${fx(sci[0], 3)} × 10${sup(sci[1])}`, `${fx(prod, 3)} × 10${sup(e2 + (prod >= 10 ? 0 : 1))}`, `${fx(sci[0], 3)} × 10${sup(sci[1] - 2)}`, `${fx(a + k, 3)} × 10${sup(e2)}`]],
    `Step 1: To multiply numbers in scientific notation, multiply the first factors and add the exponents of 10.\nStep 2: ${a} × ${k} = ${fx(prod, 3)}, and 10${sup(e1)} × 10${sup(e2 - e1)} = 10${sup(e2)}.\nStep 3: ${fx(prod, 3)} × 10${sup(e2)}${prod >= 10 ? ` = ${fx(sci[0], 3)} × 10${sup(sci[1])}, because the first factor must be at least 1 and less than 10` : ' is already in scientific notation, because the first factor is at least 1 and less than 10'}.\nWhy add exponents? 10${sup(e1)} is ${e1} factors of 10 and 10${sup(e2 - e1)} is ${e2 - e1} more, so ${e2} factors of 10 are multiplied in all.`); });
[[2, 3, 4, 2, 11], [3, 2, 5, 2, 13], [2, 5, 6, 3, 15]].forEach(([m1, b1, x, m2d, _]) => { const y = m1 * x + b1, m2 = m1 + m2d, b2 = y - m2 * x, s = v => v < 0 ? `− ${-v}` : `+ ${v}`;
  T(8, 'AR.4.1', 3, `Two plans are modeled by the equations y = ${m1}x ${s(b1)} and y = ${m2}x ${s(b2)}, where x is the number of weeks and y is the amount saved in dollars.`,
    [`For what value of x do the two plans have the same amount?`, [`x = ${x}`, `x = ${x + 1}`, `x = ${y}`, `x = ${x + 3}`]],
    [`What is the amount saved at that time?`, [`$${y}`, `$${y + m1}`, `$${x}`, `$${m2 * x}`]],
    `Step 1: The plans are equal where the two expressions for y are equal.\nStep 2: ${m1}x ${s(b1)} = ${m2}x ${s(b2)}. Subtract ${m1}x from both sides: ${b1} = ${m2 - m1}x ${s(b2)}.\nStep 3: ${b1 - b2} = ${m2 - m1}x, so x = ${x}.\nStep 4: Put x = ${x} into either equation: ${m1} × ${x} ${s(b1)} = ${y}.\nWhy does either equation work? At the solution the two lines cross, so both give the same y-value there.`); });
[[6, 10, 'can', 'centimeters'], [4, 9, 'water tank', 'feet'], [5, 12, 'candle', 'centimeters']].forEach(([r, h, th, u]) => { const V = r * r * h;
  T(8, 'GR.1.2', 3, `A ${th} is shaped like a cylinder with a radius of ${r} ${u} and a height of ${h} ${u}. A second ${th} has the same height but a radius twice as long. Leave answers in terms of π.`,
    [`What is the volume of the first ${th}?`, [`${V}π cubic ${u}`, `${2 * r * h}π cubic ${u}`, `${r * h}π cubic ${u}`, `${V * 2}π cubic ${u}`]],
    [`How does the volume of the second ${th} compare with the first?`, ['It is 4 times as large.', 'It is 2 times as large.', 'It is 8 times as large.', 'It is the same.']],
    `Step 1: Volume of a cylinder = π × radius² × height.\nStep 2: π × ${r}² × ${h} = π × ${r * r} × ${h} = ${V}π cubic ${u}.\nStep 3: Double the radius: π × ${2 * r}² × ${h} = ${4 * V}π, and ${4 * V} ÷ ${V} = 4.\nWhy 4 times and not 2? The radius is squared in the formula, so doubling it multiplies the volume by 2 × 2.`);
  const it = out['8'][out['8'].length - 1]; it.gap = 'volcs'; it.align = { 'FL-BEST': 'MA.8.GR.9.2', CCSS: '8.G.C.9' }; });   // Common Core states only: they stood under the Pythagorean theorem before (2026-12-31)

for (const key of Object.keys(out)){ const have = new Set(BANK[key].items.map(x => x.id)); const add = out[key].filter(x => !have.has(x.id)); BANK[key].items.push(...add); report.added[key] = add.length; }
if (report.bad.length) console.warn('m-tasks.js:', report.bad);
Object.defineProperty(BANK, '_mathTasks', { value: report, enumerable: false });
}
