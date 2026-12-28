/* Two-part math tasks built around a table or a graph, grades 3 to 5 (Nehal, 2026-12-27: "Math tasks with tables and graphs").
   WHY: full practice tests had two-part tasks (m-tasks.js), but every one of them was a story in words. Released state tests
   also ask the child to read a data display first and then do two steps of work with what it shows.

   SOURCES READ FIRST. They are models for the skill, the kind of display and the level only. Every context, number and
   sentence in this file is Owlmark's own, and nothing is copied or reworded from them.
   - Massachusetts MCAS released items, mathematics grades 3, 4 and 5, spring 2025 and spring 2026 (project files,
     test-site-reference/massachusetts-mcas/released-2025 and released-2026): a table turned into a scaled picture graph,
     three-digit numbers in a table compared by subtracting, line plots with mixed numbers, a line plot whose fractions are
     added, a table of lengths in different units with several parts, two patterns in a table.
   - Florida FAST grade 5 mathematics released items 2025 and FAST sample items grades 3 to 5 (project files,
     test-site-reference/released-2025 and fast-sample-items): mean and range from a line plot, input-output tables,
     a table of amounts in different units, a scaled picture graph.
   - Massachusetts Curriculum Framework for Mathematics (2017), https://www.doe.mass.edu/frameworks/math/2017-06.pdf :
     3.MD.B.3, 3.MD.B.4, 4.MD.B.4, 5.MD.B.2, 5.OA.B.3, 5.G.A.2.
   - Florida B.E.S.T. benchmarks with their clarifications, CPALMS cluster pages
     https://www.cpalms.org/PreviewIdea/Export/3473 (MA.3.DP.1.1, 1.2), https://cpalms.org/PreviewIdea/Export/3485
     (MA.4.DP.1.1 to 1.3) and https://www.cpalms.org/PreviewIdea/Export/3499 (MA.5.DP.1.1, 1.2).
   LIMITS TAKEN FROM THEM: grade 3 data are whole numbers; grade 4 fractions are added and subtracted with like
   denominators, a median has an odd number of values, decimals stop at hundredths; grade 5 mean, median and range use
   whole numbers, and fractions on a line plot have denominators 2, 3 or 4. Our own choices: grade 3 times stay inside
   the morning or the afternoon, and grade 4 divides by a one-digit number.

   Every task: a short setup, the display (fig), Part A and Part B, 2 points with 1 per part. Part B is one answer or
   "select the TWO statements". The explanation points at the display in its first step, which is also the hint, so the
   first step never holds an answer. tk names the pattern, so one test never shows two tasks of one pattern (tmplKey in
   app.js). ids g3d-, g4d-, g5d-. Loaded after m-tasks.js. Self-check: OWL_BANK._mathData.bad must be []. */
{
const BANK = window.OWL_BANK;
let seed = 20261227;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const report = { added: {}, bad: [] }, out = {};
const usd = x => '$' + (+x).toFixed(2);
const cm = n => Number(n).toLocaleString('en-US');
const gcd = (a, b) => b ? gcd(b, a % b) : a;
// A fraction n/d as a child reads it: 7/4 is "1 3/4", 6/8 is "3/4", 8/4 is "2".
// A measure with its unit: "3/4 inch", "1 foot", "1 1/8 feet", "6 miles".
const U = (x, one, many) => `${x} ${/^\d+ \d/.test(x) || (/^\d+$/.test(x) && x !== '1') ? many : one}`;
const fr = (n, d) => { const g = gcd(n, d), a = n / g, b = d / g, w = Math.floor(a / b), r = a % b; return b === 1 ? String(a) : w ? `${w} ${r}/${b}` : `${r}/${b}`; };
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
const mixUp = n => { const o = [...Array(n).keys()]; for (let j = n - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [o[j], o[k]] = [o[k], o[j]]; } return o; };
// One answer: the right choice is written first.
function one(id, stem, ch){
  const c = ch.map(String); if (new Set(c).size !== c.length || c.length < 4) report.bad.push(id + ': needs 4 different choices (' + c.join(' | ') + ')');
  const o = mixUp(c.length); return { type: 'mc', stem, choices: o.map(j => c[j]), answer: o.indexOf(0), fixed: true, right: [c[0]] };
}
// Two answers: two true statements and three that are not.
function two(id, stem, right, wrong){
  const c = [...right, ...wrong].map(x => x.replace(/\.$/, '')); /* no full stop: the answer line joins the two statements */ if (right.length !== 2 || wrong.length !== 3 || new Set(c).size !== 5) report.bad.push(id + ': needs 2 right and 3 wrong statements, all different');
  const o = mixUp(5); return { type: 'multi', stem, choices: o.map(j => c[j]), answer: [o.indexOf(0), o.indexOf(1)].sort((a, b) => a - b), n: 2, fixed: true, right: [] };
}
const N = {};
function T(g, tk, code, setup, fig, A, B, why){
  const key = String(g), id = `g${g}d-${String(N[g] = (N[g] || 0) + 1).padStart(4, '0')}`, cat = catFor(key, `MA.${g}.${code}`);
  if (!cat){ report.bad.push(id + ': no category for ' + code); return; }
  const mk = (p, s) => p[0] === 'two' ? two(id + s, p[1], p[2], p[3]) : one(id + s, p[0], p[1]), parts = [mk(A, 'a'), mk(B, 'b')];
  const steps = why.split('\n'), s1 = steps[0];
  if (!/^Step 1:/.test(why) || !/\nWhy /.test(why)) report.bad.push(id + ': explanation needs steps and a Why line');
  if (!/table|graph|plot|map|pictograph/.test(s1)) report.bad.push(id + ': step 1 must point at the display');
  for (const p of parts) for (const r of p.right){
    const bare = r.replace(/^\$/, ''), re = new RegExp('(^|[^0-9/.,])' + bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^0-9/,]|[.,]( |$))');
    if (re.test(s1.replace(/^Step 1:/, ''))) report.bad.push(id + ': the hint (step 1) gives away "' + r + '"');
    if (!why.includes(bare)) report.bad.push(id + ': the explanation never states "' + r + '"'); }
  for (const p of parts) delete p.right;
  (out[key] = out[key] || []).push({ id, cat, align: { 'FL-BEST': `MA.${g}.${code}` }, diff: 3, type: 'ebsr', points: 2, tk: `data${g}${tk}`,
    stem: setup + ' This question has two parts. Answer Part A, then Part B.', fig, parts, why });
}
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), ...(title ? { title } : {}) });
const list = a => a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

/* ======================= Grade 3 ======================= */
// a. Scaled bar graph: how many more, then a two-step question about the total (MA.3.DP.1.2).
[['A park ranger counted the birds that came to four feeders one morning. The bar graph shows the counts.', 'Birds counted at each feeder', 10, 60, [['Oak', 45], ['Pine', 20], ['Maple', 35], ['Elm', 50]], 3, 1,
  'How many more birds came to the Elm feeder than to the Pine feeder?', 200, 'The ranger wants to count 200 birds in all. How many more birds does the ranger still need to count?', 'birds'],
 ['The school librarian wrote down how many books were checked out on four days. The bar graph shows the numbers.', 'Books checked out each day', 5, 40, [['Monday', 25], ['Tuesday', 40], ['Wednesday', 15], ['Thursday', 30]], 1, 2,
  'How many more books were checked out on Tuesday than on Wednesday?', 150, 'The librarian hopes that 150 books will be checked out by the end of Friday. How many books must be checked out on Friday to reach that number?', 'books'],
 ['Four teams ran laps to raise money for new playground balls. The bar graph shows the laps each team ran.', 'Laps run by each team', 10, 60, [['Red', 60], ['Blue', 35], ['Green', 50], ['Gold', 45]], 0, 1,
  'How many more laps did the Red team run than the Blue team?', 250, 'The four teams wanted to run 250 laps altogether. How many laps short of that goal were they?', 'laps']
].forEach(([setup, title, step, max, rows, hi, lo, qa, goal, qb, unit]) => { const a = rows[hi][1], b = rows[lo][1], tot = rows.reduce((s, r) => s + r[1], 0);
  T(3, 'a', 'DP.1.2', setup, { k: 'bars', title, max, step, rows },
    [qa, [a - b, a + b, a - b + step, a]], [qb, [goal - tot, tot, goal - tot + 10, goal - a - b]],
    `Step 1: Read the height of each bar on the scale at the left of the bar graph. ${rows.some(r => r[1] % step) ? 'A bar that stops halfway between two lines is halfway between their numbers.' : 'Follow the top of each bar straight across to the scale.'}\nStep 2: ${rows[hi][0]} is ${a} and ${rows[lo][0]} is ${b}. Subtract to compare them: ${a} − ${b} = ${a - b}.\nStep 3: For Part B, add all four bars: ${rows.map(r => r[1]).join(' + ')} = ${tot}.\nStep 4: Subtract that total from ${goal}: ${goal} − ${tot} = ${goal - tot} ${unit}.\nWhy add before you subtract in Part B? The goal is for all of the ${unit} together, so you need the total of the four bars first.`); });

