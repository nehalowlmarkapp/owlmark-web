/* Owlmark Kindergarten, Grade 1 and Grade 2 math: richer, real-life questions for every K-2 topic.
   Added 2026-12-16 after Nick asked for classwork-level rigor ("too simplistic and basic").
   Short sentences so the Read to me button works well. Two-step stories, pictures, tables, "which is NOT",
   trap answers that match common mistakes. Every story, number and wording is original Owlmark content.
   Fixed seed keeps ids stable. Explanations are "Step N:" lines so the hint can show step 1 only.
   All questions are multiple choice with 4 choices, like the K-2 Star Math test. */
{
let s = 21216;
const R = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, z) => a + Math.floor(R() * (z - a + 1)), pick = a => a[Math.floor(R() * a.length)];
const shuf = a => a.map(x => [R(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const NM = ['Ava', 'Leo', 'Maya', 'Omar', 'Zoe', 'Ravi', 'Lena', 'Theo', 'Nia', 'Sam', 'Ivy', 'Jon', 'Rosa', 'Eli', 'Kai', 'Mila', 'Ana', 'Ben', 'Tess', 'Max'];
const names = n => shuf(NM).slice(0, n);
const C = x => x[0].toUpperCase() + x.slice(1);
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

function grade(G){
  const b = window.OWL_BANK[G]; if (!b) return null;
  const out = []; let k = 0;
  const CATS = Object.keys(b.cats || {});
  const cat = code => { const c = /NSO|FR/.test(code) ? 'num' : /AR/.test(code) ? 'alg' : 'geo'; return CATS.length && !CATS.includes(c) ? CATS[0] : c; };
  const M = (code, diff, stem, right, wrongs, why, x = {}) => {
    const r = String(right), seen = new Set([r]), ws = [];
    for (const w of wrongs){ const v = String(w); if (typeof w === 'number' && w < 0) continue; if (!seen.has(v)){ seen.add(v); ws.push(v); } }
    if (typeof right === 'number') for (let d = 1; ws.length < 3 && d < 20; d++) for (const v of [right + d, right - d]) if (ws.length < 3 && v >= 0 && !seen.has(String(v))){ seen.add(String(v)); ws.push(String(v)); }
    if (ws.length < 3) return;
    const at = k % 4, ch = ws.slice(0, 3); ch.splice(at, 0, r);
    out.push({ id: 'g' + G + 'r-' + (++k), cat: cat(code), type: 'mc', diff, align: { 'FL-BEST': `MA.${G}.${code}` }, stem, choices: ch, answer: at, why, ...x });
  };
  return { M, done: () => b.items.push(...out) };
}

/* ======================= Kindergarten ======================= */
(() => { const g = grade('K'); if (!g) return; const { M } = g;
  const KIND = { apple: 'apples', ball: 'balls', fish: 'fish', star: 'stars' };
  /* Counting: a group keeps its number when it is moved (no recounting) */
  for (let i = 0; i < 5; i++){
    const n = ri(8, 18), [a] = names(1), th = pick(['blocks', 'shells', 'buttons', 'toy cars']);
    M('NSO.1.1', 2, `${a} lines up ${n} ${th} in a row. Then ${a} moves the ${th} into a circle. ${a} does not add any or take any away. How many ${th} are there now?`, n, [n + 1, n - 1, n + 2],
      `Step 1: moving things around does not change how many there are.\nStep 2: no ${th} were added or taken away, so there are still ${n} ${th}. You do not need to count again.`);
  }
  for (let i = 0; i < 7; i++){
    const n = ri(11, 20), row = pick([3, 4, 6]), kind = pick(Object.keys(KIND)), nm = KIND[kind];
    M('NSO.1.1', 2, `Count the ${nm}. Touch each one as you count. Do not count any one twice. How many ${nm} are there?`, n, [n - 1, n + 1, n - 2],
      `Step 1: count the first row: 1 to ${row}.\nStep 2: keep counting row by row without stopping: the last number you say is ${n}.\nStep 3: there are ${n} ${nm}.`, { fig: { k: 'objs', n, kind, row } });
  }
  /* Counting by ones across a ten, counting by tens */
  for (let i = 0; i < 6; i++){
    const a = ri(1, 8) * 10 + pick([7, 8, 9]), [p] = names(1);
    const seq = j => [a + j, a + j + 1, a + j + 2].join(', ');
    M('NSO.2.1', 2, `${p} is counting jumps. ${p} just said ${a}. What are the next three numbers ${p} says?`, seq(1), [seq(0), [a + 1, a + 3, a + 5].join(', '), [a + 1, a + 2, a + 13].join(', ')],
      `Step 1: each next number is 1 more. Start right after ${a}.\nStep 2: ${a} + 1 = ${a + 1}, then ${a + 2}, then ${a + 3}.\nBe careful when you pass a ten: after ${Math.floor((a + 3) / 10) * 10 - 1} comes ${Math.floor((a + 3) / 10) * 10}.`);
  }
  for (let i = 0; i < 6; i++){
    const t = ri(4, 9), [p] = names(1), th = pick(['ten frames', 'egg cartons with 10 eggs', 'bags with 10 marbles']);
    M('NSO.2.1', 2, `${p} has ${t} ${th.replace('ten frames', 'full ten frames')}. Each one holds 10. ${p} counts by tens. How many is that in all?`, t * 10, [t * 10 + 10, t * 10 - 10, t + 10],
      `Step 1: say one ten for each one: 10, 20, 30, and keep going.\nStep 2: ${Array.from({ length: t }, (_, j) => (j + 1) * 10).join(', ')}. That is ${t} tens.\nStep 3: ${t} tens is ${t * 10}.`);
  }
  /* Comparing groups and order words */
  for (let i = 0; i < 6; i++){
    const nm = names(4), v = shuf([ri(3, 6), ri(7, 10), ri(11, 14), ri(15, 19)]), most = i % 2 === 0, th = pick(['shells', 'stickers', 'rocks', 'beads']);
    const best = nm[v.indexOf(most ? Math.max(...v) : Math.min(...v))];
    M('NSO.1.4', 2, `The table shows how many ${th} each child has. Who has the ${most ? 'most' : 'fewest'} ${th}?`, best, nm.filter(x => x !== best),
      `Step 1: look at the numbers: ${v.join(', ')}.\nStep 2: the ${most ? 'greatest' : 'least'} number is ${most ? Math.max(...v) : Math.min(...v)}.\nStep 3: that belongs to ${best}, so ${best} has the ${most ? 'most' : 'fewest'}.`,
      { fig: { k: 'tbl', h: ['Child', C(th)], rows: nm.map((x, j) => [x, String(v[j])]) } });
  }
  for (let i = 0; i < 6; i++){
    const nm = names(5), q = ri(1, 3), back = i % 2 === 0;
    M('NSO.1.3', 2, `Five children stand in line. ${nm[0]} is first. ${nm[1]} is right behind ${nm[0]}. ${nm[2]} is behind ${nm[1]}. ${nm[3]} is behind ${nm[2]}. ${nm[4]} is last. ${back ? `Who is right in front of ${nm[q + 1]}?` : `Where is ${nm[q]} in line?`}`,
      back ? nm[q] : ORD[q], back ? [nm[q + 2] || nm[0], nm[q - 1] || nm[4], nm[4] === nm[q] ? nm[1] : nm[4]] : ORD.filter((_, j) => j !== q && j < 5),
      `Step 1: put the children in order: ${nm.map((x, j) => `${ORD[j]} ${x}`).join(', ')}.\nStep 2: ${back ? `the child right in front of ${nm[q + 1]} is the one just before ${nm[q + 1]}: ${nm[q]}.` : `${nm[q]} is ${ORD[q]}.`}`);
  }
  /* Teen numbers as ten and some ones; number path */
  for (let i = 0; i < 6; i++){
    const o = ri(2, 9), [p] = names(1), th = pick(['crayons', 'markers', 'pencils']);
    M('NSO.2.2', 2, `A box holds 10 ${th}. ${p} has 1 full box and ${o} more ${th}. How many ${th} does ${p} have?`, 10 + o, [1 + o, 10 + o + 1, 20 + o],
      `Step 1: 1 full box is 10 ${th}. That is 1 ten.\nStep 2: 1 ten and ${o} ones make ${10 + o}.`);
  }
  for (let i = 0; i < 6; i++){
    const a = ri(9, 17), [x, y, z] = names(3);
    M('NSO.2.3', 2, `Kids are playing a game on a number path. ${x} is on ${a}. ${y} is on ${a + 2}. ${z} is on the number between them. What number is ${z} on?`, a + 1, [a + 3, a - 1, a + 2],
      `Step 1: on a number path, the numbers go up by 1: ${a}, then the next number, then ${a + 2}.\nStep 2: the number between ${a} and ${a + 2} is ${a + 1}.`);
  }
  /* Facts: two steps within 10, how many more to make a number */
  const ANI = [['ducks', 'swim over', 'fly away', 'in the pond'], ['frogs', 'hop over', 'hop away', 'on the log'], ['birds', 'land', 'fly away', 'on the fence'], ['kids', 'run over', 'go home', 'at the park']];
  for (let i = 0; i < 8; i++){
    const [an, come, go, where] = pick(ANI), a = ri(2, 5), bb = ri(2, 4), c = ri(1, a + bb - 1), r = a + bb - c;
    if (a + bb > 10 || [a, bb, a + bb].includes(r)){ i--; continue; }
    M('NSO.3.1', 3, `There are ${a} ${an} ${where}. ${bb} more ${an} ${come}. Then ${c} ${an} ${go}. How many ${an} are ${where} now?`, r, [a + bb, a + bb + c, a - c >= 0 ? a - c : r + 2],
      `Step 1: add the ${an} that ${come}: ${a} + ${bb} = ${a + bb}.\nStep 2: take away the ${an} that ${go}: ${a + bb} − ${c} = ${r}.`);
  }
  for (let i = 0; i < 6; i++){
    const t = ri(6, 10), h = ri(2, t - 2), [p] = names(1), th = pick(['cups', 'plates', 'party hats', 'napkins']);
    if (t - h === h){ i--; continue; }
    M('NSO.3.2', 2, `${p} needs ${t} ${th} for a party. ${p} has ${h} ${th}. How many more ${th} does ${p} need?`, t - h, [t + h, h, t],
      `Step 1: start at ${h} and count up to ${t}, one number at a time. Keep track of how many numbers you say.\nStep 2: ${Array.from({ length: t - h }, (_, j) => h + j + 1).join(', ')}. That is ${t - h} more. So ${h} + ${t - h} = ${t}.`);
  }
  /* Word problems: compare and start unknown */
  for (let i = 0; i < 6; i++){
    const [x, y] = names(2), a = ri(6, 10), bb = ri(2, a - 2), th = pick(['toy cars', 'apples', 'books', 'balloons']);
    if (a - bb === bb){ i--; continue; }
    M('AR.1.3', 3, `${x} has ${a} ${th}. ${y} has ${bb} ${th}. How many more ${th} does ${x} have than ${y}?`, a - bb, [a + bb, bb, a],
      `Step 1: match each of ${y}'s ${bb} ${th} with one of ${x}'s.\nStep 2: count the ${th} that have no match: ${a} − ${bb} = ${a - bb}.`);
  }
  for (let i = 0; i < 6; i++){
    const bb = ri(2, 4), t = ri(bb + 3, 10), [p] = names(1);
    if (t - bb === bb){ i--; continue; }
    M('AR.1.3', 3, `Some birds were in a tree. Then ${bb} more birds came. Now there are ${t} birds in the tree. How many birds were in the tree at first?`, t - bb, [t + bb, t, bb],
      `Step 1: the birds at first and the ${bb} new birds make ${t} in all.\nStep 2: take away the ${bb} new birds: ${t} − ${bb} = ${t - bb}. Check: ${t - bb} + ${bb} = ${t}.`);
  }
  /* Make 10, break apart, which is NOT a way */
  for (let i = 0; i < 6; i++){
    const n = ri(4, 9);
    M('AR.1.1', 2, `A ten frame has 10 boxes. The picture shows the stars already in it. How many more stars are needed to fill all 10 boxes?`, 10 - n, [n, 10 + n, 10 - n + 1],
      `Step 1: count the stars that are there.\nStep 2: count up to 10: ${n} + ${10 - n} = 10. So ${10 - n} more stars are needed.`, { fig: { k: 'objs', n, kind: 'star', row: 5 } });
  }
  for (let i = 0; i < 6; i++){
    const n = ri(6, 10), r = ri(2, n - 2), [p] = names(1);
    if (n - r === r){ i--; continue; }
    M('AR.1.2', 2, `${p} has ${n} balloons. Some are red and the rest are blue. ${r} balloons are red. How many balloons are blue?`, n - r, [n + r, r, n],
      `Step 1: red balloons and blue balloons together make ${n}.\nStep 2: ${r} + ? = ${n}. Count up from ${r} to ${n}: the blue balloons are ${n - r}.`);
  }
  for (let i = 0; i < 6; i++){
    const n = ri(6, 10), pairs = shuf(Array.from({ length: n - 1 }, (_, j) => [j + 1, n - j - 1])).slice(0, 3), a = ri(1, n - 2), bad = [a, n - a + pick([1, -1])];
    if (bad[1] < 1 || bad[0] + bad[1] === n) { i--; continue; }
    M('AR.1.2', 3, `Which is NOT a way to make ${n}?`, `${bad[0]} + ${bad[1]}`, pairs.map(([x, y]) => `${x} + ${y}`),
      `Step 1: add each pair and check if it makes ${n}.\nStep 2: ${pairs.map(([x, y]) => `${x} + ${y} = ${n}`).join(', ')}.\nStep 3: ${bad[0]} + ${bad[1]} = ${bad[0] + bad[1]}, not ${n}.`);
  }
  for (let i = 0; i < 6; i++){
    const a = ri(2, 6), bb = ri(1, 9 - a), n = a + bb;
    M('AR.2.1', 3, 'Which one is true?', `${n} = ${a} + ${bb}`, [`${n} = ${a} + ${bb + 1}`, `${a} + ${bb} = ${n + 1}`, `${n} = ${a} − ${bb}`.replace(/= (\d+) − (\d+)/, (m, x, y) => +x >= +y ? m : `= ${y} − ${x}`)],
      `Step 1: work out each side. The = sign means both sides are the same amount.\nStep 2: ${a} + ${bb} = ${n}, so ${n} = ${a} + ${bb} is true. The number can be on either side.`);
  }
  /* Shapes: riddles and solids */
  const RID = [['I have 3 sides and 3 corners. What shape am I?', 'triangle', ['square', 'circle', 'hexagon']], ['I have 4 sides that are all the same length and 4 corners. What shape am I?', 'square', ['triangle', 'hexagon', 'circle']],
    ['I am round. I have no sides and no corners. What flat shape am I?', 'circle', ['square', 'triangle', 'rectangle']], ['I have 6 sides and 6 corners. What shape am I?', 'hexagon', ['square', 'triangle', 'rectangle']],
    ['I have 4 sides and 4 corners. Two of my sides are long and two are short. What shape am I?', 'rectangle', ['square', 'triangle', 'hexagon']]];
  for (const [q, a, w] of RID) M('GR.1.2', 2, q, a, w, `Step 1: count the sides and corners in the clues.\nStep 2: the shape that matches every clue is a ${a}.`);
  for (let i = 0; i < 4; i++){
    const list = shuf(['triangle', 'square', 'hexagon', 'circle']), more = i % 2 === 0, at = list.indexOf(more ? 'hexagon' : 'circle');
    M('GR.1.1', 2, more ? 'Which shape has more corners than a square?' : 'Which shape has no corners at all?', String.fromCharCode(65 + at), [0, 1, 2, 3].filter(j => j !== at).map(j => String.fromCharCode(65 + j)),
      `Step 1: ${more ? 'a square has 4 corners. Count the corners of each shape.' : 'a corner is where two straight sides meet. Look for a shape with no straight sides.'}\nStep 2: shape ${String.fromCharCode(65 + at)} is a ${list[at]}. ${more ? 'It has 6 corners.' : 'It is round, with no corners.'}`, { fixed: true, fig: { k: 'shapes', list } });
  }
  const SOL = [['cylinder', 'a can of soup', 'It has 2 flat circle faces and can roll.'], ['sphere', 'a basketball', 'It is round all over, like a ball.'], ['cube', 'a toy block', 'It has 6 flat square faces.'], ['cone', 'an ice cream cone', 'It has 1 flat circle face and a point.']];
  for (const [sh, ob, why] of SOL) M('GR.1.4', 2, `Which object is shaped like a ${sh}?`, ob, SOL.filter(x => x[0] !== sh).map(x => x[1]), `Step 1: think about what a ${sh} looks like. ${why}\nStep 2: ${ob} is shaped like a ${sh}.`);
  M('GR.1.3', 3, 'I can roll. I can also be stacked. I have 2 flat faces. What solid shape am I?', 'cylinder', ['sphere', 'cube', 'cone'], 'Step 1: a sphere rolls but cannot be stacked. A cube stacks but does not roll.\nStep 2: a cylinder rolls on its side and stacks on its 2 flat faces.');
  M('GR.1.3', 3, 'I can roll, but I cannot be stacked. I have no flat faces. What solid shape am I?', 'sphere', ['cylinder', 'cube', 'cone'], 'Step 1: a shape with no flat faces is round all over.\nStep 2: a sphere, like a ball, rolls but cannot be stacked.');
  /* Measuring: compare with cubes, heavier */
  const LEN = [['pencil', 'crayon'], ['ribbon', 'string'], ['spoon', 'fork'], ['book', 'card']];
  for (let i = 0; i < 6; i++){
    const [x, y] = pick(LEN), a = ri(5, 10), bb = ri(2, a - 2);
    M('M.1.2', 3, `A ${x} is ${a} cubes long. A ${y} is ${bb} cubes long. Which is longer, and by how many cubes?`, `the ${x}, by ${a - bb} cubes`, [`the ${y}, by ${a - bb} cubes`, `the ${x}, by ${a + bb} cubes`, `the ${x}, by ${bb} cubes`].concat(a - bb === bb ? [`the ${x}, by ${a} cubes`] : []),
      `Step 1: ${a} cubes is more than ${bb} cubes, so the ${x} is longer.\nStep 2: ${a} − ${bb} = ${a - bb}. The ${x} is ${a - bb} cubes longer.`);
  }
  const HV = [['a brick', 'a toy car'], ['a watermelon', 'a grape'], ['a backpack full of books', 'an empty backpack'], ['a bag of sand', 'a feather']];
  for (const [h, l] of HV){ const [p] = names(1);
    M('M.1.2', 2, `${p} holds ${h} in one hand and ${l} in the other hand. The hand with ${h} goes down. What does that tell you?`, `${C(h)} is heavier.`, [`${C(l)} is heavier.`, 'They weigh the same.', `${C(h)} is longer.`],
      `Step 1: the hand holding the heavier thing goes down.\nStep 2: the hand with ${h} went down, so ${h} is heavier.`); }
  M('M.1.1', 2, 'Which can you measure about a jug of water?', 'how much it holds and how heavy it is', ['what color it is', 'what shape the label is', 'who filled it'], 'Step 1: we measure things like length, weight and how much something holds.\nStep 2: color and labels are not measured. How much it holds and how heavy it is can be measured.');
  /* Data: votes */
  const VOTE = [['Favorite fruit', ['Apples', 'Bananas', 'Grapes']], ['Favorite pet', ['Dogs', 'Cats', 'Fish']], ['Favorite color', ['Red', 'Blue', 'Green']], ['Favorite snack', ['Popcorn', 'Pretzels', 'Grapes']]];
  for (let i = 0; i < 10; i++){
    const [title, cs] = pick(VOTE), v = shuf([ri(2, 3), ri(4, 6), ri(7, 9)]), kind = i % 3, hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v));
    const fig = { fig: { k: 'picto', title, rows: cs.map((c, j) => [c, v[j]]), per: 1, unit: 'votes' } };
    if (kind === 0) M('DP.1.1', 2, `Kids voted. Each star is 1 vote. Which got the fewest votes?`, cs[lo], cs.filter((_, j) => j !== lo).concat('They all got the same'),
      `Step 1: count the stars in each row: ${cs.map((c, j) => `${c} ${v[j]}`).join(', ')}.\nStep 2: the smallest number is ${v[lo]}, so ${cs[lo]} got the fewest.`, fig);
    else if (kind === 1) M('DP.1.1', 3, `Kids voted. Each star is 1 vote. How many more votes did ${cs[hi]} get than ${cs[lo]}?`, v[hi] - v[lo], [v[hi] + v[lo], v[hi], v[lo]],
      `Step 1: count: ${cs[hi]} has ${v[hi]} votes and ${cs[lo]} has ${v[lo]} votes.\nStep 2: ${v[hi]} − ${v[lo]} = ${v[hi] - v[lo]} more votes.`, fig);
    else { const j1 = (hi + 1) % 3, j2 = (hi + 2) % 3;
      M('DP.1.1', 3, `Kids voted. Each star is 1 vote. How many kids voted for ${cs[j1]} or ${cs[j2]}?`, v[j1] + v[j2], [v[0] + v[1] + v[2], v[j1], Math.abs(v[j1] - v[j2])],
      `Step 1: count: ${cs[j1]} has ${v[j1]} and ${cs[j2]} has ${v[j2]}.\nStep 2: add them: ${v[j1]} + ${v[j2]} = ${v[j1] + v[j2]}.`, fig); }
  }
  g.done();
})();

/* ======================= Grade 1 ======================= */
(() => { const g = grade('1'); if (!g) return; const { M } = g;
  /* Counting by 5s and 10s from any number, past 100 */
  for (let i = 0; i < 5; i++){
    const n = ri(5, 12), [p] = names(1);
    M('NSO.1.1', 2, `${p} has ${n} nickels. Each nickel is 5 cents. ${p} counts by 5s. How many cents is that?`, n * 5, [n * 5 + 5, n * 5 - 5, n + 5],
      `Step 1: count by 5s, one 5 for each nickel: 5, 10, 15, and keep going.\nStep 2: ${Array.from({ length: n }, (_, j) => (j + 1) * 5).join(', ')}.\nStep 3: ${n} nickels are ${n * 5} cents.`, { fig: { k: 'coins', list: Array(n).fill('n') } });
  }
  for (let i = 0; i < 6; i++){
    const a = ri(12, 49), t = ri(3, 6), [p] = names(1);
    M('NSO.1.1', 3, `${p} has ${a} beads. ${p} adds a bag of 10 beads, ${t} times. ${p} counts on by tens. How many beads does ${p} have now?`, a + 10 * t, [a + t, a + 10 * (t - 1), a + 10 * t + 1],
      `Step 1: start at ${a}. Each bag adds 1 ten, so only the tens digit changes.\nStep 2: ${Array.from({ length: t + 1 }, (_, j) => a + 10 * j).join(', ')}.\nStep 3: ${p} has ${a + 10 * t} beads.`);
  }
  for (let i = 0; i < 4; i++){
    const a = ri(97, 108), [p] = names(1);
    M('NSO.1.1', 3, `${p} is reading a long book. ${p} just finished page ${a}. ${p} reads 3 more pages. What page number does ${p} finish on?`, a + 3, [a + 2, a + 4, a < 100 ? a + 3 + 10 : a + 30].concat([a + 13]),
      `Step 1: start at ${a} and say the next 3 numbers. Be careful: after 99 comes 100, and after 109 comes 110.\nStep 2: ${a + 1}, ${a + 2}, ${a + 3}. ${p} finishes on page ${a + 3}.`);
  }
  /* Place value: tens and ones, different ways to show a number */
  for (let i = 0; i < 6; i++){
    const t = ri(2, 9), o = ri(1, 9), [p] = names(1);
    M('NSO.1.2', 2, `Eggs come in cartons of 10. A farm stand has ${t} full cartons and ${o} loose eggs. How many eggs does it have?`, t * 10 + o, [o * 10 + t, t + o, t * 10 + o + 10],
      `Step 1: ${t} full cartons are ${t} tens. ${o} loose eggs are ${o} ones.\nStep 2: ${t} tens and ${o} ones make ${t * 10 + o}.`);
  }
  for (let i = 0; i < 6; i++){
    const t = ri(3, 8), o = ri(0, 9), n = t * 10 + o;
    M('NSO.1.2', 3, `Which shows the same number as ${n}?`, `${t - 1} tens and ${o + 10} ones`, [`${t + 1} tens and ${o} ones`, `${o} tens and ${t} ones`, `${t} tens and ${o + 10} ones`],
      `Step 1: ${n} is ${t} tens and ${o} ones.\nStep 2: break 1 ten into 10 ones: ${t - 1} tens and ${o} + 10 = ${o + 10} ones.\nStep 3: check: ${(t - 1) * 10} + ${o + 10} = ${n}.`);
  }
  for (let i = 0; i < 5; i++){
    const t = ri(2, 6), o = ri(1, 9), add = ri(1, 3), [p] = names(1);
    M('NSO.1.3', 3, `The blocks show ${p}'s number. Each long block is a ten. ${p} adds ${add} more long block${add > 1 ? 's' : ''}. What is ${p}'s number now?`, (t + add) * 10 + o, [t * 10 + o + add, t * 10 + o, (t + add) * 10 + o + 1],
      `Step 1: the blocks show ${t} tens and ${o} ones, which is ${t * 10 + o}.\nStep 2: ${add} more ten${add > 1 ? 's' : ''} makes ${t + add} tens and ${o} ones.\nStep 3: that is ${(t + add) * 10 + o}.`, { fig: { k: 'blocks', t, o } });
  }
  /* Comparing two-digit numbers */
  for (let i = 0; i < 6; i++){
    let a = ri(2, 9), bb = ri(1, 9); if (a === bb) bb = a === 9 ? 1 : a + 1;
    const x = a * 10 + bb, y = bb * 10 + a, lo = Math.min(x, y), hi = Math.max(x, y);
    M('NSO.1.4', 3, 'Which one is true?', `${lo} < ${hi}`, [`${hi} < ${lo}`, `${lo} > ${hi}`, `${lo} = ${hi}`],
      `Step 1: compare the tens digits first. The number with more tens is greater, no matter what the ones are.\nStep 2: ${lo} has ${Math.floor(lo / 10)} tens and ${hi} has ${Math.floor(hi / 10)} tens, so ${lo} is less than ${hi}: ${lo} < ${hi}. The < sign points to the smaller number.`);
  }
  for (let i = 0; i < 5; i++){
    const nm = names(4), t = ri(3, 8), v = shuf([0, 1, 2, 3]).map(j => t * 10 + [ri(0, 2), ri(3, 5), ri(6, 7), ri(8, 9)][j]), most = i % 2 === 0, best = nm[v.indexOf(most ? Math.max(...v) : Math.min(...v))];
    M('NSO.1.4', 3, `The table shows how many pages each child read this month. Who read the ${most ? 'most' : 'fewest'} pages?`, best, nm.filter(x => x !== best),
      `Step 1: all the numbers have ${t} tens, so compare the ones.\nStep 2: the ${most ? 'greatest' : 'least'} number is ${most ? Math.max(...v) : Math.min(...v)}. That is ${best}.`, { fig: { k: 'tbl', h: ['Child', 'Pages'], rows: nm.map((x, j) => [x, String(v[j])]) } });
  }
  /* Facts: two-step bus and cards */
  for (let i = 0; i < 8; i++){
    const a = ri(5, 10), bb = ri(3, 8), c = ri(2, a + bb - 3), r = a + bb - c;
    if (a + bb > 20 || [a, bb, a + bb].includes(r)){ i--; continue; }
    M('NSO.2.2', 3, `A bus has ${a} kids on it. At the first stop, ${bb} kids get on. At the next stop, ${c} kids get off. How many kids are on the bus now?`, r, [a + bb, a + bb + c, a + c - bb > 0 ? a + c - bb : r + 2],
      `Step 1: kids get on, so add: ${a} + ${bb} = ${a + bb}.\nStep 2: kids get off, so subtract: ${a + bb} − ${c} = ${r}.`);
  }
  for (let i = 0; i < 4; i++){
    const a = ri(6, 9), bb = ri(5, 9), [p] = names(1);
    M('NSO.2.1', 2, `${p} wants to add ${a} + ${bb}. ${p} makes a 10 first. Which is the same as ${a} + ${bb}?`, `10 + ${a + bb - 10}`, [`10 + ${bb}`, `10 + ${a}`, `10 + ${a + bb - 9}`],
      `Step 1: ${a} needs ${10 - a} more to make 10. Take ${10 - a} from ${bb}.\nStep 2: ${bb} − ${10 - a} = ${bb - 10 + a} left. So ${a} + ${bb} = 10 + ${a + bb - 10} = ${a + bb}.`);
  }
  /* 10 more, 10 less, 1 more */
  for (let i = 0; i < 6; i++){
    const n = ri(21, 85), [p] = names(1);
    M('NSO.2.3', 3, `${p} has ${n} stickers. ${p} gets a sheet of 10 stickers. Then ${p} gives 1 sticker to a friend. How many stickers does ${p} have now?`, n + 9, [n + 10, n + 11, n - 9],
      `Step 1: 10 more than ${n} is ${n + 10}. Only the tens digit goes up.\nStep 2: 1 less than ${n + 10} is ${n + 9}.`);
  }
  for (let i = 0; i < 5; i++){
    const n = ri(31, 99);
    M('NSO.2.3', 3, `${n} is 10 more than what number?`, n - 10, [n + 10, n - 1, n + 1],
      `Step 1: "${n} is 10 more than a number" means the number is 10 less than ${n}.\nStep 2: 10 less than ${n} is ${n - 10}. Check: ${n - 10} + 10 = ${n}.`);
  }
  /* Two-digit add and subtract */
  for (let i = 0; i < 6; i++){
    const a = ri(23, 68), bb = ri(4, 9), [p] = names(1);
    M('NSO.2.4', 3, `The class library has ${a} books. ${p} brings in ${bb} more books. How many books are in the class library now?`, a + bb, [a + bb - 10, a + bb + 10, a + bb + 1].concat([Math.floor(a / 10) * 10 + (a % 10 + bb) % 10]),
      `Step 1: add the ones: ${a % 10} + ${bb} = ${a % 10 + bb}.${a % 10 + bb >= 10 ? ' That makes a new ten.' : ''}\nStep 2: ${a} + ${bb} = ${a + bb}.`);
  }
  for (let i = 0; i < 6; i++){
    const a = ri(4, 9) * 10 + ri(0, 9), t = ri(1, 3) * 10, bb = ri(2, 8), [p] = names(1);
    M('NSO.2.5', 3, `${p} has ${a} cents. ${p} buys a pencil for ${t} cents and an eraser for ${bb} cents. How many cents does ${p} have left?`, a - t - bb, [a - t, a - t + bb, a - t - bb + 10],
      `Step 1: subtract the pencil: ${a} − ${t} = ${a - t}. Only the tens digit changes.\nStep 2: subtract the eraser: ${a - t} − ${bb} = ${a - t - bb}.`);
  }
  /* Add three numbers: make a 10 */
  for (let i = 0; i < 8; i++){
    const x = ri(2, 8), y = 10 - x, z = ri(2, 9), [p] = names(1), list = shuf([x, y, z]), cs = ['red', 'yellow', 'white'];
    M('AR.1.1', 2, `${p} picks ${list[0]} ${cs[0]} flowers, ${list[1]} ${cs[1]} flowers and ${list[2]} ${cs[2]} flowers. How many flowers does ${p} pick?`, 10 + z, [x + y + z + 1, x + z, 10 + z - 1].concat([20]),
      `Step 1: look for two numbers that make 10: ${x} + ${y} = 10.\nStep 2: add the last number: 10 + ${z} = ${10 + z}.`);
  }
  /* Word problems within 20: compare with "fewer", change unknown */
  for (let i = 0; i < 6; i++){
    const [x, y] = names(2), a = ri(6, 12), d = ri(3, 7), th = pick(['marbles', 'shells', 'stickers']);
    M('AR.1.2', 3, `${x} has ${a} ${th}. ${x} has ${d} fewer ${th} than ${y}. How many ${th} does ${y} have?`, a + d, [a - d, d, a],
      `Step 1: ${x} has fewer, so ${y} has more. ${y} has ${d} more than ${x}.\nStep 2: ${a} + ${d} = ${a + d}.\nBe careful: the word "fewer" does not always mean subtract.`);
  }
  for (let i = 0; i < 6; i++){
    const a = ri(5, 11), t = ri(a + 3, 19), [p] = names(1);
    M('AR.1.2', 3, `${p} had ${a} toy cars. ${p} got some more for a birthday. Now ${p} has ${t} toy cars. How many cars did ${p} get?`, t - a, [t + a, t, a],
      `Step 1: ${a} + ? = ${t}. Count up from ${a} to ${t}.\nStep 2: ${t} − ${a} = ${t - a}. Check: ${a} + ${t - a} = ${t}.`);
  }
  /* Equations: pick the equation for a story, true equations, unknowns */
  for (let i = 0; i < 6; i++){
    const e = ri(2, 6), l = ri(5, 12), [p] = names(1);
    M('AR.2.3', 3, `${p} had some apples. ${p} ate ${e} of them. Now ${p} has ${l} apples. Which equation matches the story?`, `? − ${e} = ${l}`, [`${l} − ${e} = ?`, `${e} − ? = ${l}`, `? + ${l} = ${e}`],
      `Step 1: ${p} started with an unknown number of apples, so the ? comes first.\nStep 2: ${p} ate some, so subtract ${e}. The amount left is ${l}: ? − ${e} = ${l}. (The ? is ${l + e}.)`);
  }
  for (let i = 0; i < 6; i++){
    const a = ri(3, 9), bb = ri(3, 9), c = ri(1, a + bb - 2), d = a + bb - c;
    if (d < 1 || c === a || c === bb) { i--; continue; }
    M('AR.2.2', 3, 'Which equation is true?', `${a} + ${bb} = ${c} + ${d}`, [`${a} + ${bb} = ${c} + ${d + 1}`, `${a} + ${bb} = ${a + bb + c}`, `${a} + ${bb} = ${c} + ${d - 1}`],
      `Step 1: the = sign means both sides have the same value. Find each side.\nStep 2: ${a} + ${bb} = ${a + bb} and ${c} + ${d} = ${c + d}. Both sides are ${a + bb}, so it is true.`);
  }
  for (let i = 0; i < 4; i++){
    const a = ri(6, 9), bb = ri(5, 9), s2 = a + bb, [pn] = names(1);
    M('AR.2.1', 2, `${pn} knows ${a} + ${bb} = ${s2}. Which subtraction fact can ${pn} use to find ${s2} − ${a}?`, `${s2} − ${a} = ${bb}`, [`${s2} − ${a} = ${s2}`, `${a} − ${bb} = ${s2}`, `${s2} − ${bb} = ${s2 - bb + 1}`],
      `Step 1: addition and subtraction are related. In a fact family, the whole minus one part equals the other part.\nStep 2: in ${a} + ${bb} = ${s2}, the whole is ${s2} and the parts are ${a} and ${bb}. So ${s2} − ${a} = ${bb}.`);
  }
  /* Fractions: halves and fourths */
  for (let i = 0; i < 4; i++){
    const food = pick(['pizza', 'sandwich', 'pie', 'pan of cornbread']), [x, y] = names(2);
    M('FR.1.1', 3, `A ${food} is cut into 4 equal parts. ${x} eats 1 part. ${y} eats 1 part. How much of the ${food} did they eat in all?`, '2 fourths, which is the same as 1 half', ['1 fourth', '2 halves', '3 fourths'],
      `Step 1: each equal part is 1 fourth. Count how many parts they ate together.\nStep 2: 1 + 1 = 2 parts, so 2 fourths. 2 fourths of a whole is the same amount as 1 half.`);
  }
  M('FR.1.1', 3, 'Two sandwiches are the same size. One is cut into halves. The other is cut into fourths. Which piece is bigger?', 'a half, because the sandwich is cut into fewer parts', ['a fourth, because 4 is more than 2', 'They are the same size.', 'a fourth, because there are more pieces'],
    'Step 1: the more equal parts you cut, the smaller each part is.\nStep 2: halves are 2 parts and fourths are 4 parts, so a half is bigger.');
  M('FR.1.1', 3, 'A pizza is cut into 4 equal parts. How many fourths make the whole pizza?', '4 fourths', ['2 fourths', '1 fourth', '3 fourths'], 'Step 1: each equal part of the pizza is called 1 fourth. Count all the equal parts.\nStep 2: there are 4 parts, so the whole pizza is 4 fourths.');
  M('FR.1.1', 2, 'A cracker is broken into 2 parts. One part is big and one part is small. Is each part a half?', 'No, halves must be equal parts.', ['Yes, there are 2 parts.', 'Yes, the big part is a half.', 'No, it would need 4 parts.'], 'Step 1: halves are 2 equal parts of a whole.\nStep 2: these parts are not equal, so they are not halves.');
  /* Time: hours and half hours */
  for (let i = 0; i < 5; i++){
    const h = ri(1, 10), half = i % 2 === 1, act = pick(['Soccer practice', 'The library trip', 'Swim class', 'The art class']);
    const t = (hh, mm) => `${((hh - 1) % 12) + 1}:${mm ? '30' : '00'}`;
    M('M.2.1', 3, `The clock shows when ${act.toLowerCase()} starts. It lasts 1 hour. What time does it end?`, t(h + 1, half), [t(h, half), t(h + 1, !half), t(h + 2, half)],
      `Step 1: read the clock: it shows ${t(h, half)}.\nStep 2: 1 hour later, the long hand is in the same place and the short hand moves to the next number: ${t(h + 1, half)}.`, { fig: { k: 'clock', h, m: half ? 30 : 0 } });
  }
  for (let i = 0; i < 4; i++){
    const h = ri(2, 10);
    M('M.2.1', 3, `The short hand is halfway between ${h} and ${h + 1}. The long hand points to 6. What time is it?`, `${h}:30`, [`${h + 1}:30`, `6:${h < 10 ? '0' + h : h}`, `${h}:00`],
      `Step 1: the short hand has passed ${h} but has not reached ${h + 1}, so the hour is ${h}.\nStep 2: the long hand on 6 means half past, or 30 minutes. It is ${h}:30.`);
  }
  /* Money: dimes, nickels, pennies; bills */
  for (let i = 0; i < 6; i++){
    const d = ri(1, 4), n = ri(1, 3), p = ri(1, 4), v = d * 10 + n * 5 + p, cost = v - ri(3, 9), [x] = names(1);
    M('M.2.3', 3, `${x} has these coins. ${x} buys a ball for ${cost}¢. How much money does ${x} have left?`, `${v - cost}¢`, [`${v}¢`, `${v - cost + 10}¢`, `${v + cost}¢`, `${d + n + p}¢`],
      `Step 1: count the coins, biggest first: ${d} dime${d > 1 ? 's' : ''} = ${d * 10}¢, ${n} nickel${n > 1 ? 's' : ''} = ${n * 5}¢, ${p} penn${p > 1 ? 'ies' : 'y'} = ${p}¢.\nStep 2: in all: ${d * 10} + ${n * 5} + ${p} = ${v}¢.\nStep 3: ${v} − ${cost} = ${v - cost}¢ left.`,
      { fig: { k: 'coins', list: [...Array(d).fill('d'), ...Array(n).fill('n'), ...Array(p).fill('p')] } });
  }
  for (let i = 0; i < 4; i++){
    const t = ri(1, 3), f = ri(1, 3), o = ri(1, 4), v = 10 * t + 5 * f + o, [x] = names(1);
    M('M.2.3', 3, `${x} has ${t} ten-dollar bill${t > 1 ? 's' : ''}, ${f} five-dollar bill${f > 1 ? 's' : ''} and ${o} one-dollar bill${o > 1 ? 's' : ''}. How much money is that?`, `$${v}`, [`$${t + f + o}`, `$${v + 5}`, `$${10 * t + f + o}`],
      `Step 1: count the tens: ${Array.from({ length: t }, (_, j) => (j + 1) * 10).join(', ')}.\nStep 2: count on by fives, then ones: ${v}. That is $${v}.`);
  }
  /* Length: non-standard units, compare, gaps */
  for (let i = 0; i < 5; i++){
    const [x, y] = pick([['pencil', 'crayon'], ['shoe', 'book'], ['spoon', 'key'], ['ruler', 'marker']]), a = ri(6, 12), bb = ri(2, a - 2);
    if (a - bb === bb){ i--; continue; }
    M('M.1.1', 3, `A ${x} is ${a} paper clips long. A ${y} is ${bb} paper clips long. How much longer is the ${x} than the ${y}?`, `${a - bb} paper clips`, [`${a + bb} paper clips`, `${bb} paper clips`, `${a} paper clips`],
      `Step 1: both are measured with the same paper clips, so you can compare the numbers.\nStep 2: ${a} − ${bb} = ${a - bb}. The ${x} is ${a - bb} paper clips longer.`);
  }
  M('M.1.1', 3, 'Ana measures a desk with paper clips. She leaves big gaps between the clips. What is wrong with her measurement?', 'Her number will be too small.', ['Her number will be too big.', 'Nothing is wrong.', 'She should use more gaps.'],
    'Step 1: units must touch end to end with no gaps or overlaps.\nStep 2: the gaps are parts of the desk with no clip, so she counts fewer clips than she should. Her number is too small.');
  for (let i = 0; i < 4; i++){
    const it = shuf(['ribbon', 'string', 'rope', 'yarn']).slice(0, 3);
    M('M.1.2', 3, `The ${it[0]} is longer than the ${it[1]}. The ${it[1]} is longer than the ${it[2]}. Which is the shortest?`, `the ${it[2]}`, [`the ${it[0]}`, `the ${it[1]}`, 'You cannot tell.'],
      `Step 1: put them in order from longest: ${it[0]}, then ${it[1]}, then ${it[2]}.\nStep 2: the ${it[2]} is shorter than the ${it[1]}, and the ${it[1]} is shorter than the ${it[0]}. So the ${it[2]} is the shortest.`);
  }
  /* Shapes: defining attributes, composing */
  M('GR.1.1', 3, 'Which is true about ALL triangles?', 'They have 3 sides and 3 corners.', ['They point up.', 'They are blue.', 'All their sides are the same length.'], 'Step 1: color, size and which way a shape turns do not change what it is.\nStep 2: every triangle has 3 straight sides and 3 corners.');
  M('GR.1.1', 3, 'Which is true about ALL squares?', 'They have 4 equal sides and 4 square corners.', ['They are small.', 'They sit flat on one side.', 'They have 4 sides and 2 long sides.'], 'Step 1: a turned square is still a square, and size does not matter.\nStep 2: every square has 4 sides that are the same length and 4 square corners.');
  M('GR.1.1', 3, 'A shape has 4 sides. Two sides are long and two sides are short. It has 4 square corners. What is it?', 'a rectangle', ['a square', 'a triangle', 'a hexagon'], 'Step 1: 4 sides and 4 square corners: it is a square or a rectangle.\nStep 2: a square has 4 equal sides. This shape has long and short sides, so it is a rectangle.');
  M('GR.1.1', 3, 'Which solid shape has 6 faces that are all squares?', 'a cube', ['a cylinder', 'a cone', 'a sphere'], 'Step 1: count flat faces. A sphere has none, a cone has 1 and a cylinder has 2.\nStep 2: a cube has 6 square faces.');
  M('GR.1.2', 3, 'Kai puts 2 same-size squares side by side. What new shape does he make?', 'a rectangle', ['a bigger square', 'a triangle', 'a hexagon'], 'Step 1: two squares side by side make a shape twice as long as it is tall.\nStep 2: it has 4 sides and 4 square corners, with 2 long and 2 short sides: a rectangle.');
  M('GR.1.2', 3, 'Mila cuts a square from one corner to the opposite corner. What 2 shapes does she get?', '2 triangles', ['2 rectangles', '2 squares', '1 triangle and 1 square'], 'Step 1: the cut goes corner to corner, so each piece has 3 sides.\nStep 2: shapes with 3 sides are triangles, so she gets 2 triangles.');
  M('GR.1.2', 3, 'How many triangles like the ones in a hexagon pattern block make 1 hexagon?', '6', ['3', '4', '2'], 'Step 1: the small triangle blocks fit around the middle of the hexagon.\nStep 2: one triangle fits on each of the 6 sides, so 6 triangles make 1 hexagon.');
  /* Data: table with three steps */
  const SP = [['Favorite sport', ['Soccer', 'Swimming', 'Tennis', 'Biking']], ['Pets at home', ['Dogs', 'Cats', 'Fish', 'Birds']], ['Lunch choice', ['Pizza', 'Tacos', 'Pasta', 'Salad']]];
  for (let i = 0; i < 9; i++){
    const [title, cs] = pick(SP), v = cs.map(() => ri(2, 9)), kind = i % 3, hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v));
    if (hi === lo || v.filter(x => x === v[hi]).length > 1 || v.filter(x => x === v[lo]).length > 1){ i--; continue; }
    const fig = { fig: { k: 'tbl', h: [title, 'Number of kids'], rows: cs.map((c, j) => [c, String(v[j])]) } }, tot = v.reduce((a, b) => a + b, 0);
    if (kind === 0) M('DP.1.2', 2, `How many kids are in the table in all?`, tot, [tot - v[0], tot + 1, v[hi] + v[lo]], `Step 1: add two numbers at a time: ${v[0]} + ${v[1]} = ${v[0] + v[1]}.\nStep 2: keep adding: ${v[0] + v[1]} + ${v[2]} = ${v[0] + v[1] + v[2]}, then + ${v[3]} = ${tot}.`, fig);
    else if (kind === 1) M('DP.1.2', 3, `How many more kids chose ${cs[hi]} than ${cs[lo]}?`, v[hi] - v[lo], [v[hi] + v[lo], v[hi], v[lo]], `Step 1: find the two numbers: ${cs[hi]} ${v[hi]}, ${cs[lo]} ${v[lo]}.\nStep 2: ${v[hi]} − ${v[lo]} = ${v[hi] - v[lo]} more.`, fig);
    else { const o = [0, 1, 2, 3].filter(j => j !== hi), two = v[o[0]] + v[o[1]];
      M('DP.1.2', 3, `Did more kids choose ${cs[hi]}, or ${cs[o[0]]} and ${cs[o[1]]} together? How many more?`, two > v[hi] ? `${cs[o[0]]} and ${cs[o[1]]} together, by ${two - v[hi]}` : two < v[hi] ? `${cs[hi]}, by ${v[hi] - two}` : 'They are the same.',
        [two > v[hi] ? `${cs[hi]}, by ${two - v[hi]}` : `${cs[o[0]]} and ${cs[o[1]]} together, by ${v[hi] - two}`, two === v[hi] ? `${cs[hi]}, by 1` : 'They are the same.', `${cs[hi]}, by ${v[hi] + two}`],
        `Step 1: add the two together: ${v[o[0]]} + ${v[o[1]]} = ${two}.\nStep 2: compare with the ${v[hi]} for ${cs[hi]}: ${two === v[hi] ? 'they are the same' : `${Math.max(two, v[hi])} − ${Math.min(two, v[hi])} = ${Math.abs(two - v[hi])}`}.`, fig); }
  }
  g.done();
})();

