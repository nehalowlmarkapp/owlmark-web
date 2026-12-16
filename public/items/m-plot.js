/* Graphing and fraction-model questions for Grades 3-8, like FAST's GRID (graphing) and fraction model items.
   Original content, generated with a fixed seed so ids stay stable (g3p-, g4p-, ... ).
   type 'shade': tap or drag to shade parts. parts = total parts, bars = number of wholes, cols = columns per row
     (10 for a hundred grid). Scored by how many parts are shaded.
   type 'plot': click the grid (or type x and y) to plot points. grid {x:[min,max], y:[min,max]}; show = given points/shape;
     answer {pts:[[x,y],...]} (exactly these points, any order) or {line:[m,b], ex:[[x,y],[x,y]]} (any two points on y = mx + b).
   Every explanation uses numbered steps; step 1 is the hint and never gives the answer away. Loaded after m-types.js. */
{
const BANK = window.OWL_BANK;
let seed = 20261217;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const more = (k, f) => Array.from({ length: k }, f), dedupe = l => l.filter((x, i) => l.findIndex(y => JSON.stringify(y) === JSON.stringify(x)) === i);
const N = n => n < 0 ? '−' + (-n) : String(n);
const P = (x, y) => `(${N(x)}, ${N(y)})`;
const PIECE = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths', 12: 'twelfths', 100: 'hundredths' };
const report = { added: {}, bad: [] }, out = {};
function catFor(key, code){ const c = {}; for (const it of BANK[key].items) if (it.align && it.align['FL-BEST'] === code) c[it.cat] = (c[it.cat] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; }
function put(key, it){
  const cat = catFor(key, it.code); if (!cat){ report.bad.push(it.id + ': no category for ' + it.code); return; }
  const { code, ...rest } = it; (out[key] = out[key] || []).push({ ...rest, cat, align: { 'FL-BEST': code } });
}
const idf = (g, n) => `g${g}p-${String(n).padStart(4, '0')}`;
const SH = (key, id, code, diff, stem, parts, answer, why, o = {}) => put(key, { id, code, diff, type: 'shade', stem, parts, answer, why, ...o });
const PL = (key, id, code, diff, stem, grid, answer, why, o = {}) => put(key, { id, code, diff, type: 'plot', stem, grid, answer, why, ...o });

/* ---------------- Grade 3: fraction models ---------------- */
{ const K = '3'; let n = 0; const id = () => idf(3, ++n);
  const plots = [['garden', 'planted with tomatoes'], ['wall', 'painted blue'], ['quilt', 'made of red squares'], ['playground', 'covered with sand']];
  [[3, 8], [2, 3], [5, 6], [3, 4]].forEach(([a, d], v) => { const [thing, what] = plots[v];
    SH(K, id(), 'MA.3.FR.1.1', 1, `A ${thing} is divided into ${d} equal parts. ${a}/${d} of the ${thing} is ${what}. Shade parts to show ${a}/${d} of the ${thing}.`, d, a,
      `Step 1: The bottom number (${d}) tells how many equal parts make the whole ${thing}. The top number tells how many parts to shade.\nStep 2: The ${thing} already has ${d} equal parts, so each part is 1/${d}.\nStep 3: Shade ${a} of the ${d} parts. ${a} parts of 1/${d} each make ${a}/${d}.\nWhy count parts? A fraction counts equal parts: ${a}/${d} means ${a} parts of size 1/${d}.`); });
  [[3, 6], [4, 8], [2, 4]].forEach(([a, d]) => {
    SH(K, id(), 'MA.3.FR.1.2', 2, `Shade the bar to show ${Array(a).fill(`1/${d}`).join(' + ')}.`, d, a,
      `Step 1: Each 1/${d} is one of the ${d} equal parts of the bar.\nStep 2: Count how many times 1/${d} is added: ${a} times.\nStep 3: Shade ${a} parts. ${Array(a).fill(`1/${d}`).join(' + ')} = ${a}/${d}.\nWhy does adding work like this? Adding unit fractions just counts more parts of the same size.`); });
  [[5, 4], [7, 6], [4, 3], [11, 8]].forEach(([a, d]) => {
    SH(K, id(), 'MA.3.FR.1.3', 3, `Each rectangle is one whole, divided into ${d} equal parts. Shade parts to show ${a}/${d}.`, d * 2, a,
      `Step 1: ${a}/${d} means ${a} parts, and each part is 1/${d} of a whole. One whole has only ${d} parts.\nStep 2: Shade all ${d} parts of the first rectangle. That is ${d}/${d}, or 1 whole.\nStep 3: You need ${a} − ${d} = ${a - d} more, so shade ${a - d} part${a - d > 1 ? 's' : ''} of the second rectangle. In all: ${a} parts.\nWhy two wholes? ${a}/${d} is more than 1 because the top number is bigger than the bottom number.`, { bars: 2 }); });
  [[3, 4, 8], [2, 3, 6], [1, 2, 10]].forEach(([a, b, d]) => {
    SH(K, id(), 'MA.3.FR.2.2', 3, `This bar is divided into ${d} equal parts. Shade it to show a fraction that is equal to ${a}/${b}.`, d, a * d / b,
      `Step 1: Find how many of the ${d} small parts fit in one 1/${b} part: ${d} ÷ ${b}.\nStep 2: ${d} ÷ ${b} = ${d / b}, so each 1/${b} is the same as ${d / b} small parts.\nStep 3: ${a}/${b} is ${a} of those, so shade ${a} × ${d / b} = ${a * d / b} parts. ${a}/${b} = ${a * d / b}/${d}.\nWhy is that equal? The same amount of the bar is shaded; it is just cut into smaller pieces.`); });
}

/* ---------------- Grade 4: hundred grids and equivalent fractions ---------------- */
{ const K = '4'; let n = 0; const id = () => idf(4, ++n);
  [[0.37, 'A garden bed', 'planted with peppers'], [0.6, 'A mural', 'painted green'], [0.08, 'A tile floor', 'covered with gold tiles'], [0.45, 'A sheet of stamps', 'already used']].forEach(([d, thing, what]) => { const h = Math.round(d * 100);
    SH(K, id(), 'MA.4.FR.1.2', 2, `${thing} is split into 100 equal squares, and ${d} of it is ${what}. Shade the grid to show ${d}.`, 100, h,
      `Step 1: The grid is one whole cut into 100 equal squares, so each square is 1 hundredth (0.01).\nStep 2: ${d} = ${h}/100${h % 10 === 0 ? ` = ${h / 10}/10` : ''}. Read it as "${h} hundredths."\nStep 3: Shade ${h} squares.${h >= 10 ? ` A quick way: shade ${Math.floor(h / 10)} full column${h >= 20 ? 's' : ''} of 10${h % 10 ? `, then ${h % 10} more square${h % 10 > 1 ? 's' : ''}` : ''}.` : ''}\nWhy hundredths? The second digit after the decimal point is the hundredths place.`, { cols: 10 }); });
  [[7, 10], [3, 10]].forEach(([a, b]) => {
    SH(K, id(), 'MA.4.FR.1.1', 2, `Shade the hundred grid to show a fraction that is equal to ${a}/${b}.`, 100, a * 10,
      `Step 1: The grid has 100 squares. Each column of 10 squares is 1/10 of the grid.\nStep 2: ${a}/${b} means ${a} tenths, so you need ${a} columns.\nStep 3: ${a} columns × 10 squares = ${a * 10} squares. ${a}/10 = ${a * 10}/100.\nWhy is that equal? Each tenth is cut into 10 hundredths, so ${a} tenths = ${a * 10} hundredths.`, { cols: 10 }); });
  [[2, 3, 12], [3, 5, 10], [5, 6, 12]].forEach(([a, b, d]) => {
    SH(K, id(), 'MA.4.FR.1.3', 3, `This bar is divided into ${d} equal parts. Shade it to show a fraction that is equivalent to ${a}/${b}.`, d, a * d / b,
      `Step 1: Find what you multiply ${b} by to get ${d}: ${d} ÷ ${b}.\nStep 2: ${d} ÷ ${b} = ${d / b}. Multiply the top by the same number: ${a} × ${d / b} = ${a * d / b}.\nStep 3: Shade ${a * d / b} of the ${d} parts. ${a}/${b} = ${a * d / b}/${d}.\nWhy multiply the top and bottom by the same number? Each 1/${b} piece is cut into ${d / b} smaller pieces, so the amount stays the same.`); });
}

/* ---------------- Grade 5: first-quadrant graphing ---------------- */
{ const K = '5'; let n = 0; const id = () => idf(5, ++n); const G = { x: [0, 10], y: [0, 10] };
  dedupe([[3, 7], [6, 2], [0, 5], ...more(6, () => [ri(1, 9), ri(1, 9)])]).forEach(([x, y]) => {
    PL(K, id(), 'MA.5.GR.4.1', 1, `Plot the point ${P(x, y)} on the coordinate plane.`, G, { pts: [[x, y]] },
      `Step 1: Start at the origin, (0, 0). The first number tells how far to go across (right). The second number tells how far to go up.\nStep 2: Go right ${x} unit${x === 1 ? '' : 's'}${x === 0 ? ' (stay on the y-axis)' : ''}.\nStep 3: Then go up ${y} units and plot the point ${P(x, y)}.\nWhy across first? An ordered pair is always (x, y): across, then up. ${P(y, x)} is a different point.`, { n: 1 }); });
  [['fountain', 'slide', 2, 3, 4, 3], ['library', 'bakery', 1, 6, 5, 2], ['bus stop', 'school', 4, 1, 3, 6]].forEach(([a, b, x, y, dx, dy]) => {
    PL(K, id(), 'MA.5.GR.4.2', 2, `On a town map, the ${a} is at ${P(x, y)}. The ${b} is ${dx} units to the right and ${dy} units up from the ${a}. Plot the ${b}.`, G, { pts: [[x + dx, y + dy]] },
      `Step 1: Moving right changes the x-coordinate (first number). Moving up changes the y-coordinate (second number).\nStep 2: x: ${x} + ${dx} = ${x + dx}. y: ${y} + ${dy} = ${y + dy}.\nStep 3: Plot the ${b} at ${P(x + dx, y + dy)}.\nWhy add? Right and up both make the numbers bigger on this grid.`, { n: 1, show: { pts: [[x, y, a[0].toUpperCase() + a.slice(1)]] } }); });
  dedupe([[1, 2, 6, 7], [2, 1, 8, 4], [3, 3, 7, 9], ...more(4, () => { const x1 = ri(0, 4), y1 = ri(0, 4); return [x1, y1, x1 + ri(2, 5), y1 + ri(2, 5)]; })]).forEach(([x1, y1, x2, y2]) => {
    PL(K, id(), 'MA.5.GR.4.1', 3, `Points A, B and C are three corners of a rectangle. Plot point D, the fourth corner.`, G, { pts: [[x1, y2]] },
      `Step 1: In a rectangle on the grid, corners line up: the corners on the same side share an x-coordinate or a y-coordinate.\nStep 2: A is ${P(x1, y1)} and B is ${P(x2, y1)}, so the bottom side is at y = ${y1}. C is ${P(x2, y2)}, so the top is at y = ${y2}.\nStep 3: D is above A (same x, ${x1}) and level with C (same y, ${y2}): D = ${P(x1, y2)}.\nWhy must it line up? Rectangle sides meet at square corners, so the sides run straight across and straight up.`, { n: 1, show: { pts: [[x1, y1, 'A'], [x2, y1, 'B'], [x2, y2, 'C']] } }); });
}

/* ---------------- Grade 6: four quadrants ---------------- */
{ const K = '6'; let n = 0; const id = () => idf(6, ++n); const G = { x: [-6, 6], y: [-6, 6] };
  dedupe([[-4, 3], [5, -2], [-3, -5], ...more(5, () => [pick([-1, 1]) * ri(1, 6), pick([-1, 1]) * ri(1, 6)])]).forEach(([x, y]) => {
    PL(K, id(), 'MA.6.GR.1.1', 1, `Plot the point ${P(x, y)}.`, G, { pts: [[x, y]] },
      `Step 1: Start at the origin. A negative x means go LEFT; a negative y means go DOWN.\nStep 2: x = ${N(x)}: go ${x < 0 ? 'left' : 'right'} ${Math.abs(x)}. y = ${N(y)}: go ${y < 0 ? 'down' : 'up'} ${Math.abs(y)}.\nStep 3: Plot ${P(x, y)}. It is in Quadrant ${x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III')}.\nWhy watch the signs? ${P(x, y)} and ${P(-x, -y)} are on opposite sides of the origin.`, { n: 1 }); });
  dedupe([[3, -2, 'x'], [-4, 5, 'y'], [2, 4, 'x'], ...more(5, () => [pick([-1, 1]) * ri(1, 6), pick([-1, 1]) * ri(1, 6), pick(['x', 'y'])])]).forEach(([x, y, ax]) => { const rx = ax === 'x' ? x : -x, ry = ax === 'x' ? -y : y;
    PL(K, id(), 'MA.6.GR.1.1', 2, `Point A is at ${P(x, y)}. Plot point B, the reflection of A across the ${ax}-axis.`, G, { pts: [[rx, ry]] },
      `Step 1: Reflecting across the ${ax}-axis flips the point to the other side of that axis, the same distance away.\nStep 2: Across the ${ax}-axis, the ${ax === 'x' ? 'x-coordinate stays the same and the y-coordinate changes sign' : 'y-coordinate stays the same and the x-coordinate changes sign'}.\nStep 3: B = ${P(rx, ry)}.\nWhy does only one number change? A mirror on the ${ax}-axis moves the point ${ax === 'x' ? 'up or down' : 'left or right'} only.`, { n: 1, show: { pts: [[x, y, 'A']] } }); });
  [[-3, 2, 4, -3], [-5, 4, 2, -1], [-2, -1, 5, -4]].forEach(([x1, y1, x2, y2]) => {
    PL(K, id(), 'MA.6.GR.1.3', 2, `Points A, B and C are three vertices of a rectangle. Plot point D, the fourth vertex.`, G, { pts: [[x2, y1]] },
      `Step 1: Rectangle sides go straight across or straight up and down, so vertices on the same side share an x or a y.\nStep 2: A ${P(x1, y1)} and B ${P(x1, y2)} share x = ${N(x1)}. C ${P(x2, y2)} is across from B.\nStep 3: D shares x with C (${N(x2)}) and y with A (${N(y1)}): D = ${P(x2, y1)}.\nWhy? Each side of the rectangle is horizontal or vertical on the grid.`, { n: 1, show: { pts: [[x1, y1, 'A'], [x1, y2, 'B'], [x2, y2, 'C']] } }); });
  [[-2, 3, 4], [-1, -2, 5]].forEach(([x, y, d]) => {
    PL(K, id(), 'MA.6.GR.1.2', 2, `Point A is at ${P(x, y)}. Plot the two points on the same horizontal line as A that are exactly ${d} units from A.`, G, { pts: [[x - d, y], [x + d, y]].filter(p => p[0] >= -6 && p[0] <= 6).length === 2 ? [[x - d, y], [x + d, y]] : [[x + d, y]] },
      `Step 1: On a horizontal line, y stays ${N(y)}. Only x changes.\nStep 2: Count ${d} units left and ${d} units right of x = ${N(x)}: ${N(x)} − ${d} = ${N(x - d)} and ${N(x)} + ${d} = ${N(x + d)}.\nStep 3: Plot ${[[x - d, y], [x + d, y]].filter(p => p[0] >= -6 && p[0] <= 6).map(p => P(p[0], p[1])).join(' and ')}.\nWhy two points? Distance counts in both directions.`, { n: [[x - d, y], [x + d, y]].filter(p => p[0] >= -6 && p[0] <= 6).length, show: { pts: [[x, y, 'A']] } }); });
}

/* ---------------- Grade 7: proportional graphs ---------------- */
{ const K = '7'; let n = 0; const id = () => idf(7, ++n);
  [[2, 'Each notebook costs $2.', 'notebooks', 'cost ($)'], [3, 'A tile row grows 3 tiles every minute.', 'minutes', 'tiles'], [4, 'Each ticket costs $4.', 'tickets', 'cost ($)'], [5, 'A pump fills 5 gallons each minute.', 'minutes', 'gallons']].forEach(([k, ctx, xl, yl]) => {
    PL(K, id(), 'MA.7.AR.4.3', 2, `${ctx} Graph the proportional relationship y = ${k}x by plotting two points on its line.`, { x: [0, 5], y: [0, 5 * k], dy: k >= 4 ? k / 2 * (k === 5 ? 2 : 1) : 1, xl, yl }, { line: [k, 0], ex: [[1, k], [2, 2 * k]] },
      `Step 1: Pick easy x-values, like 1 and 2, and use y = ${k}x to find y.\nStep 2: x = 1: y = ${k} × 1 = ${k}. x = 2: y = ${k} × 2 = ${2 * k}.\nStep 3: Plot ${P(1, k)} and ${P(2, 2 * k)}. The line goes through the origin, (0, 0).\nWhy through (0, 0)? In a proportional relationship, 0 ${xl} means 0 ${yl.replace(/ \(.*/, '')}.`, { line: true }); });
  [[3, 'cups of flour', 'batches'], [6, 'miles', 'hours']].forEach(([k, yl, xl]) => {
    PL(K, id(), 'MA.7.AR.4.3', 3, `The line shows a proportional relationship between ${xl} (x) and ${yl} (y). Plot the point on the line that shows the unit rate.`, { x: [0, 5], y: [0, 5 * k], dy: k === 6 ? 2 : 1, xl, yl }, { pts: [[1, k]] },
      `Step 1: The unit rate is how much y there is for exactly 1 of x. Look at x = 1.\nStep 2: Follow x = 1 up to the line. The line reaches y = ${k} there.\nStep 3: Plot ${P(1, k)}: ${k} ${yl} per 1 of the ${xl}.\nWhy x = 1? "Per" means for one, so the unit rate is the y-value when x is 1.`, { n: 1, show: { poly: [[0, 0], [5, 5 * k]], pts: [[0, 0], [5, 5 * k]] } }); });
}

/* ---------------- Grade 8: lines and transformations ---------------- */
{ const K = '8'; let n = 0; const id = () => idf(8, ++n); const G = { x: [-6, 6], y: [-6, 6] };
  const eq = (m, b) => `y = ${m === 1 ? '' : m === -1 ? '−' : m === 0.5 ? '(1/2)' : m === -0.5 ? '−(1/2)' : N(m)}x${b ? (b < 0 ? ' − ' + -b : ' + ' + b) : ''}`;
  dedupe([[2, -3], [-1, 4], [0.5, 1], [3, 2], [-2, -1], [-0.5, -2], [1, -2], [-3, 3], [0.5, -3], [2, 1], [-1, -3], [-0.5, 2]]).forEach(([m, b]) => { const x2 = Number.isInteger(m) ? 1 : 2, y2 = m * x2 + b;
    PL(K, id(), 'MA.8.AR.3.4', Number.isInteger(m) ? 2 : 3, `Graph the line ${eq(m, b)} by plotting two points on it.`, G, { line: [m, b], ex: [[0, b], [x2, y2]] },
      `Step 1: Start with the y-intercept: when x = 0, y = ${N(b)}, so the line crosses the y-axis at ${P(0, b)}.\nStep 2: The slope is ${Number.isInteger(m) ? N(m) : (m > 0 ? '1/2' : '−1/2')}: from ${P(0, b)} go ${x2} unit${x2 > 1 ? 's' : ''} right and ${Math.abs(y2 - b)} ${y2 - b > 0 ? 'up' : 'down'}.\nStep 3: That lands on ${P(x2, y2)}. Plot ${P(0, b)} and ${P(x2, y2)}.\nWhy rise over run? Slope tells how much y changes for each step in x.`, { line: true }); });
  dedupe([[-2, 3, 5, -4], [4, -1, -6, 3], [-5, -5, 3, 6], ...more(5, () => { const x = ri(-4, 4), y = ri(-4, 4); let dx, dy; do { dx = ri(-6, 6); dy = ri(-6, 6); } while (!dx || !dy || Math.abs(x + dx) > 6 || Math.abs(y + dy) > 6); return [x, y, dx, dy]; })]).forEach(([x, y, dx, dy]) => {
    PL(K, id(), 'MA.8.GR.2.3', 2, `Point A ${P(x, y)} is translated ${Math.abs(dx)} unit${Math.abs(dx) > 1 ? "s" : ""} ${dx > 0 ? 'right' : 'left'} and ${Math.abs(dy)} unit${Math.abs(dy) > 1 ? "s" : ""} ${dy > 0 ? 'up' : 'down'}. Plot its image, A′.`, G, { pts: [[x + dx, y + dy]] },
      `Step 1: A translation slides the point. Right and left change x; up and down change y.\nStep 2: x: ${N(x)} ${dx > 0 ? '+' : '−'} ${Math.abs(dx)} = ${N(x + dx)}. y: ${N(y)} ${dy > 0 ? '+' : '−'} ${Math.abs(dy)} = ${N(y + dy)}.\nStep 3: Plot A′ at ${P(x + dx, y + dy)}.\nWhy add and subtract? Moving left or down makes a coordinate smaller; right or up makes it bigger.`, { n: 1, show: { pts: [[x, y, 'A']] } }); });
  [[[[1, 1], [4, 1], [1, 3]], 'y'], [[[-4, 2], [-1, 2], [-1, 5]], 'x'], [[[2, -1], [5, -3], [2, -5]], 'y']].forEach(([tri, ax]) => { const im = tri.map(([x, y]) => ax === 'x' ? [x, -y] : [-x, y]);
    PL(K, id(), 'MA.8.GR.2.3', 3, `Triangle ABC is reflected across the ${ax}-axis. Plot the three vertices of the image, A′B′C′.`, G, { pts: im },
      `Step 1: Reflecting across the ${ax}-axis keeps the ${ax === 'x' ? 'x' : 'y'}-coordinate and changes the sign of the ${ax === 'x' ? 'y' : 'x'}-coordinate.\nStep 2: ${tri.map((p, i) => `${'ABC'[i]} ${P(p[0], p[1])} → ${'ABC'[i]}′ ${P(im[i][0], im[i][1])}`).join('; ')}.\nStep 3: Plot all three image points.\nWhy keep one coordinate? A mirror on the ${ax}-axis moves each point straight ${ax === 'x' ? 'up or down' : 'across'}, to the same distance on the other side.`, { n: 3, show: { poly: tri, pts: tri.map((p, i) => [p[0], p[1], 'ABC'[i]]) } }); });
}

// Add to the banks and self-check.
for (const key in out){ if (!BANK[key]) continue; BANK[key].items.push(...out[key]); report.added[key] = out[key].length; }
for (const key in out) for (const it of out[key]){
  if (it.type === 'shade' && !(it.answer > 0 && it.answer <= it.parts && Number.isInteger(it.answer))) report.bad.push(it.id + ': bad shade answer');
  if (it.type === 'plot'){ const g = it.grid, inG = ([x, y]) => x >= g.x[0] && x <= g.x[1] && y >= g.y[0] && y <= g.y[1] && Number.isInteger(x) && Number.isInteger(y) && (x - g.x[0]) % (g.dx || 1) === 0 && (y - g.y[0]) % (g.dy || 1) === 0;
    const pts = it.answer.pts || it.answer.ex; if (!pts.every(inG)) report.bad.push(it.id + ': answer point off the grid');
    if (it.answer.line && !it.answer.ex.every(([x, y]) => it.answer.line[0] * x + it.answer.line[1] === y)) report.bad.push(it.id + ': example not on line');
    if (it.answer.pts && it.n !== it.answer.pts.length) report.bad.push(it.id + ': n does not match'); }
  if (/NaN|undefined|Infinity/.test(JSON.stringify(it))) report.bad.push(it.id + ': NaN/undefined in text');
}
if (report.bad.length) console.warn('m-plot.js:', report.bad);
Object.defineProperty(BANK, '_mathPlot', { value: report, enumerable: false });
}