// b. Scaled pictograph with half symbols: read one row, then compare two rows (MA.3.DP.1.2).
[['Four classes collected cans of food for the town food bank. The pictograph shows how many cans each class collected.', 'Cans collected by each class', 10, 'cans', '🥫', [['Room 1', 4.5], ['Room 2', 3], ['Room 3', 6], ['Room 4', 2.5]], 0, 2, 3,
  'How many cans did Room 1 collect?', 'How many fewer cans did Room 4 collect than Room 3?'],
 ['Four friends kept track of the books they read over the summer. The pictograph shows how many books each friend read.', 'Books read over the summer', 2, 'books', '📚', [['Imani', 5], ['Diego', 3.5], ['Wren', 6.5], ['Cole', 2]], 1, 2, 3,
  'How many books did Diego read?', 'How many fewer books did Cole read than Wren?'],
 ['A soccer league counted the goals that four teams scored this season. The pictograph shows the goals for each team.', 'Goals scored this season', 4, 'goals', '⚽', [['Comets', 3.5], ['Otters', 6], ['Hawks', 4.5], ['Foxes', 2]], 2, 1, 3,
  'How many goals did the Hawks score?', 'How many fewer goals did the Foxes score than the Otters?']
].forEach(([setup, title, per, unit, icon, rows, ia, ihi, ilo, qa, qb]) => { const v = k => k * per, r = rows[ia], w = Math.floor(r[1]), hi = rows[ihi], lo = rows[ilo];
  T(3, 'b', 'DP.1.2', setup, { k: 'picto', title, per, unit, icon, rows },
    [qa, [v(r[1]), w * per, (w + 1) * per, w + per]], [qb, [v(hi[1]) - v(lo[1]), v(hi[1]) + v(lo[1]), Math.floor(hi[1] - lo[1]) || 1, v(hi[1])]],
    `Step 1: Read the key under the pictograph. It tells how many ${unit} one whole symbol stands for and how many half a symbol stands for.\nStep 2: The row for ${r[0]} has ${w} whole symbols and half a symbol. ${w} × ${per} = ${w * per}, and the half adds ${per / 2}: ${w * per} + ${per / 2} = ${v(r[1])}.\nStep 3: For Part B, find both rows the same way. The row for ${hi[0]} shows ${v(hi[1])} and the row for ${lo[0]} shows ${v(lo[1])}.\nStep 4: Subtract: ${v(hi[1])} − ${v(lo[1])} = ${v(hi[1]) - v(lo[1])} ${unit}.\nWhy not just count the symbols? Each symbol stands for ${per} ${unit}, so the number of symbols is not the number of ${unit}.`); });

// c. A table turned into a pictograph and a bar graph (MA.3.DP.1.1: how a symbol or a bar stands for many).
[['Students voted for their favorite fruit. The table shows the votes.', ['Fruit', 'Votes'], [['Apple', 30], ['Banana', 45], ['Grapes', 20], ['Orange', 35]], 10, 1, 'vote', 'votes',
  'Mia makes a pictograph of the data. Each symbol stands for 10 votes. How many symbols does she draw for Banana?',
  'Leo makes a bar graph of the same data. The scale on his graph counts by 10s: 0, 10, 20, 30, 40, 50. Select the TWO statements that are true about his bar graph.',
  ['The bar for Banana is the tallest bar.', 'The bar for Orange stops halfway between 30 and 40.'], ['The bar for Grapes stops halfway between 20 and 30.', 'The bar for Apple is taller than the bar for Orange.', 'The bars for Apple and Grapes are the same height.'], 3, 2],
 ['A pet shop wrote down the pets it sold in one month. The table shows the numbers.', ['Pet', 'Number sold'], [['Dog', 25], ['Cat', 40], ['Fish', 15], ['Bird', 30]], 10, 0, 'pet', 'pets',
  'Ravi makes a pictograph of the data. Each symbol stands for 10 pets. How many symbols does he draw for Dog?',
  'Nora makes a bar graph of the same data. The scale on her graph counts by 10s: 0, 10, 20, 30, 40. Select the TWO statements that are true about her bar graph.',
  ['The bar for Cat is the tallest bar.', 'The bar for Fish stops halfway between 10 and 20.'], ['The bar for Bird stops halfway between 30 and 40.', 'The bar for Dog is taller than the bar for Bird.', 'The bars for Dog and Fish are the same height.'], 2, 3],
 ['A class counted the games that children played at recess. The table shows the counts.', ['Game', 'Children'], [['Soccer', 14], ['Tag', 9], ['Jump rope', 12], ['Kickball', 7]], 2, 1, 'child', 'children',
  'Eli makes a pictograph of the data. Each symbol stands for 2 children. How many symbols does he draw for Tag?',
  'Zoe makes a bar graph of the same data. The scale on her graph counts by 2s: 0, 2, 4, 6, 8, 10, 12, 14. Select the TWO statements that are true about her bar graph.',
  ['The bar for Soccer is the tallest bar.', 'The bar for Kickball stops halfway between 6 and 8.'], ['The bar for Jump rope stops halfway between 12 and 14.', 'The bar for Tag is taller than the bar for Jump rope.', 'The bars for Tag and Kickball are the same height.'], 3, 2]
].forEach(([setup, h, rows, key, ia, u1, us, qa, qb, right, wrong, ih, iw]) => { const wr = rows[iw], r = rows[ia], w = Math.floor(r[1] / key), top = rows.slice().sort((x, y) => y[1] - x[1])[0], hv = rows[ih], lo = Math.floor(hv[1] / key) * key;
  T(3, 'c', 'DP.1.1', setup, tbl(h, rows),
    [qa, [`${w} and a half`, String(w), String(w + 1), String(r[1])]], ['two', qb, right, wrong],
    `Step 1: Find the row you need in the table. Then think about how many groups of ${key} fit in that number.\nStep 2: ${r[0]} has ${r[1]}. ${w} symbols show ${w * key}, and the ${key / 2} left over is half a symbol. So ${r[0]} gets ${w} and a half symbols.\nStep 3: For Part B, picture each bar. ${top[0]} has the greatest number in the table, ${top[1]}, so its bar is the tallest.\nStep 4: ${hv[0]} has ${hv[1]}. That is halfway between ${lo} and ${lo + key}, so its bar stops halfway between those two lines. The other three statements do not match the table. For example, ${wr[0]} has ${wr[1]}, so its bar stops right on the line for ${wr[1]}.\nWhy can a symbol be cut in half? Half a symbol stands for half of ${key}, which is ${key / 2} ${key / 2 === 1 ? u1 : us}.`); });

// d. Line plot of whole-number data: how many in all, then compare two groups (MA.3.DP.1.2).
[['A class measured its pencils to the nearest inch. The line plot shows the lengths.', 'Lengths of pencils (inches)', [3, 4, 5, 6, 7], [2, 4, 3, 5, 1], 'pencil', 'how long it is', 3,
  'How many pencils did the class measure in all?', 'Group 1 is the pencils that are shorter than 6 inches. Group 2 is the pencils that are 6 inches or longer. How many more pencils are in Group 1 than in Group 2?', 'The numbers under the line are lengths in inches'],
 ['Ms. Park asked her students how many books they read last month. The line plot shows their answers.', 'Books read last month', [1, 2, 3, 4, 5, 6], [1, 3, 4, 2, 3, 1], 'student', 'how many books that student read', 3,
  'How many students answered the question in all?', 'Group 1 is the students who read fewer than 4 books. Group 2 is the students who read 4 books or more. How many more students are in Group 1 than in Group 2?', 'The numbers under the line tell how many books a student read'],
 ['A garden club measured its bean plants to the nearest inch. The line plot shows the heights.', 'Heights of bean plants (inches)', [4, 5, 6, 7, 8], [3, 2, 5, 4, 2], 'plant', 'how tall it is', 3,
  'How many bean plants did the club measure in all?', 'Group 1 is the plants that are shorter than 7 inches. Group 2 is the plants that are 7 inches or taller. How many more plants are in Group 1 than in Group 2?', 'The numbers under the line are heights in inches']
].forEach(([setup, label, vals, cnt, thing, what, cut, qa, qb, kind]) => { const n = cnt.reduce((s, x) => s + x, 0), lo = cnt.slice(0, cut).reduce((s, x) => s + x, 0), hi = n - lo;
  T(3, 'd', 'DP.1.2', setup, { k: 'lplot', label, vals, cnt },
    [qa, [n, vals.length, vals.reduce((s, x) => s + x, 0), n - 1]], [qb, [lo - hi, lo, hi, lo - hi + 1]],
    `Step 1: Each X on the line plot is one ${thing}. The number under a column tells ${what}.\nStep 2: Count the Xs in every column: ${cnt.join(' + ')} = ${n}.\nStep 3: For Part B, Group 1 is the Xs in the columns to the left of ${vals[cut]}: ${cnt.slice(0, cut).join(' + ')} = ${lo}. Group 2 is the Xs at ${vals[cut]} and to its right: ${cnt.slice(cut).join(' + ')} = ${hi}.\nStep 4: Subtract: ${lo} − ${hi} = ${lo - hi}.\nWhy not add the numbers under the line? ${kind}. To find how many ${thing}s there are, you count the Xs.`); });

