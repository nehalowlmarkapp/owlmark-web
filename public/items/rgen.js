/* Owlmark reading word-skill generators for K-2 (rhyming, sounds, phonics, sight words, word meanings).
   Each template is an original Owlmark pattern for one Florida B.E.S.T. ELA benchmark. Word lists were
   chosen so every answer can be checked by rule (for example, rhyme families and short-vowel CVC words whose
   letters match their sounds). A fixed seed per template keeps ids stable, so saved answers line up.
   Not copied or adapted from any released or secure test item, or from any other publisher's skill lists.
   Loaded after rK.js, r1.js and r2.js. Each bank keeps its test blueprint through bank.mix. */
{
const BANK = window.OWL_BANK, { mc } = window.OWL_Q;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R;
const pick = a => a[Math.floor(R() * a.length)];
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const quiet = { sayChoices: false }, aan = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

// Adds up to `count` distinct items made by fn() to bank g. fn returns { s, a, d: [distractors], w, x? }.
function add(g, cat, code, diff, key, count, fn){
  const b = BANK[g]; if (!b) return;
  R = rng('owl-read-' + g + '-' + key); const nC = 4, seen = new Set();
  for (let i = 0, tries = 0; i < count && tries < count * 30; tries++){
    const q = fn(); if (!q) continue;
    const ds = [...new Set(q.d)].filter(x => x !== q.a).slice(0, nC - 1);
    if (ds.length < nC - 1) continue;
    const sig = q.s + '|' + q.a; if (seen.has(sig)) continue; seen.add(sig);
    i++;
    b.items.push(mc(`${g.toLowerCase()}gen-${key}-${String(i).padStart(2, '0')}`, cat, code, q.s, [q.a, ...ds], q.w[0].toUpperCase() + q.w.slice(1), { diff, gen: true, ...(q.x || {}) }));
  }
}

/* Word lists */
const FAM = { at: ['cat', 'hat', 'bat', 'mat', 'rat', 'sat'], ig: ['pig', 'dig', 'wig', 'big', 'fig'], og: ['dog', 'log', 'frog', 'jog', 'fog'],
  un: ['sun', 'run', 'bun', 'fun'], ed: ['bed', 'red', 'sled', 'fed'], op: ['top', 'hop', 'mop', 'stop', 'shop'], ake: ['cake', 'lake', 'rake', 'snake', 'bake'],
  ing: ['ring', 'king', 'sing', 'wing', 'swing'], ell: ['bell', 'shell', 'well', 'yell', 'smell'], ug: ['bug', 'rug', 'mug', 'hug', 'jug'],
  an: ['can', 'fan', 'man', 'pan', 'van'], ip: ['ship', 'lip', 'dip', 'zip', 'hip'], ock: ['sock', 'rock', 'lock', 'clock'], ee: ['bee', 'tree', 'see', 'three', 'knee'],
  ight: ['night', 'light', 'right', 'bright'], ail: ['mail', 'tail', 'nail', 'snail', 'pail'], est: ['nest', 'vest', 'best', 'test', 'rest'] };
const famOf = w => Object.keys(FAM).find(f => FAM[f].includes(w));
const ALLRHYME = Object.values(FAM).flat();
// Short-vowel CVC words whose three letters are their three sounds (no c/k, q, x, or final s).
const CVC = ('bag bat dad fan fat gap ham hat jam lab lap man map mat nap pan pat rag ram rat sad sat tag tan tap van wag yam ' +
  'bed beg den fed hen jet led leg men met net pen pet red set ten vet web wet ' +
  'bib big bin dig dim fig fin fit hid him hip hit lid lip pig pin pit rib rip sip sit tin tip wig win zip ' +
  'dog dot fog hog hop hot job jog log lot mop nod not pod pop pot rod rot top ' +
  'bud bug bun but dug fun gum sub hug hum hut jug mud mug nut pup rug run rub sum sun tub tug').split(' ');
const VOW = { a: 'short a', e: 'short e', i: 'short i', o: 'short o', u: 'short u' };
const SYL = { 1: ['cat', 'dog', 'tree', 'house', 'fish', 'book', 'chair', 'ball', 'frog', 'milk', 'bread', 'shoe', 'boat', 'cake'],
  2: ['rabbit', 'apple', 'pencil', 'tiger', 'monkey', 'window', 'garden', 'muffin', 'basket', 'kitten', 'rainbow', 'turtle', 'pizza', 'rocket'],
  3: ['banana', 'elephant', 'butterfly', 'dinosaur', 'tomato', 'umbrella', 'computer', 'kangaroo', 'octopus', 'bicycle', 'hamburger', 'potato'],
  4: ['watermelon', 'alligator', 'caterpillar', 'helicopter', 'macaroni', 'avocado', 'television', 'motorcycle'] };
const COMPOUND = [['sun', 'shine'], ['rain', 'bow'], ['cup', 'cake'], ['star', 'fish'], ['foot', 'ball'], ['snow', 'man'], ['bed', 'room'], ['back', 'pack'],
  ['pop', 'corn'], ['butter', 'fly'], ['tooth', 'brush'], ['bath', 'tub'], ['mail', 'box'], ['sand', 'box'], ['sea', 'shell'], ['door', 'bell'],
  ['air', 'plane'], ['gold', 'fish'], ['pan', 'cake'], ['hand', 'shake']];
const SIGHT_K = ['the', 'a', 'and', 'I', 'is', 'it', 'in', 'to', 'see', 'can', 'we', 'my', 'go', 'like', 'you', 'he', 'she', 'me', 'at', 'up',
  'look', 'said', 'for', 'are', 'here', 'this', 'was', 'have', 'of', 'come', 'on', 'no', 'do', 'be'];
const SIGHT_1 = ['there', 'where', 'they', 'what', 'when', 'from', 'have', 'some', 'come', 'could', 'would', 'were', 'said', 'because', 'about',
  'again', 'very', 'many', 'other', 'people', 'every', 'does', 'once', 'who', 'their', 'want', 'were', 'your', 'four', 'know'];
const look = (w, list) => { // distractors that look alike: same first letter or same length
  const near = list.filter(x => x !== w && (x[0].toLowerCase() === w[0].toLowerCase() || x.length === w.length));
  return near.length >= 2 ? near : list.filter(x => x !== w); };
const GROUPS = { fruit: ['apple', 'banana', 'grape', 'pear', 'peach', 'plum', 'cherry', 'mango'], animal: ['dog', 'horse', 'cow', 'pig', 'duck', 'goat', 'sheep', 'rabbit'],
  color: ['red', 'blue', 'green', 'yellow', 'purple', 'pink', 'brown'], 'piece of clothing': ['shirt', 'sock', 'hat', 'coat', 'shoe', 'dress', 'mitten'],
  vehicle: ['car', 'bus', 'truck', 'train', 'boat', 'plane', 'bike'], 'body part': ['hand', 'foot', 'nose', 'ear', 'arm', 'leg', 'knee'] };
const GROUP_PL = { fruit: 'fruits', animal: 'animals', color: 'colors', 'piece of clothing': 'clothes', vehicle: 'things that move people', 'body part': 'body parts' };
const DIGRAPH = { sh: ['ship', 'shop', 'shell', 'shed', 'shut', 'shark'], ch: ['chin', 'chip', 'chop', 'chick', 'chest', 'cheese'],
  th: ['thin', 'thumb', 'think', 'three', 'thick', 'thank'], wh: ['whip', 'whale', 'wheel', 'white', 'whisk', 'when'] };
const MAGIC = [['cap', 'cape'], ['tap', 'tape'], ['hat', 'hate'], ['mad', 'made'], ['can', 'cane'], ['pin', 'pine'], ['kit', 'kite'], ['rid', 'ride'],
  ['hop', 'hope'], ['not', 'note'], ['rob', 'robe'], ['cub', 'cube'], ['tub', 'tube'], ['cut', 'cute'], ['fin', 'fine'], ['dim', 'dime'], ['bit', 'bite'], ['rod', 'rode']];
const LONG = { a: ['cake', 'game', 'lake', 'name', 'gate', 'wave'], i: ['kite', 'bike', 'time', 'line', 'ride', 'five'], o: ['home', 'rope', 'bone', 'hole', 'nose', 'note'],
  u: ['cube', 'mule', 'tube', 'cute', 'huge'] };
const SHORT = { a: ['cat', 'map', 'bag', 'hat'], i: ['pig', 'sit', 'pin', 'lid'], o: ['dog', 'hot', 'mop', 'pot'], u: ['bug', 'sun', 'cup', 'mud'] };
const VERBS = ['jump', 'walk', 'play', 'help', 'look', 'kick', 'pull', 'push', 'call', 'rest', 'fill', 'pick', 'cook', 'paint', 'climb', 'splash'];
const NOUNS = ['dog', 'cat', 'hat', 'bird', 'tree', 'cup', 'book', 'frog', 'ball', 'duck', 'pen', 'bug', 'car', 'star'];
const OPP1 = [['big', 'small'], ['hot', 'cold'], ['up', 'down'], ['fast', 'slow'], ['happy', 'sad'], ['wet', 'dry'], ['open', 'closed'], ['day', 'night'],
  ['in', 'out'], ['full', 'empty'], ['old', 'new'], ['soft', 'hard'], ['light', 'dark'], ['loud', 'quiet'], ['top', 'bottom'], ['early', 'late']];
const SYN2 = [['big', 'large'], ['small', 'tiny'], ['happy', 'glad'], ['fast', 'quick'], ['begin', 'start'], ['shut', 'close'], ['yell', 'shout'],
  ['smart', 'clever'], ['scared', 'afraid'], ['angry', 'mad'], ['tired', 'sleepy'], ['simple', 'easy'], ['gift', 'present'], ['quiet', 'silent'],
  ['look', 'see'], ['jump', 'leap'], ['grin', 'smile'], ['rock', 'stone'], ['sick', 'ill'], ['finish', 'end']];
const ANT2 = [['brave', 'afraid'], ['early', 'late'], ['before', 'after'], ['always', 'never'], ['remember', 'forget'], ['push', 'pull'],
  ['arrive', 'leave'], ['smooth', 'rough'], ['heavy', 'light'], ['wide', 'narrow'], ['deep', 'shallow'], ['noisy', 'quiet'], ['sweet', 'sour'],
  ['empty', 'full'], ['laugh', 'cry'], ['win', 'lose'], ['above', 'below'], ['strong', 'weak'], ['tame', 'wild'], ['first', 'last']];
const AFX = { un: { base: ['happy', 'kind', 'safe', 'lock', 'pack', 'tie', 'fair', 'well'], m: b => `not ${b}`, mv: b => `to do the opposite of ${b}`, w: 'un- means "not" or "the opposite of"' },
  re: { base: ['do', 'read', 'fill', 'paint', 'tell', 'write', 'build', 'heat'], m: b => `to ${b} again`, w: 're- means "again"' },
  ful: { base: ['help', 'care', 'color', 'play', 'hope', 'joy', 'thank', 'use'], m: b => `full of ${b}`, w: '-ful means "full of"' },
  less: { base: ['care', 'fear', 'harm', 'use', 'end', 'spot', 'help', 'sleep'], m: b => `without ${b}`, w: '-less means "without"' } };
const word = (a, b) => a === 'un' || a === 're' ? a + b : b + a;
const VERB_UN = ['lock', 'pack', 'tie'];
/* Meanings in plain English, with three wrong meanings each ("without spots", not "without spot"). */
const SAYS = {
spotless: ['without spots', 'full of spots', 'with one big spot', 'spotted again'], fearless: ['without fear', 'full of fear', 'with a little fear', 'in fear again'],
sleepless: ['without sleep', 'full of sleep', 'with a little sleep', 'asleep again'], useless: ['without any use', 'full of use', 'with a little use', 'in use again'],
endless: ['without an end', 'full of ends', 'with a short end', 'ended again'], helpless: ['without help', 'full of help', 'with a little help', 'helped again'],
careless: ['without care', 'full of care', 'with a little care', 'cared for again'], harmless: ['without harm', 'full of harm', 'with a little harm', 'harmed again'],
thankful: ['full of thanks', 'without thanks', 'with few thanks', 'thanked again'], playful: ['full of play', 'without play', 'with very little play', 'played again'],
useful: ['of much use', 'without any use', 'of very little use', 'used again'], careful: ['full of care', 'without care', 'with very little care', 'cared for again'],
helpful: ['full of help', 'without help', 'with very little help', 'helped again'], joyful: ['full of joy', 'without joy', 'with very little joy', 'glad again'],
colorful: ['full of color', 'without color', 'with very little color', 'colored again'], hopeful: ['full of hope', 'without hope', 'with very little hope', 'hoped for again'],
reread: ['to read again', 'to read for the first time', 'to stop reading', 'to read very fast'], rewrite: ['to write again', 'to write for the first time', 'to stop writing', 'to write very fast'],
reheat: ['to heat again', 'to heat for the first time', 'to stop heating', 'to heat very fast'], repaint: ['to paint again', 'to paint for the first time', 'to stop painting', 'to paint very fast'],
redo: ['to do again', 'to do for the first time', 'to stop doing', 'to do very fast'], rebuild: ['to build again', 'to build for the first time', 'to stop building', 'to build very fast'],
refill: ['to fill again', 'to fill for the first time', 'to stop filling', 'to fill very fast'], retell: ['to tell again', 'to tell for the first time', 'to stop telling', 'to tell very fast'],
unkind: ['not kind', 'very kind', 'a little kind', 'kind again'], unwell: ['not well', 'very well', 'nearly well', 'well again'], unfair: ['not fair', 'very fair', 'a little fair', 'fair again'],
unsafe: ['not safe', 'very safe', 'a little safe', 'safe again'], unhappy: ['not happy', 'very happy', 'a little happy', 'happy again'],
unlock: ['to open a lock', 'to lock again', 'to lock very well', 'to lock for the first time'], untie: ['to open a knot', 'to tie again', 'to tie very well', 'to tie for the first time'], unpack: ['to take things out of a bag', 'to pack again', 'to pack very well', 'to pack for the first time'] };
const means = (a, b) => (SAYS[word(a, b)] || [0])[0] || (a === 'un' && VERB_UN.includes(b) ? AFX.un.mv(b) : AFX[a].m(b));

/* Keep each test's blueprint: generated questions add variety without changing the mix of areas. */
const MIX = { RK: { pa: 7, ph: 9, voc: 5, comp: 6 }, R1: { pa: 5, ph: 8, voc: 6, comp: 8 }, R2: { voc: 10, lit: 12, inf: 12 } }; // the hand-written test blueprints
const mixOf = k => { const b = BANK[k]; if (!b) return; b.mix = b.mix || MIX[k]; b.len = b.len || { full: { RK: 27, R1: 27, R2: 34 }[k], sample: 10 }; };
['RK', 'R1', 'R2'].forEach(mixOf);

/* Kindergarten */
add('RK', 'pa', 'ELA.K.F.1.2', 1, 'rhyme', 30, () => { const f = pick(Object.keys(FAM)), [w, a] = pickN(FAM[f], 2);
  return { s: `Which word rhymes with ${w}?`, a, d: pickN(ALLRHYME.filter(x => famOf(x) !== f), 3), w: `${w[0].toUpperCase() + w.slice(1)} and ${a} rhyme because they end with the same sound, "${f}."` }; });
add('RK', 'pa', 'ELA.K.F.1.2', 1, 'begin', 30, () => { const w = pick(CVC), a = pick(CVC.filter(x => x !== w && x[0] === w[0]));
  if (!a) return null; return { s: `Which word begins with the same sound as ${w}?`, a, d: pickN(CVC.filter(x => x[0] !== w[0]), 3), w: `${w} and ${a} both begin with the /${w[0]}/ sound.` }; });
add('RK', 'pa', 'ELA.K.F.1.2', 2, 'end', 25, () => { const w = pick(CVC), a = pick(CVC.filter(x => x !== w && x[2] === w[2] && x[0] !== w[0]));
  if (!a) return null; return { s: `Which word ends with the same sound as ${w}?`, a, d: pickN(CVC.filter(x => x[2] !== w[2]), 3), w: `${w} and ${a} both end with the /${w[2]}/ sound.` }; });
add('RK', 'pa', 'ELA.K.F.1.2', 3, 'mid', 20, () => { const w = pick(CVC), a = pick(CVC.filter(x => x[1] === w[1] && x[0] !== w[0] && x[2] !== w[2]));
  if (!a) return null; return { s: `Which word has the same middle sound as ${w}?`, a, d: pickN(CVC.filter(x => x[1] !== w[1]), 3), w: `${w} and ${a} both have the ${VOW[w[1]]} sound in the middle.` }; });
add('RK', 'pa', 'ELA.K.F.1.2', 2, 'syl', 20, () => { const n = pick([1, 2, 3]), w = pick(SYL[n]);
  return { s: `Clap the parts in the word ${w}. How many parts do you hear?`, a: String(n), d: ['1', '2', '3', '4'].filter(x => x !== String(n)), w: `${w} has ${n} part${n > 1 ? 's' : ''} (syllable${n > 1 ? 's' : ''}). Clap once for each part.` }; });
add('RK', 'pa', 'ELA.K.F.1.2', 1, 'blend', 15, () => { const [p, q] = pick(COMPOUND), o = pickN(COMPOUND.filter(c => c[0] !== p && c[1] !== q), 3);
  return { s: `Put these word parts together: ${p} ... ${q}. What word do you hear?`, a: p + q, d: [p + o[0][1], o[1][0] + q, o[2][0] + o[2][1]], w: `${p} plus ${q} makes ${p + q}.` }; });
// word:wrong letters. A fixed list: these were once shuffled with a sort that every browser runs differently, so Safari
// and Chrome had different questions, and only Chrome's match the voice recordings.
const FIRST = 'lip:hdf net:gmh pop:bdf lap:dfh set:dbh mud:gdn hip:bng gum:fbl bud:gjh wig:mdg dim:pgj sad:fhz mop:gdn win:gdb sun:zgb bib:djp wag:bdg rat:nhb lid:hbf rib:fdg fig:tjb but:dgp dug:gfh log:fth bin:jph men:dgw pod:dgj hog:gfn gap:bjh red:dfn'.split(' ');
add('RK', 'ph', 'ELA.K.F.1.3', 1, 'first', FIRST.length, () => { const [w, d] = (FIRST.shift() || ':').split(':'); if (!w) return null;
  return { s: `Which letter makes the first sound in ${w}?`, a: w[0], d: [...d], w: `${w} starts with the /${w[0]}/ sound. The letter ${w[0]} makes that sound.`, x: quiet }; });
add('RK', 'ph', 'ELA.K.F.1.3', 2, 'last', 20, () => { const w = pick(CVC);
  return { s: `Which letter makes the last sound in ${w}?`, a: w[2], d: pickN([...'bdgmnpt'].filter(x => x !== w[2]), 3), w: `${w} ends with the /${w[2]}/ sound, spelled with the letter ${w[2]}.`, x: quiet }; });
add('RK', 'ph', 'ELA.K.F.1.3', 2, 'readcvc', 25, () => { const w = pick(CVC), d = pickN(CVC.filter(x => x !== w && (x[0] === w[0] || x[2] === w[2] || x[1] === w[1])), 3);
  return { s: `Find the word ${w}.`, a: w, d, w: `${w} is spelled ${w.split('').join('-')}. Say each sound, then blend them.`, x: quiet }; });
add('RK', 'ph', 'ELA.K.F.1.4', 2, 'sight', 30, () => { const w = pick(SIGHT_K);
  return { s: `Find the word ${w}.`, a: w, d: pickN(look(w, SIGHT_K), 3), w: `"${w}" is a word we see often in books. It is spelled ${w.split('').join('-')}.`, x: quiet }; });
add('RK', 'voc', 'ELA.K.V.1.3', 1, 'group', 25, () => { const g = pick(Object.keys(GROUPS)), a = pick(GROUPS[g]), o = Object.keys(GROUPS).filter(x => x !== g);
  return { s: `Which one is ${aan(g)}?`, a, d: pickN(o.map(x => pick(GROUPS[x])).filter(x => !GROUPS[g].includes(x)), 3), w: `${(g === 'color' ? a : aan(a)).replace(/^./, c => c.toUpperCase())} is ${aan(g)}.` }; });
add('RK', 'voc', 'ELA.K.V.1.3', 2, 'odd', 25, () => { const g = pick(Object.keys(GROUPS)), [p, q, r] = pickN(GROUPS[g], 3), og = pick(Object.keys(GROUPS).filter(x => x !== g)), a = pick(GROUPS[og].filter(x => !GROUPS[g].includes(x)));
  return { s: `${p}, ${q}, ${r}, ${a}. Which word does not belong with the others?`, a, d: [p, q, r], w: `${p}, ${q} and ${r} are ${GROUP_PL[g]}. ${a.charAt(0).toUpperCase() + a.slice(1)} is not, so it does not belong.` }; });

/* Grade 1 */
add('R1', 'pa', 'ELA.1.F.1.2', 1, 'rhyme', 20, () => { const f = pick(Object.keys(FAM)), [w, a] = pickN(FAM[f], 2);
  return { s: `Which word rhymes with ${w}?`, a, d: pickN(ALLRHYME.filter(x => famOf(x) !== f && x[0] === a[0]).concat(ALLRHYME.filter(x => famOf(x) !== f)), 4).slice(0, 3), w: `${w} and ${a} end with the same sound, "${f}," so they rhyme.` }; });
add('R1', 'pa', 'ELA.1.F.1.2', 2, 'mid', 25, () => { const w = pick(CVC), a = pick(CVC.filter(x => x[1] === w[1] && x[0] !== w[0] && x[2] !== w[2]));
  if (!a) return null; return { s: `Which word has the same vowel sound as ${w}?`, a, d: pickN(CVC.filter(x => x[1] !== w[1] && (x[0] === a[0] || x[2] === a[2])).concat(pickN(CVC.filter(x => x[1] !== w[1]), 3)), 3), w: `${w} and ${a} both have the ${VOW[w[1]]} sound.` }; });
add('R1', 'pa', 'ELA.1.F.1.2', 2, 'syl', 20, () => { const n = pick([1, 2, 3, 4]), w = pick(SYL[n]);
  return { s: `How many syllables (word parts) are in the word ${w}?`, a: String(n), d: ['1', '2', '3', '4'].filter(x => x !== String(n)), w: `${w} has ${n} syllable${n > 1 ? 's' : ''}. Clap once for each part.` }; });
add('R1', 'pa', 'ELA.1.F.1.2', 1, 'blend', 15, () => { const [p, q] = pick(COMPOUND), o = pickN(COMPOUND.filter(c => c[0] !== p && c[0] !== q), 2);
  return { s: `Say ${p}${q}. Now say it without ${q}. What word is left?`, a: p, d: [q, o[0][0], p + q], w: `${p}${q} without ${q} leaves ${p}.` }; });
add('R1', 'ph', 'ELA.1.F.1.3', 1, 'digraph', 25, () => { const dg = pick(Object.keys(DIGRAPH)), a = pick(DIGRAPH[dg]);
  return { s: `Which word begins with the letters ${dg}?`, a, d: pickN(Object.keys(DIGRAPH).filter(x => x !== dg).map(x => pick(DIGRAPH[x])), 3), w: `${a} begins with ${dg}. The two letters ${dg} make one sound together.`, x: quiet }; });
add('R1', 'ph', 'ELA.1.F.1.3', 2, 'magic', 18, () => { const [s, l] = pick(MAGIC), o = pick(MAGIC.filter(m => m[1] !== l && m[1][1] === l[1]) || MAGIC);
  return { s: `Add the letter e to the end of ${s}. What new word do you make?`, a: l, d: [s, (o || pick(MAGIC))[1], s + 's'], w: `${s} + e = ${l}. The e at the end makes the vowel say its name.`, x: quiet }; });
add('R1', 'ph', 'ELA.1.F.1.3', 2, 'long', 25, () => { const v = pick(Object.keys(LONG)), a = pick(LONG[v]), ov = pick(Object.keys(LONG).filter(x => x !== v));
  return { s: `Which word has the long ${v} sound, like ${LONG[v].find(x => x !== a)}?`, a, d: [pick(SHORT[v]), pick(LONG[ov]), pick(SHORT[pick(Object.keys(SHORT).filter(x => x !== v))])], w: `${a} has a long ${v}: the e at the end makes the ${v} say its name.`, x: quiet }; });
add('R1', 'ph', 'ELA.1.F.1.4', 2, 'sight', 30, () => { const w = pick(SIGHT_1);
  return { s: `Find the word ${w}.`, a: w, d: pickN(look(w, SIGHT_1), 3), w: `"${w}" is a word to know by sight. It is spelled ${w.split('').join('-')}.`, x: quiet }; });
add('R1', 'voc', 'ELA.1.V.1.2', 1, 'plural', 15, () => { const n = pick(NOUNS);
  return { s: `Which word means more than one ${n}?`, a: n + 's', d: [n, n + 'ing', n + 'es'], w: `Adding -s to ${n} makes ${n}s, which means more than one.` }; });
add('R1', 'voc', 'ELA.1.V.1.2', 2, 'past', 20, () => { const v = pick(VERBS);
  return { s: `Which word tells that someone already did it?`, a: v + 'ed', d: [v, v + 'ing', v + 's'], w: `The ending -ed tells that something already happened: ${v}ed.` }; });
add('R1', 'voc', 'ELA.1.V.1.2', 2, 'ing', 15, () => { const v = pick(VERBS);
  return { s: `Finish the sentence: "Right now, Sam is ____."`, a: v + 'ing', d: [v + 'ed', v + 's', v], w: `"Is ${v}ing" tells what Sam is doing right now.` }; });
add('R1', 'voc', 'ELA.1.V.1.3', 1, 'opp', 25, () => { const [p, q] = pick(OPP1), o = pickN(OPP1.filter(x => x[0] !== p), 3).map(x => pick(x)); const flip = R() < .5;
  const [w, a] = flip ? [q, p] : [p, q]; return { s: `Which word means the opposite of ${w}?`, a, d: o, w: `${w} and ${a} are opposites.` }; });
add('R1', 'voc', 'ELA.1.V.1.3', 1, 'group', 15, () => { const g = pick(Object.keys(GROUPS)), [p, q, a] = pickN(GROUPS[g], 3), og = Object.keys(GROUPS).filter(x => x !== g);
  return { s: `${p}, ${q} and ____ are all ${GROUP_PL[g]}. Which word fits?`, a, d: pickN(og.map(x => pick(GROUPS[x])).filter(x => !GROUPS[g].includes(x)), 3), w: `${a} is one of the ${GROUP_PL[g]}, like ${p} and ${q}.` }; });

/* Grade 2 */
add('R2', 'voc', 'ELA.2.V.1.3', 1, 'syn', 30, () => { const [p, q] = pick(SYN2), o = pickN(SYN2.filter(x => x[0] !== p), 3).map(x => pick(x)); const flip = R() < .5;
  const [w, a] = flip ? [q, p] : [p, q]; return { s: `Which word means almost the same as ${w}?`, a, d: o, w: `${w} and ${a} have almost the same meaning. They are synonyms.` }; });
add('R2', 'voc', 'ELA.2.V.1.3', 2, 'ant', 30, () => { const [p, q] = pick(ANT2), o = pickN(ANT2.filter(x => x[0] !== p), 3).map(x => pick(x)); const flip = R() < .5;
  const [w, a] = flip ? [q, p] : [p, q]; return { s: `Which word means the opposite of ${w}?`, a, d: o, w: `${w} and ${a} are opposites. They are antonyms.` }; });
add('R2', 'voc', 'ELA.2.V.1.2', 2, 'afx', 40, () => { const k = pick(Object.keys(AFX)), b = pick(AFX[k].base), w = word(k, b);
  const d = Object.keys(AFX).filter(x => x !== k).map(x => AFX[x].m(b)).concat([`very ${b}`]);
  return { s: `What does the word ${w} mean?`, a: means(k, b), d: [pickN(d, 3), (SAYS[w] || []).slice(1)].pop(), w: `${AFX[k].w}. So ${w} means "${means(k, b)}."` }; });
add('R2', 'voc', 'ELA.2.V.1.2', 3, 'afx2', 20, () => { const k = pick(Object.keys(AFX)), b = pick(AFX[k].base), m = means(k, b), w = word(k, b);
  const d = Object.keys(AFX).filter(x => x !== k && AFX[x].base.includes(b)).map(x => word(x, b)).concat(Object.keys(AFX).filter(x => x !== k).map(x => word(x, pick(AFX[x].base))));
  return { s: `Which word means "${m}"?`, a: w, d: pickN([...new Set(d)], 3), w: `${AFX[k].w}, so "${m}" is ${w}.` }; });

}
