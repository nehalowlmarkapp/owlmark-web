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

/* Words with more than one meaning: word, sentence, meaning here, other meaning, a third real meaning,
   and a wrong meaning that seems to fit the sentence. All four choices are believable. */
const MULTI = [['bat', 'The bat flew out of the cave at dusk.', 'a flying animal', 'a stick for hitting a ball', 'to blink your eyes quickly', 'a deep hole in a hill'],
  ['bat', 'Jamal swung the bat and hit a home run.', 'a stick for hitting a ball', 'a flying animal', 'to blink your eyes quickly', 'a fast, hard throw'],
  ['bark', 'The bark on the old oak was rough.', 'the outer covering of a tree', 'the sound a dog makes', 'a short, sharp shout', 'the leaves at the top of a tree'],
  ['bark', 'Our puppy will bark at the mail carrier.', 'make the sound a dog makes', 'the outer covering of a tree', 'scrape the skin by bumping into something', 'run after something'],
  ['fall', 'The leaves turn orange in the fall.', 'autumn', 'drop down', 'a waterfall', 'a cold, windy day'],
  ['fall', "Hold the rail so you don't fall.", 'drop down', 'autumn', 'a waterfall', 'get lost'],
  ['light', 'The box was light enough to carry with one hand.', 'not heavy', 'something that makes it bright', 'pale in color', 'small in size'],
  ['light', 'Turn on the light so we can read.', 'something that makes it bright', 'not heavy', 'pale in color', 'a window'],
  ['ring', "The ring on Grandma's finger was gold.", 'a band worn as jewelry', 'make a bell sound', 'a circle-shaped space where a show happens', 'a bracelet'],
  ['ring', 'Did you hear the phone ring?', 'make a bell sound', 'a band worn as jewelry', 'make a circle around something', 'break down'],
  ['watch', "Let's watch the fireworks from the porch.", 'look at', 'a small clock worn on the wrist', 'a time to stay awake and guard', 'listen to'],
  ['watch', 'Theo checked his watch; it was noon.', 'a small clock worn on the wrist', 'look at', 'a time to stay awake and guard', 'a calendar'],
  ['park', 'Dad will park the car near the store.', 'stop and leave a vehicle', 'an outdoor place with grass and trees', 'a stadium where ball teams play', 'wash'],
  ['park', 'We had a picnic at the park.', 'an outdoor place with grass and trees', 'stop and leave a vehicle', 'a stadium where ball teams play', 'a backyard'],
  ['duck', "Duck so the ball doesn't hit you!", 'lower your head quickly', 'a water bird', 'avoid answering a question', 'run away'],
  ['duck', 'A duck paddled across the pond.', 'a water bird', 'lower your head quickly', 'avoid answering a question', 'a small boat'],
  ['rock', 'Grandma likes to rock in her chair.', 'move back and forth', 'a stone', 'a loud kind of music', 'sit still'],
  ['rock', 'Kai skipped a flat rock across the lake.', 'a stone', 'move back and forth', 'a loud kind of music', 'a shell'],
  ['trunk', "We packed our coats in the car's trunk.", 'a storage space in the back of a car', "an elephant's long nose", 'the main stem of a tree', 'a backpack'],
  ['trunk', 'An elephant uses its trunk to drink.', "an elephant's long nose", 'a storage space in the back of a car', 'the main stem of a tree', 'a mouth'],
  ['train', 'The coach will train us for the race.', 'teach and help practice', 'a vehicle that runs on tracks', 'the long back part of a dress', 'race against'],
  ['train', 'We rode the train into the city.', 'a vehicle that runs on tracks', 'teach and help practice', 'the long back part of a dress', 'a city bus'],
  ['scale', 'Put the apples on the scale to weigh them.', 'a tool for weighing', "a thin plate on a fish's skin", 'climb up something', 'a basket'],
  ['scale', 'A fish scale glittered on the dock.', "a thin plate on a fish's skin", 'a tool for weighing', 'climb up something', 'a fin']];
const multiQ = ([w, s, a, d, t, x]) => ({ s: `Read the sentence. "${s}" What does ${w} mean in this sentence?`, a, d: [d, t, x],
  w: `${w[0].toUpperCase() + w.slice(1)} has more than one meaning, such as "${a}," "${d}" and "${t}." The other words in this sentence show it means "${a}."\n"${x}" may seem to fit the sentence, but it is not a meaning of ${w}.` });