// e. Three-digit numbers in a table: compare, then a two-step question (MA.3.AR.1.2).
[['The drama club sold tickets for three nights of the school play. The table shows the number of tickets sold each night.', ['Night', 'Tickets sold'], [['Thursday', 186], ['Friday', 245], ['Saturday', 312]], 2, 0,
  'How many more tickets were sold on Saturday than on Thursday?', 1, 2, 58, 'The club added a Sunday show. On Sunday it sold 58 fewer tickets than on Friday and Saturday combined. How many tickets did the club sell on Sunday?'],
 ['An aquarium counted its visitors on three days. The table shows the number of visitors each day.', ['Day', 'Visitors'], [['Monday', 274], ['Tuesday', 338], ['Wednesday', 195]], 1, 2,
  'How many more people visited on Tuesday than on Wednesday?', 0, 2, 75, 'On Thursday, the aquarium had 75 fewer visitors than on Monday and Wednesday combined. How many people visited on Thursday?'],
 ['Three grades collected cans for a food drive. The table shows the number of cans each grade collected.', ['Grade', 'Cans collected'], [['Grade 3', 428], ['Grade 4', 356], ['Grade 5', 507]], 2, 1,
  'How many more cans did Grade 5 collect than Grade 4?', 0, 1, 96, 'Grade 2 collected 96 fewer cans than Grade 3 and Grade 4 combined. How many cans did Grade 2 collect?']
].forEach(([setup, h, rows, hi, lo, qa, i1, i2, k, qb]) => { const a = rows[hi][1], b = rows[lo][1], s = rows[i1][1] + rows[i2][1];
  T(3, 'e', 'AR.1.2', setup, tbl(h, rows),
    [qa, [a - b, a - b + 10, a + b, a - b - 100 > 0 ? a - b - 100 : a - b + 100]], [qb, [s - k, s, s + k, s - k - 10]],
    `Step 1: Find the numbers you need in the table before you do any math. Make sure you take them from the right rows.\nStep 2: ${rows[hi][0]} is ${a} and ${rows[lo][0]} is ${b}. Subtract: ${a} − ${b} = ${a - b}.\nStep 3: For Part B, add the two rows that are combined: ${rows[i1][1]} + ${rows[i2][1]} = ${s}.\nStep 4: "${k} fewer" means subtract: ${s} − ${k} = ${s - k}.\nWhy two steps in Part B? You must find the combined number before you can take ${k} away from it.`); });

// f. Price list: multiply and add, then use what is left (MA.3.AR.1.2).
[['The table shows the prices at a school store.', ['Item', 'Price'], [['Notebook', 4], ['Marker set', 6], ['Folder', 3], ['Eraser pack', 2]], 'Dana', 3, 0, 'notebooks', 2, 1, 'marker sets', 40, 3, 'eraser packs', 'eraser pack'],
 ['The table shows the prices at a snack stand at the ball field.', ['Snack', 'Price'], [['Popcorn', 3], ['Juice', 2], ['Fruit cup', 5], ['Pretzel', 4]], 'Omar', 4, 0, 'bags of popcorn', 3, 2, 'fruit cups', 35, 1, 'bottles of juice', 'bottle of juice'],
 ['The table shows the prices at a plant sale.', ['Item', 'Price'], [['Daisy', 5], ['Fern', 8], ['Seed packet', 3], ['Clay pot', 6]], 'Lucia', 2, 1, 'ferns', 4, 0, 'daisies', 60, 3, 'clay pots', 'clay pot']
].forEach(([setup, h, rows, who, n1, i1, w1, n2, i2, w2, pay, i3, w3, one3]) => { const p1 = rows[i1][1], p2 = rows[i2][1], p3 = rows[i3][1], cost = n1 * p1 + n2 * p2, rest = pay - cost;
  if (rest % p3) report.bad.push('grade 3 price list: ' + rest + ' is not a multiple of ' + p3);
  T(3, 'f', 'AR.1.2', setup, tbl(h, rows.map(r => [r[0], '$' + r[1]])),
    [`${who} buys ${n1} ${w1} and ${n2} ${w2}. What is the total cost?`, ['$' + cost, '$' + (n1 * p1 + p2), '$' + (n1 + n2) * (p1 + p2), '$' + (p1 + p2)]],
    [`${who} pays with $${pay}. ${who} spends all of the change on ${w3}. How many ${w3} does ${who} buy?`, [rest / p3, rest, rest / p3 + 2, Math.floor(pay / p3)]],
    `Step 1: Find the price of each thing in the table. Multiply each price by how many are bought, then add.\nStep 2: ${n1} × $${p1} = $${n1 * p1} and ${n2} × $${p2} = $${n2 * p2}. $${n1 * p1} + $${n2 * p2} = $${cost}.\nStep 3: For Part B, find the change: $${pay} − $${cost} = $${rest}.\nStep 4: The table shows that one ${one3} costs $${p3}. $${rest} ÷ $${p3} = ${rest / p3}.\nWhy divide at the end? You are asking how many groups of $${p3} fit in the $${rest} that is left.`); });

// g. A schedule: how long one thing lasts, then two together (MA.3.M.2.2). Times stay inside the morning or the afternoon.
[['The table shows the Saturday schedule at a community center.', ['Activity', 'Starts', 'Ends'], 'a.m.', [['Art class', 9, 15, 10, 5], ['Swim lesson', 10, 20, 11, 0], ['Chess club', 11, 10, 11, 55]], 0, 2, 'Kai goes to the art class and the chess club. How many minutes do these two activities last in all?', [50, 10, 60, 90], [95, 85, 160, 105]],
 ['The table shows the schedule for field day at a school.', ['Event', 'Starts', 'Ends'], 'p.m.', [['Relay race', 1, 40, 2, 15], ['Tug of war', 2, 25, 2, 50], ['Sack race', 3, 5, 3, 50]], 0, 2, 'Priya is in the relay race and the sack race. How many minutes do these two events last in all?', [35, 25, 75, 45], [80, 70, 130, 60]],
 ['The table shows the morning shows at a science museum.', ['Show', 'Starts', 'Ends'], 'a.m.', [['Star show', 9, 35, 10, 20], ['Robot show', 10, 30, 11, 10], ['Bubble lab', 11, 15, 11, 50]], 0, 1, 'Sam watches the star show and the robot show. How many minutes do these two shows last in all?', [45, 15, 55, 85], [85, 75, 95, 135]]
].forEach(([setup, h, ap, rows, ia, ib, qb, ca, cb]) => { const tm = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')}`, dur = r => (r[3] - r[1]) * 60 + r[4] - r[2];
  const span = r => r[1] === r[3] ? `from ${tm(r[1], r[2])} to ${tm(r[3], r[4])} is ${dur(r)} minutes` : r[4] === 0 ? `from ${tm(r[1], r[2])} to ${tm(r[3], 0)} is ${dur(r)} minutes` : `from ${tm(r[1], r[2])} to ${tm(r[3], 0)} is ${60 - r[2]} minutes, and from ${tm(r[3], 0)} to ${tm(r[3], r[4])} is ${r[4]} more, so it lasts ${60 - r[2]} + ${r[4]} = ${dur(r)} minutes`;
  const a = rows[ia], b = rows[ib]; if (ca[0] !== dur(a) || cb[0] !== dur(a) + dur(b)) report.bad.push('grade 3 schedule: check the answers for ' + a[0]);
  T(3, 'g', 'M.2.2', setup, tbl(h, rows.map(r => [r[0], `${tm(r[1], r[2])} ${ap}`, `${tm(r[3], r[4])} ${ap}`])),
    [`How many minutes long is the ${a[0].toLowerCase()}?`, ca], [qb, cb],
    `Step 1: Find the row you need in the table. Count on from the time in the "Starts" column to the time in the "Ends" column.\nStep 2: ${a[0]}: ${span(a)}.\nStep 3: For Part B, find the ${b[0].toLowerCase()} the same way: ${span(b)}.\nStep 4: Add the two: ${dur(a)} + ${dur(b)} = ${dur(a) + dur(b)} minutes.\nWhy count on to the next hour first? It breaks the time into two easy jumps, so you do not have to subtract across an hour.`); });

// h. Lengths and widths in a table: area of one rectangle, then which two have the same perimeter (MA.3.GR.2.4).
[['A gardener builds four garden beds. Each bed is a rectangle. The table shows the size of each bed.', 'Bed', 'feet', [['A', 8, 3], ['B', 6, 5], ['C', 7, 2], ['D', 9, 4]], 1, 'fence to go all the way around them', [0, 1], [[0, 2], [1, 3], [2, 3]]],
 ['A store sells four rugs. Each rug is a rectangle. The table shows the size of each rug.', 'Rug', 'feet', [['A', 9, 4], ['B', 7, 6], ['C', 8, 3], ['D', 10, 5]], 1, 'ribbon to go all the way around their edges', [0, 1], [[0, 3], [1, 2], [2, 3]]],
 ['An art teacher hangs four posters. Each poster is a rectangle. The table shows the size of each poster.', 'Poster', 'inches', [['A', 5, 4], ['B', 8, 2], ['C', 6, 3], ['D', 7, 5]], 3, 'tape to go all the way around their edges', [0, 2], [[0, 1], [1, 3], [2, 3]]]
].forEach(([setup, nm, u, rows, ia, edge, pair, others]) => { const per = r => 2 * (r[1] + r[2]), r = rows[ia], pn = p => `${nm} ${rows[p[0]][0]} and ${nm} ${rows[p[1]][0]}`;
  if (per(rows[pair[0]]) !== per(rows[pair[1]]) || others.some(p => per(rows[p[0]]) === per(rows[p[1]]))) report.bad.push('grade 3 rectangles: exactly one pair must share a perimeter (' + nm + ')');
  T(3, 'h', 'GR.2.4', setup, tbl([nm, `Length (${u})`, `Width (${u})`], rows),
    [`What is the area of ${nm} ${r[0]}?`, [`${r[1] * r[2]} square ${u}`, `${per(r)} square ${u}`, `${r[1] + r[2]} square ${u}`, `${r[1] * r[2] + r[2]} square ${u}`]],
    [`Which two ${nm.toLowerCase()}s need the same amount of ${edge}?`, [pn(pair), ...others.map(pn)]],
    `Step 1: Use the length and the width from the table. Area is length × width. The distance around is the perimeter: add all four sides.\nStep 2: ${nm} ${r[0]}: ${r[1]} × ${r[2]} = ${r[1] * r[2]} square ${u}.\nStep 3: For Part B, find the distance around each one. ${rows.map(x => `${x[0]}: ${x[1]} + ${x[2]} + ${x[1]} + ${x[2]} = ${per(x)}`).join('. ')}.\nStep 4: ${pn(pair)} are both ${per(rows[pair[0]])} ${u} around, so they need the same amount.\nWhy can two rectangles have the same perimeter and different areas? The distance around depends on length plus width, but the space inside depends on length times width.`); });