/* ======================= Grade 2 ======================= */
(() => { const g = grade('2'); if (!g) return; const { M } = g;
  /* Place value to 1,000 */
  for (let i = 0; i < 6; i++){
    const h = ri(2, 8), t = ri(1, 9), o = ri(1, 9), [p] = names(1);
    M('NSO.1.2', 2, `A store sells pencils in boxes of 100, packs of 10 and single pencils. ${p} buys ${h} boxes, ${t} pack${t === 1 ? '' : 's'} and ${o} single pencil${o === 1 ? '' : 's'}. How many pencils is that?`, h * 100 + t * 10 + o, [h * 100 + o * 10 + t, h + t + o, (h + 1) * 100 + t * 10 + o],
      `Step 1: ${h} boxes = ${h} hundreds = ${h * 100}. ${t} packs = ${t} tens = ${t * 10}. ${o} singles = ${o}.\nStep 2: ${h * 100} + ${t * 10} + ${o} = ${h * 100 + t * 10 + o}.`);
  }
  for (let i = 0; i < 6; i++){
    const h = ri(2, 7), t = ri(11, 18), o = ri(0, 9), n = h * 100 + t * 10 + o;
    M('NSO.1.2', 3, `What number is ${h} hundreds, ${t} tens and ${o} ones?`, n, [h * 100 + (t % 10) * 10 + o, Number(`${h}${t}${o}`), n + 100],
      `Step 1: ${t} tens is more than 9 tens. ${t} tens = 1 hundred and ${t - 10} tens.\nStep 2: so the number is ${h + 1} hundreds, ${t - 10} tens and ${o} ones.\nStep 3: that is ${n}.`);
  }
  for (let i = 0; i < 4; i++){
    const h = ri(3, 8), t = ri(1, 8), o = ri(1, 9), n = h * 100 + t * 10 + o;
    M('NSO.1.2', 3, `Which is another way to show ${n}?`, `${h - 1} hundreds, ${t + 10} tens and ${o} ones`, [`${h} hundreds, ${t + 10} tens and ${o} ones`, `${h + 1} hundreds, ${t} tens and ${o} ones`, `${o} hundreds, ${t} tens and ${h} ones`],
      `Step 1: ${n} is ${h} hundreds, ${t} tens and ${o} ones.\nStep 2: trade 1 hundred for 10 tens: ${h - 1} hundreds and ${t + 10} tens.\nStep 3: check: ${(h - 1) * 100} + ${(t + 10) * 10} + ${o} = ${n}.`);
  }
  /* Compare, order, round */
  const SCH = ['Oak School', 'Bay School', 'Pine School', 'Lake School'];
  for (let i = 0; i < 6; i++){
    const h = ri(3, 8), v = shuf([h * 100 + ri(10, 29), h * 100 + ri(30, 59), h * 100 + ri(60, 99), (h - 1) * 100 + ri(70, 99)]);
    const ord = v.map((x, j) => [x, SCH[j]]).sort((a, b) => a[0] - b[0]), right = ord.map(x => x[1]).join(', ');
    M('NSO.1.3', 3, 'The table shows how many cans each school collected. Which list shows the schools from fewest cans to most cans?', right, [ord.slice().reverse().map(x => x[1]).join(', '), SCH.join(', ') === right ? [ord[1], ord[0], ord[2], ord[3]].map(x => x[1]).join(', ') : SCH.join(', '), [ord[1], ord[0], ord[3], ord[2]].map(x => x[1]).join(', ')],
      `Step 1: compare the hundreds first, then the tens.\nStep 2: from least to greatest: ${ord.map(x => x[0]).join(' < ')}.\nStep 3: so the order is ${right}.`, { fig: { k: 'tbl', h: ['School', 'Cans'], rows: SCH.map((c, j) => [c, String(v[j])]) } });
  }
  for (let i = 0; i < 6; i++){
    const n = ri(12, 98), to = n % 10 === 5 ? n + 1 : n, r = Math.round(to / 10) * 10, [p] = names(1);
    M('NSO.1.4', 2, `${p}'s class read ${to} books. ${p} wants to tell about how many, to the nearest ten. What number should ${p} say?`, r, [Math.floor(to / 10) * 10 === r ? r + 10 : r - 10, to, Math.floor(to / 10)].concat([r + 20]),
      `Step 1: find the two tens ${to} is between, then look at the ones digit: ${to % 10}.\nStep 2: ${to} is between ${Math.floor(to / 10) * 10} and ${Math.floor(to / 10) * 10 + 10}. ${to % 10 >= 5 ? '5 or more rounds up' : 'Less than 5 rounds down'}, so ${to} rounds to ${r}.`);
  }
  /* Facts within 20, two steps */
  for (let i = 0; i < 6; i++){
    const a = ri(7, 12), bb = ri(4, 8), c = ri(3, 9), [p] = names(1), r = a + bb - c;
    if (a + bb > 20 || [a, bb, a + bb].includes(r)){ i--; continue; }
    M('NSO.2.1', 3, `${p} has ${a} cards. A friend gives ${p} ${bb} more. Then ${p} trades away ${c} cards. How many cards does ${p} have now?`, r, [a + bb, a + bb + c, a - c + bb + 1],
      `Step 1: add the cards ${p} got: ${a} + ${bb} = ${a + bb}.\nStep 2: subtract the cards traded away: ${a + bb} − ${c} = ${r}.`);
  }
  /* 10 more, 100 more */
  for (let i = 0; i < 6; i++){
    const n = ri(210, 780), [p] = names(1);
    M('NSO.2.2', 3, `A library has ${n} books. It gets 100 new books. Then 10 old books are given away. How many books does the library have now?`, n + 90, [n + 100, n + 110, n - 90],
      `Step 1: 100 more than ${n} is ${n + 100}. Only the hundreds digit goes up.\nStep 2: 10 less than ${n + 100} is ${n + 90}.`);
  }
  for (let i = 0; i < 4; i++){
    const n = ri(320, 980);
    M('NSO.2.2', 3, `${n} is 100 more than what number?`, n - 100, [n + 100, n - 10, n - 1],
      `Step 1: "100 more than a number is ${n}" means the number is 100 less than ${n}.\nStep 2: 100 less than ${n} is ${n - 100}.`);
  }
  /* Add and subtract within 100, two steps */
  for (let i = 0; i < 7; i++){
    const a = ri(45, 90), bb = ri(12, 35), c = ri(8, 29), [p] = names(1), r = a - bb + c;
    if (r > 100 || a - bb < 10){ i--; continue; }
    M('NSO.2.3', 3, `${p} had ${a} stickers. ${p} gave ${bb} stickers to a friend. Then ${p} bought a pack of ${c} stickers. How many stickers does ${p} have now?`, r, [a - bb, a + bb + c, a - bb - c >= 0 ? a - bb - c : r + 10],
      `Step 1: subtract the stickers given away: ${a} − ${bb} = ${a - bb}.\nStep 2: add the new pack: ${a - bb} + ${c} = ${r}.`);
  }
  for (let i = 0; i < 5; i++){
    const a = ri(3, 8) * 10 + ri(1, 4), bb = ri(1, 3) * 10 + ri(6, 9), [p] = names(1);
    M('NSO.2.3', 3, `${p} has ${a} cents. ${p} spends ${bb} cents on a snack. How many cents are left?`, a - bb, [a - bb + 10, bb - a > 0 ? bb - a : a + bb, Math.abs((a % 10) - (bb % 10)) + (Math.floor(a / 10) - Math.floor(bb / 10)) * 10],
      `Step 1: there are not enough ones to take ${bb % 10} from ${a % 10}, so trade 1 ten for 10 ones: ${a % 10} becomes ${a % 10 + 10}.\nStep 2: ones: ${a % 10 + 10} − ${bb % 10} = ${a % 10 + 10 - bb % 10}. Tens: ${Math.floor(a / 10) - 1} − ${Math.floor(bb / 10)} = ${Math.floor(a / 10) - 1 - Math.floor(bb / 10)}.\nStep 3: ${a} − ${bb} = ${a - bb} cents.`);
  }
  /* Add multiples of 10 and 100 within 1,000 */
  for (let i = 0; i < 7; i++){
    const a = ri(2, 4) * 100 + ri(1, 9) * 10, bb = ri(1, 3) * 100 + ri(1, 9) * 10, goal = 1000, [p] = names(1), tot = a + bb;
    M('NSO.2.4', 3, `The school wants to collect ${goal} cans. On Monday, students bring ${a} cans. On Tuesday, they bring ${bb} cans. How many more cans do they need to reach ${goal}?`, goal - tot, [tot, goal - a, goal - tot + 100],
      `Step 1: add the two days: ${a} + ${bb} = ${tot}.\nStep 2: find how far ${tot} is from ${goal}: ${goal} − ${tot} = ${goal - tot}.`);
  }
  /* Word problems: bus stops, compare */
  for (let i = 0; i < 6; i++){
    const a = ri(18, 40), on = ri(12, 25), off = ri(9, 20), r = a + on - off;
    if (r > 100 || [a, on, a + on].includes(r)){ i--; continue; }
    M('AR.1.1', 3, `A city bus has ${a} people on it. At Main Street, ${on} people get on. At the park, ${off} people get off. How many people are on the bus now?`, r, [a + on, a + on + off, a - on + off > 0 ? a - on + off : r + 10],
      `Step 1: people get on, so add: ${a} + ${on} = ${a + on}.\nStep 2: people get off, so subtract: ${a + on} − ${off} = ${r}.`);
  }
  for (let i = 0; i < 5; i++){
    const [x, y] = names(2), a = ri(25, 60), d = ri(12, 30);
    M('AR.1.1', 3, `${x} read ${a} pages. ${y} read ${d} more pages than ${x}. How many pages did they read in all?`, a + a + d, [a + d, a + d + d, a + a],
      `Step 1: find ${y}'s pages: ${a} + ${d} = ${a + d}.\nStep 2: add both: ${a} + ${a + d} = ${2 * a + d}.\nBe careful: the question asks for both of them together.`);
  }
  /* Equations with unknowns */
  for (let i = 0; i < 6; i++){
    const a = ri(15, 45), got = ri(12, 38), now = a + got, [p] = names(1);
    M('AR.2.2', 3, `${p} had some marbles. ${p} won ${got} more. Now ${p} has ${now}. The box □ stands for the number of marbles ${p} had at the start. Which equation and answer match the story?`, `□ + ${got} = ${now}, so □ = ${a}`, [`${now} + ${got} = □, so □ = ${now + got}`, `□ − ${got} = ${now}, so □ = ${now + got}`, `□ + ${got} = ${now}, so □ = ${a + 10}`],
      `Step 1: tell the story in order. What comes first: the marbles at the start, the marbles won, or the marbles now?\nStep 2: the start is the box. Then ${got} were added to make ${now}: □ + ${got} = ${now}.\nStep 3: to undo adding ${got}, subtract: ${now} − ${got} = ${a}. Check: ${a} + ${got} = ${now}.\nWhy: the equation must tell the story in order: start, then the change, then the end.`);
  }
  for (let i = 0; i < 4; i++){
    const a = ri(20, 50), bb = ri(10, 30), c = ri(10, a + bb - 12), d = a + bb - c;
    M('AR.2.1', 3, 'Which equation is true?', `${a} + ${bb} = ${c} + ${d}`, [`${a} + ${bb} = ${c} + ${d + 10}`, `${a} + ${bb} = ${a + bb + c}`, `${a} − ${bb} = ${c} + ${d}`],
      `Step 1: find the value of each side. The = sign means both sides are equal.\nStep 2: ${a} + ${bb} = ${a + bb} and ${c} + ${d} = ${c + d}, so the equation is true.`);
  }
  /* Even and odd */
  for (let i = 0; i < 6; i++){
    const n = ri(11, 29), [p] = names(1), ev = n % 2 === 0;
    M('AR.3.1', 3, `${n} kids are going on a field trip. The teacher wants every kid to have a partner. Can every kid have a partner with no one left over?`, ev ? `Yes, because ${n} is even: ${n / 2} + ${n / 2} = ${n}.` : `No, because ${n} is odd. One kid will be left over.`,
      [ev ? `No, because ${n} is odd. One kid will be left over.` : `Yes, because ${n} is even: ${(n - 1) / 2} + ${(n + 1) / 2} = ${n}.`, `Yes, because ${n} is greater than 10.`, `No, because ${n} has two digits.`],
      `Step 1: make pairs. A number is even if it can be split into two equal groups (pairs) with none left over.\nStep 2: ${ev ? `${n} = ${n / 2} + ${n / 2}, so it is even. Everyone has a partner.` : `${n} = ${(n - 1) / 2} + ${(n - 1) / 2} + 1, so it is odd. One kid is left over.`}`);
  }
  for (let i = 0; i < 4; i++){
    const a = ri(5, 15) * 2, [p] = names(1);
    M('AR.3.1', 3, `${p} says, "I added the same number to itself and got ${a}." What number did ${p} add?`, a / 2, [a * 2, a - 2, a / 2 + 1],
      `Step 1: the same number twice is a doubles fact: ? + ? = ${a}.\nStep 2: split ${a} into two equal parts: ${a / 2} + ${a / 2} = ${a}.`);
  }
  /* Arrays and equal groups */
  for (let i = 0; i < 7; i++){
    const r = ri(2, 5), c = ri(3, 5), tk = ri(2, r * c - 3), [p] = names(1), tot = r * c;
    M('AR.3.2', 3, `The class sets up ${r} rows of chairs. Each row has ${c} chairs. ${tk} chairs are already taken. How many chairs are empty?`, tot - tk, [tot, r + c - tk > 0 ? r + c - tk : tot + tk, tot + tk],
      `Step 1: find all the chairs. Add equal rows: ${Array(r).fill(c).join(' + ')} = ${tot}.\nStep 2: subtract the taken chairs: ${tot} − ${tk} = ${tot - tk}.`);
  }
  for (let i = 0; i < 4; i++){
    const r = ri(2, 5), c = ri(2, 5);
    M('AR.3.2', 2, `A muffin pan has ${r} rows with ${c} muffins in each row. Which equation shows how many muffins?`, `${Array(r).fill(c).join(' + ')} = ${r * c}`, [`${r} + ${c} = ${r + c}`, `${Array(c).fill(r).join(' + ')} = ${r * c + 1}`, `${Array(r).fill(c).join(' + ')} = ${r * c + c}`],
      `Step 1: there are ${r} rows, and each row has ${c}. Add ${c} for each row.\nStep 2: ${Array(r).fill(c).join(' + ')} = ${r * c} muffins.`);
  }
  /* Fractions */
  for (let i = 0; i < 4; i++){
    const [food, n, nm] = pick([['pie', 3, 'thirds'], ['pizza', 4, 'fourths'], ['cake', 4, 'fourths'], ['loaf of bread', 3, 'thirds']]), e = ri(1, n - 1), [p] = names(1), sg = { thirds: 'third', fourths: 'fourth' }[nm];
    const left = n - e, w = c => `${c} ${c === 1 ? sg : nm}`;
    M('FR.1.1', 3, `A ${food} is cut into ${n} equal parts. ${p}'s family eats ${e} part${e > 1 ? 's' : ''}. How much of the ${food} is left?`, w(left), [w(e), w(n), `${left} halves`].concat([w(left + 1 <= n ? left + 1 : 1)]),
      `Step 1: ${n} equal parts are called ${nm}. The whole is ${n} ${nm}.\nStep 2: ${n} − ${e} = ${left} parts are left: ${w(left)}.`);
  }
  M('FR.1.2', 3, 'Two pizzas are the same size. One is cut into 3 equal parts. The other is cut into 4 equal parts. Which is bigger: 1 third or 1 fourth?', '1 third', ['1 fourth', 'They are the same size.', 'You cannot tell.'], 'Step 1: the wholes are the same size. More equal parts means each part is smaller.\nStep 2: 3 parts are fewer than 4 parts, so 1 third is bigger than 1 fourth.');
  M('FR.1.2', 3, 'Two same-size sheets of paper are each cut in half. One is cut the long way and one is cut the short way. Which is true?', 'All 4 halves are the same amount of paper.', ['The long halves are bigger.', 'The short halves are bigger.', 'Only one sheet was cut into halves.'], 'Step 1: a half is 1 of 2 equal parts of a whole, no matter its shape.\nStep 2: both sheets are the same size, so every half is the same amount of paper, even if the shapes look different.');
  M('FR.1.2', 3, 'A rectangle is cut into 4 parts. Two parts are big and two parts are small. Is each part a fourth?', 'No, fourths must be 4 equal parts.', ['Yes, there are 4 parts.', 'Yes, the big parts are fourths.', 'No, fourths have 3 parts.'], 'Step 1: fourths are 4 EQUAL parts of a whole.\nStep 2: these parts are not equal, so they are not fourths.');
  /* Length: ruler not at 0, cut stories, units */
  for (let i = 0; i < 5; i++){
    const st = ri(2, 5), len = ri(3, 7), [p] = names(1), th = pick(['crayon', 'leaf', 'eraser', 'key']);
    M('M.1.2', 3, `${p} measures a ${th}. One end is at the ${st}-inch mark on the ruler. The other end is at the ${st + len}-inch mark. How long is the ${th}?`, `${len} inches`, [`${st + len} inches`, `${st} inches`, `${len + 1} inches`],
      `Step 1: the ${th} does not start at 0, so you cannot just read the end number.\nStep 2: find the distance between the marks: ${st + len} − ${st} = ${len} inches.`);
  }
  for (let i = 0; i < 5; i++){
    const a = ri(60, 95), bb = ri(12, 25), c = ri(10, 20), [p] = names(1);
    M('M.1.3', 3, `${p} has a ribbon that is ${a} centimeters long. ${p} cuts off ${bb} centimeters for a bow. Then ${p} cuts off ${c} centimeters for a tag. How long is the ribbon now?`, `${a - bb - c} centimeters`, [`${a - bb} centimeters`, `${a - bb + c} centimeters`, `${bb + c} centimeters`],
      `Step 1: subtract the first cut: ${a} − ${bb} = ${a - bb}.\nStep 2: subtract the second cut: ${a - bb} − ${c} = ${a - bb - c} centimeters.`);
  }
  M('M.1.1', 2, 'Which unit is best for measuring the length of a school hallway?', 'meters', ['centimeters', 'inches', 'cups'], 'Step 1: a hallway is long, so use a big unit of length.\nStep 2: meters are much longer than centimeters or inches. Cups measure how much something holds, not length.');
  M('M.1.1', 2, 'About how long is a new crayon?', 'about 9 centimeters', ['about 9 meters', 'about 90 centimeters', 'about 9 feet'], 'Step 1: a centimeter is about the width of your finger. A meter is about as long as a big step.\nStep 2: a crayon is about 9 finger-widths long: about 9 centimeters.');
  M('M.1.2', 3, 'Ali measures a table in feet and in inches. Which is true?', 'There will be more inches than feet.', ['There will be more feet than inches.', 'The numbers will be the same.', 'Inches cannot measure a table.'], 'Step 1: an inch is a smaller unit than a foot.\nStep 2: it takes more small units to cover the same length, so the number of inches is bigger.');
  /* Time to 5 minutes, a.m. and p.m. */
  const tm = (h, m) => `${((h - 1) % 12 + 12) % 12 + 1}:${String(m).padStart(2, '0')}`;
  for (let i = 0; i < 6; i++){
    const h = ri(1, 11), m = ri(1, 10) * 5, add = pick([10, 15, 20, 30]), m2 = m + add, h2 = h + Math.floor(m2 / 60);
    M('M.2.1', 3, `The clock shows when recess starts. Recess lasts ${add} minutes. What time does recess end?`, tm(h2, m2 % 60), [tm(h, m), tm(h + 1, m), tm(h, (m2 % 60))].concat([tm(h2, (m2 + 5) % 60)]),
      `Step 1: read the clock. The short hand is past ${h}. The long hand is on ${m / 5}, and ${m / 5} × 5 = ${m} minutes. It is ${tm(h, m)}.\nStep 2: count on ${add} minutes by 5s: ${tm(h2, m2 % 60)}.`, { fig: { k: 'clock', h, m } });
  }
  const AMPM = [['eats breakfast', 7, 15, 'a.m.'], ['goes to bed', 8, 30, 'p.m.'], ['eats dinner', 6, 0, 'p.m.'], ['gets on the school bus', 7, 40, 'a.m.'], ['eats lunch', 12, 10, 'p.m.'], ['wakes up', 6, 45, 'a.m.']];
  for (const [act, h, m, ap] of AMPM){ const [p] = names(1), t = `${h}:${String(m).padStart(2, '0')}`, o = ap === 'a.m.' ? 'p.m.' : 'a.m.';
    M('M.2.1', 2, `${p} ${act} at ${t}. Which time is it most likely?`, `${t} ${ap}`, [`${t} ${o}`, `${m ? m / 5 : 12}:${String(h * 5 % 60).padStart(2, '0')} ${ap}`, `${h === 12 ? 1 : h + 1}:${String(m).padStart(2, '0')} ${o}`],
      `Step 1: a.m. is from midnight to noon (night and morning). p.m. is from noon to midnight (afternoon and evening).\nStep 2: people usually ${act.replace('eats', 'eat').replace('goes', 'go').replace('gets', 'get').replace('wakes', 'wake')} ${ap === 'a.m.' ? 'in the morning' : h === 12 ? 'just after noon' : 'in the evening'}, so it is ${t} ${ap}.`); }
  /* Money: quarters, change, dollars */
  for (let i = 0; i < 6; i++){
    const q = ri(1, 3), d = ri(1, 3), n = ri(0, 2), p = ri(0, 4), v = q * 25 + d * 10 + n * 5 + p, cost = v - ri(6, 20), [x] = names(1), item = pick(['a toy whistle', 'a bookmark', 'a juice box', 'a pencil topper']);
    if (cost < 5){ i--; continue; }
    M('M.2.2', 3, `${x} has these coins. ${x} buys ${item} for ${cost}¢. How much money does ${x} have left?`, `${v - cost}¢`, [`${v}¢`, `${v - cost + 10}¢`, `${q + d + n + p}¢`, `${v + cost}¢`],
      `Step 1: count the coins, biggest first: ${[q && `${q * 25}¢ in quarters`, d && `${d * 10}¢ in dimes`, n && `${n * 5}¢ in nickels`, p && `${p}¢ in pennies`].filter(Boolean).join(', ')}.\nStep 2: in all: ${v}¢.\nStep 3: ${v} − ${cost} = ${v - cost}¢ left.`,
      { fig: { k: 'coins', list: [...Array(q).fill('q'), ...Array(d).fill('d'), ...Array(n).fill('n'), ...Array(p).fill('p')] } });
  }
  for (let i = 0; i < 4; i++){
    const a = ri(25, 48), bb = ri(15, 35), have = pick([50, 60, 70, 80]), [x] = names(1), tot = a + bb;
    if (tot > have){ M('M.2.2', 3, `${x} has $${have}. ${x} wants a game for $${a} and a book for $${bb}. Does ${x} have enough money? How much more or less?`, `No, ${x} needs $${tot - have} more.`, [`Yes, ${x} has $${tot - have} left.`, `No, ${x} needs $${tot} more.`, `Yes, ${x} has $${have - a} left.`],
      `Step 1: add the prices: $${a} + $${bb} = $${tot}.\nStep 2: $${tot} is more than $${have}. $${tot} − $${have} = $${tot - have} more is needed.`); }
    else M('M.2.2', 3, `${x} has $${have}. ${x} buys a game for $${a} and a book for $${bb}. How much money does ${x} have left?`, `$${have - tot}`, [`$${tot}`, `$${have - a}`, `$${have - bb}`], `Step 1: add the prices: $${a} + $${bb} = $${tot}.\nStep 2: subtract from what ${x} has: $${have} − $${tot} = $${have - tot}.`);
  }
  /* Shapes: riddles, quadrilaterals, symmetry */
  const R2 = [['I have 5 sides and 5 angles. What shape am I?', 'pentagon', ['hexagon', 'quadrilateral', 'triangle']], ['I have 6 sides and 6 angles. What shape am I?', 'hexagon', ['pentagon', 'quadrilateral', 'octagon']],
    ['I have 4 sides. None of my angles are square corners. All my sides are the same length. What shape am I?', 'rhombus', ['square', 'rectangle', 'trapezoid']],
    ['I have 4 sides. Only 2 of my sides are parallel. What shape am I?', 'trapezoid', ['square', 'rectangle', 'rhombus']], ['I have 8 sides and 8 angles. What shape am I?', 'octagon', ['hexagon', 'pentagon', 'quadrilateral']]];
  for (const [q, a, w] of R2) M('GR.1.1', 3, q, a, w, `Step 1: count the sides and angles, then check the other clues.\nStep 2: the only shape that fits every clue is a ${a}.`);
  M('GR.1.1', 3, 'Which shape is a quadrilateral but NOT a rectangle?', 'trapezoid', ['square', 'rectangle', 'a shape with 4 square corners'], 'Step 1: a quadrilateral is any shape with 4 sides. A rectangle has 4 square corners.\nStep 2: a square has 4 square corners, so it is a rectangle too. A trapezoid has 4 sides but not 4 square corners.');
  M('GR.1.2', 3, 'Which is true about a pentagon and a hexagon?', 'The hexagon has 1 more side than the pentagon.', ['The pentagon has more sides.', 'They have the same number of sides.', 'The hexagon has 2 more sides than the pentagon.'], 'Step 1: a pentagon has 5 sides. A hexagon has 6 sides.\nStep 2: 6 − 5 = 1, so the hexagon has 1 more side.');
  M('GR.1.3', 3, 'Which word has a line of symmetry through every letter if you fold it left to right? (Look at the capital letters.)', 'MOM', ['DOG', 'CAT', 'FISH'], 'Step 1: a line of symmetry splits a shape into two matching halves.\nStep 2: M and O both match when folded down the middle. D, G, C, F and S do not.');
  M('GR.1.3', 3, 'How many lines of symmetry does a square have?', '4', ['2', '1', '0'], 'Step 1: fold a square up and down, and side to side: those are 2 lines.\nStep 2: you can also fold along each of the 2 diagonals. That makes 4 lines.');
  /* Perimeter */
  for (let i = 0; i < 6; i++){
    const l = ri(6, 15), w = ri(3, l - 1), [p] = names(1);
    M('GR.2.2', 3, `${p}'s garden is a rectangle ${l} feet long and ${w} feet wide. ${p} puts a fence all the distance around. How many feet of fence does ${p} need?`, `${2 * l + 2 * w} feet`, [`${l + w} feet`, `${l * w} feet`, `${2 * l + w} feet`],
      `Step 1: a rectangle has 2 long sides and 2 short sides. Perimeter = length + width + length + width.\nStep 2: ${l} + ${w} + ${l} + ${w} = ${2 * l + 2 * w} feet.`);
  }
  for (let i = 0; i < 5; i++){
    const a = ri(4, 12), bb = ri(5, 12), c = ri(Math.abs(a - bb) + 2, a + bb - 2), P = a + bb + c;
    M('GR.2.2', 3, `A triangle has a perimeter of ${P} inches. Two of its sides are ${a} inches and ${bb} inches. How long is the third side?`, `${c} inches`, [`${a + bb} inches`, `${P + a + bb} inches`, `${P - a} inches`],
      `Step 1: perimeter is all the sides added: ${a} + ${bb} + ? = ${P}.\nStep 2: add the known sides: ${a} + ${bb} = ${a + bb}.\nStep 3: ${P} − ${a + bb} = ${c} inches.`);
  }
  for (let i = 0; i < 4; i++){
    const s2 = ri(3, 9);
    M('GR.2.1', 3, `A square tile has sides that are ${s2} centimeters long. What is the perimeter of the tile?`, `${4 * s2} centimeters`, [`${2 * s2} centimeters`, `${s2 * s2} centimeters`, `${3 * s2} centimeters`],
      `Step 1: a square has 4 sides, all the same length. Perimeter = side + side + side + side.\nStep 2: ${s2} + ${s2} + ${s2} + ${s2} = ${4 * s2} centimeters.`);
  }
  /* Data: bar graph, two steps */
  const BG = [['Favorite sport', ['Soccer', 'Swim', 'Tennis', 'Track']], ['Books read', ['Ava', 'Ben', 'Cai', 'Dee']], ['Fruit sold', ['Apples', 'Pears', 'Plums', 'Kiwis']]];
  for (let i = 0; i < 9; i++){
    const [title, cs] = pick(BG), v = cs.map(() => ri(2, 18)), hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v)), kind = i % 3;
    if (new Set(v).size < 4){ i--; continue; }
    const fig = { fig: { k: 'bars', title, rows: cs.map((c, j) => [c, v[j]]), max: 20, step: 2 } }, o = [0, 1, 2, 3].filter(j => j !== hi && j !== lo);
    if (kind === 0) M('DP.1.2', 3, `The bar graph is called "${title}". How much taller is the bar for ${cs[hi]} than the bar for ${cs[lo]}?`, v[hi] - v[lo], [v[hi] + v[lo], v[hi], v[lo]], `Step 1: read the bars: ${cs[hi]} ${v[hi]}, ${cs[lo]} ${v[lo]}.\nStep 2: ${v[hi]} − ${v[lo]} = ${v[hi] - v[lo]}.`, fig);
    else if (kind === 1) M('DP.1.2', 3, `The bar graph is called "${title}". What is the total for ${cs[o[0]]} and ${cs[o[1]]} together?`, v[o[0]] + v[o[1]], [v.reduce((a, b) => a + b, 0), Math.abs(v[o[0]] - v[o[1]]), v[o[0]] + v[o[1]] + 2], `Step 1: read each bar: ${cs[o[0]]} ${v[o[0]]}, ${cs[o[1]]} ${v[o[1]]}.\nStep 2: ${v[o[0]]} + ${v[o[1]]} = ${v[o[0]] + v[o[1]]}.`, fig);
    else { const tot = v.reduce((a, b) => a + b, 0); M('DP.1.2', 3, `The bar graph is called "${title}". What is the total of all four bars?`, tot, [tot - v[lo], tot + 2, v[hi] + v[lo]], `Step 1: read every bar: ${v.join(', ')}.\nStep 2: add two at a time: ${v[0]} + ${v[1]} = ${v[0] + v[1]}, ${v[2]} + ${v[3]} = ${v[2] + v[3]}.\nStep 3: ${v[0] + v[1]} + ${v[2] + v[3]} = ${tot}.`, fig); }
  }
  g.done();
})();
}
