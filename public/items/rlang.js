/* Owlmark reading practice-only questions (K-5): capitals and punctuation, grammar, figurative language,
   context clues, word parts and roots, vowel teams and spelling, facts and opinions.
   Every sentence and word list is Owlmark's own. Patterns follow Florida B.E.S.T. ELA benchmarks
   (conventions follow ELA.x.C.3.1). Not copied or adapted from any released or secure test item,
   or from any other publisher's skill lists.
   These questions carry practice: true, so they appear in topic practice sets and weekly plans, never in
   the practice tests (FAST Reading and Star tests are passage and word-reading tests).
   tag names the topic a question belongs to (see reading-plans.js). Loaded after rgen.js. */
{
const BANK = window.OWL_BANK, { mc } = window.OWL_Q;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R;
const pick = a => a[Math.floor(R() * a.length)];
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const quiet = { sayChoices: false };
const G = g => g.slice(1); // 'R3' -> '3', 'RK' -> 'K'

// The conventions area is practice-only; it is listed so topic reports can name it.
for (const k of ['RK', 'R1', 'R2', 'R3', 'R4', 'R5']) if (BANK[k]) BANK[k].cats.lang = BANK[k].cats.lang || 'Language and conventions';

// Adds up to `count` distinct items from fn() to bank g. fn returns { s, a, d: [distractors], w, x? }.
function add(g, cat, code, tag, diff, key, count, fn){
  const b = BANK[g]; if (!b) return;
  R = rng('owl-lang-' + g + '-' + key); const nC = 4, seen = new Set(); // every question has four choices (Nick, 2026-12-15)
  for (let i = 0, tries = 0; i < count && tries < count * 40; tries++){
    const q = fn(); if (!q) continue;
    const ds = [...new Set(q.d)].filter(x => x !== q.a).slice(0, nC - 1);
    if (ds.length < nC - 1) continue;
    const sig = q.s + '|' + q.a; if (seen.has(sig)) continue; seen.add(sig);
    i++;
    b.items.push(mc(`${g.toLowerCase()}lang-${key}-${String(i).padStart(2, '0')}`, cat, `ELA.${G(g)}.${code}`, q.s, [q.a, ...ds], q.w, { diff, gen: true, practice: true, tag, ...quiet, ...(q.x || {}) }));
  }
}
// Walks a list in a seeded order, one entry per call, so each entry is used before any repeats.
const deck = list => { let order = [], i = 0; return () => { if (i >= order.length){ order = pickN(list, list.length); i = 0; } return order[i++]; }; };

/* ---------- Shared word lists ---------- */
const NAMES = ['Maya', 'Jamal', 'Lucia', 'Ben', 'Priya', 'Omar', 'Grace', 'Diego', 'Hana', 'Theo', 'Zoe', 'Marcus', 'Ana', 'Kai', 'Nora', 'Eli'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const CITIES = [['Tampa', 'Florida'], ['Ocala', 'Florida'], ['Miami', 'Florida'], ['Naples', 'Florida'], ['Austin', 'Texas'], ['Savannah', 'Georgia'],
  ['Denver', 'Colorado'], ['Mobile', 'Alabama'], ['Reno', 'Nevada'], ['Boston', 'Massachusetts'], ['Portland', 'Oregon'], ['Tulsa', 'Oklahoma']];
const HOLIDAYS = ['Thanksgiving', 'Labor Day', 'Independence Day', "New Year's Day", 'Memorial Day', 'Presidents\' Day'];
const lowerFirst = s => s[0].toLowerCase() + s.slice(1);

/* ---------- Kindergarten and Grade 1: capitals and end marks ---------- */
const TELL = ['The dog can run', 'We go to the park', 'My hat is red', 'I see a big bus', 'Mom has a cake', 'The sun is hot', 'We like to sing',
  'A frog can hop', 'Dad and I read a book', 'The cat is on the mat', 'My bike is fast', 'We can play in the sand', 'The fish swim in the tank',
  'It is time for lunch', 'The bird is in the tree', 'Grandma has a garden'];
const ASK = ['Can you see the bird', 'Do you like apples', 'Is it time to go', 'Where is my hat', 'Who is at the door', 'Can we play outside',
  'What is in the box', 'Is the dog asleep', 'Will you read to me', 'How old are you'];
const WOW = ['Wow, that whale is huge', 'Look out for the ball', 'Hooray, we won the game', 'Ouch, that hurts', 'Yay, it is my birthday', 'Oh no, the milk spilled'];
const WITH_I = ['Mom and I made soup', 'Can I have a turn', 'Today I lost a tooth', 'Dad and I went fishing', 'I think it will rain', 'May I go too',
  'Then I fed the fish', 'At recess I play tag'];

['RK', 'R1'].forEach(g => {
  const d1 = g === 'RK' ? 1 : 1, code = 'C.3.1';
  const t = deck(TELL.concat(ASK));
  add(g, 'lang', code, 'punct', d1, 'capfirst', 24, () => { const s = t(), end = ASK.includes(s) ? '?' : '.';
    return { s: 'Which sentence begins the right way?', a: s + end, d: [lowerFirst(s) + end, s.split(' ').map((w, i) => i === 1 ? cap(w) : i === 0 ? w.toLowerCase() : w).join(' ') + end, s.split(' ').map(cap).join(' ') + end],
      w: 'A sentence begins with a capital letter. The first word, "' + s.split(' ')[0] + '," starts with a capital.' }; });
  const e = deck(TELL.concat(ASK).concat(g === 'R1' ? WOW : []));
  add(g, 'lang', code, 'punct', g === 'RK' ? 2 : 1, 'endmark', g === 'RK' ? 26 : 32, () => { const s = e();
    if (ASK.includes(s)) return { s: `Which mark goes at the end? "${s} __"`, a: '?', d: ['.', ',', '!'], w: 'This sentence asks something, so it ends with a question mark (?).' };
    if (WOW.includes(s)) return { s: `Which mark goes at the end? "${s} __"`, a: '!', d: ['?', ',', ':'], w: 'This sentence shows strong feeling, so it ends with an exclamation point (!).' };
    return { s: `Which mark goes at the end? "${s} __"`, a: '.', d: ['?', ',', ':'], w: 'This sentence tells something, so it ends with a period (.).' }; });
  const iw = deck(WITH_I);
  add(g, 'lang', code, 'punct', 2, 'bigI', 8, () => { const s = iw(), end = /^(Can|May)/.test(s) ? '?' : '.';
    return { s: 'Which sentence is written the right way?', a: s + end, d: [s.replace(/\bI\b/g, 'i') + end, lowerFirst(s).replace(/\bI\b/g, 'i') + end, lowerFirst(s) + end],
      w: 'The word I is always a capital letter, and a sentence starts with a capital letter.' }; });
});

/* Grade 1 capitals for names, days and months; commas in dates and lists */
const LIST3 = [['apples', 'grapes', 'pears'], ['a hat', 'a coat', 'boots'], ['paper', 'glue', 'crayons'], ['a ball', 'a bat', 'a glove'],
  ['milk', 'eggs', 'bread'], ['a dog', 'a cat', 'a fish'], ['red', 'blue', 'green'], ['socks', 'shirts', 'shorts']];
const VERB_LIST = ['I packed', 'We bought', 'Dad got', 'Our class needs', 'Grandma brought', 'We saw'];
add('R1', 'lang', 'C.3.1', 'punct', 2, 'names', 24, () => { const n = pick(NAMES), dday = pick(DAYS), place = pick(['the park', 'the library', 'the zoo', 'the beach', 'the farm']);
  const right = `${n} went to ${place} on ${dday}.`;
  return { s: 'Which sentence is written the right way?', a: right, d: [`${n.toLowerCase()} went to ${place} on ${dday}.`, `${n} went to ${place} on ${dday.toLowerCase()}.`, `${n.toLowerCase()} went to ${place} on ${dday.toLowerCase()}.`],
    w: `Names of people (${n}) and days of the week (${dday}) begin with capital letters.` }; });
add('R1', 'lang', 'C.3.1', 'punct', 2, 'months', 16, () => { const m = pick(MONTHS), day = 1 + Math.floor(R() * 28), y = 2020 + Math.floor(R() * 8);
  return { s: 'Which date is written the right way?', a: `${m} ${day}, ${y}`, d: [`${m}, ${day} ${y}`, `${m.toLowerCase()} ${day}, ${y}`, `${m} ${day} ${y}`],
    w: `A month begins with a capital letter, and a comma goes between the day and the year: ${m} ${day}, ${y}.` }; });
add('R1', 'lang', 'C.3.1', 'punct', 3, 'series', 16, () => { const [a, b, c] = pick(LIST3), v = pick(VERB_LIST);
  return { s: 'Which sentence uses commas the right way?', a: `${v} ${a}, ${b}, and ${c}.`, d: [`${v} ${a} ${b}, and, ${c}.`, `${v}, ${a} ${b} and ${c}.`, `${v} ${a}, ${b}, and, ${c}.`],
    w: 'Use commas to separate three or more things in a list: ' + `${a}, ${b}, and ${c}.` }; });

/* Grade 1 grammar: nouns, pronouns, verbs */
const ES = ['box', 'fox', 'dish', 'bus', 'lunch', 'bench', 'glass', 'brush', 'peach', 'dress', 'wish', 'match'];
const S1 = ['cat', 'book', 'tree', 'frog', 'cup', 'shoe', 'pig', 'kite', 'drum', 'nest'];
add('R1', 'lang', 'C.3.1', 'gram', 1, 'plural', 22, () => { if (R() < .55){ const n = pick(ES);
    return { s: `Which word means more than one ${n}?`, a: n + 'es', d: [n + 's', n, n + 'ies'], w: `Words that end in s, x, z, ch or sh add -es: ${n}es.` }; }
  const n = pick(S1); return { s: `Which word means more than one ${n}?`, a: n + 's', d: [n + 'es', n, n + 'ies'], w: `Add -s to ${n} to name more than one: ${n}s.` }; });
const PRON = [['My sister', 'She'], ['My brother', 'He'], ['Grandpa', 'He'], ['Aunt Rosa', 'She'], ['The kids', 'They'], ['The bird', 'It'], ['The ducks', 'They'],
  ['Dad and I', 'We'], ['Mom and I', 'We'], ['The puppy', 'It'], ['Uncle Joe', 'He'], ['Grandma', 'She']];
const PRED = ['likes to sing.', 'is in the yard.', 'went to the store.', 'can swim.', 'is very funny.'];
add('R1', 'lang', 'C.3.1', 'gram', 2, 'pronoun', 24, () => { const [n, p] = pick(PRON), pr = pick(PRED), plural = ['They', 'We'].includes(p);
  const pred = plural ? pr.replace(/^likes/, 'like').replace(/^is/, 'are').replace(/^can/, 'can') : pr;
  return { s: `Which word can take the place of "${n}"? "${n} ${pred}"`, a: p, d: pickN(['He', 'She', 'They', 'We', 'It'].filter(x => x !== p && !(['He', 'She'].includes(x) && ['He', 'She'].includes(p))), 3),
    w: `"${p}" can stand for "${n}": ${p} ${pred}` }; });
const VFR = [['play', 'in the yard'], ['walk', 'to school'], ['paint', 'a picture'], ['jump', 'over the puddle'], ['help', 'Dad cook'], ['clean', 'our room'],
  ['look', 'at the stars'], ['plant', 'seeds'], ['pick', 'apples'], ['kick', 'the ball'], ['wash', 'the car'], ['fill', 'the bird feeder']];
add('R1', 'lang', 'C.3.1', 'gram', 2, 'tense', 30, () => { const [v, rest] = pick(VFR), k = pick(['Yesterday', 'Tomorrow', 'Right now']);
  const opts = { Yesterday: v + 'ed', Tomorrow: 'will ' + v, 'Right now': 'are ' + v + 'ing' };
  return { s: `Which word or words finish the sentence? "${k}, we ____ ${rest}."`, a: opts[k], d: Object.values(opts).filter(x => x !== opts[k]).concat(['will ' + v + 'ed']),
    w: k === 'Yesterday' ? `"Yesterday" means it already happened, so use ${v}ed.` : k === 'Tomorrow' ? `"Tomorrow" means it has not happened yet, so use will ${v}.` : `"Right now" means it is happening at this moment, so use are ${v}ing.` }; });
const ING = v => ({ run: 'running', swim: 'swimming', sit: 'sitting' })[v] || (v.endsWith('e') && v !== 'see' ? v.slice(0, -1) + 'ing' : v + 'ing');
const SV = [['bird', 'sing'], ['dog', 'bark'], ['frog', 'jump'], ['horse', 'run'], ['duck', 'swim'], ['cat', 'sleep'], ['bee', 'buzz'], ['baby', 'laugh']];
add('R1', 'lang', 'C.3.1', 'gram', 3, 'agree', 16, () => { const [n, v] = pick(SV), one = R() < .5, vs = v === 'buzz' ? 'buzzes' : v + 's';
  return { s: `Which word finishes the sentence? "The ${one ? n : n === 'baby' ? 'babies' : n + 's'} ____ every day."`, a: one ? vs : v, d: [one ? v : vs, ING(v), (one ? 'are ' : 'is ') + ING(v)],
    w: one ? `One ${n} ${vs}. When the naming word is one thing, the action word ends in -s.` : `Many ${n === 'baby' ? 'babies' : n + 's'} ${v}. When the naming word is more than one, the action word has no -s.` }; });

/* ---------- Kindergarten and Grade 1: facts and opinions ---------- */
const FACT = ['A frog can jump.', 'Cows give milk.', 'The sun is a star.', 'Fish live in water.', 'A week has seven days.', 'Birds have feathers.',
  'Ice is cold.', 'Bees make honey.', 'A triangle has three sides.', 'Snow is frozen water.', 'Dogs have four legs.', 'Plants need water to grow.',
  'An apple grows on a tree.', 'The moon goes around Earth.', 'Spiders have eight legs.', 'Ducks can swim.'];
const OPIN = ['Frogs are the cutest animals.', 'Milk tastes better than juice.', 'Summer is the best season.', 'Fish make the best pets.',
  'Saturday is the most fun day.', 'Birds are prettier than cats.', 'Ice cream is the yummiest treat.', 'Honey is too sweet.',
  'Math is the most fun subject.', 'Snow days are the best days.', 'Big dogs are better than small dogs.', 'Gardening is boring.',
  'Red apples taste better than green apples.', 'The moon is more beautiful than the sun.', 'Spiders are scary.', 'Ducks are funny.'];
[['RK', 'ELA.K.R.2.4', 'comp'], ['R1', 'ELA.1.R.2.4', 'comp']].forEach(([g, codeFull, cat]) => {
  const b = BANK[g]; if (!b) return; R = rng('owl-lang-fo-' + g); let n = 0;
  const push = (s, a, d, w, diff) => b.items.push(mc(`${g.toLowerCase()}lang-fo-${String(++n).padStart(2, '0')}`, cat, codeFull, s, [a, ...d], w, { diff, gen: true, practice: true, tag: 'fo' }));
  const fo = deck(OPIN), fa = deck(FACT);
  for (let i = 0; i < 16; i++){ const o = fo(); push('Which sentence tells an opinion (what someone thinks or feels)?', o, pickN(FACT, 3), `"${o}" is an opinion. Some people may agree and some may not. The others are facts that can be checked.`, 1); }
  for (let i = 0; i < 16; i++){ const f = fa(); push('Which sentence tells a fact (something that can be checked and proved true)?', f, pickN(OPIN, 3), `"${f}" is a fact. You can check it in a book or by looking. The others are opinions.`, 2); }
});

/* ---------- Grade 2: capitals, apostrophes and commas ---------- */
const CONTR = [['do not', "don't"], ['is not', "isn't"], ['are not', "aren't"], ['I am', "I'm"], ['we are', "we're"], ['they are', "they're"], ['it is', "it's"],
  ['you will', "you'll"], ['I will', "I'll"], ['did not', "didn't"], ['was not', "wasn't"], ['have not', "haven't"], ['we have', "we've"], ['let us', "let's"],
  ['would not', "wouldn't"], ['cannot', "can't"], ['you are', "you're"], ['could not', "couldn't"]];
const wrongC = c => { const j = c.indexOf("'"), s = c.replace("'", ''); return [s, s.slice(0, Math.max(1, j - 1)) + "'" + s.slice(Math.max(1, j - 1))]; };
add('R2', 'lang', 'C.3.1', 'punct', 1, 'contr', 18, () => { const [l, c] = pick(CONTR);
  return { s: `Which is the contraction for "${l}"?`, a: c, d: [...wrongC(c), l === 'cannot' ? "cann't" : l.replace(' ', '')].filter(x => x !== c),
    w: `In ${c}, the apostrophe (') takes the place of the missing letter${l === 'cannot' ? 's' : ''}: ${l} becomes ${c}.` }; });
const OWNER = [['my sister', 'bike'], ['the dog', 'bowl'], ['our teacher', 'desk'], ['the baby', 'blanket'], ['my uncle', 'truck'], ['the bird', 'nest'],
  ['Grandma', 'garden'], ['the farmer', 'barn'], ['my friend', 'jacket'], ['the cat', 'toy']];
add('R2', 'lang', 'C.3.1', 'punct', 2, 'poss', 10, () => { const [o, t] = pick(OWNER), last = o.split(' ').pop(), pre = o.split(' ').slice(0, -1).join(' ');
  const f = x => (pre ? pre + ' ' : '') + x + ' ' + t;
  return { s: `Which shows that the ${t} belongs to ${o}?`, a: f(last + "'s"), d: [f(last + 's'), f(last) + "'s", f(last + "s'")],
    w: `Add 's to show that something belongs to one person or animal: ${f(last + "'s")}.` }; });
add('R2', 'lang', 'C.3.1', 'punct', 2, 'caps2', 18, () => { const h = pick(HOLIDAYS), [c, st] = pick(CITIES);
  const right = `We visit ${c}, ${st}, every ${h}.`;
  return { s: 'Which sentence uses capital letters the right way?', a: right, d: [`We visit ${c}, ${st}, every ${h.toLowerCase()}.`, `We visit ${c.toLowerCase()}, ${st.toLowerCase()}, every ${h}.`, `we visit ${c}, ${st}, every ${h}.`],
    w: `Holidays (${h}), cities (${c}) and states (${st}) begin with capital letters, and so does the first word of a sentence.` }; });
add('R2', 'lang', 'C.3.1', 'punct', 3, 'letter', 10, () => { const who = pick(['Aunt Rosa', 'Grandpa', 'Mr. Lee', 'Ms. Diaz', 'Uncle Sam', 'Coach Rivera']), from = pick(NAMES);
  return { s: `${from} is writing a thank-you letter. Which greeting is written the right way?`, a: `Dear ${who},`, d: [`dear ${who},`, `Dear ${who}.`, `Dear, ${who}`],
    w: `A letter greeting starts with a capital letter and ends with a comma: Dear ${who},` }; });

/* Grade 2 grammar: irregular plurals and past tense, collective nouns, reflexive pronouns */
const IRRPL = [['child', 'children', 'childs'], ['mouse', 'mice', 'mouses'], ['foot', 'feet', 'foots'], ['tooth', 'teeth', 'tooths'], ['man', 'men', 'mans'],
  ['woman', 'women', 'womans'], ['goose', 'geese', 'gooses'], ['person', 'people', 'personren'], ['sheep', 'sheep', 'sheeps'], ['deer', 'deer', 'deers']];
add('R2', 'lang', 'C.3.1', 'gram', 2, 'irrpl', 10, () => { const [s, p, w] = pick(IRRPL);
  return { s: `Which word means more than one ${s}?`, a: p, d: [w, p === s ? s + 'es' : p + 's', s + 'es', s + 'ren', s + 'ies'],
    w: p === s ? `${cap(s)} is the same for one or more than one: one ${s}, two ${p}.` : `${cap(s)} does not just add -s. One ${s}, two ${p}.` }; });
const IRRV = [['go', 'went', 'goed'], ['see', 'saw', 'seed'], ['eat', 'ate', 'eated'], ['run', 'ran', 'runned'], ['sit', 'sat', 'sitted'], ['make', 'made', 'maked'],
  ['give', 'gave', 'gived'], ['come', 'came', 'comed'], ['write', 'wrote', 'writed'], ['sing', 'sang', 'singed'], ['swim', 'swam', 'swimmed'], ['take', 'took', 'taked'],
  ['find', 'found', 'finded'], ['tell', 'told', 'telled'], ['fly', 'flew', 'flied'], ['drink', 'drank', 'drinked'], ['ride', 'rode', 'rided'], ['draw', 'drew', 'drawed'],
  ['catch', 'caught', 'catched'], ['bring', 'brought', 'bringed']];
const IRRV_FR = { go: 'to the lake', see: 'a rainbow', eat: 'pancakes', run: 'around the track', sit: 'by the window', make: 'a card for Grandma', give: 'the dog a bath',
  come: 'home early', write: 'a story', sing: 'a song', swim: 'in the pool', take: 'a nap', find: 'a shell', tell: 'a joke', fly: 'a kite', drink: 'lemonade',
  ride: 'the bus', draw: 'a map', catch: 'the ball', bring: 'snacks' };
add('R2', 'lang', 'C.3.1', 'gram', 2, 'irrv', 20, () => { const [v, p, w] = pick(IRRV);
  return { s: `Which word finishes the sentence? "Yesterday, we ____ ${IRRV_FR[v]}."`, a: p, d: [w, v, v === 'go' ? 'goes' : v === 'fly' ? 'flies' : /(ch|sh)$/.test(v) ? v + 'es' : v + 's'],
    w: `${cap(v)} does not add -ed to tell about the past. Today we ${v}; yesterday we ${p}.` }; });
const COLL = [['fish', 'school'], ['cows', 'herd'], ['birds', 'flock'], ['wolves', 'pack'], ['players', 'team'], ['bees', 'swarm'], ['grapes', 'bunch'], ['cards', 'deck'], ['lions', 'pride'], ['whales', 'pod']];
add('R2', 'lang', 'C.3.1', 'gram', 3, 'coll', 10, () => { const [n, c] = pick(COLL);
  return { s: `Which word names a group of ${n}? "We saw a ____ of ${n}."`, a: c, d: pickN(COLL.filter(x => x[1] !== c).map(x => x[1]), 3).map(x => x === 'bunch' ? 'school' : n === 'cards' && x === 'pack' ? 'flock' : x), w: `A group of ${n} is called a ${c}.` }; });
const REFL = [['I made this card by ____.', 'myself'], ['We cleaned the whole room ____.', 'ourselves'], ['They built the fort ____.', 'themselves'],
  ['You can tie your shoes ____.', 'yourself'], ['The cat washed ____ in the sun.', 'itself'], ['Grandpa fixed the sink by ____.', 'himself'],
  ['Aunt Rosa taught ____ to knit.', 'herself'], ['The kids served ____ lunch.', 'themselves'], ['I poured the milk ____.', 'myself'], ['Did you bake that ____?', 'yourself']];
add('R2', 'lang', 'C.3.1', 'gram', 3, 'refl', 10, () => { const [s, a] = pick(REFL);
  return { s: `Which word finishes the sentence? "${s}"`, a, d: pickN(['myself', 'ourselves', 'themselves', 'yourself', 'itself', 'himself', 'herself', 'theirselves'].filter(x => x !== a && !(a === 'themselves' && x === 'ourselves' && false)), 3),
    w: `"${a}" goes back to who is doing the action.` }; });

/* Grade 2 phonics: vowel teams, r-controlled vowels and spelling */
const VT = { 'long a (as in rain)': ['rain', 'tail', 'play', 'day', 'paint', 'gray', 'snail', 'tray'], 'long e (as in feet)': ['feet', 'seed', 'team', 'beach', 'leaf', 'sleep', 'green', 'peach'],
  'long o (as in boat)': ['boat', 'coat', 'snow', 'grow', 'toast', 'soap', 'bowl', 'goat'], 'long i (as in night)': ['night', 'light', 'high', 'bright', 'sight', 'fright'],
  'oo (as in moon)': ['moon', 'food', 'spoon', 'room', 'boot', 'pool'], 'ou (as in cloud)': ['cloud', 'house', 'cow', 'owl', 'town', 'mouth'],
  'ar (as in car)': ['car', 'farm', 'star', 'park', 'yard', 'shark'], 'or (as in corn)': ['corn', 'fork', 'storm', 'horse', 'porch', 'short'],
  'er (as in her)': ['bird', 'girl', 'fern', 'turn', 'nurse', 'shirt', 'burn', 'herd'] };
const VTK = Object.keys(VT), groupOf = w => VTK.find(k => VT[k].includes(w));
add('R2', 'voc', 'F.1.3', 'vt', 1, 'vt', 32, () => { const k = pick(VTK), [w, a] = pickN(VT[k], 2);
  return { s: `Which word has the same vowel sound as ${w}?`, a, d: pickN(VTK.filter(x => x !== k).map(x => pick(VT[x])), 3), w: `${cap(w)} and ${a} both have the ${k.split(' (')[0]} sound.` }; });
const SPELL = [['rain', 'rane', 'rayn'], ['play', 'plai', 'plae'], ['paint', 'paynt', 'pante'], ['feet', 'feete', 'fiet'], ['beach', 'beatch', 'beche'], ['sleep', 'sleap', 'slepe'],
  ['boat', 'bote', 'bowt'], ['snow', 'snoe', 'snoa'], ['soap', 'sope', 'sowp'], ['night', 'nyte', 'nihgt'], ['bright', 'brite', 'briht'], ['moon', 'mune', 'moone'],
  ['cloud', 'clowd', 'cloude'], ['house', 'howse', 'hous'], ['farm', 'farem', 'farme'], ['storm', 'stourm', 'stomr'], ['bird', 'burd', 'berd'], ['turn', 'turne', 'tirn'],
  ['shirt', 'shurt', 'shert'], ['nurse', 'nirse', 'nerse'], ['green', 'grean', 'grene'], ['toast', 'tost', 'toste'], ['spoon', 'spune', 'spoone'], ['porch', 'poarch', 'portch']];
add('R2', 'voc', 'F.1.3', 'vt', 2, 'spell', 24, () => { const [a, ...d] = pick(SPELL);
  return { s: 'Which word is spelled correctly?', a, d: [...d, a.slice(0, -2) + a.slice(-1) + a.slice(-2, -1)], w: `${cap(a)} is spelled ${a.split('').join('-')}${groupOf(a) ? `. It has the ${groupOf(a).split(' (')[0]} sound` : ''}.` }; });

/* Grade 2 context clues */
const CTX2 = [
  ['soggy', 'After the rainstorm, my socks were soggy, so I hung them up to dry.', 'very wet', ['very warm', 'brand new', 'too small']],
  ['enormous', 'The elephant was enormous. It was bigger than our school bus!', 'very large', ['very fast', 'very loud', 'very old']],
  ['gleaming', 'Dad waxed the car until it was gleaming like a mirror.', 'shining', ['dirty', 'moving', 'broken']],
  ['exhausted', 'After the long race, Ana was exhausted and fell asleep on the couch.', 'very tired', ['very hungry', 'very proud', 'very cold']],
  ['fragile', 'Carry the glass bowl slowly. It is fragile and could break.', 'easy to break', ['heavy to lift', 'full of food', 'very pretty']],
  ['chuckled', 'Grandpa chuckled at the funny cartoon in the newspaper.', 'laughed quietly', ['cried softly', 'read slowly', 'shouted loudly']],
  ['peculiar', 'The cat made a peculiar sound we had never heard before.', 'strange', ['happy', 'quiet', 'scary']],
  ['scarce', 'Water was scarce in the desert, so the hikers saved every drop.', 'hard to find', ['very cold', 'easy to get', 'dirty']],
  ['drowsy', 'The warm milk made Ben feel drowsy, and soon his eyes closed.', 'sleepy', ['silly', 'sick', 'strong']],
  ['timid', 'The timid puppy hid behind the chair when visitors came.', 'shy and afraid', ['playful', 'hungry', 'very big']],
  ['damp', 'The towel was still damp, not dripping, but not dry either.', 'a little wet', ['soaking wet', 'very dry', 'very dirty']],
  ['soar', 'We watched the eagle soar high above the trees.', 'fly', ['eat', 'sing', 'walk']],
  ['delighted', 'Maya was delighted when she opened the gift. She hugged everyone!', 'very happy', ['very upset', 'very bored', 'very sleepy']],
  ['tidy', 'Omar made his room tidy by putting every toy back on the shelf.', 'neat', ['messy', 'large', 'dark']],
  ['gobbled', 'The hungry kids gobbled their lunch in two minutes.', 'ate quickly', ['ate slowly', 'cooked', 'shared']],
  ['frigid', 'The lake water was frigid, so we only put our toes in.', 'very cold', ['very warm', 'very deep', 'very clean']],
  ['assist', 'Our teacher asked two students to assist her by passing out papers.', 'help', ['watch', 'follow', 'call']],
  ['rapid', 'The rabbit made a rapid escape. It was gone in a flash.', 'fast', ['slow', 'quiet', 'careful']],
  ['ancient', 'The ancient tree was hundreds of years old.', 'very old', ['very tall', 'very green', 'very young']],
  ['grasp', 'Hold on tight! Grasp the rope with both hands.', 'hold firmly', ['let go of', 'cut', 'throw']],
  ['furious', 'The coach was furious when the team kept breaking the rules.', 'very angry', ['very calm', 'very proud', 'very tired']],
  ['vanished', 'The sun vanished behind the clouds, and the sky turned gray.', 'disappeared', ['grew', 'shined', 'rose']],
  ['nibble', 'The mouse would only nibble the cheese, taking tiny bites.', 'take small bites', ['swallow whole', 'smell', 'hide']],
  ['sturdy', 'We built the fort with sturdy boards that would not wobble.', 'strong', ['thin', 'wet', 'shiny']]
];
const ctxAdd = (g, list, tag, code, key, diffOf) => { const b = BANK[g]; if (!b) return; R = rng('owl-lang-' + g + '-' + key); let n = 0;
  for (const [w, s, a, d, lv] of list) b.items.push(mc(`${g.toLowerCase()}lang-${key}-${String(++n).padStart(2, '0')}`, 'voc', `ELA.${G(g)}.${code}`,
    `Read the sentence. "${s}" What does the word ${w} most likely mean?`, [a, ...d], `The clues in the sentence show that ${w} means "${a}."`, { diff: diffOf(lv), gen: true, practice: true, tag, ...quiet })); };
ctxAdd('R2', CTX2, 'ctx', 'V.1.3', 'ctx', () => 2);

/* ---------- Grades 3-5: context clues (level 1 easier, 3 harder) ---------- */
const CTX35 = [
  ['reluctant', 'Sam was reluctant to jump into the cold pool, so he stood on the edge for ten minutes.', 'not willing', ['excited', 'able', 'careful'], 1],
  ['abundant', 'Oranges were abundant at the farm stand; there were crates and crates of them.', 'plentiful', ['rare', 'expensive', 'rotten'], 1],
  ['cautious', 'Be cautious on the wet steps. Hold the rail and take your time.', 'careful', ['quick', 'noisy', 'brave'], 1],
  ['devour', 'The hungry campers will devour the pancakes as soon as they are served.', 'eat eagerly', ['refuse', 'cook', 'save'], 1],
  ['hazy', 'The morning was so hazy that we could barely see the bridge through the fog.', 'misty and unclear', ['bright and sunny', 'windy', 'freezing'], 1],
  ['bellowed', '"Everyone out of the water!" the lifeguard bellowed across the beach.', 'shouted', ['whispered', 'wrote', 'sang'], 1],
  ['vast', 'From the airplane, the ocean looked vast, stretching as far as we could see.', 'very large', ['very shallow', 'very warm', 'very dark'], 1],
  ['weary', 'After hiking all day, the weary travelers rested by the fire.', 'tired', ['lost', 'hungry', 'cheerful'], 1],
  ['flourish', 'With sunlight and water, the tomato plants began to flourish and grow tall.', 'grow well', ['dry out', 'fall over', 'stop growing'], 1],
  ['conceal', 'Lily tried to conceal the gift behind her back so her mom would not see it.', 'hide', ['wrap', 'open', 'show'], 1],
  ['hesitated', 'Diego hesitated at the door, unsure whether to knock or walk away.', 'paused', ['rushed', 'shouted', 'laughed'], 1],
  ['scarce', 'In the dry season, food is scarce, and animals travel far to find enough to eat.', 'hard to find', ['easy to find', 'fresh', 'cheap'], 1],
  ['jubilant', 'The jubilant fans cheered, hugged, and danced after the last-second goal.', 'full of joy', ['angry', 'nervous', 'quiet'], 2],
  ['meager', 'Our meager supply of snacks, just two crackers each, did not last the trip.', 'small and not enough', ['large and filling', 'healthy', 'stale'], 2],
  ['diligent', 'Priya was diligent about practicing piano, working on it every single afternoon.', 'hardworking', ['lazy', 'talented', 'forgetful'], 2],
  ['obstacle', 'A fallen tree was an obstacle on the trail, so we had to climb over it.', 'something in the way', ['a shortcut', 'a resting place', 'a trail marker'], 2],
  ['tranquil', 'Unlike the noisy city, the lake was tranquil, with only birdsong in the air.', 'calm and peaceful', ['busy', 'dangerous', 'crowded'], 2],
  ['decline', 'Jamal had to decline the invitation because he already had plans that day.', 'say no to', ['accept', 'mail', 'forget'], 2],
  ['fatigue', 'By mile ten, fatigue set in, and the runner\'s legs felt heavy as stones.', 'great tiredness', ['speed', 'hunger', 'excitement'], 2],
  ['inquire', 'If you are lost, inquire at the front desk; someone there can answer your questions.', 'ask', ['complain', 'wait', 'pay'], 2],
  ['durable', 'These boots are durable; they lasted through three winters without a hole.', 'long-lasting', ['stylish', 'cheap', 'comfortable'], 2],
  ['novice', 'As a novice skater, Hana still wobbled, while the experts spun in circles.', 'beginner', ['expert', 'coach', 'judge'], 2],
  ['ample', 'There was ample room in the van; even with all our bags, two seats were empty.', 'more than enough', ['barely enough', 'none at all', 'too little'], 2],
  ['prohibited', 'Dogs are prohibited on this beach. Owners who bring them will be asked to leave.', 'not allowed', ['welcome', 'required', 'trained'], 2],
  ['candid', 'Grace gave a candid answer, telling the truth even though it was hard to say.', 'honest', ['silly', 'short', 'false'], 3],
  ['elated', 'Theo had expected to lose, so he was elated when the judges called his name.', 'extremely happy', ['confused', 'disappointed', 'calm'], 3],
  ['frugal', 'Being frugal, Aunt Mei reused gift bags and never bought what she did not need.', 'careful with money', ['generous', 'wasteful', 'wealthy'], 3],
  ['impartial', 'A referee must be impartial, treating both teams the same no matter who wins.', 'fair to all sides', ['strict', 'excited', 'unfriendly'], 3],
  ['lethargic', 'The heat made the dog lethargic; it barely lifted its head all afternoon.', 'without energy', ['playful', 'hungry', 'alert'], 3],
  ['meticulous', 'Marcus was meticulous with his model ship, gluing each tiny rope with tweezers.', 'very careful about details', ['quick and messy', 'bored', 'proud'], 3],
  ['ominous', 'Dark, ominous clouds rolled in, warning us that a storm was close.', 'threatening', ['fluffy', 'colorful', 'distant'], 3],
  ['persevere', 'Even after falling a dozen times, Nora chose to persevere until she could ride.', 'keep trying', ['give up', 'complain', 'rest'], 3],
  ['reprimand', 'The librarian gave a gentle reprimand to the boys who were shouting in the reading room.', 'scolding', ['reward', 'joke', 'book'], 3],
  ['skeptical', 'Ana was skeptical of the ad that promised a toy could fly; she doubted it was true.', 'doubtful', ['certain', 'excited', 'jealous'], 3],
  ['vivid', 'The painting used vivid reds and oranges that seemed to glow on the wall.', 'bright and strong', ['dull', 'pale', 'blurry'], 3],
  ['wary', 'The deer was wary of the hikers and kept its eyes on them, ready to run.', 'watchful and cautious', ['friendly', 'sleepy', 'curious'], 3]
];
ctxAdd('R3', CTX35.filter(x => x[4] < 3), 'ctx', 'V.1.3', 'ctx', lv => lv);
ctxAdd('R4', CTX35, 'ctx', 'V.1.3', 'ctx', lv => lv);
ctxAdd('R5', CTX35.filter(x => x[4] > 1), 'ctx', 'V.1.3', 'ctx', lv => lv - 1 || 1);

/* ---------- Grades 3-5: prefixes, suffixes and roots ---------- */
const PRE = { un: 'not', re: 'again', dis: 'not or the opposite of', pre: 'before', mis: 'wrongly', non: 'not', over: 'too much', sub: 'under', tri: 'three', bi: 'two', 'in': 'not', im: 'not' };
const SUF = { ful: 'full of', less: 'without', able: 'able to be', er: 'one who', ness: 'the state of being', ly: 'in a way that is', ment: 'the act or result of' };
const AFW = [['unlucky', 'un', 'lucky', 'not lucky'], ['unafraid', 'un', 'afraid', 'not afraid'], ['reheat', 're', 'heat', 'heat again'], ['rewrite', 're', 'write', 'write again'],
  ['disagree', 'dis', 'agree', 'not agree'], ['dishonest', 'dis', 'honest', 'not honest'], ['preheat', 'pre', 'heat', 'heat before'], ['preview', 'pre', 'view', 'see before'],
  ['misspell', 'mis', 'spell', 'spell wrongly'], ['misread', 'mis', 'read', 'read wrongly'], ['nonstop', 'non', 'stop', 'without stopping'], ['nonfiction', 'non', 'fiction', 'writing that is not made up'],
  ['overcook', 'over', 'cook', 'cook too much'], ['oversleep', 'over', 'sleep', 'sleep too long'], ['subway', 'sub', 'way', 'a train that runs under the ground'], ['submarine', 'sub', 'marine', 'a ship that travels under the sea'],
  ['tricycle', 'tri', 'cycle', 'a cycle with three wheels'], ['bicycle', 'bi', 'cycle', 'a cycle with two wheels'], ['incorrect', 'in', 'correct', 'not correct'], ['impossible', 'im', 'possible', 'not possible'],
  ['joyful', 'ful', 'joy', 'full of joy'], ['careful', 'ful', 'care', 'full of care'], ['fearless', 'less', 'fear', 'without fear'], ['spotless', 'less', 'spot', 'without a spot'],
  ['breakable', 'able', 'break', 'able to be broken'], ['washable', 'able', 'wash', 'able to be washed'], ['teacher', 'er', 'teach', 'one who teaches'], ['farmer', 'er', 'farm', 'one who farms'],
  ['kindness', 'ness', 'kind', 'the state of being kind'], ['darkness', 'ness', 'dark', 'the state of being dark'], ['quickly', 'ly', 'quick', 'in a quick way'], ['softly', 'ly', 'soft', 'in a soft way'],
  ['enjoyment', 'ment', 'enjoy', 'the act of enjoying'], ['payment', 'ment', 'pay', 'the act of paying'], ['rebuild', 're', 'build', 'build again'], ['unbelievable', 'un', 'believable', 'not believable']];
const ROOTS = [['aud', 'hear', ['audience', 'audio', 'audible']], ['vis', 'see', ['visible', 'vision', 'visitor']], ['port', 'carry', ['portable', 'transport', 'export']],
  ['dict', 'say', ['predict', 'dictionary', 'verdict']], ['rupt', 'break', ['erupt', 'interrupt', 'rupture']], ['tract', 'pull', ['tractor', 'attract', 'subtract']],
  ['graph', 'write or draw', ['autograph', 'paragraph', 'graphic']], ['phon', 'sound', ['telephone', 'microphone', 'phonics']], ['scope', 'look at', ['telescope', 'microscope', 'periscope']],
  ['bio', 'life', ['biology', 'biography', 'biome']], ['geo', 'earth', ['geography', 'geology', 'geode']], ['therm', 'heat', ['thermometer', 'thermos', 'thermal']],
  ['spect', 'look', ['inspect', 'spectator', 'spectacles']], ['struct', 'build', ['construct', 'structure', 'instruct']], ['aqua', 'water', ['aquarium', 'aquatic', 'aqueduct']],
  ['ped', 'foot', ['pedal', 'pedestrian', 'pedicure']], ['manu', 'hand', ['manual', 'manuscript', 'manufacture']], ['cent', 'hundred', ['century', 'percent', 'centimeter']],
  ['photo', 'light', ['photograph', 'photocopy', 'photosynthesis']], ['terr', 'land or earth', ['territory', 'terrain', 'terrarium']]];
const rootOf = w => ROOTS.find(r => r[2].includes(w));
const afxMeans = k => PRE[k] || SUF[k];
const isPre = k => k in PRE;
// Wrong meanings that misread the affix on the same base word, so the question tests the affix itself.
const VT_PRE = { re: b => `${b} again`, pre: b => `${b} before`, mis: b => `${b} wrongly`, over: b => `${b} too much` };
const afxWrong = (k, b, m) => {
  if (k in VT_PRE) return Object.keys(VT_PRE).filter(x => x !== k).map(x => VT_PRE[x](b));
  if (k === 'ful') return [`without ${b}`, `a little ${b}`, `not enough ${b}`];
  if (k === 'less') return b === 'spot' ? ['full of spots', 'a lot of spots', 'a few spots'] : [`full of ${b}`, `a lot of ${b}`, `a little ${b}`];
  if (['un', 'dis', 'in', 'im', 'non'].includes(k) && !m.startsWith('a ') && !m.startsWith('writing') && !m.startsWith('without')) return [`very ${b}`, `${b} again`, `${b} before`];
  return pickN(AFW.filter(x => x[1] !== k && x[3] !== m), 3).map(x => x[3]); };
['R3', 'R4', 'R5'].forEach(g => {
  const n = +G(g);
  add(g, 'voc', 'V.1.2', 'root', 1, 'afxm', 30, () => { const [w, k, base, m] = pick(AFW), d = afxWrong(k, base, m);
    return { s: `What does the word ${w} mean?`, a: m, d, w: `${isPre(k) ? 'The prefix ' + k + '-' : 'The suffix -' + k} means "${afxMeans(k)}." ${cap(w)} = ${isPre(k) ? k + ' + ' + base : base + ' + ' + k}, so it means "${m}."` }; });
  add(g, 'voc', 'V.1.2', 'root', 2, 'afxk', 24, () => { const k = pick(Object.keys(PRE).concat(Object.keys(SUF)).filter(x => !['in', 'im', 'non'].includes(x))), ex = AFW.filter(x => x[1] === k).map(x => x[0]);
    const others = Object.keys(isPre(k) ? PRE : SUF).filter(x => x !== k && !(afxMeans(k).startsWith('not') && afxMeans(x).startsWith('not')));
    return { s: `The ${isPre(k) ? 'prefix ' + k + '-' : 'suffix -' + k} is in the word${ex.length > 1 ? 's' : ''} ${ex.join(' and ')}. What does it mean?`, a: afxMeans(k), d: pickN(others.map(afxMeans), 3),
      w: `${isPre(k) ? k + '-' : '-' + k} means "${afxMeans(k)}." For example, ${ex[0]} means "${AFW.find(x => x[0] === ex[0])[3]}."` }; });
  if (n >= 4){
    add(g, 'voc', 'V.1.2', 'root', n === 4 ? 2 : 1, 'rootm', 30, () => { const [r, m, ws] = pick(ROOTS), w = pick(ws);
      return { s: `The word ${w} has the Greek or Latin root ${r}. What does ${r} mean?`, a: m, d: pickN(ROOTS.filter(x => x[0] !== r).map(x => x[1]), 3), w: `The root ${r} means "${m}," as in ${ws.join(', ')}.` }; });
    add(g, 'voc', 'V.1.2', 'root', 3, 'rootw', 30, () => { const [r, m, ws] = pick(ROOTS), w = pick(ws);
      return { s: `The root ${r} means "${m}." Which word most likely has to do with "${m}"?`, a: w, d: pickN(ROOTS.filter(x => x[0] !== r).map(x => pick(x[2])), 3), w: `${cap(w)} has the root ${r}, which means "${m}."` }; });
  }
});

/* ---------- Grades 2-5: figurative language ---------- */
const FIG = [
  ['simile', 'After the long hike, Rosa gulped her water like a thirsty camel.', 'like a thirsty camel', 'very eagerly, in big gulps', ['slowly and carefully', 'while standing in sand', 'while making animal noises']],
  ['simile', "The baby's cheeks were as soft as rose petals.", 'as soft as rose petals', 'very soft and smooth', ['pink with paint', 'covered in flowers', 'rough and dry']],
  ['simile', 'Our classroom was as quiet as a library at midnight.', 'as quiet as a library at midnight', 'completely silent', ['full of books', 'dark and scary', 'very late at night']],
  ['simile', 'Dev raced down the field like a cheetah chasing its lunch.', 'like a cheetah chasing its lunch', 'very fast', ['on his hands and feet', 'while he was hungry', 'very carefully']],
  ['simile', 'In the early morning, the lake was as smooth as a sheet of glass.', 'as smooth as a sheet of glass', 'completely flat and still', ['frozen solid', 'easy to break', 'made of glass']],
  ['simile', "The puppy's white fur was like a cloud.", 'like a cloud', 'very soft and fluffy', ['gray and wet', 'floating in the sky', 'about to rain']],
  ['metaphor', 'When Grandpa snores, he is a rumbling freight train.', 'he is a rumbling freight train', 'his snoring is very loud', ['he works on a train', 'he sleeps on a train', 'he moves very fast']],
  ['metaphor', "Ms. Ortiz's front yard is a rainbow of tulips.", 'a rainbow of tulips', 'full of tulips in many colors', ['under a rainbow after rain', 'growing only red flowers', 'painted on a wall']],
  ['metaphor', 'By noon in July, the playground was an oven.', 'was an oven', 'was very hot', ['was used for baking', 'was closed for cooking', 'was full of food']],
  ['metaphor', 'My little brother is a sponge when it comes to learning new words.', 'is a sponge', 'learns and remembers things quickly', ['is always wet', 'cleans up messes', 'forgets things easily']],
  ['metaphor', 'The stars were diamonds scattered across the night sky.', 'diamonds', 'bright, sparkling points of light', ['jewels people could pick up', 'very expensive', 'falling to the ground']],
  ['metaphor', 'With six library books inside, Lena\'s backpack was a brick.', 'was a brick', 'was very heavy', ['was made of clay', 'was red and square', 'was broken']],
  ['personification', 'The old wooden stairs groaned as we climbed to the attic.', 'groaned', 'made creaking sounds', ['felt sick', 'told us to stop', 'fell apart']],
  ['personification', 'The wind whispered through the pine trees.', 'whispered', 'made soft, quiet sounds', ['told a story', 'blew the trees down', 'kept a secret']],
  ['personification', 'The alarm clock screamed at 6:00 in the morning.', 'screamed', 'rang very loudly', ['was afraid', 'broke', 'ran slow']],
  ['personification', 'The sun smiled down on our picnic.', 'smiled down', 'shone brightly and warmly', ['had a face', 'went behind a cloud', 'set early']],
  ['personification', 'Hungry flames gobbled up the dry branches in the campfire.', 'gobbled up', 'burned quickly', ['ate food', 'went out', 'made smoke signals']],
  ['personification', 'The daisies danced in the spring breeze.', 'danced', 'moved back and forth', ['were planted in rows', 'took dance lessons', 'stood perfectly still']],
  ['hyperbole', 'This backpack weighs a ton!', 'weighs a ton', 'is very heavy', ['weighs exactly 2,000 pounds', 'is empty', 'is the size of a car']],
  ['hyperbole', "I've asked you a million times to shut the door.", 'a million times', 'many times', ['exactly one million times', 'only once', 'never']],
  ['hyperbole', 'Marcus was so hungry he could eat a horse.', 'could eat a horse', 'was extremely hungry', ['liked horse food', 'was not hungry', 'owned a horse']],
  ['hyperbole', 'The line for the roller coaster was a mile long.', 'a mile long', 'very long', ['exactly one mile', 'short', 'moving fast']],
  ['hyperbole', 'Waiting for summer break took forever.', 'took forever', 'seemed to take a very long time', ['never ended', 'went by quickly', 'happened every day']],
  ['hyperbole', 'My little sister has about a thousand stuffed animals.', 'about a thousand', 'a lot', ['exactly 1,000', 'only a few', 'none']],
  ['idiom', 'Leo felt under the weather, so he stayed home from school.', 'under the weather', 'sick', ['outside in the rain', 'worried about a storm', 'cold from the snow']],
  ['idiom', 'Learning to ride the scooter was a piece of cake for Mia.', 'a piece of cake', 'very easy', ['a sweet treat', 'a birthday present', 'very hard']],
  ['idiom', "Don't let the cat out of the bag about Dad's surprise party.", 'let the cat out of the bag', 'tell the secret', ['let the pet go outside', 'open the presents early', 'lose the cat']],
  ['idiom', 'When the game was canceled, the team was down in the dumps.', 'down in the dumps', 'sad', ['at the town dump', 'sitting on the ground', 'tired from playing']],
  ['idiom', 'You should hit the books if you want to do well on Friday\'s quiz.', 'hit the books', 'study hard', ['knock books off a shelf', 'buy new books', 'read just for fun']],
  ['idiom', "Jada's speech was so good it brought the house down.", 'brought the house down', 'made the audience cheer loudly', ['broke the building', 'made people leave', 'was very long']],
  ['idiom', 'The new student felt like a fish out of water on her first day.', 'a fish out of water', 'uncomfortable in a new place', ['thirsty', 'happy and relaxed', 'good at swimming']],
  ['idiom', "We'll cross that bridge when we come to it.", "cross that bridge when we come to it", 'deal with a problem when it happens', ['walk over a real bridge', 'build a bridge', 'stay away from rivers']],
  ['adage', 'Grandma always says, "The early bird catches the worm."', 'The early bird catches the worm', 'people who start early have an advantage', ['birds like to eat worms', 'wake up before the birds', 'worms come out at night']],
  ['adage', '"Don\'t count your chickens before they hatch," Uncle Ray warned.', "Don't count your chickens before they hatch", "don't count on something before it really happens", ['count chickens carefully', 'chickens need warm eggs', 'never buy chickens']],
  ['adage', 'Coach reminded us, "Practice makes perfect."', 'Practice makes perfect', 'doing something many times helps you get better', ['practice is always fun', 'only perfect players practice', 'practice is not needed']],
  ['adage', 'Mom said, "Look before you leap," when I wanted to join three clubs at once.', 'Look before you leap', 'think before you act', ['jump carefully', 'watch where you walk', 'join many clubs']]
];
const KIND = { simile: 'compares two things using like or as', metaphor: 'compares two things by saying one thing is another, without like or as',
  personification: 'gives human actions or feelings to something that is not human', hyperbole: 'exaggerates a lot to make a point', idiom: 'is a saying whose meaning is different from its exact words' };
[['R2', ['simile', 'idiom']], ['R3', ['simile', 'metaphor', 'personification', 'hyperbole']], ['R4', ['simile', 'metaphor', 'personification', 'hyperbole', 'idiom', 'adage']], ['R5', ['simile', 'metaphor', 'personification', 'hyperbole', 'idiom', 'adage']]].forEach(([g, kinds]) => {
  const b = BANK[g]; if (!b) return; R = rng('owl-lang-fig-' + g); let n = 0; const code = `ELA.${G(g)}.R.3.1`, cat = g === 'R2' ? 'lit' : 'voc';
  const push = (s, ch, w, diff) => b.items.push(mc(`${g.toLowerCase()}lang-fig-${String(++n).padStart(2, '0')}`, cat, code, s, ch, w, { diff, gen: true, practice: true, tag: 'fig', ...quiet }));
  const list = FIG.filter(f => kinds.includes(f[0]));
  for (const [k, s, p, m, d] of list){
    const st = g === 'R5' ? `Read the sentence. "${s}" What does the author want you to understand from "${p}"?` : `Read the sentence. "${s}" What does "${p}" mean?`;
    push(st, [m, ...pickN(d, 3)], `"${p}" ${k === 'adage' ? 'is a saying that means' : 'means'} "${m}." ${k === 'adage' ? '' : `It is ${k === 'idiom' ? 'an' : 'a'} ${k}: it ${KIND[k]}.`}`.trim(), g === 'R5' || k === 'adage' ? 3 : 2);
    const kk = kinds.filter(x => x !== 'adage');
    if (k !== 'adage' && kk.length > 2) push(`Read the sentence. "${s}" What kind of figurative language is "${p}"?`, [k, ...pickN(kk.filter(x => x !== k), 3)], `It is ${/^[aeiou]/.test(k) ? 'an' : 'a'} ${k}: it ${KIND[k]}.`, k === 'simile' ? 1 : 2);
  }
});

/* ---------- Grade 3: quotation marks, titles, addresses, plural possessives ---------- */
const QUOTES = [["Let's go to the beach", 'Theo'], ['I found a shell shaped like a star', 'Hana'], ['The bus is here', 'Ms. Diaz'], ['Please pass the crayons', 'Eli'],
  ['It is my turn to feed the fish', 'Zoe'], ['We need more paper towels', 'Coach Rivera'], ['The garden needs water', 'Grandpa'], ['I can finish the puzzle tonight', 'Nora'],
  ['The library opens at nine', 'Mr. Lee'], ['My kite is stuck in the tree', 'Kai']];
add('R3', 'lang', 'C.3.1', 'punct', 2, 'quote', 20, () => { const [q, who] = pick(QUOTES), front = R() < .5;
  if (front) return { s: 'Which sentence uses quotation marks and commas correctly?', a: `"${q}," said ${who}.`, d: [`"${q}, said ${who}."`, `${q}, "said ${who}."`, `"${q}" said, ${who}.`],
    w: 'Quotation marks go around the exact words someone says. The comma goes inside the closing quotation mark.' };
  return { s: 'Which sentence uses quotation marks and commas correctly?', a: `${who} said, "${q}."`, d: [`${who} said "${q}".`, `${who} said, ${q}."`, `"${who} said, ${q}."`],
    w: 'Put a comma after said, and put quotation marks around only the words that were spoken. The period goes inside the closing quotation mark.' }; });
const TITLES = ['The Fox and the Lost Kite', 'A Day at the Bay', 'The Secret of the Old Barn', 'Pancakes for the Whole Town', 'Max and the Moon Rock',
  'A Garden in the City', 'The Boy Who Loved Storms', 'Ten Tiny Turtles', 'The Mystery of the Missing Map', 'Up in the Tree House'];
const small = new Set(['a', 'an', 'the', 'and', 'of', 'in', 'at', 'for', 'to', 'on', 'up']);
add('R3', 'lang', 'C.3.1', 'punct', 2, 'title', 10, () => { const t = pick(TITLES), ws = t.split(' ');
  return { s: 'Which book title uses capital letters correctly?', a: t, d: [cap(t.toLowerCase()), ws.map(cap).join(' '), ws.map((w, i) => i === 0 ? w.toLowerCase() : w).join(' '), t.toLowerCase()].filter(x => x !== t),
    w: 'In a title, capitalize the first word, the last word and the important words. Short words like a, the, and, of and in stay lowercase unless they come first.' }; });
add('R3', 'lang', 'C.3.1', 'punct', 1, 'addr', 12, () => { const [c, st] = pick(CITIES), n = pick(NAMES);
  return { s: 'Which sentence is written correctly?', a: `${n}'s cousins live in ${c}, ${st}.`, d: [`${n}'s cousins live in ${c} ${st}.`, `${n}'s cousins live in ${c.toLowerCase()}, ${st.toLowerCase()}.`, `${n}'s cousins live in, ${c} ${st}.`],
    w: `Put a comma between a city and its state, and capitalize both: ${c}, ${st}.` }; });
const PPOSS = [['three students', 'students', 'backpacks'], ['two girls', 'girls', 'bikes'], ['the four puppies', 'puppies', 'bowls'], ['all the players', 'players', 'jerseys'],
  ['the two teachers', 'teachers', 'desks'], ['the five birds', 'birds', 'nests'], ['the children', 'children', 'coats'], ['the men on the team', 'men', 'helmets']];
add('R3', 'lang', 'C.3.1', 'punct', 3, 'pposs', 8, () => { const [who, pl, t] = pick(PPOSS), irr = !pl.endsWith('s'), sing = { children: 'child', men: 'man', puppies: 'puppy' }[pl] || pl.slice(0, -1);
  const a = irr ? `the ${pl}'s ${t}` : `the ${pl}' ${t}`;
  return { s: `Which shows the ${t} that belong to ${who}?`, a, d: [`the ${pl} ${t}`, `the ${sing}'s ${t}`, irr ? `the ${pl}s' ${t}` : `the ${pl}'s ${t}`],
    w: irr ? `${cap(pl)} is already plural and does not end in s, so add 's: ${a}.` : `${cap(pl)} is plural and ends in s, so add only an apostrophe: ${a}.` }; });

/* Grade 3 grammar: comparatives, conjunctions, abstract nouns, agreement, irregular past */
const ADJ = [['tall', 'taller', 'tallest'], ['fast', 'faster', 'fastest'], ['small', 'smaller', 'smallest'], ['big', 'bigger', 'biggest'], ['happy', 'happier', 'happiest'],
  ['funny', 'funnier', 'funniest'], ['loud', 'louder', 'loudest'], ['heavy', 'heavier', 'heaviest'], ['good', 'better', 'best'], ['bad', 'worse', 'worst'],
  ['colorful', 'more colorful', 'most colorful'], ['careful', 'more careful', 'most careful']];
const PETS = [['puppies', 'Max'], ['kittens', 'Pepper'], ['ponies', 'Star'], ['hamsters', 'Peanut'], ['parrots', 'Kiwi']];
add('R3', 'lang', 'C.3.1', 'gram', 2, 'comp', 24, () => { const [b, c, s] = pick(ADJ), [pl, nm] = pick(PETS), two = R() < .5;
  const wrong = c.startsWith('more') ? [b + 'er', s.replace('most ', '') + 'est'] : ['more ' + b, b === 'good' ? 'gooder' : b === 'bad' ? 'badder' : 'most ' + b];
  return { s: `Which word or words finish the sentence? "Of ${two ? 'the two' : 'all the'} ${pl}, ${nm} is the ____ one."`, a: two ? c : s, d: [two ? s : c, ...wrong],
    w: two ? `When you compare two things, use ${c}.` : `When you compare three or more things, use ${s}.` }; });
const CONJ = [['I wanted to swim', 'the pool was closed', 'but'], ['We can read a book', 'we can play a board game. You choose!', 'or'], ['It started to rain', 'we grabbed our umbrellas', 'so'],
  ['Leo brought apples', 'Ana brought grapes too', 'and'], ['The movie was long', 'it was exciting the whole time', 'but'], ['Nora missed the bus', 'her dad drove her to school', 'so'],
  ['Do you want soup', 'would you rather have a sandwich?', 'or'], ['The test was hard', 'Omar studied, so he did well', 'but'],
  ['Our team practiced every day', 'we won the championship', 'so'], ['You can walk to the park', 'you can ride your bike there', 'or'], ['Grace swept the floor', 'Eli washed the dishes, and soon the kitchen was clean', 'and']];
add('R3', 'lang', 'C.3.1', 'gram', 2, 'conj', 12, () => { const [x, y, c] = pick(CONJ), end = /[.?!]$/.test(y) ? '' : '.';
  return { s: `Which word best finishes the sentence? "${x}, ____ ${y}${end}"`, a: c, d: ['and', 'but', 'or', 'so', 'because'].filter(z => z !== c && !(c === 'and' && z === 'so') && !(c === 'so' && z === 'and')),
    w: { and: '"And" adds one idea to another.', but: '"But" shows that the second idea is different from what you might expect.', or: '"Or" gives a choice.', so: '"So" tells what happened because of the first part.' }[c] }; });
const ABS3 = ['showed', 'felt', 'began', 'smile', 'saw', 'clever', 'kept', 'important', 'waited', 'open', 'thanked', 'big'];
const ABS = [['Ava showed great courage on the high diving board.', 'courage', ['Ava', 'board']], ['The team felt pride after the long game.', 'pride', ['team', 'game']],
  ['Our friendship began in kindergarten.', 'friendship', ['kindergarten', 'Our']], ['Grandma\'s kindness made the new neighbors smile.', 'kindness', ['neighbors', 'Grandma']],
  ['Diego felt joy when he saw the puppy.', 'joy', ['puppy', 'Diego']], ['The scientist had a clever idea about the rocks.', 'idea', ['scientist', 'rocks']],
  ['Fear kept the kitten under the bed.', 'Fear', ['kitten', 'bed']], ['Honesty is important on any team.', 'Honesty', ['team', 'any']],
  ['The crowd waited in silence for the music to begin.', 'silence', ['crowd', 'music']], ['Hana\'s curiosity led her to open the old box.', 'curiosity', ['box', 'Hana']],
  ['The firefighters were thanked for their bravery.', 'bravery', ['firefighters', 'their']], ['Freedom is a big part of the story of our country.', 'Freedom', ['story', 'country']]];
add('R3', 'lang', 'C.3.1', 'gram', 3, 'abs', 12, () => { const i = Math.floor(R() * ABS.length), [s, a, d] = ABS[i];
  return { s: `Which word in the sentence is an abstract noun (it names a feeling, quality or idea)? "${s}"`, a, d: [...d, ABS3[i]], w: `"${a}" names something you cannot see, hear or touch, so it is an abstract noun.` }; });
const SUBJ = [['Ben and Ana', true], ['My little sister', false], ['My cousins', true], ['Our teacher', false], ['The players', true], ['Each student', false], ['The boy with the crayons', false], ['The girls in the tree house', true]];
const VB = [['walk', 'walks', 'to school'], ['eat', 'eats', 'lunch at noon'], ['need', 'needs', 'a new pencil'], ['sit', 'sits', 'by the window'], ['want', 'wants', 'to help']];
add('R3', 'lang', 'C.3.1', 'gram', 2, 'agree', 20, () => { const [sb, pl] = pick(SUBJ), [v, vs, rest] = pick(VB);
  return { s: `Which word finishes the sentence? "${sb} ____ ${rest}."`, a: pl ? v : vs, d: [pl ? vs : v, ING(v), (pl ? 'is ' : 'are ') + ING(v)],
    w: pl ? `"${sb}" means more than one, so the verb has no -s: ${v}.` : `"${sb}" is one ${sb === 'The boy with the crayons' ? 'boy' : 'person'}, so the verb ends in -s: ${vs}.` }; });

/* ---------- Grade 4: compound sentences, dialogue, confused words, progressive tense, relative pronouns, fragments ---------- */
const CLAUSES = [['The bell rang', 'the students lined up', 'and'], ['Kai wanted to swim', 'the water was too cold', 'but'], ['We can bake cookies', 'we can make a pie', 'or'],
  ['The storm knocked out the power', 'we used flashlights', 'so'], ['Priya finished her homework', 'she went outside to play', 'and'], ['The trail was steep', 'the view at the top was worth it', 'but'],
  ['The museum was closed', 'we went to the aquarium instead', 'so'], ['Marcus fed the fish', 'Grace walked the dog', 'and'], ['You can sit in the front', 'you can sit near the window', 'or'],
  ['The soup was hot', 'Eli waited for it to cool', 'so']];
add('R4', 'lang', 'C.3.1', 'punct', 2, 'cmpd', 20, () => { const [x, y, c] = pick(CLAUSES);
  return { s: 'Which sentence is punctuated correctly?', a: `${x}, ${c} ${y}.`, d: [`${x} ${c} ${y}.`, `${x} ${c}, ${y}.`, `${x}, ${c}, ${y}.`],
    w: `When "${c}" joins two complete sentences, put a comma before it: ${x}, ${c} ${y}.` }; });
const QQ = [['Can we stop for lunch', 'Omar'], ['Where did you find that shell', 'Lucia'], ['Is the game still on', 'Ben'], ['How tall is that tower', 'Priya'],
  ['Who left the gate open', 'Grandma'], ['Will the library be open tomorrow', 'Jamal'], ['What time does the show start', 'Ms. Ortiz'], ['Did anyone see my blue pen', 'Zoe']];
add('R4', 'lang', 'C.3.1', 'punct', 3, 'dq', 16, () => { const [q, who] = pick(QQ);
  return R() < .5 ? { s: 'Which sentence is punctuated correctly?', a: `"${q}?" asked ${who}.`, d: [`"${q}?," asked ${who}.`, `"${q}," asked ${who}?`, `"${q}" asked ${who}?`],
    w: 'When the spoken words are a question, the question mark goes inside the quotation marks, and no comma is needed.' }
    : { s: 'Which sentence is punctuated correctly?', a: `${who} asked, "${q}?"`, d: [`${who} asked, "${q}"?`, `${who} asked "${q}."`, `${who} asked, ${q}?"`],
    w: 'Put a comma after asked. The question mark belongs to the spoken words, so it goes inside the closing quotation mark.' }; });
const CONF = [['The kids left ____ shoes by the door.', 'their', ['there', "they're"]], ['Put the box over ____, next to the shelf.', 'there', ['their', "they're"]],
  ['____ going to the fair on Saturday.', "They're", ['Their', 'There']], ['I ate ____ slices of pizza.', 'two', ['too', 'to']], ['It is ____ cold to swim today.', 'too', ['to', 'two']],
  ['We walked ____ the corner store.', 'to', ['too', 'two']], ['Is this ____ jacket on the bench?', 'your', ["you're"]], ['____ going to love this book!', "You're", ['Your']],
  ['The bird hurt ____ wing.', 'its', ["it's"]], ['____ raining again.', "It's", ['Its']], ['Can I come ____?', 'too', ['to', 'two']], ['Look over ____ at the deer!', 'there', ['their', "they're"]],
  ['The dog wagged ____ tail.', 'its', ["it's"]], ['Did you remember ____ lunch?', 'your', ["you're"]], ['Our neighbors painted ____ fence blue.', 'their', ['there', "they're"]],
  ["____ the first one in line.", "You're", ['Your']]];
add('R4', 'lang', 'C.3.1', 'gram', 2, 'conf', 16, () => { const [s, a, d] = pick(CONF), up = /^____/.test(s), fix = x => up ? cap(x) : x, more = { their: ['there\'s'], there: ['there\'s'], "they're": ['there\'s'], two: ['tow'], too: ['tow'], to: ['tow'], your: ['yours', 'you'], "you're": ['yours', 'you'], its: ["its'", 'itself'], "it's": ["its'", 'itself'] }[a.toLowerCase()];
  return { s: `Which word finishes the sentence correctly? "${s}"`, a, d: d.concat(more.map(fix)),
    w: { their: '"Their" shows that something belongs to them.', there: '"There" tells about a place.', "they're": '"They\'re" is short for "they are."', two: '"Two" is the number 2.', too: '"Too" means "also" or "more than enough."', to: '"To" shows direction, as in "to the store."', your: '"Your" shows that something belongs to you.', "you're": '"You\'re" is short for "you are."', its: '"Its" shows that something belongs to it (no apostrophe).', "it's": '"It\'s" is short for "it is."' }[a.toLowerCase()] }; });
const PROG = [['build', 'building', 'a sandcastle'], ['paint', 'painting', 'the fence'], ['read', 'reading', 'comic books'], ['play', 'playing', 'soccer'], ['bake', 'baking', 'bread'],
  ['plant', 'planting', 'sunflowers'], ['clean', 'cleaning', 'the garage'], ['practice', 'practicing', 'their song'], ['write', 'writing', 'letters'], ['watch', 'watching', 'the parade']];
add('R4', 'lang', 'C.3.1', 'gram', 2, 'prog', 24, () => { const [, ing, rest] = pick(PROG), k = pick(['Right now', 'At noon yesterday', 'At noon tomorrow']);
  const o = { 'Right now': 'are ' + ing, 'At noon yesterday': 'were ' + ing, 'At noon tomorrow': 'will be ' + ing };
  return { s: `Which words finish the sentence? "${k}, the kids ____ ${rest}."`, a: o[k], d: Object.values(o).filter(x => x !== o[k]).concat(['is ' + ing]), n: 4,
    w: `${k === 'Right now' ? 'The present progressive (are + -ing) tells what is happening now.' : k === 'At noon yesterday' ? 'The past progressive (were + -ing) tells what was happening at a time in the past.' : 'The future progressive (will be + -ing) tells what will be happening at a time in the future.'}` }; });
const REL = [['The girl ____ won the spelling bee is my cousin.', 'who'], ['Our car, ____ is twelve years old, still runs well.', 'which'], ['The boy ____ dog got loose said he was sorry.', 'whose'],
  ['I found the book ____ you lost.', 'that'], ['The coach ____ trains our team used to play in college.', 'who'], ['The lake, ____ freezes every winter, is great for skating.', 'which'],
  ['The neighbor ____ garden has sunflowers gave us seeds.', 'whose'], ['This is the trail ____ leads to the waterfall.', 'that'], ['Students ____ finish early may read quietly.', 'who'], ['The artist ____ painting won first prize smiled.', 'whose']];
add('R4', 'lang', 'C.3.1', 'gram', 3, 'rel', 10, () => { const [s, a] = pick(REL);
  const d = ['who', 'whose', 'which', 'that'].filter(x => x !== a && !(['which', 'that'].includes(a) && ['which', 'that'].includes(x)) && !(a === 'who' && x === 'that') && !(a === 'that' && x === 'which')).concat(['whom', 'what']).slice(0, 3);
  return { s: `Which relative pronoun finishes the sentence? "${s}"`, a, d, w: { who: '"Who" tells about a person.', whose: '"Whose" shows that something belongs to someone.', which: '"Which" adds extra information about a thing.', that: '"That" tells which thing you mean.' }[a] }; });
const SUBJS = ['The tall giraffe', 'My older cousin', 'The tired hikers', 'Our class', 'The little robot', 'The baker'];
const PREDS = ['ate leaves from the top branch', 'won a prize at the science fair', 'rested under a shady tree', 'planted a garden behind the school', 'rolled across the kitchen floor', 'made fresh bread before sunrise'];
add('R4', 'lang', 'C.3.1', 'gram', 2, 'frag', 24, () => { const i = Math.floor(R() * SUBJS.length), s = SUBJS[i], p = PREDS[i], j = (i + 1 + Math.floor(R() * 5)) % 6;
  if (R() < .6) return { s: 'Which is a complete sentence?', a: `${s} ${p}.`, d: [`${s}.`, `${cap(p)}.`, `Because ${lowerFirst(s)} ${p}.`],
    w: 'A complete sentence has a subject (who or what) and a predicate (what they did), and it expresses a whole thought.' };
  return { s: 'Which is a run-on sentence?', a: `${s} ${p} ${lowerFirst(SUBJS[j])} ${PREDS[j]}.`, d: [`${s} ${p}.`, `${s} ${p}, and ${lowerFirst(SUBJS[j])} ${PREDS[j]}.`, `${s} ${p}. ${SUBJS[j]} ${PREDS[j]}.`],
    w: 'A run-on joins two complete sentences with no punctuation or joining word. Fix it with a period, or with a comma and a word like and.' }; });

/* ---------- Grade 5: commas after introductions, yes/no, names and tag questions; perfect tenses; correlative conjunctions; tense shifts ---------- */
const INTRO = [['After lunch', 'we walked to the museum'], ['Before the game', 'the team stretched'], ['When the bell rang', 'everyone hurried outside'], ['During the storm', 'the lights flickered'],
  ['If it rains tomorrow', 'the picnic will move indoors'], ['Last summer', 'my family visited the Grand Canyon'], ['Although it was late', 'Diego kept reading'], ['As the sun set', 'the frogs began to sing']];
add('R5', 'lang', 'C.3.1', 'punct', 2, 'intro', 16, () => { const [x, y] = pick(INTRO), xs = x.split(' ');
  return { s: 'Which sentence uses a comma correctly?', a: `${x}, ${y}.`, d: [`${x} ${y}.`, `${xs[0]}, ${xs.slice(1).join(' ')} ${y}.`, `${x} ${y.split(' ')[0]}, ${y.split(' ').slice(1).join(' ')}.`],
    w: `Put a comma after an introductory word, phrase or clause: "${x}," then the rest of the sentence.` }; });
const ADDR = [['please pass the salt', 'statement'], ['can you help me carry this box', 'question'], ['your painting is amazing', 'statement'], ['are you ready to go', 'question'], ['the bus is leaving', 'statement']];
add('R5', 'lang', 'C.3.1', 'punct', 2, 'addr5', 20, () => { const n = pick(NAMES), [t, k] = pick(ADDR), end = k === 'question' ? '?' : '.', kind = pick(['name', 'yes', 'tag']);
  if (kind === 'name') return { s: 'Which sentence uses commas correctly?', a: `${n}, ${t}${end}`, d: [`${n} ${t}${end}`, `${n} ${t.split(' ')[0]}, ${t.split(' ').slice(1).join(' ')}${end}`, `${n}, ${t.split(' ')[0]}, ${t.split(' ').slice(1).join(' ')}${end}`],
    w: `When you speak directly to someone by name, set the name off with a comma: ${n}, ...` };
  if (kind === 'yes') { const ans = pick(['Yes, I finished my book report', 'No, the store is closed today', 'Yes, we can meet at the library', 'No, I have not seen the cat']); const [w0, ...rest] = ans.split(', ');
    return { s: 'Which sentence uses a comma correctly?', a: ans + '.', d: [w0 + ' ' + rest.join(' ') + '.', w0 + ' ' + rest.join(' ').split(' ')[0] + ', ' + rest.join(' ').split(' ').slice(1).join(' ') + '.', (w0 + ', ' + rest.join(' ')).replace(/^(\S+, \S+ \S+)/, '$1,') + '.'], w: `Put a comma after yes or no at the start of a sentence.` }; }
  const tg = pick([['You like pizza', "don't you"], ['The game starts at six', "doesn't it"], ['We can bring a friend', "can't we"], ['That movie was funny', "wasn't it"]]);
  return { s: 'Which sentence uses a comma correctly?', a: `${tg[0]}, ${tg[1]}?`, d: [`${tg[0]} ${tg[1]}?`, `${tg[0]} ${tg[1]},?`, `${tg[0]}, ${tg[1]}.`], w: 'Use a comma before a tag question at the end of a sentence.' }; });
const PERF = [['By the time the bus came, we ____ breakfast.', 'had eaten', ['have eaten', 'will have eaten', 'will eat']], ['Since Monday, Rosa ____ three books.', 'has read', ['had read', 'will have read', 'will read']],
  ['By next June, I ____ fifth grade.', 'will have finished', ['had finished', 'have finished', 'has finished']], ['Before the movie started, Ben ____ all his popcorn.', 'had eaten', ['has eaten', 'will have eaten']],
  ['So far this year, our class ____ two field trips.', 'has taken', ['had taken', 'will have taken', 'will take']], ['By the end of the week, the workers ____ the bridge.', 'will have built', ['had built', 'have built', 'has built']],
  ['When we arrived, the show ____ already started.', 'had', ['has', 'will have', 'have']], ['Grandma ____ in Tampa for forty years and still lives there.', 'has lived', ['had lived', 'will have lived', 'will live']],
  ['By the time you read this, I ____ for camp.', 'will have left', ['had left', 'have left', 'has left']], ['The snow ____ before we woke up.', 'had melted', ['has melted', 'will have melted', 'will melt']]];
add('R5', 'lang', 'C.3.1', 'gram', 3, 'perf', 10, () => { const [s, a, d] = pick(PERF);
  return { s: `Which verb finishes the sentence correctly? "${s}"`, a, d, w: a.startsWith('had') ? 'The past perfect (had + verb) shows an action finished before another past time.' : a.startsWith('will') ? 'The future perfect (will have + verb) shows an action that will be finished by a time in the future.' : 'The present perfect (has or have + verb) shows an action that started in the past and connects to now.' }; });
const CORR = [['____ the cat nor the dog wanted to go outside.', 'Neither', ['Either', 'Both', 'Or']], ['You can have ____ juice or milk with lunch.', 'either', ['neither', 'both', 'nor']],
  ['____ my sister and my brother play chess.', 'Both', ['Either', 'Neither', 'Not']], ['Kai is not only a fast runner ____ a strong swimmer.', 'but also', ['or', 'nor', 'so']],
  ['We will ____ walk nor drive; we will ride our bikes.', 'neither', ['either', 'both', 'or']], ['____ Ana or Omar will lead the group today.', 'Either', ['Neither', 'Both', 'Nor']],
  ['The trip was ____ fun and educational.', 'both', ['either', 'neither', 'nor']], ['Not only did it snow, ____ it also hailed.', 'but', ['or', 'nor', 'so']]];
add('R5', 'lang', 'C.3.1', 'gram', 2, 'corr', 8, () => { const [s, a, d] = pick(CORR);
  return { s: `Which word or words finish the sentence? "${s}"`, a, d, w: 'Correlative conjunctions work in pairs: either/or, neither/nor, both/and, not only/but also.' }; });
const SHIFT = [['Yesterday, I walked to the store and bought milk.', 'Yesterday, I walked to the store and buy milk.'], ['Every morning, Nora feeds the cat and waters the plants.', 'Every morning, Nora feeds the cat and watered the plants.'],
  ['Last night, we watched a movie and ate popcorn.', 'Last night, we watch a movie and ate popcorn.'], ['Tomorrow, the class will visit the zoo and will see the lions.', 'Tomorrow, the class will visit the zoo and saw the lions.'],
  ['When the whistle blew, the swimmers jumped into the pool.', 'When the whistle blew, the swimmers jump into the pool.'], ['Theo opens the box and finds a note.', 'Theo opens the box and found a note.'],
  ['After school, Maya practiced piano and finished her homework.', 'After school, Maya practiced piano and finishes her homework.'], ['On Saturdays, we clean our rooms and help in the garden.', 'On Saturdays, we clean our rooms and helped in the garden.']];
add('R5', 'lang', 'C.3.1', 'gram', 3, 'shift', 16, () => { const i = Math.floor(R() * SHIFT.length), [ok, bad] = SHIFT[i], others = pickN(SHIFT.filter((_, j) => j !== i).map(x => x[0]), 2);
  return R() < .5 ? { s: 'Which sentence has a verb tense shift that does not make sense?', a: bad, d: [ok, ...others], w: 'Both actions happen at the same time, so both verbs should be in the same tense.' }
    : { s: 'Which sentence keeps the verb tense correct?', a: ok, d: [bad, ...pickN(SHIFT.filter((_, j) => j !== i).map(x => x[1]), 2)], w: 'In the correct sentence, both actions use the same tense because they happen at the same time.' }; });

/* Grades 4-5 also review Grade 3 comparatives and plural possessives, and Grade 5 reviews the Grade 4 confused words and fragments,
   so each conventions topic has enough questions for several new sets. */
const copyFrom = (from, to, keys) => { const a = BANK[from], b = BANK[to]; if (!a || !b) return;
  for (const it of a.items) if (it.practice && keys.some(k => it.id.includes(`lang-${k}-`)))
    b.items.push({ ...it, id: it.id.replace(from.toLowerCase(), to.toLowerCase()), align: { 'FL-BEST': it.align['FL-BEST'].replace(`ELA.${G(from)}.`, `ELA.${G(to)}.`) }, diff: Math.max(1, (it.diff || 2) - 1) }); };
copyFrom('R3', 'R4', ['comp', 'pposs', 'quote', 'agree']);
copyFrom('R4', 'R5', ['conf', 'frag', 'cmpd', 'dq', 'prog']);
copyFrom('R1', 'R2', ['agree']);
}
