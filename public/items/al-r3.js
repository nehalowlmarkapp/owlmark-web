/* Alabama ACAP Summative grade 3 English language arts: the three foundational reading categories that grades 4-8
   do not have. The 2024 technical report (Figure 2) shows session 1 "Phonological Awareness, Fluency, and Listening"
   is taken with headphones, and session 4 "Phonics and Vocabulary" is read silently. So:
   - pa   (phonemic awareness): the child presses Listen, hears a task with spoken words, and picks the new word.
          Tasks use whole spoken words ("without its first sound") because browser voices cannot say single sounds well.
   - flu  (fluency: reading high-frequency words accurately and automatically): the child hears a word in a
          sentence and finds it among printed look-alike words. The choices are not read aloud.
   - phon (phonics: decoding and spelling longer words): printed questions, no audio.
   Every word list, sentence and question is Owlmark's own. Pool key 'AL-R3' (loaded only for Alabama grade 3 reading).
   Correct choice first (shuffled with a fixed seed by put()). */
{
const { put } = window.OWL_STATE.lib;
const items = [];
const mk = (cat, n, diff, o) => items.push({ id: `al3-${cat}-${String(n).padStart(2, '0')}`, cat, type: 'mc', diff, own: true, answer: 0, ...o });
const Q = w => `“${w}”`;

/* ---------- Phonemic awareness (heard) ---------- */
const PA_STEM = 'Press Listen and follow the directions. Which word do you make?';
let n = 0;
const pa = (diff, say, right, wrong, why) => mk('pa', ++n, diff, { align: { CCSS: 'RF.1.2' }, skill: 'Changing the sounds in a word', stem: PA_STEM, say: say + ' Which word do you make?', heard: say, choices: [right, ...wrong], why });

// Take away the first sound.
[['stop', 'top', ['sop', 'pot', 'stomp']], ['clap', 'lap', ['cap', 'clip', 'pal']], ['snail', 'nail', ['sail', 'snow', 'nest']], ['train', 'rain', ['tray', 'tan', 'ran']],
 ['spin', 'pin', ['sip', 'nip', 'spun']], ['smile', 'mile', ['mill', 'small', 'slime']], ['plate', 'late', ['pat', 'play', 'let']], ['swing', 'wing', ['sing', 'win', 'swim']],
 ['block', 'lock', ['back', 'black', 'lick']], ['slip', 'lip', ['sip', 'slap', 'lap']], ['scare', 'care', ['car', 'scar', 'air']], ['bring', 'ring', ['big', 'rang', 'brick']]
].forEach(([w, r, d], i) => pa(i < 6 ? 1 : 2, `Say the word ${w}. Now say ${w} without its first sound.`, r, d,
  `The directions: say ${Q(w)} without its first sound.\nSay ${Q(w)} slowly and listen for the very first sound.\nLeave that first sound off and say the rest: ${Q(r)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} is not what is left when only the first sound is taken away.`));

// Take away the last sound.
[['farm', 'far', ['arm', 'fan', 'firm']], ['card', 'car', ['cat', 'core', 'art']], ['plant', 'plan', ['pan', 'ant', 'plate']], ['tent', 'ten', ['net', 'tin', 'tend']],
 ['seat', 'sea', ['eat', 'sat', 'set']], ['start', 'star', ['tart', 'art', 'stare']], ['paint', 'pain', ['pan', 'ant', 'pint']], ['team', 'tea', ['eat', 'tie', 'tam']],
 ['belt', 'bell', ['bet', 'bolt', 'ball']], ['fork', 'for', ['fog', 'oak', 'far']]
].forEach(([w, r, d], i) => pa(i < 5 ? 1 : 2, `Say the word ${w}. Now say ${w} without its last sound.`, r, d,
  `The directions: say ${Q(w)} without its last sound.\nSay ${Q(w)} slowly and listen for the very last sound.\nStop before that last sound: ${Q(r)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} is not what is left when only the last sound is taken away.`));

// Change the first sound to the first sound of another word.
[['cat', 'mop', 'mat', ['map', 'cot', 'mad']], ['rock', 'sun', 'sock', ['sack', 'run', 'rack']], ['bell', 'fish', 'fell', ['fill', 'bill', 'fall']], ['make', 'lion', 'lake', ['like', 'male', 'lick']],
 ['hand', 'sun', 'sand', ['send', 'had', 'said']], ['wall', 'top', 'tall', ['tell', 'wool', 'toll']], ['light', 'nose', 'night', ['note', 'lit', 'nine']], ['dish', 'fan', 'fish', ['fin', 'dash', 'fresh']],
 ['game', 'nest', 'name', ['gum', 'net', 'nail']], ['ship', 'chin', 'chip', ['shin', 'chop', 'sip']]
].forEach(([w, src, r, d], i) => pa(i < 4 ? 2 : 3, `Say the word ${w}. Now change the first sound in ${w} to the first sound in ${src}.`, r, d,
  `The directions: change the first sound in ${Q(w)} to the first sound in ${Q(src)}.\nFind the first sound you hear in ${Q(src)}.\nPut that sound in front of the rest of ${Q(w)}: ${Q(r)}.\nWhy not ${Q(d[0])}? In ${Q(d[0])} more than the first sound is different from ${Q(w)}.`));

// Change the last sound to the last sound of another word.
[['bus', 'fig', 'bug', ['big', 'bun', 'gum']], ['cap', 'boat', 'cat', ['cot', 'cab', 'tap']], ['pin', 'dog', 'pig', ['peg', 'pit', 'dig']], ['hum', 'coat', 'hut', ['hat', 'hug', 'ham']],
 ['bed', 'rug', 'beg', ['bag', 'bet', 'big']], ['map', 'sun', 'man', ['men', 'mat', 'nap']]
].forEach(([w, src, r, d]) => pa(3, `Say the word ${w}. Now change the last sound in ${w} to the last sound in ${src}.`, r, d,
  `The directions: change the last sound in ${Q(w)} to the last sound in ${Q(src)}.\nFind the last sound you hear in ${Q(src)}.\nSay ${Q(w)}, but end it with that sound: ${Q(r)}.\nWhy not ${Q(d[0])}? In ${Q(d[0])} more than the last sound is different from ${Q(w)}.`));

// Say the sounds backward.
[['pat', 'tap', ['pet', 'apt', 'pit']], ['pot', 'top', ['tip', 'opt', 'pod']], ['net', 'ten', ['tin', 'end', 'nut']], ['tub', 'but', ['bat', 'tab', 'bit']],
 ['pit', 'tip', ['tap', 'pat', 'dip']], ['nap', 'pan', ['pin', 'nip', 'pen']], ['gum', 'mug', ['mud', 'gem', 'hug']], ['tea', 'eat', ['at', 'tie', 'ate']]
].forEach(([w, r, d]) => pa(3, `Say the word ${w}. Now say the sounds in ${w} backward, from the last sound to the first sound.`, r, d,
  `The directions: say the sounds in ${Q(w)} backward.\nSay ${Q(w)} slowly, one sound at a time.\nStart with the last sound and end with the first sound: ${Q(r)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} does not have the same sounds as ${Q(w)} in backward order.`));

/* ---------- Fluency: high-frequency words (heard, then found in print) ---------- */
n = 0;
const flu = (diff, w, sent, wrong) => mk('flu', ++n, diff, { align: { CCSS: 'RF.3.3' }, skill: 'Reading common words quickly', sayChoices: false,
  stem: 'Press Listen. Which word did you hear?', say: `Find the word ${w}. ${sent} Find the word ${w}.`, heard: `Find the word ${Q(w)}. ${sent}`, choices: [w, ...wrong],
  why: `Listen again and whisper the word to yourself, slowly.\nThe word is ${Q(w)}, as in: ${sent}\nLook at how each choice begins, then check the middle and the end of the word.\nOnly ${Q(w)} matches every sound you heard.\nWhy does this matter? Words like this one are in almost everything your child reads, so they should be known in a snap, without sounding out.` });
[['through', 'We walked through the gate.', ['though', 'thought', 'tough']], ['because', 'I stayed inside because it rained.', ['became', 'before', 'between']],
 ['friend', 'My friend sat next to me.', ['fried', 'found', 'front']], ['people', 'Many people came to the fair.', ['purple', 'paper', 'pebble']],
 ['could', 'She could see the mountains.', ['cold', 'cloud', 'called']], ['enough', 'We have enough chairs for everyone.', ['enjoy', 'engine', 'even']],
 ['different', 'The twins like different games.', ['difficult', 'dinner', 'differ']], ['thought', 'I thought the movie was funny.', ['through', 'though', 'taught']],
 ['always', 'He always feeds the dog first.', ['almost', 'also', 'away']], ['another', 'May I have another slice?', ['other', 'answer', 'anything']],
 ['picture', 'She drew a picture of a horse.', ['pitcher', 'pasture', 'pocket']], ['important', 'It is important to wear a helmet.', ['impossible', 'imported', 'instant']],
 ['beautiful', 'What a beautiful sunset!', ['beauty', 'because', 'bountiful']],
 ['answer', 'Raise your hand if you know the answer.', ['another', 'angry', 'ankle']], ['country', 'They moved to a new country.', ['county', 'counter', 'count']],
 ['special', 'Today is a special day.', ['spatial', 'speckle', 'spell']], ['surprise', 'The party was a surprise.', ['suppose', 'surface', 'sunrise']],
 ['favorite', 'Blue is my favorite color.', ['flavor', 'favor', 'forever']], ['together', 'We built the fort together.', ['tomorrow', 'gather', 'weather']],
 ['although', 'Although it was late, we kept reading.', ['through', 'also', 'thought']], ['question', 'Maya asked a good question.', ['quest', 'quiet', 'quickly']],
 ['second', 'This is my second try.', ['secret', 'season', 'seven']], ['listen', 'Please listen to the directions.', ['lesson', 'little', 'listed']],
 ['caught', 'He caught the ball with one hand.', ['cough', 'coat', 'could']], ['believe', 'I believe you can do it.', ['below', 'belong', 'relieve']],
 ['building', 'The tall building has a red door.', ['bulldog', 'bundle', 'billing']], ['minute', 'Wait one minute, please.', ['minus', 'mitten', 'mint']],
 ['usually', 'We usually eat at six.', ['useful', 'unusual', 'used']], ['several', 'Several birds landed on the fence.', ['seven', 'severe', 'serve']],
 ['certain', 'Are you certain the door is locked?', ['curtain', 'center', 'carton']], ['whole', 'She read the whole book.', ['while', 'whale', 'wheel']]
].forEach(([w, s, d], i) => flu(i % 3 === 2 ? 2 : 1, w, s, d));

/* ---------- Phonics: decoding and spelling longer words (printed) ---------- */
n = 0;
const ph = (diff, skill, stem, choices, why) => mk('phon', ++n, diff, { align: { CCSS: 'RF.3.3' }, skill, stem, choices, why });

// Break a word into syllables.
[['napkin', 'nap-kin', ['na-pkin', 'napk-in', 'n-apkin'], 'Two consonants sit between the vowels, so the word splits between them.'],
 ['rabbit', 'rab-bit', ['ra-bbit', 'rabb-it', 'r-abbit'], 'A double consonant splits between the two matching letters.'],
 ['picnic', 'pic-nic', ['pi-cnic', 'picn-ic', 'p-icnic'], 'Two consonants sit between the vowels, so the word splits between them.'],
 ['robot', 'ro-bot', ['rob-ot', 'r-obot', 'robo-t'], 'The first vowel says its name, so the first syllable ends with that vowel.'],
 ['tiger', 'ti-ger', ['tig-er', 't-iger', 'tige-r'], 'The first vowel says its name, so the first syllable ends with that vowel.'],
 ['pumpkin', 'pump-kin', ['pu-mpkin', 'pum-pkin', 'pumpk-in'], 'Each syllable needs one vowel sound, and the letters m and p stay together at the end of the first part.'],
 ['candle', 'can-dle', ['cand-le', 'ca-ndle', 'c-andle'], 'When a word ends in a consonant plus “le”, those three letters make the last syllable.'],
 ['turtle', 'tur-tle', ['turt-le', 'tu-rtle', 't-urtle'], 'When a word ends in a consonant plus “le”, those three letters make the last syllable.'],
 ['fantastic', 'fan-tas-tic', ['fa-nta-stic', 'fant-ast-ic', 'fan-tast-ic'], 'Each syllable has one vowel sound, and each split falls between two consonants.'],
 ['remember', 're-mem-ber', ['rem-em-ber', 're-me-mber', 'reme-mb-er'], 'The prefix “re” is its own syllable, and the next split falls between the two consonants m and b.'],
 ['sunset', 'sun-set', ['su-nset', 'suns-et', 's-unset'], 'A compound word splits between its two smaller words.'],
 ['basketball', 'bas-ket-ball', ['ba-sket-ball', 'bask-et-ball', 'bas-ke-tball'], 'It is a compound word (basket + ball), and “basket” splits between the two consonants s and k.']
].forEach(([w, r, d, rule], i) => ph(i < 8 ? 1 : 2, 'Breaking words into syllables', `Which shows the right way to break the word <b>${w}</b> into syllables?`, [r, ...d],
  `Clap the word ${Q(w)} and count the beats. Each beat is a syllable, and each syllable has one vowel sound.\n${rule}\nSo the word breaks as ${r}.\nWhy break words into syllables? A long word is easier to read one small part at a time.`));

// Same vowel sound, different spelling.
[['rain', 'cake', ['cat', 'car', 'saw'], 'long a'], ['boat', 'home', ['hot', 'boot', 'cow'], 'long o'], ['moon', 'blue', ['book', 'bone', 'mud'], 'long “oo”'],
 ['night', 'pie', ['pin', 'neat', 'gift'], 'long i'], ['tree', 'leaf', ['left', 'tie', 'bread'], 'long e'], ['cow', 'loud', ['low', 'cool', 'coat'], '“ow”'],
 ['coin', 'toy', ['cone', 'tone', 'corn'], '“oy”'], ['bird', 'turn', ['bride', 'tire', 'barn'], '“er”'], ['saw', 'ball', ['sand', 'bowl', 'say'], '“aw”'], ['chair', 'bear', ['cheer', 'beard', 'char'], '“air”']
].forEach(([w, r, d, snd], i) => ph(i < 5 ? 1 : 2, 'Vowel sounds and their spellings', `Which word has the same vowel sound as <b>${w}</b>?`, [r, ...d],
  `Say ${Q(w)} out loud and stretch the vowel sound in the middle or at the end.\nSay each choice the same way and listen for that sound.\n${Q(r)} has the same ${snd} sound as ${Q(w)}, even though the letters are different.\nWhy are the letters different? In English one vowel sound can be spelled in several ways.`));

// Spelling when an ending is added, and tricky spellings.
[['The frog was ____ across the pond.', 'hopping', ['hoping', 'hopeing', 'hoppping'], 'hop + ing', 'A short vowel followed by one consonant: double the last consonant before adding “ing”.'],
 ['Dad is ____ pancakes for breakfast.', 'making', ['makeing', 'makking', 'makin'], 'make + ing', 'Drop the silent e before adding “ing”.'],
 ['Three ____ were sleeping in the nursery.', 'babies', ['babys', 'babyes', 'babeis'], 'baby + s', 'When a word ends in a consonant and y, change the y to i and add “es”.'],
 ['The bus ____ at the corner.', 'stopped', ['stoped', 'stopt', 'stopd'], 'stop + ed', 'A short vowel followed by one consonant: double the last consonant before adding “ed”.'],
 ['The baby ____ until her bottle came.', 'cried', ['cryed', 'cryd', 'creid'], 'cry + ed', 'When a word ends in a consonant and y, change the y to i before adding “ed”.'],
 ['We felt great ____ when the puppy came home.', 'happiness', ['happyness', 'hapiness', 'happines'], 'happy + ness', 'When a word ends in a consonant and y, change the y to i before adding “ness”.'],
 ['She is ____ a letter to her aunt.', 'writing', ['writeing', 'writting', 'riting'], 'write + ing', 'Drop the silent e before adding “ing”. The silent w at the start stays.'],
 ['Two ____ ran through the yard.', 'foxes', ['foxs', 'foxies', 'foxxes'], 'fox + s', 'When a word ends in x, s, ch or sh, add “es”.'],
 ['He was ____ than his brother.', 'bigger', ['biger', 'biggr', 'bigier'], 'big + er', 'A short vowel followed by one consonant: double the last consonant before adding “er”.'],
 ['The ____ day of the year is in June.', 'sunniest', ['sunnyest', 'suniest', 'sunnest'], 'sunny + est', 'Change the y to i before adding “est”.']
].forEach(([s, r, d, parts, rule], i) => ph(i < 5 ? 2 : 3, 'Spelling words with endings', `Which word is spelled correctly and completes the sentence?<br><br>${s}`, [r, ...d],
  `The word is built from two parts: ${parts}.\n${rule}\nSo the correct spelling is ${Q(r)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} joins the two parts without changing the spelling, and this word needs the change.`));

// Base words, prefixes and suffixes.
[['replaying', 'play', ['replay', 'laying', 'playing'], 'Take off the prefix “re” and the ending “ing”.'],
 ['carefully', 'care', ['careful', 'fully', 'car'], 'Take off the endings “ful” and “ly”.'],
 ['unlocked', 'lock', ['unlock', 'locked', 'clock'], 'Take off the prefix “un” and the ending “ed”.'],
 ['disagreement', 'agree', ['disagree', 'agreement', 'green'], 'Take off the prefix “dis” and the ending “ment”.'],
 ['preheated', 'heat', ['preheat', 'heated', 'eat'], 'Take off the prefix “pre” and the ending “ed”.'],
 ['unhelpful', 'help', ['helpful', 'unhelp', 'full'], 'Take off the prefix “un” and the ending “ful”.'],
 ['retelling', 'tell', ['retell', 'telling', 'tall'], 'Take off the prefix “re” and the ending “ing”.'],
 ['misspelled', 'spell', ['misspell', 'spelled', 'miss'], 'Take off the prefix “mis” and the ending “ed”.']
].forEach(([w, r, d, how], i) => ph(i < 4 ? 2 : 3, 'Base words, prefixes and endings', `What is the base word in <b>${w}</b>?`, [r, ...d],
  `A base word is the small word that is left when you take off the parts added to the front and the end.\n${how}\nThe base word is ${Q(r)}.\nWhy find the base word? If your child can read ${Q(r)}, the long word ${Q(w)} is just that word with parts added.`));

put('AL-R3', {}, items);
// Maryland MSTAR grade 3 reports Reading Foundational Skills: Phonics and Word Recognition (RF.3), 13-15% of the test: the printed phonics questions serve there too.
put('MD-R3', {}, items.filter(it => it.cat === 'phon'));
}