/* Shades of meaning: four real words on one scale, weakest to strongest. The ends are clearly the weakest
   and strongest; the two middle words are there to tempt a quick guess. Weekly review 2026-12-20: no near-ties
   at either end (sleepy/tired, great/excellent) and every set is one scale (sip, drink, gulp, guzzle). */
const SHADES = [['cool', 'cold', 'frosty', 'freezing'], ['lukewarm', 'warm', 'hot', 'scorching'], ['stroll', 'walk', 'jog', 'sprint'], ['whisper', 'talk', 'shout', 'scream'],
  ['nibble', 'bite', 'eat', 'devour'], ['content', 'happy', 'delighted', 'overjoyed'], ['a little tired', 'tired', 'worn out', 'exhausted'], ['damp', 'wet', 'soggy', 'soaked'],
  ['small', 'tiny', 'teeny', 'microscopic'], ['bothered', 'annoyed', 'angry', 'furious'], ['okay', 'good', 'excellent', 'perfect'], ['sip', 'drink', 'gulp', 'guzzle'],
  ['drizzle', 'shower', 'rain', 'downpour'], ['uneasy', 'nervous', 'scared', 'terrified'], ['breeze', 'wind', 'gust', 'gale']];
const shadeQ = (strong) => (set) => { const order = pickN(set, 4), [lo, , , hi] = set, C = x => x[0].toUpperCase() + x.slice(1);
  return strong ? { s: `Which word is the strongest: ${order.join(', ')}?`, a: hi, d: set.slice(0, 3), w: `From weakest to strongest: ${set.join(', ')}. ${C(hi)} is the strongest. ${C(set[2])} is strong too, but ${hi} goes further.` }
    : { s: `Which word is the weakest (least strong): ${order.join(', ')}?`, a: lo, d: set.slice(1), w: `From weakest to strongest: ${set.join(', ')}. ${C(lo)} is the weakest. ${C(set[1])} is close, but ${lo} is gentler.` }; };

['R3', 'R4', 'R5'].forEach(g => {
  const d = g === 'R3' ? 1 : g === 'R4' ? 2 : 2;
  each(g, 'voc', 'V.1.3', 'wrd', d, 'homo', HOMO, homoQ);
  each(g, 'voc', 'V.1.3', 'wrd', d + 1 > 3 ? 3 : d + 1, 'multi', MULTI, multiQ);
  each(g, 'voc', 'V.1.3', 'wrd', d, 'shadeS', SHADES, shadeQ(true));
  each(g, 'voc', 'V.1.3', 'wrd', 2, 'shadeW', SHADES, shadeQ(false));
});

/* Kinds of sentences. Choices are the bare names only (no definitions), and many sentences are built to test
   real understanding: "what/how" exclamations, statements that contain question words, commands with no
   "please", questions that sound like commands. [sentence, kind, note for tricky ones] */
