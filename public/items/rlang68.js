/* Owlmark reading practice-only questions, Grades 6-8: rhetorical appeals and devices, connotation, Greek and Latin
   roots, and Grade 6-8 grammar and punctuation (pronoun case, intensive pronouns, sentence structure, misplaced
   modifiers, verbals, active and passive voice, verb mood, nonrestrictive commas, coordinate adjectives, dashes).
   Grades 6-8 also review the Grade 5 practice sets (context clues, figurative language, word parts, homophones and
   shades of meaning, commas, confusing words, fragments, tense), re-coded to the grade.
   All sentences and word lists are Owlmark's own; not copied or adapted from any released or secure test item or
   any other publisher's skill lists. Same shape as rlang.js (practice: true, tag). Loaded after rlang2.js. */
{
const BANK = window.OWL_BANK, { mc } = window.OWL_Q;
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R;
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const quiet = { sayChoices: false };
const G68 = ['R6', 'R7', 'R8'];
for (const k of G68) if (BANK[k]) BANK[k].cats.lang = BANK[k].cats.lang || 'Language and conventions';

// One question per entry of `list` for bank g. fn(entry, i) returns { s, a, d, w } or null.
function each(g, cat, code, tag, diff, key, list, fn){
  const b = BANK[g]; if (!b) return; R = rng('owl-lang68-' + g + '-' + key); let n = 0;
  list.forEach((e, i) => { const q = fn(e, i); if (!q) return; const ds = [...new Set(q.d)].filter(x => x !== q.a).slice(0, 3); if (ds.length < 3) return;
    b.items.push(mc(`${g.toLowerCase()}lang-${key}-${String(++n).padStart(2, '0')}`, cat, `ELA.${g.slice(1)}.${code}`, q.s, [q.a, ...ds], q.w, { diff, gen: true, practice: true, tag, ...quiet })); });
}

/* Review: Grade 5 practice sets, re-coded to each middle school grade. */
const REVIEW = ['ctx', 'afxm', 'rootm', 'rootw', 'fig', 'intro', 'addr5', 'cmpd', 'dq', 'perf', 'corr', 'shift', 'conf', 'frag', 'homo', 'multi', 'shadeS', 'shadeW'];
const r5 = BANK.R5 ? BANK.R5.items.filter(it => it.practice && REVIEW.some(k => it.id.startsWith(`r5lang-${k}-`))) : [];
// Grades 7 and 8 leave out every question a child could already have met in grade 3 or 4 (weekly review 2026-12-27); CTX78 below adds
// grade-level context clues in their place.
const sameQ = it => it.type === 'multi' ? it.id : it.stem + '|' + it.choices[it.answer];
const easy = new Set(['R3', 'R4'].flatMap(k => BANK[k] ? BANK[k].items.filter(it => it.practice && !it.psg && it.choices && it.id.includes('lang')).map(sameQ) : []));
for (const g of G68){ const b = BANK[g]; if (!b) continue; const n = g.slice(1);
  for (const it of r5) if (n === '6' || !easy.has(sameQ(it))) b.items.push({ ...it, id: it.id.replace('r5lang', g.toLowerCase() + 'lang'), align: { 'FL-BEST': it.align['FL-BEST'].replace('ELA.5.', `ELA.${n}.`) }, diff: Math.max(1, (it.diff || 2) - (n === '6' ? 0 : 1)) }); }

/* Grades 7-8: words in context (V.1.3). Word, sentences, meaning, wrong meanings, the clue that decides it. */
const CTX78 = [
  ['mitigate', 'Planting trees along the river cannot stop every flood, but it can mitigate the damage by slowing the water down.', 'make less severe', ['prevent completely', 'measure carefully', 'hide from view'], '"Cannot stop every flood" and "slowing the water down" show that the damage becomes smaller but does not disappear'],
  ['ambiguous', 'The sign was ambiguous: half of the visitors thought it meant "enter here," and the other half thought it meant "keep out."', 'having more than one possible meaning', ['printed in large letters', 'rude and unwelcoming', 'easy to understand'], 'The words after the colon show that people understood the same sign in two different ways'],
  ['refute', 'The lawyer did more than disagree with the witness; she used phone records to refute his story, and he had to admit he was wrong.', 'prove to be false', ['repeat word for word', 'listen to politely', 'make more exciting'], 'She used records as proof, and the witness "had to admit he was wrong"'],
  ['inevitable', 'With no rain for months and the reservoir nearly empty, a limit on watering lawns was inevitable.', 'certain to happen', ['easy to avoid', 'against the law', 'a pleasant surprise'], 'No rain and an empty reservoir leave the town no other choice'],
  ['reticent', 'Although her brothers told anyone who would listen about the trip, Amara was reticent and answered questions with a shrug.', 'unwilling to say much', ['eager to brag', 'confused about the facts', 'angry with everyone'], '"Although" signals a contrast with brothers who talk to everyone, and a shrug is an answer without words'],
  ['substantiate', 'The editor would not print the claim until the reporter could substantiate it with documents or a second source.', 'support with proof', ['shorten', 'make up', 'translate'], 'Documents and a second source are kinds of proof'],
  ['superficial', 'The scratch looked alarming, but the damage was superficial; under the paint, the metal was perfect.', 'only on the surface', ['impossible to repair', 'dangerous', 'done on purpose'], '"Under the paint, the metal was perfect" shows that the harm did not go deep'],
  ['exacerbate', 'The doctor warned that running on the sore ankle would exacerbate the injury and turn a week of rest into a month.', 'make worse', ['heal quickly', 'cover up', 'explain'], 'A week of rest would turn into a month, so the injury would grow more serious'],
  ['pragmatic', 'While others argued about the perfect design, Rosa took a pragmatic approach and built a shelter from the wood they had.', 'practical and focused on what works', ['artistic and dreamy', 'slow and fearful', 'expensive and showy'], '"While others argued about the perfect design" is the contrast: Rosa used what was there'],
  ['obsolete', 'Once every phone had a camera, the small film cameras in the shop became obsolete, and nobody asked for them again.', 'no longer used because something newer exists', ['worth more money', 'hard to carry', 'more popular than before'], 'Phones with cameras replaced them, and "nobody asked for them again"'],
  ['concede', 'After studying the numbers for an hour, the captain had to concede that the other team had been the better one.', 'admit, often without wanting to', ['deny loudly', 'forget', 'announce proudly'], '"Had to" and an hour of studying show that the captain accepted it slowly and unwillingly'],
  ['arbitrary', 'The rule seemed arbitrary to the players: no one could give a reason why blue shoes were allowed and green shoes were not.', 'not based on any clear reason', ['fair to everyone', 'written long ago', 'meant to keep people safe'], 'The words after the colon say that no one could give a reason'],
  ['resilient', 'The coastal marsh proved resilient; one year after the hurricane, the grasses were tall again and the birds had returned.', 'able to recover quickly', ['easily destroyed', 'unusually quiet', 'difficult to reach'], 'The grasses and the birds came back only a year after the storm'],
  ['disparity', 'There was a clear disparity between the two schools: one had thirty new computers, and the other shared three old ones.', 'a great difference', ['a friendly agreement', 'a long distance', 'a shared goal'], 'Thirty new computers and three old ones are far from equal'],
  ['tentative', 'Mr. Osei called the schedule tentative and told us to write it in pencil, since two of the dates might move.', 'not final or certain', ['very strict', 'far too long', 'already finished'], 'Writing in pencil and dates that "might move" show that the plan can still change'],
  ['corroborate', 'Two neighbors who had never met were able to corroborate the boy\'s account, describing the same red truck at the same time.', 'confirm with matching information', ['question angrily', 'ignore', 'write down for the first time'], 'Both neighbors described the same truck at the same time, which matches what the boy said'],
  ['lucrative', 'The bakery\'s wedding cakes turned out to be so lucrative that they paid for a second shop within a year.', 'earning a lot of money', ['difficult to make', 'widely disliked', 'beautifully decorated'], 'The cakes "paid for a second shop," so they brought in a lot of money'],
  ['cursory', 'A cursory look at the contract took ten seconds, so Dev missed the fee that a careful reader would have found.', 'quick and not thorough', ['slow and complete', 'secret', 'official'], 'Ten seconds and the contrast with "a careful reader" show that Dev did not check closely'],
  ['adversary', 'For years the two chess players were adversaries at every tournament, so the crowd was surprised to see them on the same team.', 'an opponent', ['a teammate', 'a teacher', 'a fan'], 'The crowd was surprised to see them on the same team, so before this they had played against each other'],
  ['alleviate', 'The new bus lane did not end the traffic, but it did alleviate it: the ride downtown dropped from fifty minutes to thirty.', 'make easier to bear', ['make longer', 'cause', 'ignore'], 'The traffic did not end, but the ride became twenty minutes shorter'],
  ['conspicuous', 'In a room full of gray suits, his orange jacket was conspicuous, and every head turned when he walked in.', 'easy to notice', ['old and worn', 'hard to see', 'too small'], 'Orange stands out among gray, and "every head turned"'],
  ['apathy', 'The mayor blamed apathy, not anger, for the empty meeting: people did not oppose the plan; they simply did not care.', 'a lack of interest', ['a strong dislike', 'a deep sadness', 'a clever plan'], 'The sentence ends by explaining it: "they simply did not care"'],
  ['deter', 'The bright lights were meant to deter raccoons, but the animals walked right past them to the trash cans.', 'discourage from doing something', ['attract', 'feed', 'photograph'], '"But" shows that the lights failed: the raccoons came anyway, so the lights were meant to keep them away'],
  ['comprehensive', 'Unlike the one-page summary, the comprehensive report covered every program, every cost and every result.', 'including everything important', ['short and simple', 'hard to believe', 'written by a child'], '"Unlike the one-page summary" and "every" three times show that nothing was left out']
];
const ctx78 = ([w, s, a, d, clue]) => ({ s: `Read the sentence. "${s.replace(/"/g, "'")}" What does ${w} most likely mean?`, a, d,
  w: `Reread the sentence and look for a clue near ${w}: an explanation, a result or a contrast word such as but, unlike or although.\nThe clue: ${clue.charAt(0).toLowerCase() === clue.charAt(0) || /^["]/.test(clue) ? clue : clue.charAt(0).toLowerCase() + clue.slice(1)}.\nSo ${w} means "${a}."\nWhy check it in the sentence? Put "${a}" in place of ${w}. The whole sentence should still make sense.` });
for (const g of ['R7', 'R8']) each(g, 'voc', 'V.1.3', 'ctx', g === 'R7' ? 3 : 2, 'ctx78', CTX78, ctx78);

/* Rhetorical appeals (R.3.4): sentence, appeal */
const AP = { e: 'ethos', p: 'pathos', l: 'logos', c: 'counterclaim' };
const APPEALS = [
  ['As a nurse for twenty years, I have seen what happens when kids ride without helmets.', 'e'],
  ['Imagine a puppy shivering alone in an empty cage on a cold night.', 'p'],
  ['Students who sleep nine hours score higher, on average, than students who sleep six.', 'l'],
  ['The American Red Cross, which has trained swimmers for over a century, recommends lessons by age four.', 'e'],
  ['If the park closes, where will our little brothers and sisters play?', 'p'],
  ['The new bus route would save each family about 40 minutes a week.', 'l'],
  ['Picture your grandmother sitting alone in the dark because nobody came to help after the storm.', 'p'],
  ['Dr. Lena Park, a scientist who has studied coral reefs for thirty years, agrees.', 'e'],
  ['Since every class that tried the program improved, the program likely helps students.', 'l'],
  ['Think of the joy on a child\'s face when she opens her very first library card.', 'p'],
  ['A recycling bin costs $25, while sending the same waste to the landfill costs $90 a year.', 'l'],
  ['I have coached this team for eight seasons, and I know what these players can do.', 'e'],
  ['Every dollar spent on trees returns more than two dollars in lower energy bills, a city study found.', 'l'],
  ['Don\'t let your grandchildren grow up in a world without monarch butterflies.', 'p'],
  ['As your class president, I have kept every promise I made last year.', 'e'],
  ['Three of the last four floods happened after the wetlands were paved, so the wetlands were holding back the water.', 'l'],
  ['Some people say a later start time would make practice end too late.', 'c'],
  ['Critics argue that a school garden costs too much to keep up.', 'c'],
  ['You deserve to feel safe walking home from school.', 'p'],
  ['The state\'s own transportation department lists this crossing as one of the most dangerous in the county.', 'e']
];
const apQ = ([s, k]) => ({ s: `Read the sentence from an argument. "${s}" Which rhetorical appeal does it mainly use?`, a: AP[k], d: Object.keys(AP).filter(x => x !== k).map(x => AP[x]),
  w: 'Ask what the sentence is using to win you over: trust in a person, your feelings, or facts and reasons.\nEthos = trust, pathos = feelings, logos = logic. A counterclaim only reports the other side.\nWhy this answer? ' + { e: 'It points to the speaker\'s experience or a trusted source, so readers believe the message. That is ethos.', p: 'It tries to make the reader feel something (worry, joy, pride, sadness). That is pathos.', l: 'It uses numbers, facts or a cause-and-effect reason. That is logos.', c: 'It states what people on the other side believe. That is a counterclaim, not an appeal.' }[k] });
for (const g of G68) each(g, 'voc', 'R.3.4', 'rhet', g === 'R6' ? 2 : 1, 'appeal', APPEALS, apQ);

/* Rhetorical devices (R.3.4, Grades 7-8): sentence, device */
const DV = { rq: 'rhetorical question', rep: 'repetition', par: 'parallelism', hyp: 'hyperbole', ant: 'antithesis', all: 'allusion' };
const DVW = { rq: 'It asks a question that is not meant to be answered, to make the listener think the answer is obvious.', rep: 'It repeats the same word or phrase to stress an idea.', par: 'It uses the same grammar pattern in a row (like three phrases built the same way) to create rhythm.', hyp: 'It exaggerates on purpose to make a point.', ant: 'It puts two opposite ideas side by side to show a contrast.', all: 'It refers to a well-known story, person or event that the reader is expected to know.' };
// devices that could also be right for a sentence are never offered as wrong choices
const DVX = { rq: [], rep: ['par'], par: ['rep'], hyp: [], ant: ['par', 'rep'], all: ['hyp'] };
const DEVICES = [
  ['Who among us has never needed a second chance?', 'rq'], ['We will not give up. We will not give in. We will not go home.', 'rep'],
  ['I have told you a million times to close the door.', 'hyp'], ['It is not the size of the dog in the fight; it is the size of the fight in the dog.', 'ant'],
  ['We came to learn, to build and to lead.', 'par'], ['Taking that test felt like facing Goliath with a slingshot.', 'all'],
  ['Is a few dollars really worth a child\'s safety?', 'rq'], ['Clean water, clean air, clean streets: that is all we ask.', 'rep'],
  ['This backpack weighs a ton.', 'hyp'], ['Talk divides us, but work unites us.', 'ant'],
  ['She ran faster, jumped higher and threw farther than the year before.', 'par'], ['He was a real Romeo, writing poems to everyone in class.', 'all'],
  ['How many more storms must we wait through before we act?', 'rq'], ['Every child, every family, every street deserves a park.', 'rep'],
  ['The line at the cafeteria stretched to the moon.', 'hyp'], ['Easy to start, hard to finish.', 'ant'],
  ['Our plan is simple to explain, cheap to build and quick to finish.', 'par'], ['In every debate, his temper was his Achilles\' heel.', 'all']
];
for (const g of ['R7', 'R8']) each(g, 'voc', 'R.3.4', 'rhet', 2, 'device', DEVICES, ([s, k]) => ({ s: `Read the sentence. "${s}" Which rhetorical device does it use?`, a: DV[k], d: pickN(Object.keys(DV).filter(x => x !== k && !DVX[k].includes(x)), 3).map(x => DV[x]), w: 'Read the sentence out loud and listen for a pattern: a question, a repeated word, a repeated structure, an exaggeration, a contrast or a reference to a famous story.\nMatch the pattern to the device.\nWhy this answer? ' + DVW[k] }));

/* Connotation (V.1.3): [most positive, neutral, negative, most negative, sentence frame, second positive word].
   Weekly review 2026-12-20: every key must be clear-cut. The "most positive" question shows the positive word with a
   neutral and two negative words; the "most negative" question shows the most negative word with two positive words
   and a neutral one, so the two negative words never compete. Frames read correctly with every word ("a"/"an"). */
const CONN = [
  ['slender', 'thin', 'skinny', 'scrawny', 'The ____ dancer moved across the stage.', 'slim'], ['confident', 'sure of herself', 'cocky', 'arrogant', 'The ____ player stepped up to the plate.', 'self-assured'],
  ['curious', 'questioning', 'nosy', 'snooping', 'My ____ neighbor asked about our trip.', 'interested'], ['thrifty', 'careful with money', 'cheap', 'stingy', 'Grandpa is very ____ when he shops.', 'frugal'],
  ['determined', 'firm', 'stubborn', 'pigheaded', 'The ____ girl would not give up on the puzzle.', 'persistent'], ['aroma', 'smell', 'odor', 'stench', 'A strong ____ came from the kitchen.', 'scent'],
  ['youthful', 'young', 'childish', 'immature', 'His ____ voice surprised the audience.', 'fresh'], ['relaxed', 'resting', 'idle', 'lazy', 'The ____ cat lay in the sun all day.', 'peaceful'],
  ['expressive', 'talkative', 'gabby', 'mouthy', 'The ____ student had a lot to say.', 'lively'], ['affordable', 'low-priced', 'cheap', 'shoddy', 'The tent we bought was ____.', 'inexpensive'],
  ['unique', 'unusual', 'odd', 'weird', 'The hat she wore to the party was ____.', 'one of a kind'], ['cozy', 'small', 'crowded', 'cramped', 'Our ____ apartment has one bedroom.', 'snug'],
  ['brave', 'risk-taking', 'reckless', 'foolhardy', 'The ____ hiker climbed the steep cliff.', 'courageous'], ['assertive', 'direct', 'pushy', 'bossy', 'The ____ captain told everyone where to stand.', 'confident']
];
for (const g of G68) each(g, 'voc', 'V.1.3', 'wrd', g === 'R6' ? 2 : 3, 'conn', CONN, ([p, n, m, x, f, p2], i) => i % 2 === 0
  ? { s: `Read the sentence: "${f}" Which word in the blank gives the most positive connotation (feeling)?`, a: p, d: [n, m, x], w: `All four words have a similar dictionary meaning (denotation), but they carry different feelings (connotations).\n"${p}" sounds approving, "${n}" is neutral, and "${m}" and "${x}" sound negative.` }
  : { s: `Read the sentence: "${f}" Which word in the blank gives the most negative connotation (feeling)?`, a: x, d: [p, p2, n], w: `All four words have a similar dictionary meaning (denotation), but they carry different feelings (connotations).\n"${x}" is the only one that sounds critical: "${p}" and "${p2}" sound approving, and "${n}" is neutral.` });

/* Greek and Latin roots (V.1.2): root, origin, meaning, word, word meaning */
const ROOTS = [
  ['bio', 'Greek', 'life', 'biography', 'the written story of a person\'s life'], ['geo', 'Greek', 'earth', 'geology', 'the study of the earth and its rocks'],
  ['chron', 'Greek', 'time', 'chronological', 'arranged in the order of time'], ['therm', 'Greek', 'heat', 'thermostat', 'a device that controls heat'],
  ['phon', 'Greek', 'sound', 'symphony', 'sounds played together by an orchestra'], ['tele', 'Greek', 'far', 'telescope', 'a tool for seeing things far away'],
  ['photo', 'Greek', 'light', 'photosynthesis', 'how plants use light to make food'], ['auto', 'Greek', 'self', 'autonomous', 'able to act by itself'],
  ['port', 'Latin', 'carry', 'portable', 'able to be carried'], ['rupt', 'Latin', 'break', 'erupt', 'to break out suddenly'],
  ['dict', 'Latin', 'say', 'contradict', 'to say the opposite'], ['spect', 'Latin', 'look', 'spectator', 'a person who watches an event'],
  ['struct', 'Latin', 'build', 'infrastructure', 'the basic built systems of a city, like roads and pipes'], ['aud', 'Latin', 'hear', 'audible', 'loud enough to be heard'],
  ['vis', 'Latin', 'see', 'visible', 'able to be seen'], ['scrib', 'Latin', 'write', 'inscribe', 'to write or carve words on something'],
  ['cred', 'Latin', 'believe', 'credible', 'able to be believed'], ['ject', 'Latin', 'throw', 'projectile', 'an object thrown or shot forward'],
  ['tract', 'Latin', 'pull or drag', 'traction', 'the grip that keeps a wheel from slipping'], ['mot', 'Latin', 'move', 'motivate', 'to give someone a reason to move or act'],
  ['bene', 'Latin', 'good', 'beneficial', 'helpful; doing good'], ['mal', 'Latin', 'bad', 'malfunction', 'a failure to work correctly'],
  ['cycl', 'Greek', 'circle', 'cyclone', 'a storm with winds that spin in a circle'], ['hydr', 'Greek', 'water', 'dehydrated', 'having lost too much water']
];
for (const g of G68) each(g, 'voc', 'V.1.2', 'root', g === 'R6' ? 3 : 2, 'root68', ROOTS, ([r, o, m, w, wm], i) => {
  const others = pickN(ROOTS.filter((_, j) => j !== i), 3).map(x => x[4]);
  return { s: `The ${o} root ${r} means "${m}." What does ${w} most likely mean?`, a: wm, d: others,
    w: `Find the root inside the word: ${w} contains ${r}.\nThe root ${r} means "${m}."\nLook for the answer that includes the idea of "${m}" and fits a real use of the word: ${wm}.\nWhy? Knowing one root can unlock many words, like the other words that share ${r}.` }; });

/* Grade 6 grammar: pronoun case and intensive pronouns (C.3.1) */
const CASE = [['Maya and ____ went to the library.', 'I', ['me', 'myself', 'mine'], 'It is part of the subject (who went), so use the subject pronoun I. Test it alone: "I went."'],
  ['Coach gave the ball to Theo and ____.', 'me', ['I', 'myself', 'mine'], 'It is the object (who got the ball), so use the object pronoun me. Test it alone: "gave the ball to me."'],
  ['Between you and ____, the test was easy.', 'me', ['I', 'myself', 'my'], '"Between" is a preposition, so it takes the object pronoun me.'],
  ['____ and her brother planted the garden.', 'She', ['Her', 'Herself', 'Hers'], 'It is part of the subject, so use the subject pronoun she. Test it alone: "She planted."'],
  ['The teacher asked Leo and ____ to help.', 'her', ['she', 'herself', 'hers'], 'It is the object of "asked," so use her. Test it alone: "asked her."'],
  ['Our neighbors invited ____ to the cookout.', 'us', ['we', 'ourselves', 'ours'], 'It receives the action (who was invited), so use the object pronoun us.'],
  ['____ students cleaned the beach on Saturday.', 'We', ['Us', 'Ourselves', 'Ours'], 'Drop "students": "We cleaned the beach." The subject needs we.'],
  ['The prize went to ____ girls on the relay team.', 'us', ['we', 'ourselves', 'our'], 'Drop "girls": "The prize went to us." After "to," use the object pronoun us.'],
  ['Dad and ____ fixed the bike chain.', 'he', ['him', 'himself', 'his'], 'It is part of the subject. Test it alone: "He fixed the chain."'],
  ['Please send the photos to Ana or ____.', 'him', ['he', 'himself', 'his'], 'After "to," use the object pronoun him. Test it alone: "send the photos to him."']];
const INTENS = [['The principal ____ handed out the awards.', 'himself', ['hisself', 'him', 'theirselves']], ['I ____ painted the whole fence.', 'myself', ['me', 'mine', 'meself']],
  ['The twins built the treehouse ____.', 'themselves', ['theirselves', 'them', 'themself']], ['You ____ said the movie was too long.', 'yourself', ['you', 'yours', 'yourselfs']],
  ['We ____ cooked dinner for the whole family.', 'ourselves', ['ourself', 'us', 'ourselfs']], ['The author ____ signed my copy of the book.', 'herself', ['her', 'hers', 'sheself']],
  ['The cat opened the door ____.', 'itself', ['its', 'it', 'itsself']], ['My brothers ____ admitted they broke the lamp.', 'themselves', ['theirselves', 'theirself', 'them']]];
for (const g of G68){ const n = g.slice(1);
  each(g, 'lang', 'C.3.1', 'gram', n === '6' ? 2 : 1, 'case', CASE, ([s, a, d, w]) => ({ s: `Which pronoun correctly completes the sentence? ${s}`, a, d, w: `Decide whether the pronoun is doing the action (subject) or receiving it (object).\n${w}\nWhy? Subject pronouns are I, he, she, we, they. Object pronouns are me, him, her, us, them.` }));
  each(g, 'lang', 'C.3.1', 'gram', 1, 'intens', INTENS, ([s, a, d]) => ({ s: `Which intensive pronoun correctly completes the sentence? ${s}`, a, d, w: `An intensive pronoun ends in -self or -selves and adds emphasis to the noun or pronoun before it.\nMatch it to who did the action: ${a}.\nWhy? Words like "hisself" and "theirselves" are not standard English.` })); }

/* Grade 7 grammar: sentence structure and misplaced modifiers */
const STRUCT = [['The storm knocked down three trees.', 'simple'], ['The storm knocked down three trees, and the power went out.', 'compound'], ['When the storm hit, the power went out.', 'complex'],
  ['When the storm hit, the power went out, and we lit candles.', 'compound-complex'], ['My sister plays violin, but I play drums.', 'compound'], ['Because the bus was late, we missed the first bell.', 'complex'],
  ['The dog barked at the mail carrier.', 'simple'], ['Although it rained all day, the game went on, and we won.', 'compound-complex'], ['I finished my essay before dinner.', 'simple'],
  ['We can walk to the park, or we can ride our bikes.', 'compound'], ['The book that I borrowed is overdue.', 'complex'], ['After the movie ended, we walked home, but Sam took the bus.', 'compound-complex']];
const STW = { simple: 'It has one independent clause (one subject-verb pair that can stand alone) and no dependent clause.', compound: 'It has two independent clauses joined by a comma and a joining word (and, but, or, so).', complex: 'It has one independent clause and one dependent clause (a clause starting with a word like when, because, although, that).', 'compound-complex': 'It has two independent clauses and at least one dependent clause.' };
const MOD = [['Running to catch the bus, my backpack fell open.', 'Running to catch the bus, I felt my backpack fall open.'], ['We saw a deer driving to school.', 'Driving to school, we saw a deer.'],
  ['She served pancakes to the kids on paper plates.', 'She served the kids pancakes on paper plates.'], ['Covered in mud, Mom washed the dog.', 'Mom washed the dog, which was covered in mud.'],
  ['I found a wallet walking home.', 'Walking home, I found a wallet.'], ['The man was walking a dog in a raincoat.', 'The man in a raincoat was walking a dog.'],
  ['After finishing the test, the bell rang.', 'After I finished the test, the bell rang.'], ['Hanging in the closet, Jen found her old jacket.', 'Jen found her old jacket hanging in the closet.']];
for (const g of ['R7', 'R8']){
  each(g, 'lang', 'C.3.1', 'gram', g === 'R7' ? 2 : 1, 'struct', STRUCT, ([s, k]) => ({ s: `What kind of sentence is this? "${s}"`, a: k, d: Object.keys(STW).filter(x => x !== k), w: `Find each clause: a group of words with its own subject and verb.\nAsk which clauses can stand alone (independent) and which cannot (dependent).\n${STW[k]}` }));
  each(g, 'lang', 'C.3.1', 'gram', 2, 'mod', MOD, ([bad, ok], i) => { const others = pickN(MOD.filter((_, j) => j !== i).map(x => x[0]), 2);
    return { s: 'Which sentence places the describing phrase correctly, so it is clear who or what it describes?', a: ok, d: [bad, ...others], w: `A describing phrase should sit right next to the word it describes.\nIn "${bad}" the phrase seems to describe the wrong thing.\nThe correct sentence puts the phrase next to the right word.` }; }); }

/* Grade 8 grammar: verbals, active and passive voice, verb mood */
const VERB = [['Swimming is my favorite sport.', 'Swimming', 'gerund'], ['The barking dog woke the baby.', 'barking', 'participle'], ['I want to learn Spanish.', 'to learn', 'infinitive'],
  ['Reading before bed helps me relax.', 'Reading', 'gerund'], ['The broken window let in the cold.', 'broken', 'participle'], ['To win the game, we need one more goal.', 'To win', 'infinitive'],
  ['She enjoys painting landscapes.', 'painting', 'gerund'], ['Exhausted, the runners sat in the shade.', 'Exhausted', 'participle'], ['His plan is to save money all summer.', 'to save', 'infinitive'],
  ['The smiling judge handed me the ribbon.', 'smiling', 'participle'], ['Cooking takes patience.', 'Cooking', 'gerund'], ['We stopped to watch the sunset.', 'to watch', 'infinitive']];
const VBW = { gerund: 'A gerund is a verb form ending in -ing that acts as a noun (a thing someone does).', participle: 'A participle is a verb form (often -ing or -ed) that acts as an adjective, describing a noun.', infinitive: 'An infinitive is "to" plus a verb, used as a noun, adjective or adverb.' };
const VOICE = [['The coach announced the team.', 'The team was announced by the coach.'], ['A storm damaged the roof.', 'The roof was damaged by a storm.'], ['Our class planted ten trees.', 'Ten trees were planted by our class.'],
  ['The chef prepared the meal.', 'The meal was prepared by the chef.'], ['Lightning struck the old oak.', 'The old oak was struck by lightning.'], ['The students wrote the play.', 'The play was written by the students.'],
  ['My dog chewed the remote.', 'The remote was chewed by my dog.'], ['Engineers designed the bridge.', 'The bridge was designed by engineers.']];
const MOOD = [['Close the door, please.', 'imperative'], ['If I were taller, I could reach the shelf.', 'subjunctive'], ['Did you finish the book?', 'interrogative'], ['The museum opens at nine.', 'indicative'],
  ['If it rained, we would stay inside.', 'conditional'], ['I wish I were at the beach.', 'subjunctive'], ['Turn left at the light.', 'imperative'], ['Where did you put my keys?', 'interrogative'],
  ['Sharks have no bones.', 'indicative'], ['If you studied, you would pass.', 'conditional']];
const MW = { indicative: 'The indicative mood states a fact or opinion.', imperative: 'The imperative mood gives a command or request.', interrogative: 'The interrogative mood asks a question.', conditional: 'The conditional mood says what would happen under a condition (often with would, could or might).', subjunctive: 'The subjunctive mood expresses a wish or something not true, often with "were" (If I were...).' };
const IFS = ['conditional', 'subjunctive']; // "If I were taller, I could..." can be called either one, so the two are never both choices
if (BANK.R8){
  each('R8', 'lang', 'C.3.1', 'gram', 2, 'verbal', VERB, ([s, v, k]) => ({ s: `In the sentence "${s}" what kind of verbal is "${v}"?`, a: k, d: ['gerund', 'participle', 'infinitive', 'helping verb'].filter(x => x !== k), w: `A verbal is a verb form used as another part of speech.\nAsk what job "${v}" does in this sentence.\n${VBW[k]}` }));
  each('R8', 'lang', 'C.3.1', 'gram', 2, 'voice', VOICE, ([act, pas], i) => { const p = i % 2 === 0, others = pickN(VOICE.filter((_, j) => j !== i), 2);
    return p ? { s: 'Which sentence is written in the active voice?', a: act, d: [pas, ...others.map(x => x[1])], w: 'In the active voice, the subject does the action ("The coach announced...").\nIn the passive voice, the subject receives the action, often with "was ... by."\nPick the sentence where the doer comes first.' }
      : { s: 'Which sentence is written in the passive voice?', a: pas, d: [act, ...others.map(x => x[0])], w: 'In the passive voice, the subject receives the action, usually with a form of "be" plus a past participle ("was damaged").\nThe doer, if named, comes after "by."\nPick the sentence where the thing acted on comes first.' }; });
  each('R8', 'lang', 'C.3.1', 'gram', 3, 'mood', MOOD, ([s, k]) => ({ s: `Which verb mood does this sentence use? "${s}"`, a: k, d: pickN(Object.keys(MW).filter(x => x !== k && !(IFS.includes(k) && IFS.includes(x))), 3), w: `Ask what the sentence is doing: stating, commanding, asking, imagining a condition or wishing.\n${MW[k]}` })); }

/* Punctuation 6-8 (C.3.1): commas around extra information, coordinate adjectives, dashes and parentheses */
const NONR = [['My oldest cousin, who lives in Ocala, raises horses.', 'My oldest cousin who lives in Ocala, raises horses.', 'My oldest cousin, who lives in Ocala raises horses.', 'My oldest, cousin who lives in Ocala raises horses.'],
  ['Mr. Chen, our science teacher, loves fossils.', 'Mr. Chen our science teacher, loves fossils.', 'Mr. Chen, our science teacher loves fossils.', 'Mr. Chen our, science teacher loves fossils.'],
  ['The Everglades, a huge wetland, covers much of South Florida.', 'The Everglades a huge wetland, covers much of South Florida.', 'The Everglades, a huge wetland covers much of South Florida.', 'The Everglades a huge, wetland covers much of South Florida.'],
  ['Our dog, which is afraid of thunder, hides under the bed.', 'Our dog which is afraid of thunder, hides under the bed.', 'Our dog, which is afraid of thunder hides under the bed.', 'Our dog which, is afraid of thunder hides under the bed.'],
  ['My best friend, Priya, won the spelling bee.', 'My best friend Priya, won the spelling bee.', 'My best friend, Priya won the spelling bee.', 'My, best friend Priya won the spelling bee.'],
  ['The museum, which opened in 1990, is free on Sundays.', 'The museum which opened in 1990, is free on Sundays.', 'The museum, which opened in 1990 is free on Sundays.', 'The museum which opened, in 1990 is free on Sundays.']];
const COORD = [['It was a long, hot summer.', 'It was a long hot, summer.', 'It was, a long hot summer.', 'It was a, long hot summer.'],
  ['She wore a bright, cheerful scarf.', 'She wore a bright cheerful, scarf.', 'She wore, a bright cheerful scarf.', 'She, wore a bright cheerful scarf.'],
  ['The quiet, patient teacher waited.', 'The quiet patient, teacher waited.', 'The, quiet patient teacher waited.', 'The quiet patient teacher, waited.'],
  ['We hiked up a steep, rocky trail.', 'We hiked up a steep rocky, trail.', 'We hiked, up a steep rocky trail.', 'We hiked up a, steep rocky trail.'],
  ['He told a funny, surprising story.', 'He told a funny surprising, story.', 'He told, a funny surprising story.', 'He, told a funny surprising story.']];
const DASH = [['Three things filled the bag—snacks, maps and sunscreen.', 'Three things filled the bag snacks—maps and sunscreen.', 'Three things—filled the bag snacks, maps and sunscreen.', 'Three things filled—the bag snacks, maps and sunscreen.'],
  ['The answer was simple—practice every day.', 'The answer—was simple practice every day.', 'The answer was—simple practice every day.', 'The—answer was simple practice every day.'],
  ['The trip (all four hours of it) went by fast.', 'The trip all four (hours of it) went by fast.', 'The (trip all four hours of it) went by fast.', 'The trip all four hours of it went (by fast).'],
  ['My uncle (a pilot) flies to Brazil often.', 'My (uncle a pilot) flies to Brazil often.', 'My uncle a (pilot flies) to Brazil often.', 'My uncle a pilot flies (to Brazil) often.']];
for (const g of G68){
  each(g, 'lang', 'C.3.1', 'punct', 2, 'nonr', NONR, ([a, ...d]) => ({ s: 'Which sentence uses commas correctly?', a, d, w: 'Find the extra information: words you could remove and still have a complete sentence.\nPut a comma before AND after that extra information.\nWhy? The pair of commas works like a pair of brackets around the extra part.' }));
  // The "and" test uses this sentence's own two adjectives (weekly review 2026-12-20).
  each(g, 'lang', 'C.3.1', 'punct', g === 'R6' ? 2 : 1, 'coord', COORD, ([a, ...d]) => { const [x, y] = a.match(/(\w+), (\w+)/).slice(1);
    return { s: 'Which sentence uses a comma correctly between describing words?', a, d, w: `When two adjectives each describe the noun on their own, put a comma between them.\nTest: if you can say "and" between them ("${x} and ${y}"), use a comma.\nNever put a comma between the last adjective and the noun.` }; });
  // Ask only about the mark the choices use (weekly review 2026-12-20: a parentheses item asked about dashes).
  if (g !== 'R6') each(g, 'lang', 'C.3.1', 'punct', 2, 'dash', DASH, ([a, ...d]) => /—/.test(a)
    ? { s: 'Which sentence uses the dash correctly?', a, d, w: 'A dash comes after a complete thought and sets off a list or an explanation that adds to it.\nCheck the words before the dash: they should make a complete sentence on their own.\nThen check that the words after the dash explain or list something from the first part.' }
    : { s: 'Which sentence uses parentheses correctly?', a, d, w: 'Parentheses go around extra information you could remove.\nTry lifting out the words in the parentheses: the sentence should still make sense without them.\nThe parentheses should hold the whole extra part, not split a phrase.' }); }
}