/* ======================= Grade 4 ======================= */
// a. Line plot of fractions: longest minus shortest, then the total of one column (MA.4.DP.1.3).
[['A science class measured the leaves that fell from one tree. The line plot shows the lengths.', 'Lengths of leaves (inches)', 4, [8, 9, 10, 11, 12, 13], [1, 3, 2, 4, 0, 2], 'leaf', 'leaves', 1,
  'What is the difference between the length of the longest leaf and the length of the shortest leaf?', 'What is the total length of all the leaves that are 2 1/4 inches long?', 'inch', 'inches', ['1', '5 1/4', '3/4'], ['6 1/4', '5 1/4', '2 1/4'],
  '3 1/4 − 2 = 1 1/4 inches', '2 1/4 + 2 1/4 + 2 1/4. The wholes make 6 and the fourths make 3/4, so the total is 6 3/4 inches'],
 ['A class measured how far each of its snails crawled in one minute. The line plot shows the distances.', 'Distances the snails crawled (feet)', 8, [1, 2, 3, 4, 5, 6, 7], [2, 0, 3, 1, 2, 0, 1], 'snail', 'snails', 2,
  'What is the difference between the greatest distance and the least distance?', 'How far did the snails that crawled 3/8 foot crawl in all?', 'foot', 'feet', ['1', '7/8', '5/8'], ['9/24', '3/8', '1 3/8'],
  '7/8 − 1/8 = 6/8, and 6/8 is the same as 3/4 foot', '3/8 + 3/8 + 3/8 = 9/8. Since 8/8 is 1 whole, 9/8 = 1 1/8 feet'],
 ['A class poured water into jars for its plants. The line plot shows how much water is in each jar.', 'Water in each jar (cups)', 2, [2, 3, 4, 5, 6, 7], [2, 3, 1, 2, 1, 1], 'jar', 'jars', 1,
  'What is the difference between the greatest amount of water in a jar and the least amount?', 'How much water is there in all in the jars that hold 1 1/2 cups each?', 'cup', 'cups', ['4 1/2', '2', '3'], ['3 1/2', '4', '1 1/2'],
  '3 1/2 − 1 = 2 1/2 cups', '1 1/2 + 1 1/2 + 1 1/2. The wholes make 3 and the halves make 3/2, which is 1 1/2, so the total is 4 1/2 cups']
].forEach(([setup, label, d, nums, cnt, thing, things, ic, qa, qb, u1, us, wa, wb, workA, workB]) => { const vals = nums.map(n => fr(n, d)), has = nums.filter((n, i) => cnt[i]), hi = Math.max(...has), lo = Math.min(...has), v = vals[ic], k = cnt[ic], W = x => U(x, u1, us);
  if (k !== 3) report.bad.push('grade 4 line plot: the Part B column must have 3 Xs');
  T(4, 'a', 'DP.1.3', setup, { k: 'lplot', label, vals, cnt },
    [qa, [fr(hi - lo, d), ...wa].map(W)], [qb, [fr(k * nums[ic], d), ...wb].map(W)],
    `Step 1: Each X on the line plot is one ${thing}. Find the X that is farthest to the right and the X that is farthest to the left.\nStep 2: The greatest is ${fr(hi, d)} and the least is ${fr(lo, d)}. Subtract: ${workA}.\nStep 3: For Part B, count the Xs above ${v}. There are ${k}.\nStep 4: Add ${v} three times: ${workB}.\nWhy add the same number three times? Each of the 3 Xs in that column is one ${thing}, so that amount is counted once for each X.`); });

// b. Stem-and-leaf plot: range, then two true statements about mode and median (MA.4.DP.1.2).
[['A basketball team wrote down its points in nine games. The stem-and-leaf plot shows the scores.', 'Points scored in each game', [31, 34, 34, 42, 45, 47, 50, 53, 58], 'scores', 'What is the range of the scores?', ['The mode is 4.', 'The median is 42.', 'There are 8 scores in the plot.']],
 ['Jada wrote down how many minutes she read on seven nights. The stem-and-leaf plot shows her times.', 'Minutes read each night', [14, 19, 19, 23, 28, 31, 36], 'times', 'What is the range of the times?', ['The mode is 9.', 'The median is 28.', 'There are 6 times in the plot.']],
 ['A garden club measured nine sunflowers. The stem-and-leaf plot shows their heights in inches.', 'Heights of sunflowers (inches)', [42, 45, 45, 48, 53, 57, 60, 63, 66], 'heights', 'What is the range of the heights?', ['The mode is 5.', 'The median is 48.', 'There are 8 heights in the plot.']]
].forEach(([setup, title, data, kind, qa, wrong]) => { const n = data.length, mn = data[0], mx = data[n - 1], med = data[(n - 1) / 2], c = {}; data.forEach(x => c[x] = (c[x] || 0) + 1); const mode = +Object.keys(c).find(x => c[x] === 2);
  if (n % 2 === 0 || Object.values(c).filter(x => x > 1).length !== 1 || mode === med) report.bad.push('grade 4 stem plot: needs an odd count, one mode, and a median that is not the mode');
  T(4, 'b', 'DP.1.2', setup, { k: 'stem', title, data },
    [qa, [mx - mn, mx, mn, mx + mn]], ['two', `Select the TWO statements that are true about the ${kind}.`, [`The mode is ${mode}.`, `The median is ${med}.`], wrong],
    `Step 1: Read the key under the stem-and-leaf plot. A stem is the tens digit and each leaf is a ones digit, so every leaf stands for one number.\nStep 2: The greatest number in the plot is ${mx} and the least is ${mn}. The range is ${mx} − ${mn} = ${mx - mn}.\nStep 3: For Part B, the mode is the number that appears most often. ${mode} is in the plot twice, and every other number is there once.\nStep 4: The median is the middle number. The plot lists ${n} numbers in order, so the middle one is number ${(n + 1) / 2} in the list: ${med}.\nWhy is a stem-and-leaf plot handy for the median? Its numbers are already in order from least to greatest, so you only have to count to the middle.`); });

// c. Fractions with like denominators in a table: compare two rows, then add all of them (MA.4.DP.1.3).
[['Ana walked on four days. The table shows how far she walked each day.', ['Day', 'Miles walked'], 5, [['Monday', 7], ['Tuesday', 11], ['Wednesday', 4], ['Thursday', 8]], 1, 3, 'How much farther did Ana walk on Tuesday than on Thursday?', 'How many miles did Ana walk on the four days in all?', ['1 2/5', '3 4/5', '1 3/5'], ['5', '7', '5 4/5'], 'mile', 'miles'],
 ['A shop wrapped four gifts. The table shows how much ribbon each gift used.', ['Gift', 'Yards of ribbon'], 3, [['Gift A', 4], ['Gift B', 2], ['Gift C', 8], ['Gift D', 5]], 2, 3, 'How much more ribbon did Gift C use than Gift D?', 'How much ribbon did the four gifts use in all?', ['1 1/3', '4 1/3', '2'], ['5 1/3', '6', '7 1/3'], 'yard', 'yards'],
 ['Theo watered four plants. The table shows how much water each plant got.', ['Plant', 'Cups of water'], 5, [['Fern', 4], ['Mint', 9], ['Basil', 13], ['Daisy', 6]], 2, 1, 'How much more water did the basil get than the mint?', 'How much water did the four plants get in all?', ['1 1/5', '4 2/5', '1 4/5'], ['5 2/5', '6', '7 2/5'], 'cup', 'cups']
].forEach(([setup, h, d, rows, ia, ib, qa, qb, wa, wb, u1, u]) => { const a = rows[ia][1], b = rows[ib][1], S = rows.reduce((s, r) => s + r[1], 0), im = n => n > d && n % d ? `${fr(n, d)} is ${n}/${d}` : '', both = [im(a), im(b)].filter(Boolean).join(' and '), W = x => U(x, u1, u);
  T(4, 'c', 'DP.1.3', setup, tbl(h, rows.map(r => [r[0], fr(r[1], d)])),
    [qa, [fr(a - b, d), ...wa].map(W)], [qb, [fr(S, d), ...wb].map(W)],
    `Step 1: Find the two amounts in the table. They have the same denominator, so write each one as a fraction and subtract the numerators.\nStep 2: ${both ? both[0].toUpperCase() + both.slice(1) + '. ' : ''}${a}/${d} − ${b}/${d} = ${a - b}/${d}${fr(a - b, d) !== `${a - b}/${d}` ? `, which is ${fr(a - b, d)}` : ''}. The answer is ${W(fr(a - b, d))}.\nStep 3: For Part B, write all four amounts from the table as fractions with the denominator ${d} and add the numerators: ${rows.map(r => r[1]).join(' + ')} = ${S}. The total is ${S}/${d}.\nStep 4: ${S}/${d} = ${W(fr(S, d))}, because every ${d}/${d} makes 1 whole.\nWhy does the denominator stay the same? The pieces are all the same size. Only the number of pieces changes when you add or subtract.`); });

