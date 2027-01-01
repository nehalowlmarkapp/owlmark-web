/* Owlmark Grade 3 math: richer, multi-step, real-life questions for every Grade 3 topic.
   Added 2026-12-16 after Nick said our problems were "too simplistic and basic" compared with his
   daughter's 3rd-grade classwork. Every story, number and wording here is original Owlmark content.
   Numbers come from a fixed seed so question ids stay the same on every device.
   Each explanation is numbered steps ("Step 1: ...") so the hint can show step 1 only. */
{
const b = window.OWL_BANK['3'];
let s = 31216;
const R = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, z) => a + Math.floor(R() * (z - a + 1)), pick = a => a[Math.floor(R() * a.length)];
const N = n => typeof n === 'number' ? n.toLocaleString('en-US') : n;
const NM = ['Ava', 'Leo', 'Maya', 'Omar', 'Zoe', 'Ravi', 'Lena', 'Theo', 'Nia', 'Sam', 'Ivy', 'Jon', 'Rosa', 'Eli', 'Kai', 'Mila', 'Ana', 'Ben'];
const two = () => { const a = pick(NM); return [a, pick(NM.filter(x => x !== a))]; };
let k = 0; const out = [];
const CAT = { NSO: 'add', AR: 'mult', FR: 'frac', GR: 'geo', M: 'geo', DP: 'geo' };
const cat = code => code.includes('NSO.2.4') || code.includes('NSO.2.3') || code.includes('AR.1.1') || code.includes('AR.2') || code.includes('AR.3') ? 'mult' : code.includes('AR.1.2') || code.includes('NSO') ? 'add' : CAT[code.split('.')[2]] || 'geo';
const E = (code, diff, stem, answer, unit, why, x = {}) => out.push({ id: 'g3r-' + (++k), cat: cat(code), type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const M = (code, diff, stem, right, wrongs, why, x = {}) => {
  const seen = new Set([String(N(right))]), ws = [];
  const fv = x => { const m = /^(\d+)\/(\d+)$/.exec(String(x)); return m ? +m[1] / +m[2] : null; };
  for (const w of wrongs) { const v = String(N(w)); if (fv(v) != null && fv(v) === fv(right)) continue; if (!seen.has(v) && !(typeof w === 'number' && w < 0)) { seen.add(v); ws.push(v); } }
  for (let d = 1; ws.length < 3 && d < 50; d++) for (const v of typeof right === 'number' ? [right + 10 * d, right - d] : []) { if (ws.length < 3 && v >= 0 && !seen.has(String(N(v)))) { seen.add(String(N(v))); ws.push(String(N(v))); } }
  if (ws.length < 3) return; // not enough different wrong answers: skip this one
  const at = k % 4, c = ws.slice(0, 3); c.splice(at, 0, String(N(right)));
  out.push({ id: 'g3r-' + (++k), cat: cat(code), type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices: c, answer: at, why, ...x });
};

/* ---------- Multiplication (stories with two steps) ---------- */
const ROWS = [['marching band', 'players', 'rows'], ['theater', 'seats', 'rows'], ['garden', 'plants', 'rows'], ['parking lot', 'cars', 'rows'], ['choir', 'singers', 'rows'], ['orchard', 'trees', 'rows']];
for (let i = 0; i < 12; i++){
  const [pl, th, r] = ROWS[i % ROWS.length], a = ri(3, 9), e = ri(4, 9), x = ri(3, 12);
  E('MA.3.NSO.2.4', 2, `${/^[aeiou]/.test(pl) ? 'An' : 'A'} ${pl} has ${a} ${r} with ${e} ${th} in each row. Then ${x} more ${th} are added at the end. How many ${th} are there in all?`, a * e + x, th,
    `Step 1: the ${r} are equal groups, so multiply: ${a} × ${e} = ${a * e} ${th}.\nStep 2: add the ${x} extra ${th}: ${a * e} + ${x} = ${a * e + x} ${th}.\nWhy two steps? The extra ${th} are not in a full row, so they are added after you multiply.`);
}
for (let i = 0; i < 10; i++){
  const e = ri(4, 9), r1 = ri(3, 7), r2 = ri(2, 6), [p1, p2] = pick([['tomato', 'pepper'], ['red', 'yellow'], ['apple', 'pear'], ['rose', 'daisy']]);
  E('MA.3.NSO.2.4', 3, `A farm has ${r1} rows of ${p1} plants and ${r2} rows of ${p2} plants. Every row has ${e} plants. How many plants are there in all?`, (r1 + r2) * e, 'plants',
    `Step 1: find the ${p1} plants: ${r1} × ${e} = ${r1 * e}.\nStep 2: find the ${p2} plants: ${r2} × ${e} = ${r2 * e}.\nStep 3: add: ${r1 * e} + ${r2 * e} = ${(r1 + r2) * e} plants.\nA shortcut: every row has ${e} plants, so count the rows first: ${r1} + ${r2} = ${r1 + r2} rows, and ${r1 + r2} × ${e} = ${(r1 + r2) * e}.`);
}
for (let i = 0; i < 10; i++){
  let a1 = ri(4, 9), e1 = ri(5, 9), a2 = ri(3, 8), e2 = ri(3, 7); if (a1 * e1 <= a2 * e2) [a1, e1, a2, e2] = [a2 + 2, e2 + 1, a1 - 1 || 2, e1 - 2 || 3];
  const t1 = a1 * e1, t2 = a2 * e2; if (t1 <= t2) continue;
  M('MA.3.NSO.2.4', 3, `Shelf A has ${a1} rows of cans with ${e1} cans in each row. Shelf B has ${a2} rows with ${e2} cans in each row. How many more cans are on Shelf A than on Shelf B?`, t1 - t2, [t1 + t2, t1, Math.abs((a1 - a2) * (e1 - e2)), t1 - t2 + 10],
    `Step 1: Shelf A: ${a1} × ${e1} = ${t1} cans.\nStep 2: Shelf B: ${a2} × ${e2} = ${t2} cans.\nStep 3: "How many more" means subtract: ${t1} − ${t2} = ${t1 - t2} cans.\nBe careful: find each total first. You cannot subtract the rows and the cans separately.`);
}
/* ---------- Division (teams, sharing, then one more step) ---------- */
for (let i = 0; i < 10; i++){
  const tm = ri(3, 9), per = ri(3, 8), help = ri(2, 3), tot = tm * per;
  E('MA.3.AR.2.3', 3, `${tot} students go on a field trip. They are split into teams of ${per}. Each team needs ${help} adult helpers. How many adult helpers are needed?`, tm * help, 'helpers',
    `Step 1: find the number of teams. ${tot} students in teams of ${per}: ${tot} ÷ ${per} = ${tm} teams.\nStep 2: each team needs ${help} helpers, so multiply: ${tm} × ${help} = ${tm * help} helpers.\nCheck step 1: ${tm} × ${per} = ${tot}.`);
}
for (let i = 0; i < 10; i++){
  const bx = ri(2, 6), each = ri(4, 9), tables = pick([2, 3, 4, 6].filter(t => (bx * each) % t === 0 && t !== bx)) || 1, tot = bx * each; if (tables === 1) continue;
  E('MA.3.NSO.2.4', 3, `The art room has ${bx} boxes with ${each} markers in each box. The markers are shared equally among ${tables} tables. How many markers does each table get?`, tot / tables, 'markers',
    `Step 1: find all the markers: ${bx} × ${each} = ${tot} markers.\nStep 2: shared equally means divide: ${tot} ÷ ${tables} = ${tot / tables} markers.\nCheck: ${tables} × ${tot / tables} = ${tot}.`);
}
for (let i = 0; i < 8; i++){
  const fr = ri(3, 8), each = ri(4, 9), eat = ri(1, each - 2), tot = fr * each, n = pick(NM);
  E('MA.3.NSO.2.4', 3, `${n} has ${tot} cookies. They are shared equally among ${fr} friends. Each friend eats ${eat} cookies right away. How many cookies does each friend have left?`, each - eat, 'cookies',
    `Step 1: shared equally means divide: ${tot} ÷ ${fr} = ${each} cookies for each friend.\nStep 2: each friend eats ${eat}, so subtract: ${each} − ${eat} = ${each - eat} cookies.\nCheck step 1: ${fr} × ${each} = ${tot}.`);
}
/* ---------- Properties in a story ---------- */
for (let i = 0; i < 10; i++){
  const r = ri(3, 9), c = ri(6, 9), sp = ri(2, c - 2), n = pick(NM);
  M('MA.3.AR.1.1', 2, `Chairs are set up in ${r} rows of ${c}. ${n} thinks of each row as ${sp} chairs and ${c - sp} chairs. Which expression shows ${n}'s way to find the total number of chairs?`,
    `(${r} × ${sp}) + (${r} × ${c - sp})`, [`(${r} × ${sp}) + ${c - sp}`, `(${r} + ${sp}) × (${r} + ${c - sp})`, `${r} + ${sp} + ${c - sp}`],
    `Step 1: ${r} rows of ${c} is ${r} × ${c}. ${n} splits each row of ${c} into two parts: ${sp} and ${c - sp}.\nStep 2: So there are ${r} rows of ${sp} and ${r} rows of ${c - sp}.\nStep 3: ${r} rows of ${sp} is ${r} × ${sp} = ${r * sp}, and ${r} rows of ${c - sp} is ${r} × ${c - sp} = ${r * (c - sp)}.\nStep 4: add them: ${r * sp} + ${r * (c - sp)} = ${r * c}, the same as ${r} × ${c}.\nThis is the distributive property: break one factor apart, multiply each part, then add.`);
}
for (let i = 0; i < 6; i++){
  const a = ri(2, 4), bg = ri(2, 3), m = ri(4, 6);
  M('MA.3.AR.1.1', 3, `There are ${a} boxes. Each box has ${bg} bags, and each bag has ${m} marbles. Which expression does NOT give the total number of marbles?`,
    `${a} + ${bg} × ${m}`, [`(${a} × ${bg}) × ${m}`, `${a} × (${bg} × ${m})`, `(${m} × ${bg}) × ${a}`],
    `Step 1: the total is ${a} groups of ${bg} groups of ${m}: ${a} × ${bg} × ${m} = ${a * bg * m} marbles.\nStep 2: you can multiply in any order or grouping and get ${a * bg * m}: that is the associative and commutative property.\nStep 3: ${a} + ${bg} × ${m} = ${a} + ${bg * m} = ${a + bg * m}, which is not ${a * bg * m}. It adds the boxes instead of multiplying.`);
}
/* ---------- Place value: number riddles and comparing in a table ---------- */
for (let i = 0; i < 10; i++){
  const th = ri(2, 4), h = th * 2, t = ri(0, 1) ? 0 : ri(1, 9), o = th + ri(1, 4), n = th * 1000 + h * 100 + t * 10 + o;
  E('MA.3.NSO.1.1', 3, `I am a 4-digit number. My thousands digit is ${th}. My hundreds digit is double my thousands digit. My tens digit is ${t === 0 ? '0' : t}. My ones digit is ${o - th} more than my thousands digit. What number am I?`, n, '',
    `Step 1: thousands digit: ${th}.\nStep 2: hundreds digit is double ${th}: ${th} × 2 = ${h}.\nStep 3: tens digit: ${t}. Ones digit: ${th} + ${o - th} = ${o}.\nStep 4: put the digits in their places: ${th} thousands, ${h} hundreds, ${t} tens, ${o} ones = ${N(n)}.`);
}
const CITY = [['Bridgeport', 'Fairview', 'Lakeside', 'Milton'], ['Pine Park', 'River Park', 'Sun Park', 'Elm Park'], ['Room 101', 'Room 102', 'Room 103', 'Room 104']];
for (let i = 0; i < 10; i++){
  const names = CITY[i % 3], base = ri(3, 8) * 1000 + ri(0, 9) * 100, d = [ri(0, 9), ri(0, 9)], vals = [base + d[0] * 10 + d[1], base + d[1] * 10 + d[0], base + 90 + ri(0, 9) - 100 * (ri(0, 1)), base + ri(0, 9) * 10];
  const uniq = [...new Set(vals)]; if (uniq.length < 4) continue;
  const most = i % 2 === 0, idx = vals.indexOf(most ? Math.max(...vals) : Math.min(...vals)), what = i % 3 === 2 ? 'cans collected' : 'visitors';
  M('MA.3.NSO.1.3', 3, `The table shows ${what} at four places last month. Which place had the ${most ? 'most' : 'fewest'} ${what.split(' ')[0]}?`, names[idx], names.filter((_, j) => j !== idx),
    `Step 1: all four numbers have ${Math.floor(base / 1000)} thousands, so compare the next place.\nStep 2: compare hundreds, then tens, then ones, from left to right, until the digits are different.\nStep 3: ${names[idx]} has ${N(vals[idx])}, the ${most ? 'greatest' : 'least'} number.\nBe careful: look place by place. A number with a bigger ones digit is not bigger if its tens digit is smaller.`,
    { fig: { k: 'tbl', h: ['Place', what[0].toUpperCase() + what.slice(1)], rows: names.map((x, j) => [x, N(vals[j])]) } });
}
/* ---------- Rounding: clues and real reports ---------- */
for (let i = 0; i < 10; i++){
  const h = ri(2, 8) * 100, t = h + ri(1, 4) * 10, n = t + ri(5, 9) - 10, other = [t + 30 + ri(0, 4), h + 70 + ri(0, 4), t - 10 + ri(0, 4)];
  // n rounds to t (nearest ten) and to h (nearest hundred)
  const ok = Math.round(n / 10) * 10 === t && Math.round(n / 100) * 100 === h; if (!ok) continue;
  M('MA.3.NSO.1.4', 3, `A school sold some tickets for the spring show. Rounded to the nearest hundred, the number is ${h}. Rounded to the nearest ten, it is ${t}. Which could be the number of tickets sold?`, n,
    other.filter(v => !(Math.round(v / 10) * 10 === t && Math.round(v / 100) * 100 === h)),
    `Step 1: rounds to ${t} to the nearest ten means the number is from ${t - 5} to ${t + 4}.\nStep 2: check each choice in that range, then round it to the nearest hundred.\nStep 3: ${n} rounds to ${t} (ones digit ${n % 10}) and to ${h} (tens digit ${Math.floor(n / 10) % 10} is less than 5).\nBe careful: a choice must pass both clues, not just one.`);
}
for (let i = 0; i < 8; i++){
  const a = ri(120, 480), bb = ri(110, 480), ra = Math.round(a / 10) * 10, rb = Math.round(bb / 10) * 10, [n1, n2] = two();
  E('MA.3.NSO.1.4', 2, `${n1}'s class read ${a} pages this week and ${n2}'s class read ${bb} pages. The teacher rounds each number to the nearest ten, then adds. What total does the teacher get?`, ra + rb, 'pages',
    `Step 1: round ${a} to the nearest ten: ${ra}.\nStep 2: round ${bb} to the nearest ten: ${rb}.\nStep 3: add the rounded numbers: ${ra} + ${rb} = ${ra + rb} pages.\nWhy round first? Rounded numbers are easier to add in your head, and the total is close to the exact one.`);
}
/* ---------- Multiplying by multiples of 10 ---------- */
for (let i = 0; i < 12; i++){
  const a = ri(3, 9), t = ri(2, 9) * 10, c = ri(2, 5), u = ri(2, 6) * 10; if (a * t <= c * u) continue;
  const [x1, x2] = pick([['pencils', 'erasers'], ['red beads', 'blue beads'], ['stickers', 'stamps'], ['nails', 'screws']]);
  E('MA.3.NSO.2.3', 3, `A school buys ${a} boxes of ${x1} with ${t} in each box, and ${c} boxes of ${x2} with ${u} in each box. How many more ${x1} than ${x2} does the school buy?`, a * t - c * u, '',
    `Step 1: ${x1}: ${a} × ${t}. Think ${a} × ${t / 10} = ${a * t / 10}, so ${a} × ${t} = ${a * t}.\nStep 2: ${x2}: ${c} × ${u}. Think ${c} × ${u / 10} = ${c * u / 10}, so ${c} × ${u} = ${c * u}.\nStep 3: "how many more" means subtract: ${a * t} − ${c * u} = ${a * t - c * u}.`);
}
/* ---------- Adding and subtracting within 10,000 ---------- */
const PL = [['library', 'books', 'got', 'new books', 'gave away', 'old books'], ['zoo', 'visitors on Saturday', 'had', 'more on Sunday', 'counted', 'children among all of them'], ['farm', 'apples', 'picked', 'more apples', 'sold', 'apples']];
for (let i = 0; i < 12; i++){
  const a = ri(2100, 5800), bb = ri(600, 2400), c = ri(400, 1900);
  if (i % 2 === 0) E('MA.3.NSO.2.1', 3, `A library had ${N(a)} books. It got ${N(bb)} new books and gave away ${N(c)} old books. How many books does the library have now?`, a + bb - c, 'books',
    `Step 1: add the new books: ${N(a)} + ${N(bb)} = ${N(a + bb)}.\nStep 2: subtract the books given away: ${N(a + bb)} − ${N(c)} = ${N(a + bb - c)}.\nCheck with estimation: about ${N(Math.round(a / 1000) * 1000)} + ${N(Math.round(bb / 100) * 100)} − ${N(Math.round(c / 100) * 100)} is close to ${N(a + bb - c)}.`);
  else { const [n1, n2] = two(), x = ri(3200, 7900), y = ri(1500, x - 900), z = ri(200, 900);
    E('MA.3.NSO.2.1', 3, `${n1} scored ${N(x)} points in a video game. ${n2} scored ${N(y)} points, then got a bonus of ${N(z)} points. How many more points does ${n1} have than ${n2} now?`, x - y - z, 'points',
      `Step 1: find ${n2}'s points with the bonus: ${N(y)} + ${N(z)} = ${N(y + z)}.\nStep 2: compare by subtracting: ${N(x)} − ${N(y + z)} = ${N(x - y - z)} points.\nBe careful: add the bonus to ${n2}'s points before you compare.`); }
}
/* ---------- Estimating in context ---------- */
for (let i = 0; i < 10; i++){
  const a = ri(310, 790), bb = ri(210, 690), ra = Math.round(a / 100) * 100, rb = Math.round(bb / 100) * 100, more = a + bb > ra + rb;
  M('MA.3.NSO.2.1', 3, `Estimate: a family drives ${a} miles on Monday and ${bb} miles on Tuesday. Round each distance to the nearest hundred and add. Which is the estimate, and is the exact total more or less than it?`,
    `${ra + rb} miles; the exact total is ${more ? 'more' : 'less'}`, [`${ra + rb} miles; the exact total is ${more ? 'less' : 'more'}`, `${ra + rb + 100} miles; the exact total is ${more ? 'more' : 'less'}`, `${a + bb} miles; the exact total is the same`],
    `Step 1: round each number: ${a} → ${ra} and ${bb} → ${rb}.\nStep 2: add the rounded numbers: ${ra} + ${rb} = ${ra + rb} miles.\nStep 3: the exact total is ${a} + ${bb} = ${a + bb}, which is ${more ? 'more' : 'less'} than ${ra + rb}.`);
}
/* ---------- Fractions in real life ---------- */
for (let i = 0; i < 10; i++){
  const [n1, n2] = two(), d1 = pick([4, 6, 8]), d2 = pick([3, 4, 6, 8].filter(x => x !== d1)), n = ri(1, Math.min(d1, d2) - 1), big = d1 < d2 ? n1 : n2;
  M('MA.3.FR.2.1', 3, `${n1} and ${n2} each have a same-size pizza. ${n1} eats ${n}/${d1} of a pizza and ${n2} eats ${n}/${d2} of a pizza. Who eats more pizza?`, big, [big === n1 ? n2 : n1, 'They eat the same amount', 'You cannot tell'],
    `Step 1: both fractions have the same top number, ${n}, so both ate ${n} pieces.\nStep 2: compare the piece sizes. A pizza cut into ${Math.min(d1, d2)} pieces has bigger pieces than one cut into ${Math.max(d1, d2)} pieces.\nStep 3: bigger pieces mean more pizza, so ${big} eats more.\nBe careful: a bigger bottom number means smaller pieces.`);
}
for (let i = 0; i < 8; i++){
  const d = pick([6, 8]), a = ri(1, 3), bb = ri(1, d - a - 1), n = pick(NM);
  M('MA.3.FR.1.3', 2, `A pan of brownies is cut into ${d} equal pieces. ${n} eats ${a} piece${a > 1 ? 's' : ''} and a friend eats ${bb} piece${bb > 1 ? 's' : ''}. What fraction of the pan of brownies did they eat together?`, `${a + bb}/${d}`, [`${a + bb}/${2 * d}`, `${d - a - bb}/${d}`, `${a}/${bb}`, `1/${a + bb}`],
    `Step 1: the pan has ${d} equal pieces, so the bottom number is ${d}.\nStep 2: count the pieces eaten: ${a} + ${bb} = ${a + bb}.\nStep 3: the fraction eaten is ${a + bb}/${d}.`);
}
for (let i = 0; i < 8; i++){
  const c = ri(2, 4), p = pick([3, 4, 6]), n = pick(NM);
  E('MA.3.FR.2.2', 3, `A baker cuts ${c} cakes into ${p} equal pieces each and sells all of the pieces. ${n} writes the amount sold as a fraction of one cake: ${c * p}/${p}. How many whole cakes is that?`, c, 'cakes',
    `Step 1: each whole cake is ${p} pieces, so ${p}/${p} = 1 whole cake.\nStep 2: ${c * p} pieces in groups of ${p}: ${c * p} ÷ ${p} = ${c} groups.\nStep 3: so ${c * p}/${p} = ${c} whole cakes.`);
}
for (let i = 0; i < 8; i++){
  const d = pick([4, 6, 8]), half = d / 2, n = pick(NM), u = pick(['ribbon', 'board', 'rope']);
  M('MA.3.FR.2.2', 2, `${n} cuts a ${u} into ${d} equal parts and uses ${half} of them. A friend cuts the same size ${u} into 2 equal parts. How many of the friend's parts are the same amount as what ${n} used?`, '1 part (1/2)', ['2 parts (2/2)', `${half} parts`, '0 parts'],
    `Step 1: ${n} used ${half}/${d} of the ${u}.\nStep 2: ${half} out of ${d} equal parts is exactly half of the ${u}.\nStep 3: the friend's ${u} is cut into 2 parts, so half is 1 part: ${half}/${d} = 1/2.`);
}
for (let i = 0; i < 8; i++){
  const d = pick([3, 4, 6, 8]), n = pick(NM), dist = pick(['mile', 'kilometer']); let p = ri(1, d - 1); if (2 * p === d) p = p === 1 ? 2 : p - 1;
  M('MA.3.FR.1.2', 2, `${n} walks from home to school, a distance of 1 ${dist}. On a number line from 0 to 1 split into ${d} equal parts, ${n} has walked ${p} parts so far. What fraction of the way has ${n} walked, and how much is left?`,
    `${p}/${d} walked, ${d - p}/${d} left`, [`${p}/${d} walked, ${p}/${d} left`, `${d - p}/${d} walked, ${p}/${d} left`, `${p + 1}/${d} walked, ${d - p - 1}/${d} left`],
    `Step 1: the number line from 0 to 1 is split into ${d} equal parts, so each part is 1/${d}.\nStep 2: ${p} parts walked = ${p}/${d}.\nStep 3: ${d} − ${p} = ${d - p} parts are left = ${d - p}/${d}.\nCheck: ${p}/${d} + ${d - p}/${d} = ${d}/${d} = 1 whole ${dist}.`);
}
for (let i = 0; i < 6; i++){
  const d = pick([4, 6, 8]), p = ri(2, d - 1), n = pick(NM);
  M('MA.3.FR.1.1', 2, `A rectangular garden is split into ${d} parts with equal area. ${n} plants beans in ${p} of the parts. What fraction of the garden's area has beans?`, `${p}/${d}`, [`${d - p}/${d}`, `1/${p}`, `${p}/${d + p}`, `${d}/${p}`],
    `Step 1: the garden has ${d} parts with equal area, so each part is 1/${d} of the garden.\nStep 2: beans are in ${p} parts: ${p} × 1/${d} = ${p}/${d}.\nWhy equal area? Fractions only work when the parts are the same size.`);
}
/* ---------- Area and perimeter in real life ---------- */
for (let i = 0; i < 10; i++){
  const L = ri(6, 10), W = ri(4, 8), s = ri(2, 3);
  E('MA.3.GR.2.4', 3, `A rectangular patio is ${L} feet long and ${W} feet wide. A square flower bed in one corner is ${s} feet on each side and is not covered with stones. What is the area of the part of the patio covered with stones, in square feet?`, L * W - s * s, 'square feet',
    `Step 1: area of the whole patio: ${L} × ${W} = ${L * W} square feet.\nStep 2: area of the flower bed: ${s} × ${s} = ${s * s} square feet.\nStep 3: subtract: ${L * W} − ${s * s} = ${L * W - s * s} square feet.`);
}
for (let i = 0; i < 8; i++){
  const W = ri(3, 8), L = ri(4, 9), A = L * W;
  E('MA.3.GR.2.2', 3, `A rectangular rug has an area of ${A} square feet. It is ${W} feet wide. How long is the rug?`, L, 'feet',
    `Step 1: area of a rectangle = length × width, so ${A} = length × ${W}.\nStep 2: ask: ${W} times what number is ${A}? Use division: ${A} ÷ ${W} = ${L}.\nStep 3: the rug is ${L} feet long. Check: ${L} × ${W} = ${A}.`);
}
for (let i = 0; i < 8; i++){
  const a1 = ri(3, 6), b1 = ri(2, 5), a2 = ri(3, 7), b2 = ri(2, 4), n = pick(NM);
  E('MA.3.GR.2.4', 3, `${n} is covering two rectangular boards with square tiles. One board is ${a1} tiles long and ${b1} tiles wide. The other is ${a2} tiles long and ${b2} tiles wide. How many square units of area do the two boards cover in all?`, a1 * b1 + a2 * b2, 'square units',
    `Step 1: area of the first board: ${a1} × ${b1} = ${a1 * b1} square units.\nStep 2: area of the second board: ${a2} × ${b2} = ${a2 * b2} square units.\nStep 3: add: ${a1 * b1} + ${a2 * b2} = ${a1 * b1 + a2 * b2} square units.`);
}
for (let i = 0; i < 10; i++){
  const L = ri(6, 12), W = ri(3, 8), g = ri(2, 4);
  E('MA.3.GR.2.3', 3, `A rectangular dog pen is ${L} meters long and ${W} meters wide. The fence goes all the way around the perimeter except for a gate that is ${g} meters wide. How many meters of fence are needed?`, 2 * (L + W) - g, 'meters',
    `Step 1: perimeter of the pen: ${L} + ${W} + ${L} + ${W} = ${2 * (L + W)} meters.\nStep 2: the gate is not fence, so subtract it: ${2 * (L + W)} − ${g} = ${2 * (L + W) - g} meters.`);
}
for (let i = 0; i < 8; i++){
  const L = ri(5, 12), W = ri(2, 9), P = 2 * (L + W);
  E('MA.3.GR.2.3', 3, `A rectangular picture frame has a perimeter of ${P} inches. Its length is ${L} inches. What is its width?`, W, 'inches',
    `Step 1: the two lengths together: ${L} + ${L} = ${2 * L} inches.\nStep 2: the two widths are what is left of the perimeter: ${P} − ${2 * L} = ${2 * W} inches.\nStep 3: one width is half of that: ${2 * W} ÷ 2 = ${W} inches.\nCheck: ${L} + ${W} + ${L} + ${W} = ${P}.`);
}
/* ---------- Time: schedules with several parts ---------- */
const fmt = m => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}`;
for (let i = 0; i < 12; i++){
  const st = ri(13, 16) * 60 + pick([0, 15, 30, 45, 10, 40]), parts = [ri(1, 4) * 5 + 10, ri(3, 7) * 5, ri(2, 6) * 5], end = st + parts.reduce((a, x) => a + x, 0);
  const [a, bb, c] = pick([['warm-up', 'passing drill', 'practice game'], ['reading time', 'snack', 'homework time'], ['bus ride', 'museum tour', 'lunch']]);
  M('MA.3.M.2.2', 3, `Soccer club starts at ${fmt(st)} p.m. First there is a ${parts[0]}-minute ${a}, then a ${parts[1]}-minute ${bb}, and then a ${parts[2]}-minute ${c}. What time does it end?`.replace('Soccer club', (pick([0, 1, 2]), { 'warm-up': 'Soccer practice', 'reading time': 'After-school club', 'bus ride': 'The field trip' }[a])), `${fmt(end)} p.m.`,
    [`${fmt(end - 10)} p.m.`, `${fmt(end + 15)} p.m.`, `${fmt(st + parts[0] + parts[1])} p.m.`],
    `Step 1: add all the minutes: ${parts[0]} + ${parts[1]} + ${parts[2]} = ${parts.reduce((a, x) => a + x, 0)} minutes.\nStep 2: count on from ${fmt(st)}: jump to the next hour first, then add the minutes that are left.\nStep 3: ${fmt(st)} + ${parts.reduce((a, x) => a + x, 0)} minutes = ${fmt(end)} p.m.\nBe careful: after :59 comes a new hour.`);
}
/* ---------- Liquid volume and mass, two steps ---------- */
for (let i = 0; i < 10; i++){
  const st = ri(30, 60), wk = ri(2, 4), lost = ri(2, 5), add = ri(5, 12);
  E('MA.3.M.1.2', 3, `A fish tank has ${st} liters of water. Each week ${lost} liters evaporate. After ${wk} weeks, Dad adds ${add} liters. How many liters of water are in the tank now?`, st - wk * lost + add, 'liters',
    `Step 1: water lost: ${wk} weeks × ${lost} liters = ${wk * lost} liters.\nStep 2: subtract it: ${st} − ${wk * lost} = ${st - wk * lost} liters.\nStep 3: add the new water: ${st - wk * lost} + ${add} = ${st - wk * lost + add} liters.`);
}
for (let i = 0; i < 10; i++){
  const cans = ri(4, 8), g = pick([300, 350, 400, 450]), box = pick([150, 200, 250]);
  E('MA.3.M.1.2', 3, `A box holds ${cans} cans of soup. Each can has a mass of ${g} grams, and the empty box has a mass of ${box} grams. What is the mass of the full box in grams?`, cans * g + box, 'grams',
    `Step 1: mass of the cans: ${cans} × ${g} grams. Think ${cans} × ${g / 50} fifties, or skip-count by ${g}: ${cans} × ${g} = ${cans * g} grams.\nStep 2: add the box: ${cans * g} + ${box} = ${cans * g + box} grams.`);
}
/* ---------- Scaled graphs with two steps ---------- */
const SP = [['Favorite sport', ['Soccer', 'Swim', 'Tennis', 'Track'], 'votes', 'votes for each favorite sport'], ['Books read', ['Room A', 'Room B', 'Room C', 'Room D'], 'books', 'books read by each class'], ['Cans collected', ['Mon', 'Tue', 'Wed', 'Thu'], 'cans', 'cans collected each day']];
for (let i = 0; i < 12; i++){
  const [title, rows, u, desc] = SP[i % SP.length], step = pick([5, 10]), max = step * 10, v = rows.map(() => ri(2, 9) * step);
  const [p, q, r] = [0, 1, 2].map(j => (j + i) % 4), more = v[p] + v[q] - v[r];
  if (more <= 0) continue;
  M('MA.3.DP.1.2', 3, `The bar graph shows ${desc}. How many more ${u} did ${rows[p]} and ${rows[q]} have together than ${rows[r]}?`, more, [v[p] + v[q] + v[r], v[p] + v[q], Math.abs(v[p] - v[r]), more + step],
    `Step 1: check the scale: each line on the graph is ${step} ${u}.\nStep 2: read the bars: ${rows[p]} ${v[p]}, ${rows[q]} ${v[q]}, ${rows[r]} ${v[r]}.\nStep 3: add the first two: ${v[p]} + ${v[q]} = ${v[p] + v[q]}.\nStep 4: compare by subtracting: ${v[p] + v[q]} − ${v[r]} = ${more} ${u}.`,
    { fig: { k: 'bars', title, rows: rows.map((x, j) => [x, v[j]]), max, step } });
}
for (let i = 0; i < 8; i++){
  const per = pick([2, 4, 5]), rows = [['Ana', ri(2, 6)], ['Ben', ri(2, 6)], ['Cal', ri(2, 6)]], tot = rows.reduce((a, [, c]) => a + c * per, 0);
  E('MA.3.DP.1.2', 3, `The picture graph shows books read this month. Each star stands for ${per} books. How many books did the three children read in all?`, tot, 'books',
    `Step 1: count the stars: ${rows.map(([n, c]) => `${n} ${c}`).join(', ')}. That is ${rows.reduce((a, [, c]) => a + c, 0)} stars.\nStep 2: each star is ${per} books, so multiply: ${rows.reduce((a, [, c]) => a + c, 0)} × ${per} = ${tot} books.`,
    { fig: { k: 'picto', title: 'Books read this month', rows, per, unit: 'books' } });
}
for (let i = 0; i < 8; i++){
  const vals = [3, 4, 5, 6, 7], cnt = vals.map(() => ri(0, 4)), cut = pick([4, 5]), over = vals.reduce((a, v, j) => a + (v > cut ? cnt[j] : 0), 0), totLen = cnt[vals.indexOf(cut + 1)] * (cut + 1);
  if (!over) continue;
  M('MA.3.DP.1.2', 3, `The line plot shows the lengths of ribbons in inches. How many ribbons are longer than ${cut} inches, and what is the total length of the ${cut + 1}-inch ribbons?`,
    `${over} ribbons; ${totLen} inches`, [`${over + cnt[vals.indexOf(cut)]} ribbons; ${totLen} inches`, `${over} ribbons; ${cnt[vals.indexOf(cut + 1)]} inches`, `${Math.max(1, over - 1)} ribbons; ${totLen + cut + 1} inches`],
    `Step 1: "longer than ${cut}" means count the X's above ${vals.filter(v => v > cut).join(', ')}: ${over} ribbons.\nStep 2: there are ${cnt[vals.indexOf(cut + 1)]} X's above ${cut + 1}.\nStep 3: each is ${cut + 1} inches: ${cnt[vals.indexOf(cut + 1)]} × ${cut + 1} = ${totLen} inches.`,
    { fig: { k: 'lplot', label: 'Ribbon lengths (inches)', vals, cnt } });
}
/* ---------- Shapes and lines: reasoning ---------- */
const Q = [['4 sides, 2 pairs of parallel sides, all sides the same length, and no right angles', 'rhombus', ['square', 'rectangle', 'trapezoid'], 'All sides equal makes it a rhombus or a square. No right angles rules out the square.'],
  ['4 sides, 4 right angles, and 2 long sides and 2 short sides', 'rectangle', ['square', 'rhombus', 'trapezoid'], '4 right angles makes it a rectangle or a square. Sides that are not all equal rule out the square.'],
  ['4 sides and exactly 1 pair of parallel sides', 'trapezoid', ['parallelogram', 'rectangle', 'rhombus'], 'Parallelograms, rectangles and rhombuses all have 2 pairs of parallel sides. Exactly 1 pair makes a trapezoid.'],
  ['4 sides, 4 right angles and all 4 sides the same length', 'square', ['rectangle', 'rhombus', 'trapezoid'], 'A square is a rectangle and a rhombus at the same time, so "square" is the most exact name.']];
for (let i = 0; i < 8; i++){
  const [clue, ans, wr, why] = Q[i % Q.length], n = pick(NM);
  M('MA.3.GR.1.2', 3, `${n} draws a shape with ${clue}. What is the most exact name for ${n}'s shape?`, ans, wr,
    `Step 1: count the sides: 4 sides means a quadrilateral.\nStep 2: check parallel sides, right angles and equal sides one clue at a time.\nStep 3: ${why}`);
}
for (let i = 0; i < 6; i++){
  const [a, bb, c] = pick([['1st Street', '2nd Street', 'Oak Avenue'], ['Maple Road', 'Pine Road', 'River Lane'], ['the top rail', 'the bottom rail', 'the post']]);
  M('MA.3.GR.1.1', 2, `On a map, ${a} and ${bb} run side by side and never meet. ${c} crosses both of them at square corners. Which describes ${c} and ${a}?`, 'perpendicular', ['parallel', 'neither', 'the same line'],
    `Step 1: lines that cross at a square corner (a right angle) are perpendicular.\nStep 2: ${c} crosses ${a} at a square corner.\nStep 3: so ${c} and ${a} are perpendicular. (${a} and ${bb} never meet, so they are parallel.)`);
}
/* ---------- Patterns and even/odd reasoning ---------- */
for (let i = 0; i < 10; i++){
  const s1 = ri(8, 20), d = ri(2, 5), r = ri(5, 8);
  E('MA.3.AR.3.3', 3, `A theater has ${s1} seats in row 1, ${s1 + d} seats in row 2 and ${s1 + 2 * d} seats in row 3. The pattern continues. How many seats are in row ${r}?`, s1 + (r - 1) * d, 'seats',
    `Step 1: find the rule: ${s1 + d} − ${s1} = ${d} and ${s1 + 2 * d} − ${s1 + d} = ${d}, so each row has ${d} more seats.\nStep 2: keep adding ${d}: ${Array.from({ length: r }, (_, j) => s1 + j * d).join(', ')}.\nStep 3: row ${r} has ${s1 + (r - 1) * d} seats.`);
}
for (let i = 0; i < 6; i++){
  const n = pick(NM), a = 2 * ri(2, 9) + 1, bb = 2 * ri(2, 9) + 1;
  M('MA.3.AR.3.1', 3, `${n} says, "When you add two odd numbers, the answer is always odd." Which example shows that ${n} is wrong?`, `${a} + ${bb} = ${a + bb}`, [`${a} + ${bb + 1} = ${a + bb + 1}`, `${a + 1} + ${bb + 1} = ${a + bb + 2}`, `${a} × ${bb} = ${a * bb}`],
    `Step 1: find a choice that adds two odd numbers.\nStep 2: ${a} and ${bb} are both odd, and ${a} + ${bb} = ${a + bb}.\nStep 3: ${a + bb} is even (it ends in ${(a + bb) % 10}), so ${n}'s rule is wrong. Two odd numbers always make an even number: the two leftover ones make a pair.`);
}
b.items.push(...out);
}
