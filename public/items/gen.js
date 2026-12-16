/* Owlmark question generators. Each template is an original Owlmark item pattern for one Florida
   B.E.S.T. benchmark (codes and reporting categories match the hand-written banks). A seeded random
   generator fills in numbers, names and contexts, and every answer is computed, not typed, so variants
   are always correct. Seeds are fixed, so an id always means the same question (saved answers line up).
   Not copied or adapted from any released or secure test item. */
{
const BANK = window.OWL_BANK;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R; // current generator
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = a => a[Math.floor(R() * a.length)];
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const N = n => Number.isInteger(n) ? n.toLocaleString('en-US') : String(n);
const D = (x, p = 3) => String(+(+x).toFixed(p));          // decimal without trailing zeros
const $ = x => '$' + (+x).toFixed(2);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const fr = (n, d) => { const g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); if (n > d){ const w = Math.floor(n / d); return `${w} ${n - w * d}/${d}`; } return `${n}/${d}`; };
const frRaw = (n, d) => `${n}/${d}`;
const NAMES = ['Ava','Leo','Mia','Sam','Zoe','Eli','Nia','Omar','Ivy','Max','Lila','Ben','Rosa','Kai','Jada','Theo','Ana','Jay','Lucy','Dev'];
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const w99 = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
const w999 = n => { const h = Math.floor(n / 100), r = n % 100; return (h ? ONES[h] + ' hundred' + (r ? ' ' : '') : '') + (r || !h ? w99(r) : ''); };
const words = n => { const th = Math.floor(n / 1000), r = n % 1000; return (th ? w999(th) + ' thousand' + (r ? ' ' : '') : '') + (r || !th ? w999(r) : ''); };
const ORD = ['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];
const plural = (n, w) => n === 1 ? w : w + 's';

function add(g, cat, code, diff, key, count, fn){
  const b = BANK[g]; if (!b) return;
  R = rng('owl-' + g + '-' + key); count = Math.round(count * 3); const nC = 4, seen = new Set();
  for (let i = 0, tries = 0; i < count && tries < count * 25; tries++){
    const q = fn(diff); if (!q) continue;
    const sig = q.s + '|' + JSON.stringify(q.fig || '') + '|' + q.a; if (seen.has(sig)) continue;
    const id = `${g.toLowerCase()}gen-${key}-${String(i + 1).padStart(2, '0')}`;
    let it;
    if (q.entry) it = { id, cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem: q.s, answer: q.a, unit: q.u || '', why: q.w };
    else {
      const f = q.f || (x => typeof x === 'number' ? N(x) : String(x)), ans = f(q.a), ds = [];
      for (const d of q.d || []) { if (typeof d === 'number' && (d < 0 || !isFinite(d))) continue; const s = f(d); if (s !== ans && !ds.includes(s)) ds.push(s); }
      if (typeof q.a === 'number' && !q.noTop) for (let k = 1; ds.length < nC - 1 && k < 50; k++) for (const c of [q.a + k * (q.step || 1), q.a - k * (q.step || 1)]) { const s = f(c); if (c >= 0 && ds.length < nC - 1 && s !== ans && !ds.includes(s)) ds.push(s); }
      if (ds.length < nC - 1) continue;
      const choices = ds.slice(0, nC - 1), pos = Math.floor(R() * nC); choices.splice(pos, 0, ans);
      it = { id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem: q.s, choices, answer: pos, why: q.w };
    }
    const one = t => t.replace(/(^|[^\d.,])1 (thousand|hundred|ten|one)s\b/g, '$11 $2');
    it.stem = one(it.stem); it.why = one(it.why);
    if (q.fig) it.fig = q.fig; if (q.say) it.say = q.say;
    seen.add(sig); b.items.push(it); i++;
  }
}
const each = (ds, f) => ds.forEach(f);

/* ================= Kindergarten ================= */
{ const g = 'K', U = 'num', A = 'alg', G = 'geo';
  const KIND = ['apple', 'ball', 'fish', 'star'];
  each([1, 2, 3], d => add(g, U, 'MA.K.NSO.1.1', d, 'count' + d, 6, d => { const n = d === 1 ? ri(3, 7) : d === 2 ? ri(8, 13) : ri(14, 20), k = pick(KIND);
    return { s: `How many ${k === 'fish' ? 'fish' : k + 's'}?`, a: n, d: [n + 1, n - 1, n + 2], fig: { k: 'objs', n, kind: k }, w: `Touch and count each one: there are ${n}.` }; }));
  each([1, 2], d => add(g, U, 'MA.K.NSO.1.3', d, 'ord' + d, 4, d => { const k = d === 1 ? ri(0, 3) : ri(3, 8), nm = pickN(NAMES, 1)[0];
    return R() < .5 ? { s: `Which word tells the place right after ${ORD[k]}?`, a: ORD[k + 1], d: [ORD[k + 2] || ORD[k - 1], ORD[k], ORD[Math.max(0, k - 1)], ORD[k + 3] || ORD[k - 2], ORD[k - 1] || ORD[k + 4]].filter(Boolean), w: `After ${ORD[k]} comes ${ORD[k + 1]}.` }
      : { s: `${nm} is number ${k + 1} in line. Which word tells ${nm}'s place?`, a: ORD[k], d: [ORD[k + 1], ORD[k - 1], ORD[k + 2], ORD[k - 2], ORD[k + 3]].filter(Boolean), w: `Place number ${k + 1} is called ${ORD[k]}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.K.NSO.1.4', d, 'cmp' + d, 6, d => { const top = d === 1 ? 10 : 20, lo3 = ri(10, 17), ns = []; while (ns.length < 4){ const x = d === 3 ? ri(lo3, lo3 + 3) : ri(1, top); if (!ns.includes(x)) ns.push(x); }
    const big = R() < .5, a = big ? Math.max(...ns) : Math.min(...ns);
    return { s: `Which number is ${big ? 'greatest' : 'least'}?`, a, d: ns.filter(x => x !== a), noTop: true, w: `${a} is ${big ? 'more' : 'less'} than the other numbers. ${big ? 'It comes later' : 'It comes earlier'} when you count.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.K.NSO.2.1', d, 'seq' + d, 6, d => {
    if (d === 2 && R() < .5){ const t = ri(1, 8) * 10; return { s: `Count by tens: ${t}, ${t + 10}, ${t + 20}, ... What comes next?`, a: t + 30, d: [t + 21, t + 40], w: `Counting by tens adds one ten each time: ${t + 20}, then ${t + 30}.` }; }
    const s = d === 1 ? ri(1, 16) : d === 2 ? ri(20, 95) : ri(2, 9) * 10 - 3;
    return { s: `What number comes next? ${s}, ${s + 1}, ${s + 2}, ...`, a: s + 3, d: [s + 4, s + 2, s + 13], w: `Count on by ones: after ${s + 2} comes ${s + 3}.` }; }));
  each([1, 2], d => add(g, U, 'MA.K.NSO.2.2', d, 'teen' + d, 5, d => { const o = ri(0, 9), n = 10 + o;
    return d === 1 ? { s: 'The long block is a ten. The small blocks are ones. What number do the blocks show?', a: n, d: [o, n + 1, 10 + o + 10], fig: { k: 'blocks', t: 1, o }, w: `1 ten and ${o} ones is ${n}.` }
      : { s: `Which number is the same as 1 ten and ${o} ${plural(o, 'one')}?`, a: n, d: [o + 1 + 9 === n ? n + 1 : o + 1, Number('1' + o + '0') > 100 ? n + 2 : n - 1, 100 + o], w: `1 ten is 10. 10 and ${o} more is ${n}.` }; }));
  each([1, 2], d => add(g, U, 'MA.K.NSO.2.3', d, 'line' + d, 5, d => { const a = d === 1 ? ri(1, 8) : ri(9, 18);
    const t = ri(0, 2); return t === 0 ? { s: `Which number is between ${a} and ${a + 2} on a number line?`, a: a + 1, d: [a + 3, a - 1], w: `${a}, ${a + 1}, ${a + 2}: ${a + 1} is in between.` }
      : t === 1 ? { s: `On a number line, which number is just before ${a + 1}?`, a, d: [a + 2, a - 1], w: `Just before means one less. One less than ${a + 1} is ${a}.` }
      : { s: `On a number line, which number is just after ${a}?`, a: a + 1, d: [a - 1, a + 2], w: `Just after means one more. One more than ${a} is ${a + 1}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.K.NSO.3.2', d, 'fact' + d, 7, d => { if (d < 3){ const a = ri(0, d === 1 ? 4 : 7), b2 = ri(d === 1 ? 0 : 1, (d === 1 ? 5 : 10) - a);
      return { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: a + b2, d: [a + b2 + 1, a + b2 - 1, Math.abs(a - b2)], w: `Start at ${a} and count on ${b2}: ${a + b2}.` }; }
    const a = ri(4, 10), b2 = ri(1, a); return { s: `${a} − ${b2} = ?`, say: `${a} minus ${b2} equals what?`, a: a - b2, d: [a - b2 + 1, a + b2, a - b2 - 1], w: `Start at ${a} and count back ${b2}: ${a - b2}.` }; }));
  each([1, 2], d => add(g, A, 'MA.K.AR.1.1', d, 'ten' + d, 5, d => { const a = ri(1, 9);
    return d === 1 ? { s: `What number goes with ${a} to make 10?`, a: 10 - a, d: [11 - a, 9 - a, a], w: `${a} and ${10 - a} make 10.` } : { s: `${a} + ? = 10`, say: `${a} plus what number equals 10?`, a: 10 - a, d: [11 - a, 9 - a, a], w: `Count on from ${a} to 10. That is ${10 - a} more.` }; }));
  each([2, 3], d => add(g, A, 'MA.K.AR.1.2', d, 'decomp' + d, 5, d => { const n = d === 2 ? ri(4, 7) : ri(7, 10), a = ri(1, n - 1), x = ri(1, n - 1);
    return { s: `Which two numbers make ${n}?`, a: `${a} and ${n - a}`, d: [`${x} and ${n - x + 1}`, `${x === 1 ? 2 : x - 1} and ${n - x - 1 > 0 ? n - x - 1 : n}`, `${n} and ${n}`], w: `${a} and ${n - a} together make ${n}.` }; }));
  const KT = [['balloons','gets','more'],['crayons','finds','more'],['shells','picks up','more'],['blocks','gets','more']];
  each([1, 2, 3], d => add(g, A, 'MA.K.AR.1.3', d, 'word' + d, 7, d => { const nm = pick(NAMES), [th] = pick(KT);
    if (d === 3 || (d === 2 && R() < .5)){ const a = ri(5, 10), b2 = ri(1, a - 1); return { s: `${nm} has ${a} ${th}. ${nm} gives ${b2} away. How many ${th} are left?`, a: a - b2, d: [a + b2, a - b2 + 1], w: `${a} take away ${b2} is ${a - b2}.` }; }
    const a = ri(1, 5), b2 = ri(1, (d === 1 ? 6 : 10) - a); return { s: `${nm} has ${a} ${th}. ${nm} gets ${b2} more. How many ${th} does ${nm} have now?`, a: a + b2, d: [a + b2 + 1, Math.abs(a - b2), a + b2 - 1], w: `${a} and ${b2} more is ${a + b2}.` }; }));
  each([2, 3], d => add(g, A, 'MA.K.AR.2.1', d, 'true' + d, 4, d => { const a = ri(1, 5), b2 = ri(1, 5), s = a + b2;
    return d === 2 ? { s: 'Which one is true?', a: `${a} + ${b2} = ${s}`, d: [`${a} + ${b2} = ${s + 1}`, `${a} + ${b2} = ${s - 1}`, `${a} + ${b2} = ${s + 2}`], w: `${a} and ${b2} more is ${s}, so ${a} + ${b2} = ${s} is true.` }
      : { s: 'Which one is true?', a: `${s} − ${b2} = ${a}`, d: [`${s} − ${b2} = ${a + 1}`, `${s} − ${b2} = ${s}`, `${s} − ${b2} = ${a + 2}`], w: `${s} take away ${b2} leaves ${a}.` }; }));
  const SH = { triangle: [3, 3], square: [4, 4], rectangle: [4, 4], hexagon: [6, 6], circle: [0, 0] };
  each([1, 2], d => add(g, G, 'MA.K.GR.1.1', d, 'shape' + d, 5, d => { const list = pickN(d === 1 ? ['triangle','square','circle','rectangle'] : ['triangle','square','circle','rectangle','hexagon'], 4), t = pick(list);
    return { s: `Which shape is a ${t}?`, a: 'Shape ' + String.fromCharCode(65 + list.indexOf(t)), d: list.filter(x => x !== t).map(x => 'Shape ' + String.fromCharCode(65 + list.indexOf(x))), fig: { k: 'shapes', list }, noTop: true,
      w: { triangle: 'A triangle has 3 straight sides and 3 corners.', square: 'A square has 4 equal sides and 4 square corners.', circle: 'A circle is round with no corners.', rectangle: 'A rectangle has 4 sides and 4 square corners.', hexagon: 'A hexagon has 6 sides.' }[t] }; }));
  each([1, 2], d => add(g, G, 'MA.K.GR.1.2', d, 'sides' + d, 4, d => { const t = pick(d === 1 ? ['triangle','square'] : ['rectangle','hexagon','triangle']), part = pick(['sides','corners']), n = SH[t][0];
    return { s: `How many ${part} does a ${t} have?`, a: n, d: [n + 1, n - 1, n + 2], w: `A ${t} has ${n} ${part}.` }; }));
  const LEN = ['crayon','pencil','marker','spoon','ribbon','stick','straw','rope'];
  each([1, 2], d => add(g, G, 'MA.K.M.1.2', d, 'len' + d, 5, d => { const [x, y] = pickN(LEN, 2), a = ri(2, 9); let b2 = ri(2, 9); if (b2 === a) b2 = a + 1; const long = R() < .5;
    const ans = (long ? a > b2 : a < b2) ? x : y;
    return { s: `A ${x} is ${a} inches long. A ${y} is ${b2} inches long. Which is ${long ? 'longer' : 'shorter'}?`, a: `the ${ans}`, d: [`the ${ans === x ? y : x}`, 'They are the same', 'You cannot tell'], w: `${a} inches and ${b2} inches: the ${ans} is ${long ? 'longer' : 'shorter'} because ${long ? Math.max(a, b2) : Math.min(a, b2)} is ${long ? 'more' : 'less'}.` }; }));
  const FRU = [['Apples','Grapes','Pears','Plums'],['Dogs','Cats','Fish','Birds'],['Red','Blue','Green','Yellow'],['Rain','Sun','Snow','Wind']];
  each([1, 2], d => add(g, G, 'MA.K.DP.1.1', d, 'data' + d, 5, d => { const names = pick(FRU), v = pickN([1,2,3,4,5,6,7], 4), rows = names.map((n, i) => [n, v[i]]);
    if (d === 1){ const i = v.indexOf(Math.max(...v)); return { s: 'Kids voted for their favorite. Which one got the most votes?', a: names[i], d: names.filter((_, j) => j !== i), fig: { k: 'picto', rows, per: 1, unit: 'votes', title: 'Our votes' }, noTop: true, w: `${names[i]} has the most stars: ${v[i]}.` }; }
    const [i, j] = v[0] > v[1] ? [0, 1] : [1, 0]; return { s: `How many more votes did ${names[i]} get than ${names[j]}?`, a: v[i] - v[j], d: [v[i] + v[j], v[i], v[j]], fig: { k: 'picto', rows, per: 1, unit: 'votes', title: 'Our votes' }, w: `${names[i]} has ${v[i]} and ${names[j]} has ${v[j]}. ${v[i]} − ${v[j]} = ${v[i] - v[j]}.` }; }));
}

/* ================= Grade 1 ================= */
{ const g = '1', U = 'num', A = 'alg', G = 'geo';
  each([1, 2, 3], d => add(g, U, 'MA.1.NSO.1.1', d, 'skip' + d, 6, d => { const by = d === 1 ? 10 : d === 2 ? 5 : pick([1, 10]), s = d === 3 ? ri(90, 112) : ri(1, by === 10 ? 8 : 18) * by;
    return { s: by === 1 ? `What number comes next? ${s}, ${s + 1}, ${s + 2}, ...` : `Count by ${by}s: ${s}, ${s + by}, ${s + 2 * by}, ... What comes next?`, a: s + 3 * by, d: [s + 3 * by + 1, s + 2 * by + 1, s + 4 * by], w: `Add ${by} more: ${s + 2 * by} + ${by} = ${s + 3 * by}.` }; }));
  each([1, 2], d => add(g, U, 'MA.1.NSO.1.2', d, 'expand' + d, 5, d => { const t = ri(1, 9), o = ri(d === 1 ? 0 : 1, 9), n = t * 10 + o;
    return { s: `Which shows ${n} in expanded form?`, a: `${t * 10} + ${o}`, d: [`${t} + ${o}`, `${o * 10} + ${t}`, `${t * 10} + ${o + 1}`].filter(x => x !== `${t * 10} + ${o}`), w: `${n} is ${t} tens and ${o} ones: ${t * 10} + ${o}.` }; }));
  each([1, 2], d => add(g, U, 'MA.1.NSO.1.3', d, 'blocks' + d, 5, d => { const t = ri(1, d === 1 ? 5 : 9), o = ri(0, 9), n = t * 10 + o;
    return { s: 'Each long block is a ten. Each small block is a one. What number do the blocks show?', a: n, d: [o * 10 + t, n + 10, n + 1], fig: { k: 'blocks', t, o }, w: `${t} tens and ${o} ones is ${n}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.1.NSO.1.4', d, 'cmp' + d, 6, d => { let a = ri(10, 99), b2 = d === 3 ? Number(String(a).split('').reverse().join('')) : ri(10, 99); if (b2 === a || b2 < 10) b2 = a + ri(1, 9); if (b2 > 120) b2 = a - 3;
    if (d === 1){ const big = R() < .5, ns = [a, b2]; while (ns.length < 4){ const x = ri(10, 99); if (!ns.includes(x)) ns.push(x); } const ans = big ? Math.max(...ns) : Math.min(...ns); return { s: `Which number is ${big ? 'greatest' : 'least'}?`, a: ans, d: ns.filter(x => x !== ans), noTop: true, w: `Compare the tens first, then the ones. ${ans} is the ${big ? 'greatest' : 'least'}.` }; }
    const sym = a > b2 ? '>' : '<', opp = sym === '>' ? '<' : '>'; return { s: 'Which one is true?', a: `${a} ${sym} ${b2}`, d: [`${a} ${opp} ${b2}`, `${a} = ${b2}`, `${b2} ${sym} ${a}`], w: `${a} is ${a > b2 ? 'greater' : 'less'} than ${b2}, so use ${sym}.` }; }));
  each([1, 2], d => add(g, U, 'MA.1.NSO.2.1', d, 'f10' + d, 5, d => { const a = ri(1, 9), b2 = ri(1, 10 - a);
    return d === 1 ? { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: a + b2, d: [a + b2 + 1, a + b2 - 1], w: `${a} + ${b2} = ${a + b2}.` } : { s: `${a + b2} − ${b2} = ?`, say: `${a + b2} minus ${b2} equals what?`, a, d: [a + 1, a + b2 + b2 > 20 ? a - 1 : a + b2 + b2], w: `${a} + ${b2} = ${a + b2}, so ${a + b2} − ${b2} = ${a}.` }; }));
  each([2, 3], d => add(g, U, 'MA.1.NSO.2.2', d, 'f20' + d, 6, d => { const a = ri(5, 9), b2 = ri(10 - a + 1, 9), s = a + b2;
    return d === 2 ? { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: s, d: [s + 1, s - 1, s - 10], w: `Make a ten: ${a} + ${10 - a} = 10, then ${b2 - (10 - a)} more is ${s}.` } : { s: `${s} − ${b2} = ?`, say: `${s} minus ${b2} equals what?`, a, d: [a + 1, a - 1], w: `Think addition: ${b2} + ${a} = ${s}, so ${s} − ${b2} = ${a}.` }; }));
  each([1, 2], d => add(g, U, 'MA.1.NSO.2.3', d, 'more' + d, 6, d => { const n = ri(d === 1 ? 11 : 21, d === 1 ? 59 : 98), k = pick([[10, 'more'], [10, 'less'], [1, 'more'], [1, 'less']]), a = k[1] === 'more' ? n + k[0] : n - k[0];
    return { s: `What number is ${k[0]} ${k[1]} than ${n}?`, a, d: [k[0] === 10 ? (k[1] === 'more' ? n + 1 : n - 1) : (k[1] === 'more' ? n + 10 : n - 10), k[1] === 'more' ? n - k[0] : n + k[0]], w: `${k[0]} ${k[1]} changes the ${k[0] === 10 ? 'tens' : 'ones'} digit: ${a}.` }; }));
  each([2, 3], d => add(g, U, 'MA.1.NSO.2.4', d, 'add2' + d, 6, d => { const a = ri(11, 79), b2 = d === 2 ? ri(1, 2) * 10 : ri(2, 9), s = a + b2; if (s > 99) return null;
    return { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: s, d: [d === 2 ? a + b2 / 10 : s - 10, s + 10, s + 1], w: d === 2 ? `Add tens: ${Math.floor(a / 10)} tens + ${b2 / 10} ${plural(b2 / 10, 'ten')}, keep ${a % 10} ones: ${s}.` : `${a} + ${b2}: ${a % 10} + ${b2} = ${a % 10 + b2}, so the total is ${s}.` }; }));
  each([2, 3], d => add(g, U, 'MA.1.NSO.2.5', d, 'sub2' + d, 5, d => { if (d === 2){ const a = ri(3, 9) * 10, b2 = ri(1, a / 10 - 1) * 10; return { s: `${a} − ${b2} = ?`, say: `${a} minus ${b2} equals what?`, a: a - b2, d: [a + b2, a - b2 + 10], w: `${a / 10} tens − ${b2 / 10} ${plural(b2 / 10, 'ten')} = ${(a - b2) / 10} ${plural((a - b2) / 10, 'ten')} = ${a - b2}.` }; }
    const t = ri(2, 9), o = ri(3, 9), b2 = ri(1, o), a = t * 10 + o; return { s: `${a} − ${b2} = ?`, say: `${a} minus ${b2} equals what?`, a: a - b2, d: [a - b2 - 10, a - b2 + 1, a + b2], w: `${o} − ${b2} = ${o - b2}, so ${a} − ${b2} = ${a - b2}.` }; }));
  each([1, 2], d => add(g, U, 'MA.1.FR.1.1', d, 'part' + d, 4, d => { const p = pick([2, 4]), th = pick(['sandwich', 'pizza', 'cracker', 'paper', 'pancake', 'brownie']);
    return { s: `A ${th} is cut into ${p} equal parts. What is each part called?`, a: p === 2 ? 'a half' : 'a fourth', d: [p === 2 ? 'a fourth' : 'a half', 'a whole', 'a third'], w: `${p} equal parts are ${p === 2 ? 'halves' : 'fourths'}. Each part is ${p === 2 ? 'a half' : 'a fourth'}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.1.AR.1.1', d, 'three' + d, 5, d => { const a = ri(1, 9), b2 = ri(1, 9), c = d === 1 ? 10 - a : ri(1, 9), s = a + b2 + c; if (s > 20) return null;
    return { s: `${a} + ${b2} + ${c} = ?`, say: `${a} plus ${b2} plus ${c} equals what?`, a: s, d: [s + 1, s - 1, a + b2], w: `Add two numbers first, then the third: ${a} + ${b2} + ${c} = ${s}.` }; }));
  const T1 = [['stickers', 'gets'], ['marbles', 'finds'], ['cards', 'gets'], ['beads', 'buys']];
  each([1, 2, 3], d => add(g, A, 'MA.1.AR.1.2', d, 'word' + d, 7, d => { const nm = pick(NAMES), [th, v] = pick(T1);
    if (d === 1){ const a = ri(3, 10), b2 = ri(2, 20 - a); if (a + b2 > 20) return null; return { s: `${nm} has ${a} ${th}. ${nm} ${v} ${b2} more. How many ${th} does ${nm} have now?`, a: a + b2, d: [a + b2 - 1, Math.abs(b2 - a), a + b2 + 1], w: `${a} + ${b2} = ${a + b2}.` }; }
    if (d === 2){ const a = ri(11, 20), b2 = ri(2, a - 3); return { s: `There were ${a} ${th}. ${nm} gave away ${b2}. How many ${th} are left?`, a: a - b2, d: [a + b2 > 20 ? a - b2 + 1 : a + b2, a - b2 - 1], w: `${a} − ${b2} = ${a - b2}.` }; }
    const a = ri(4, 9), c = ri(11, 18); if (c - a < 2) return null; return { s: `${nm} had ${a} ${th}. ${nm} got some more. Now ${nm} has ${c}. How many did ${nm} get?`, a: c - a, d: [c + a > 20 ? c - a + 1 : c + a, c - a - 1], w: `Count up from ${a} to ${c}: ${c - a}. Check: ${a} + ${c - a} = ${c}.` }; }));
  each([2, 3], d => add(g, A, 'MA.1.AR.2.2', d, 'true' + d, 5, d => { const a = ri(2, 9), b2 = ri(2, 9), s = a + b2, c = ri(1, s - 1);
    return d === 2 ? { s: 'Which one is true?', a: `${s} = ${a} + ${b2}`, d: [`${s + 1} = ${a} + ${b2}`, `${s} = ${a} + ${b2 + 2}`, `${s - 1} = ${a} + ${b2}`], w: `${a} + ${b2} is ${s}, so both sides are equal.` }
      : { s: 'Which one is true?', a: `${a} + ${b2} = ${c} + ${s - c}`, d: [`${a} + ${b2} = ${c} + ${s - c + 1}`, `${a} + ${b2} = ${s + c}`, `${a} + ${b2} = ${c + 1} + ${s - c + 1}`], w: `Both sides equal ${s}.` }; }));
  each([2, 3], d => add(g, A, 'MA.1.AR.2.3', d, 'unk' + d, 6, d => { const a = ri(2, 9), b2 = ri(2, 9), s = a + b2; const t = d === 2 ? 0 : ri(1, 2);
    const st = t === 0 ? `? + ${b2} = ${s}` : t === 1 ? `${s} − ? = ${a}` : `${a} + ? = ${s}`, ans = t === 0 ? a : t === 1 ? b2 : b2;
    return { s: st, say: st.replace('?', 'what number').replace('+', 'plus').replace('−', 'minus').replace('=', 'equals'), a: ans, d: [s, ans + 1, ans - 1], w: `${a} + ${b2} = ${s}, so the missing number is ${ans}.` }; }));
  each([1, 2], d => add(g, G, 'MA.1.M.2.1', d, 'clock' + d, 6, d => { const h = ri(1, 12), m = d === 1 ? 0 : 30;
    return { s: 'What time does the clock show?', a: `${h}:${m ? '30' : '00'}`, d: [`${h % 12 + 1}:${m ? '30' : '00'}`, `${h}:${m ? '00' : '30'}`, `12:${String(h * 5 % 60).padStart(2, '0')}`, `${(h + 10) % 12 + 1}:${m ? '30' : '00'}`, `6:${String(h * 5 % 60).padStart(2, '0')}`], fig: { k: 'clock', h, m }, w: m ? `The hour hand is halfway past ${h}, and the minute hand points to 6: ${h}:30.` : `The minute hand points to 12 and the hour hand points to ${h}: ${h}:00.` }; }));
  const CN = { p: ['penny', 1], n: ['nickel', 5], d: ['dime', 10], q: ['quarter', 25] };
  each([1], d => add(g, G, 'MA.1.M.2.2', d, 'coin' + d, 4, () => { const k = pick(['p', 'n', 'd']);
    return { s: `Which coin is worth ${CN[k][1]} ${plural(CN[k][1], 'cent')}?`, a: CN[k][0], d: ['p', 'n', 'd', 'q'].filter(x => x !== k).map(x => CN[x][0]), w: `A ${CN[k][0]} is worth ${CN[k][1]}¢.` }; }));
  each([2, 3], d => add(g, G, 'MA.1.M.2.3', d, 'money' + d, 6, d => { const list = []; const nd = ri(0, d === 2 ? 2 : 4), nn = ri(0, 3), np = ri(1, 4); for (let i = 0; i < nd; i++) list.push('d'); for (let i = 0; i < nn; i++) list.push('n'); for (let i = 0; i < np; i++) list.push('p');
    const v = nd * 10 + nn * 5 + np; return { s: 'How much money is shown?', a: v, f: x => x + '¢', d: [nd + nn + np, v + 5, v - 1], fig: { k: 'coins', list }, w: `Count dimes by 10s, nickels by 5s, then pennies by 1s: ${v}¢.` }; }));
  each([1, 2], d => add(g, G, 'MA.1.GR.1.1', d, 'shape' + d, 4, d => { const t = pick(d === 1 ? [['triangle', 3], ['square', 4], ['rectangle', 4]] : [['hexagon', 6], ['pentagon', 5], ['trapezoid', 4], ['rhombus', 4]]);
    return R() < .5 ? { s: `How many sides does a ${t[0]} have?`, a: t[1], d: [t[1] + 1, t[1] - 1], w: `A ${t[0]} has ${t[1]} sides.` } : { s: `How many corners (vertices) does a ${t[0]} have?`, a: t[1], d: [t[1] + 1, t[1] - 1], w: `A ${t[0]} has ${t[1]} vertices, the same as its number of sides.` }; }));
  const PETS = [['Dogs','Cats','Fish'],['Cars','Bikes','Buses'],['Apples','Bananas','Grapes']];
  each([2, 3], d => add(g, G, 'MA.1.DP.1.2', d, 'data' + d, 6, d => { const names = pick(PETS), v = pickN([2,3,4,5,6,7,8,9], 3), rows = names.map((n, i) => [n, v[i]]), fig = { k: 'picto', rows, per: 1, unit: 'votes', title: 'Class vote' };
    if (d === 2){ const [i, j] = pickN([0, 1, 2], 2); return { s: `Each picture stands for 1 vote. How many votes did ${names[i]} and ${names[j]} get in all?`, a: v[i] + v[j], d: [v[i], v[i] + v[j] + 1, Math.abs(v[i] - v[j])], fig, w: `${v[i]} + ${v[j]} = ${v[i] + v[j]}.` }; }
    const [i, j] = v[0] > v[2] ? [0, 2] : [2, 0]; return { s: `How many more votes did ${names[i]} get than ${names[j]}?`, a: v[i] - v[j], d: [v[i] + v[j], v[i]], fig, w: `${v[i]} − ${v[j]} = ${v[i] - v[j]}.` }; }));
}

/* ================= Grade 2 ================= */
{ const g = '2', U = 'num', A = 'alg', G = 'geo';
  each([1, 2, 3], d => add(g, U, 'MA.2.NSO.1.1', d, 'words' + d, 5, d => { const n = d === 1 ? ri(1, 9) * 100 + ri(1, 9) * 10 : d === 2 ? ri(101, 999) : ri(1, 9) * 100 + ri(1, 9);
    if (R() < .5) return { s: `Which number is ${words(n)}?`, a: n, d: [Number(String(n).split('').reverse().join('')) || n + 10, n + 10, Math.floor(n / 100) * 10 + n % 10], w: `${words(n)} is ${Math.floor(n / 100)} hundreds, ${Math.floor(n / 10) % 10} tens and ${n % 10} ones: ${n}.` };
    const t = Math.floor(n / 100) * 100 + n % 10 * 10 + Math.floor(n / 10) % 10; return { s: `Which shows ${n} in word form?`, a: words(n), d: [words(n + 10), words(t === n ? n + 1 : t), words(n - 100 > 0 ? n - 100 : n + 100)], w: `${n} is read as ${words(n)}.` }; }));
  each([2, 3], d => add(g, U, 'MA.2.NSO.1.2', d, 'regroup' + d, 5, d => { const h = ri(1, 7), t = d === 2 ? ri(0, 9) : ri(10, 19), o = ri(0, 9), n = h * 100 + t * 10 + o;
    return { s: `Which number is the same as ${h} hundreds, ${t} tens and ${o} ones?`, a: n, d: [Number(`${h}${t}${o}`), n + 100, n - 10], w: `${h} hundreds = ${h * 100}, ${t} tens = ${t * 10}, ${o} ones = ${o}. ${h * 100} + ${t * 10} + ${o} = ${n}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.2.NSO.1.3', d, 'order' + d, 5, d => { const base = ri(1, 8) * 100, ns = []; while (ns.length < 3){ const x = d === 3 ? base + ri(0, 99) : ri(100, 999); if (!ns.includes(x)) ns.push(x); }
    const big = R() < .5, a = big ? Math.max(...ns) : Math.min(...ns), other = Number(String(a).split('').reverse().join(''));
    return { s: `Which number is ${big ? 'greatest' : 'least'}?`, a, d: [...ns.filter(x => x !== a), other !== a && other >= 100 ? other : a + (big ? -11 : 11)], noTop: true, w: `Compare hundreds first, then tens, then ones. ${N(a)} is the ${big ? 'greatest' : 'least'}.` }; }));
  each([1, 2], d => add(g, U, 'MA.2.NSO.1.4', d, 'round' + d, 5, d => { const n = d === 1 ? ri(11, 99) : ri(101, 999); if (n % 10 === 5 && d === 1) return null; const r = Math.round(n / 10) * 10;
    return { s: `Round ${n} to the nearest ten.`, a: r, d: [r === Math.floor(n / 10) * 10 ? r + 10 : r - 10, Math.round(n / 100) * 100 === r ? r + 100 : Math.round(n / 100) * 100, n], w: `The ones digit is ${n % 10}, so round ${n % 10 >= 5 ? 'up' : 'down'} to ${r}.` }; }));
  each([1, 2], d => add(g, U, 'MA.2.NSO.2.1', d, 'fact' + d, 5, d => { const a = ri(3, 9), b2 = ri(3, 9), s = a + b2;
    return d === 1 ? { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: s, d: [s + 1, s - 1, s + 10], w: `${a} + ${b2} = ${s}.` } : { s: `${s} − ${a} = ?`, say: `${s} minus ${a} equals what?`, a: b2, d: [b2 + 1, b2 - 1, s + a > 20 ? b2 + 2 : s + a], w: `${a} + ${b2} = ${s}, so ${s} − ${a} = ${b2}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.2.NSO.2.2', d, 'more' + d, 5, d => { const n = ri(110, 880), k = d === 1 ? [10, pick(['more', 'less'])] : d === 2 ? [100, pick(['more', 'less'])] : [pick([10, 100]), 'less'], m = d === 3 ? ri(100, 9) * 0 + ri(1, 8) * 100 + ri(0, 9) : n;
    const a = k[1] === 'more' ? m + k[0] : m - k[0]; if (a < 0) return null;
    return { s: `What number is ${k[0]} ${k[1]} than ${m}?`, a, d: [k[1] === 'more' ? m + (k[0] === 10 ? 100 : 10) : m - (k[0] === 10 ? 100 : 10), k[1] === 'more' ? m - k[0] : m + k[0], k[1] === 'more' ? m + 1 : m - 1], w: `${k[0]} ${k[1]} changes the ${k[0] === 10 ? 'tens' : 'hundreds'} digit: ${a}.` }; }));
  each([1, 2, 3], d => add(g, U, 'MA.2.NSO.2.3', d, 'add2' + d, 6, d => { const sub = R() < .5;
    if (!sub){ const a = ri(12, 60), b2 = ri(11, 39), s = a + b2; if (d === 1 && (a % 10 + b2 % 10 >= 10)) return null; if (d > 1 && a % 10 + b2 % 10 < 10) return null; if (s > 100) return null;
      return { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: s, d: [s - 10, s + 10, s + 1], w: `Add tens: ${Math.floor(a / 10) * 10 + Math.floor(b2 / 10) * 10}. Add ones: ${a % 10 + b2 % 10}. Total: ${s}.` }; }
    const a = ri(40, 99), b2 = ri(11, a - 10); if (d === 1 && a % 10 < b2 % 10) return null; if (d > 1 && a % 10 >= b2 % 10) return null;
    const bad = Math.abs(Math.floor(a / 10) - Math.floor(b2 / 10)) * 10 + Math.abs(a % 10 - b2 % 10);
    return { s: `${a} − ${b2} = ?`, say: `${a} minus ${b2} equals what?`, a: a - b2, d: [bad, a - b2 + 10, a - b2 - 1], w: `${a} − ${b2} = ${a - b2}. Check: ${a - b2} + ${b2} = ${a}.` }; }));
  each([2, 3], d => add(g, U, 'MA.2.NSO.2.4', d, 'add3' + d, 5, d => { const a = ri(1, 6) * 100 + (d === 3 ? ri(1, 9) * 10 : 0), b2 = ri(1, 3) * 100 + ri(1, 9) * 10, sub = R() < .4;
    if (sub){ const big = a + b2; return { s: `${big} − ${b2} = ?`, say: `${big} minus ${b2} equals what?`, a, d: [a + 100, a - 10, big + b2 > 999 ? a + 10 : big + b2], w: `${b2} + ${a} = ${big}, so ${big} − ${b2} = ${a}.` }; }
    if (a + b2 > 999) return null; return { s: `${a} + ${b2} = ?`, say: `${a} plus ${b2} equals what?`, a: a + b2, d: [a + b2 + 100, a + b2 - 10, a + b2 + 10], w: `Add hundreds, then tens: ${a} + ${b2} = ${a + b2}.` }; }));
  each([1, 2], d => add(g, U, 'MA.2.FR.1.1', d, 'part' + d, 4, d => { const p = pick([2, 3, 4]), nm = { 2: ['halves', 'a half'], 3: ['thirds', 'a third'], 4: ['fourths', 'a fourth'] }, th = pick(['pie', 'rectangle', 'circle', 'pizza', 'garden']);
    return { s: `A ${th} is cut into ${p} equal parts. What is each part called?`, a: nm[p][1], d: [2, 3, 4].filter(x => x !== p).map(x => nm[x][1]).concat(['a whole']), w: `${p} equal parts are called ${nm[p][0]}.` }; }));
  each([2, 3], d => add(g, A, 'MA.2.AR.1.1', d, 'word' + d, 7, d => { const nm = pick(NAMES), th = pick(['cards', 'stickers', 'beads', 'stamps', 'marbles']);
    if (d === 2){ const a = ri(15, 60), b2 = ri(11, 39); if (a + b2 > 100) return null; return { s: `${nm} has ${a} ${th}. ${nm} gets ${b2} more. How many ${th} does ${nm} have now?`, a: a + b2, d: [a + b2 - 10, Math.abs(a - b2), a + b2 + 1], w: `${a} + ${b2} = ${a + b2}.` }; }
    const a = ri(40, 90), b2 = ri(10, 30), c = ri(5, 20); if (a - b2 + c > 100) return null; return { s: `${nm} had ${a} ${th}, gave away ${b2}, then got ${c} more. How many ${th} does ${nm} have now?`, a: a - b2 + c, d: [a + b2 + c > 100 ? a - b2 - c : a + b2 + c, a - b2, a - b2 - c], w: `${a} − ${b2} = ${a - b2}. ${a - b2} + ${c} = ${a - b2 + c}.` }; }));
  each([2, 3], d => add(g, A, 'MA.2.AR.2.2', d, 'unk' + d, 6, d => { const a = ri(12, 60), b2 = ri(11, 39), s = a + b2; if (s > 100) return null; const t = d === 2 ? 0 : ri(1, 2);
    const st = t === 0 ? `${a} + ? = ${s}` : t === 1 ? `? − ${b2} = ${a}` : `${s} − ? = ${a}`, ans = t === 1 ? s : b2;
    return { s: st, say: st.replace('?', 'what number').replace('+', 'plus').replace('−', 'minus').replace('=', 'equals'), a: ans, d: [t === 1 ? a - b2 > 0 ? a - b2 : ans + 10 : s + a > 100 ? ans + 10 : s + a, ans + 10, ans - 1], w: `${a} + ${b2} = ${s}, so the missing number is ${ans}.` }; }));
  each([1, 2], d => add(g, A, 'MA.2.AR.3.1', d, 'even' + d, 5, d => { const ev = R() < .5, ns = []; while (ns.length < 4){ const x = ri(d === 1 ? 2 : 11, d === 1 ? 20 : 99); if (!ns.includes(x)) ns.push(x); }
    const a = ns.find(x => (x % 2 === 0) === ev) ?? (ev ? ns[0] - ns[0] % 2 : ns[0] | 1), ds = ns.filter(x => (x % 2 === 0) !== ev).slice(0, 3); while (ds.length < 3) ds.push((ds.length ? ds[ds.length - 1] : a) + 2 * (ds.length + 1) + (ev ? (a % 2 ? 0 : 1) : (a % 2 ? 1 : 0)));
    return { s: `Which number is ${ev ? 'even' : 'odd'}?`, a, d: ds.filter(x => (x % 2 === 0) !== ev), w: `${a} ends in ${a % 10}, so it ${ev ? 'can be split into two equal groups. It is even' : 'has one left over when split into pairs. It is odd'}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.2.AR.3.2', d, 'array' + d, 6, d => { const r = ri(2, 5), c = ri(2, 5), th = pick(['chairs', 'desks', 'plants', 'cupcakes', 'tiles']);
    if (d === 3) return { s: `Which shows ${r} groups of ${c}?`, a: Array(r).fill(c).join(' + '), d: [Array(c).fill(r + 1).join(' + '), `${r} + ${c}`, Array(r).fill(c + 1).join(' + ')].filter(x => x !== Array(r).fill(c).join(' + ')), w: `${r} groups of ${c} means adding ${c} a total of ${r} times.` };
    return { s: `There are ${r} rows of ${th} with ${c} ${th} in each row. How many ${th} are there?`, a: r * c, d: [r + c, r * c + c, r * c - 1], w: `Add ${c} for each row: ${Array(r).fill(c).join(' + ')} = ${r * c}.` }; }));
  each([1, 2], d => add(g, G, 'MA.2.M.1.2', d, 'diff' + d, 5, d => { const [x, y] = pickN(d === 1 ? ['pencil', 'crayon', 'ribbon', 'book', 'shoe', 'leaf'] : ['table', 'rug', 'board', 'desk', 'bench', 'shelf'], 2), u = pick(['centimeters', 'inches']), a = ri(d === 1 ? 6 : 20, d === 1 ? 20 : 60); const b2 = ri(3, a - 2);
    return { s: `A ${x} is ${a} ${u} long. A ${y} is ${b2} ${u} long. How much longer is the ${x}?`, a: a - b2, f: v => `${v} ${u}`, d: [a + b2, a - b2 + 1, a], w: `${a} − ${b2} = ${a - b2} ${u}.` }; }));
  each([2, 3], d => add(g, G, 'MA.2.M.1.3', d, 'lenw' + d, 5, d => { const nm = pick(NAMES), u = pick(['yards', 'feet', 'meters']), a = ri(20, 60), b2 = ri(11, 39);
    if (d === 2 && a + b2 <= 100) return { s: `${nm} walks ${a} ${u}, then ${b2} more ${u}. How far does ${nm} walk in all?`, a: a + b2, f: v => `${v} ${u}`, d: [a - b2, a + b2 - 10, a + b2 + 1], w: `${a} + ${b2} = ${a + b2} ${u}.` };
    const L = a + b2; return { s: `A rope is ${L} ${u} long. ${nm} cuts off ${b2} ${u}. How long is the rope now?`, a, f: v => `${v} ${u}`, d: [L + b2 > 100 ? a - 1 : L + b2, a + 10, a - 10], w: `${L} − ${b2} = ${a} ${u}.` }; }));
  each([1, 2, 3], d => add(g, G, 'MA.2.M.2.1', d, 'clock' + d, 5, d => { const h = ri(1, 12), m = d === 1 ? pick([0, 30]) : d === 2 ? pick([15, 45, 5, 50]) : ri(1, 11) * 5;
    const f = (H, M) => `${H}:${String(M).padStart(2, '0')}`; return { s: 'What time does the clock show?', a: f(h, m), d: [f(h % 12 + 1, m), f(h, (60 - m) % 60 || 30), f(m / 5 || 12, h * 5 % 60)], fig: { k: 'clock', h, m }, w: `The hour hand is ${m ? 'past' : 'on'} ${h}. The minute hand points to ${m / 5 || 12}, which means ${m} minutes. The time is ${f(h, m)}.` }; }));
  each([2, 3], d => add(g, G, 'MA.2.M.2.2', d, 'money' + d, 6, d => { const list = [], nq = ri(0, d === 2 ? 1 : 3), nd = ri(1, 3), nn = ri(0, 2), np = ri(0, 4);
    for (const [k, n] of [['q', nq], ['d', nd], ['n', nn], ['p', np]]) for (let i = 0; i < n; i++) list.push(k); const v = nq * 25 + nd * 10 + nn * 5 + np; if (v > 99) return null;
    return { s: 'How much money is shown?', a: v, f: x => x + '¢', d: [list.length * 10, v + 10, v - 5], fig: { k: 'coins', list }, w: `Quarters are 25¢, dimes 10¢, nickels 5¢ and pennies 1¢. Count from the biggest coin down: ${v}¢.` }; }));
  each([2, 3], d => add(g, G, 'MA.2.GR.2.2', d, 'perim' + d, 6, d => { if (d === 2){ const l = ri(3, 12), w2 = ri(2, l - 1), u = pick(['inches', 'feet', 'centimeters']); return { s: `A rectangle is ${l} ${u} long and ${w2} ${u} wide. What is its perimeter?`, a: 2 * (l + w2), f: v => `${v} ${u}`, d: [l * w2, l + w2, 2 * l + w2], w: `Add all four sides: ${l} + ${w2} + ${l} + ${w2} = ${2 * (l + w2)} ${u}.` }; }
    const s = [ri(3, 12), ri(3, 12), ri(3, 12)], u = pick(['inches', 'meters']), p = s[0] + s[1] + s[2]; if (s[0] + s[1] <= s[2] || s[1] + s[2] <= s[0] || s[0] + s[2] <= s[1]) return null;
    return { s: `A triangle has sides that are ${s[0]}, ${s[1]} and ${s[2]} ${u} long. What is its perimeter?`, a: p, f: v => `${v} ${u}`, d: [p + 1, s[0] + s[1], p - 2], w: `${s[0]} + ${s[1]} + ${s[2]} = ${p} ${u}.` }; }));
  each([1, 2], d => add(g, G, 'MA.2.GR.1.1', d, 'shape' + d, 4, d => { const t = pick([['triangle', 3], ['quadrilateral', 4], ['pentagon', 5], ['hexagon', 6], ['octagon', 8]]);
    return R() < .5 ? { s: `How many sides does a ${t[0]} have?`, a: t[1], d: [t[1] + 1, t[1] - 1, t[1] + 2], w: `A ${t[0]} has ${t[1]} sides.` } : { s: `Which shape has ${t[1]} sides?`, a: t[0], d: ['triangle', 'quadrilateral', 'pentagon', 'hexagon', 'octagon'].filter(x => x !== t[0]).slice(0, 3), noTop: true, w: `A ${t[0]} has ${t[1]} sides.` }; }));
  const SP = ['Soccer', 'Swim', 'Tennis', 'Golf', 'Art', 'Music', 'Chess', 'Dance'];
  each([2, 3], d => add(g, G, 'MA.2.DP.1.2', d, 'bars' + d, 6, d => { const nm = pickN(SP, 4), v = nm.map(() => ri(1, 5) * 2), rows = nm.map((n, i) => [n, v[i]]); const [i, j] = pickN([0, 1, 2, 3], 2); if (v[i] === v[j]) return null;
    const fig = { k: 'bars', title: 'Favorite activity', rows, max: 10, step: 2 }, hi = v[i] > v[j] ? i : j, lo = hi === i ? j : i;
    return d === 2 ? { s: `How many children chose ${nm[i]} or ${nm[j]}?`, a: v[i] + v[j], d: [Math.abs(v[i] - v[j]), v[i] + v[j] + 2, v[i]], fig, w: `${nm[i]} has ${v[i]} and ${nm[j]} has ${v[j]}. ${v[i]} + ${v[j]} = ${v[i] + v[j]}.` }
      : { s: `How many more children chose ${nm[hi]} than ${nm[lo]}?`, a: v[hi] - v[lo], d: [v[hi] + v[lo], v[hi], v[hi] - v[lo] + 1], fig, w: `Read each bar: ${v[hi]} − ${v[lo]} = ${v[hi] - v[lo]}.` }; }));
}

/* ================= Grade 3 ================= */
{ const g = '3', A = 'add', X = 'mult', F = 'frac', G = 'geo';
  each([1, 2, 3], d => add(g, A, 'MA.3.NSO.1.1', d, 'read' + d, 5, d => { const n = d === 1 ? ri(1, 9) * 1000 + ri(1, 9) * 100 + ri(10, 99) : d === 2 ? ri(1, 9) * 1000 + ri(0, 9) * 10 + ri(1, 9) : ri(1, 9) * 1000 + ri(1, 9) * 100 + ri(1, 9);
    const sw = Math.floor(n / 1000) * 1000 + (n % 100) * 10 + Math.floor(n / 100) % 10; return { s: `Which number is ${words(n)}?`, a: n, d: [sw === n ? n + 100 : sw, Math.floor(n / 1000) * 100 + n % 100, n + 1000 > 9999 ? n - 1000 : n + 1000], noTop: true, w: `${words(n)} is ${Math.floor(n / 1000)} thousands, ${Math.floor(n / 100) % 10} hundreds, ${Math.floor(n / 10) % 10} tens and ${n % 10} ones: ${N(n)}.` }; }));
  each([2, 3], d => add(g, A, 'MA.3.NSO.1.2', d, 'comp' + d, 5, d => { const th = ri(1, 8), h = d === 2 ? ri(0, 9) : ri(10, 19), t = ri(0, 9), o = ri(0, 9), n = th * 1000 + h * 100 + t * 10 + o;
    return { s: `What number is made of ${th} thousands, ${h} hundreds, ${t} tens and ${o} ones?`, a: n, d: [d === 3 ? Number(`${th}${h}${t}${o}`) : n + 10, n + 1000, n - 100, n + 1], noTop: true, w: `${th * 1000} + ${h * 100} + ${t * 10} + ${o} = ${N(n)}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.3.NSO.1.4', d, 'round' + d, 6, d => { const to = d === 1 ? 10 : 100, n = d === 3 ? ri(1001, 9899) : ri(101, 999); if (n % to === 0) return null; const r = Math.round(n / to) * to, other = Math.floor(n / to) * to === r ? r + to : r - to;
    return { s: `Round ${N(n)} to the nearest ${to === 10 ? 'ten' : 'hundred'}.`, a: r, d: [other, Math.round(n / (to * 10)) * to * 10 === r ? r + to * 10 : Math.round(n / (to * 10)) * to * 10, n - n % (to / 10)], w: `Look at the ${to === 10 ? 'ones' : 'tens'} digit: ${Math.floor(n / (to / 10)) % 10}. ${Math.floor(n / (to / 10)) % 10 >= 5 ? 'It is 5 or more, so round up' : 'It is less than 5, so round down'} to ${N(r)}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.3.NSO.2.1', d, 'addsub' + d, 6, d => { const sub = R() < .5, a = d === 1 ? ri(120, 499) : d === 2 ? ri(310, 899) : ri(1200, 6000), b2 = d === 1 ? ri(110, 399) : d === 2 ? ri(150, 300) : ri(450, 1999);
    return sub ? { entry: true, s: `Subtract: ${N(a + b2)} − ${N(b2)}`, a, w: `${N(a + b2)} − ${N(b2)} = ${N(a)}. Check: ${N(a)} + ${N(b2)} = ${N(a + b2)}.` } : { entry: true, s: `Add: ${N(a)} + ${N(b2)}`, a: a + b2, w: `Add ones, tens, hundreds${a + b2 >= 1000 ? ' and thousands' : ''}, regrouping as needed: ${N(a + b2)}.` }; }));
  const CTX = [['boxes of crayons', 'crayons'], ['bags of apples', 'apples'], ['packs of cards', 'cards'], ['rows of seats', 'seats'], ['trays of muffins', 'muffins']];
  each([2, 3], d => add(g, A, 'MA.3.AR.1.2', d, 'two' + d, 6, d => { const nm = pick(NAMES), a = ri(120, 500), b2 = ri(40, 150), c = ri(30, 120);
    return d === 2 ? { entry: true, s: `A school collected ${a} cans on Monday and ${b2} cans on Tuesday. Then ${c} cans were taken to the center. How many cans are left at school?`, a: a + b2 - c, w: `${a} + ${b2} = ${a + b2}. ${a + b2} − ${c} = ${a + b2 - c}.` }
      : { entry: true, s: `${nm} had ${a} points. ${nm} lost ${c} points, then earned ${b2} more. How many points does ${nm} have now?`, a: a - c + b2, w: `${a} − ${c} = ${a - c}. ${a - c} + ${b2} = ${a - c + b2}.` }; }));
  each([1, 2], d => add(g, A, 'MA.3.AR.3.3', d, 'pat' + d, 4, d => { const s = ri(2, 30), k = d === 1 ? pick([5, 10, 4]) : pick([6, 7, 8, 9, 25]);
    return { s: `Look at the pattern: ${s}, ${s + k}, ${s + 2 * k}, ${s + 3 * k}, ... What is the next number?`, a: s + 4 * k, d: [s + 4 * k + 1, s + 3 * k + 1, s + 5 * k], w: `The rule is add ${k}. ${s + 3 * k} + ${k} = ${s + 4 * k}.` }; }));
  each([1, 2, 3], d => add(g, X, 'MA.3.NSO.2.4', d, 'fact' + d, 8, d => { const a = d === 1 ? ri(2, 5) : ri(4, 9), b2 = d === 1 ? ri(2, 5) : ri(6, 9);
    if (d === 3 || R() < .3){ const [c] = pick(CTX).slice(1), t = pick(CTX); return R() < .5 ? { entry: true, s: `${a * b2} ${t[1]} are shared equally into ${a} groups. How many ${t[1]} are in each group?`, a: b2, w: `${a * b2} ÷ ${a} = ${b2}, because ${a} × ${b2} = ${a * b2}.` } : { entry: true, s: `There are ${a} ${t[0]} with ${b2} ${t[1]} in each. How many ${t[1]} are there in all?`, a: a * b2, w: `${a} × ${b2} = ${a * b2}.` }; }
    return R() < .5 ? { entry: true, s: `Multiply: ${a} × ${b2}`, a: a * b2, w: `${a} groups of ${b2} is ${a * b2}.` } : { entry: true, s: `Divide: ${a * b2} ÷ ${a}`, a: b2, w: `${a} × ${b2} = ${a * b2}, so ${a * b2} ÷ ${a} = ${b2}.` }; }));
  each([1, 2], d => add(g, X, 'MA.3.NSO.2.3', d, 'tens' + d, 5, d => { const a = ri(2, 9), t = ri(2, 9) * 10;
    return d === 1 ? { s: `Which is equal to ${a} × ${t}?`, a: a * t, d: [a * t / 10, a + t, a * t * 10], noTop: true, w: `${a} × ${t / 10} = ${a * t / 10}, so ${a} × ${t} = ${a * t / 10} tens = ${a * t}.` } : { entry: true, s: `A store has ${a} boxes with ${t} pencils in each box. How many pencils are there?`, a: a * t, w: `${a} × ${t} = ${a * t}.` }; }));
  each([2, 3], d => add(g, X, 'MA.3.AR.1.1', d, 'prop' + d, 5, d => { const a = ri(3, 9), b2 = ri(6, 9), sp = ri(1, b2 - 1);
    return d === 2 ? { s: `Which expression has the same value as ${a} × ${b2}?`, a: `${b2} × ${a}`, d: [`${a} + ${b2}`, `${a} × ${b2 + 1}`, `${b2} + ${b2}`], w: `Changing the order of the factors does not change the product (commutative property).` }
      : { s: `Which expression has the same value as ${a} × ${b2}?`, a: `${a} × ${sp} + ${a} × ${b2 - sp}`, d: [`${a} × ${sp} + ${b2 - sp}`, `${a} + ${sp} × ${b2 - sp}`, `${a} × ${sp} × ${b2 - sp}`], w: `Break ${b2} into ${sp} + ${b2 - sp}, then multiply each part by ${a} (distributive property).` }; }));
  each([2, 3], d => add(g, X, 'MA.3.AR.2.3', d, 'unk' + d, 6, d => { const a = ri(3, 9), b2 = ri(3, 9), p = a * b2, t = d === 2 ? 0 : 1;
    return t === 0 ? { entry: true, s: `What number makes this equation true?  ${a} × ☐ = ${p}`, a: b2, w: `${a} × ${b2} = ${p}.` } : { entry: true, s: `What number makes this equation true?  ${p} ÷ ☐ = ${a}`, a: b2, w: `${p} ÷ ${b2} = ${a}, because ${a} × ${b2} = ${p}.` }; }));
  each([1, 2], d => add(g, X, 'MA.3.AR.3.2', d, 'mult' + d, 5, d => { const k = ri(3, 9), m = k * ri(3, 9);
    return { s: `Which number is a multiple of ${k}?`, a: m, d: [m + 1, m - 2, m + k - 1].filter(x => x % k), w: `${m} = ${k} × ${m / k}, so ${m} is a multiple of ${k}.` }; }));
  each([1, 2, 3], d => add(g, X, 'MA.3.GR.2.2', d, 'area' + d, 6, d => { const l = ri(3, d === 1 ? 6 : 9), w2 = ri(2, Math.min(l, 6)), u = pick(['feet', 'meters', 'yards']);
    if (d === 1) return { s: 'Each small square is 1 square unit. What is the area of the rectangle?', a: l * w2, f: v => `${v} square units`, d: [2 * (l + w2), l + w2, l * w2 + w2], fig: { k: 'grid', w: l, h: w2 }, w: `${w2} rows of ${l} squares: ${w2} × ${l} = ${l * w2} square units.` };
    return { entry: true, s: `A rectangular ${pick(['rug', 'garden', 'poster', 'patio'])} is ${l} ${u} long and ${w2} ${u} wide. What is its area in square ${u}?`, a: l * w2, u: 'square ' + u, w: `Area = length × width = ${l} × ${w2} = ${l * w2} square ${u}.` }; }));
  const PIZ = [['pizza', 'slices'], ['pan of brownies', 'pieces'], ['garden', 'sections'], ['ribbon', 'pieces'], ['pie', 'slices']];
  each([1, 2, 3], d => add(g, F, 'MA.3.FR.1.1', d, 'part' + d, 6, d => { const [th, pc] = pick(PIZ), n = pick([2, 3, 4, 6, 8]), k = d === 1 ? 1 : ri(2, n - 1 || 1); if (k >= n && d > 1) return null; const nm = pick(NAMES);
    return { s: d === 1 ? `A ${th} is cut into ${n} equal ${pc}. ${nm} takes 1 piece. What fraction of the ${th} does ${nm} take?` : `A ${th} is cut into ${n} equal ${pc}. ${nm} takes ${k} of them. What fraction of the ${th} is left?`, a: d === 1 ? frRaw(1, n) : frRaw(n - k, n), d: d === 1 ? [frRaw(n, 1), frRaw(n - 1, n), frRaw(1, n + 1)] : [frRaw(k, n), frRaw(n - k, k), frRaw(n, n - k)], w: d === 1 ? `1 of ${n} equal parts is 1/${n}.` : `${n} − ${k} = ${n - k} parts are left, out of ${n}: ${n - k}/${n}.` }; }));
  const WORD = { 2: 'halves', 3: 'thirds', 4: 'fourths', 6: 'sixths', 8: 'eighths' }, NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
  each([1, 2], d => add(g, F, 'MA.3.FR.1.3', d, 'word' + d, 4, d => { const n = pick([2, 3, 4, 6, 8]), k = ri(2, d === 1 ? n : n + 3); const w = `${NUMW[k]} ${WORD[n]}`;
    return { s: `Which fraction is read as "${w}"?`, a: frRaw(k, n), d: [frRaw(n, k), frRaw(k, n + 1), frRaw(k + 1, n)], w: `"${NUMW[k]}" is the numerator and "${WORD[n]}" tells the denominator: ${k}/${n}.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.3.FR.2.1', d, 'cmp' + d, 6, d => { const sameD = d === 1 || (d === 2 && R() < .5), n = pick([3, 4, 6, 8]);
    if (sameD){ const ks = pickN([1, 2, 3, 4, 5, 6, 7].filter(x => x < n), 3); if (ks.length < 3) return null; const big = Math.max(...ks); return { s: 'Which fraction is the greatest?', a: frRaw(big, n), d: ks.filter(x => x !== big).map(x => frRaw(x, n)).concat([frRaw(big, n + 2)]), w: `The parts are the same size, so the fraction with the most parts, ${big}/${n}, is greatest.` }; }
    const k = ri(1, 3), ds = pickN([2, 3, 4, 6, 8].filter(x => x > k), 3); if (ds.length < 3) return null; const lo = Math.min(...ds);
    return { s: 'Which fraction is the greatest?', a: frRaw(k, lo), d: ds.filter(x => x !== lo).map(x => frRaw(k, x)).concat([frRaw(k, lo * 2)]), w: `Each has ${k} part${k > 1 ? 's' : ''}. Fewer equal parts in the whole means bigger parts, so ${k}/${lo} is greatest.` }; }));
  each([2, 3], d => add(g, F, 'MA.3.FR.2.2', d, 'equiv' + d, 5, d => { const [n, dn] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), m = d === 2 ? 2 : pick([2, 3, 4]); if (dn * m > 8 && d === 2) return null;
    return { s: `Which fraction is equal to ${n}/${dn}?`, a: frRaw(n * m, dn * m), d: [frRaw(n + m, dn + m), frRaw(n * m, dn * m + 1), frRaw(n, dn * m)], w: `Multiply the numerator and denominator by ${m}: ${n}/${dn} = ${n * m}/${dn * m}.` }; }));
  each([1, 2], d => add(g, G, 'MA.3.GR.2.3', d, 'perim' + d, 5, d => { const l = ri(4, 15), w2 = ri(2, l - 1), u = pick(['meters', 'inches', 'feet', 'yards']);
    return { entry: true, s: `A ${pick(['garden', 'playground', 'picture frame', 'tabletop'])} is a rectangle ${l} ${u} long and ${w2} ${u} wide. What is its perimeter in ${u}?`, a: 2 * (l + w2), u, w: `Perimeter is the distance all the way around the shape.\nA rectangle has 2 lengths of ${l} ${u} and 2 widths of ${w2} ${u}.\nAdd all four sides: ${l} + ${w2} + ${l} + ${w2} = ${2 * (l + w2)} ${u}.\nWhy four numbers? You walk along every side once to go all the way around.` }; }));
  each([2, 3], d => add(g, G, 'MA.3.GR.2.4', d, 'miss' + d, 5, d => { const u = pick(['centimeters', 'inches', 'feet']);
    if (d === 2){ const s = ri(3, 12); return { entry: true, s: `A square has a perimeter of ${4 * s} ${u}. How long is each side?`, a: s, u, w: `A square has 4 sides, and they are all the same length.\nShare the perimeter equally among the 4 sides: ${4 * s} ÷ 4 = ${s} ${u}.\nCheck: ${s} + ${s} + ${s} + ${s} = ${4 * s} ${u}.\nWhy divide by 4? Each side gets an equal share of the distance around.` }; }
    const l = ri(5, 14), w2 = ri(2, l - 1); return { entry: true, s: `A rectangle has a perimeter of ${2 * (l + w2)} ${u}. Its length is ${l} ${u}. What is its width?`, a: w2, u, w: `A rectangle has 2 lengths and 2 widths.\nThe two lengths: ${l} + ${l} = ${2 * l} ${u}.\nTake them away from the perimeter: ${2 * (l + w2)} − ${2 * l} = ${2 * w2} ${u}. That is what is left for the two widths.\nSplit it in half: ${2 * w2} ÷ 2 = ${w2} ${u}.\nWhy half? The rectangle has two widths, and they are the same length.` }; }));
  const tm = m => { const h = Math.floor(m / 60) % 12 || 12; return `${h}:${String(m % 60).padStart(2, '0')}`; };
  each([2, 3], d => add(g, G, 'MA.3.M.2.2', d, 'elapsed' + d, 6, d => { const st = ri(13, 17) * 60 + ri(0, 11) * 5, dur = d === 2 ? ri(2, 11) * 5 : ri(13, 23) * 5;
    return R() < .5 ? { s: `Practice starts at ${tm(st)} p.m. and ends at ${tm(st + dur)} p.m. How many minutes long is practice?`, a: dur, f: v => `${v} minutes`, d: [dur + 10, dur - 5, dur + 40], step: 5, w: `Count on from ${tm(st)} to ${tm(st + dur)}: ${dur} minutes.` }
      : { s: `A show starts at ${tm(st)} p.m. and lasts ${dur >= 60 ? `1 hour ${dur - 60} minutes` : `${dur} minutes`}. At what time does it end?`, a: tm(st + dur) + ' p.m.', d: [tm(st + dur + 10) + ' p.m.', tm(st + dur - 10) + ' p.m.', tm(st + dur + 60) + ' p.m.'], w: `${tm(st)} plus ${dur} minutes is ${tm(st + dur)} p.m.` }; }));
  each([1, 2, 3], d => add(g, G, 'MA.3.M.2.1', d, 'clock' + d, 5, d => { const h = ri(1, 12), m = d === 1 ? ri(1, 11) * 5 : ri(1, 59); if (d > 1 && m % 5 === 0) return null;
    const f = (H, M) => `${H}:${String(M).padStart(2, '0')}`; return { s: 'What time does the clock show?', a: f(h, m), d: [f(h % 12 + 1, m), f(h, (m + 5) % 60), f(h, (m + 55) % 60)], fig: { k: 'clock', h, m }, w: `The hour hand is just past ${h}. The minute hand is ${m} minutes past the 12, so the time is ${f(h, m)}.` }; }));
  each([2, 3], d => add(g, G, 'MA.3.M.1.2', d, 'liq' + d, 5, d => { const u = pick(['liters', 'kilograms']), a = ri(5, 20), b2 = ri(1, a - 2), c = ri(1, 9), nm = pick(NAMES);
    return u === 'liters' ? { entry: true, s: `A tank has ${a} liters of water. ${nm} drains ${b2} liters, then adds ${c} liters. How many liters are in the tank now?`, a: a - b2 + c, u, w: `${a} − ${b2} + ${c} = ${a - b2 + c} liters.` }
      : { entry: true, s: `A bag of rice has a mass of ${a} kilograms. Another bag has a mass of ${c} kilograms. ${nm} uses ${b2} kilograms from the first bag. What is the total mass of rice now?`, a: a + c - b2, u, w: `${a} + ${c} − ${b2} = ${a + c - b2} kilograms.` }; }));
  const BG = ['Dogs', 'Cats', 'Birds', 'Fish', 'Frogs'];
  each([2, 3], d => add(g, G, 'MA.3.DP.1.2', d, 'bars' + d, 5, d => { const nm = pickN(BG, 4), v = nm.map(() => ri(2, 12) * 2), rows = nm.map((n, i) => [n, v[i]]), [i, j] = pickN([0, 1, 2, 3], 2); if (v[i] === v[j]) return null;
    const fig = { k: 'bars', title: 'Pets owned by students', rows, max: 24, step: 4 }, hi = v[i] > v[j] ? i : j, lo = hi === i ? j : i;
    return d === 2 ? { entry: true, s: `How many students own ${nm[i]} or ${nm[j]}?`, a: v[i] + v[j], fig, w: `${v[i]} + ${v[j]} = ${v[i] + v[j]}.` } : { entry: true, s: `How many more students own ${nm[hi]} than ${nm[lo]}?`, a: v[hi] - v[lo], fig, w: `${v[hi]} − ${v[lo]} = ${v[hi] - v[lo]}.` }; }));
}

/* ================= Grade 4 ================= */
{ const g = '4', W = 'whole', F = 'fd', G = 'geo';
  const PL = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
  each([1, 2], d => add(g, W, 'MA.4.NSO.1.1', d, 'value' + d, 5, d => { const n = ri(100000, 999999), s = String(n), p = ri(1, 5), dig = Number(s[5 - p]); if (!dig) return null;
    return { s: `What is the value of the ${dig} in ${N(n)}?`, a: dig * 10 ** p, d: [dig * 10 ** (p - 1), dig * 10 ** (p + 1), dig], noTop: true, w: `The ${dig} is in the ${PL[p]} place, so it is worth ${N(dig * 10 ** p)}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.4.NSO.1.4', d, 'round' + d, 5, d => { const to = d === 1 ? 100 : d === 2 ? 1000 : 10000, n = ri(10000, 99999); if (n % to === 0) return null; const r = Math.round(n / to) * to, o = Math.floor(n / to) * to === r ? r + to : r - to;
    return { entry: true, s: `Round ${N(n)} to the nearest ${{ 100: 'hundred', 1000: 'thousand', 10000: 'ten thousand' }[to]}.`, a: r, w: `Look at the digit to the right of the rounding place: ${Math.floor(n / (to / 10)) % 10}. ${Math.floor(n / (to / 10)) % 10 >= 5 ? 'Round up' : 'Round down'}: ${N(r)}.` }; }));
  each([1, 2], d => add(g, W, 'MA.4.NSO.1.3', d, 'cmp' + d, 5, d => { const ns = []; const base = ri(10, 99) * 1000; while (ns.length < 4){ const x = d === 1 ? ri(10000, 999999) : base + ri(100, 999); if (!ns.includes(x)) ns.push(x); } const lo = R() < .5, a = lo ? Math.min(...ns) : Math.max(...ns);
    return { s: `Which number is ${lo ? 'least' : 'greatest'}?`, a, d: ns.filter(x => x !== a), noTop: true, w: `Compare digits from the greatest place to the least. ${N(a)} is the ${lo ? 'least' : 'greatest'}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.4.NSO.2.3', d, 'mult' + d, 6, d => { const a = d === 1 ? ri(12, 99) : d === 2 ? ri(23, 98) : ri(1100, 4999), b2 = d === 1 ? ri(3, 9) : d === 2 ? ri(12, 49) : ri(3, 9);
    return { entry: true, s: `Multiply: ${N(a)} × ${b2}`, a: a * b2, w: `Break apart and multiply each place, then add the partial products: ${N(a)} × ${b2} = ${N(a * b2)}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.4.NSO.2.4', d, 'div' + d, 6, d => { const dv = ri(2, 9), q = d === 1 ? ri(11, 40) : d === 2 ? ri(41, 199) : ri(200, 999);
    return { entry: true, s: `Divide: ${N(dv * q)} ÷ ${dv}`, a: q, w: `${dv} × ${N(q)} = ${N(dv * q)}, so ${N(dv * q)} ÷ ${dv} = ${N(q)}.` }; }));
  const VEH = [['van', 'students'], ['box', 'books'], ['table', 'guests'], ['bus', 'riders'], ['tray', 'cookies']];
  each([2, 3], d => add(g, W, 'MA.4.AR.1.1', d, 'rem' + d, 6, d => { const [v, p] = pick(VEH), c = ri(6, 12), n = c * ri(4, 12) + ri(1, c - 1), q = Math.floor(n / c);
    return d === 2 ? { entry: true, s: `Each ${v} holds ${c} ${p}. There are ${n} ${p}. How many ${v}${v === 'box' ? 'es' : 's'} are needed so everyone fits?`, a: q + 1, w: `${n} ÷ ${c} = ${q} R${n - q * c}. The ${n - q * c} left over still need a ${v}, so ${q + 1}.` }
      : { entry: true, s: `${n} ${p} are put into groups of ${c}. How many full groups are there?`, a: q, w: `${n} ÷ ${c} = ${q} R${n - q * c}. Only ${q} groups are full.` }; }));
  each([2, 3], d => add(g, W, 'MA.4.AR.2.2', d, 'unk' + d, 5, d => { const a = ri(6, 12), b2 = ri(7, 15), p = a * b2;
    return d === 2 ? { entry: true, s: `What value of n makes this true? ${a} × n = ${p}`, a: b2, w: `${p} ÷ ${a} = ${b2}.` } : { entry: true, s: `What value of n makes this true? n ÷ ${a} = ${b2}`, a: p, w: `n = ${a} × ${b2} = ${p}.` }; }));
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  each([2, 3], d => add(g, W, 'MA.4.AR.3.1', d, 'prime' + d, 5, d => {
    if (d === 2){ const p = pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]), cs = pickN([4, 6, 8, 9, 10, 12, 14, 15, 21, 25, 27, 33, 35, 39, 49], 3); return { s: 'Which number is prime?', a: p, d: cs, noTop: true, w: `${p} has exactly two factors, 1 and ${p}.` }; }
    const n = pick([24, 36, 48, 30, 42, 60, 72]), f = pick([2, 3, 4, 6].filter(x => n % x === 0)); return { s: `Which is a factor pair of ${n}?`, a: `${f} and ${n / f}`, d: [`${f} and ${n / f + 1}`, `${f + 1} and ${n / f}`, `${f * 2} and ${n / f * 2}`], w: `${f} × ${n / f} = ${n}.` }; }));
  each([1, 2], d => add(g, W, 'MA.4.AR.3.2', d, 'pat' + d, 4, d => { const s = ri(2, 6), k = d === 1 ? ri(6, 15) : ri(2, 4), seq = d === 1 ? [s * 10, s * 10 + k, s * 10 + 2 * k, s * 10 + 3 * k] : [s, s * k, s * k * k, s * k ** 3], nx = d === 1 ? s * 10 + 4 * k : s * k ** 4;
    return { entry: true, s: `A pattern follows the rule "${d === 1 ? 'add ' + k : 'multiply by ' + k}": ${seq.map(N).join(', ')}, ... What is the next number?`, a: nx, w: `${N(seq[3])} ${d === 1 ? '+ ' + k : '× ' + k} = ${N(nx)}.` }; }));
  each([1, 2], d => add(g, F, 'MA.4.FR.1.1', d, 'hund' + d, 4, d => { const k = ri(1, 9);
    return { entry: true, s: `Complete the equation: ${k}/10 = ☐/100`, a: k * 10, w: `Multiply the numerator and denominator by 10: ${k}/10 = ${k * 10}/100.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.4.FR.1.2', d, 'dec' + d, 5, d => { const k = d === 1 ? ri(1, 9) : ri(11, 99); if (k % 10 === 0) return null; const den = d === 1 ? 10 : 100, w = d === 3 ? ri(1, 5) : 0, val = w + k / den;
    return { s: `Which decimal is equal to ${w ? w + ' ' : ''}${k}/${den}?`, a: D(val), d: [D(w + k / (den * 10)), D(w + k / (den / 10) % 10), D(w * 10 + k / den), String(k)].filter(x => x !== D(val)), w: `${k}/${den} is ${k} ${den === 10 ? 'tenths' : 'hundredths'}, written as ${D(val)}.` }; }));
  each([2, 3], d => add(g, F, 'MA.4.FR.1.3', d, 'equiv' + d, 5, d => { const [n, dn] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 8]]), m = d === 2 ? pick([2, 3]) : pick([4, 5, 6]);
    return { s: `Which fraction is equivalent to ${n}/${dn}?`, a: frRaw(n * m, dn * m), d: [frRaw(n + m, dn + m), frRaw(n * m, dn + m), frRaw(dn * m, n * m)], w: `Multiply the numerator and denominator by ${m}: ${n * m}/${dn * m}.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.4.FR.1.4', d, 'fcmp' + d, 6, d => { const P = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8], [3, 10], [7, 10], [9, 10], [5, 12], [7, 12]];
    const t = d === 1 ? [1, 2] : pick([[1, 2], [2, 3], [3, 4], [3, 5]]), tv = t[0] / t[1], big = R() < .5;
    const yes = P.filter(f => big ? f[0] / f[1] > tv : f[0] / f[1] < tv), no = P.filter(f => big ? f[0] / f[1] <= tv : f[0] / f[1] >= tv), ans = pick(yes), ds = pickN(no.filter(f => f[0] / f[1] !== tv || R() < .3), 3);
    return { s: `Which fraction is ${big ? 'greater' : 'less'} than ${frRaw(...t)}?`, a: frRaw(...ans), d: ds.map(f => frRaw(...f)), noTop: true, w: `Rename with a common denominator or compare to ${frRaw(...t)}: ${frRaw(...ans)} is ${big ? 'greater' : 'less'}. The others are ${big ? 'less than or equal to' : 'greater than or equal to'} ${frRaw(...t)}.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.4.FR.2.2', d, 'addsub' + d, 6, d => { const den = pick([5, 6, 8, 10, 12]), a = ri(1, den - 1), b2 = ri(1, den - 1);
    if (d === 3){ const w1 = ri(2, 5), w2 = ri(1, w1 - 1), x = Math.max(a, b2), y = Math.min(a, b2); if (x === y) return null; return { s: `What is ${w1} ${x}/${den} − ${w2} ${y}/${den}?`, a: `${w1 - w2} ${x - y}/${den}`, d: [`${w1 + w2} ${x - y}/${den}`, `${w1 - w2} ${x + y}/${den}`, `${w1 - w2} ${x - y}/${den * 2}`], w: `Subtract wholes: ${w1} − ${w2} = ${w1 - w2}. Subtract fractions: ${x}/${den} − ${y}/${den} = ${x - y}/${den}.` }; }
    if (a + b2 >= den) return null; return { s: `What is ${a}/${den} + ${b2}/${den}?`, a: frRaw(a + b2, den), d: [frRaw(a + b2, den * 2), frRaw(a * b2, den), frRaw(a + b2 + 1, den)], w: `Same denominator, so add the numerators: ${a} + ${b2} = ${a + b2}. Answer: ${a + b2}/${den}.` }; }));
  each([2, 3], d => add(g, F, 'MA.4.FR.2.3', d, 'tenhund' + d, 5, d => { const a = ri(1, 9), b2 = ri(1, 99), s = a * 10 + b2; if (s >= 100) return null;
    return { s: `What is ${a}/10 + ${b2}/100?`, a: frRaw(s, 100), d: [frRaw(a + b2, 110), frRaw(a + b2, 100), frRaw(a + b2, 10)], w: `${a}/10 = ${a * 10}/100. ${a * 10}/100 + ${b2}/100 = ${s}/100.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.4.FR.2.4', d, 'wxf' + d, 5, d => { const w = ri(2, 6), den = pick([3, 4, 5, 6, 8]), n = d === 1 ? 1 : ri(2, den - 1);
    return { s: `What is ${w} × ${n}/${den}?`, a: frRaw(w * n, den), d: [frRaw(w * n, w * den), frRaw(n, w * den), frRaw(w + n, den)], w: `${w} groups of ${n}/${den} is ${w * n}/${den}.` }; }));
  each([1, 2], d => add(g, F, 'MA.4.NSO.2.6', d, 'tenth' + d, 5, d => { const x = ri(100, 999) / 100, step = d === 1 ? 0.1 : 0.01, more = R() < .5, a = +(x + (more ? step : -step)).toFixed(2);
    return { s: `Which number is ${d === 1 ? 'one-tenth' : 'one-hundredth'} ${more ? 'more' : 'less'} than ${D(x)}?`, a: D(a), d: [D(+(x + (more ? 1 : -1) * (d === 1 ? 0.01 : 0.1)).toFixed(2)), D(+(x + (more ? 1 : -1)).toFixed(2)), D(+(x + (more ? -step : step)).toFixed(2))], w: `${d === 1 ? 'One-tenth' : 'One-hundredth'} ${more ? 'more' : 'less'} changes the ${d === 1 ? 'tenths' : 'hundredths'} digit: ${D(a)}.` }; }));
  each([2, 3], d => add(g, F, 'MA.4.AR.1.3', d, 'fword' + d, 5, d => { const den = pick([3, 4, 5, 8]), n = ri(1, den - 1), k = ri(3, 8), nm = pick(NAMES), u = pick(['cup', 'pound']);
    return { s: `${nm} uses ${n}/${den} ${u} for each batch. How many ${u}s are needed for ${k} batches?`, a: fr(n * k, den), d: [fr(n, den * k), fr(n + k, den), frRaw(n * k, den * k)], w: `${k} × ${n}/${den} = ${n * k}/${den} = ${fr(n * k, den)}.` }; }));
  each([2, 3], d => add(g, F, 'MA.4.AR.1.2', d, 'faddw' + d, 5, d => { const den = pick([6, 8, 10, 12]), a = ri(1, den - 2), b2 = ri(1, den - 1 - a), nm = pick(NAMES), sub = d === 3;
    return sub ? { s: `A jug has ${a + b2}/${den} liter of juice. ${nm} pours out ${b2}/${den} liter. How much is left?`, a: frRaw(a, den) + ' liter', d: [frRaw(a + b2 + b2, den) + ' liter', frRaw(a, 0 + den * 2) + ' liter', frRaw(b2, den) + ' liter'].filter(x => x !== frRaw(a, den) + ' liter'), w: `${a + b2}/${den} − ${b2}/${den} = ${a}/${den}.` }
      : { s: `${nm} ran ${a}/${den} mile on Monday and ${b2}/${den} mile on Tuesday. How far did ${nm} run in all?`, a: frRaw(a + b2, den) + ' mile', d: [frRaw(a + b2, den * 2) + ' mile', frRaw(a * b2, den) + ' mile', frRaw(Math.abs(a - b2) || 1, den) + ' mile'].filter(x => x !== frRaw(a + b2, den) + ' mile'), w: `${a}/${den} + ${b2}/${den} = ${a + b2}/${den} mile.` }; }));
  each([1, 2], d => add(g, G, 'MA.4.GR.1.1', d, 'angle' + d, 5, d => { const deg = d === 1 ? pick([30, 45, 60, 120, 135, 150, 90]) : pick([20, 75, 100, 165, 90, 80, 110]), t = deg < 90 ? 'acute' : deg === 90 ? 'right' : 'obtuse';
    return { s: 'What kind of angle is shown?', a: t, d: ['acute', 'right', 'obtuse', 'straight'].filter(x => x !== t), fig: { k: 'angle', deg }, noTop: true, w: deg < 90 ? 'It is less than a right angle (90°), so it is acute.' : deg === 90 ? 'It makes a square corner: a right angle.' : 'It is more than 90° but less than 180°, so it is obtuse.' }; }));
  each([2, 3], d => add(g, G, 'MA.4.GR.1.3', d, 'missang' + d, 5, d => { const whole = d === 2 ? 90 : 180, x = ri(12, whole - 12);
    return { entry: true, s: d === 2 ? `A right angle is split into two angles. One measures ${x}°. What does the other angle measure?` : `Two angles together form a straight angle (180°). One angle measures ${x}°. What does the other angle measure?`, a: whole - x, u: 'degrees', w: `${whole}° − ${x}° = ${whole - x}°.` }; }));
  each([1, 2, 3], d => add(g, G, 'MA.4.GR.2.1', d, 'area' + d, 6, d => { const l = ri(6, 25), w2 = ri(3, 15), u = pick(['feet', 'meters', 'yards']);
    if (d === 1) return { entry: true, s: `A rectangle is ${l} ${u} long and ${w2} ${u} wide. What is its area in square ${u}?`, a: l * w2, u: 'square ' + u, w: `${l} × ${w2} = ${l * w2} square ${u}.` };
    if (d === 2) return { entry: true, s: `A rectangle has an area of ${l * w2} square ${u}. Its length is ${l} ${u}. What is its width in ${u}?`, a: w2, u, w: `${l * w2} ÷ ${l} = ${w2} ${u}.` };
    return { entry: true, s: `A rectangle has a perimeter of ${2 * (l + w2)} ${u} and a length of ${l} ${u}. What is its area in square ${u}?`, a: l * w2, u: 'square ' + u, w: `Width = (${2 * (l + w2)} − ${2 * l}) ÷ 2 = ${w2}. Area = ${l} × ${w2} = ${l * w2}.` }; }));
  const CONV = [['feet', 'inches', 12], ['yards', 'feet', 3], ['meters', 'centimeters', 100], ['kilograms', 'grams', 1000], ['hours', 'minutes', 60], ['pounds', 'ounces', 16], ['gallons', 'quarts', 4], ['liters', 'milliliters', 1000]];
  each([1, 2, 3], d => add(g, G, 'MA.4.M.1.2', d, 'conv' + d, 6, d => { const [big, small, k] = pick(CONV), n = ri(2, 9);
    if (d < 3) return { entry: true, s: `How many ${small} are in ${n} ${big}?`, a: n * k, u: small, w: `1 ${big.replace(/s$/, '').replace('fee', 'foo')} = ${k} ${small}. ${n} × ${k} = ${n * k}.` };
    const x = ri(1, k - 1); return { entry: true, s: `How many ${small} are in ${n} ${big} ${x} ${small}?`, a: n * k + x, u: small, w: `${n} × ${k} = ${n * k}, plus ${x}: ${n * k + x} ${small}.` }; }));
  const tm4 = m => { const h = Math.floor(m / 60) % 12 || 12; return `${h}:${String(m % 60).padStart(2, '0')}`; };
  each([2, 3], d => add(g, G, 'MA.4.M.2.1', d, 'time' + d, 5, d => { const st = ri(7, 10) * 60 + ri(0, 11) * 5, dur = d === 2 ? ri(7, 15) * 5 : ri(80, 170) - ri(80, 170) % 5, hd = Math.floor(dur / 60), md = dur % 60;
    return { s: `A trip leaves at ${tm4(st)} a.m. and takes ${hd ? `${hd} hour${hd > 1 ? 's' : ''} ${md} minutes` : `${dur} minutes`}. When does it arrive?`, a: tm4(st + dur) + (st + dur >= 720 ? ' p.m.' : ' a.m.'), d: [tm4(st + dur + 60), tm4(st + dur - 10), tm4(st + md)].map(x => x + (st + dur >= 720 ? ' p.m.' : ' a.m.')), w: `Add the hours, then the minutes: ${tm4(st)} + ${hd ? hd + ' h ' : ''}${md} min = ${tm4(st + dur)}.` }; }));
  each([2, 3], d => add(g, G, 'MA.4.M.2.2', d, 'money' + d, 5, d => { const nm = pick(NAMES), a = ri(150, 899) / 100, b2 = ri(50, 499) / 100, pay = a + b2 < 10 ? 10 : 20;
    return d === 2 ? { s: `${nm} buys a book for ${$(a)} and a pen for ${$(b2)}. What is the total cost?`, a: $(a + b2), d: [$(a + b2 + 1), $(a + b2 - 0.1), $(Math.abs(a - b2))], w: `${$(a)} + ${$(b2)} = ${$(a + b2)}.` }
      : { s: `${nm} buys a book for ${$(a)} and a pen for ${$(b2)}, and pays with a $${pay} bill. How much change does ${nm} get?`, a: $(pay - a - b2), d: [$(pay - a), $(a + b2), $(pay - a - b2 + 1)], w: `${$(a)} + ${$(b2)} = ${$(a + b2)}. $${pay}.00 − ${$(a + b2)} = ${$(pay - a - b2)}.` }; }));
  each([2, 3], d => add(g, G, 'MA.4.DP.1.2', d, 'stats' + d, 5, d => { const xs = Array.from({ length: 5 }, () => ri(5, 40)).sort((a, b) => a - b), t = d === 2 ? 'range' : pick(['median', 'mode']);
    if (t === 'mode'){ xs[3] = xs[2]; } const a = t === 'range' ? xs[4] - xs[0] : t === 'median' ? xs[2] : xs[2]; const shown = pickN(xs, 5);
    if (t === 'mode' && new Set(xs).size < 4) return null; return { entry: true, s: `Points scored in 5 games: ${shown.join(', ')}. What is the ${t}?`, a, w: t === 'range' ? `Greatest − least: ${xs[4]} − ${xs[0]} = ${a}.` : t === 'median' ? `In order: ${xs.join(', ')}. The middle value is ${a}.` : `${a} appears most often.` }; }));
}

/* ================= Grade 5 ================= */
{ const g = '5', W = 'whole', F = 'fd', A = 'alg', G = 'geo';
  each([1, 2], d => add(g, W, 'MA.5.NSO.1.1', d, 'value' + d, 5, d => { const n = ri(1000, 99999), s = String(n).padStart(5, '0'), x = n / 1000, p = ri(0, 4), dig = Number(s[p]); if (!dig) return null; const val = dig * 10 ** (1 - p);
    return { s: `What is the value of the ${dig} in ${x.toFixed(3)}?`, a: D(val, 4), d: [D(val * 10, 4), D(val / 10, 4), String(dig)].filter(y => y !== D(val, 4)), w: `The ${dig} is in the ${['tens', 'ones', 'tenths', 'hundredths', 'thousandths'][p]} place, so its value is ${D(val)}.` }; }));
  each([1, 2], d => add(g, W, 'MA.5.NSO.1.2', d, 'expand' + d, 4, d => { const a = ri(1, 9), b2 = ri(1, 9), c = ri(0, 9), e = ri(1, 9), n = a * 10 + b2 + c / 10 + e / 100;
    return { s: `Which is the expanded form of ${n.toFixed(2)}?`, a: `${a * 10} + ${b2} + ${D(c / 10)} + ${D(e / 100)}`, d: [`${a} + ${b2} + ${c} + ${e}`, `${a * 10} + ${b2} + ${D(c / 100)} + ${D(e / 10)}`, `${a * 100} + ${b2 * 10} + ${c} + ${D(e / 10)}`], w: `${a} tens, ${b2} ones, ${c} tenths and ${e} hundredths.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.5.NSO.1.4', d, 'cmp' + d, 5, d => { const w = ri(1, 9), xs = []; while (xs.length < 4){ const x = +(w + ri(1, 999) / 1000).toFixed(3); if (!xs.includes(x)) xs.push(x); }
    if (d > 1) xs[1] = +(Math.floor(xs[0] * 10) / 10 + 0.09).toFixed(3); if (new Set(xs).size < 4) return null; const big = R() < .5, a = big ? Math.max(...xs) : Math.min(...xs);
    return { s: `Which decimal is ${big ? 'greatest' : 'least'}?`, a: D(a), d: xs.filter(x => x !== a).map(x => D(x)), noTop: true, w: `Compare tenths, then hundredths, then thousandths. ${D(a)} is the ${big ? 'greatest' : 'least'}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.5.NSO.1.5', d, 'round' + d, 5, d => { const x = (ri(100, 9999) * 10 + ri(1, 9)) / 1000, to = d === 1 ? 1 : d === 2 ? 0.1 : 0.01, r = Math.round(x / to + 1e-9) * to; if (Math.abs(x / to - Math.floor(x / to) - .5) < 1e-6) return null;
    return { entry: true, s: `Round ${x.toFixed(3)} to the nearest ${to === 1 ? 'whole number' : to === 0.1 ? 'tenth' : 'hundredth'}.`, a: +r.toFixed(2), w: `Look at the next digit to the right. ${D(x)} rounds to ${D(r, 2)}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.5.NSO.2.1', d, 'mult' + d, 5, d => { const a = d === 1 ? ri(21, 99) : ri(120, 899), b2 = d === 3 ? ri(21, 89) : ri(11, 59);
    return { entry: true, s: d === 3 ? `A theater has ${a} rows with ${b2} seats in each row. How many seats are there?` : `Multiply: ${N(a)} × ${b2}`, a: a * b2, w: `${N(a)} × ${b2} = ${N(a * b2)}.` }; }));
  each([1, 2, 3], d => add(g, W, 'MA.5.NSO.2.2', d, 'div' + d, 5, d => { const dv = d === 1 ? ri(11, 19) : ri(12, 48), q = d === 3 ? ri(101, 250) : ri(12, 95);
    return { entry: true, s: `Divide: ${N(dv * q)} ÷ ${dv}`, a: q, w: `${dv} × ${q} = ${N(dv * q)}.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.5.NSO.2.3', d, 'decas' + d, 6, d => { const a = ri(100, 2000) / (d === 1 ? 10 : 100), b2 = ri(10, 900) / 100, sub = R() < .5;
    if (sub && a <= b2) return null; const r = +(sub ? a - b2 : a + b2).toFixed(2);
    return { entry: true, s: `${sub ? 'Subtract' : 'Add'}: ${D(a)} ${sub ? '−' : '+'} ${D(b2)}`, a: r, w: `Line up the decimal points, then ${sub ? 'subtract' : 'add'}: ${D(r)}.` }; }));
  each([2, 3], d => add(g, F, 'MA.5.NSO.2.4', d, 'decmd' + d, 5, d => { const a = ri(11, 49) / 10, b2 = ri(2, 9) / (d === 2 ? 1 : 10);
    if (R() < .5){ const p = +(a * b2).toFixed(3); return { entry: true, s: `Multiply: ${D(a)} × ${D(b2)}`, a: p, w: `${D(a * 10)} × ${D(b2 * (d === 2 ? 1 : 10))} = ${D(a * 10 * b2 * (d === 2 ? 1 : 10))}, then place the decimal: ${D(p)}.` }; }
    const q = ri(2, 12), dv = ri(2, 9) / 10; return { entry: true, s: `Divide: ${D(q * dv)} ÷ ${D(dv)}`, a: q, w: `${D(dv)} × ${q} = ${D(q * dv)}.` }; }));
  each([1, 2], d => add(g, F, 'MA.5.NSO.2.5', d, 'pow' + d, 5, d => { const x = ri(11, 999) / 10, op = pick([['×', 0.1], ['×', 0.01], ['÷', 0.1], ['÷', 0.01], ['×', 10], ['÷', 100]]), r = op[0] === '×' ? x * op[1] : x / op[1];
    return { s: `What is ${D(x)} ${op[0]} ${D(op[1])}?`, a: D(r, 4), d: [D(op[0] === '×' ? x / op[1] : x * op[1], 4), D(r * 10, 4), D(r / 10, 4)], w: `${op[0]} ${D(op[1])} makes the number ${r < x ? 'smaller' : 'larger'}: each digit moves ${Math.round(Math.abs(Math.log10(r / x)))} place${Math.round(Math.abs(Math.log10(r / x))) > 1 ? 's' : ''} to the ${r < x ? 'right' : 'left'}. ${D(x)} ${op[0]} ${D(op[1])} = ${D(r, 4)}.` }; }));
  const FR2 = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6], [3, 8], [1, 8]];
  each([1, 2, 3], d => add(g, F, 'MA.5.FR.2.1', d, 'fadd' + d, 6, d => { const [a, b2] = pickN(FR2, 2); if (a[1] === b2[1]) return null; const den = a[1] * b2[1] / gcd(a[1], b2[1]), n = a[0] * den / a[1] + (d === 3 ? -1 : 1) * b2[0] * den / b2[1]; if (n <= 0) return null;
    const op = d === 3 ? '−' : '+'; return { s: `What is ${frRaw(...a)} ${op} ${frRaw(...b2)}?`, a: fr(n, den), d: [frRaw(Math.abs(a[0] + (d === 3 ? -b2[0] : b2[0])) || 1, a[1] + b2[1]), fr(n + 1, den), fr(n, den * 2)], w: `Use a common denominator of ${den}: ${a[0] * den / a[1]}/${den} ${op} ${b2[0] * den / b2[1]}/${den} = ${n}/${den}${fr(n, den) !== frRaw(n, den) ? ' = ' + fr(n, den) : ''}.` }; }));
  each([1, 2, 3], d => add(g, F, 'MA.5.FR.2.2', d, 'fmul' + d, 5, d => { if (d === 1){ const [n, dn] = pick(FR2), w = dn * ri(1, 4); return { s: `What is ${n}/${dn} × ${w}?`, a: fr(n * w, dn), d: [fr(n, dn * w), fr(n + w, dn), fr(w, n * dn)], w: `${n}/${dn} of ${w} is ${w} ÷ ${dn} × ${n} = ${fr(n * w, dn)}.` }; }
    const [a, b2] = pickN(FR2, 2); return { s: `What is ${frRaw(...a)} × ${frRaw(...b2)}?`, a: fr(a[0] * b2[0], a[1] * b2[1]), d: [fr(a[0] * b2[1] + b2[0] * a[1], a[1] * b2[1]), frRaw(a[0] + b2[0], a[1] + b2[1]), fr(a[0] * b2[1], a[1] * b2[0])], w: `Multiply numerators and denominators: ${a[0] * b2[0]}/${a[1] * b2[1]}${fr(a[0] * b2[0], a[1] * b2[1]) !== frRaw(a[0] * b2[0], a[1] * b2[1]) ? ' = ' + fr(a[0] * b2[0], a[1] * b2[1]) : ''}.` }; }));
  each([2, 3], d => add(g, F, 'MA.5.FR.2.4', d, 'fdiv' + d, 5, d => { const u = pick([2, 3, 4, 5, 6, 8]), w = ri(2, 9);
    return d === 2 ? { s: `What is ${w} ÷ 1/${u}?`, a: String(w * u), d: [fr(w, u), fr(1, w * u), String(w + u)], w: `There are ${u} ${u === 2 ? 'halves' : 'pieces of size 1/' + u} in each whole, so ${w} × ${u} = ${w * u}.` }
      : { s: `What is 1/${u} ÷ ${w}?`, a: frRaw(1, u * w), d: [fr(w, u), String(u * w), frRaw(w, u * w)], w: `Splitting 1/${u} into ${w} equal parts gives 1/${u * w}.` }; }));
  each([1, 2], d => add(g, F, 'MA.5.FR.1.1', d, 'share' + d, 4, d => { const p = ri(3, 9), w = ri(2, p - 1), th = pick(['pizzas', 'pounds of trail mix', 'sandwiches', 'feet of ribbon']); if (gcd(w, p) > 1 && d === 1) return null;
    return { s: `${p} friends share ${w} ${th} equally. How much does each friend get?`, a: fr(w, p), d: [fr(p, w), frRaw(1, p), frRaw(1, w)].filter(x => x !== fr(w, p)), w: `${w} ÷ ${p} = ${w}/${p}${fr(w, p) !== frRaw(w, p) ? ' = ' + fr(w, p) : ''}.` }; }));
  each([2, 3], d => add(g, A, 'MA.5.AR.1.1', d, 'multi' + d, 6, d => { const nm = pick(NAMES);
    if (d === 2){ const pk = ri(8, 24), need = ri(100, 400); return { entry: true, s: `Pencils come in packs of ${pk}. A school needs ${need} pencils. What is the least number of packs it should buy?`, a: Math.ceil(need / pk), w: `${need} ÷ ${pk} = ${Math.floor(need / pk)} R${need % pk}${need % pk ? '. One more pack covers the rest' : ''}: ${Math.ceil(need / pk)}.` }; }
    const a = ri(3, 6), p = ri(8, 19), b2 = ri(2, 4), q = ri(5, 12), pay = Math.ceil((a * p + b2 * q) / 20) * 20 + 20; return { entry: true, s: `${nm} buys ${a} shirts for $${p} each and ${b2} hats for $${q} each, and pays with $${pay}. How many dollars in change does ${nm} get?`, a: pay - a * p - b2 * q, u: 'dollars', w: `${a} × ${p} = ${a * p}. ${b2} × ${q} = ${b2 * q}. ${pay} − ${a * p + b2 * q} = ${pay - a * p - b2 * q}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.5.AR.2.2', d, 'ooo' + d, 6, d => { const a = ri(2, 9), b2 = ri(2, 9), c = ri(2, 9), e = ri(1, 9);
    if (d === 1) return { entry: true, s: `Evaluate: ${a * b2 + 10} − ${a} × ${b2}`, a: 10, w: `Multiply first: ${a} × ${b2} = ${a * b2}. Then ${a * b2 + 10} − ${a * b2} = 10.` };
    if (d === 2) return { entry: true, s: `Evaluate: ${a} × (${b2} + ${c}) − ${e}`, a: a * (b2 + c) - e, w: `Parentheses: ${b2 + c}. Multiply: ${a * (b2 + c)}. Subtract: ${a * (b2 + c) - e}.` };
    return { entry: true, s: `Evaluate: ${e * c} ÷ ${c} + ${a} × (${b2 + 3} − 3)`, a: e + a * b2, w: `Parentheses: ${b2}. Then ${e * c} ÷ ${c} = ${e} and ${a} × ${b2} = ${a * b2}. ${e} + ${a * b2} = ${e + a * b2}.` }; }));
  each([2, 3], d => add(g, A, 'MA.5.AR.2.4', d, 'unk' + d, 5, d => { const a = ri(6, 15), b2 = ri(7, 14);
    return d === 2 ? { entry: true, s: `What value of n makes this equation true?  n × ${a} = ${a * b2}`, a: b2, w: `${a * b2} ÷ ${a} = ${b2}.` } : { entry: true, s: `What value of n makes this equation true?  ${a} × n + ${b2} = ${a * b2 + b2}`, a: b2, w: `Subtract ${b2}: ${a} × n = ${a * b2}. Divide by ${a}: n = ${b2}.` }; }));
  each([1, 2, 3], d => add(g, A, 'MA.5.AR.3.2', d, 'rule' + d, 5, d => { const m = ri(2, 9), k = ri(1, 9), x = ri(3, 15);
    return { entry: true, s: d === 1 ? `The rule is "multiply by ${m}." If the input is ${x}, what is the output?` : `The rule for a table is: output = input × ${m} + ${k}. What is the output when the input is ${x}?`, a: d === 1 ? m * x : m * x + k, w: d === 1 ? `${x} × ${m} = ${m * x}.` : `${x} × ${m} = ${m * x}. ${m * x} + ${k} = ${m * x + k}.` }; }));
  each([1, 2, 3], d => add(g, G, 'MA.5.GR.3.2', d, 'vol' + d, 6, d => { const l = ri(2, d === 1 ? 5 : 12), w = ri(2, d === 1 ? 4 : 9), h = ri(2, d === 1 ? 3 : 8), u = pick(['inches', 'centimeters', 'feet']);
    if (d === 1) return { entry: true, s: 'The prism is made of cubes that are each 1 cubic unit. What is the volume?', a: l * w * h, u: 'cubic units', fig: { k: 'prism', l, w, h }, w: `${l} × ${w} × ${h} = ${l * w * h} cubic units.` };
    return { entry: true, s: `A box is ${l} ${u} long, ${w} ${u} wide and ${h} ${u} tall. What is its volume in cubic ${u}?`, a: l * w * h, u: 'cubic ' + u, w: `V = l × w × h = ${l} × ${w} × ${h} = ${l * w * h}.` }; }));
  each([2, 3], d => add(g, G, 'MA.5.GR.3.3', d, 'volw' + d, 5, d => { const l = ri(4, 12), w = ri(2, 8), h = ri(2, 6), u = pick(['feet', 'inches']);
    if (d === 2) return { entry: true, s: `A tank has a volume of ${l * w * h} cubic ${u}. It is ${l} ${u} long and ${w} ${u} wide. How tall is it in ${u}?`, a: h, u, w: `${l} × ${w} = ${l * w}. ${l * w * h} ÷ ${l * w} = ${h}.` };
    const h2 = ri(1, 5); return { entry: true, s: `Two boxes are stacked. One is ${l} × ${w} × ${h} ${u} and the other is ${l} × ${w} × ${h2} ${u}. What is their total volume in cubic ${u}?`, a: l * w * (h + h2), u: 'cubic ' + u, w: `${l * w * h} + ${l * w * h2} = ${l * w * (h + h2)}.` }; }));
  each([2, 3], d => add(g, G, 'MA.5.GR.2.1', d, 'decarea' + d, 5, d => { const l = ri(2, 9) + .5, w = ri(2, 6), u = pick(['meters', 'centimeters', 'feet']);
    return d === 2 ? { entry: true, s: `A rectangle is ${D(l)} ${u} long and ${w} ${u} wide. What is its area in square ${u}?`, a: +(l * w).toFixed(2), u: 'square ' + u, w: `${D(l)} × ${w} = ${D(l * w)}.` } : { entry: true, s: `What is the perimeter of a rectangle that is ${D(l)} ${u} long and ${w} ${u} wide?`, a: +(2 * (l + w)).toFixed(2), u, w: `2 × (${D(l)} + ${w}) = ${D(2 * (l + w))}.` }; }));
  each([1, 2], d => add(g, G, 'MA.5.GR.4.1', d, 'coord' + d, 5, d => { const x = ri(1, 7), y = ri(1, 7); if (x === y) return null; const ox = ri(1, 7), oy = ri(1, 7);
    return { s: 'What are the coordinates of point B?', a: `(${x}, ${y})`, d: [`(${y}, ${x})`, `(${x + 1}, ${y})`, `(${x}, ${y - 1 || y + 1})`], fig: { k: 'coord', max: 8, pts: [[x, y, 'B'], [ox, oy, 'A']].filter((p, i) => !i || p[0] !== x || p[1] !== y) }, w: `Go right ${x} along the x-axis, then up ${y}: (${x}, ${y}).` }; }));
  const CV5 = [['hours', 'minutes', 60], ['meters', 'centimeters', 100], ['kilograms', 'grams', 1000], ['feet', 'inches', 12], ['gallons', 'quarts', 4], ['kilometers', 'meters', 1000]];
  each([1, 2, 3], d => add(g, G, 'MA.5.M.1.1', d, 'conv' + d, 5, d => { const [big, small, k] = pick(CV5);
    if (d === 3 && (k === 100 || k === 1000)){ const x = ri(11, 99) / 10; return { entry: true, s: `How many ${small} are in ${D(x)} ${big}?`, a: +(x * k).toFixed(2), u: small, w: `${D(x)} × ${k} = ${D(x * k)}.` }; }
    const n = ri(2, 12), x = d === 1 ? 0 : ri(1, k - 1); return { entry: true, s: x ? `How many ${small} are in ${n} ${big} ${x} ${small}?` : `How many ${small} are in ${n} ${big}?`, a: n * k + x, u: small, w: `${n} × ${k} = ${n * k}${x ? `, plus ${x} = ${n * k + x}` : ''}.` }; }));
  each([2, 3], d => add(g, G, 'MA.5.DP.1.2', d, 'mean' + d, 5, d => { const n = d === 2 ? 4 : 5, m = ri(5, 20), xs = Array.from({ length: n - 1 }, () => ri(m - 4, m + 4)); const last = m * n - xs.reduce((a, b) => a + b, 0); if (last < 0) return null; xs.push(last);
    return { entry: true, s: `Scores: ${pickN(xs, n).join(', ')}. What is the mean (average)?`, a: m, w: `Add them: ${m * n}. Divide by ${n}: ${m}.` }; }));
}

/* ---- Extra templates so every topic practice set has enough questions ---- */
const SOLIDS = { cylinder: ['a can of soup', 'a drum', 'a candle', 'a paper towel roll'], sphere: ['a ball', 'a globe', 'an orange', 'a marble'], cube: ['a number cube', 'an ice cube', 'a toy block'], cone: ['a party hat', 'an ice cream cone', 'a traffic cone'], 'rectangular prism': ['a cereal box', 'a brick', 'a shoe box'] };
const solid = (g, code, cat, d, key, n) => add(g, cat, code, d, key, n, () => { const k = pick(Object.keys(SOLIDS)), o = pick(SOLIDS[k]);
  return { s: `${o[0].toUpperCase() + o.slice(1)} is shaped like a...`, a: k, d: pickN(Object.keys(SOLIDS).filter(x => x !== k), 3), noTop: true, w: `${o[0].toUpperCase() + o.slice(1)} has the shape of a ${k}.` }; });
solid('K', 'MA.K.GR.1.4', 'geo', 2, 'solid', 6); solid('1', 'MA.1.GR.1.4', 'geo', 1, 'solid', 6);
const SYM = [['square', 4], ['rectangle', 2], ['circle', 'more than 6'], ['hexagon', 6], ['triangle', 3]];
{ // Grade 1 length and shapes
  const things = ['pencil', 'marker', 'crayon', 'ribbon', 'straw', 'spoon', 'key', 'leaf'];
  each([1, 2], d => add('1', 'geo', 'MA.1.M.1.1', d, 'clips' + d, 8, d => { const [x, y] = pickN(things, 2), a = ri(3, 12); let b2 = ri(2, 11); if (a === b2) return null;
    return d === 1 ? { s: `A ${x} is ${a} paper clips long. A ${y} is ${b2} paper clips long. Which is longer?`, a: `the ${a > b2 ? x : y}`, d: [`the ${a > b2 ? y : x}`, 'They are the same', 'You cannot tell'], w: `${Math.max(a, b2)} paper clips is more than ${Math.min(a, b2)}.` }
      : { s: `A ${x} is ${a} paper clips long. A ${y} is ${b2} paper clips long. How many paper clips longer is the ${a > b2 ? x : y}?`, a: Math.abs(a - b2), d: [a + b2, Math.max(a, b2)], w: `${Math.max(a, b2)} − ${Math.min(a, b2)} = ${Math.abs(a - b2)}.` }; }));
  each([2, 3], d => add('1', 'geo', 'MA.1.M.1.2', d, 'order' + d, 8, d => { const [x, y, z] = pickN(['rope', 'ribbon', 'string', 'scarf', 'belt', 'hose', 'leash'], 3), long = d === 2;
    return { s: `A ${x} is ${long ? 'longer' : 'shorter'} than a ${y}. The ${y} is ${long ? 'longer' : 'shorter'} than a ${z}. Which is ${long ? 'longest' : 'shortest'}?`, a: `the ${x}`, d: [`the ${y}`, `the ${z}`, 'They are all the same length'], w: `The ${x} is ${long ? 'longer' : 'shorter'} than the ${y}, and the ${y} is ${long ? 'longer' : 'shorter'} than the ${z}, so the ${x} is ${long ? 'longest' : 'shortest'}.` }; }));
  add('1', 'geo', 'MA.1.GR.1.1', 1, 'which', 12, () => { const list = pickN(['triangle', 'square', 'rectangle', 'hexagon', 'circle', 'trapezoid'], 4), t = pick(list);
    return { s: `Which shape is a ${t}?`, a: 'Shape ' + 'ABCD'[list.indexOf(t)], d: list.filter(x => x !== t).map(x => 'Shape ' + 'ABCD'[list.indexOf(x)]), fig: { k: 'shapes', list }, noTop: true, w: `Look at the sides and corners. Shape ${'ABCD'[list.indexOf(t)]} is the ${t}.` }; });
  add('1', 'num', 'MA.1.FR.1.1', 2, 'eqparts', 10, () => { const p = pick([2, 4]), th = pick(['sandwich', 'pizza', 'pancake', 'cake', 'cookie', 'paper']), nm = pick(NAMES);
    return R() < .5 ? { s: `${nm} cuts a ${th} into ${p === 2 ? 'halves' : 'fourths'}. How many equal parts are there?`, a: p, d: [p === 2 ? 4 : 2, p + 1], w: `${p === 2 ? 'Halves' : 'Fourths'} means ${p} equal parts.` }
      : { s: `${nm} shares a ${th} equally with ${p - 1} ${p === 2 ? 'friend' : 'friends'}. What is each person's share called?`, a: p === 2 ? 'a half' : 'a fourth', d: [p === 2 ? 'a fourth' : 'a half', 'a whole', 'a third'], w: `${p} people share equally, so each gets ${p === 2 ? 'a half' : 'a fourth'}.` }; });
}
{ // Grade 2 symmetry
  add('2', 'geo', 'MA.2.GR.1.3', 2, 'sym', 10, () => { const L = ['A', 'H', 'M', 'T', 'O', 'X', 'W', 'U', 'V', 'Y', 'B', 'C', 'D', 'E'], N0 = ['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z', 'Q'], a = pick(L);
    return { s: 'Which capital letter has a line of symmetry?', a, d: pickN(N0, 3), noTop: true, w: `${a} can be folded so both halves match. The others cannot.` }; });
  add('2', 'geo', 'MA.2.GR.1.3', 3, 'symn', 6, () => { const [sh, n] = pick(SYM.slice(0, 2).concat([SYM[4]])), sides = sh === 'triangle' ? 'A triangle with 3 equal sides' : `A ${sh}${sh === 'rectangle' ? ' that is not a square' : ''}`;
    return { s: `${sides}. How many lines of symmetry does it have?`, a: n, d: [n + 1, n === 2 ? 4 : n - 1, 1], w: `${sides} can be folded to match in ${n} ways.` }; });
  add('2', 'geo', 'MA.2.GR.1.1', 2, 'names', 10, () => { const list = pickN(['triangle', 'square', 'pentagon', 'hexagon', 'trapezoid', 'rhombus', 'rectangle'], 3), t = pick(list);
    return { s: `Which shape is a ${t}?`, a: 'Shape ' + 'ABC'[list.indexOf(t)], d: list.filter(x => x !== t).map(x => 'Shape ' + 'ABC'[list.indexOf(x)]), fig: { k: 'shapes', list }, noTop: true, w: `Count the sides and look at the corners. Shape ${'ABC'[list.indexOf(t)]} is the ${t}.` }; });
}
{ // Grade 3 extra topics
  const g = '3';
  each([1, 2, 3], d => add(g, 'frac', 'MA.3.FR.2.2', d, 'wholefr' + d, 6, d => { const w = ri(1, 6), dn = pick([1, 2, 3, 4, 6, 8]);
    if (d === 1){ const n = ri(2, 8); return { s: `Which fraction is equal to 1 whole?`, a: frRaw(n, n), d: [frRaw(1, n), frRaw(n, 1), frRaw(n - 1, n)], w: `When the numerator and denominator are the same, the fraction names 1 whole: ${n}/${n} = 1.` }; }
    if (d === 2) return { s: `Which fraction is equal to the whole number ${w}?`, a: frRaw(w, 1), d: [frRaw(1, w), frRaw(w, w), frRaw(w + 1, 1)], w: `${w}/1 means ${w} wholes, each in 1 part, so ${w}/1 = ${w}.` };
    const k = pick([2, 3, 4, 6, 8]); return { s: `The fraction ${w * k}/${k} is equal to which whole number?`, a: w, d: [w * k, k, w + 1], w: `${k}/${k} is 1 whole, so ${w * k}/${k} is ${w} wholes: ${w}.` }; }));
  each([2, 3], d => add(g, 'geo', 'MA.3.DP.1.2', d, 'lplot' + d, 10, d => { const th = pick([['shells', 'inches long'], ['plants', 'inches tall'], ['ribbons', 'feet long'], ['leaves', 'inches long']]), min = ri(1, 4), vals = [0, 1, 2, 3, 4].map(i => min + i), cnt = vals.map(() => ri(0, 6));
    const fig = { k: 'lplot', vals, cnt, label: `Length of ${th[0]} (${th[1].split(' ')[0]})` }, i = ri(0, 4), j = (i + ri(1, 4)) % 5;
    if (d === 2) return { entry: true, s: `The line plot shows ${th[0]} the class measured. How many ${th[0]} are ${vals[i]} ${th[1]}?`, a: cnt[i], fig, w: `Count the X marks above ${vals[i]}: ${cnt[i]}.` };
    const t = R() < .5; if (t) return { entry: true, s: `The line plot shows ${th[0]} the class measured. How many ${th[0]} are ${vals[3]} ${th[1].split(' ')[0]} or longer?`.replace(' or longer', th[1].includes('tall') ? ' or taller' : ' or longer'), a: cnt[3] + cnt[4], fig, w: `${vals[3]}: ${cnt[3]}, ${vals[4]}: ${cnt[4]}. ${cnt[3]} + ${cnt[4]} = ${cnt[3] + cnt[4]}.` };
    if (cnt[i] === cnt[j]) return null; const [hi, lo] = cnt[i] > cnt[j] ? [i, j] : [j, i];
    return { entry: true, s: `The line plot shows ${th[0]} the class measured. How many more ${th[0]} are ${vals[hi]} ${th[1]} than ${vals[lo]} ${th[1]}?`, a: cnt[hi] - cnt[lo], fig, w: `${cnt[hi]} − ${cnt[lo]} = ${cnt[hi] - cnt[lo]}.` }; }));
  each([1, 2], d => add(g, 'geo', 'MA.3.DP.1.2', d, 'spicto' + d, 8, d => { const per = d === 1 ? 2 : pick([5, 10]), names = pickN(NAMES, 3), v = [ri(1, 6), ri(1, 6), ri(1, 6)], rows = names.map((n, i) => [n, v[i]]), i = ri(0, 2), fig = { k: 'picto', rows, per, unit: 'books', title: 'Books read this month' };
    return R() < .5 ? { entry: true, s: `The picture graph shows books read this month. How many books did ${names[i]} read?`, a: v[i] * per, fig, w: `${v[i]} stars × ${per} books each = ${v[i] * per}.` }
      : { entry: true, s: `The picture graph shows books read this month. How many books did the three children read in all?`, a: (v[0] + v[1] + v[2]) * per, fig, w: `${v[0] + v[1] + v[2]} stars × ${per} = ${(v[0] + v[1] + v[2]) * per} books.` }; }));
  const QP = { square: '4 equal sides and 4 right angles', rectangle: '4 right angles, with opposite sides equal', rhombus: '4 equal sides', trapezoid: 'exactly one pair of parallel sides', parallelogram: 'two pairs of parallel sides' };
  each([1, 2, 3], d => add(g, 'geo', 'MA.3.GR.1.2', d, 'quad' + d, 8, d => {
    if (d === 1){ const list = pickN(['triangle', 'pentagon', 'hexagon', 'circle', 'square', 'rectangle', 'trapezoid', 'rhombus'], 3); const q = list.filter(x => ['square', 'rectangle', 'trapezoid', 'rhombus'].includes(x)); if (q.length !== 1) return null;
      return { s: 'Which shape is a quadrilateral?', a: 'Shape ' + 'ABC'[list.indexOf(q[0])], d: list.filter(x => x !== q[0]).map(x => 'Shape ' + 'ABC'[list.indexOf(x)]).concat(['None of them']), fig: { k: 'shapes', list }, noTop: true, w: `A quadrilateral has 4 sides. Shape ${'ABC'[list.indexOf(q[0])]} has 4 sides.` }; }
    const k = pick(Object.keys(QP)); if (d === 2) return { s: `Which quadrilateral always has ${QP[k]}?`, a: k === 'rhombus' ? 'rhombus' : k, d: Object.keys(QP).filter(x => x !== k && !(k === 'rhombus' && x === 'square') && !(k === 'parallelogram' && ['square', 'rectangle', 'rhombus'].includes(x)) && !(k === 'rectangle' && x === 'square')).slice(0, 3), noTop: true, w: `A ${k} always has ${QP[k]}.` };
    const st = pick([['A square is always a rectangle.', 'true', 'A square has 4 right angles, so it is a special rectangle.'], ['A rectangle is always a square.', 'false', 'A rectangle does not always have 4 equal sides.'], ['A square is always a rhombus.', 'true', 'A square has 4 equal sides, so it is a special rhombus.'], ['A rhombus is always a square.', 'false', 'A rhombus does not always have right angles.'], ['A trapezoid is always a parallelogram.', 'false', 'A trapezoid has only one pair of parallel sides.'], ['Every rectangle is a quadrilateral.', 'true', 'A rectangle has 4 sides.'], ['Every quadrilateral has 4 right angles.', 'false', 'A trapezoid or rhombus can have no right angles.']]);
    return { s: `True or false? ${st[0]}`, a: st[1], d: [st[1] === 'true' ? 'false' : 'true', 'It depends on the size', 'Only sometimes for small shapes'], noTop: true, w: st[2] }; }));
  each([1, 2, 3], d => add(g, 'frac', 'MA.3.FR.1.1', d, 'earea' + d, 8, d => { const n = pick([2, 3, 4, 6, 8]), th = pick(['rectangle', 'square garden', 'poster', 'flag', 'tile']);
    if (d === 1) return { s: `A ${th} is split into ${n} parts with equal area. What fraction of the whole area is one part?`, a: frRaw(1, n), d: [frRaw(n, 1), frRaw(1, n + 1), frRaw(n - 1, n)], w: `${n} equal-area parts: each part is 1/${n} of the whole.` };
    const A = n * ri(2, 6); if (d === 2) return { entry: true, s: `A ${th} has an area of ${A} square feet. It is split into ${n} parts with equal area. What is the area of each part in square feet?`, a: A / n, u: 'square feet', w: `${A} ÷ ${n} = ${A / n} square feet. Each part is 1/${n} of the area.` };
    const k = ri(2, n - 1 || 1); if (k >= n) return null; return { s: `A ${th} is split into ${n} parts with equal area. ${k} parts are painted. What fraction of the area is painted?`, a: frRaw(k, n), d: [frRaw(1, n), frRaw(n - k, n), frRaw(k, n - k)], w: `${k} of the ${n} equal-area parts: ${k}/${n}.` }; }));
  add(g, 'geo', 'MA.3.GR.1.3', 2, 'sym', 10, () => { const L = ['A', 'H', 'M', 'T', 'O', 'X', 'W', 'U', 'V', 'Y', 'B', 'C', 'D', 'E', 'I'], N0 = ['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z', 'Q'], a = pick(L);
    return { s: 'Which capital letter has a line of symmetry?', a, d: pickN(N0, 3), noTop: true, w: `${a} can be folded along a line so both halves match.` }; });
  add(g, 'geo', 'MA.3.GR.1.3', 3, 'symn', 6, () => { const [sh, n] = pick(SYM.filter(x => typeof x[1] === 'number')), name = sh === 'triangle' ? 'a triangle with 3 equal sides' : sh === 'hexagon' ? 'a hexagon with all sides equal' : sh === 'rectangle' ? 'a rectangle that is not a square' : 'a square';
    return { entry: true, s: `How many lines of symmetry does ${name} have?`, a: n, w: `${name[0].toUpperCase() + name.slice(1)} has ${n} lines of symmetry.` }; });
  add(g, 'geo', 'MA.3.GR.1.1', 2, 'lines', 8, () => { const q = pick([['two lines that never cross and stay the same distance apart', 'parallel lines', ['perpendicular lines', 'intersecting rays', 'line segments']], ['two lines that cross to make square corners', 'perpendicular lines', ['parallel lines', 'line segments', 'rays']], ['part of a line with two endpoints', 'a line segment', ['a ray', 'a line', 'a point']], ['part of a line with one endpoint that goes on forever in one direction', 'a ray', ['a line segment', 'a line', 'an angle']], ['two rays that share an endpoint', 'an angle', ['parallel lines', 'a line segment', 'a point']]]);
    return { s: `What do you call ${q[0]}?`, a: q[1], d: q[2], noTop: true, w: `That is the meaning of ${q[1]}.` }; });
  const LQ = ['juice', 'water', 'lemonade', 'milk', 'soup'];
  each([1, 2, 3], d => add(g, 'geo', 'MA.3.M.1.2', d, 'liq' + d + 'x', 10, d => { const nm = pick(NAMES), l = pick(LQ), u = d === 1 ? 'liters' : pick(['liters', 'milliliters']), m = u === 'milliliters' ? 50 : 1;
    if (d === 1){ const a = ri(2, 9), b2 = ri(1, 9); return { entry: true, s: `A pitcher has ${a} liters of ${l}. ${nm} adds ${b2} more liters. How many liters are in the pitcher now?`, a: a + b2, u: 'liters', w: `${a} + ${b2} = ${a + b2} liters.` }; }
    if (d === 2){ const c = ri(2, 6), e = ri(2, 9) * m; return { entry: true, s: `Each bottle holds ${e} ${u} of ${l}. How many ${u} are in ${c} bottles?`, a: c * e, u, w: `${c} × ${e} = ${c * e} ${u}.` }; }
    const c = ri(2, 6), e = ri(2, 9) * m; return { entry: true, s: `${nm} pours ${c * e} ${u} of ${l} equally into ${c} cups. How many ${u} are in each cup?`, a: e, u, w: `${c * e} ÷ ${c} = ${e} ${u}.` }; }));
  each([1, 2, 3], d => add(g, 'geo', 'MA.3.M.1.2', d, 'mass' + d + 'x', 10, d => { const nm = pick(NAMES), th = pick(['apples', 'books', 'rocks', 'potatoes', 'bags of rice']), u = d === 3 ? 'grams' : pick(['kilograms', 'grams']), m = u === 'grams' ? 100 : 1;
    if (d === 1){ const a = ri(2, 9) * m, b2 = ri(1, 9) * m; return { entry: true, s: `A box of ${th} has a mass of ${a} ${u}. Another box has a mass of ${b2} ${u}. What is the total mass in ${u}?`, a: a + b2, u, w: `${a} + ${b2} = ${a + b2} ${u}.` }; }
    if (d === 2){ const a = ri(5, 15) * m, b2 = ri(1, 4) * m; return { entry: true, s: `A bag of ${th} has a mass of ${a} ${u}. ${nm} takes out ${b2} ${u}. What is the mass of the bag now?`, a: a - b2, u, w: `${a} − ${b2} = ${a - b2} ${u}.` }; }
    const c = ri(2, 9), e = ri(2, 9) * 10; return { entry: true, s: `Each of ${c} ${th} has a mass of ${e} grams. What is their total mass in grams?`, a: c * e, u: 'grams', w: `${c} × ${e} = ${c * e} grams.` }; }));
  add(g, 'geo', 'MA.3.M.1.1', 1, 'unitlm', 10, () => { const q = pick([['the water in a bathtub', 'liters', ['grams', 'kilograms', 'milliliters']], ['the juice in a small cup', 'milliliters', ['kilograms', 'liters', 'grams']], ['the mass of a paper clip', 'grams', ['kilograms', 'liters', 'milliliters']], ['the mass of a dog', 'kilograms', ['grams', 'liters', 'milliliters']], ['the mass of a pencil', 'grams', ['kilograms', 'liters', 'meters']], ['the water in a fish tank', 'liters', ['milliliters', 'grams', 'kilograms']], ['the medicine in a spoon', 'milliliters', ['liters', 'kilograms', 'grams']], ['the mass of a watermelon', 'kilograms', ['grams', 'liters', 'milliliters']]]);
    return { s: `Which unit is best for measuring ${q[0]}?`, a: q[1], d: q[2], noTop: true, w: `${q[1][0].toUpperCase() + q[1].slice(1)} fit the size of ${q[0]}.` }; });
  each([1, 2], d => add(g, 'frac', 'MA.3.FR.2.2', d, 'equivx' + d, 10, d => { const dn = pick([2, 3, 4]), n = ri(1, dn - 1), m = pick(d === 1 ? [2] : [2, 3, 4]); if (dn * m > 8 && d === 1) return null; if (dn * m > 12) return null;
    return R() < .5 ? { s: `Complete: ${n}/${dn} = ☐/${dn * m}`, a: n * m, d: [n + m, n * m + 1, dn * m - n], w: `The denominator was multiplied by ${m}, so multiply the numerator by ${m}: ${n * m}.` }
      : { s: `Which fraction is equivalent to ${n * m}/${dn * m}?`, a: frRaw(n, dn), d: [frRaw(n * m, dn), frRaw(n, dn * m), frRaw(n + 1, dn + 1)], w: `Divide the numerator and denominator by ${m}: ${n}/${dn}.` }; }));
}
{ // Grade 4 extras
  each([1, 2, 3], d => add('4', 'whole', 'MA.4.NSO.2.5', d, 'est' + d, 8, d => { const r1 = n => { const p = 10 ** (String(n).length - 1); return Math.round(n / p) * p; };
    if (d === 1){ const a = ri(110, 899), b2 = ri(110, 899); return { s: `Which is the best estimate of ${a} + ${b2}?`, a: r1(a) + r1(b2), d: [r1(a) + r1(b2) + 200, r1(a) + r1(b2) - 200, a + b2 + 1000], noTop: true, f: N, w: `Round to the nearest hundred: ${r1(a)} + ${r1(b2)} = ${N(r1(a) + r1(b2))}.` }; }
    const a = d === 2 ? ri(21, 98) : ri(110, 980), b2 = ri(12, 89), e = r1(a) * r1(b2);
    return { s: `Estimate ${a} × ${b2} by rounding each number to its greatest place.`, a: e, d: [e * 10, e / 10, r1(a) * b2 === e ? e + r1(a) * 10 : r1(a) * b2], noTop: true, w: `${a} rounds to ${r1(a)} and ${b2} rounds to ${r1(b2)}. ${r1(a)} × ${r1(b2)} = ${N(e)}.` }; }));
  each([2, 3], d => add('4', 'whole', 'MA.4.AR.3.2', d, 'patx' + d, 8, d => { const s0 = ri(60, 200), k = ri(3, 12);
    return d === 2 ? { entry: true, s: `A pattern starts at ${s0} and follows the rule "subtract ${k}." What is the 5th number?`, a: s0 - 4 * k, w: `Subtract ${k} four times: ${s0 - k}, ${s0 - 2 * k}, ${s0 - 3 * k}, ${s0 - 4 * k}.` }
      : { entry: true, s: `A pattern starts at ${k} and follows the rule "add ${k}, then add ${k} again." Which number is the 6th number in the pattern?`.replace(`"add ${k}, then add ${k} again."`, `"add ${k}."`), a: 6 * k, w: `${k}, ${2 * k}, ${3 * k}, ${4 * k}, ${5 * k}, ${6 * k}. The numbers are multiples of ${k}.` }; }));
}
{ // Grade 5 shapes and solids
  each([1, 2, 3], d => add('5', 'geo', 'MA.5.GR.1.2', d, 'solids' + d, 6, d => { const S = { 'rectangular prism': [6, 12, 8], cube: [6, 12, 8], 'triangular prism': [5, 9, 6], 'square pyramid': [5, 8, 5], 'triangular pyramid': [4, 6, 4] }, k = pick(Object.keys(S)), part = d === 1 ? 0 : d === 2 ? 2 : 1, nm = ['faces', 'edges', 'vertices'][part];
    return { entry: true, s: `How many ${nm} does a ${k} have?`, a: S[k][part], w: `A ${k} has ${S[k][0]} faces, ${S[k][1]} edges and ${S[k][2]} vertices.` }; }));
  each([1, 2], d => add('5', 'geo', 'MA.5.GR.1.1', d, 'tri' + d, 8, d => { const q = d === 1 ? pick([['all three sides equal', 'equilateral', ['isosceles', 'scalene', 'right']], ['no sides equal', 'scalene', ['isosceles', 'equilateral', 'acute']], ['exactly two sides equal', 'isosceles', ['scalene', 'equilateral', 'obtuse']]]) : pick([['one right angle', 'right', ['acute', 'obtuse', 'equilateral']], ['one angle greater than 90°', 'obtuse', ['acute', 'right', 'equilateral']], ['three angles less than 90°', 'acute', ['obtuse', 'right', 'scalene']]]);
    const ang = d === 2 ? (q[1] === 'right' ? [90, ri(20, 70)] : q[1] === 'obtuse' ? [ri(100, 140), ri(15, 35)] : [ri(50, 70), ri(50, 70)]) : null;
    return { s: ang ? `A triangle has angles of ${ang[0]}°, ${ang[1]}° and ${180 - ang[0] - ang[1]}°. What kind of triangle is it?` : `A triangle has ${q[0]}. What kind of triangle is it?`, a: q[1], d: q[2], noTop: true, w: `A triangle with ${q[0]} is ${q[1]}.` }; }));
}

{ // Grade 3: fractions on a number line, ordering fractions, estimating sums and differences
  const g = '3';
  each([1, 2, 3], d => add(g, 'frac', 'MA.3.FR.1.2', d, 'nline' + d, 8, d => { const den = pick(d === 1 ? [2, 3, 4] : [3, 4, 6, 8]), max = d === 3 ? 2 : 1, pt = ri(1, den * max - 1); if (pt % den === 0) return null;
    return { s: 'What fraction does point P show on the number line?', a: frRaw(pt, den), d: [frRaw(pt, den + 1), frRaw(pt + 1, den), frRaw(den, pt), frRaw(pt - 1 || pt + 2, den)], fig: { k: 'nline', den, max, pt }, noTop: true,
      w: `Each whole is split into ${den} equal parts, so each part is 1/${den}. Point P is ${pt} ${pt === 1 ? 'part' : 'parts'} from 0: ${pt}/${den}.` }; }));
  each([1, 2, 3], d => add(g, 'frac', 'MA.3.FR.2.1', d, 'order' + d, 8, d => { const same = d === 1 ? 'den' : d === 2 ? 'num' : pick(['den', 'num']), big = R() < .5;
    let fs; if (same === 'den'){ const den = pick([4, 6, 8]); fs = pickN([1, 2, 3, 4, 5, 6, 7].filter(x => x < den), 3).map(n => [n, den]); } else { const n = ri(1, 3); fs = pickN([2, 3, 4, 6, 8].filter(x => x > n), 3).map(dd => [n, dd]); }
    if (fs.length < 3) return null; const v = f => f[0] / f[1], ord = fs.slice().sort((a, b2) => big ? v(b2) - v(a) : v(a) - v(b2)), L = a => a.map(f => frRaw(...f)).join(', ');
    return { s: `Which list is in order from ${big ? 'greatest to least' : 'least to greatest'}?`, a: L(ord), d: [L(ord.slice().reverse()), L([ord[1], ord[0], ord[2]]), L([ord[0], ord[2], ord[1]])], noTop: true,
      w: same === 'den' ? 'The parts are the same size, so compare the numerators.' : 'The numerators are the same. More equal parts means smaller parts, so a bigger denominator means a smaller fraction.' }; }));
  each([1, 2, 3], d => add(g, 'add', 'MA.3.NSO.2.1', d, 'estim' + d, 8, d => { const sub = d === 3 || R() < .4, to = d === 1 ? 10 : 100, a = d === 1 ? ri(21, 89) : ri(210, 890), b2 = d === 1 ? ri(11, a - 5) : ri(110, a - 50);
    const r = x => Math.round(x / to) * to; if (a % to === to / 2 || b2 % to === to / 2) return null; const e = sub ? r(a) - r(b2) : r(a) + r(b2);
    return { s: `Estimate ${a} ${sub ? '−' : '+'} ${b2} by rounding each number to the nearest ${to === 10 ? 'ten' : 'hundred'}.`, a: e, d: [sub ? a - b2 : a + b2, e + to, e - to], noTop: true,
      w: `${a} rounds to ${r(a)} and ${b2} rounds to ${r(b2)}. ${r(a)} ${sub ? '−' : '+'} ${r(b2)} = ${e}.` }; }));
}

{ // Grade 4 and 5 gaps found against the full B.E.S.T. benchmark list (fact fluency, 3-digit by 2-digit, data displays, money)
  const STEMS = [['Points scored in each game', 'points'], ['Minutes spent reading each day', 'minutes'], ['Heights of plants (cm)', 'centimeters'], ['Number of jumps in one minute', 'jumps']];
  const median = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  each([1, 2, 3], d => add('4', 'whole', 'MA.4.NSO.2.1', d, 'facts' + d, 10, d => { const a = ri(d === 1 ? 2 : 3, d === 1 ? 9 : 12), b2 = ri(2, d === 1 ? 9 : 12), p = a * b2, t = d === 1 ? 0 : d === 2 ? ri(0, 1) : ri(1, 2);
    if (t === 0) return { entry: true, s: `Multiply: ${a} × ${b2} = ☐`, a: p, w: `${a} × ${b2} = ${p}.` };
    if (t === 1) return { entry: true, s: `Find the missing factor: ${a} × ☐ = ${p}`, a: b2, w: `Think ${p} ÷ ${a} = ${b2}, so ${a} × ${b2} = ${p}.` };
    return { entry: true, s: `Divide: ${p} ÷ ${a} = ☐`, a: b2, w: `${a} × ${b2} = ${p}, so ${p} ÷ ${a} = ${b2}.` }; }));
  each([1, 2, 3], d => add('4', 'whole', 'MA.4.NSO.2.2', d, 'm32' + d, 10, d => { const a = ri(101, 989), b2 = d === 1 ? ri(3, 9) : d === 2 ? ri(2, 9) * 10 : ri(12, 89), p = a * b2;
    if (d < 3) return { s: `What is ${a} × ${b2}?`, a: p, d: [p + b2, p - a, (a + 10) * b2, d === 2 ? a * (b2 / 10) : p + 100], noTop: true, f: N, w: d === 1 ? `${a} × ${b2}: ${Math.floor(a / 100) * 100} × ${b2} + ${a % 100} × ${b2} = ${N(Math.floor(a / 100) * 100 * b2)} + ${N(a % 100 * b2)} = ${N(p)}.` : `${a} × ${b2 / 10} = ${N(a * b2 / 10)}, then times 10: ${N(p)}.` };
    const th = pick([['A school orders', 'boxes of pencils', 'pencils'], ['A farm packs', 'crates of apples', 'apples'], ['A theater has', 'rows of seats', 'seats'], ['A store gets', 'cases of water bottles', 'bottles']]);
    return { entry: true, s: `${th[0]} ${b2} ${th[1]}. Each one has ${a} ${th[2]}. How many ${th[2]} is that in all?`, a: p, w: `${a} × ${b2} = ${a} × ${b2 - b2 % 10} + ${a} × ${b2 % 10} = ${N(a * (b2 - b2 % 10))} + ${N(a * (b2 % 10))} = ${N(p)}.` }; }));
  each([1, 2, 3], d => add('4', 'geo', 'MA.4.DP.1.1', d, 'stem' + d, 10, d => { const [title, u] = pick(STEMS), s0 = ri(1, 6), n = ri(7, 11), data = Array.from({ length: n }, () => ri(s0 * 10, s0 * 10 + 29)).sort((x, y) => x - y), fig = { k: 'stem', data, title };
    const mx = data[n - 1], mn = data[0], cut = data[ri(2, n - 3)];
    if (d === 1) return R() < .5 ? { entry: true, s: `The stem-and-leaf plot shows ${title.toLowerCase()}. What is the greatest value?`, a: mx, fig, w: `Read the last stem and its largest leaf: ${Math.floor(mx / 10)} | ${mx % 10} means ${mx}.` }
      : { entry: true, s: `The stem-and-leaf plot shows ${title.toLowerCase()}. How many values are in the plot?`, a: n, fig, w: `Count every leaf: there are ${n}.` };
    if (d === 2){ const c = data.filter(x => x > cut).length; return { entry: true, s: `The stem-and-leaf plot shows ${title.toLowerCase()}. How many values are greater than ${cut}?`, a: c, fig, w: `Count the leaves that stand for numbers above ${cut}: ${c}.` }; }
    return { entry: true, s: `The stem-and-leaf plot shows ${title.toLowerCase()}. What is the range of the data?`, a: mx - mn, fig, w: `Range = greatest − least = ${mx} − ${mn} = ${mx - mn}.` }; }));
  const LPF = [['Lengths of ribbons', 'inch'], ['Lengths of worms', 'inch'], ['Rainfall each day', 'inch'], ['Weights of puppies', 'pound']];
  const lpf = (g, code, key, d) => add(g, 'geo', code, d, key + d, 8, d => { const [title, u] = pick(LPF), den = d === 1 ? 2 : pick([4, 8]), st = ri(1, 3) * den, vals = [0, 1, 2, 3, 4].map(i => st + i), cnt = vals.map(() => ri(0, 5)), lab = v => fr(v, den), un = v => u === 'inch' ? (v === den ? 'inch' : 'inches') : (v === den ? 'pound' : 'pounds'), fig = { k: 'lplot', vals: vals.map(lab), cnt, label: `${title} (${u === 'inch' ? 'inches' : 'pounds'})` }, i = ri(0, 4);
    if (d === 1){ if (!cnt[i]) return null; return { entry: true, s: `The line plot shows ${title.toLowerCase()}. How many measurements are ${lab(vals[i])} ${un(vals[i])}?`, a: cnt[i], fig, w: `Count the X marks above ${lab(vals[i])}: ${cnt[i]}.` }; }
    const nz = vals.filter((_, k) => cnt[k]), lo = nz[0], hi = nz[nz.length - 1]; if (nz.length < 2) return null;
    return { s: `The line plot shows ${title.toLowerCase()}. What is the difference between the greatest and least measurements?`, a: fr(hi - lo, den), d: [fr(hi - lo + 1, den), fr(hi + lo, den), fr(hi - lo + 2, den), hi - lo > 1 ? fr(hi - lo - 1, den) : fr(hi, den)], noTop: true, fig, w: `The greatest is ${lab(hi)} and the least is ${lab(lo)}. ${lab(hi)} − ${lab(lo)} = ${fr(hi - lo, den)} ${un(hi - lo)}.`.replace(/ 0 (inches|pounds)/, ' 0') }; });
  each([1, 2], d => lpf('4', 'MA.4.DP.1.1', 'lpf', d));
  each([1, 2], d => lpf('5', 'MA.5.DP.1.1', 'lpf', d));
  const LG = [['Temperature at noon', '°F', 12, 18, 'day'], ['Height of a bean plant', 'cm', 1, 8, 'week'], ['Books checked out', 'books', 2, 12, 'day'], ['Visitors to the park', 'visitors', 4, 18, 'day']];
  each([1, 2, 3], d => add('5', 'geo', 'MA.5.DP.1.1', d, 'lgraph' + d, 10, d => { const [title, u, lo, hi, per] = pick(LG), labels = per === 'day' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];
    let v = labels.map(() => ri(lo, hi) * 5); if (title.includes('plant')) v = v.sort((x, y) => x - y); if (new Set(v).size < 5) return null;
    const fig = { k: 'lgraph', labels, v, title: `${title} (${u})` }, i = ri(0, 3), unit = u === '°F' ? ' degrees' : ' ' + u;
    if (d === 1){ const j = ri(0, 4); return { entry: true, s: `The line graph shows ${title.toLowerCase()}. What was the value on ${labels[j]}?`, a: v[j], fig, w: `Find ${labels[j]} on the bottom, go up to the point, and read across: ${v[j]}.` }; }
    if (d === 2){ const mxI = v.indexOf(Math.max(...v)); return { s: `The line graph shows ${title.toLowerCase()}. On which ${per} was it greatest?`, a: labels[mxI], d: labels.filter((_, k) => k !== mxI), noTop: true, fig, w: `The highest point is above ${labels[mxI]} (${v[mxI]}).` }; }
    return { entry: true, s: `The line graph shows ${title.toLowerCase()}. How much did it change from ${labels[i]} to ${labels[i + 1]}?`, a: Math.abs(v[i + 1] - v[i]), fig, w: `${Math.max(v[i], v[i + 1])} − ${Math.min(v[i], v[i + 1])} = ${Math.abs(v[i + 1] - v[i])}. It went ${v[i + 1] > v[i] ? 'up' : 'down'} by ${Math.abs(v[i + 1] - v[i])}${unit}.` }; }));
  const ITEMS = [['notebook', 1.25, 3.75], ['sandwich', 3.5, 6.95], ['ticket', 4.25, 9.5], ['book', 5.99, 12.49], ['pack of markers', 2.39, 7.89], ['smoothie', 2.75, 5.25]];
  each([1, 2, 3], d => add('5', 'geo', 'MA.5.M.2.1', d, 'money' + d, 10, d => { const nm = pick(NAMES), [it, lo, hi] = pick(ITEMS), c = Math.round((lo + R() * (hi - lo)) * 4) / 4, k = ri(2, d === 1 ? 3 : 6), pay = d === 3 ? pick([20, 50]) : 0;
    const P2 = x => Math.round(x * 100) / 100, tot = P2(c * k), mny = x => $(x), plu = it === 'pack of markers' ? 'packs of markers' : it + 's';
    if (d === 1) return { s: `${nm} buys ${k} ${plu} for ${mny(c)} each. How much does ${nm} spend?`, a: tot, d: [P2(c + k), P2(tot + c), P2(tot - c)], f: mny, noTop: true, w: `${k} × ${mny(c)} = ${mny(tot)}.` };
    if (d === 2){ const x = P2(ri(1, 4) + ri(0, 3) * .25); const t2 = P2(tot + x); return { s: `${nm} buys ${k} ${plu} for ${mny(c)} each and a bookmark for ${mny(x)}. What is the total cost?`, a: t2, d: [P2(tot), P2(c + x), P2(t2 + c)], f: mny, noTop: true, w: `${k} × ${mny(c)} = ${mny(tot)}. ${mny(tot)} + ${mny(x)} = ${mny(t2)}.` }; }
    if (tot >= pay) return null; const ch = P2(pay - tot);
    return { s: `${nm} buys ${k} ${plu} for ${mny(c)} each and pays with a $${pay} bill. How much change should ${nm} get?`, a: ch, d: [P2(pay - c), P2(ch + c), P2(ch - 1)].filter(x => x > 0), f: mny, noTop: true, w: `Cost: ${k} × ${mny(c)} = ${mny(tot)}. Change: $${pay}.00 − ${mny(tot)} = ${mny(ch)}.` }; }));
}
{ // Grade 5: classifying quadrilaterals in a hierarchy (MA.5.GR.1.1)
  const Q5 = [['a quadrilateral with exactly one pair of parallel sides', 'trapezoid', ['parallelogram', 'rhombus', 'rectangle']],
    ['a quadrilateral with two pairs of parallel sides', 'parallelogram', ['trapezoid', 'kite', 'triangle']],
    ['a parallelogram with four right angles', 'rectangle', ['rhombus', 'trapezoid', 'kite']],
    ['a parallelogram with four equal sides', 'rhombus', ['rectangle', 'trapezoid', 'kite']],
    ['a rectangle with four equal sides', 'square', ['rhombus that is not a square', 'trapezoid', 'kite']],
    ['a quadrilateral with two pairs of equal adjacent sides and no parallel sides', 'kite', ['rhombus', 'parallelogram', 'trapezoid']]];
  const TF = [['Every square is a rectangle.', 'true', 'A square has four right angles, so it is a special rectangle.'], ['Every rectangle is a square.', 'false', 'A rectangle does not need four equal sides.'],
    ['Every rhombus is a parallelogram.', 'true', 'A rhombus has two pairs of parallel sides.'], ['Every parallelogram is a rhombus.', 'false', 'A parallelogram does not need four equal sides.'],
    ['Every square is a rhombus.', 'true', 'A square has four equal sides.'], ['Every rectangle is a parallelogram.', 'true', 'A rectangle has two pairs of parallel sides.'],
    ['Every trapezoid is a parallelogram.', 'false', 'A trapezoid (as defined here) has exactly one pair of parallel sides.'], ['Every parallelogram is a quadrilateral.', 'true', 'A parallelogram has four sides.']];
  const ALL = [['square', 'quadrilateral, parallelogram, rectangle, rhombus', ['quadrilateral, trapezoid', 'parallelogram, kite', 'rectangle only']],
    ['rectangle', 'quadrilateral, parallelogram', ['quadrilateral, rhombus', 'square, rhombus', 'trapezoid only']],
    ['rhombus', 'quadrilateral, parallelogram', ['quadrilateral, rectangle', 'square only', 'trapezoid, kite']]];
  each([1, 2, 3], d => add('5', 'geo', 'MA.5.GR.1.1', d, 'quad5' + d, 8, d => {
    if (d === 1){ const q = pick(Q5); return { s: `What is the most specific name for ${q[0]}?`, a: q[1], d: q[2], noTop: true, w: `${q[0][0].toUpperCase() + q[0].slice(1)} is a ${q[1]}.` }; }
    if (d === 2){ const t = pick(TF); return { s: `True or false? ${t[0]}`, a: t[1], d: [t[1] === 'true' ? 'false' : 'true', 'Only if it is large', 'Only if it is drawn on a grid'], noTop: true, w: t[2] }; }
    const q = pick(ALL); return { s: `Which list names every category a ${q[0]} always belongs to?`, a: q[1], d: q[2], noTop: true, w: `A ${q[0]} always belongs to: ${q[1]}.` }; }));
}
}