// d. Prices with decimals: add two, then find the change (MA.4.DP.1.3, decimals to hundredths).
[['The table shows the prices at a school bake sale.', ['Item', 'Price'], [['Muffin', 1.75], ['Cookie', 0.6], ['Brownie', 1.25], ['Lemonade', 0.95]], 0, 3, 'Ben', 'a muffin and a lemonade', 5],
 ['The table shows the prices at a school supply sale.', ['Item', 'Price'], [['Glue stick', 1.35], ['Ruler', 0.8], ['Scissors', 2.45], ['Pencil', 0.25]], 2, 0, 'Lila', 'scissors and a glue stick', 5],
 ['The table shows the prices at a farm stand.', ['Item', 'Price'], [['Peach', 0.85], ['Melon', 3.4], ['Ear of corn', 0.55], ['Box of berries', 2.95]], 1, 3, 'Mr. Reyes', 'a melon and a box of berries', 10]
].forEach(([setup, h, rows, i1, i2, who, what, pay]) => { const p1 = rows[i1][1], p2 = rows[i2][1], cost = +(p1 + p2).toFixed(2), ch = +(pay - cost).toFixed(2);
  T(4, 'd', 'DP.1.3', setup, tbl(h, rows.map(r => [r[0], usd(r[1])])),
    [`${who} buys ${what}. What is the total cost?`, [usd(cost), usd(cost - 0.1), usd(cost + 1), usd(cost - 1)]],
    [`${who} pays with ${usd(pay)}. How much change does ${who} get back?`, [usd(ch), usd(pay - p1), usd(ch + 1), usd(ch + 0.1)]],
    `Step 1: Find the two prices in the table. Line up the decimal points before you add them.\nStep 2: ${usd(p1)} + ${usd(p2)} = ${usd(cost)}.\nStep 3: For Part B, subtract the cost from the money paid: ${usd(pay)} − ${usd(cost)} = ${usd(ch)}.\nStep 4: Check by adding back: ${usd(ch)} + ${usd(cost)} = ${usd(pay)}.\nWhy line up the decimal points? Then dollars are added to dollars and cents are added to cents.`); });

// e. Add three numbers from a table, then divide and decide what the remainder means (MA.4.AR.1.1).
[['Three grades are going to a picnic. The table shows the number of students in each grade.', ['Grade', 'Students'], [['Grade 3', 112], ['Grade 4', 127], ['Grade 5', 98]], 'students are going to the picnic', 8, 'Each picnic table seats 8 students. What is the least number of tables needed so that every student has a seat?', 'table', 'tables', 'student', 'students'],
 ['A school collected books for three weeks. The table shows the number of books collected each week.', ['Week', 'Books'], [['Week 1', 245], ['Week 2', 318], ['Week 3', 189]], 'books did the school collect', 6, 'Each box holds 6 books. What is the least number of boxes needed to pack all of the books?', 'box', 'boxes', 'book', 'books'],
 ['A family picked apples on three days. The table shows the number of apples picked each day.', ['Day', 'Apples'], [['Friday', 156], ['Saturday', 204], ['Sunday', 175]], 'apples did the family pick', 7, 'Each bag holds 7 apples. What is the least number of bags needed to hold all of the apples?', 'bag', 'bags', 'apple', 'apples']
].forEach(([setup, h, rows, what, k, qb, u1, us, thing1, things]) => { const tot = rows.reduce((s, r) => s + r[1], 0), q = Math.floor(tot / k), r = tot % k;
  if (!r) report.bad.push('grade 4 remainder task: ' + tot + ' ÷ ' + k + ' has no remainder');
  T(4, 'e', 'AR.1.1', setup, tbl(h, rows),
    [`How many ${what} in all?`, [tot, tot - 100, tot + 10, rows[0][1] + rows[1][1]]], [qb, [q + 1, q, r, q + 2]],
    `Step 1: Add the three numbers in the table to find the total.\nStep 2: ${rows.map(x => x[1]).join(' + ')} = ${tot}.\nStep 3: For Part B, divide the total by ${k}: ${tot} ÷ ${k} = ${q} with ${r} left over.\nStep 4: The ${r} ${r === 1 ? thing1 : things} left over still need${r === 1 ? 's' : ''} a ${u1}, so add one more: ${q} + 1 = ${q + 1} ${us}.\nWhy round up? ${q} ${us} are full, and there ${r === 1 ? 'is' : 'are'} still ${r} ${r === 1 ? thing1 : things} left. Nothing can be left out.`); });

// f. A number pattern in a table: name the rule, then extend it (MA.4.AR.3.2).
[['Nico saves money every week. The table shows how much he has saved at the end of each week.', ['Week', 'Dollars saved'], 'Week', 15, 8, 8, 'How many dollars will Nico have saved at the end of Week 8?', ['Add 8', 'Add 15', 'Multiply by 2', 'Add 6']],
 ['A theater has more seats in each row than in the row before it. The table shows the number of seats in the first four rows.', ['Row', 'Seats'], 'Row', 12, 5, 9, 'How many seats are in Row 9?', ['Add 5', 'Add 12', 'Multiply by 2', 'Add 7']],
 ['A water tank loses the same amount of water every day. The table shows how much water is in the tank at the end of each day.', ['Day', 'Gallons of water'], 'Day', 96, -7, 10, 'How many gallons of water will be in the tank at the end of Day 10?', ['Subtract 7', 'Add 7', 'Subtract 14', 'Divide by 2']]
].forEach(([setup, h, lab, a0, k, tgt, qb, ca]) => { const v = i => a0 + (i - 1) * k, more = []; for (let i = 5; i <= tgt; i++) more.push(v(i)); const ab = Math.abs(k), op = k > 0 ? '+' : '−';
  T(4, 'f', 'AR.3.2', setup, tbl(h, [1, 2, 3, 4].map(i => [`${lab} ${i}`, v(i)])),
    ['Which rule describes how the numbers in the second column change from one row to the next?', ca], [qb, [v(tgt), v(tgt + 1), v(tgt - 1), v(5)]],
    `Step 1: Look down the second column of the table. Compare each number with the one below it to see how it changes.\nStep 2: ${v(1)} ${op} ${ab} = ${v(2)}, ${v(2)} ${op} ${ab} = ${v(3)} and ${v(3)} ${op} ${ab} = ${v(4)}. The rule is "${ca[0]}".\nStep 3: For Part B, the table stops at ${lab} 4. Keep using the rule for ${lab} 5 and on: ${more.join(', ')}.\nStep 4: The last number in that list belongs to ${lab} ${tgt}: ${v(tgt)}.\nWhy check more than one pair of rows? One pair could fit many rules. The right rule works all the way down the column.`); });

// g. Measures in different units: change one, then put all four in order (MA.4.M.1.2).
T(4, 'g', 'M.1.2', 'A gym teacher has four jump ropes. The table shows the length of each rope.', tbl(['Rope', 'Length'], [['Red', '3 yards'], ['Blue', '8 feet'], ['Green', '100 inches'], ['Yellow', '7 feet 6 inches']]),
  ['How many inches long is the red rope?', [108, 36, 9, 300]], ['Which list shows the ropes in order from shortest to longest?', ['Yellow, Blue, Green, Red', 'Red, Yellow, Blue, Green', 'Red, Green, Blue, Yellow', 'Blue, Yellow, Green, Red']],
  'Step 1: Change every length in the table to the same unit, inches. Use 1 yard = 3 feet and 1 foot = 12 inches.\nStep 2: Red: 3 yards = 9 feet, and 9 × 12 = 108 inches.\nStep 3: For Part B, change the others. Blue: 8 × 12 = 96 inches. Green is already 100 inches. Yellow: 7 × 12 = 84, plus 6 more is 90 inches.\nStep 4: From shortest to longest the lengths are 90, 96, 100, 108. That is Yellow, Blue, Green, Red.\nWhy change the units first? You can only compare numbers that count the same unit. 3 yards is longer than 8 feet even though 3 is less than 8.');
T(4, 'g', 'M.1.2', 'A class made lemonade for a fair. The table shows how much lemonade is in each of four containers.', tbl(['Container', 'Amount'], [['Jug', '2 gallons'], ['Pitcher', '6 quarts'], ['Cooler', '30 cups'], ['Bottle', '14 pints']]),
  ['How many cups of lemonade are in the jug?', [32, 8, 16, 64]], ['Which list shows the containers in order from the least lemonade to the most?', ['Pitcher, Bottle, Cooler, Jug', 'Jug, Pitcher, Bottle, Cooler', 'Jug, Cooler, Bottle, Pitcher', 'Pitcher, Cooler, Bottle, Jug']],
  'Step 1: Change every amount in the table to the same unit, cups. Use 1 gallon = 4 quarts, 1 quart = 2 pints and 1 pint = 2 cups.\nStep 2: Jug: 2 gallons = 8 quarts, 8 quarts = 16 pints, and 16 pints = 32 cups.\nStep 3: For Part B, change the others. Pitcher: 6 quarts = 12 pints = 24 cups. Cooler is already 30 cups. Bottle: 14 pints = 28 cups.\nStep 4: From least to most the amounts are 24, 28, 30, 32 cups. That is Pitcher, Bottle, Cooler, Jug.\nWhy change the units first? You can only compare numbers that count the same unit. 2 gallons is more than 30 cups even though 2 is less than 30.');