const KIND_LIST = [
  ['The library closes at five.', 'statement'], ['Owls hunt at night.', 'statement'], ['Our class planted beans in paper cups.', 'statement'],
  ['I wonder where the map is.', 'statement', 'It has the word "where," but it does not ask anything. It tells what someone wonders, and it ends with a period.'],
  ['Dad asked if we were hungry.', 'statement', 'It tells about a question Dad asked, but the sentence itself does not ask anything. It ends with a period.'],
  ['You can sit next to me at lunch.', 'statement', 'It has "you," but it does not order anyone to do something. It tells what someone is allowed to do.'],
  ['Nobody knows who left the gate open.', 'statement', 'It has the word "who," but it tells a fact and ends with a period.'],
  ['We should leave before the storm comes.', 'statement', 'It gives an idea about what to do, but it is not an order to someone. It tells what "we" should do.'],
  ['Where did you put the map?', 'question'], ['How many eggs do we need for the cake?', 'question'], ['Why do leaves change color in the fall?', 'question'],
  ['Will you help me carry this box?', 'question', 'It asks someone to help, but it is asked as a question and ends with a question mark.'],
  ['Can you believe how big that pumpkin is?', 'question', 'It shows surprise, but it ends with a question mark and asks something.'],
  ['Should we bring an umbrella to the game?', 'question'], ['Did the bus already leave?', 'question'], ['What time does the show start?', 'question', 'It starts with "What," like some exclamations, but it asks for information and ends with a question mark.'],
  ['Turn left at the corner.', 'command'], ['Please close the window.', 'command'], ['Wash your hands before dinner.', 'command'],
  ['Tell me where you found that shell.', 'command', 'It has the word "where," but it does not ask. It begins with the action word "Tell" and tells someone what to do.'],
  ['Ask your sister if she wants to come.', 'command', 'It begins with the action word "Ask." It is telling someone to ask, so it is a command, not a question.'],
  ['Be careful on the icy steps.', 'command', 'It begins with the action word "Be" and tells someone how to act. The word "you" is understood.'],
  ["Don't forget your lunch.", 'command', 'It tells someone what not to do. The word "you" is understood: (You) don\'t forget your lunch.'],
  ['Wait here until the bell rings.', 'command', 'It begins with the action word "Wait" and tells someone what to do.'],
  ['What a beautiful sunset!', 'exclamation', 'It starts with "What," but it does not ask anything. It shows strong feeling and ends with an exclamation point.'],
  ['How tall that tree has grown!', 'exclamation', 'It starts with "How," but it does not ask anything. It shows surprise and ends with an exclamation point.'],
  ["I can't believe it's snowing!", 'exclamation'], ['That roller coaster was amazing!', 'exclamation'], ['Hooray, the puppy is home!', 'exclamation'],
  ['What a mess this room is!', 'exclamation', 'It starts with "What," but it does not ask a question. It shows strong feeling.'],
  ['Wow, you finished the whole puzzle!', 'exclamation'], ['We won the championship!', 'exclamation']];
const KK = ['statement', 'question', 'command', 'exclamation'];
const KDEF = { statement: 'A statement tells a fact or an idea and ends with a period.', question: 'A question asks something and ends with a question mark.',
  command: 'A command tells someone to do something. It often begins with an action word, and "you" is understood. It usually ends with a period.',
  exclamation: 'An exclamation shows strong feeling, like surprise or joy, and ends with an exclamation point.' };
const an = k => (/^[aeiou]/.test(k) ? 'an ' : 'a ') + k;
const kindQ = ([s, k, note]) => ({ s: `What kind of sentence is this? "${s}"`, a: k, d: KK.filter(x => x !== k),
  w: `Look at the end mark: it ends with ${{ '.': 'a period', '?': 'a question mark', '!': 'an exclamation point' }[s.slice(-1)]}.\n${note || KDEF[k]}\nSo "${s}" is ${an(k)}.` });
/* Pick the sentence: four sentences, one of each kind, using tricky ones as wrong choices when possible. */
const KIND_PICK = KK.flatMap(k => [0, 1, 2, 3].map(i => [k, i]));
const kindPickQ = ([k, i]) => { const mine = KIND_LIST.filter(e => e[1] === k), a = mine[(i * 3 + 1) % mine.length];
  const d = KK.filter(x => x !== k).map(x => { const pool = KIND_LIST.filter(e => e[1] === x), hard = pool.filter(e => e[2]); return pickN(hard.length ? hard : pool, 1)[0][0]; });
  return { s: `Which sentence is ${an(k)}? Think about what kind of sentence each one is.`, a: a[0], d, w: `${KDEF[k]}\n"${a[0]}" is ${an(k)}.${a[2] ? ' ' + a[2] : ''}` }; };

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
each('R3', 'lang', 'C.3.1', 'gram', 2, 'kindW', KIND_PICK, kindPickQ);
each('R4', 'lang', 'C.3.1', 'gram', 2, 'kind', KIND_LIST.filter(e => e[2]), kindQ);
each('R4', 'lang', 'C.3.1', 'gram', 2, 'kindW', KIND_PICK, kindPickQ);
each('R3', 'lang', 'C.3.1', 'gram', 2, 'subj', SP, spQ(true));
each('R3', 'lang', 'C.3.1', 'gram', 2, 'pred', SP, spQ(false));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'subj', SP, spQ(true));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'pred', SP, spQ(false));
each('R4', 'lang', 'C.3.1', 'gram', 2, 'prep', PREP, prepQ);
each('R5', 'lang', 'C.3.1', 'gram', 1, 'prep', PREP, prepQ);
each('R4', 'lang', 'C.3.1', 'gram', 2, 'help', HELP, helpQ);
each('R5', 'lang', 'C.3.1', 'gram', 1, 'help', HELP, helpQ);
}
