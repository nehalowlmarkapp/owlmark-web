/* Owlmark Grades 6-8 math: richer, real-world, multi-step questions for the topics that were mostly bare
   calculations. Added 2026-12-16 after Nick asked for classwork-level rigor ("too simplistic and basic").
   Uses the gen68-core.js helpers (seeded, every answer computed). Every story and number is original Owlmark
   content. Ids are renamed to g6r-/g7r-/g8r- so the app treats them as story questions.
   Explanation lines teach each step; line 1 never states the final answer, so the hint shows only step 1. */
{
const { add, ri, rnz, pick, pickN, coin, gcd, lcm, fix, N, P, D, $, fr, NAMES, cap } = window.OWL_G68;
const nm = () => pick(NAMES), two = () => pickN(NAMES, 2);
const sum = a => a.reduce((x, y) => x + y, 0);

/* ======================= Grade 6 ======================= */
if (window.OWL_BANK['6']){ const g = '6', U = 'nso', A = 'ar', G = 'gdp';
  // Integers: add and subtract in context (two steps)
  add(g, U, 'MA.6.NSO.4.1', 2, 'rx-temp', 8, () => { const t0 = -ri(3, 12), up = ri(10, 25), dn = ri(8, 20), r = t0 + up - dn, c = pick(['Fargo', 'Duluth', 'a mountain town', 'Bismarck']);
    return { s: `At 6 a.m. in ${c}, the temperature was ${N(t0)}°F. By noon it had risen ${up}°F. By midnight it had fallen ${dn}°F from the noon temperature. What was the temperature at midnight?`, a: r, f: x => N(x) + '°F', d: [t0 + up + dn, -t0 + up - dn, t0 - up + dn, t0 + up], neg: true, noTop: true,
      w: `Rising means add, falling means subtract. Start with the noon temperature: ${N(t0)} + ${up}.\n${N(t0)} + ${up} = ${N(t0 + up)}°F at noon.\nThen ${N(t0 + up)} − ${dn} = ${N(r)}°F at midnight.\nWhy: each change starts from the temperature before it.` }; });
  add(g, U, 'MA.6.NSO.4.1', 2, 'rx-dive', 8, () => { const d0 = ri(20, 60), up = ri(5, 15), dn = ri(10, 30), r = -d0 + up - dn;
    return { s: `A diver is ${d0} feet below sea level. She swims up ${up} feet to look at a reef, then dives down ${dn} feet to the sand. What is her final position, compared with sea level?`, a: r, d: [-d0 - up + dn, d0 + up - dn, -d0 + up + dn, -(d0 + up + dn)], neg: true, noTop: true, f: x => `${N(x)} feet`,
      w: `Use negative numbers for below sea level: start at ${N(-d0)}.\nSwimming up adds: ${N(-d0)} + ${up} = ${N(-d0 + up)}.\nDiving down subtracts: ${N(-d0 + up)} − ${dn} = ${N(r)}.\nSo she ends ${Math.abs(r)} feet below sea level, which is ${N(r)} feet.` }; });
  add(g, U, 'MA.6.NSO.4.1', 3, 'rx-bank', 8, () => { const b0 = ri(15, 60), sp = ri(40, 90), dep = ri(20, 70), r = b0 - sp + dep, n = nm();
    return { s: `${n}'s lunch account has $${b0}. ${n} buys lunches that cost $${sp} in all, so the account goes below zero. Then a parent deposits $${dep}. What is the balance now?`, a: r, d: [b0 + sp - dep, -b0 + sp + dep, b0 - sp - dep, sp - b0], neg: true, noTop: true, f: x => $(x),
      w: `Spending subtracts from the balance: ${b0} − ${sp}.\n${b0} − ${sp} = ${N(b0 - sp)} dollars (a negative balance means money is owed).\nThe deposit adds: ${N(b0 - sp)} + ${dep} = ${N(r)}, so the balance is ${$(r)}.` }; });
  // Integers: multiply and divide in context
  add(g, U, 'MA.6.NSO.4.2', 2, 'rx-sub', 8, () => { const m = ri(3, 9) * 5, t = ri(4, 9);
    return { s: `A submarine starts at the surface and goes down ${m} meters every minute. Which integer shows its position after ${t} minutes?`, a: -m * t, d: [m * t, -m - t, -(m * t - m)], neg: true, noTop: true, f: x => `${N(x)} m`,
      w: `Going down is negative, so each minute changes the position by ${N(-m)} meters.\nThere are ${t} equal changes: ${t} × (${N(-m)}).\nA positive times a negative is negative: ${t} × (${N(-m)}) = ${N(-m * t)} meters.` }; });
  add(g, U, 'MA.6.NSO.4.2', 3, 'rx-avg', 8, () => { const h = ri(4, 8), per = ri(2, 6), tot = h * per;
    return { s: `During a cold front, the temperature dropped ${tot}°F over ${h} hours. It dropped the same amount each hour. Which integer shows the change in temperature each hour?`, a: -per, d: [per, -tot, -(per + 1), -h], neg: true, noTop: true, f: x => `${N(x)}°F`,
      w: `A drop is a negative change: the total change is ${N(-tot)}°F.\nSplit it into ${h} equal parts: ${N(-tot)} ÷ ${h}.\nA negative divided by a positive is negative: ${N(-tot)} ÷ ${h} = ${N(-per)}°F each hour.` }; });
  // Fractions: multiply and divide in context
  add(g, U, 'MA.6.NSO.2.2', 2, 'rx-trail', 8, () => { const w = ri(2, 6), q = pick([2, 3, 4]), dd = pick([4, 6, 8]), tot = w * dd + q, size = fr(1, dd);
    if (q >= dd || gcd(q, dd) !== 1) return null;
    return { s: `${nm()} has ${w} ${q}/${dd} cups of trail mix. Each snack bag holds ${size} cup. How many full snack bags can be filled?`, a: tot, entry: true, u: 'bags',
      w: `Dividing by a fraction asks "how many ${size}s fit in ${w} ${q}/${dd}?"\nChange the mixed number to an improper fraction: ${w} ${q}/${dd} = ${tot}/${dd}.\n${tot}/${dd} ÷ 1/${dd} = ${tot}/${dd} × ${dd}/1 = ${tot} bags.` }; });
  add(g, U, 'MA.6.NSO.2.2', 3, 'rx-ribbon', 8, () => { const pd = pick([3, 4]), pn = pd - 1, k = ri(5, 12), tot = pn * k, whole = Math.floor(tot / pd), rem = tot % pd;
    if (!rem) return null; const who = nm();
    return { s: `A roll of ribbon is ${whole} ${rem}/${pd} yards long. ${who} cuts it into pieces that are each ${pn}/${pd} yard long. How many pieces does ${who} get?`, a: k, entry: true, u: 'pieces',
      w: `Find how many ${pn}/${pd}s fit in ${whole} ${rem}/${pd}: divide.\nImproper fraction: ${whole} ${rem}/${pd} = ${tot}/${pd}.\n${tot}/${pd} ÷ ${pn}/${pd} = ${tot}/${pd} × ${pd}/${pn} = ${tot}/${pn} = ${k} pieces.` }; });
  add(g, U, 'MA.6.NSO.2.2', 2, 'rx-recipe', 8, () => { const c = pick([[2, 3], [3, 4], [1, 2], [3, 8], [5, 6]]), m = pick([3, 4, 6]), n = c[0] * m, d = c[1];
    return { s: `A muffin recipe uses ${c[0]}/${c[1]} cup of milk. ${nm()} makes ${m} batches for a bake sale. How many cups of milk are needed? (Give the answer as a mixed number or whole number.)`, a: fr(n, d), d: [fr(c[0] + m, c[1]), fr(c[0], c[1] * m), fr(n + d, d), fr(n, d * 2)].filter(x => x !== fr(n, d)),
      w: `Equal batches: multiply ${m} × ${c[0]}/${c[1]}.\n${m} × ${c[0]}/${c[1]} = ${n}/${d}.\nSimplify: ${n}/${d} = ${fr(n, d)} cups.` }; });
  // Decimals: multiply and divide in context
  add(g, U, 'MA.6.NSO.2.1', 2, 'rx-gas', 8, () => { const p = ri(289, 459) / 100, gal = ri(85, 160) / 10, c = fix(Math.round(p * gal * 100) / 100);
    return { s: `Gas costs $${p.toFixed(2)} per gallon. ${nm()}'s family buys ${gal} gallons. How much do they pay, rounded to the nearest cent?`, a: c, f: x => $(x), d: [fix(p + gal), fix(c * 10), fix(Math.round(p * Math.floor(gal) * 100) / 100), fix(c / 10)],
      w: `Total cost = price per gallon × number of gallons: ${p.toFixed(2)} × ${gal}.\nMultiply as whole numbers: ${Math.round(p * 100)} × ${Math.round(gal * 10)} = ${Math.round(p * 100) * Math.round(gal * 10)}, then place 3 decimal places: ${(p * gal).toFixed(3)}.\nRound to the nearest cent: ${$(c)}.` }; });
  add(g, U, 'MA.6.NSO.2.1', 3, 'rx-rice', 8, () => { const por = pick([0.15, 0.25, 0.12, 0.2, 0.35]), k = ri(12, 40), tot = fix(por * k);
    return { s: `A food bank has ${tot} kilograms of rice. Volunteers pack it into bags of ${por} kilogram each. How many bags can they fill?`, a: k, entry: true, u: 'bags',
      w: `Equal bags: divide ${tot} ÷ ${por}.\nMove both decimal points ${por * 100 % 10 ? 2 : 2} places to make the divisor a whole number: ${fix(tot * 100)} ÷ ${fix(por * 100)}.\n${fix(tot * 100)} ÷ ${fix(por * 100)} = ${k} bags.` }; });
  // Exponents in context
  add(g, U, 'MA.6.NSO.3.3', 2, 'rx-chain', 8, () => { const b = pick([2, 3, 4, 5]), r = ri(3, b === 2 ? 7 : 4);
    return { s: `A school news text goes out in rounds. In round 1, ${b} students get it. In each new round, every student who just got it sends it to ${b} new students. How many new students get it in round ${r}?`, a: b ** r, d: [b * r, b ** (r - 1), b ** r + b, r ** b].filter(x => x !== b ** r), entry: false,
      w: `Each round multiplies by ${b}, so round ${r} is ${b} multiplied by itself ${r} times: ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[r]}.\n${Array(r).fill(b).join(' × ')} = ${b ** r}.\nBe careful: ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[r]} is not ${b} × ${r}.` }; });
  add(g, U, 'MA.6.NSO.3.3', 3, 'rx-cube', 8, () => { const s = ri(3, 9), k = ri(2, 4);
    return { s: `A shipping box is a cube with edges ${s} inches long. A store stacks ${k} of these boxes. Which expression gives the total volume, and what is it?`, a: `${k} × ${s}³ = ${N(k * s ** 3)} in³`, d: [`${k} × ${s}² = ${N(k * s * s)} in³`, `${k * s}³ = ${N((k * s) ** 3)} in³`, `${k} × ${s} × 3 = ${N(k * s * 3)} in³`],
      w: `The volume of one cube is edge × edge × edge = ${s}³.\n${s}³ = ${s} × ${s} × ${s} = ${s ** 3} cubic inches.\n${k} boxes: ${k} × ${s ** 3} = ${N(k * s ** 3)} in³.` }; });
  // Fractions, decimals, percents: compare in context
  add(g, U, 'MA.6.NSO.3.5', 3, 'rx-shots', 8, () => { const ps = two(), a = ri(14, 19), n1 = 20, b2 = pick([[3, 4], [4, 5], [7, 10], [5, 8]]), p3 = ri(60, 90), dec = ri(55, 92) / 100;
    const vals = [[`${ps[0]}: ${a} of ${n1} shots`, a / n1], [`${ps[1]}: ${b2[0]}/${b2[1]} of shots`, b2[0] / b2[1]], [`Jo: ${p3}% of shots`, p3 / 100], [`Cy: ${dec} of shots`, dec]];
    if (new Set(vals.map(v => v[1])).size < 4) return null; const best = vals.slice().sort((x, y) => y[1] - x[1])[0];
    return { s: 'Four players tracked their basketball shots. Who made the greatest part of their shots?', a: best[0], d: vals.filter(v => v !== best).map(v => v[0]),
      w: `Change every amount to a percent so they can be compared.\n${vals.map(v => `${v[0].split(':')[0]}: ${D(v[1] * 100, 1)}%`).join(', ')}.\nThe greatest is ${best[0].split(':')[0]} with ${D(best[1] * 100, 1)}%.` }; });
  // Percent problems
  add(g, A, 'MA.6.AR.3.4', 2, 'rx-sale', 8, () => { const p = ri(4, 16) * 5, pc = pick([10, 20, 25, 30, 40]), off = p * pc / 100;
    return { s: `A jacket costs $${p}. It is on sale for ${pc}% off. What is the sale price?`, a: p - off, f: x => $(x), d: [off, p - pc, p + off, p * (1 - pc / 1000)],
      w: `Find the discount first: ${pc}% of $${p} = ${pc / 100} × ${p}.\n${pc / 100} × ${p} = ${$(off)} off.\nSale price: ${$(p)} − ${$(off)} = ${$(p - off)}.` }; });
  add(g, A, 'MA.6.AR.3.4', 3, 'rx-part', 8, () => { const pc = pick([20, 25, 30, 40, 60, 75]), whole = ri(4, 16) * 10, part = whole * pc / 100;
    if (!Number.isInteger(part)) return null;
    return { s: `${part} students at a school play an instrument. That is ${pc}% of all the students. How many students go to the school?`, a: whole, entry: true, u: 'students',
      w: `${pc}% means ${pc} out of every 100, so ${part} is ${pc}% of the whole.\nFind 1%: ${part} ÷ ${pc} = ${D(part / pc, 3)}.\nFind 100%: ${D(part / pc, 3)} × 100 = ${whole} students.` }; });
  // Expressions from stories
  add(g, A, 'MA.6.AR.1.1', 2, 'rx-tix', 8, () => { const t = ri(6, 15), pk = ri(5, 12), n = ri(3, 8);
    return { s: `Museum tickets cost $${t} per person, and parking is $${pk} per car. A family of n people comes in one car. Which expression gives their total cost, and what is it when n = ${n}?`, a: `${t}n + ${pk}; $${t * n + pk}`, d: [`${t + pk}n; $${(t + pk) * n}`, `${pk}n + ${t}; $${pk * n + t}`, `${t}n + ${pk}; $${t * (n + pk)}`],
      w: `The ticket cost depends on how many people: ${t} × n = ${t}n. Parking is paid once: + ${pk}.\nExpression: ${t}n + ${pk}.\nWhen n = ${n}: ${t} × ${n} + ${pk} = ${t * n} + ${pk} = $${t * n + pk}.` }; });
  // One-step equations from stories
  add(g, A, 'MA.6.AR.2.3', 2, 'rx-left', 8, () => { const sp = ri(12, 45), left = ri(15, 60), n = nm();
    return { s: `${n} spent $${sp} at a book fair and has $${left} left. Which equation can be used to find m, the money ${n} had at the start, and what is m?`, a: `m − ${sp} = ${left}; m = ${sp + left}`, d: [`m + ${sp} = ${left}; m = ${left - sp}`, `${sp} − m = ${left}; m = ${sp - left}`, `m − ${sp} = ${left}; m = ${left - sp}`].map(x => x.replace(/= -(\d+)$/, '= −$1')),
      w: `Start amount minus what was spent equals what is left: m − ${sp} = ${left}.\nUndo subtracting ${sp} by adding ${sp} to both sides.\nm = ${left} + ${sp} = ${sp + left}. Check: ${sp + left} − ${sp} = ${left}.` }; });
  add(g, A, 'MA.6.AR.2.3', 3, 'rx-rows', 8, () => { const per = ri(6, 14), r = ri(5, 12), tot = per * r;
    return { s: `A garden has ${tot} tomato plants in equal rows of ${per}. The equation ${per}r = ${tot} models the garden. How many rows, r, are there?`, a: r, entry: true, u: 'rows',
      w: `${per}r means ${per} times the number of rows.\nUndo multiplying by ${per}: divide both sides by ${per}.\nr = ${tot} ÷ ${per} = ${r} rows.` }; });
  // Inequalities from stories
  add(g, A, 'MA.6.AR.1.2', 2, 'rx-ride', 8, () => { const h = pick([42, 44, 48, 52, 54]), ride = pick(['roller coaster', 'water slide', 'go-kart track', 'zip line']), more = coin();
    return more ? { s: `To go on the ${ride}, a rider must be at least ${h} inches tall. Which inequality shows the heights, h, that are allowed?`, a: `h ≥ ${h}`, d: [`h > ${h}`, `h ≤ ${h}`, `h < ${h}`],
      w: `"At least ${h}" means ${h} or more, so ${h} itself is allowed.\nThat needs "greater than or equal to": ≥.\nh ≥ ${h}.` }
      : { s: `Children ${h - 40} years old or younger get in free. Which inequality shows the ages, a, that get in free?`, a: `a ≤ ${h - 40}`, d: [`a < ${h - 40}`, `a ≥ ${h - 40}`, `a > ${h - 40}`],
      w: `"${h - 40} or younger" includes ${h - 40} and every age below it.\nThat needs "less than or equal to": ≤.\na ≤ ${h - 40}.` }; });
  // Area: composite, subtract a hole
  add(g, G, 'MA.6.GR.2.1', 3, 'rx-wall', 8, () => { const L = ri(10, 16), H = ri(8, 10), wl = ri(2, 4), wh = ri(3, 5), cans = 0;
    return { s: `${nm()} is painting a wall that is ${L} feet long and ${H} feet tall. The wall has a window that is ${wl} feet wide and ${wh} feet tall, which will not be painted. How many square feet will be painted?`, a: L * H - wl * wh, entry: true, u: 'square feet',
      w: `Area of a rectangle = length × width. Find the whole wall first: ${L} × ${H}.\n${L} × ${H} = ${L * H} square feet. Window: ${wl} × ${wh} = ${wl * wh} square feet.\nSubtract the window: ${L * H} − ${wl * wh} = ${L * H - wl * wh} square feet.` }; });
  add(g, G, 'MA.6.GR.2.1', 2, 'rx-sail', 8, () => { const b = ri(3, 9) * 2, h = ri(6, 15), k = ri(2, 4);
    return { s: `A sailboat has ${k} matching triangle-shaped sails. Each sail has a base of ${b} feet and a height of ${h} feet. How many square feet of sail cloth do all ${k} sails use?`, a: k * b * h / 2, entry: true, u: 'square feet',
      w: `Area of a triangle = ½ × base × height.\nOne sail: ½ × ${b} × ${h} = ${b * h / 2} square feet.\n${k} sails: ${k} × ${b * h / 2} = ${k * b * h / 2} square feet.` }; });
  // Volume with fractional edges
  add(g, G, 'MA.6.GR.2.3', 3, 'rx-box', 8, () => { const l = ri(4, 8) + .5, w = ri(2, 4), h = ri(2, 5) + .5, v = fix(l * w * h);
    return { s: `A garden planter is a rectangular prism ${l} feet long, ${w} feet wide and ${h} feet deep. How many cubic feet of soil fill it to the top?`, a: v, entry: true, u: 'cubic feet',
      w: `Volume of a rectangular prism = length × width × height.\nMultiply two edges first: ${l} × ${w} = ${fix(l * w)}.\nThen × ${h}: ${fix(l * w)} × ${h} = ${v} cubic feet.` }; });
  // Mean: missing score
  add(g, G, 'MA.6.DP.1.2', 3, 'rx-mean', 8, () => { const n = 4, sc = Array.from({ length: n }, () => ri(72, 96)), goal = ri(84, 90), need = goal * (n + 1) - sum(sc);
    if (need > 100 || need < 60) return null;
    return { s: `${nm()}'s first four quiz scores are ${sc.join(', ')}. What score is needed on the fifth quiz to have a mean (average) of exactly ${goal}?`, a: need, entry: true, u: 'points',
      w: `For a mean of ${goal} on 5 quizzes, the scores must add to 5 × ${goal}.\n5 × ${goal} = ${5 * goal}. The first four add to ${sum(sc)}.\n${5 * goal} − ${sum(sc)} = ${need} points.` }; });
  // Ratios and rates
  add(g, A, 'MA.6.AR.3.3', 3, 'rx-lemon', 8, () => { const a = ri(1, 4), b = ri(a + 1, 7), k = ri(3, 6), tot = (a + b) * k;
    if (gcd(a, b) !== 1) return null;
    return { s: `A punch recipe mixes ${a} cup${a > 1 ? 's' : ''} of juice for every ${b} cups of sparkling water. ${nm()} wants to make ${tot} cups of punch in all. How many cups of juice are needed?`, a: a * k, entry: true, u: 'cups',
      w: `In each batch, the parts add to ${a} + ${b} = ${a + b} cups.\nNumber of batches: ${tot} ÷ ${a + b} = ${k}.\nJuice: ${a} × ${k} = ${a * k} cups.` }; });
  add(g, A, 'MA.6.AR.3.2', 3, 'rx-deal', 8, () => { const n1 = pick([6, 8, 10]), n2 = pick([12, 15, 18]), u1 = ri(40, 80) / 100, u2 = fix(u1 + pick([-1, 1]) * ri(3, 9) / 100), p1 = fix(n1 * u1), p2 = fix(n2 * u2), better = u1 < u2 ? 1 : 2;
    return { s: `Store A sells ${n1} granola bars for ${$(p1)}. Store B sells ${n2} of the same bars for ${$(p2)}. Which store has the better deal, and what is its price per bar?`, a: better === 1 ? `Store A, ${$(u1)} per bar` : `Store B, ${$(u2)} per bar`, d: [better === 1 ? `Store B, ${$(u2)} per bar` : `Store A, ${$(u1)} per bar`, better === 1 ? `Store B, ${$(u1)} per bar` : `Store A, ${$(u2)} per bar`, `Store ${n2 > n1 ? 'B' : 'A'}, because it has more bars`],
      w: `Compare unit prices: divide each price by its number of bars.\nStore A: ${$(p1)} ÷ ${n1} = ${$(u1)}. Store B: ${$(p2)} ÷ ${n2} = ${$(u2)}.\nThe lower unit price is the better deal: Store ${better === 1 ? 'A' : 'B'}.` }; });
  // Coordinate plane: distance across quadrants
  add(g, G, 'MA.6.GR.1.3', 3, 'rx-map', 8, () => { const y = rnz(-6, 6), x1 = -ri(2, 8), x2 = ri(2, 8), blk = pick([1, 2]);
    return { s: `On a town map, the library is at (${N(x1)}, ${N(y)}) and the park is at (${x2}, ${N(y)}). Each unit is ${blk === 1 ? '1 block' : '2 blocks'}. How many blocks apart are they?`, a: (x2 - x1) * blk, entry: true, u: 'blocks',
      w: `The y-coordinates are the same, so the points are on a horizontal line. Use the x-coordinates.\nDistance from ${N(x1)} to 0 is ${-x1}, and from 0 to ${x2} is ${x2}: ${-x1} + ${x2} = ${x2 - x1} units.\nEach unit is ${blk} block${blk > 1 ? 's' : ''}: ${x2 - x1} × ${blk} = ${(x2 - x1) * blk} blocks.` }; });
  // GCF and LCM stories
  add(g, U, 'MA.6.NSO.3.1', 3, 'rx-kits', 8, () => { const gg = pick([4, 6, 8, 9, 12]), a = gg * ri(2, 6), b = gg * ri(2, 7), it = pick([['pencils', 'erasers'], ['granola bars', 'water bottles'], ['stickers', 'markers']]);
    if (gcd(a, b) !== gg || a === b) return null;
    return { s: `A club has ${a} ${it[0]} and ${b} ${it[1]}. They want to make identical kits using all of them, with nothing left over. What is the greatest number of kits they can make?`, a: gg, entry: true, u: 'kits',
      w: `The number of kits must divide both ${a} and ${b}, and we want the greatest: the GCF.\nFactors of ${a}: ${Array.from({ length: a }, (_, i) => i + 1).filter(f => a % f === 0).join(', ')}. Factors of ${b}: ${Array.from({ length: b }, (_, i) => i + 1).filter(f => b % f === 0).join(', ')}.\nThe greatest common factor is ${gg}, so ${gg} kits, each with ${a / gg} ${it[0]} and ${b / gg} ${it[1]}.` }; });
  add(g, U, 'MA.6.NSO.3.1', 3, 'rx-buns', 8, () => { const [a, b] = pick([[8, 12], [6, 8], [10, 12], [6, 10], [9, 12]]), l = lcm(a, b);
    return { s: `Hot dogs come in packs of ${a}. Buns come in packs of ${b}. What is the least number of hot dogs ${nm()} can buy to have exactly the same number of hot dogs and buns?`, a: l, entry: true, u: 'hot dogs',
      w: `We need a number that is a multiple of both ${a} and ${b}: the least common multiple.\nMultiples of ${a}: ${Array.from({ length: l / a }, (_, i) => a * (i + 1)).join(', ')}. Multiples of ${b}: ${Array.from({ length: l / b }, (_, i) => b * (i + 1)).join(', ')}.\nThe first one in both lists is ${l}.` }; });
  // Absolute value in context
  add(g, U, 'MA.6.NSO.1.3', 2, 'rx-debt', 8, () => { const v = pickN([-45, -30, -25, -60, -15, 20, 35, -50], 4), neg = v.filter(x => x < 0); if (neg.length < 2) return null; const worst = Math.min(...v), nms = pickN(NAMES, 4);
    return { s: `The account balances are: ${nms.map((n, i) => `${n} ${$(v[i])}`).join(', ')}. Whose account shows the greatest debt?`, a: nms[v.indexOf(worst)], d: nms.filter((_, i) => v[i] !== worst),
      w: `A debt is a negative balance. The size of a debt is its absolute value.\nCompare the absolute values of the negative balances: ${neg.map(x => `|${N(x)}| = ${-x}`).join(', ')}.\nThe largest is ${-worst}, so ${nms[v.indexOf(worst)]} owes the most.` }; });
}

/* ======================= Grade 7 ======================= */
if (window.OWL_BANK['7']){ const g = '7';
  const cat7 = code => /AR\.[34]/.test(code) ? 'prop' : /GR/.test(code) ? 'geo' : /DP/.test(code) ? 'dp' : 'nsa';
  const A7 = (code, diff, key, count, fn) => add(g, cat7(code), code, diff, key, count, fn);
  A7('MA.7.NSO.2.2', 3, 'rx-hike', 8, () => { const e = ri(1200, 2400) + .5, r = pick([2.5, 3.25, 4.5, 1.75]), t = ri(20, 50), end = fix(e - r * t);
    return { s: `A hiker starts at an elevation of ${N(e)} feet. The trail goes down ${r} feet every minute. What is the hiker's elevation after ${t} minutes?`, a: end, d: [fix(e + r * t), fix(r * t), fix(e - r - t)], f: x => `${N(x)} ft`,
      w: `Going down ${r} feet each minute is a change of ${N(-r)} per minute.\nTotal change: ${t} × (${N(-r)}) = ${N(-r * t)} feet.\nNew elevation: ${N(e)} + (${N(-r * t)}) = ${N(end)} feet.` }; });
  A7('MA.7.NSO.2.1', 3, 'rx-stock', 8, () => { const ch = Array.from({ length: 4 }, () => fix(rnz(-12, 12) / 4)), s0 = ri(30, 60), end = fix(s0 + sum(ch));
    return { s: `A share of stock started the week at $${s0}.00. Its daily changes were ${ch.map(c => (c > 0 ? '+' : '') + $(c)).join(', ')}. What was the price at the end of the 4 days?`, a: end, d: [fix(s0 - sum(ch)), fix(s0 + sum(ch.map(Math.abs))), fix(sum(ch))], f: x => $(x), neg: false,
      w: `Add all the daily changes first. Positive changes raise the price; negative changes lower it.\n${ch.map(c => P(c)).join(' + ')} = ${N(fix(sum(ch)))}.\n${s0} + (${N(fix(sum(ch)))}) = ${$(end)}.` }; });
  A7('MA.7.NSO.1.2', 2, 'rx-free', 8, () => { const [m, a] = pick([[7, 8], [5, 8], [3, 8], [9, 16], [11, 20], [2, 3], [5, 6], [1, 3]]), dec = m / a, rep = [3, 6].includes(a);
    return { s: `${nm()} made ${m} out of ${a} free throws. Which decimal shows the part of free throws made?`, a: rep ? (m / a).toFixed(4).replace(/(\d)\d$/, '$1…') : N(fix(dec)), d: rep ? [`0.${m}${a}`, (m / a).toFixed(1), `${a}.${m}`] : [`0.${m}${a}`, `${a}.${m}`, N(fix(dec * 10))],
      w: `A fraction means division: ${m}/${a} = ${m} ÷ ${a}.\nDivide: ${m}.000 ÷ ${a}.\n${m} ÷ ${a} = ${rep ? (m / a).toFixed(4) + '…, a repeating decimal' : N(fix(dec))}.` }; });
  A7('MA.7.NSO.2.3', 3, 'rx-pizza', 8, () => { const pp = ri(11, 16) + .99, n = ri(3, 5), tipP = pick([15, 18, 20]), ppl = pick([4, 5, 6]), sub = fix(pp * n), tot = fix(Math.round(sub * (1 + tipP / 100) * 100) / 100), each = fix(Math.round(tot / ppl * 100) / 100);
    return { s: `${ppl} friends order ${n} pizzas at $${pp} each. They add a ${tipP}% tip to the total and split the bill equally. About how much does each friend pay, to the nearest cent?`, a: each, f: x => $(x), d: [fix(Math.round(sub / ppl * 100) / 100), fix(Math.round(tot * 100) / 100), fix(Math.round((sub + tipP) / ppl * 100) / 100)],
      w: `Find the cost of the pizzas first: ${n} × ${pp}.\n${n} × ${pp} = ${$(sub)}. Tip: ${tipP}% of ${$(sub)} = ${$(fix(sub * tipP / 100))}, so the total is about ${$(tot)}.\nSplit ${ppl} ways: ${$(tot)} ÷ ${ppl} ≈ ${$(each)} each.` }; });
  A7('MA.7.NSO.1.1', 3, 'rx-law', 8, () => { const b = pick([2, 3, 5, 10]), m = ri(2, 4), n = ri(2, 3), k = ri(1, m);
    return { s: `Which value is equal to (${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[m]} × ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]}) ÷ ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]}?`, a: b ** (m + n - k), d: [b ** (m * n - k), b ** (m + n + k), b ** Math.floor((m + n) / k), (b * b) ** (m + n - k)],
      w: `When you multiply powers with the same base, add the exponents: ${m} + ${n} = ${m + n}.\nSo ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[m]} × ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]} = ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[m + n]}.\nWhen you divide powers with the same base, subtract: ${m + n} − ${k} = ${m + n - k}.\n${b} to the power ${m + n - k} = ${N(b ** (m + n - k))}.` }; });
  A7('MA.7.AR.1.2', 3, 'rx-rect', 8, () => { const a = ri(2, 5), b = ri(1, 6), c = ri(1, 4);
    return { s: `A rectangle is (${a}x + ${b}) feet long and (x + ${c}) feet wide. Which expression gives its perimeter in simplest form?`, a: `${2 * a + 2}x + ${2 * (b + c)}`, d: [`${a + 1}x + ${b + c}`, `${2 * a + 2}x + ${b + c}`, `${a}x + ${2 * (b + c)}`],
      w: `Perimeter of a rectangle = (2 × length) + (2 × width).\n2(${a}x + ${b}) + 2(x + ${c}) = ${2 * a}x + ${2 * b} + 2x + ${2 * c}.\nCombine like terms: ${2 * a + 2}x + ${2 * (b + c)}.` }; });
  A7('MA.7.AR.2.2', 3, 'rx-gym', 8, () => { const f = ri(15, 45), m = ri(12, 30), k = ri(4, 10), tot = f + m * k, who = nm();
    return { s: `A gym charges a $${f} sign-up fee plus $${m} per month. ${who} has paid $${tot} in all. How many months has ${who} been a member?`, a: k, entry: true, u: 'months',
      w: `Equation: ${m}x + ${f} = ${tot}, where x is the number of months.\nSubtract the fee from both sides: ${m}x = ${tot} − ${f} = ${tot - f}.\nDivide by ${m}: x = ${tot - f} ÷ ${m} = ${k} months.` }; });
  A7('MA.7.AR.2.1', 3, 'rx-shirt', 8, () => { const bud = ri(5, 10) * 10, sh = ri(6, 15), p = ri(6, 12), mx = Math.floor((bud - sh) / p);
    if ((bud - sh) % p === 0) return null;
    return { s: `${nm()} has $${bud} to spend online. Shipping costs $${sh} no matter how much is ordered. T-shirts cost $${p} each. What is the greatest number of T-shirts that can be bought?`, a: mx, entry: true, u: 'T-shirts',
      w: `Inequality: ${p}x + ${sh} ≤ ${bud}.\nSubtract ${sh}: ${p}x ≤ ${bud - sh}. Divide by ${p}: x ≤ ${D((bud - sh) / p, 2)}.\nYou can only buy whole shirts, so round down: ${mx} T-shirts.` }; });
  A7('MA.7.AR.3.1', 2, 'rx-int', 8, () => { const P0 = ri(5, 30) * 100, r = pick([2, 3, 4, 5]), t = ri(2, 6), I = P0 * r * t / 100;
    return { s: `${nm()} puts $${N(P0)} in a savings account that earns ${r}% simple interest each year. How much interest is earned in ${t} years?`, a: I, f: x => $(x), d: [P0 * r / 100, P0 + I, P0 * r * t / 10],
      w: `Simple interest = principal × rate × time.\nThe rate as a decimal: ${r}% = ${r / 100}. One year earns ${N(P0)} × ${r / 100} = $${N(P0 * r / 100)}.\n${t} years: ${N(P0 * r / 100)} × ${t} = ${$(I)}.` }; });
  A7('MA.7.AR.3.1', 3, 'rx-chg', 8, () => { const o = ri(4, 16) * 10, pc = pick([10, 20, 25, 40, 50]), up = coin(), nw = o * (up ? 1 + pc / 100 : 1 - pc / 100);
    if (!Number.isInteger(nw)) return null;
    return { s: `A bike's price changed from $${o} to $${nw}. What is the percent ${up ? 'increase' : 'decrease'}?`, a: pc, f: x => `${N(x)}%`, d: [+D(Math.abs(nw - o) / nw * 100, 1), Math.abs(nw - o), pc * 2],
      w: `Percent change = amount of change ÷ original price.\nAmount of change: ${Math.max(o, nw)} − ${Math.min(o, nw)} = ${Math.abs(nw - o)}.\n${Math.abs(nw - o)} ÷ ${o} = ${pc / 100} = ${pc}%. Be careful to divide by the ORIGINAL price, $${o}.` }; });
  A7('MA.7.AR.3.3', 3, 'rx-mph', 8, () => { const mph = pick([30, 45, 60, 15]);
    return { s: `A car travels at ${mph} miles per hour. How many feet does it travel each second? (1 mile = 5,280 feet)`, a: mph * 5280 / 3600, entry: true, u: 'feet per second',
      w: `Change miles to feet: ${mph} × 5,280 = ${N(mph * 5280)} feet per hour.\nAn hour has 60 × 60 = 3,600 seconds.\n${N(mph * 5280)} ÷ 3,600 = ${N(mph * 5280 / 3600)} feet per second.` }; });
  A7('MA.7.AR.4.5', 3, 'rx-mpg', 8, () => { const gal = ri(3, 6), mi = gal * ri(24, 34), g2 = ri(8, 14);
    return { s: `A car used ${gal} gallons of gas to drive ${mi} miles. At the same rate, how far can it drive on ${g2} gallons?`, a: mi / gal * g2, entry: true, u: 'miles',
      w: `Find the unit rate first: ${mi} ÷ ${gal}.\n${mi} ÷ ${gal} = ${mi / gal} miles per gallon.\n${mi / gal} × ${g2} = ${mi / gal * g2} miles.` }; });
  A7('MA.7.AR.4.2', 3, 'rx-tbl', 8, () => { const k = pick([2.5, 4, 1.5, 3.25, 6]), xs = pickN([2, 3, 4, 5, 6, 8, 10], 3).sort((a, b) => a - b);
    return { s: `The table shows the cost of buying different amounts of rope. What is the constant of proportionality (the cost per foot)?`, a: k, f: x => $(x), d: [fix(k * xs[0]), fix(1 / k), fix(k + 1)], fig: { k: 'tbl', h: ['Feet of rope', 'Cost ($)'], rows: xs.map(x => [String(x), fix(k * x).toFixed(2)]) },
      w: `In a proportional relationship, cost ÷ feet is the same for every row.\nRow 1: ${fix(k * xs[0]).toFixed(2)} ÷ ${xs[0]}. Check row 2: ${fix(k * xs[1]).toFixed(2)} ÷ ${xs[1]}.\nBoth give ${$(k)} per foot, so k = ${k}.` }; });
  A7('MA.7.GR.1.1', 3, 'rx-trap', 8, () => { const b1 = ri(6, 12), b2 = b1 + ri(2, 8), h = ri(4, 10), cost = pick([2, 3, 4]);
    return { s: `A garden bed is shaped like a trapezoid. Its parallel sides are ${b1} m and ${b2} m, and the distance between them is ${h} m. Mulch costs $${cost} per square meter. How much will it cost to cover the bed?`, a: (b1 + b2) / 2 * h * cost, f: x => $(x), d: [(b1 + b2) * h * cost, b1 * b2 * cost, (b1 + b2) / 2 * h],
      w: `Area of a trapezoid = ½ × (base 1 + base 2) × height.\n½ × (${b1} + ${b2}) × ${h} = ½ × ${b1 + b2} × ${h} = ${(b1 + b2) / 2 * h} m².\nCost: ${(b1 + b2) / 2 * h} × ${cost} = ${$((b1 + b2) / 2 * h * cost)}.` }; });
  A7('MA.7.GR.1.4', 3, 'rx-wheel', 8, () => { const d = pick([20, 24, 26, 28]), t = ri(5, 20), c = fix(3.14 * d * t);
    return { s: `A bike wheel has a diameter of ${d} inches. How far does the bike move when the wheel turns ${t} full times? Use 3.14 for π.`, a: c, entry: true, u: 'inches',
      w: `One full turn moves the bike one circumference. Circumference = π × diameter.\n3.14 × ${d} = ${fix(3.14 * d)} inches per turn.\n${t} turns: ${fix(3.14 * d)} × ${t} = ${c} inches.` }; });
  A7('MA.7.GR.1.3', 3, 'rx-pool', 8, () => { const d = pick([10, 12, 16, 20, 24]), r = d / 2, a = fix(3.14 * r * r);
    return { s: `A round pool has a diameter of ${d} feet. A pool cover must cover the whole top. What is the area of the cover? Use 3.14 for π.`, a, entry: true, u: 'square feet',
      w: `Area of a circle = π × radius × radius. The radius is half the diameter: ${d} ÷ 2 = ${r}.\n${r} × ${r} = ${r * r}.\n3.14 × ${r * r} = ${a} square feet. Be careful: do not use the diameter in the area formula.` }; });
  A7('MA.7.GR.1.5', 2, 'rx-scale', 8, () => { const s = pick([10, 20, 25, 50]), dist = ri(3, 12) + pick([0, .5]), real = fix(dist * s);
    return { s: `On a map, 1 inch represents ${s} miles. Two towns are ${dist} inches apart on the map. How far apart are the real towns?`, a: real, entry: true, u: 'miles',
      w: `Each map inch stands for ${s} real miles.\nMultiply the map distance by ${s}: ${dist} × ${s}.\n${dist} × ${s} = ${real} miles.` }; });
  A7('MA.7.GR.2.3', 3, 'rx-can', 8, () => { const r = ri(2, 5), h = ri(6, 12), v = fix(3.14 * r * r * h);
    return { s: `A soup can is a cylinder with a radius of ${r} cm and a height of ${h} cm. How much soup can it hold? Use 3.14 for π.`, a: v, entry: true, u: 'cubic centimeters',
      w: `Volume of a cylinder = area of the circle base × height = π × r × r × h.\nBase area: 3.14 × ${r} × ${r} = ${fix(3.14 * r * r)} cm².\n× height: ${fix(3.14 * r * r)} × ${h} = ${v} cm³.` }; });
  A7('MA.7.DP.1.3', 3, 'rx-samp', 8, () => { const n = pick([40, 50, 60, 80]), k = ri(8, n / 2), pop = pick([600, 800, 900, 1200]), pred = pop * k / n;
    if (!Number.isInteger(pred)) return null;
    return { s: `In a random sample of ${n} students, ${k} said they walk to school. The school has ${pop} students. Based on the sample, about how many students walk to school?`, a: pred, entry: true, u: 'students',
      w: `A random sample should look like the whole school. Find the part who walk: ${k}/${n}.\nThe school is ${pop} ÷ ${n} = ${D(pop / n, 3)} times as large as the sample.\nMultiply the number who walk by the same number: ${k} × ${D(pop / n, 3)} = ${pred} students.\nWhy the same number? In a random sample, the part who walk is close to the part in the whole school.` }; });
  A7('MA.7.DP.2.2', 3, 'rx-bag', 8, () => { const r = ri(3, 7), b = ri(2, 6), gr = ri(1, 5), t = r + b + gr;
    return { s: `A bag has ${r} red, ${b} blue and ${gr} green marbles. ${nm()} picks one marble without looking. What is the probability that it is NOT red?`, a: fr(b + gr, t, false), d: [fr(r, t, false), fr(b + gr, r, false), fr(b, t, false)],
      w: `Count all the marbles: ${r} + ${b} + ${gr} = ${t}.\nNot red means blue or green: ${b} + ${gr} = ${b + gr}.\nP(not red) = ${b + gr}/${t}${gcd(b + gr, t) > 1 ? ` = ${fr(b + gr, t, false)}` : ''}.` }; });
  A7('MA.7.DP.2.3', 3, 'rx-spin', 8, () => { const s = pick([4, 5, 8]), n = pick([40, 80, 120, 200]);
    return { s: `A spinner has ${s} equal sections, and 1 of them is gold. If you spin it ${n} times, about how many times should you expect it to land on gold?`, a: n / s, entry: true, u: 'times',
      w: `The probability of gold on one spin is 1/${s}.\nExpected number = probability × number of spins: 1/${s} × ${n}.\n${n} ÷ ${s} = ${n / s} times.` }; });
}

/* ======================= Grade 8 ======================= */
if (window.OWL_BANK['8']){ const g = '8';
  const cat8 = code => /NSO|DP\.2/.test(code) ? 'nsp' : /AR\.3|F\.|DP\.1/.test(code) ? 'lin' : /GR/.test(code) ? 'geo' : 'alg';
  const A8 = (code, diff, key, count, fn) => add(g, cat8(code), code, diff, key, count, fn);
  const sup = n => String(n).replace('-', '⁻').split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
  A8('MA.8.NSO.1.2', 3, 'rx-sq', 8, () => { const a = pick([20, 30, 45, 50, 60, 75, 90, 110, 130]), lo = Math.floor(Math.sqrt(a));
    if (lo * lo === a) return null;
    return { s: `A square patio has an area of ${a} square feet. Its side length is √${a} feet. Between which two whole numbers is the side length?`, a: `${lo} and ${lo + 1}`, d: [`${lo - 1} and ${lo}`, `${lo + 1} and ${lo + 2}`, `${Math.floor(a / 2) - 1} and ${Math.floor(a / 2)}`],
      w: `Find perfect squares just below and above ${a}.\n${lo}² = ${lo * lo} and ${lo + 1}² = ${(lo + 1) ** 2}, and ${lo * lo} < ${a} < ${(lo + 1) ** 2}.\nSo √${a} is between ${lo} and ${lo + 1}.` }; });
  A8('MA.8.NSO.1.3', 3, 'rx-neg', 8, () => { const b = pick([2, 3, 5, 10]), m = -ri(1, 4), n = ri(3, 6), e = m + n;
    if (e < 1) return null;
    return { s: `Simplify: ${b}${sup(m)} × ${b}${sup(n)}`, a: b ** e, d: [b ** (n - m), b ** n, b * e, b ** (e + 1), b ** (e + 2)].filter(x => x > 0),
      w: `Same base, so add the exponents: ${N(m)} + ${n}.\n${N(m)} + ${n} = ${e}, so the product is ${b}${sup(e)}.\n${b}${sup(e)} = ${N(b ** e)}.\nWhy add? ${b}${sup(m)} means divide by ${b} ${['one time', 'two times', 'three times', 'four times'][-m - 1]}, so it cancels ${-m === 1 ? 'one' : -m} of the ${n} factors in ${b}${sup(n)}.` }; });
  A8('MA.8.NSO.1.5', 3, 'rx-light', 8, () => { const pairs = [[1.5, 8, 3, 5, 'The Sun is about', 'kilometers from Earth. Light travels about', 'kilometers per second. About how many seconds does sunlight take to reach Earth?'], [3.6, 6, 1.2, 3, 'A stadium sold', 'tickets this season. Each game sold about', 'tickets. About how many games were played?'], [8.4, 9, 2.1, 5, 'A country has about', 'people. A city has about', 'people. About how many times larger is the country than the city?']];
    const [a, p, b, q, t1, t2, t3] = pick(pairs), ans = fix(a / b * 10 ** (p - q));
    return { s: `${t1} ${a} × 10${sup(p)} ${t2} ${b} × 10${sup(q)} ${t3}`, a: ans, d: [fix(a / b * 10 ** (p + q)), fix(a * b * 10 ** (p - q)), fix(a / b * 10 ** (p - q - 1))],
      w: `Divide to find how many times one fits into the other: (${a} × 10${sup(p)}) ÷ (${b} × 10${sup(q)}).\nDivide the front numbers: ${a} ÷ ${b} = ${fix(a / b)}. Subtract the exponents: 10${sup(p)} ÷ 10${sup(q)} = 10${sup(p - q)}.\n${fix(a / b)} × 10${sup(p - q)} = ${N(ans)}.` }; });
  A8('MA.8.NSO.1.7', 3, 'rx-ooo', 8, () => { const a = ri(2, 5), b = ri(2, 4), c = ri(2, 9), v = -(a * a) + (-b) ** 2 * c;
    return { s: `Evaluate: −${a}² + (−${b})² × ${c}`, a: v, d: [a * a + b * b * c, -(a * a) - b * b * c, (-(a * a) + b * b) * c], neg: true,
      w: `Exponents first. Be careful: −${a}² means −(${a} × ${a}) = ${N(-a * a)}, but (−${b})² = (−${b}) × (−${b}) = ${b * b}.\nThen multiply: ${b * b} × ${c} = ${b * b * c}.\nThen add: ${N(-a * a)} + ${b * b * c} = ${N(v)}.` }; });
  A8('MA.8.AR.1.3', 3, 'rx-area', 8, () => { const a = ri(2, 5), b = ri(1, 7);
    return { s: `A rectangle is (x + ${b}) units long and ${a}x units wide. Which expression gives its area?`, a: `${a}x² + ${a * b}x`, d: [`${a}x² + ${b}`, `${a + 1}x + ${b}`, `${a}x² + ${a * b}`],
      w: `Area of a rectangle = length × width: ${a}x(x + ${b}).\nUse the distributive property: ${a}x · x + ${a}x · ${b}.\n${a}x · x = ${a}x², and ${a}x · ${b} = ${a * b}x, so the area is ${a}x² + ${a * b}x.` }; });
  A8('MA.8.AR.2.1', 3, 'rx-plans', 8, () => { const r1 = pick([0.10, 0.15, 0.05]), r2 = fix(r1 + pick([0.10, 0.15, 0.20])), m = pick([60, 80, 100, 120, 150, 200]), f = fix((r2 - r1) * m);
    if (!Number.isInteger(f * 100)) return null;
    return { s: `Phone plan A costs $${f.toFixed(2)} per month plus $${r1.toFixed(2)} per minute. Plan B has no monthly fee but costs $${r2.toFixed(2)} per minute. For how many minutes do the plans cost the same?`, a: m, entry: true, u: 'minutes',
      w: `Set the costs equal: ${f.toFixed(2)} + ${r1.toFixed(2)}x = ${r2.toFixed(2)}x.\nSubtract ${r1.toFixed(2)}x from both sides: ${f.toFixed(2)} = ${fix(r2 - r1).toFixed(2)}x.\nDivide: x = ${f.toFixed(2)} ÷ ${fix(r2 - r1).toFixed(2)} = ${m} minutes.` }; });
  A8('MA.8.AR.2.2', 3, 'rx-taxi', 8, () => { const base = pick([3, 3.5, 4, 2.5]), per = pick([2, 2.5, 1.75, 3]), bud = ri(20, 45), mx = (bud - base) / per;
    return { s: `A taxi charges $${base.toFixed(2)} to start plus $${per.toFixed(2)} per mile. ${nm()} has $${bud}. Which inequality shows the miles, m, that can be traveled, and what is the greatest whole number of miles?`, a: `${base} + ${per}m ≤ ${bud}; ${Math.floor(mx)} miles`, d: [`${base} + ${per}m ≥ ${bud}; ${Math.ceil(mx)} miles`, `${per} + ${base}m ≤ ${bud}; ${Math.floor((bud - per) / base)} miles`, `${base} + ${per}m ≤ ${bud}; ${Math.ceil(mx) + (Number.isInteger(mx) ? 1 : 0)} miles`],
      w: `The total cost must be at most $${bud}: ${base} + ${per}m ≤ ${bud}.\nSubtract ${base}: ${per}m ≤ ${fix(bud - base)}. Divide by ${per}: m ≤ ${D(mx, 2)}.\nThe greatest whole number of miles is ${Math.floor(mx)}.` }; });
  A8('MA.8.AR.2.3', 2, 'rx-root', 8, () => { const cube = coin(), s = ri(cube ? 3 : 8, cube ? 9 : 16);
    return cube ? { s: `A storage cube has a volume of ${s ** 3} cubic inches. How long is each edge?`, a: s, entry: true, u: 'inches', w: `Volume of a cube = edge³, so edge³ = ${s ** 3}.\nUndo cubing with a cube root: edge = ∛${s ** 3}.\n${s} × ${s} × ${s} = ${s ** 3}, so the edge is ${s} inches.` }
      : { s: `A square rug has an area of ${s * s} square feet. How long is each side?`, a: s, entry: true, u: 'feet', w: `Area of a square = side², so side² = ${s * s}.\nUndo squaring with a square root: side = √${s * s}.\n${s} × ${s} = ${s * s}, so each side is ${s} feet. (Length cannot be negative, so −${s} does not make sense here.)` }; });
  A8('MA.8.AR.3.2', 3, 'rx-plant', 8, () => { const w1 = ri(1, 3), w2 = w1 + ri(2, 4), r = pick([1.5, 2, 2.5, 3]), h1 = ri(3, 8), h2 = fix(h1 + r * (w2 - w1));
    return { s: `A plant was ${h1} cm tall at week ${w1} and ${h2} cm tall at week ${w2}. It grew at a constant rate. What is the rate of change (the slope)?`, a: r, f: x => `${N(x)} cm per week`, d: [fix((w2 - w1) / (h2 - h1)), fix(h2 / w2), fix(h2 - h1)],
      w: `Slope = change in height ÷ change in time.\nChange in height: ${h2} − ${h1} = ${fix(h2 - h1)}. Change in time: ${w2} − ${w1} = ${w2 - w1}.\n${fix(h2 - h1)} ÷ ${w2 - w1} = ${r} cm per week.` }; });
  A8('MA.8.AR.3.5', 3, 'rx-drain', 8, () => { const r = pick([15, 20, 25, 40]), t = ri(8, 30), v = r * t;
    return { s: `A tank holds ${N(v)} gallons of water. It drains at ${r} gallons per minute. The amount left is y = ${N(v)} − ${r}x after x minutes. After how many minutes is the tank empty?`, a: t, entry: true, u: 'minutes',
      w: `The tank is empty when y = 0: 0 = ${N(v)} − ${r}x.\nAdd ${r}x to both sides: ${r}x = ${N(v)}.\nx = ${N(v)} ÷ ${r} = ${t} minutes. (This is the x-intercept.)` }; });
  A8('MA.8.AR.4.2', 3, 'rx-gyms', 8, () => { const fa = ri(2, 8) * 10, ma = ri(15, 30), mb = ma + ri(5, 15), k = fa / (mb - ma);
    if (!Number.isInteger(k)) return null;
    return { s: `Gym A charges $${fa} to join plus $${ma} per month. Gym B charges no fee but $${mb} per month. After how many months will the total costs be equal?`, a: k, entry: true, u: 'months',
      w: `Write each total: A = ${fa} + ${ma}x and B = ${mb}x. Set them equal.\n${fa} + ${ma}x = ${mb}x, so ${fa} = ${mb - ma}x.\nx = ${fa} ÷ ${mb - ma} = ${k} months.` }; });
  A8('MA.8.F.1.3', 3, 'rx-func', 8, () => { const m = rnz(-4, 5), b = ri(-5, 8), xs = [0, 1, 2, 3], lin = coin(), ys = xs.map(x => lin ? m * x + b : x * x + b);
    return { s: `The table shows a relationship between x and y. Is it linear? Why?`, a: lin ? `Yes. y changes by ${N(m)} each time x goes up by 1.` : 'No. The changes in y are not the same each time.', d: lin ? ['No. The changes in y are not the same each time.', `Yes. y always goes up by ${[Math.abs(b) || 2, Math.abs(m) + 1].find(v => v !== m)}.`, 'No. It does not start at 0.'] : ['Yes. y changes by the same amount each time.', 'Yes. Every x has one y.', `No. y changes by ${N(m)} each time.`],
      fig: { k: 'tbl', h: ['x', 'y'], rows: xs.map((x, i) => [String(x), N(ys[i])]) },
      w: `A relationship is linear if y changes by the same amount each time x goes up by 1.\nChanges in y: ${ys.slice(1).map((y, i) => N(y - ys[i])).join(', ')}.\n${lin ? 'They are all the same, so it is linear.' : 'They are different, so it is not linear.'}` }; });
  A8('MA.8.DP.1.3', 3, 'rx-fit', 8, () => { const m = pick([1.5, 2, 2.5, 3, 4]), b = ri(20, 50), x = ri(6, 15);
    return { s: `A line of fit for a scatter plot of hours studied (x) and test score (y) is y = ${m}x + ${b}. Use it to predict the score for a student who studies ${x} hours.`, a: fix(m * x + b), entry: true, u: 'points',
      w: `Substitute x = ${x} into the line of fit: y = ${m}(${x}) + ${b}.\n${m} × ${x} = ${fix(m * x)}.\n${fix(m * x)} + ${b} = ${fix(m * x + b)} points.` }; });
  A8('MA.8.GR.1.1', 3, 'rx-ladder', 8, () => { const [a, b, c] = pick([[5, 12, 13], [6, 8, 10], [9, 12, 15], [8, 15, 17], [7, 24, 25], [12, 16, 20]]);
    return { s: `A ${c}-foot ladder leans against a wall. The bottom of the ladder is ${a} feet from the wall. How high up the wall does the ladder reach?`, a: b, entry: true, u: 'feet',
      w: `The wall, the ground and the ladder make a right triangle. The ladder is the hypotenuse: a² + b² = c².\n${a}² + b² = ${c}², so ${a * a} + b² = ${c * c}.\nb² = ${c * c} − ${a * a} = ${b * b}, so b = √${b * b} = ${b} feet.` }; });
  A8('MA.8.GR.1.2', 3, 'rx-dist', 8, () => { const [dx, dy, d] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), x1 = ri(-4, 3), y1 = ri(-4, 3);
    return { s: `On a map grid, the school is at (${N(x1)}, ${N(y1)}) and the pool is at (${N(x1 + dx)}, ${N(y1 + dy)}). Each unit is 1 kilometer. What is the straight-line distance between them?`, a: d, entry: true, u: 'kilometers',
      w: `Draw a right triangle: the horizontal leg is ${N(x1 + dx)} − (${N(x1)}) and the vertical leg is ${N(y1 + dy)} − (${N(y1)}).\nLegs: ${dx} and ${dy}. ${dx}² + ${dy}² = ${dx * dx} + ${dy * dy} = ${d * d}.\n√${d * d} = ${d} kilometers.` }; });
  A8('MA.8.GR.1.5', 3, 'rx-tri', 8, () => { const a = ri(30, 70), b = ri(30, 80), c = 180 - a - b;
    if (c < 20) return null;
    return { s: `In a triangle, one angle is ${a}° and another is ${b}°. What is the measure of the exterior angle next to the third angle?`, a: a + b, entry: true, u: 'degrees',
      w: `The angles inside a triangle add to 180°. The third angle is 180 − ${a} − ${b}.\n180 − ${a} − ${b} = ${c}°.\nThe exterior angle and the third angle make a straight line: 180 − ${c} = ${a + b}°. (It also equals the sum of the two far angles: ${a} + ${b}.)` }; });
  A8('MA.8.GR.2.4', 3, 'rx-shadow', 8, () => { const h = pick([5, 6]), s = pick([2, 3, 4]), S = s * ri(3, 8);
    return { s: `A ${h}-foot-tall person casts a ${s}-foot shadow. At the same time, a tree casts a ${S}-foot shadow. The triangles are similar. How tall is the tree?`, a: h * S / s, entry: true, u: 'feet',
      w: `Similar triangles have proportional sides: height ÷ shadow is the same for both.\n${h}/${s} = x/${S}.\nx = ${h} × ${S} ÷ ${s} = ${h * S / s} feet.` }; });
  A8('MA.8.DP.2.3', 3, 'rx-coin', 8, () => { const n = pick([2, 3]), sides = 6, k = ri(1, 3);
    return { s: `${nm()} flips a fair coin and rolls a number cube (1 to 6)${n === 3 ? ', then flips the coin again' : ''}. What is the probability of getting heads${n === 3 ? ' both times' : ''} and a number less than ${k + 1}?`, a: fr(k, n === 3 ? 24 : 12, false), d: [fr(1 + k, 8, false), fr(k, 6, false), fr(k + 1, n === 3 ? 24 : 12, false)],
      w: `The events are independent, so multiply their probabilities.\nP(heads) = 1/2${n === 3 ? ' each flip' : ''}. P(number less than ${k + 1}) = ${k}/6.\n${n === 3 ? '1/2 × 1/2 × ' : '1/2 × '}${k}/6 = ${fr(k, n === 3 ? 24 : 12, false)}.` }; });
}

/* Rename ids so the app treats these as story questions (isRich) and they never collide with gen ids. */
for (const g of ['6', '7', '8']){ const b = window.OWL_BANK[g]; if (!b) continue;
  for (const it of b.items) if (it.id.startsWith(g + 'gen-rx-')) it.id = 'g' + g + 'r-' + it.id.slice((g + 'gen-rx-').length); }
}