T(4, 'g', 'M.1.2', 'A pet store has four bags of dog food. The table shows the weight of each bag.', tbl(['Bag', 'Weight'], [['Bag A', '3 pounds 6 ounces'], ['Bag B', '50 ounces'], ['Bag C', '2 pounds 12 ounces'], ['Bag D', '3 pounds']]),
  ['How many ounces does Bag D weigh?', [48, 36, 30, 19]], ['Which list shows the bags in order from lightest to heaviest?', ['Bag C, Bag D, Bag B, Bag A', 'Bag C, Bag A, Bag D, Bag B', 'Bag A, Bag B, Bag D, Bag C', 'Bag D, Bag C, Bag B, Bag A']],
  'Step 1: Change every weight in the table to the same unit, ounces. Use 1 pound = 16 ounces.\nStep 2: Bag D: 3 × 16 = 48 ounces.\nStep 3: For Part B, change the others. Bag A: 48 ounces plus 6 more is 54 ounces. Bag B is already 50 ounces. Bag C: 2 × 16 = 32, plus 12 more is 44 ounces.\nStep 4: From lightest to heaviest the weights are 44, 48, 50, 54 ounces. That is Bag C, Bag D, Bag B, Bag A.\nWhy change the units first? You can only compare numbers that count the same unit. 50 ounces sounds like much more than 3 pounds, but it is only 2 ounces more.');

// h. Area from a table, then a missing length for a rectangle with the same area (MA.4.GR.2.1).
[['A new library has three rooms. Each room is a rectangle. The table shows the sizes. One length is missing.', 'Room', 'feet', [['Story room', 24, 9], ['Computer lab', '?', 8], ['Reading nook', 15, 6]]],
 ['A farm has three garden plots. Each plot is a rectangle. The table shows the sizes. One length is missing.', 'Plot', 'meters', [['Bean plot', 32, 6], ['Corn plot', '?', 4], ['Herb plot', 20, 7]]],
 ['A school hangs three banners. Each banner is a rectangle. The table shows the sizes. One length is missing.', 'Banner', 'inches', [['Welcome banner', 45, 8], ['Team banner', '?', 9], ['Art banner', 30, 5]]]
].forEach(([setup, nm, u, rows]) => { const [x, y] = rows, a = x[1] * x[2], l2 = a / y[2]; if (!Number.isInteger(l2)) report.bad.push('grade 4 area: missing length is not whole');
  T(4, 'h', 'GR.2.1', setup, tbl([nm, `Length (${u})`, `Width (${u})`], rows),
    [`What is the area of the ${x[0].toLowerCase()}?`, [`${cm(a)} square ${u}`, `${2 * (x[1] + x[2])} square ${u}`, `${x[1] + x[2]} square ${u}`, `${cm(a - 10)} square ${u}`]],
    [`The ${y[0].toLowerCase()} has the same area as the ${x[0].toLowerCase()}. What is the length of the ${y[0].toLowerCase()}?`, [`${l2} ${u}`, `${a - y[2]} ${u}`, `${x[1]} ${u}`, `${l2 + y[2]} ${u}`]],
    `Step 1: Find the length and the width of the ${x[0].toLowerCase()} in the table. The area of a rectangle is length × width.\nStep 2: ${x[1]} × ${x[2]} = ${a} square ${u}.\nStep 3: For Part B, the ${y[0].toLowerCase()} has the same area, ${a} square ${u}, and the table shows that its width is ${y[2]} ${u}. So its length × ${y[2]} = ${a}.\nStep 4: ${a} ÷ ${y[2]} = ${l2} ${u}.\nWhy divide? Area is length × width, so dividing the area by the width undoes the multiplication and gives the length.`); });

