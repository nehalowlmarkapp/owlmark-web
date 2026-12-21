/* Open-ended, typed-equation, shape-drawing and graph-building math questions for Grades 3-5.
   Why: state tests such as Ohio's State Tests ask children to create an equation, enter a number that fits a rule
   (more than one right answer), draw a shape on a grid, or finish a bar graph or line plot, far more often than
   they ask plain multiple choice. app.js grades these by meaning (eqnOk, ruleOk, shapeOk, type 'bars').
   Original content: our own contexts, numbers and wording. Fixed lists, so ids stay stable (g3o-, g4o-, g5o-).
   Every explanation uses numbered steps; step 1 is the hint and never gives the answer away. Loaded after m-expr.js. */
{
const BANK = window.OWL_BANK;
const report = { added: {}, bad: [] }, out = {};
const N = n => Number(n).toLocaleString('en-US');
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
function put(key, it){
  const codes = [].concat(it.code), code = codes.find(c => catFor(key, c)); if (!code){ report.bad.push(it.id + ': no category for ' + codes.join('/')); return; }
  const first = String(it.why).split('\n')[0];
  if (!/^Step 1:/.test(first) || !/\nWhy/.test(it.why)) report.bad.push(it.id + ': explanation needs Step 1 and a Why line');
  const { code: _c, ...rest } = it; (out[key] = out[key] || []).push({ ...rest, cat: catFor(key, code), align: { 'FL-BEST': code } });
}
const ids = {}; const idf = g => `g${g}o-${String(ids[g] = (ids[g] || 0) + 1).padStart(4, '0')}`;
const ENT = (g, code, diff, stem, ex, shownAns, extra, why) => put(String(g), { id: idf(g), code, diff, type: 'entry', unit: '', stem, answer: ex, shownAns, why, ...extra });
const GRID = { x: [0, 8], y: [0, 8] };
const SHP = (g, code, diff, stem, answer, why, o = {}) => put(String(g), { id: idf(g), code, diff, type: 'plot', stem, grid: GRID, n: answer.pts.length, answer, why, ...o });
const BAR = (g, code, diff, stem, o, why) => put(String(g), { id: idf(g), code, diff, type: 'bars', stem, why, ...o });
const tbl = (h, rows) => ({ fig: { k: 'tbl', h, rows: rows.map(r => r.map(String)) } });

/* ======================= Grade 3 ======================= */
{ const G = 3;
  // Related multiplication equation for a division fact.
  [[42, 6, 7], [56, 8, 7], [36, 4, 9], [63, 9, 7], [48, 6, 8], [72, 8, 9]].forEach(([p, a, b]) =>
    ENT(G, ['MA.3.AR.2.1', 'MA.3.AR.2.3', 'MA.3.NSO.2.4'], 2, `The division equation ${p} ÷ ${a} = ${b} is true. Type a multiplication equation that uses the same three numbers.`, `${a} × ${b} = ${p}`, `${a} × ${b} = ${p} (or ${b} × ${a} = ${p})`,
      { eqn: { kind: 'fact', nums: [p, a, b], op: '*' } },
      `Step 1: Division and multiplication undo each other. The number being divided is the product in the multiplication equation.\nStep 2: In ${p} ÷ ${a} = ${b}, the number being divided is ${p}. The other two numbers, ${a} and ${b}, are the factors.\nStep 3: Write the factors times each other equal to the product: ${a} × ${b} = ${p}.\nWhy does this work? If ${p} things split into ${a} equal groups gives ${b} in each group, then ${a} groups of ${b} make ${p}.`));
  // Area equation instead of counting squares.
  [[4, 6, 'garden bed', 'feet'], [3, 8, 'rug', 'feet'], [5, 7, 'poster', 'inches'], [6, 9, 'patio', 'feet']].forEach(([w, l, thing, u]) =>
    ENT(G, ['MA.3.GR.2.2', 'MA.3.GR.2.1'], 2, `A rectangular ${thing} is ${l} ${u} long and ${w} ${u} wide. Ravi covers a drawing of it with unit squares and counts them one by one to find the area. Type a multiplication equation that shows a faster way to find the area.`, `${l} × ${w} = ${l * w}`, `${l} × ${w} = ${l * w} (or ${w} × ${l} = ${l * w})`,
      { eqn: { kind: 'fact', nums: [w, l, l * w], op: '*' } },
      `Step 1: The unit squares sit in equal rows. Think about how many rows there are and how many squares are in each row.\nStep 2: There are ${w} rows with ${l} squares in each row.\nStep 3: Equal rows mean multiplication: ${l} × ${w} = ${l * w}. The area is ${l * w} square ${u}.\nWhy multiply? Counting ${w} rows of ${l} is the same as adding ${l} again and again, ${w} times, and multiplication does that in one step.`));
  // Equation with a letter for the unknown.
  [[35, 5, 'beads', 'strings', 'b', 'the number of beads on each string', 'Mia puts 35 beads on 5 strings. Each string gets the same number of beads.'],
   [48, 6, 'muffins', 'trays', 'm', 'the number of muffins on each tray', 'A baker places 48 muffins on 6 trays. Each tray holds the same number of muffins.'],
   [54, 9, 'stickers', 'pages', 's', 'the number of stickers on each page', 'Theo sticks 54 stickers on 9 pages. Each page has the same number of stickers.'],
   [32, 4, 'players', 'teams', 'p', 'the number of players on each team', 'A coach splits 32 players into 4 teams of equal size.']].forEach(([tot, n, what, grp, v, means, story]) =>
    ENT(G, ['MA.3.AR.2.3', 'MA.3.AR.1.2'], 3, `${story} Let ${v} stand for ${means}. Type an equation with ${v} that matches the story. Use the numbers ${tot} and ${n}. You may use × or ÷.`, `${n} × ${v} = ${tot}`, `${n} × ${v} = ${tot} (or ${tot} ÷ ${n} = ${v})`,
      { eqn: { kind: 'eq', v, root: tot / n, nums: [tot, n] } },
      `Step 1: Find the total, the number of equal groups, and what is unknown.\nStep 2: The total is ${tot} ${what}. There are ${n} ${grp}. The unknown, ${v}, is how many are in each group.\nStep 3: Groups times the number in each group equals the total: ${n} × ${v} = ${tot}. You could also write ${tot} ÷ ${n} = ${v}.\nWhy use a letter? The letter holds the place of the number you do not know yet, so the equation can still tell the whole story.`));
  // A number that fits a rounding rule.
  [[700, 720, 'greater'], [400, 380, 'less'], [900, 930, 'greater'], [300, 270, 'less']].forEach(([h, lim, dir]) => { const gt = dir === 'greater';
    ENT(G, 'MA.3.NSO.1.4', 3, `Type a whole number that rounds to ${h} when rounded to the nearest hundred and is ${dir} than ${lim}.`, gt ? lim + 10 : lim - 10, `Any whole number from ${gt ? lim + 1 : h - 50} to ${gt ? h + 49 : lim - 1}, such as ${gt ? lim + 10 : lim - 10}`,
      { rule: gt ? { int: true, ge: lim + 1, le: h + 49 } : { int: true, ge: h - 50, le: lim - 1 } },
      `Step 1: Find the lowest and highest whole numbers that round to ${h}. Numbers halfway or more to the next hundred round up.\nStep 2: The numbers from ${h - 50} to ${h + 49} round to ${h}.\nStep 3: The number must also be ${dir} than ${lim}, so it can be any whole number from ${gt ? lim + 1 : h - 50} to ${gt ? h + 49 : lim - 1}. One answer is ${gt ? lim + 10 : lim - 10}.\nWhy is there more than one answer? Rounding puts many numbers into the same hundred, so a whole group of numbers fits.`); });
  // A multiple inside a range.
  [[6, 40, 60], [8, 50, 75], [7, 30, 50], [9, 60, 85]].forEach(([k, lo, hi]) => { const ex = Math.ceil((lo + 1) / k) * k, all = []; for (let v = ex; v < hi; v += k) all.push(v);
    ENT(G, ['MA.3.AR.3.2', 'MA.3.NSO.2.4'], 2, `Type a multiple of ${k} that is greater than ${lo} and less than ${hi}.`, ex, `${all.join(', ').replace(/, ([^,]*)$/, ' or $1')}`,
      { rule: { mult: k, gt: lo, lt: hi } },
      `Step 1: A multiple of ${k} is what you get when you multiply ${k} by a whole number. Skip count by ${k} until you pass ${lo}.\nStep 2: ${k} × ${ex / k - 1} = ${ex - k}, which is not greater than ${lo}. ${k} × ${ex / k} = ${ex}, which is.\nStep 3: Keep going until you reach ${hi}: ${all.join(', ')}. Any of these is right.\nWhy skip count? Every multiple of ${k} is ${k} more than the one before it, so skip counting lists them all.`); });
  // Shapes on a grid.
  SHP(G, ['MA.3.GR.1.2', 'MA.3.GR.2.2'], 2, 'Plot four points to make a square. Each corner must be where grid lines cross.', { shape: 'square', pts: [[1, 1], [4, 1], [4, 4], [1, 4]] },
    'Step 1: A square has four sides of the same length and four square corners.\nStep 2: Pick a starting corner, then count the same number of units across for the next corner.\nStep 3: Count that same number of units up for the last two corners. For example, corners 3 units apart: (1, 1), (4, 1), (4, 4), (1, 4).\nWhy must the sides match? If the sides were different lengths, the shape would be a rectangle that is not a square.');
  SHP(G, ['MA.3.GR.1.2', 'MA.3.GR.2.2'], 2, 'Plot four points to make a rectangle that is not a square.', { shape: 'rectns', pts: [[1, 1], [6, 1], [6, 3], [1, 3]] },
    'Step 1: A rectangle has four square corners, and its opposite sides match. A square is the special rectangle whose four sides are all the same.\nStep 2: Make the shape longer one way than the other. Count more units across than up.\nStep 3: One answer is 5 units across and 2 units up: (1, 1), (6, 1), (6, 3), (1, 3).\nWhy is a square not allowed here? The question asks for a rectangle whose length and width are different.');
  [[12, [[1, 1], [5, 1], [5, 4], [1, 4]], '4 × 3'], [18, [[1, 1], [7, 1], [7, 4], [1, 4]], '6 × 3'], [20, [[1, 1], [6, 1], [6, 5], [1, 5]], '5 × 4']].forEach(([A, pts, ex]) =>
    SHP(G, ['MA.3.GR.2.2', 'MA.3.GR.2.3'], 3, `Each small square on the grid is 1 square unit. Plot four points to make a rectangle with an area of ${A} square units.`, { shape: 'rect', area: A, pts },
      `Step 1: The area of a rectangle is its length times its width. Think of two whole numbers that multiply to make the area you need.\nStep 2: ${ex} = ${A}, so a rectangle with those side lengths works.\nStep 3: Plot the corners that far apart, for example ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}.\nWhy is there more than one answer? Different pairs of numbers can multiply to ${A}, and the rectangle can sit anywhere on the grid.`));
  [[14, [[1, 1], [5, 1], [5, 4], [1, 4]], 4, 3], [16, [[1, 1], [6, 1], [6, 4], [1, 4]], 5, 3]].forEach(([P, pts, l, w]) =>
    SHP(G, ['MA.3.GR.2.3', 'MA.3.GR.2.2'], 3, `Each side of a small grid square is 1 unit long. Plot four points to make a rectangle with a perimeter of ${P} units.`, { shape: 'rect', perim: P, pts },
      `Step 1: Perimeter is the distance all the way around. A rectangle has two lengths and two widths, so one length plus one width is half the perimeter.\nStep 2: Half of ${P} is ${P / 2}. Pick a length and a width that add to ${P / 2}, such as ${l} and ${w}.\nStep 3: Plot corners ${l} units across and ${w} units up, for example ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}. Check: ${l} + ${w} + ${l} + ${w} = ${P}.\nWhy half? Going around a rectangle you walk the length twice and the width twice.`));
  // Build a bar graph from clues.
  [['Books Read in One Week', 'Student', 'Number of Books', ['Ana', 'Ben', 'Cal', 'Dee'], [4, null, 6, null], [4, 8, 6, 3], 'Ben read 2 times as many books as Ana. The four students read 21 books in all.', 'Ben', 'Dee', 'Ana', 4, 2],
    ['Goals Scored This Season', 'Player', 'Number of Goals', ['Kai', 'Lena', 'Milo', 'Nia'], [3, null, 5, null], [3, 9, 5, 7], 'Lena scored 3 times as many goals as Kai. The four players scored 24 goals in all.', 'Lena', 'Nia', 'Kai', 3, 3]].forEach(([title, xl, yl, cats, given, ans, clue, a1, a2, base, bv, k]) => { const tot = ans.reduce((s, x) => s + x, 0), known = ans[0] + ans[1] + ans[2];
    BAR(G, ['MA.3.DP.1.1', 'MA.3.DP.1.2'], 3, `The bar graph shows some of the data for ${title.toLowerCase()}. ${clue} Finish the bar graph by setting the bars for ${a1} and ${a2}.`, { title, xl, yl, cats, given, answer: ans, max: 10, step: 1 },
      `Step 1: Start with the bar you can work out from one clue. ${a1}'s number depends only on ${base}'s bar.\nStep 2: ${base}'s bar shows ${bv}. ${k} times ${bv} is ${k} × ${bv} = ${ans[1]}, so ${a1}'s bar goes to ${ans[1]}.\nStep 3: Add the three bars you know: ${ans[0]} + ${ans[1]} + ${ans[2]} = ${known}. The total is ${tot}, so ${a2}'s bar is ${tot} − ${known} = ${ans[3]}.\nWhy do the total last? You can only subtract from the total after you know every other bar.`); });
  // Bar graph with a scale of 2 from a table.
  [['Favorite Fruit', 'Fruit', 'Number of Votes', ['Apple', 'Grape', 'Peach', 'Melon'], [8, 5, 10, 3]], ['Pets at the Fair', 'Pet', 'Number of Pets', ['Dog', 'Cat', 'Bird', 'Fish'], [9, 6, 4, 7]]].forEach(([title, xl, yl, cats, ans]) =>
    BAR(G, ['MA.3.DP.1.1', 'MA.3.DP.1.2'], 2, `The table shows the data for a bar graph. On the graph, each grid line stands for 2. Set each bar to match the table.`, { title, xl, yl, cats, answer: ans, max: 10, step: 2, inc: 1, ...tbl([xl, yl], cats.map((c, j) => [c, ans[j]])) },
      `Step 1: Look at the scale on the side. The grid lines count by 2, so a number between two lines is halfway between them.\nStep 2: Even numbers end right on a grid line. For example, ${cats[ans.findIndex(x => x % 2 === 0)]} has ${ans.find(x => x % 2 === 0)}, which is on a line.\nStep 3: Odd numbers end halfway between two lines. For example, ${cats[ans.findIndex(x => x % 2)]} has ${ans.find(x => x % 2)}, which is halfway between ${ans.find(x => x % 2) - 1} and ${ans.find(x => x % 2) + 1}.\nWhy check the scale first? If each line stood for 1, the same bars would show different numbers.`));
  // Line plot from a list.
  [['Number of Pets in Each Family', 'Number of Pets', [0, 1, 1, 2, 2, 2, 3, 1, 4, 2], ['0', '1', '2', '3', '4']], ['Books Read This Month', 'Number of Books', [2, 3, 3, 5, 4, 3, 2, 6, 4, 3], ['2', '3', '4', '5', '6']]].forEach(([title, xl, data, cats]) => { const ans = cats.map(c => data.filter(d => d === +c).length);
    BAR(G, ['MA.3.DP.1.1', 'MA.3.DP.1.2'], 2, `A class collected this data: ${data.join(', ')}. Make a line plot of the data. Put one X above a number for each time it appears.`, { style: 'dot', title, xl, cats, answer: ans, max: 5, step: 1 },
      `Step 1: Go through the list one number at a time. Each number in the list gets one X above it on the line plot.\nStep 2: Count how many times each number appears: ${cats.map((c, j) => `${c} appears ${ans[j]} time${ans[j] === 1 ? '' : 's'}`).join(', ')}.\nStep 3: Stack that many Xs above each number. Check: the Xs add up to ${data.length}, the same as the number of data values.\nWhy check the total? If the number of Xs does not match the number of data values, one was missed or counted twice.`); });
}

/* ======================= Grade 4 ======================= */
{ const G = 4;
  // Multiplicative comparison equation with a letter.
  [[1240, 5, 't', 'trees', 'A club planted 1,240 trees this year. That is 5 times as many trees as it planted last year.', 'the number of trees planted last year'],
   [1560, 6, 'c', 'cans', 'A school collected 1,560 cans this month. That is 6 times as many cans as it collected last month.', 'the number of cans collected last month'],
   [2016, 8, 'v', 'visitors', 'A museum had 2,016 visitors on Saturday. That is 8 times as many visitors as it had on Monday.', 'the number of visitors on Monday'],
   [945, 7, 'p', 'pages', 'Omar has read 945 pages this year. That is 7 times as many pages as his little sister has read.', 'the number of pages his sister has read']].forEach(([tot, k, v, what, story, means]) =>
    ENT(G, ['MA.4.AR.2.2', 'MA.4.AR.1.1'], 3, `${story} Let ${v} stand for ${means}. Type a multiplication equation with ${v} that matches the story.`, `${k} × ${v} = ${N(tot)}`, `${k} × ${v} = ${N(tot)} (or ${v} × ${k} = ${N(tot)})`,
      { eqn: { kind: 'eq', v, root: tot / k, must: '*', nums: [tot, k] } },
      `Step 1: "Times as many" tells you to multiply. Decide which amount is the bigger one and which is unknown.\nStep 2: The bigger amount is ${N(tot)} ${what}. The smaller amount is unknown, so call it ${v}.\nStep 3: ${k} times the smaller amount equals the bigger amount: ${k} × ${v} = ${N(tot)}.\nWhy not ${k} × ${N(tot)}? That would make the smaller amount even bigger than ${N(tot)}. The story says ${N(tot)} is already the bigger amount.`));
  // Addition or subtraction equation with a letter.
  [[3250, 1875, 'm', 'A truck driver must travel 3,250 miles. She has already driven 1,875 miles.', 'the number of miles she still has to drive', '+'],
   [5400, 2650, 's', 'A stadium has 5,400 seats. So far, 2,650 seats are filled.', 'the number of empty seats', '+']].forEach(([tot, part, v, story, means]) =>
    ENT(G, ['MA.4.AR.2.2', 'MA.4.NSO.2.1', 'MA.4.AR.1.1'], 2, `${story} Let ${v} stand for ${means}. Type an equation with ${v} that matches the story.`, `${N(part)} + ${v} = ${N(tot)}`, `${N(part)} + ${v} = ${N(tot)} (or ${N(tot)} − ${N(part)} = ${v})`,
      { eqn: { kind: 'eq', v, root: tot - part, nums: [tot, part] } },
      `Step 1: Find the whole amount and the part you already know. The unknown is the other part.\nStep 2: The whole is ${N(tot)}. The known part is ${N(part)}. The unknown part is ${v}.\nStep 3: Part plus part equals the whole: ${N(part)} + ${v} = ${N(tot)}. You could also write ${N(tot)} − ${N(part)} = ${v}.\nWhy are both equations right? Addition and subtraction undo each other, so they describe the same story.`));
  // Place-value riddle.
  [[4372, 7, 1], [5368, 6, 1], [2915, 9, 2], [8143, 4, 1]].forEach(([num, d, pl]) => { const names = ['ones', 'tens', 'hundreds', 'thousands'], val = d * 10 ** pl, ex = pl === 1 ? 1000 + d * 100 + 23 : d * 1000 + 123;
    const exOk = String(ex).split(String(d)).length - 1 === 1 ? ex : (pl === 1 ? 2000 + d * 100 + 13 : d * 1000 + 213);
    ENT(G, 'MA.4.NSO.1.1', 3, `Jo writes the number ${N(num)}. Type a 4-digit whole number in which the digit ${d} is worth 10 times as much as it is worth in Jo's number. Use the digit ${d} only once.`, exOk, `Any 4-digit number with ${d} in the ${names[pl + 1]} place and no other ${d}, such as ${N(exOk)}`,
      { rule: { digits: 4, at: { [pl + 1]: d }, count: { [d]: 1 } } },
      `Step 1: Find the place of the digit ${d} in Jo's number and what it is worth there.\nStep 2: In ${N(num)}, the ${d} is in the ${names[pl]} place, so it is worth ${N(val)}.\nStep 3: Ten times ${N(val)} is ${N(val * 10)}. That means the ${d} must be in the ${names[pl + 1]} place. The other digits can be anything except ${d}, for example ${N(exOk)}.\nWhy the next place to the left? Each place is worth 10 times the place to its right.`); });
  // A decimal between two decimals.
  [[2.07, 2.3], [5.4, 5.52], [0.6, 0.75], [3.09, 3.2]].forEach(([lo, hi]) => { const ex = Math.round((lo + hi) / 2 * 100) / 100;
    ENT(G, ['MA.4.NSO.1.5', 'MA.4.FR.1.2', 'MA.4.FR.1.4'], 2, `Type a number that is greater than ${lo} and less than ${hi}.`, ex, `Any number between ${lo} and ${hi}, such as ${ex}`,
      { rule: { gt: lo, lt: hi, dec: true } },
      `Step 1: Write both numbers with the same number of decimal places so they are easy to compare.\nStep 2: ${lo} is ${lo.toFixed(2)} and ${hi} is ${hi.toFixed(2)}.\nStep 3: Pick a number of hundredths between them, such as ${ex.toFixed(2)}.\nWhy add a zero? ${hi} and ${hi.toFixed(2)} are the same amount, and matching places lets you compare digit by digit.`); });
  // Rounding rule and prime numbers.
  [[26000, 25800, 'less'], [43000, 43200, 'greater'], [70000, 69750, 'less']].forEach(([th, lim, dir]) => { const gt = dir === 'greater', lo = gt ? lim + 1 : th - 500, hi = gt ? th + 499 : lim - 1, ex = gt ? lim + 100 : lim - 100;
    ENT(G, 'MA.4.NSO.1.4', 3, `Type a whole number that rounds to ${N(th)} when rounded to the nearest thousand and is ${dir} than ${N(lim)}.`, ex, `Any whole number from ${N(lo)} to ${N(hi)}, such as ${N(ex)}`,
      { rule: { int: true, ge: lo, le: hi } },
      `Step 1: Find the lowest and highest whole numbers that round to ${N(th)}. Look at the hundreds digit: 5 or more rounds up.\nStep 2: The numbers from ${N(th - 500)} to ${N(th + 499)} round to ${N(th)}.\nStep 3: The number must also be ${dir} than ${N(lim)}, so any whole number from ${N(lo)} to ${N(hi)} works. One answer is ${N(ex)}.\nWhy is there more than one answer? A thousand different whole numbers round to the same thousand.`); });
  [[20, 30, [23, 29]], [40, 50, [41, 43, 47]], [30, 40, [31, 37]]].forEach(([lo, hi, pr]) =>
    ENT(G, 'MA.4.AR.3.1', 2, `Type a prime number that is greater than ${lo} and less than ${hi}.`, pr[0], pr.join(' or '),
      { rule: { prime: true, gt: lo, lt: hi } },
      `Step 1: A prime number has exactly two factors, 1 and itself. Cross out the numbers between ${lo} and ${hi} that have other factors.\nStep 2: Cross out the even numbers (2 is a factor), the numbers that end in 5 (5 is a factor), and the multiples of 3 and 7.\nStep 3: The numbers left are ${pr.join(' and ')}. Each has only 1 and itself as factors.\nWhy test only small factors? If a number below ${hi} had a bigger factor, it would also have a small partner factor that you would already have found.`));
  // Shapes: rectangle with both perimeter and area given; right triangle; one pair of parallel sides.
  [[16, 15, [[1, 1], [6, 1], [6, 4], [1, 4]], 5, 3], [20, 24, [[1, 1], [7, 1], [7, 5], [1, 5]], 6, 4], [18, 14, [[1, 1], [8, 1], [8, 3], [1, 3]], 7, 2]].forEach(([P, A, pts, l, w]) =>
    SHP(G, ['MA.4.GR.2.1', 'MA.4.GR.2.2'], 4, `Each small grid square is 1 unit long on each side. Plot four points to make a rectangle that has a perimeter of ${P} units and an area of ${A} square units.`, { shape: 'rect', perim: P, area: A, pts },
      `Step 1: Use the perimeter first. One length plus one width is half the perimeter.\nStep 2: Half of ${P} is ${P / 2}. List pairs that add to ${P / 2}, then multiply each pair to find its area.\nStep 3: ${l} + ${w} = ${P / 2} and ${l} × ${w} = ${A}, so the rectangle is ${l} units by ${w} units. Plot corners such as ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}.\nWhy check both? Many rectangles share a perimeter of ${P}, but only one pair of side lengths also gives an area of ${A}.`));
  SHP(G, ['MA.4.GR.1.1', 'MA.4.GR.1.2'], 2, 'Plot three points to make a right triangle.', { shape: 'righttri', pts: [[1, 1], [5, 1], [1, 4]] },
    'Step 1: A right triangle has one right angle, which is a square corner like the corner of a page.\nStep 2: Grid lines cross at right angles. Put one corner on a crossing, a second corner straight across from it, and a third corner straight up from it.\nStep 3: For example, (1, 1), (5, 1) and (1, 4). The sides that meet at (1, 1) follow the grid lines, so they make a right angle.\nWhy use the grid lines? A side that goes straight across and a side that goes straight up always meet in a square corner.');
  SHP(G, ['MA.4.GR.1.1', 'MA.4.GR.1.2'], 3, 'Plot four points to make a four-sided shape that has exactly one pair of parallel sides.', { shape: 'trap', pts: [[1, 1], [7, 1], [5, 4], [2, 4]] },
    'Step 1: Parallel sides stay the same distance apart and never meet, like the two rails of a train track.\nStep 2: Make the top and bottom sides both go straight across, so they are parallel. Give them different lengths.\nStep 3: Join their ends. For example, (1, 1), (7, 1), (5, 4), (2, 4). The slanted sides lean toward each other, so they are not parallel.\nWhy different lengths? If the top and bottom were the same length and lined up, the other two sides would be parallel too, and the shape would have two pairs.');
  // Build a line plot and a bar graph.
  [['Lengths of Leaves', 'Length (inches)', ['2', '2 1/2', '3', '3 1/2', '4'], ['3', '2 1/2', '3', '4', '3 1/2', '3', '2', '2 1/2', '3', '3 1/2']],
   ['Rain Each Day', 'Rain (inches)', ['0', '1/4', '1/2', '3/4', '1'], ['1/4', '0', '1/2', '1/4', '1/4', '1', '0', '1/2', '1/4', '3/4']]].forEach(([title, xl, cats, data]) => { const ans = cats.map(c => data.filter(d => d === c).length);
    BAR(G, ['MA.4.DP.1.1', 'MA.4.DP.1.3', 'MA.4.DP.1.2'], 3, `A class recorded this data: ${data.join(', ')}. Make a line plot of the data. Put one X above a number for each time it appears.`, { style: 'dot', title, xl, cats, answer: ans, max: 5, step: 1 },
      `Step 1: Go through the list one value at a time. Each value in the list gets one X above it.\nStep 2: Count how many times each value appears: ${cats.map((c, j) => `${c} appears ${ans[j]} time${ans[j] === 1 ? '' : 's'}`).join(', ')}.\nStep 3: Stack that many Xs above each number. Check: the Xs add up to ${data.length}, the number of values in the list.\nWhy keep the fractions in order on the line? A line plot is a number line, so the values must be spaced from least to greatest.`); });
  [['Tickets Sold', 'Day', 'Number of Tickets', ['Mon', 'Tue', 'Wed', 'Thu'], [20, null, 35, null], [20, 40, 35, 25], 'On Tuesday, 2 times as many tickets were sold as on Monday. In all, 120 tickets were sold on the four days.', 'Tuesday', 'Thursday', 'Monday', 20, 2],
   ['Miles Biked', 'Week', 'Miles', ['Week 1', 'Week 2', 'Week 3', 'Week 4'], [15, null, 30, null], [15, 45, 30, 10], 'In Week 2, Priya biked 3 times as far as in Week 1. She biked 100 miles in all four weeks.', 'Week 2', 'Week 4', 'Week 1', 15, 3]].forEach(([title, xl, yl, cats, given, ans, clue, a1, a2, base, bv, k]) => { const tot = ans.reduce((s, x) => s + x, 0), known = ans[0] + ans[1] + ans[2];
    BAR(G, ['MA.4.DP.1.1', 'MA.4.DP.1.3', 'MA.4.AR.1.1'], 4, `The bar graph shows some of the data. Each grid line stands for 10. ${clue} Finish the bar graph by setting the bars for ${a1} and ${a2}.`, { title, xl, yl, cats, given, answer: ans, max: 50, step: 10, inc: 5 },
      `Step 1: Read the scale: each grid line is 10, and halfway between two lines is 5 more. Start with the bar that depends on only one clue.\nStep 2: The bar for ${base} shows ${bv}. ${k} × ${bv} = ${ans[1]}, so the bar for ${a1} goes to ${ans[1]}.\nStep 3: Add the three bars you know: ${ans[0]} + ${ans[1]} + ${ans[2]} = ${known}. The total is ${tot}, so the bar for ${a2} is ${tot} − ${known} = ${ans[3]}.\nWhy leave the total for last? You need every other bar before you can subtract from the total.`); });
}

/* ======================= Grade 5 ======================= */
{ const G = 5;
  // Words to an expression.
  [['Add 8 and 4, then multiply the sum by 6.', 72, [4, 6, 8], '(8 + 4) × 6', '+', 'sum', '8 + 4'],
   ['Subtract 5 from 20, then multiply the difference by 3.', 45, [3, 5, 20], '(20 − 5) × 3', '-', 'difference', '20 − 5'],
   ['Divide 48 by 6, then add 9.', 17, [6, 9, 48], '48 ÷ 6 + 9', '/', 'quotient', '48 ÷ 6'],
   ['Multiply 7 by the sum of 12 and 3.', 105, [3, 7, 12], '7 × (12 + 3)', '+', 'sum', '12 + 3'],
   ['Subtract the product of 4 and 5 from 50.', 30, [4, 5, 50], '50 − 4 × 5', '*', 'product', '4 × 5']].forEach(([words, value, nums, ex, op, nm, inner]) =>
    ENT(G, ['MA.5.AR.2.1', 'MA.5.AR.2.2'], 3, `Type a numerical expression that matches these words: "${words}" Do not work out the answer.`, ex, ex,
      { eqn: { kind: 'expr', value, nums, op: op === '-' ? '-' : op } },
      `Step 1: Find the part that has to happen first. Words like "the ${nm}" name a result that is then used in the next step.\nStep 2: The first part is ${inner}. ${/\(/.test(ex) ? 'Put it in parentheses so it is done first.' : 'Multiplication and division are already done before addition and subtraction, so no parentheses are needed.'}\nStep 3: Write the rest around it: ${ex}.\nWhy do parentheses matter? Without them the order of operations could do a different step first and change the value.`));
  // Equation with a letter from a two-step story.
  [[24, 9, 15, 'm', 'A box holds 24 markers. An art teacher has 9 full boxes and 15 loose markers.', 'the total number of markers', 231],
   [36, 12, 20, 's', 'A bus has 36 seats. A school fills 12 buses and still has 20 students waiting.', 'the total number of students', 452],
   [18, 25, 40, 'c', 'A tray holds 18 cookies. A bakery fills 25 trays and has 40 cookies left over.', 'the total number of cookies', 490]].forEach(([per, n, extra, v, story, means, tot]) =>
    ENT(G, ['MA.5.AR.2.4', 'MA.5.AR.1.1'], 3, `${story} Let ${v} stand for ${means}. Type an equation with ${v} that matches the story. Use the numbers ${per}, ${n} and ${extra}.`, `${n} × ${per} + ${extra} = ${v}`, `${n} × ${per} + ${extra} = ${v}`,
      { eqn: { kind: 'eq', v, root: tot, nums: [per, n, extra] } },
      `Step 1: Find the equal groups and the extra amount. Equal groups are multiplied, and the extra amount is added.\nStep 2: There are ${n} groups of ${per}, which is ${n} × ${per}. The extra amount is ${extra}.\nStep 3: Groups plus extra equals the total: ${n} × ${per} + ${extra} = ${v}.\nWhy not add first? Adding ${per} + ${extra} first would mix one group with the leftovers, which is not what the story says.`));
  // A decimal between two close decimals, and a rounding rule.
  [[4.25, 4.26], [0.8, 0.81], [7.39, 7.4], [2.5, 2.51]].forEach(([lo, hi]) => { const ex = Math.round((lo + hi) / 2 * 1000) / 1000;
    ENT(G, ['MA.5.NSO.1.4', 'MA.5.NSO.1.2'], 3, `Type a number that is greater than ${lo} and less than ${hi}.`, ex, `Any number between ${lo} and ${hi}, such as ${ex}`,
      { rule: { gt: lo, lt: hi, dec: true } },
      `Step 1: The two numbers are only one hundredth apart, so write them with thousandths to find room between them.\nStep 2: ${lo} is ${lo.toFixed(3)} and ${hi} is ${hi.toFixed(3)}.\nStep 3: Pick a number of thousandths between them, such as ${ex.toFixed(3)}.\nWhy is there always a number in between? Adding another decimal place cuts each small step into ten smaller steps.`); });
  [[6.4, 'tenth', .05, 3], [2.37, 'hundredth', .005, 3], [9.1, 'tenth', .05, 3]].forEach(([t, place, half, dp]) => { const lo = +(t - half).toFixed(4), hi = +(t + half).toFixed(4), ex = +(t + half / 5 * 2).toFixed(3);
    ENT(G, ['MA.5.NSO.1.5', 'MA.5.NSO.1.4'], 4, `Type a number with three decimal places that rounds to ${t} when rounded to the nearest ${place} and is greater than ${t}.`, ex, `Any number greater than ${t} and less than ${hi}, such as ${ex}`,
      { rule: { gt: t, lt: hi, dec: true } },
      `Step 1: Find the numbers that round to ${t}. They start halfway up from the ${place} below and stop just before halfway to the next ${place}.\nStep 2: The numbers from ${lo} up to, but not including, ${hi} round to ${t}.\nStep 3: The number must also be greater than ${t}, so pick one between ${t} and ${hi}, such as ${ex}.\nWhy not ${hi} itself? A number exactly halfway rounds up to the next ${place}.`); });
  // Shapes.
  SHP(G, 'MA.5.GR.1.1', 3, 'Plot three points to make a right triangle that has two sides of equal length.', { shape: 'rightiso', pts: [[1, 1], [5, 1], [1, 5]] },
    'Step 1: A right triangle has one square corner. The two sides that meet at that corner are the ones you can make equal.\nStep 2: From one corner, count some units straight across. From the same corner, count the same number of units straight up.\nStep 3: For example, (1, 1), (5, 1) and (1, 5). Both sides from (1, 1) are 4 units long.\nWhy count along grid lines? Sides along grid lines meet in a right angle, and counting units shows they are equal.');
  SHP(G, 'MA.5.GR.1.1', 3, 'Plot four points to make a parallelogram that has no right angles.', { shape: 'parans', pts: [[1, 1], [5, 1], [7, 4], [3, 4]] },
    'Step 1: A parallelogram has two pairs of parallel sides. To avoid right angles, the shape has to lean.\nStep 2: Make a bottom side straight across. Copy it higher up, the same length, but slide it over to one side.\nStep 3: Join the ends. For example, (1, 1), (5, 1), (7, 4), (3, 4). Both slanted sides go over 2 and up 3, so they are parallel.\nWhy slide the top side? If the top sat right above the bottom, the corners would be square and the shape would be a rectangle.');
  SHP(G, 'MA.5.GR.1.1', 4, 'Plot four points to make a trapezoid: a four-sided shape with exactly one pair of parallel sides.', { shape: 'trap', pts: [[1, 1], [7, 1], [6, 4], [3, 4]] },
    'Step 1: Exactly one pair of sides must be parallel. The other two sides must not be.\nStep 2: Make a bottom side straight across. Make a shorter top side straight across, higher up. These two are parallel.\nStep 3: Join the ends. For example, (1, 1), (7, 1), (6, 4), (3, 4). The slanted sides lean in by different amounts, so they are not parallel.\nWhy must the top and bottom have different lengths? With equal lengths the other pair of sides would be parallel too.');
  [[24, 20, [[1, 1], [7, 1], [7, 5], [1, 5]], 6, 4], [12, 16, [[1, 1], [7, 1], [7, 3], [1, 3]], 6, 2]].forEach(([A, P, pts, l, w]) =>
    SHP(G, ['MA.5.GR.2.1', 'MA.5.GR.1.1'], 4, `Each small grid square is 1 unit long on each side. Plot four points to make a rectangle with an area of ${A} square units and a perimeter of ${P} units.`, { shape: 'rect', area: A, perim: P, pts },
      `Step 1: List the pairs of whole numbers that multiply to the area. Then test each pair against the perimeter.\nStep 2: Pairs for ${A} include ${l} × ${w}. Its perimeter is 2 × (${l} + ${w}).\nStep 3: 2 × (${l} + ${w}) = ${P}, so the rectangle is ${l} units by ${w} units. Plot corners such as ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}.\nWhy test the pairs? Rectangles with the same area can have very different perimeters.`));
  // Graphs: a missing bar from the mean, and a line plot with fractions.
  [['Laps Run', 'Day', 'Number of Laps', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [5, 8, 4, 7, null], [5, 8, 4, 7, 6], 6], ['Pages Read', 'Day', 'Number of Pages', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [9, 6, 10, 7, null], [9, 6, 10, 7, 8], 8]].forEach(([title, xl, yl, cats, given, ans, mean]) => { const known = ans.slice(0, 4).reduce((s, x) => s + x, 0);
    BAR(G, ['MA.5.DP.1.2', 'MA.5.DP.1.1'], 4, `The bar graph shows the data for Monday to Thursday. The mean for all five days is ${mean}. Set the bar for Friday.`, { title, xl, yl, cats, given, answer: ans, max: 12, step: 2, inc: 1 },
      `Step 1: The mean is the total shared equally among the days. Work backward: the mean times the number of days gives the total.\nStep 2: ${mean} × 5 = ${mean * 5}, so the five days add up to ${mean * 5}.\nStep 3: Monday to Thursday add up to ${ans.slice(0, 4).join(' + ')} = ${known}. Friday is ${mean * 5} − ${known} = ${ans[4]}.\nWhy multiply by 5? If every day were the same, each would be ${mean}, and five of those make the total.`); });
  [['Ribbon Lengths', 'Length (feet)', ['1/4', '1/2', '3/4', '1', '1 1/4'], ['1/2', '3/4', '1/2', '1', '1/4', '3/4', '1/2', '1 1/4', '3/4', '1/2', '1', '3/4']],
   ['Water Drunk at Practice', 'Amount (liters)', ['1/8', '1/4', '3/8', '1/2', '5/8'], ['1/4', '3/8', '1/4', '1/2', '1/8', '3/8', '3/8', '5/8', '1/4', '3/8', '1/2', '1/4']]].forEach(([title, xl, cats, data]) => { const ans = cats.map(c => data.filter(d => d === c).length);
    BAR(G, ['MA.5.DP.1.1', 'MA.5.DP.1.2'], 3, `A coach recorded this data: ${data.join(', ')}. Make a line plot of the data. Put one X above a number for each time it appears.`, { style: 'dot', title, xl, cats, answer: ans, max: 5, step: 1 },
      `Step 1: Go through the list one value at a time. Each value in the list gets one X above it.\nStep 2: Count how many times each value appears: ${cats.map((c, j) => `${c} appears ${ans[j]} time${ans[j] === 1 ? '' : 's'}`).join(', ')}.\nStep 3: Stack that many Xs above each number. Check: the Xs add up to ${data.length}, the number of values in the list.\nWhy does the order on the line matter? The fractions are spaced from least to greatest, so the plot shows where most of the data sits.`); });
}

for (const [key, list] of Object.entries(out)){ const have = new Set(BANK[key].items.map(i => i.id));
  for (const it of list){ if (have.has(it.id)){ report.bad.push(it.id + ': duplicate id'); continue; } BANK[key].items.push(it); report.added[key] = (report.added[key] || 0) + 1; } }
Object.defineProperty(BANK, '_mathOpen', { value: report, enumerable: false });
}
