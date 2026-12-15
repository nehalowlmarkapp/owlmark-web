/* Owlmark reading practice-only questions, Grades 3-5, part 2: word relationships (homophones, words with more
   than one meaning, shades of meaning) and more grammar (kinds of sentences, subjects and predicates,
   prepositions, helping verbs). All sentences and word lists are Owlmark's own; not copied or adapted from any
   released or secure test item or any other publisher's skill lists. Same shape as rlang.js (practice: true, tag).
   Loaded after rlang.js and before r-ccss.js. */
{
const BANK = window.OWL_BANK, { mc } = window.OWL_Q;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R;
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const quiet = { sayChoices: false };
// Adds one question per entry of `list` to grade bank g. fn(entry) returns { s, a, d, w }.
function each(g, cat, code, tag, diff, key, list, fn){
  const b = BANK[g]; if (!b) return; R = rng('owl-lang2-' + g + '-' + key); let n = 0;
  for (const e of list){ const q = fn(e); if (!q) continue; const ds = [...new Set(q.d)].filter(x => x !== q.a);
    b.items.push(mc(`${g.toLowerCase()}lang-${key}-${String(++n).padStart(2, '0')}`, cat, `ELA.${g.slice(1)}.${code}`, q.s, [q.a, ...ds], q.w, { diff, gen: true, practice: true, tag, ...quiet })); }
}

/* Homophones: sentence, right word, sound-alike word */
const HOMO = [['The wind ____ the kite away.', 'blew', 'blue'], ['A ____ ran into the woods.', 'deer', 'dear'], ['I ate ____ pancakes at breakfast.', 'eight', 'ate'],
  ['The cut on my knee will ____ in a week.', 'heal', 'heel'], ['We walked ____ the park to get home.', 'through', 'threw'], ['Mix the ____ with eggs to make dough.', 'flour', 'flower'],
  ['The ship sailed across the ____.', 'sea', 'see'], ['Can you ____ the bell ringing?', 'hear', 'here'], ['Put the books over ____.', 'here', 'hear'],
  ['Turn ____ at the stop sign.', 'right', 'write'], ['Please ____ your name at the top.', 'write', 'right'], ['The candle burned for an ____.', 'hour', 'our'],
  ['We had to ____ in line for tickets.', 'wait', 'weight'], ["The bear's ____ was thick and brown.", 'fur', 'fir'], ['We bought a new ____ of shoes.', 'pair', 'pear'],
  ['I ate a juicy ____ for a snack.', 'pear', 'pair'], ['Our team ____ the game!', 'won', 'one'], ['The dog wagged its ____.', 'tail', 'tale'],
  ['Grandma told us a ____ about a dragon.', 'tale', 'tail'], ['I ____ the ball to my brother.', 'threw', 'through'], ['Do you ____ the way to the library?', 'know', 'no'],
  ['The ____ of the boat cut through the water.', 'bow', 'bough'], ['A ____ of glass broke in the storm.', 'pane', 'pain']];
// Two more wrong choices come from other homophone pairs whose part of speech cannot fit the blank.
const POS = { blew: 'v', deer: 'n', eight: 'num', heal: 'v', through: 'p', flour: 'n', sea: 'n', hear: 'v', here: 'adv', right: 'x', write: 'v', hour: 'n', wait: 'v',
  fur: 'n', pair: 'n', pear: 'n', won: 'v', tail: 'n', tale: 'n', threw: 'v', know: 'v', bow: 'n', pane: 'n' };
const homoQ = ([s, a, d]) => ({ s: `Which word correctly finishes the sentence? "${s}"`, a, d: [d, ...pickN(HOMO.map(h => h[1]).filter(x => x !== a && x !== d && POS[x] !== 'x' && POS[x] !== POS[a]), 2)], w: `${a[0].toUpperCase() + a.slice(1)} and ${d} sound the same but have different spellings and meanings. They are homophones. "${s.replace('____', a)}"` });

/* Words with more than one meaning: word, sentence, meaning here, other meaning */
const MULTI = [['bat', 'The bat flew out of the cave at dusk.', 'a flying animal', 'a stick for hitting a ball'], ['bat', 'Jamal swung the bat and hit a home run.', 'a stick for hitting a ball', 'a flying animal'],
  ['bark', 'The bark on the old oak was rough.', 'the outer covering of a tree', 'the sound a dog makes'], ['bark', 'Our puppy will bark at the mail carrier.', 'make the sound a dog makes', 'the outer covering of a tree'],
  ['fall', 'The leaves turn orange in the fall.', 'autumn', 'to drop down'], ['fall', "Hold the rail so you don't fall.", 'drop down', 'autumn'],
  ['light', 'The box was light enough to carry with one hand.', 'not heavy', 'something that makes it bright'], ['light', 'Turn on the light so we can read.', 'something that makes it bright', 'not heavy'],
  ['ring', "The ring on Grandma's finger was gold.", 'a band worn as jewelry', 'to make a bell sound'], ['ring', 'Did you hear the phone ring?', 'make a bell sound', 'a band worn as jewelry'],
  ['watch', "Let's watch the fireworks from the porch.", 'look at', 'a small clock worn on the wrist'], ['watch', 'Theo checked his watch; it was noon.', 'a small clock worn on the wrist', 'look at'],
  ['park', 'Dad will park the car near the store.', 'stop and leave a vehicle', 'an outdoor place with grass and trees'], ['park', 'We had a picnic at the park.', 'an outdoor place with grass and trees', 'stop and leave a vehicle'],
  ['duck', "Duck so the ball doesn't hit you!", 'lower your head quickly', 'a water bird'], ['duck', 'A duck paddled across the pond.', 'a water bird', 'lower your head quickly'],
  ['rock', 'Grandma likes to rock in her chair.', 'move back and forth', 'a stone'], ['rock', 'Kai skipped a flat rock across the lake.', 'a stone', 'move back and forth'],
  ['trunk', "We packed our coats in the car's trunk.", 'a storage space in the back of a car', "an elephant's long nose"], ['trunk', 'An elephant uses its trunk to drink.', "an elephant's long nose", 'a storage space in the back of a car'],
  ['train', 'The coach will train us for the race.', 'teach and help practice', 'a vehicle that runs on tracks'], ['train', 'We rode the train into the city.', 'a vehicle that runs on tracks', 'teach and help practice'],
  ['scale', 'Put the apples on the scale to weigh them.', 'a tool for weighing', "a thin plate on a fish's skin"], ['scale', 'A fish scale glittered on the dock.', "a thin plate on a fish's skin", 'a tool for weighing']];
const EXTRA = ['a kind of music', 'to run very fast', 'a bright color'];
const multiQ = ([w, s, a, d]) => ({ s: `Read the sentence. "${s}" What does ${w} mean in this sentence?`, a, d: [d, ...pickN(EXTRA, 2)], w: `${w[0].toUpperCase() + w.slice(1)} has more than one meaning. Here, the rest of the sentence shows it means "${a}."` });

/* Shades of meaning: weakest to strongest */
const SHADES = [['cool', 'cold', 'freezing'], ['warm', 'hot', 'scorching'], ['like', 'love', 'adore'], ['walk', 'jog', 'sprint'], ['whisper', 'talk', 'shout'],
  ['nibble', 'eat', 'devour'], ['glad', 'happy', 'overjoyed'], ['sleepy', 'tired', 'exhausted'], ['damp', 'wet', 'soaked'], ['small', 'tiny', 'microscopic'],
  ['big', 'huge', 'gigantic'], ['upset', 'angry', 'furious'], ['good', 'great', 'excellent'], ['sip', 'drink', 'gulp'], ['drizzle', 'rain', 'downpour'], ['nervous', 'scared', 'terrified']];
const shadeQ = (strong) => (set) => { const order = pickN(set, 3);
  return strong ? { s: `Which word is the strongest: ${order.join(', ')}?`, a: set[2], d: [set[0], set[1], 'They are all the same.'], w: `From weakest to strongest: ${set.join(', ')}. ${set[2][0].toUpperCase() + set[2].slice(1)} is the strongest.` }
    : { s: `Which word is the weakest (least strong): ${order.join(', ')}?`, a: set[0], d: [set[1], set[2], 'They are all the same.'], w: `From weakest to strongest: ${set.join(', ')}. ${set[0][0].toUpperCase() + set[0].slice(1)} is the weakest.` }; };

['R3', 'R4', 'R5'].forEach(g => {
  const d = g === 'R3' ? 1 : g === 'R4' ? 2 : 2;
  each(g, 'voc', 'V.1.3', 'wrd', d, 'homo', HOMO, homoQ);
  each(g, 'voc', 'V.1.3', 'wrd', d + 1 > 3 ? 3 : d + 1, 'multi', MULTI, multiQ);
  each(g, 'voc', 'V.1.3', 'wrd', d, 'shadeS', SHADES, shadeQ(true));
  each(g, 'voc', 'V.1.3', 'wrd', 2, 'shadeW', SHADES, shadeQ(false));
});

/* Kinds of sentences */
const KINDS = { 'statement (it tells something)': ['The library closes at five.', 'Owls hunt at night.', 'Our class planted beans.', 'The river flows into the bay.', 'My cousin plays the drums.'],
  'question (it asks something)': ['Where did you put the map?', 'Is it time for lunch?', 'How many eggs do we need?', 'Who left the gate open?', 'Can you hear the rain?'],
  'command (it tells someone to do something)': ['Please close the window.', 'Put your shoes by the door.', 'Wash your hands before dinner.', 'Turn left at the corner.', 'Hand me the scissors, please.'],
  'exclamation (it shows strong feeling)': ['What a beautiful sunset!', 'Wow, we won the championship!', "I can't believe it's snowing!", 'That roller coaster was amazing!', 'Hooray, the puppy is home!'] };
const KK = Object.keys(KINDS), KIND_LIST = KK.flatMap(k => KINDS[k].map(s => [s, k]));
const kindQ = ([s, k]) => ({ s: `What kind of sentence is this? "${s}"`, a: k, d: KK.filter(x => x !== k), w: `"${s}" is a ${k}.` });

/* Complete subject and complete predicate */
const SP = [['The tall giraffe', 'ate leaves from the treetop.'], ['My little brother', 'built a fort out of pillows.'], ['Three noisy crows', 'landed on the fence.'],
  ['The old lighthouse', 'stands at the edge of the bay.'], ['Our science teacher', 'brought a snake to class.'], ['The girls on the soccer team', 'cheered after the game.'],
  ['A cold wind', 'blew across the field.'], ['The bakery on Main Street', 'sells warm cinnamon rolls.'], ['Every student in our class', 'wrote a poem.'], ['The hungry pelican', 'dove into the water.']];
const spQ = subj => ([s, p]) => { const whole = `${s} ${p}`, firstP = p.split(' ')[0], lastS = s.split(' ').slice(1).join(' ');
  return subj ? { s: `What is the complete subject of this sentence? "${whole}"`, a: s, d: [p.replace(/\.$/, ''), `${s} ${firstP}`, lastS], w: `The complete subject tells who or what the sentence is about: "${s}."` }
    : { s: `What is the complete predicate of this sentence? "${whole}"`, a: p.replace(/\.$/, ''), d: [s, firstP, `${s.split(' ').pop()} ${p.replace(/\.$/, '')}`], w: `The complete predicate tells what the subject does or is: "${p.replace(/\.$/, '')}."` }; };

/* Prepositions */
const PREP = [['The cat hid under the porch.', 'under', ['cat', 'hid']], ['We walked across the bridge.', 'across', ['walked', 'bridge']], ['Ana put the vase on the table.', 'on', ['put', 'vase']],
  ['The ball rolled behind the couch.', 'behind', ['ball', 'rolled']], ['Kai waited outside the store.', 'outside', ['waited', 'store']], ['The plane flew above the clouds.', 'above', ['plane', 'flew']],
  ['We ate lunch after the game.', 'after', ['ate', 'lunch']], ['Diego sat between his two friends.', 'between', ['sat', 'friends']], ['The bird flew into the barn.', 'into', ['bird', 'flew']],
  ['A frog jumped over the log.', 'over', ['frog', 'jumped']], ['The keys are inside my backpack.', 'inside', ['keys', 'backpack']], ['We hiked toward the waterfall.', 'toward', ['hiked', 'waterfall']]];
// A third wrong choice is another word from the same sentence.
const more = (s, a, d) => d.concat(s.replace(/[.,!?]/g, '').split(' ').filter(x => x !== a && !d.includes(x) && !/^(the|a|an|The|A|An)$/.test(x)).slice(0, 1));
const prepQ = ([s, a, d]) => ({ s: `Which word is a preposition in this sentence? "${s}"`, a, d: more(s, a, d), w: `A preposition shows how a noun is related to another word, such as where or when. "${a}" tells where or when.` });

/* Helping verbs */
const HELP = [['Ana is painting a mural.', 'is', ['painting', 'mural']], ['We have finished our chores.', 'have', ['finished', 'chores']], ['The kids were laughing at the clown.', 'were', ['laughing', 'kids']],
  ['Theo will bring the snacks.', 'will', ['bring', 'snacks']], ['I can ride a bike with no hands.', 'can', ['ride', 'bike']], ['They had eaten dinner already.', 'had', ['eaten', 'dinner']],
  ['The dog was barking loudly.', 'was', ['barking', 'dog']], ['You should wear a coat today.', 'should', ['wear', 'coat']], ['Our team has won three games.', 'has', ['won', 'games']],
  ['The bus might arrive late.', 'might', ['arrive', 'bus']]];
const helpQ = ([s, a, d]) => ({ s: `Which word is the helping verb in this sentence? "${s}"`, a, d: more(s, a, d), w: `"${a}" helps the main verb (${d[0]}) tell when or how the action happens.` });

each('R3', 'lang', 'C.3.1', 'gram', 1, 'kind', KIND_LIST, kindQ);
each('R4', 'lang', 'C.3.1', 'gram', 1, 'kind', KIND_LIST.filter((_, i) => i % 2 === 0), kindQ);
each('R3', 'lang', 'C.3.1', 'gram', 2, 'subj', SP, spQ(true));
each('R3', 'lang', 'C.3.1', 'gram', 2, 'pred', SP, spQ(false));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'subj', SP, spQ(true));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'pred', SP, spQ(false));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'prep', PREP, prepQ);
each('R5', 'lang', 'C.3.1', 'gram', 1, 'prep', PREP, prepQ);
each('R4', 'lang', 'C.3.1', 'gram', 2, 'help', HELP, helpQ);
each('R5', 'lang', 'C.3.1', 'gram', 1, 'help', HELP, helpQ);
}