/* ======================= Grade 5 ======================= */
// a. Line graph: a change between two points, then two true statements about how it changes (MA.5.DP.1.1).
T(5, 'a', 'DP.1.1', 'A class measured the temperature at noon for five days. The line graph shows the temperatures.', { k: 'lgraph', title: 'Temperature at noon (°F)', v: [55, 60, 70, 65, 80], labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  ['How many degrees warmer was it at noon on Friday than at noon on Monday?', [25, 135, 15, 20]],
  ['two', 'Select the TWO statements that are true about the temperatures.', ['The temperature fell from Wednesday to Thursday.', 'The greatest rise from one day to the next was from Thursday to Friday.'], ['The temperature rose every day.', 'Tuesday was 10 degrees warmer than Monday.', 'Wednesday was the warmest day.']],
  'Step 1: Find the dot above each day on the line graph and read its height on the scale at the left.\nStep 2: Friday is 80 and Monday is 55. 80 − 55 = 25 degrees.\nStep 3: For Part B, find the change between each pair of days. Monday to Tuesday: up 5. Tuesday to Wednesday: up 10. Wednesday to Thursday: down 5. Thursday to Friday: up 15.\nStep 4: So the line goes down once, from Wednesday to Thursday, and the greatest rise, 15 degrees, is from Thursday to Friday.\nWhy look at how steep the line is? A steeper piece of the line means a bigger change between two days.');
T(5, 'a', 'DP.1.1', 'A student measured a bean plant once a week for five weeks. The line graph shows its height.', { k: 'lgraph', title: 'Height of a bean plant (centimeters)', v: [10, 15, 30, 40, 45], labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'] },
  ['How many centimeters did the plant grow from Week 2 to Week 5?', [30, 60, 35, 25]],
  ['two', 'Select the TWO statements that are true about the plant.', ['The plant grew the most between Week 2 and Week 3.', 'The plant grew the same amount from Week 1 to Week 2 as from Week 4 to Week 5.'], ['The plant was 35 centimeters tall in Week 3.', 'The plant grew 10 centimeters every week.', 'The plant was shorter in Week 5 than in Week 4.']],
  'Step 1: Find the dot above each week on the line graph and read its height on the scale at the left.\nStep 2: Week 5 is 45 and Week 2 is 15. 45 − 15 = 30 centimeters.\nStep 3: For Part B, find the growth between each pair of weeks. Week 1 to Week 2: 5. Week 2 to Week 3: 15. Week 3 to Week 4: 10. Week 4 to Week 5: 5.\nStep 4: The greatest growth, 15 centimeters, is between Week 2 and Week 3. The first and the last growth are both 5 centimeters.\nWhy look at how steep the line is? A steeper piece of the line means the plant grew more in that week.');
T(5, 'a', 'DP.1.1', 'A class counted the books in its class library at the end of five months. The line graph shows the counts.', { k: 'lgraph', title: 'Books in the class library', v: [40, 55, 50, 70, 85], labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan'] },
  ['How many more books were in the library in January than in September?', [45, 125, 35, 30]],
  ['two', 'Select the TWO statements that are true about the class library.', ['The number of books went down from October to November.', 'The greatest increase from one month to the next was from November to December.'], ['The class had 60 books in October.', 'The number of books went up every month.', 'The class had the most books in December.']],
  'Step 1: Find the dot above each month on the line graph and read its height on the scale at the left.\nStep 2: January is 85 and September is 40. 85 − 40 = 45 books.\nStep 3: For Part B, find the change between each pair of months. September to October: up 15. October to November: down 5. November to December: up 20. December to January: up 15.\nStep 4: So the line goes down once, from October to November, and the greatest increase, 20 books, is from November to December.\nWhy look at how steep the line is? A steeper piece of the line means a bigger change between two months.');

// b. Line plot of whole numbers: range, then mean (MA.5.DP.1.2).
[['A hockey team wrote down the goals it scored in each of its games. The line plot shows the data.', 'Goals scored in each game', [1, 2, 3, 4, 5, 6], [1, 2, 3, 1, 0, 1], 'game', 'games', 'how many goals the team scored in that game', 'goals', [5, 6, 8, 1], [3, 24, 8, 4], 'What is the range of the number of goals?', 'What is the mean number of goals scored in a game?'],
 ['Students in a club told how many pets they have. The line plot shows the data.', 'Pets owned by each student', [0, 1, 2, 3, 4], [1, 2, 4, 2, 1], 'student', 'students', 'how many pets that student has', 'pets', [4, 5, 10, 3], [2, 20, 10, 4], 'What is the range of the number of pets?', 'What is the mean number of pets that a student has?'],
 ['Friends in a book club told how many books they read in June. The line plot shows the data.', 'Books read in June', [2, 3, 4, 5, 6, 7, 8], [1, 0, 2, 2, 2, 0, 1], 'friend', 'friends', 'how many books that friend read', 'books', [6, 8, 7, 2], [5, 40, 8, 6], 'What is the range of the number of books?', 'What is the mean number of books that a friend read?']
].forEach(([setup, label, vals, cnt, thing, things, what, u, ca, cb, qa, qb]) => { const all = vals.flatMap((v, i) => Array(cnt[i]).fill(v)), sum = all.reduce((s, x) => s + x, 0), n = all.length, mx = all[n - 1], mn = all[0];
  if (sum % n || ca[0] !== mx - mn || cb[0] !== sum / n) report.bad.push('grade 5 line plot: check the mean and range for ' + label);
  T(5, 'b', 'DP.1.2', setup, { k: 'lplot', label, vals, cnt },
    [qa, ca], [qb, cb],
    `Step 1: Each X on the line plot is one ${thing}. The number under a column tells ${what}.\nStep 2: The greatest number with an X above it is ${mx} and the least is ${mn}. The range is ${mx} − ${mn} = ${mx - mn}.\nStep 3: For Part B, add the number for every X: ${all.join(' + ')} = ${sum}. Then count the Xs: there are ${n}.\nStep 4: Mean = total ÷ how many: ${sum} ÷ ${n} = ${sum / n} ${u}.\nWhy divide by the number of Xs? The mean shares the total equally among all ${n} ${things}.`); });

// c. Whole numbers in a table: median, then the mean as an equal share (MA.5.DP.1.2).
[['Ava swam laps on five days. The table shows the number of laps she swam each day.', ['Day', 'Laps'], [['Monday', 14], ['Tuesday', 20], ['Wednesday', 11], ['Thursday', 9], ['Friday', 26]], 'laps', 'day', 'days',
  'What is the median number of laps?', 'Suppose Ava had swum the same number of laps every day and the same total. How many laps would she have swum each day?', [14, 11, 16, 17], [16, 80, 14, 20]],
 ['Five classes recycled cans. The table shows the number of cans each class recycled.', ['Class', 'Cans'], [['Room 1', 32], ['Room 2', 45], ['Room 3', 28], ['Room 4', 51], ['Room 5', 44]], 'cans', 'class', 'classes',
  'What is the median number of cans?', 'Suppose every class had recycled the same number of cans and the total stayed the same. How many cans would each class have recycled?', [44, 28, 40, 23], [40, 200, 44, 45]],
 ['Noah practiced piano for seven days. The table shows the number of minutes he practiced each day.', ['Day', 'Minutes'], [['Sunday', 10], ['Monday', 45], ['Tuesday', 35], ['Wednesday', 20], ['Thursday', 25], ['Friday', 50], ['Saturday', 25]], 'minutes', 'day', 'days',
  'What is the median number of minutes?', 'Suppose Noah had practiced the same number of minutes every day and the same total. How many minutes would he have practiced each day?', [25, 20, 30, 40], [30, 210, 25, 35]]
].forEach(([setup, h, rows, u, one1, many, qa, qb, ca, cb]) => { const v = rows.map(r => r[1]), s = v.slice().sort((a, b) => a - b), n = v.length, med = s[(n - 1) / 2], sum = v.reduce((a, b) => a + b, 0);
  if (sum % n || ca[0] !== med || cb[0] !== sum / n || med === sum / n) report.bad.push('grade 5 table: check the median and mean for ' + h[1]);
  T(5, 'c', 'DP.1.2', setup, tbl(h, rows),
    [qa, ca], [qb, cb],
    `Step 1: To find the median, write the numbers from the table in order from least to greatest. Do not use the order of the rows.\nStep 2: In order: ${s.join(', ')}. The middle number is ${med}.\nStep 3: For Part B, add all of the numbers in the table: ${v.join(' + ')} = ${sum}.\nStep 4: Share the total equally among the ${n} ${many}: ${sum} ÷ ${n} = ${sum / n} ${u}. This equal share is the mean.\nWhy is the mean an equal share? It is the number each ${one1} would have if the total were spread out evenly.`); });

// d. Line plot of fractions: the total, then an equal share written as a fraction (MA.5.AR.1.2 with MA.5.FR.1.1).
T(5, 'd', 'AR.1.2', 'A science class poured water into beakers. The line plot shows how much water is in each beaker.', { k: 'lplot', label: 'Water in each beaker (cups)', vals: ['1/4', '1/2', '3/4', '1'], cnt: [1, 3, 3, 1] },
  ['How much water is in all of the beakers together?', ['5 cups', '8 cups', '2 1/2 cups', '4 1/2 cups']],
  ['The class pours all of the water together and then shares it equally among the same beakers. How much water is in each beaker now?', ['5/8 cup', '1 3/5 cups', '1/2 cup', '3/4 cup']],
  'Step 1: Each X on the line plot is one beaker. Add the amount for every X to find the total.\nStep 2: One beaker has 1/4 cup. Three beakers have 1/2 cup each, which is 1 1/2 cups. Three have 3/4 cup each, which is 2 1/4 cups. One has 1 cup. 1/4 + 1 1/2 + 2 1/4 + 1 = 5 cups.\nStep 3: For Part B, count the Xs: there are 8 beakers. Sharing 5 cups equally among 8 beakers is 5 ÷ 8.\nStep 4: 5 ÷ 8 = 5/8, so each beaker gets 5/8 cup.\nWhy is the answer a fraction? 5 cups cannot give each of 8 beakers a whole cup, so each beaker gets a part of a cup.');
T(5, 'd', 'AR.1.2', 'Children filled pails with sand at the beach. The line plot shows how much sand is in each pail.', { k: 'lplot', label: 'Sand in each pail (pounds)', vals: ['1/2', '1', '1 1/2', '2'], cnt: [2, 1, 2, 1] },
  ['How much sand is in all of the pails together?', ['7 pounds', '6 pounds', '5 pounds', '7 1/2 pounds']],
  ['The children pour all of the sand together and then share it equally among the same pails. How much sand is in each pail now?', ['1 1/6 pounds', '6/7 pound', '1 pound', '1 1/2 pounds']],
  'Step 1: Each X on the line plot is one pail. Add the amount for every X to find the total.\nStep 2: Two pails have 1/2 pound each, which is 1 pound. One pail has 1 pound. Two have 1 1/2 pounds each, which is 3 pounds. One has 2 pounds. 1 + 1 + 3 + 2 = 7 pounds.\nStep 3: For Part B, count the Xs: there are 6 pails. Sharing 7 pounds equally among 6 pails is 7 ÷ 6.\nStep 4: 7 ÷ 6 = 7/6, and 7/6 = 1 1/6, so each pail gets 1 1/6 pounds.\nWhy is the answer more than 1? There are more pounds of sand than pails, so each pail gets a whole pound and a little more.');
T(5, 'd', 'AR.1.2', 'A family poured juice into glasses. The line plot shows how much juice is in each glass.', { k: 'lplot', label: 'Juice in each glass (cups)', vals: ['1/3', '2/3', '1', '1 1/3'], cnt: [1, 2, 1, 1] },
  ['How much juice is in all of the glasses together?', ['4 cups', '5 cups', '3 1/3 cups', '4 1/3 cups']],
  ['The family pours all of the juice together and then shares it equally among the same glasses. How much juice is in each glass now?', ['4/5 cup', '1 1/4 cups', '2/3 cup', '1 cup']],
  'Step 1: Each X on the line plot is one glass. Add the amount for every X to find the total.\nStep 2: One glass has 1/3 cup. Two glasses have 2/3 cup each, which is 1 1/3 cups. One has 1 cup. One has 1 1/3 cups. 1/3 + 1 1/3 + 1 + 1 1/3 = 4 cups.\nStep 3: For Part B, count the Xs: there are 5 glasses. Sharing 4 cups equally among 5 glasses is 4 ÷ 5.\nStep 4: 4 ÷ 5 = 4/5, so each glass gets 4/5 cup.\nWhy is the answer a fraction? 4 cups cannot give each of 5 glasses a whole cup, so each glass gets a part of a cup.');

// e. Prices with decimals: multiply and add, then decide what the money left can buy (MA.5.M.2.1).
[['The table shows the prices at an art supply store.', ['Item', 'Price'], [['Paint set', 7.85], ['Brush', 2.49], ['Sketch pad', 5.2], ['Clay', 3.75]], 'Maya', 0, 'paint set', 2, 1, 'brushes', 20, 2, 'She'],
 ['The table shows the prices at a pet store.', ['Item', 'Price'], [['Dog toy', 4.65], ['Bag of treats', 3.29], ['Leash', 9.5], ['Food bowl', 6.95]], 'Jonah', 2, 'leash', 2, 1, 'bags of treats', 25, 3, 'He'],
 ['The table shows the prices at a garden shop.', ['Item', 'Price'], [['Seed packet', 1.89], ['Pair of gloves', 5.75], ['Trowel', 8.4], ['Watering can', 11.25]], 'Rosa', 2, 'trowel', 3, 0, 'seed packets', 20, 1, 'She']
].forEach(([setup, h, rows, who, i1, w1, n2, i2, w2, pay, ibest, pro]) => { const p1 = rows[i1][1], p2 = rows[i2][1], m = +(n2 * p2).toFixed(2), cost = +(p1 + m).toFixed(2), rest = +(pay - cost).toFixed(2);
  const can = rows.filter(r => r[1] <= rest).sort((a, b) => b[1] - a[1]), over = rows.filter(r => r[1] > rest).sort((a, b) => a[1] - b[1]);
  if (!can.length || can[0] !== rows[ibest] || !over.length) report.bad.push('grade 5 prices: check what ' + who + ' can still buy');
  T(5, 'e', 'M.2.1', setup, tbl(h, rows.map(r => [r[0], usd(r[1])])),
    [`${who} buys 1 ${w1} and ${n2} ${w2}. What is the total cost?`, [usd(cost), usd(p1 + p2), usd(cost + 1), usd(cost - 0.1)]],
    [`${who} pays with a ${usd(pay)} gift card. ${pro} wants to use what is left on the card for one more item. Which is the most expensive item ${pro.toLowerCase()} can still buy?`, [rows[ibest][0], ...rows.filter((r, i) => i !== ibest).map(r => r[0])]],
    `Step 1: Find each price in the table. Multiply first for the item that is bought more than once.\nStep 2: ${n2} × ${usd(p2)} = ${usd(m)}. Add the ${w1}: ${usd(p1)} + ${usd(m)} = ${usd(cost)}.\nStep 3: For Part B, subtract from the gift card: ${usd(pay)} − ${usd(cost)} = ${usd(rest)} left.\nStep 4: Compare ${usd(rest)} with the prices in the table. The ${over[0][0].toLowerCase()} costs ${usd(over[0][1])}, which is too much. The ${rows[ibest][0].toLowerCase()} costs ${usd(rows[ibest][1])}, so it is the most expensive item ${pro.toLowerCase()} can still buy: ${rows[ibest][0]}.\nWhy compare with every price? "Most expensive" means the greatest price that is not more than the money left.`); });

// f. Measures in different units, several steps (MA.5.M.1.1).
T(5, 'f', 'M.1.1', 'Four teams drank water at a soccer game. The table shows how much water each team drank.', tbl(['Team', 'Water'], [['Team A', '3 gallons'], ['Team B', '10 quarts'], ['Team C', '44 cups'], ['Team D', '2 gallons 1 quart']]),
  ['How many cups of water did Team A drink?', [48, 12, 24, 96]], ['How many more quarts of water did Team C drink than Team D?', [2, 8, 4, 35]],
  'Step 1: Change the amounts in the table to the same unit before you compare them. Use 1 gallon = 4 quarts and 1 quart = 4 cups.\nStep 2: Team A: 3 gallons = 12 quarts, and 12 × 4 = 48 cups.\nStep 3: For Part B, change both teams to quarts. Team C: 44 cups ÷ 4 = 11 quarts. Team D: 2 gallons 1 quart = 8 quarts + 1 quart = 9 quarts.\nStep 4: 11 − 9 = 2 quarts.\nWhy divide to change cups to quarts? A quart is bigger than a cup, so it takes fewer quarts to hold the same water.');
T(5, 'f', 'M.1.1', 'A park has four hiking trails. The table shows the length of each trail.', tbl(['Trail', 'Length'], [['Fern Trail', '3.2 kilometers'], ['Creek Trail', '2,900 meters'], ['Ridge Trail', '3 kilometers 50 meters'], ['Meadow Trail', '3,400 meters']]),
  ['How many meters long is Fern Trail?', ['3,200', '320', '32', '32,000']], ['How many meters longer is the longest trail than the shortest trail?', ['500', '200', '350', '6,300']],
  'Step 1: Change every length in the table to the same unit, meters. Use 1 kilometer = 1,000 meters.\nStep 2: Fern Trail: 3.2 × 1,000 = 3,200 meters.\nStep 3: For Part B, change Ridge Trail too: 3 kilometers 50 meters = 3,000 + 50 = 3,050 meters. Now the four trails are 3,200, 2,900, 3,050 and 3,400 meters.\nStep 4: The longest is Meadow Trail and the shortest is Creek Trail: 3,400 − 2,900 = 500 meters.\nWhy change the units first? 3.2 looks smaller than 2,900, but 3.2 kilometers is longer. Numbers can only be compared when they count the same unit.');
T(5, 'f', 'M.1.1', 'A delivery truck carries four boxes. The table shows the weight of each box.', tbl(['Box', 'Weight'], [['Box A', '4 pounds 8 ounces'], ['Box B', '80 ounces'], ['Box C', '5 1/2 pounds'], ['Box D', '68 ounces']]),
  ['How many ounces does Box C weigh?', [88, 82, 55, 85]], ['What is the total weight of Box A and Box D?', ['8 pounds 12 ounces', '14 pounds', '8 pounds 8 ounces', '140 pounds']],
  'Step 1: Use 1 pound = 16 ounces to change between the two units in the table.\nStep 2: Box C: 5 × 16 = 80 ounces, and half a pound is 8 more ounces. 80 + 8 = 88 ounces.\nStep 3: For Part B, change Box A to ounces: 4 × 16 = 64, plus 8 is 72 ounces. Add Box D: 72 + 68 = 140 ounces.\nStep 4: Change back to pounds: 140 ÷ 16 = 8 with 12 left over. The total is 8 pounds 12 ounces.\nWhy change to ounces before you add? The two boxes are written in different units, and you can only add numbers that count the same unit.');

// g. Input-output table: the rule as an expression, then a new output (MA.5.AR.3.1).
[[3, 2, [1, 2, 4, 7], 10, ['x + 4', '5x', '2x + 3']], [4, -1, [2, 3, 5, 8], 12, ['x + 5', '3x + 1', '2x + 3']], [6, 3, [1, 3, 4, 6], 9, ['x + 8', '9x', '5x + 4']]
].forEach(([m, b, xs, tgt, wrong]) => { const f = x => m * x + b, rule = `${m}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, calc = x => `${m} × ${x} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${f(x)}`;
  const ev = (r, x) => { const q = /^(\d*)x(?: \+ (\d+))?$/.exec(r); return (q[1] ? +q[1] : 1) * x + (q[2] ? +q[2] : 0); }, w0 = wrong[0], x2 = xs[1];
  if (wrong.some(r => ev(r, xs[0]) !== f(xs[0]) || xs.slice(1).every(x => ev(r, x) === f(x)))) report.bad.push('grade 5 rule: each wrong rule must fit the first row only (' + rule + ')');
  T(5, 'g', 'AR.3.1', 'A number machine uses one rule. A number goes in, and the machine sends a number out. The table shows four inputs and their outputs.', tbl(['Input (x)', 'Output'], xs.map(x => [x, f(x)])),
    ['Which expression shows the rule of the machine for an input of x?', [rule, ...wrong]], [`What number comes out when the input is ${tgt}?`, [f(tgt), f(tgt) - b - b, ev(w0, tgt), m * tgt * 2]],
    `Step 1: Test each rule with every row of the table, not just with the first row.\nStep 2: Try ${rule}: ${xs.slice(0, 3).map(calc).join(', ')} and ${calc(xs[3])}. It fits all four rows.\nStep 3: The other rules fit the first row only. For example, ${w0} gives ${ev(w0, x2)} for an input of ${x2}, but the table shows ${f(x2)}.\nStep 4: For Part B, put ${tgt} in place of x: ${calc(tgt)}.\nWhy test every row? Many rules can turn ${xs[0]} into ${f(xs[0])}. Only the right rule works for all of the inputs.`); });

// h. A map on a coordinate grid: name a point, then a walk along the grid lines (MA.5.GR.4.2).
[['L is the library, P is the park, S is the school and M is the market', [[2, 3, 'L'], [7, 3, 'P'], [2, 8, 'S'], [6, 5, 'M']], 3, 'market', 2, 0, 1, 'Tara', 'school', 'library', 'park', ['(5, 6)', '(6, 6)', '(5, 5)'], [5, 7, 20]],
 ['H is the house, B is the bakery, Z is the zoo and F is the fire station', [[1, 2, 'H'], [1, 7, 'B'], [8, 7, 'Z'], [5, 4, 'F']], 3, 'fire station', 0, 1, 2, 'Marco', 'house', 'bakery', 'zoo', ['(4, 5)', '(5, 5)', '(4, 4)'], [5, 7, 14]],
 ['T is the theater, G is the gym, C is the cafe and W is the water tower', [[3, 1, 'T'], [3, 6, 'G'], [9, 6, 'C'], [7, 2, 'W']], 3, 'water tower', 0, 1, 2, 'Keisha', 'theater', 'gym', 'cafe', ['(2, 7)', '(7, 7)', '(2, 2)'], [6, 5, 13]]
].forEach(([key, pts, ia, name, i1, i2, i3, who, n1, n2, n3, wa, wb]) => { const p = pts[ia], a = pts[i1], b = pts[i2], c = pts[i3];
  if (a[0] !== b[0] || b[1] !== c[1]) report.bad.push('grade 5 map: the walk must go straight up or down, then straight across');
  const d1 = Math.abs(a[1] - b[1]), d2 = Math.abs(b[0] - c[0]);
  T(5, 'h', 'GR.4.2', `The grid is a map of a town. Each unit on the grid is 1 block. Point ${key}.`, { k: 'coord', max: 9, pts },
    [`Which ordered pair shows where the ${name} is?`, [`(${p[0]}, ${p[1]})`, ...wa]],
    [`${who} walks along the grid lines from the ${n1} straight to the ${n2} and then straight to the ${n3}. How many blocks does ${who} walk?`, [d1 + d2, ...wb]],
    `Step 1: To name a point on the map, start at 0. Count the units across first, then the units up, and write (across, up).\nStep 2: Point ${p[2]} is ${p[0]} units across and ${p[1]} units up, so the ${name} is at (${p[0]}, ${p[1]}).\nStep 3: For Part B, the ${n1} and the ${n2} are on the same up-and-down line of the grid. From ${a[1]} to ${b[1]} is ${d1} blocks.\nStep 4: The ${n2} and the ${n3} are on the same side-to-side line. From ${b[0]} to ${c[0]} is ${d2} blocks. ${d1} + ${d2} = ${d1 + d2} blocks.\nWhy subtract the coordinates? Two points on one grid line differ in only one coordinate, so the distance between them is the difference of those two numbers.`); });

for (const key of Object.keys(out)){ const have = new Set(BANK[key].items.map(x => x.id)); const add = out[key].filter(x => !have.has(x.id)); BANK[key].items.push(...add); report.added[key] = add.length; }
if (report.bad.length) console.warn('m-data.js:', report.bad);
Object.defineProperty(BANK, '_mathData', { value: report, enumerable: false });
}
