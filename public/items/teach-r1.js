/* Grade 1 reading lessons, rewritten the way an experienced teacher explains (Nehal, 2026-12-31). Topic by topic, as in teach-s5.js:
   three pages (the idea, watch me, your turn), a short text first, full-sentence answers, and a note on each wrong choice. Loaded after the older reading lessons. Holds no questions.
   All stories, poems and texts are our own. Facts that are not general textbook knowledge are listed with their source beside the topic. */
{
const L = window.OWL_LESSONS.R1;
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-r1: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-r1: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });
const t = (h, ...rows) => ({ k: 'tbl', h, rows }), P = (title, s, ...paras) => ({ k: 'paper', t: title, s, paras: paras.map(x => x.replace(/\n/g, ' / ')) });

// ---------- Rhyming words ----------
T('rhyme', {
  title: 'Words that end the same way', emoji: '🐐', pic: null,
  about: 'Two words rhyme when they sound the same at the end, like “goat” and “boat.” Your child learns to listen to the end of a word and not to the start.',
  hook: 'Say “goat.” Now say “boat.” Do you hear it? The start is different. The end is the same. Words like these rhyme. You hear them in songs and in poems.',
  ask: 'Which two words rhyme in this poem?',
  fig: P('The Goat', 'A poem', 'A goat in a coat\nsat down by the bed.\nIt ate up my socks.\n“They were good!” it said.'),
  cap: 'Say the last word of each line. Listen to the end.',
  steps: ['Say the last word of each line: “coat,” “bed,” “socks,” “said.”', 'Listen to the end of each one. “Bed” and “said” sound the same at the end.', '“Coat” and “socks” do not sound like them.'],
  ans: '“Bed” and “said” rhyme. They sound the same at the end.',
  bridge: 'In the poem, you listened to the end of the words. Do the same with the next words.',
  watch: [
    w('listen to the end', 'Which word rhymes with “pig”: “pin,” “wig” or “pat”?', 'Say “pig.” The end is “ig.” | “Pin” and “pat” start like “pig.” But their ends are different. | “Wig” ends with “ig,” too.', '“Wig” rhymes with “pig.”', 'Do not listen to the start. A rhyme is at the end.'),
    w('make a rhyme', 'Make a new word that rhymes with “hen.” Start with the sound of t.', 'Say “hen” without the first sound: “en.” | Put t in front: t, en. | Now say it fast.', 'The new word is “ten.” It rhymes with “hen.”', '')],
  turn: [
    { q: 'Which word rhymes with “king”?', a: 'string', why: 'Say “king.” The end is “ing.”\nSay “string.” The end is “ing,” too.\nSo “string” rhymes with “king.”\nWhy? Words rhyme when they sound the same at the end.', wrong: [['kiss', 'It starts like “king.” Listen to the end.'], ['queen', 'A king and a queen go together. But do they sound the same?'], ['pink', 'Say the end slowly. Is it just like “king”?']] },
    { q: 'Which two words rhyme?', a: 'bug and rug', why: 'Say both words in each pair.\n“Bug” ends with “ug.” “Rug” ends with “ug,” too.\nSo “bug” and “rug” rhyme.\nWhy? The start can be different. The end must sound the same.', wrong: [['bug and bag', 'These words start the same. Listen to the vowel.'], ['cat and dog', 'These are two pets. But do they sound the same?'], ['sun and sit', 'These words start the same. Listen to the end.']] }],
  lead: 'Some words rhyme, but they do not look alike. You will see them next.', tip: 'Say the words out loud. Your ears find the rhyme.' },
{ title: 'Rhymes that look different', emoji: '🐻', pic: null, re: 'poem|line|rhyme and|make sense|spelled|another|alike|do not rhyme|does not rhyme|NOT rhyme|two words rhyme|pairs|clue|bake and|light\\?',
  about: 'Some words rhyme even though they are spelled in different ways, like “bear” and “hair.” Other words look alike but do not rhyme, like “cow” and “snow.” Your child learns to trust the ear.',
  hook: 'Look at “bear” and “hair.” The letters at the end are not the same. Now say the two words. They rhyme! Your eyes can fool you. Your ears know it.',
  ask: 'Which pairs in the table rhyme?',
  fig: t(['Pair', 'First word', 'Second word'], ['1', 'moon', 'June'], ['2', 'cow', 'low'], ['3', 'fly', 'pie']),
  cap: 'Say both words of each pair. Do not look at the letters.',
  steps: ['Pair 1: say “moon” and “June.” They sound the same at the end.', 'Pair 2: say “cow” and “low.” The letters are the same, but the sound is not.', 'Pair 3: say “fly” and “pie.” They sound the same at the end.'],
  ans: 'Pairs 1 and 3 rhyme: “moon” and “June,” “fly” and “pie.” Pair 2 does not rhyme.',
  bridge: 'In the table, you used your ears. Now find a rhyme that fits in a poem.',
  watch: [
    w('finish the poem', 'Finish the poem: “The little blue bird / sang only one …” Which word fits: “song,” “word” or “blue”?', 'The last word must rhyme with “bird.” | “Song” makes sense, but it does not rhyme. | “Word” rhymes with “bird,” and it makes sense.', '“The little blue bird / sang only one word.”', 'The word must do two things. It must rhyme, and it must make sense.'),
    w('find the word that does not rhyme', 'Which word does not rhyme with the others: “nose,” “toes,” “rose” or “shoes”?', 'Say them all: “nose,” “toes,” “rose,” “shoes.” | Three of them have long o at the end, and then a z sound. | “Shoes” has another vowel sound.', '“Shoes” does not rhyme with the others.', '')],
  turn: [
    { q: 'Finish the poem: “I have a small gray mouse. / It lives inside my …” Which word fits?', a: 'house', why: 'The word must rhyme with “mouse.”\n“House” sounds the same at the end.\nA mouse can live in a house. So it makes sense.\nThe word is “house.”\nWhy? A rhyme must fit the sound and the story.', wrong: [['room', 'It makes sense. But does it rhyme with “mouse”?'], ['moon', 'It starts like “mouse.” Listen to the end.'], ['blouse', 'It rhymes. But does a mouse live in there?']] },
    { q: 'Which word rhymes with “eight”?', a: 'gate', why: 'Say “eight.” You hear long a and then t.\nSay “gate.” You hear long a and then t, too.\nSo “gate” rhymes with “eight.”\nWhy? The letters are different. But the sound is the same.', wrong: [['light', 'It has the letters g-h-t, too. But say it out loud.'], ['egg', 'It starts with the same letter. Listen to the end.'], ['seven', 'This is a number, too. But does it rhyme?']] }],
  lead: 'Next, you listen to the middle of a word.', tip: 'Words can rhyme and still look different.' });

// ---------- Short vowel sounds ----------
T('vowels', {
  title: 'The sound in the middle', emoji: '🦇', pic: null,
  about: 'The vowels are a, e, i, o and u. In a short word like “bat,” the vowel in the middle has its short sound. Your child learns to hear the five short vowel sounds and to match words with the same one.',
  hook: 'Say “bat.” Now say “bit.” Only one thing is different: the sound in the middle! The letters a, e, i, o and u are the vowels. Each of them has a short sound.',
  ask: 'Which word has the same vowel sound as “bat”: “bug,” “map” or “ten”?',
  fig: t(['Vowel', 'Short sound in …'], ['a', 'bat'], ['e', 'ten'], ['i', 'pig'], ['o', 'hot'], ['u', 'bug']),
  cap: 'Say each word in the table slowly. Listen to the middle.',
  steps: ['Say “bat” slowly. In the middle, you hear short a.', 'Look at the table. “Bug” has short u. “Ten” has short e.', 'Say “map.” In the middle, you hear short a again.'],
  ans: '“Map” has the same vowel sound as “bat.” Both words have short a.',
  bridge: 'The table has one word for each short vowel. Use it again for the next words.',
  watch: [
    w('which vowel is it?', 'Which vowel do you hear in the middle of “lip”?', 'Say it slowly: l, i, p. | Try the words in the table: “bat,” “ten,” “pig.” | “Lip” has the same middle as “pig.”', 'You hear short i in “lip.”', 'Short i and short e sound almost alike. Say “pig” and “ten” to hear which one it is.'),
    w('change the vowel', 'Start with “cap.” Change the vowel to short u. Which word do you make?', '“Cap” is c, a, p. | Keep the c and the p. Put short u in the middle. | Now say c, u, p.', 'You make the word “cup.”', '')],
  turn: [
    { q: 'Which word has the same vowel sound as “box”?', a: 'log', why: 'Say “box” slowly. You hear short o in the middle.\nSay “log.” You hear short o again.\nSo the word is “log.”\nWhy? The vowel is the sound in the middle of these words.', wrong: [['bus', 'It starts like “box.” Listen to the middle.'], ['six', 'It ends like “box.” Listen to the middle.'], ['leg', 'It is close to the right word. Listen to the middle.']] },
    { q: 'Which word has short e, as in “ten”?', a: 'web', why: 'Say “ten.” You hear short e in the middle.\nSay “web.” You hear short e again.\nSo the word is “web.”\nWhy? Words can have the same vowel and different letters around it.', wrong: [['tin', 'It is almost like “ten.” Listen to the middle.'], ['wag', 'It starts like the right word. Which vowel is in it?'], ['tub', 'It starts like “ten.” Listen to the middle.']] }],
  lead: 'Next, find the word that does not fit.', tip: 'Say the word very slowly. Stop at the sound in the middle.' },
{ title: 'Which word does not fit?', emoji: '🦆', pic: null, re: 'not|NOT|row|sentence|list|Change|change|three|Three|clue|spelled|names something|letters|Sort|go with',
  about: 'Some questions give a row of words, and one word has a different vowel sound. Your child learns to say each word, to name its vowel, and to find the odd one out.',
  hook: '“Duck, truck, bus, fish.” Three of these words have short u. One does not. Can you hear it? You say each word. Then you name its vowel.',
  ask: 'Which word in the list has a different vowel sound?',
  fig: P('Things in the Yard', 'A list', 'a stick', 'a pig', 'a pen', 'a hill'),
  cap: 'Say each word on the list. Name its vowel.',
  steps: ['Say “stick.” It has short i.', 'Say “pig” and “hill.” They have short i, too.', 'Say “pen.” It has short e. So it does not fit.'],
  ans: '“Pen” has a different vowel sound. It has short e, and the other words have short i.',
  bridge: 'On the list, one word did not fit. Now look for words that do fit.',
  watch: [
    w('two clues', 'Which word has short u and names an animal: “cup,” “duck” or “cat”?', 'First clue: short u. “Cup” and “duck” have it. | Second clue: an animal. A duck is an animal. A cup is not. | “Cat” is an animal, but it has short a.', 'The word is “duck.” It fits both clues.', 'Check both clues. One is not enough.'),
    w('the letter can fool you', 'Which word does not have short a: “hand,” “cake” or “flag”?', 'Say “hand” and “flag.” They have short a. | Say “cake.” The a says its own name. | “Cake” ends with an e. That e makes the a long.', '“Cake” does not have short a.', 'Do not just look for the letter. Say the word.')],
  turn: [
    { q: 'Three of these words have short e. Which one does not?', a: 'milk', why: 'Say each word slowly.\n“Nest,” “red” and “bell” have short e.\n“Milk” has short i.\nSo “milk” does not have short e.\nWhy? Short e and short i are close. So listen well.', wrong: [['nest', 'Say “nest” and “ten.” Is the middle the same?'], ['red', 'Say “red” and “ten.” Is the middle the same?'], ['bell', 'Say “bell” and “ten.” Is the middle the same?']] },
    { q: 'Which sentence has three words with short a?', a: 'The black cat ran.', why: 'Look for words like “bat.”\n“Black,” “cat” and “ran” have short a.\nSo the sentence is “The black cat ran.”\nWhy? You say each word and listen to the middle.', wrong: [['The red hen fed us.', 'These words have short e. Say “red” and “hen.”'], ['Jake made a cake.', 'You see the letter a. But it says its own name.'], ['Dad got a big bug.', 'Only one word has short a here.']] }],
  lead: 'Next, you clap the parts of a word.', tip: 'Say each word and name its vowel: a, e, i, o or u.' });

// ---------- Syllables and word parts ----------
T('parts', {
  title: 'Clap the parts', emoji: '👏', pic: null,
  about: 'A syllable is a part of a word with one vowel sound. “Spider” has two: spi-der. Your child learns to clap a word and to count the claps.',
  hook: 'Say your name and clap. How many claps do you need? Each clap is one part of the word. A part like this is called a syllable. Each syllable has one vowel sound.',
  ask: 'How many syllables does each animal name have?',
  fig: t(['Animal', 'Clap it'], ['bear', 'bear'], ['spider', 'spi - der'], ['octopus', 'oc - to - pus']),
  cap: 'Say each name and clap for each part.',
  steps: ['Say “bear” and clap. You clap one time.', 'Say “spider” and clap: spi-der. You clap two times.', 'Say “octopus” and clap: oc-to-pus. You clap three times.'],
  ans: '“Bear” has 1 syllable. “Spider” has 2 syllables. “Octopus” has 3 syllables.',
  bridge: 'You clapped the animals in the table. Now clap things that you eat.',
  watch: [
    w('clap it', 'How many syllables are in “tomato”?', 'Say it slowly and clap: to-ma-to. | Count the claps: 1, 2, 3. | Each part has one vowel sound.', '“Tomato” has 3 syllables.', 'A long word does not always have more parts. “Spring” has six letters and only 1 syllable.'),
    w('which one has more?', 'Which word has more syllables: “cheese” or “taco”?', 'Clap “cheese.” It has 1 syllable. | Clap “taco”: ta-co. It has 2 syllables. | 2 is more than 1.', '“Taco” has more syllables than “cheese.”', '')],
  turn: [
    { q: 'How many syllables are in “dinosaur”?', a: '3', why: 'Say it slowly and clap: di-no-saur.\nCount the claps: 1, 2, 3.\nSo “dinosaur” has 3 syllables.\nWhy? Each part has one vowel sound.', wrong: [['1', 'Say it slowly. You can clap more than one time.'], ['2', 'You are close. Do not forget the part in the middle.'], ['4', 'That is one clap too many. Say it again.']] },
    { q: 'Which word has 2 syllables?', a: 'pizza', why: 'Clap each word.\n“Pizza” has two claps: piz-za.\nSo the word is “pizza.”\nWhy? You count the claps, not the letters.', wrong: [['bread', 'This word has five letters. But clap it.'], ['banana', 'Clap it: ba-nan-a. How many are there?'], ['soup', 'Clap it. How many claps do you need?']] }],
  lead: 'Next, you take a long word apart.', tip: 'Put your hand under your chin. It goes down one time for each syllable.' },
{ title: 'Two small words in one', emoji: '🌧️', pic: null, re: 'without|take away|Take away|left|parts make|word parts|small words|mixed|put |Put ',
  about: 'Some long words are made of two small words: “rain” and “coat” make “raincoat.” Your child learns to take one part away and to put two parts together.',
  hook: '“Rain” is a word. “Coat” is a word. Put them together. Now you have “raincoat”! Many long words are made like this. You can take them apart again, too.',
  ask: 'Say “cupcake.” Now say it without “cup.” What is left?',
  fig: t(['First part', 'Second part', 'The long word'], ['rain', 'coat', 'raincoat'], ['cup', 'cake', 'cupcake'], ['bath', 'tub', 'bathtub']),
  cap: 'Each long word is made of two small words.',
  steps: ['Find “cupcake” in the table. Its two parts are “cup” and “cake.”', 'Take “cup” away.', 'Say what is left: “cake.”'],
  ans: '“Cake” is left when you take “cup” away from “cupcake.”',
  bridge: 'You took “cupcake” apart. You can take other long words apart in the same way.',
  watch: [
    w('put it together', 'Which two small words make a word for a place to play: “play,” “ground,” “day”?', 'Put “play” and “day” together. “Playday” is not the place. | Put “play” and “ground” together. Now you have “playground.” | A playground is a place to play.', '“Play” and “ground” make “playground.”', ''),
    w('take away a syllable', 'Say “candy.” Now say it without “dy.” What is left?', 'Clap it: can-dy. | Take the second part away. | Say what is left: “can.”', '“Can” is left.', 'Say the whole word first. Then leave one part out.')],
  turn: [
    { q: 'Say “doorbell.” Now say it without “door.” What is left?', a: 'bell', why: '“Doorbell” is made of “door” and “bell.”\nTake “door” away.\nSo “bell” is left.\nWhy? The long word is made of two small words.', wrong: [['door', 'This is the part that you take away.'], ['doorbell', 'This is still the whole word.'], ['ball', 'Say “doorbell” again. Listen to the second part.']] },
    { q: 'Which two small words make a word for a bug that gives light?', a: 'fire and fly', why: 'Put the two words together.\n“Fire” and “fly” make “firefly.”\nA firefly is a bug that gives light at night.\nSo the words are “fire” and “fly.”\nWhy? Each small word tells you something about the long word.', wrong: [['fire and man', 'This makes “fireman.” Is that a bug?'], ['butter and fly', 'This makes “butterfly.” Does it give light?'], ['sun and light', 'This makes “sunlight.” Is that a bug?']] }],
  lead: 'Next, two letters work as a team.', tip: 'Look for a small word inside the long word.' });

// ---------- Digraphs ----------
T('digraph', {
  title: 'Letter teams: sh and ch', emoji: '🐑', pic: null,
  about: 'Two letters can work as a team and make one sound: the sh in “sheep” and the ch in “cheese.” Your child learns to hear the two sounds and to see the two letters.',
  hook: 'Put a finger on your lips and say, “Shh!” You need two letters for that sound: s and h. Now say, “Choo-choo!” That sound needs c and h. Two letters, one sound. They are a team.',
  ask: 'Which words on the sign begin with the letters sh? Which begin with ch?',
  fig: P('At the Farm', 'A sign', 'See the sheep!', 'Buy our cheese!', 'Please shut the gate.'),
  cap: 'Look at the first two letters of each word.',
  steps: ['Look for s and h side by side. “Sheep” and “shut” start like that.', 'Look for c and h side by side. “Cheese” starts like that.', 'Say the words. “Sheep” starts like “shh.” “Cheese” starts like “choo-choo.”'],
  ans: '“Sheep” and “shut” begin with sh. “Cheese” begins with ch.',
  bridge: 'On the sign, the teams were at the start of a word. Look at some more words now.',
  watch: [
    w('hear the difference', 'Mom needs a new “shair” or a new “chair.” Which one is right?', 'Say what you sit on. Listen to the start. | It starts like “choo-choo.” | So you need c and h.', 'The right word is “chair.” It begins with ch.', 'Say both words out loud. Only one of them is a thing that you know.'),
    w('a team at the end', 'Which word ends with ch: “fish,” “lunch” or “duck”?', 'Look at the last two letters. “Fish” ends with s-h. | “Duck” ends with c-k. | “Lunch” ends with c-h.', '“Lunch” ends with ch.', '')],
  turn: [
    { q: 'Which word begins with the letters ch?', a: 'child', why: 'Look at the first two letters.\n“Child” starts with c-h.\nSo the word is “child.”\nWhy? The letters c and h make one sound together.', wrong: [['shoe', 'Look at the first letter. Is it a c?'], ['cold', 'It starts with c. What is the next letter?'], ['hand', 'It starts with h. Which letter must be first?']] },
    { q: 'Which word begins with the letters sh and is something that you wear?', a: 'shirt', why: 'First clue: the letters s-h. “Shirt” and “shark” have them.\nSecond clue: something that you wear. You wear a shirt.\nSo the word is “shirt.”\nWhy? An answer must fit every clue.', wrong: [['shark', 'It starts with s-h. But do you wear it?'], ['socks', 'You wear them. Look at the first two letters.'], ['chain', 'Look at the first letter.']] }],
  lead: 'There are two more teams: th and wh.', tip: 'Cover the rest of the word with your finger. Look at the first two letters only.' },
{ title: 'Letter teams: th and wh', emoji: '🐳', pic: null, re: '\\bth\\b|\\bwh\\b|wrote|thick|time|who|sound that you hear',
  about: 'The letters t and h make the sound in “thumb.” The letters w and h start many question words, such as “when” and “where.” Your child learns to hear them and to see them.',
  hook: 'Say “thumb.” Your tongue comes out a little. That is the sound of t and h. Now say “whale.” It starts with w and h. Many question words start like that: what, when, where, why.',
  ask: 'Which words in the note begin with th? Which begin with wh?',
  fig: P('A Note on the Fridge', 'From Grandma', 'Where is my white hat?', 'I think it is in the car.'),
  cap: 'Look at the first two letters of each word.',
  steps: ['Look for w and h side by side: “where” and “white.”', 'Look for t and h side by side: “think.”', 'Say “think.” Your tongue comes out between your teeth.'],
  ans: '“Where” and “white” begin with wh. “Think” begins with th.',
  bridge: 'In the note, you looked for two letters. Now you hear the word and choose the letters.',
  watch: [
    w('choose the team', 'You want to write “three.” Do you start with t-h or with f?', 'Say “three.” Where is your tongue? It is between your teeth. | For the sound of f, your teeth touch your lip. | So the word starts with t and h.', 'You start “three” with t-h.', 'Some people say “free” for “three.” Look in a mirror when you say it.'),
    w('a question word', 'Which word begins with wh and asks about a place: “when,” “where” or “there”?', '“There” starts with t-h. So it is out. | “When” asks about a time. | “Where” asks about a place: “Where is my shoe?”', 'The word is “where.”', '')],
  turn: [
    { q: 'Which word begins with the letters th?', a: 'thing', why: 'Look at the first two letters.\n“Thing” starts with t-h.\nSo the word is “thing.”\nWhy? The letters t and h make one sound together.', wrong: [['tiger', 'It starts with t. What is the next letter?'], ['wheel', 'The second letter is h. What is the first one?'], ['ring', 'It ends like the right word. Look at the start.']] },
    { q: 'Finish the word: “The bike has a flat __eel.” Which letters are missing?', a: 'wh', why: 'A bike has two of them, and they turn.\nThe word is “wheel.”\nIt starts with w and h.\nSo the missing letters are wh.\nWhy? The letters w and h start many words.', wrong: [['th', 'Say the word with these letters. Is it a part of a bike?'], ['ch', 'Say the word with these letters. Is it a part of a bike?'], ['sh', 'Say the word with these letters. Is it a part of a bike?']] }],
  lead: 'Next, you learn what a silent e can do.', tip: 'Your tongue comes out a little for th. It stays in for wh.' });
// ---------- Silent e and long vowels ----------
T('longv', {
  title: 'The silent e', emoji: '🛝', pic: null,
  about: 'A silent e at the end of a word makes the vowel before it long: “slid” turns into “slide.” Your child learns to see the e, to keep it silent, and to say the long vowel.',
  hook: 'Read this word: “slid.” Now put an e at the end: “slide.” You do not hear the e. But it does a job! It makes the i say its own name. A vowel that says its name is long.',
  ask: 'How does the word change in each row?',
  fig: t(['Short', 'Long', 'What happens?'], ['slid', 'slide', 'The i says its name.'], ['plan', 'plane', 'The a says its name.'], ['hug', 'huge', 'The u says its name.']),
  cap: 'Read each row out loud, from left to right.',
  steps: ['Read “slid” and “slide.” The i is short, and then it says its name.', 'Read “plan” and “plane.” The a is short, and then it says its name.', 'Read “hug” and “huge.” The u is short, and then it says its name.'],
  ans: 'In each row, the silent e makes a new word. The vowel goes from short to long.',
  bridge: 'In the table, an e at the end changed each word. Now you put the e there yourself.',
  watch: [
    w('read a word with a silent e', 'Read the word “vine.” How do you say the i?', 'Look at the end. There is an e. It is silent. | The e makes the i say its name. | Put the sounds together: v, long i, n.', 'The i says its name in “vine.” A vine is a plant that climbs.', 'Do not say the e at the end. It is quiet.'),
    w('two words, one sentence', 'Which word fits? “I ___ my lunch, and I was not hungry anymore.” Is it “at” or “ate”?', 'Read “at.” It has short a. | Read “ate.” The silent e makes the a say its name. | “Ate” is the word for a meal that is over.', '“I ate my lunch, and I was not hungry anymore.”', 'One small letter can change what a word means.')],
  turn: [
    { q: 'Which word has a silent e and a long o?', a: 'globe', why: 'Look for an e at the end: “globe,” “whale.”\nNow look for the o. “Globe” has one.\nThe e makes the o say its name.\nSo the word is “globe.”\nWhy? A silent e makes the vowel before it long.', wrong: [['clock', 'It has an o. But is there an e at the end?'], ['whale', 'It has a silent e. Which vowel says its name?'], ['frost', 'It has an o. But is there an e at the end?']] },
    { q: 'Put a silent e at the end of “scrap.” Dad does this with the ice on his car window. What does he do?', a: 'He scrapes it off.', why: '“Scrap” and a silent e make “scrape.”\nThe a says its name now.\nYou scrape ice off a car window.\nSo Dad scrapes it off.\nWhy? The silent e makes a new word with a new meaning.', wrong: [['He wraps it up.', 'This sounds a bit like it. But put an e at the end of “scrap.”'], ['He eats it all.', 'Say the new word. The a says its name.'], ['He paints it red.', 'Say the new word. The a says its name.']] }],
  lead: 'A vowel can be long in other words, too. You will see two vowels side by side next.', tip: 'Look at the end of the word first. Is there an e?' },
{ title: 'Two vowels side by side', emoji: '🍃', pic: null, re: 'no letter e|sentence|row|side by side|like in|long o sound\\?|long e|looks like|spelled',
  about: 'A long vowel does not always need a silent e. Two vowels can work as a team, as in “leaf,” “snail” and “toad.” Your child learns the most common teams.',
  hook: 'Read “leaf.” The e says its name. But there is no e at the end! Look in the middle. You see an e and an a side by side. They work as a team. The first one says its name.',
  ask: 'Which vowel says its name in each word?',
  fig: t(['Team', 'A word with it', 'You hear'], ['ai', 'snail', 'long a'], ['ea', 'leaf', 'long e'], ['ee', 'feet', 'long e'], ['oa', 'toad', 'long o']),
  cap: 'Look at the two vowels in each word. Then say the word.',
  steps: ['Look at “snail.” The team is “ai.” You hear the name of the a.', 'Look at “leaf” and “feet.” You hear the name of the e.', 'Look at “toad.” The team is “oa.” You hear the name of the o.'],
  ans: 'In “snail,” the a says its name. In “leaf” and “feet,” it is the e. In “toad,” it is the o.',
  bridge: 'The table shows four teams. Look for a team in the next words.',
  watch: [
    w('find the team', 'Read this: “The soap is by the sink.” Which word has a long vowel?', 'Look for two vowels side by side: “soap.” | The team is “oa.” The o says its name. | “Sink” has just one vowel. The i is short.', '“Soap” has a long vowel. You hear long o.', ''),
    w('a short word with one vowel', 'Does “we” have a long vowel?', 'There is no silent e and no team. | But the vowel is the last letter in a very short word. | Say it: the e says its name.', 'Yes. “We” has long e, just like “be.”', 'Two vowels do not always make a long sound. In “bread,” the e is short.')],
  turn: [
    { q: 'Which word has the long a sound?', a: 'paint', why: 'Look for a team with an a: “paint.”\nThe team is “ai.”\nThe a says its name.\nSo the word is “paint.”\nWhy? Two vowels side by side often make a long sound.', wrong: [['plant', 'It has an a. But does the a say its name?'], ['apple', 'The first letter is an a. Is it long or short?'], ['hand', 'It has an a. But does the a say its name?']] },
    { q: 'Which two words have the same long vowel sound?', a: 'seat and green', why: 'Say both words.\n“Seat” has the team “ea.” “Green” has the team “ee.”\nIn both words, the e says its name.\nSo the words are “seat” and “green.”\nWhy? One sound can have more than one spelling.', wrong: [['road and rod', 'Say both words. In which one is the o long?'], ['rain and ran', 'Say both words. In which one is the a long?'], ['feet and fed', 'Say both words. In which one is the e long?']] }],
  lead: 'Next, you read words and sentences by yourself.', tip: 'See two vowels side by side? Try the name of the first one.' });

// ---------- Reading words and sentences ----------
T('dec', {
  title: 'Read a new word, step by step', emoji: '🦑', pic: null,
  about: 'To read a new word, your child looks for letter teams first, says each sound from left to right, and puts the sounds together. Then the word must make sense.',
  hook: 'You see a word that you do not know. Do not guess! You have a plan. First, look for letter teams. Then say the sounds from left to right. Last, put them together. Now you can read it.',
  ask: 'How do you read the word “squid”?',
  fig: t(['Do this', 'With “squid”'], ['Look for a team.', 'The q and the u are a team.'], ['Say the sounds in order.', 's … qu … i … d'], ['Put them together.', 'squid']),
  cap: 'Read the three steps from the top to the bottom.',
  steps: ['Look for a team. In the table, you see q and u. They are always together.', 'Say the sounds from left to right: s, qu, i, d.', 'Put them together fast: “squid.” Ask, “Do I know this word?” Yes, it lives in the sea.'],
  ans: 'You find the team “qu,” say s, qu, i, d, and put the sounds together. The word is “squid.”',
  bridge: 'You read one new word with a plan. Use the same plan for the next words.',
  watch: [
    w('read every letter', 'Is this word “black” or “block”? b-l-o-ck', 'The start is the same in both words. | Look at the vowel. It is an o. | Say the sounds: b, l, o, ck.', 'The word is “block.”', 'Many words start the same way. So do not stop after the first letters.'),
    w('a word with a silent e', 'Read the word “grape.” What is it?', 'There is an e at the end. So the a says its name. | Say the sounds: g, r, long a, p. | Put them together.', 'The word is “grape.” It is a small fruit.', '')],
  turn: [
    { q: 'Read this word: “brush.” Which picture shows one?', a: '🪥', why: 'Say the sounds: b, r, u, sh.\nPut them together: “brush.”\nYou can brush your teeth with it.\nSo it is the picture of the toothbrush.\nWhy? You read every letter, not just the first one.', wrong: [['🍞', 'This is bread. It starts with b-r, too. Read the rest.'], ['🌉', 'This is a bridge. It starts with b-r, too. Read the rest.'], ['🐻', 'This is a bear. Look at the second letter.']] },
    { q: 'Read this word: “coach.” Which word rhymes with it?', a: 'roach', why: 'Look for the teams: “oa” and “ch.”\nSay the sounds: c, long o, ch.\nThe word is “coach.”\n“Roach” ends the same way. So it rhymes.\nWhy? When you read the teams first, the word is easy.', wrong: [['coat', 'It starts like “coach.” Read the end.'], ['catch', 'It ends with c-h. But look at the vowel.'], ['rock', 'Read “coach” again. The o says its name.']] }],
  lead: 'Next, you read a whole sentence and answer a question.', tip: 'Look for letter teams first. Then go from left to right.' },
{ title: 'Read a sentence by yourself', emoji: '🐢', pic: null, re: 'Read by yourself|Read this|sentence|Read the list',
  about: 'Reading is more than saying the words. Your child reads a short sentence or two, asks who, what, where or why, and finds the answer in the words.',
  hook: 'Now you can read words. You can read a sentence, too! Read it two times. The first time, read the words. The second time, make a picture in your head.',
  ask: 'Where does the turtle go, and why?',
  fig: P('At the Pond', 'A story', 'The turtle sat on a log. Then a big splash made him jump. He swam down deep and hid in the mud.'),
  cap: 'Read the story two times. Make a picture in your head.',
  steps: ['Find the words that tell where. He “swam down deep and hid in the mud.”', 'Now look for the reason. What came before that? “A big splash made him jump.”', 'The story does not say that he is scared. But he jumps and hides. That is a clue.'],
  ans: 'The turtle goes down deep into the mud, because a big splash scares him.',
  bridge: 'You read a story and answered a question. Now try a shorter one.',
  watch: [
    w('find it in the sentence', 'Read this: “Ruth has a dish of plums on her desk.” Where are the plums?', 'The question asks where. | Look for a place in the sentence: “on her desk.” | The plums are in a dish, and the dish is on the desk.', 'The plums are in a dish on Ruth’s desk.', ''),
    w('use a clue', 'Read this: “Dad put on thick gloves. Then he took the bread out.” Where was the bread?', 'The story does not say the place. | Why does Dad need thick gloves? The bread is very hot. | Bread gets hot in an oven.', 'The bread was in the oven.', 'Do not look for the word “oven.” It is not there. The clue helps you.')],
  turn: [
    { q: 'Read this: “Seth fed the goats, and then he shut the shed.” What did Seth do first?', a: 'He fed the goats.', why: 'Look for the word “then.”\nIt comes before “he shut the shed.” So that is the second thing.\nFirst, Seth fed the goats.\nWhy? The word “then” shows you the order.', wrong: [['He shut the shed.', 'Look at the word “then.” What comes before it?'], ['He milked the goats.', 'Read the sentence again. What did he give them?'], ['He let the goats out.', 'The sentence does not say that.']] },
    { q: 'Read this: “Jill has a wet nose, four legs and a long tail. She can fetch a stick.” Who is Jill?', a: 'a dog', why: 'Put the clues together.\nJill has four legs and a tail. So she is an animal.\nShe can fetch a stick. Dogs do that.\nSo Jill is a dog.\nWhy? An answer must fit every clue.', wrong: [['a girl', 'How many legs does Jill have?'], ['a fish', 'Does a fish have legs?'], ['a cow', 'A cow has four legs and a tail. Does it fetch a stick?']] }],
  lead: 'Next, you play with the sounds in a word.', tip: 'Read it two times. Then find the words that answer the question.' });

// ---------- Counting and changing sounds ----------
T('snd', {
  title: 'How many sounds are there?', emoji: '🖐️', pic: null,
  about: 'A word is made of sounds. “Fox” and “chop” look and sound different, and letters and sounds do not always match. Your child learns to say a word slowly and to put up one finger for each sound.',
  hook: 'Say “bus” very slowly: b, u, s. Put up one finger for each sound. That is three fingers! Now try “chop”: ch, o, p. It has four letters, but only three sounds.',
  ask: 'How many sounds are in each word?',
  fig: t(['Word', 'Say it slowly'], ['bus', 'b … u … s'], ['chop', 'ch … o … p'], ['plum', 'p … l … u … m']),
  cap: 'Say each word slowly. Put up one finger for each sound.',
  steps: ['Say “bus”: b, u, s. That is 3 sounds.', 'Say “chop.” The letters c and h make one sound. So it is ch, o, p. That is 3 sounds.', 'Say “plum”: p, l, u, m. You hear both p and l. That is 4 sounds.'],
  ans: '“Bus” has 3 sounds, “chop” has 3 sounds, and “plum” has 4 sounds.',
  bridge: 'Letters and sounds are not the same. “Chop” shows it. Count some more sounds now.',
  watch: [
    w('two letters, one sound', 'How many sounds are in “thick”?', 'The letters t and h make one sound: th. | Then you hear i. | The letters c and k make one sound: ck.', '“Thick” has 3 sounds: th, i, ck. It has five letters!', 'Count with your ears and fingers. Do not count the letters.'),
    w('two sounds side by side', 'How many sounds are in “spot”?', 'Say it very slowly: s, p, o, t. | You hear s, and then you hear p. They are two sounds. | Count your fingers.', '“Spot” has 4 sounds.', 'The letters s and p are not a team. You hear both of them.')],
  turn: [
    { q: 'How many sounds are in “wish”?', a: '3', why: 'Say it slowly: w, i, sh.\nThe letters s and h make one sound.\nPut up your fingers: 3.\nSo “wish” has 3 sounds.\nWhy? Two letters can make one sound.', wrong: [['4', 'It has four letters. But which two work as a team?'], ['2', 'Say it again, very slowly. You missed a sound.'], ['5', 'That is too many. Put up one finger for each sound.']] },
    { q: 'Which word has 4 sounds?', a: 'flag', why: 'Say each word slowly.\n“Flag” is f, l, a, g. That is 4 sounds.\nThe other words have 3.\nSo the word is “flag.”\nWhy? You hear both the f and the l at the start.', wrong: [['shut', 'The letters s and h make one sound. Count again.'], ['rock', 'The letters c and k make one sound. Count again.'], ['bath', 'The letters t and h make one sound. Count again.']] }],
  lead: 'Next, you take a sound away or change it.', tip: 'One finger for each sound. Two letters can be one sound.' },
{ title: 'Take a sound away, or change it', emoji: '🔁', pic: null, re: 'without|take away|Take away|Change|change|left|new word|Start with|IN the middle|last to the first|empty spot',
  about: 'When one sound changes, a new word can appear: “mug” turns into “bug.” Your child learns to take a sound away, to change one, and to keep all the other sounds the same.',
  hook: 'Say “mug.” Now take the m away and put a b there. You say “bug”! You changed one sound, and you made a new word. You can take a sound away, too.',
  ask: 'Which new word do you get in each row?',
  fig: t(['Start with', 'Do this'], ['mug', 'Change m to b.'], ['bring', 'Take b away.'], ['paint', 'Take t away.']),
  cap: 'Say the first word. Do what the row says. Then say the new word.',
  steps: ['Say “mug.” Change the first sound. Now you have “bug.”', 'Say “bring.” Take the first sound away. Now you have “ring.”', 'Say “paint.” Take the last sound away. Now you have “pain.”'],
  ans: 'You get “bug,” “ring” and “pain.” Only one sound is different. All the other sounds stay the same.',
  bridge: 'In the table, only one sound was different each time. Do the same with these words.',
  watch: [
    w('take the first sound away', 'Say “sled.” Now say it without the first sound. What is left?', 'Say it slowly: s, l, e, d. | The first sound is s. Take it away. | Say the rest: l, e, d.', '“Led” is left.', 'Take away only one sound. The l must stay.'),
    w('change the last sound', 'Say “bun.” Change the last sound to s. What word do you get?', 'Say it slowly: b, u, n. | The last sound is n. Put s there. | Say it: b, u, s.', 'You get the word “bus.”', '')],
  turn: [
    { q: 'Say “drip.” Now say it without the first sound. What is left?', a: 'rip', why: 'Say it slowly: d, r, i, p.\nThe first sound is d. Take it away.\nNow you say r, i, p.\nSo “rip” is left.\nWhy? The other sounds stay the same.', wrong: [['dip', 'The d is still there. Take the first sound away.'], ['drop', 'You changed the vowel. Just take one sound away.'], ['trip', 'You changed the first sound. Take it away.']] },
    { q: 'Say “hill.” Change the first sound to the first sound in “pen.” What do you get?', a: 'pill', why: '“Pen” starts with p.\nTake h away from “hill,” and put p there.\nNow you say “pill.”\nSo you get “pill.”\nWhy? Only the first sound is new.', wrong: [['pull', 'The start is right. But the vowel must stay the same.'], ['bill', 'The end is right. What is the first sound in “pen”?'], ['hip', 'The first sound must change, not the last one.']] }],
  lead: 'Next, you write the words that you hear.', tip: 'Say the word slowly first. Then change only one sound.' });

// ---------- Spelling words you hear ----------
T('spell', {
  title: 'Write a letter for each sound', emoji: '✏️', pic: null,
  about: 'To spell a word, your child says it slowly and writes a letter or a letter team for each sound. At the end of a short word, some sounds need two letters: “doll,” “miss,” “pack.”',
  hook: 'You want to write “plant.” How do you do it? Say it slowly: p, l, a, n, t. Write one letter for each sound. Then read it back. Did you write what you said?',
  ask: 'You hear the word “stack.” How do you write it?',
  fig: t(['You hear', 'It is the same as in'], ['the first sound', 'the start of “sun”'], ['the next sound', 'the start of “top”'], ['the vowel', 'the start of “ant”'], ['the last sound', 'the end of “duck”']),
  cap: 'Say “stack” slowly. Look at one row for each sound.',
  steps: ['Say it slowly: s, t, a, ck. You hear four sounds.', 'Look at the table. Write the letters for the first three sounds: s, t, a.', 'The last sound is the end of “duck.” After a short vowel, you write it with two letters: c and k.'],
  ans: 'You write s-t-a-c-k: “stack.”',
  bridge: 'In “stack,” the last sound needed two letters. Look at more words like that.',
  watch: [
    w('two letters at the end', 'How do you write “doll”?', 'Say it slowly: d, o, l. | The vowel is short, and the word ends with the sound l. | Then you write the l two times.', 'You write d-o-l-l: “doll.”', 'It is the same with f, s and z: “puff,” “miss,” “fizz.”'),
    w('read it back', 'Ty hears “snap” and writes “sap.” What is missing?', 'Read what he wrote: s, a, p. | Now say “snap”: s, n, a, p. | The sound of n is not in his word.', 'The n is missing. Ty must write s-n-a-p.', 'Always read your word back. Then you can hear a mistake.')],
  turn: [
    { q: 'How do you spell the thing that you carry on your back? It rhymes with “sack.”', a: 'pack', why: 'The word is “pack.” Say it slowly: p, a, ck.\nThe vowel is short, and the word ends with the sound k.\nSo you write c and k at the end.\nYou write p-a-c-k.\nWhy? After a short vowel, the sound k at the end is spelled “ck.”', wrong: [['pak', 'You hear k. But one letter is missing.'], ['pac', 'The c is not enough at the end.'], ['pake', 'Here the a says its name. Is the vowel long?']] },
    { q: 'How do you spell the word for a green plant in your yard? You hear g, r, a, s.', a: 'grass', why: 'Say it slowly: g, r, a, s.\nThe vowel is short, and the word ends with s.\nThen you write the s two times.\nYou write g-r-a-s-s.\nWhy? The letters f, l, s and z are often doubled after a short vowel.', wrong: [['gras', 'You hear one s. But how many do you write?'], ['gass', 'Read it back. Which sound is missing?'], ['grasse', 'You do not need the last letter.']] }],
  lead: 'Next, you write words with long vowels and other teams.', tip: 'Say it, write it, and read it back.' },
{ title: 'Letter teams in spelling', emoji: '🚗', pic: null, re: 'spelled wrong|spelled|___|missing|wrong|long|sentence|How do you spell|Which list|turns into|sound of k',
  about: 'Some sounds need a letter team or a silent letter: “day,” “car,” “hope,” “show.” Some words have to be learned by heart. Your child learns to pick the right team and to check how the word looks.',
  hook: 'You hear “stay.” The last sound is long a. Do you write s-t-a? No! Long a at the end needs a team: a and y. Many sounds have a team like that. When you know the teams, you can spell many words.',
  ask: 'You hear four words. Which letter team do you need in each one?',
  fig: t(['You hear', 'It rhymes with'], ['tray', 'play'], ['grow', 'snow'], ['far', 'car'], ['hide', 'slide']),
  cap: 'Say both words in each row. They end with the same team.',
  steps: ['“Tray” ends like “play.” You write long a with a and y.', '“Grow” ends like “snow.” You write long o with o and w.', '“Far” ends like “car.” The letters a and r make one sound.', '“Hide” ends like “slide.” The i says its name, so there is a silent e at the end.'],
  ans: '“Tray” has “ay,” “grow” has “ow,” “far” has “ar,” and “hide” has a silent e.',
  bridge: 'Use the teams in the table. They help you with the next words.',
  watch: [
    w('find the wrong word', 'Which word is spelled wrong: “may,” “wai” or “say”?', 'All three words end with long a. | At the end of a word, long a is often written “ay.” | “Wai” has an i at the end.', '“Wai” is spelled wrong. You write “way.”', ''),
    w('a word to learn by heart', 'Ana writes, “I sed hello.” Which word is wrong?', 'Read each word. “Sed” looks strange. | It sounds right, but it is a word that you must know by heart. | You write it with a and i.', '“Sed” is wrong. You write s-a-i-d: “said.”', 'Some words do not look the way they sound.')],
  turn: [
    { q: 'You hear the word “barn.” How do you spell it?', a: 'barn', why: 'Say it slowly: b, ar, n.\nThe team a and r makes the sound in the middle.\nSo you write b-a-r-n.\nWhy? The letters a and r make the sound in “car.”', wrong: [['born', 'Say “born.” Is it the same word?'], ['bran', 'The r is in the wrong place.'], ['ban', 'One letter is missing. Which sound do you hear before n?']] },
    { q: 'Which word is spelled right?', a: 'bride', why: 'The i says its name in this word.\nSo there must be a silent e at the very end.\nThe right way is “bride.”\nWhy? A silent e at the end makes the vowel long.', wrong: [['bried', 'The e is in the wrong place.'], ['bridd', 'Two d’s come after a short vowel.'], ['bryde', 'It sounds right. But look at the vowel.']] }],
  lead: 'Next, you learn words by heart.', tip: 'Ask, “Which team makes this sound?” Then look at the word.' });

// ---------- Sight words ----------
T('sight', {
  title: 'Words to know by heart', emoji: '👀', pic: null,
  about: 'Sight words are small words that are in every book, such as “they,” “was” and “you.” Many of them do not sound the way they look. Your child learns to look at every letter and to know the word at once.',
  hook: 'Some words are in every book: “was,” “they,” “said.” You cannot sound out all of them. So you learn them by heart. Then you know them as soon as you see them, like the face of a friend.',
  ask: 'Which sight words do you find in this note?',
  fig: P('A Note from Mia', 'To her friend', 'They have a new puppy. He was so small! Do you want to come and see him?'),
  cap: 'Look for small words that you see in many books.',
  steps: ['Read the first sentence. “They” and “have” are words to know by heart.', 'Read the next one. “Was” sounds like “wuz,” but you write it with an a.', 'Read the last one. “You,” “want” and “come” do not look the way they sound, either.'],
  ans: 'The note has the sight words “they,” “have,” “was,” “you,” “want” and “come.”',
  bridge: 'In Mia’s note, you looked for words that you know. Now look very closely at the letters.',
  watch: [
    w('words that look alike', 'Find the word “when”: “then,” “when,” “went.”', 'Look at the first letter. “When” starts with w. “Then” does not. | “When” and “went” both start with w. | Look at the second letter. “When” has an h.', 'The word is “when”: w-h-e-n.', 'Look at every letter. One letter can make a different word.'),
    w('words that sound alike', 'Which word fits? “The kids put on ___ hats.” Is it “there” or “their”?', '“There” is a place: “The ball is over there.” | “Their” means that it belongs to them. | The hats belong to the kids.', '“The kids put on their hats.”', 'The two words sound the same. Ask, “Is it a place?”')],
  turn: [
    { q: 'Which word is “could”?', a: 'could', why: 'Spell it: c-o-u-l-d.\nFind the same letters in the same order.\nThat word is “could.”\nWhy? Words can look alike. So you check every letter.', wrong: [['cold', 'This word has only four letters. Which one is missing?'], ['cloud', 'The letters are the same. But look at the order.'], ['would', 'Look at the first letter.']] },
    { q: 'Which word fits? “We ___ at the zoo on Sunday. It was fun!”', a: 'were', why: '“We” is more than one.\nSunday is over. “It was fun” shows that.\nFor more than one, we say “were.”\nSo it is “We were at the zoo on Sunday.”\nWhy? Small words tell you when something happens.', wrong: [['where', 'This word asks about a place.'], ['are', 'This word is for now. Is it over?'], ['was', 'This word is for one. How many is “we”?']] }],
  lead: 'Next, you look at the ends of words.', tip: 'Look at the word, close your eyes, and spell it. Then look again.' });
// ---------- Word endings ----------
T('endings', {
  title: 'More than one: -s and -es', emoji: '🥕', pic: null,
  about: 'When there is more than one thing, most words get an -s: “carrots.” After x, s, sh and ch, they get -es: “lunches.” Your child learns to hear the extra part and to choose the ending.',
  hook: 'You have one carrot. Then you get two more. Now you have three carrots! The little s at the end shows it. Some words need -es, like “lunches.” You can hear the extra part: lunch-es.',
  ask: 'Mom writes a list. Which words end in -s, and which end in -es?',
  fig: P('Mom’s List', 'For the store', '4 carrots', '2 sandwiches', '3 boxes of tea', '6 eggs'),
  cap: 'Look at the word after each number. How does it end?',
  steps: ['Find the words with just an s: “carrots” and “eggs.”', 'Find the words with -es: “sandwiches” and “boxes.”', 'Look at the letters before -es. “Sandwich” ends with c-h, and “box” ends with x.'],
  ans: '“Carrots” and “eggs” end in -s. “Sandwiches” and “boxes” end in -es.',
  bridge: 'On Mom’s list, the last letters of the word told you the ending. Try it with these words.',
  watch: [
    w('choose the ending', 'One brush, two ___. Is it “brushs” or “brushes”?', 'Look at the end of “brush.” It ends with s-h. | After s-h, the ending is -es. | Say it and clap: brush-es. You hear the extra part.', 'The right word is “brushes.”', 'Clap the word. If you need one more clap, write -es.'),
    w('one or more than one?', 'Which word fits? “I see one big ___ in the field.” Is it “horse” or “horses”?', 'Look for a number: “one.” | For one, you do not put an s at the end.', '“I see one big horse in the field.”', '')],
  turn: [
    { q: 'Which word goes in the blank? “Dad washed all the ___ after dinner.”', a: 'dishes', why: '“All” shows that there is more than one.\n“Dish” ends with s-h.\nAfter s-h, the ending is -es.\nSo the word is “dishes.”\nWhy? You hear one more part at the end: dish-es.', wrong: [['dish', 'This is only one. Look at the word “all.”'], ['dishs', 'Say it. After s-h, an s is not enough.'], ['dishing', 'The ending -ing is for something that you do.']] },
    { q: 'Which word is for more than one bench?', a: 'benches', why: '“Bench” ends with c-h.\nAfter c-h, the ending is -es.\nSo the word is “benches.”\nWhy? You hear one more part at the end: bench-es.', wrong: [['benchs', 'After c-h, an s is not enough.'], ['bench', 'This is only one.'], ['benched', 'The ending -ed does not mean more than one.']] }],
  lead: 'An ending can tell you when something happens, too.', tip: 'Say the word. Do you hear one more clap? Then write -es.' },
{ title: 'Now or before: -ing and -ed', emoji: '🪣', pic: null, re: '-ed|-ing|already|Right now|Yesterday|Last night|uses the endings|sentence is right|n-g|running|Listen|ending',
  about: 'The ending -ing goes with something that is going on now: “He is digging.” The ending -ed tells that it is over: “He filled the pail.” Your child learns to use the other words in the sentence as a clue.',
  hook: '“Kip is digging a hole.” Is he done? No, he is still at it. “Kip filled the pail.” Is he done? Yes! The ends of the words tell you. The ending -ing is for now. The ending -ed is for something that is over.',
  ask: 'What is over, and what is going on right now?',
  fig: P('At the Beach', 'A story', 'Kip filled his pail with sand. He turned it over. Now he is looking for a shell for the top.'),
  cap: 'Look at the ends of the action words.',
  steps: ['Find the words with -ed: “filled” and “turned.” That is over.', 'Find the word with -ing: “looking.” The word “is” comes before it.', 'The word “now” helps you, too. It shows that he is still doing it.'],
  ans: 'Kip filled the pail and turned it over. That is over. Right now, he is looking for a shell.',
  bridge: 'In Kip’s story, the word “now” helped you. Look for a clue like that in the next sentences.',
  watch: [
    w('look for the time word', 'Which word fits? “Last week, we ___ in the lake.” Is it “fishing” or “fished”?', 'Look for words about the time: “last week.” | Last week is over. | So you need the ending -ed.', '“Last week, we fished in the lake.”', ''),
    w('the little word “is”', 'Which word fits? “The baby is ___.” Is it “cried” or “crying”?', 'Look at the word “is.” | After “is,” the action word ends in -ing. | Say it: “The baby is crying.” It sounds right.', '“The baby is crying.”', 'The ending -ing needs a helper, like “am,” “is” or “are.”')],
  turn: [
    { q: 'Which word goes in the blank? “Yesterday, Grandpa ___ the fence.”', a: 'painted', why: 'Look for a word about the time: “yesterday.”\nYesterday is over.\nThe ending for that is -ed.\nSo Grandpa “painted” the fence.\nWhy? The end of an action word tells you when it happens.', wrong: [['painting', 'This ending needs a helper, like “is.”'], ['paint', 'This word has no ending. Is it over?'], ['paints', 'This is for something that he does again and again.']] },
    { q: 'Which sentence tells about right now?', a: 'The ducks are swimming.', why: 'Look at the action words.\n“Are swimming” has a helper and the ending -ing.\nSo it is going on now.\nThe sentence is “The ducks are swimming.”\nWhy? The ending -ing with “are” is for now.', wrong: [['The ducks quacked at me.', 'Look at the ending of “quacked.”'], ['We fed the ducks.', 'They got the food. Is it over?'], ['We walked to the pond.', 'Look at the ending of “walked.”']] }],
  lead: 'Next, you find words that are opposites.', tip: 'Look for a time word, such as “now,” “yesterday” or “last night.”' });

// ---------- Opposites ----------
T('opp', {
  title: 'As different as can be', emoji: '🪨', pic: null,
  about: 'Opposites are two words that tell about the same thing from two ends, like “rough” and “smooth.” Your child learns to say what a word means first and then to think of the other end.',
  hook: 'Touch a rock. It may be rough. Touch a window. It is smooth. “Rough” and “smooth” are opposites. They both tell how something feels. But they are as different as they can be.',
  ask: 'Which words in this story are opposites?',
  fig: P('Two Dogs', 'A story', 'Tank is a strong dog. He pulls the sled up the hill. Bean is a weak little puppy. He pulls at my socks.'),
  cap: 'Look for two words that tell about the same thing from two ends.',
  steps: ['Find a word that tells what Tank is like: “strong.” He can pull a sled.', 'Find a word that tells what Bean is like: “weak.” He can only pull a sock.', 'Both words tell how much power a dog has. One has a lot, and one has a little.'],
  ans: '“Strong” and “weak” are opposites.',
  bridge: 'The story showed you what each word means. Say what the next words mean before you choose.',
  watch: [
    w('say what it means first', 'What is the opposite of “clean”: “wash,” “dirty” or “new”?', '“Clean” means that there is no dirt. | You wash something to make it clean. That is not the opposite. | “Dirty” means that there is a lot of dirt.', 'The opposite of “clean” is “dirty.”', 'A word can go with your word and not be its opposite. You wash clothes. But “wash” is not the opposite of “clean.”'),
    w('find the two opposites', 'Which two words in this sentence are opposites? “The short boy sat behind the tall girl.”', 'Look for words that tell about the same thing. | “Short” and “tall” both tell about size. | One is at the low end, and one is at the high end.', '“Short” and “tall” are opposites.', 'A boy and a girl are two kinds of children. Look for two words about the same thing, like size.')],
  turn: [
    { q: 'What is the opposite of “under”?', a: 'over', why: 'A fish swims under a bridge.\nA car drives at the other end: over the bridge.\nSo the opposite of “under” is “over.”\nWhy? Both words tell where something is.', wrong: [['below', 'This means the same as “under.”'], ['bridge', 'You can go under a bridge. But it is a thing.'], ['near', 'This tells how far away something is.']] },
    { q: 'Ana pushes the door. It does not move. She tries the opposite. What does she do?', a: 'She pulls it.', why: 'To push is to move something away from you.\nThe opposite is to move it to you. That is to pull.\nSo Ana pulls the door.\nWhy? Opposites tell about the same thing from two ends.', wrong: [['She kicks it.', 'A kick is a push with your foot.'], ['She knocks on it.', 'That makes a noise. Is it the opposite of “push”?'], ['She paints it.', 'Does that have to do with “push”?']] }],
  lead: 'Next, you find words that go together.', tip: 'First say what the word means. Then think of the other end.' });

// ---------- Words that go together ----------
T('group', {
  title: 'Find the name of the group', emoji: '🧺', pic: null,
  about: 'Words can be put in groups: shirts, socks and caps are all clothes. Your child learns to say what the words have in common and to use that to add a word or to find one that does not belong.',
  hook: 'You clean up your room. Books go on the shelf. Socks go in the drawer. Blocks go in the box. You make groups! You can do the same with words.',
  ask: 'Leo puts his things into two baskets. How did he sort them?',
  fig: t(['Basket 1', 'Basket 2'], ['a ball', 'a cap'], ['a kite', 'a scarf'], ['blocks', 'mittens']),
  cap: 'Look at all the things in one basket. What can you do with them?',
  steps: ['Look at Basket 1: a ball, a kite, blocks. You play with them. They are toys.', 'Look at Basket 2: a cap, a scarf, mittens. You wear them. They are clothes.', 'Test it with a new thing. A jump rope goes in Basket 1. A sweater goes in Basket 2.'],
  ans: 'Leo put his toys in Basket 1 and his clothes in Basket 2.',
  bridge: 'Leo’s baskets each had a name: toys and clothes. Find the name of the next group first.',
  watch: [
    w('which one does not belong?', 'Which word does not belong: “eagle,” “owl,” “plane,” “robin”?', 'They can all fly. So that does not help. | What else are they? An eagle, an owl and a robin are birds. | A plane is a machine.', '“Plane” does not belong. It is not a bird.', 'If all of the words fit, look for a better name for the group.'),
    w('put them in order', 'Put the words in order from small to big: “huge,” “big,” “tiny.”', '“Tiny” is very small. It comes first. | “Big” is next. | “Huge” is very, very big. It comes last.', 'The order is “tiny,” “big,” “huge.”', '')],
  turn: [
    { q: 'Soup, rice and noodles are all things that you eat. Which word can you add?', a: 'cheese', why: 'The name of the group is food.\nYou can eat cheese.\nSo you can add “cheese.”\nWhy? All the words in a group have something in common.', wrong: [['spoon', 'You use it when you eat. But do you eat it?'], ['stove', 'You cook on it. But do you eat it?'], ['cook', 'This is a person or something that you do.']] },
    { q: 'Which word does not belong: “rain boots,” “umbrella,” “raincoat,” “pillow”?', a: 'pillow', why: 'Ask what the other three have in common.\nYou use rain boots, an umbrella and a raincoat when it rains.\nYou put your head on a pillow.\nSo “pillow” does not belong.\nWhy? It does not fit the name of the group.', wrong: [['rain boots', 'When do you need them? Look for two more like that.'], ['umbrella', 'When do you need it? Look for two more like that.'], ['raincoat', 'When do you need it? Look for two more like that.']] }],
  lead: 'Next, you read stories and poems.', tip: 'Ask, “What is the name of the group?” Then test each word.' });
// ---------- Stories and poems ----------
T('story', {
  title: 'Who, where, and what happens', emoji: '🐿️', pic: null,
  about: 'A story has characters (who), a setting (where and when), a problem, and an end. Your child learns to find these parts and to use them to tell the story again.',
  hook: 'Think of a story that you like. Who is in it? Where are they? What goes wrong? How does it end? Ask these four questions. Then you can tell the story to a friend.',
  ask: 'What is Pip’s problem, and what does he do about it?',
  fig: P('Pip and the Big Nut', 'A story', 'Pip the squirrel found a big nut in the park. He pulled it to his tree. But the nut did not fit in the hole!', 'Pip sat down and looked at it. “I know!” he said. He cracked the nut and put the two halves in, one by one.'),
  cap: 'Look for the word “but.” It often shows you the problem.',
  steps: ['Who is in the story? It is Pip, a squirrel. Where is he? He is in the park, at his tree.', 'What goes wrong? Find the word “but.” The nut does not fit in the hole.', 'What does he do? He cracks the nut and puts in one half, and then the other one.'],
  ans: 'Pip’s problem is that the nut is too big for the hole. So he cracks the nut and puts in one half at a time.',
  bridge: 'You found the problem in Pip’s story. Now find out how somebody feels.',
  watch: [
    w('how does she feel?', 'Read this: “Ana held on tight to Mom’s hand. ‘Can you come in with me?’ she asked. It was her first day of school.” How does Ana feel?', 'The story does not name the feeling. So look for clues. | Ana holds on tight. She does not want to go in alone. | It is her first day, and everything is new.', 'Ana feels scared, because it is her first day of school.', 'Look at what somebody says and does. That shows how they feel.'),
    w('who tells the story?', 'Read this: “I ran to the bus. My shoe fell off. ‘Wait for me!’ I called.” Who tells the story?', 'Look for the words “I” and “my.” | The person who lost a shoe says “I.” | It is not the bus driver.', 'The child who runs to the bus tells the story.', '')],
  turn: [
    { q: 'Read this: “Max built a tall tower. His cat walked by. Crash! Max took a breath. Then he built it again.” What is the problem?', a: 'The tower falls down.', why: 'Look for the place where something goes wrong.\nThe cat walks by, and then you read “Crash!”\nMax must build it again.\nSo the problem is that the tower falls down.\nWhy? The problem is the thing that goes wrong.', wrong: [['The cat runs away.', 'The story does not say that. What does “Crash!” tell you?'], ['Max has no blocks.', 'He builds a tall tower. So he has blocks.'], ['Max is tired.', 'He builds the tower again. What did he have to fix?']] },
    { q: 'Read the story about Max and his tower again: “Crash! Max took a breath. Then he built it again.” What can you learn from Max?', a: 'Try again when something goes wrong.', why: 'The tower fell. Max did not yell, and he did not stop.\nHe took a breath and built it again.\nSo you can learn to try again when something goes wrong.\nWhy? The lesson is something that you can use, too.', wrong: [['Cats are bad pets.', 'Max does not get mad at the cat.'], ['Towers must be small so that they never fall down.', 'Does Max stop when his tall tower falls?'], ['Ask a grown-up to build it.', 'Who builds the tower again?']] }],
  lead: 'Next, you read a poem.', tip: 'Ask, “Who? Where? What goes wrong? How does it end?”' },
{ title: 'What a poem shows you', emoji: '☔', pic: null, re: 'poem|rhyme|Moon|wind|talking|trees',
  about: 'A poem has lines and often rhymes. It can make things act like people: “The rain taps at my window.” Your child learns to find the rhymes and to ask what is really going on.',
  hook: 'A poem is like a song without music. It has short lines. The ends of the lines often rhyme. And a poem can play! The rain can tap, and the sun can smile.',
  ask: 'What does the rain really do in this poem?',
  fig: P('Rain at Night', 'A poem', 'The rain comes tapping at the glass,\nit whispers to the thirsty grass.\nUp on the roof, it drums its beat,\nlike a hundred tiny feet.'),
  cap: 'Read the poem out loud. Listen to the ends of the lines.',
  steps: ['Find the rhymes: “glass” and “grass,” “beat” and “feet.”', 'Look at what the rain does in the poem. It taps, it whispers, and it drums.', 'Ask, “Can rain really do that?” No. It falls on the glass, the grass and the roof. It makes soft and loud sounds.'],
  ans: 'The rain falls on the window, the grass and the roof. The poem makes it sound like a person who taps, whispers and drums.',
  bridge: 'In the poem, the rain acted like a person. Look for that in the next lines, too.',
  watch: [
    w('what is really going on?', 'Read this line: “The old stairs groan when I go to bed.” What do the stairs really do?', 'People groan when they are tired. | Stairs cannot be tired. But old stairs make a noise when you step on them. | So “groan” is a word for the noise.', 'The stairs make a noise, because somebody steps on them.', 'A poem can say what a thing sounds like. Do not think that it is alive.'),
    w('who is talking?', 'Read this: “I hang on a hook all summer long. / When it snows, you put me on.” Who is talking?', '“I” does not stand for a child here. | It hangs on a hook in summer. You put it on when it snows. | In the snow, you wear a warm coat.', 'A winter coat is talking.', '')],
  turn: [
    { q: 'Read this: “The sun peeked in and said to me, / ‘Wake up! There’s so much here to see!’” What does the sun really do?', a: 'It shines into the room.', why: 'People peek and talk. The sun cannot.\nIn the morning, light comes in the window.\nSo the sun shines into the room.\nWhy? A poem can make a thing act like a person.', wrong: [['It talks to a child.', 'Can the sun really talk?'], ['It opens the window.', 'The sun has no hands. What comes from the sun?'], ['It goes to sleep.', 'The child must wake up. So what time of day is it?']] },
    { q: 'Read this: “My kite went up, my kite went high. / It said hello to the …” Which word rhymes and makes sense?', a: 'sky', why: 'The word must rhyme with “high.”\n“Sky” sounds the same at the end.\nA kite goes up into the sky. So it makes sense.\nThe word is “sky.”\nWhy? In a poem, a word must fit the sound and the story.', wrong: [['bird', 'It makes sense. But does it rhyme with “high”?'], ['pie', 'It rhymes. But is there a pie up there?'], ['cloud', 'It makes sense. But does it rhyme with “high”?']] }],
  lead: 'Next, you read texts that teach you something.', tip: 'Ask, “Can this thing really do that?” If not, think of what it looks or sounds like.' });

// ---------- Facts and text features ----------
T('info', {
  title: 'Headings help you find things', emoji: '🦋', pic: null,
  about: 'A text with facts often has headings: a few words above each part that tell what it is about. Your child learns to use the headings to find a fact and to say what the whole text is about.',
  hook: 'You want to know what a butterfly drinks. Do you have to read the whole book? No! Look at the headings. There is a heading above each part. It tells you what the part is about.',
  ask: 'Which part tells you what butterflies drink? What is the whole text about?',
  fig: { k: 'paper', t: 'Butterflies', s: 'A text with three parts', paras: ['<b>Four Wings</b> / A butterfly has four wings. The wings have tiny scales in many colors.', '<b>A Long Straw</b> / A butterfly has a tongue like a straw. It drinks sweet juice from flowers.', '<b>Cold Days</b> / Butterflies need warm air to fly. On a cold day, they sit still.'] },
  cap: 'First read only the three headings.',
  steps: ['Read the headings: “Four Wings,” “A Long Straw,” “Cold Days.”', 'You drink with a straw. So look under “A Long Straw.” It says that a butterfly drinks sweet juice from flowers.', 'Now ask what all three parts are about. Each one tells something about butterflies.'],
  ans: 'The part “A Long Straw” tells that butterflies drink sweet juice from flowers. The whole text is about butterflies.',
  bridge: 'The headings helped you find one fact. They also help you with the main topic.',
  watch: [
    w('the main topic', 'A text has these headings: “What Owls Eat,” “Where Owls Live,” “Baby Owls.” What is the main topic?', 'Look for a word that is in every heading: “owls.” | The parts tell about food, homes and babies. | The main topic must fit all three parts.', 'The main topic is owls.', 'One small part is not the main topic. “What owls eat” is only the first part.'),
    w('why did the author write it?', 'A text says, “Brush your teeth two times a day. Brush for two minutes.” Why did the author write it?', 'Is it a story? No. Nobody is in it. | It tells you what to do. | The author wants you to have healthy teeth.', 'The author wrote it to teach you how to take care of your teeth.', '')],
  turn: [
    { q: 'You want to know how big a whale shark is. Which heading do you look for?', a: 'As Long as a Bus', why: 'You want to know the size.\n“As Long as a Bus” tells how long it is.\nSo you look under that heading.\nWhy? A heading tells what its part is about.', wrong: [['What It Eats', 'This part is about food.'], ['Where It Lives', 'This part is about a place.'], ['A Fish, Not a Whale', 'This part tells what kind of animal it is.']] },
    { q: 'Read this: “A goat can climb a steep hill. It has hard feet with soft middles. They hold on to the rocks like rubber shoes.” What is this text about?', a: 'how goats can climb', why: 'The first sentence says that a goat can climb.\nThe next ones tell about its feet and how they hold on.\nSo the text is about how goats can climb.\nWhy? The main topic fits every sentence.', wrong: [['what goats eat', 'Is there a word about food?'], ['how rocks are made', 'The rocks are only the place where the goat climbs.'], ['why people need shoes', 'The shoes are there to compare. What has feet like that?']] }],
  lead: 'Next, you look for reasons and for the meaning of new words.', tip: 'Read the title and the headings first. Then read the parts.' },
{ title: 'Find the fact and the reason', emoji: '🦔', pic: null, re: '^Why|^How|^What (?:do|are|is a)|detail|Where|clue|should',
  about: 'Many questions about a text ask how or why. Your child learns to find the right sentence, to look for the reason next to it, and to guess a new word from the words around it.',
  hook: 'Why does a hedgehog roll up into a ball? A text can tell you. First find the sentence about the ball. Then look at the sentence before it and after it. The reason is often there.',
  ask: 'Why does the hedgehog roll up? What are spines?',
  fig: P('The Hedgehog', 'Facts about a small animal', 'A hedgehog is a small animal. Its back is full of spines. They are hard and sharp, like pins.', 'When a fox comes, the hedgehog rolls up into a ball. Now the fox sees only spines. Ouch! The fox goes away.'),
  cap: 'Find the word “ball.” Then read the sentences next to it.',
  steps: ['Find the sentence about the ball: “When a fox comes, the hedgehog rolls up into a ball.”', 'Read on to find the reason. The fox sees only spines, and it goes away.', 'Look for clues for “spines.” They are on its back, and they are “hard and sharp, like pins.”'],
  ans: 'The hedgehog rolls up to keep safe from the fox. Spines are hard, sharp points on its back.',
  bridge: 'In the text, the reason came right after the fact. Look for it in the next texts, too.',
  watch: [
    w('find the reason', 'Read this: “Ducks put oil on their feathers with their beaks. So the water rolls off, and they stay dry.” Why do ducks put oil on their feathers?', 'Find the sentence about the oil. | Read the next one. It starts with “so.” | “So” shows what the oil does.', 'Ducks put oil on their feathers to stay dry.', 'Words like “so” and “because” show you a reason.'),
    w('a new word', 'Read this: “A kangaroo carries her baby in a pouch. It is like a big pocket on her belly.” What is a pouch?', 'Read the sentence after the new word. | It says, “like a big pocket.” | It also tells where it is: on her belly.', 'A pouch is a big pocket on the belly of a kangaroo.', '')],
  turn: [
    { q: 'Read this: “Bees fly from flower to flower. They bring home a sweet juice and make honey. In winter, there are no flowers. Then the bees eat the honey.” Why do bees make honey?', a: 'to have food in winter', why: 'Find the sentences about honey.\nThe last one says that bees eat the honey in winter.\nThen there are no flowers.\nSo they make it to have food in winter.\nWhy? Two sentences together give you the reason.', wrong: [['to help the flowers', 'Who eats the honey in the text?'], ['to keep the bees warm', 'Do the bees wear the honey or eat it?'], ['to give it to people', 'The text does not tell about people.']] },
    { q: 'Read this: “A beaver has big front teeth. It can gnaw a tree until it falls.” What does “gnaw” mean?', a: 'bite again and again', why: 'The first sentence tells about big teeth.\nThe second one says that the tree falls.\nYou can do that with teeth when you bite again and again.\nSo “gnaw” means “bite again and again.”\nWhy? The words around a new word help you guess it.', wrong: [['climb up fast', 'Would a tree fall because of that?'], ['look at for a long time', 'What does the beaver use? Look at the first sentence.'], ['hide behind', 'Would a tree fall because of that?']] }],
  lead: 'Next, you learn how a fact and an opinion are different.', tip: 'Find the right sentence first. Then read the one before it and the one after it.' });
// ---------- Facts and opinions ----------
T('fo', {
  title: 'Can you check it?', emoji: '🐶', pic: null,
  about: 'A fact can be checked and is the same for everybody: “A dog has four legs.” An opinion is what somebody thinks or feels: “Dogs are the best pets.” Your child learns to ask, “Can I check it?”',
  hook: 'You say, “A dog has four legs.” We can count them. That is a fact. Your friend says, “Dogs are the best pets.” A cat fan may say no! That is an opinion. It is what somebody thinks.',
  ask: 'Which sentences are facts, and which are opinions?',
  fig: P('Our New Dog', 'By Jo', '(1) Our dog is brown.', '(2) She has the cutest face.', '(3) She weighs 20 pounds.', '(4) Walks are more fun than ball games.'),
  cap: 'Ask about each sentence, “Can I check it?”',
  steps: ['Sentence 1: You can look at the dog and see her color. That is a fact.', 'Sentence 2: “The cutest” is what Jo thinks. That is an opinion.', 'Sentence 3: You can put the dog on a scale. That is a fact.', 'Sentence 4: Some kids like ball games more. So that is an opinion.'],
  ans: 'Sentences 1 and 3 are facts. Sentences 2 and 4 are opinions.',
  bridge: 'Some words in Jo’s text showed what Jo thinks, like “cutest.” Look for words like that now.',
  watch: [
    w('look for a feeling word', 'Is this a fact or an opinion? “Peas taste awful.”', 'Can you check it? You can taste peas. But not everybody finds them awful. | “Awful” tells how somebody feels about peas. | Another child may love them.', 'It is an opinion.', 'Words like “best,” “awful,” “fun” and “pretty” often show an opinion.'),
    w('a fact can surprise you', 'Is this a fact or an opinion? “An octopus has three hearts.”', 'It sounds strange. But can you check it? | Yes, you can look it up in a book about the sea. | It is the same for everybody.', 'It is a fact.', 'You may not know a fact yet. Then ask how you can check it.')],
  turn: [
    { q: 'Which sentence is an opinion?', a: 'Snow days are more fun than beach days.', why: 'Ask about each sentence, “Can I check it?”\nYou cannot measure what is more fun.\nSome kids like the beach more.\nSo “Snow days are more fun than beach days” is an opinion.\nWhy? An opinion tells what somebody thinks or feels.', wrong: [['Snow is frozen water.', 'Can you check it? Bring some snow inside.'], ['It snowed for two days last week.', 'Can you check it? Think of a weather report.'], ['A beach has sand or stones.', 'Can you check it? Go and look.']] },
    { q: 'Which sentence is a fact?', a: 'This library closes at 6 o’clock.', why: 'You can read the time on the door.\nIt is the same for everybody.\nSo “This library closes at 6 o’clock” is a fact.\nWhy? You can check a fact.', wrong: [['Everybody should read every day.', '“Should” tells what somebody wants you to do.'], ['The book about bears is boring.', 'Does everybody think so?'], ['Reading is better than TV.', 'Does everybody think so?']] }],
  lead: 'Next, you find out how to give a reason for an opinion.', tip: 'Ask, “Can I check it?” Yes means fact. No means opinion.' },
{ title: 'An opinion needs a reason', emoji: '🏊', pic: null, re: 'reason|because|agree|why|next|missing|blank|order|goes',
  about: 'A good opinion comes with a reason that fits: “I like the pool best, because the water is warm.” Your child learns to find the reason and to choose one that really helps.',
  hook: '“We should go to the pool!” you say. “Why?” asks Dad. Now you need a reason. “Because it is hot today.” That helps! “Because my shoe is blue” does not help at all.',
  ask: 'What does Sam think, and what is his best reason?',
  fig: P('A Note to Mom', 'From Sam', 'Dear Mom,', 'I think we should get a library card. Then we can read a new book each week, and we do not have to pay for it.', 'Love, Sam'),
  cap: 'First find what Sam wants. Then find out why.',
  steps: ['Look for the words “I think.” Sam thinks that they should get a library card.', 'Now look for his reasons. They can read a new book each week, and it costs nothing.', 'Do the reasons fit the card? Yes. Both tell what is good about it.'],
  ans: 'Sam thinks that the family should get a library card. His reason is that they can read a new book each week and do not have to pay.',
  bridge: 'Sam’s reasons fit what he wanted. Check if the next reasons fit, too.',
  watch: [
    w('which reason helps?', 'Mia writes, “Our class should grow a garden.” Which reason helps: “We can eat what we grow” or “My shirt is green”?', 'Ask about each one, “Does this tell why a garden is good?” | We can eat what we grow. Yes, that is good about a garden. | A green shirt has nothing to do with a garden.', '“We can eat what we grow” helps.', 'A true sentence is not always a good reason. Mia’s shirt may be green. But it does not help.'),
    w('find the word “because”', 'Read this: “Fall is the best season, because you can jump into piles of leaves.” What is the reason?', 'Find the opinion: “Fall is the best season.” | Find the word “because.” | Read what comes after it.', 'The reason is that you can jump into piles of leaves.', '')],
  turn: [
    { q: 'Ben writes, “We should have a fish in our classroom.” Which reason helps him most?', a: 'A fish is quiet, so it will not bother us.', why: 'Ben wants a fish in the classroom.\nA good reason tells what is good about that.\nA quiet pet does not bother anybody.\nSo it is “A fish is quiet, so it will not bother us.”\nWhy? A reason must fit the opinion.', wrong: [['Our classroom has a blue door and six windows.', 'Does this tell why a fish is good?'], ['My brother went fishing last summer.', 'Does this tell why a fish in class is good?'], ['A dog can learn many tricks.', 'Which pet does Ben want?']] },
    { q: 'Which word goes in the blank? “I like the bus best, ___ I can sit with my friends.”', a: 'because', why: 'The first part is an opinion.\nThe second part tells why.\nThe word that shows a reason is “because.”\nSo “because” goes in the blank.\nWhy? “Because” links an opinion to its reason.', wrong: [['but', '“But” shows that something is different.'], ['or', '“Or” gives you a choice.'], ['until', '“Until” tells about time.']] }],
  lead: 'Next, you look at capital letters and marks.', tip: 'Ask, “Does this tell why?” If not, it is not a good reason.' });

// ---------- Capitals, end marks and commas ----------
T('caps', {
  title: 'When do you need a big letter?', emoji: '🔠', pic: null,
  about: 'A capital letter starts every sentence. Names, days and months begin with one, too, and the word “I” is always a capital. Your child learns these four places.',
  hook: 'Some letters are big. They are called capital letters. Where do they go? At the start of a sentence. At the start of a name. At the start of a day or a month. And the word “I” is always big.',
  ask: 'Why does each word with a big letter need one?',
  fig: P('A Card for Rosa', 'From a friend', 'Dear Rosa,', 'My party is on Friday. Max and I will make a cake.'),
  cap: 'Look for all the capital letters.',
  steps: ['“My” is the first word of a sentence. “Max” starts a sentence, too.', '“Rosa” and “Max” are names. So they need a big letter.', '“Friday” is a day. Days begin with a capital letter.', '“I” is always a capital letter when it stands for you.'],
  ans: '“My” starts a sentence. “Rosa” and “Max” are names. “Friday” is a day. “I” is always big.',
  bridge: 'In the card, all the capital letters were right. In the next sentence, some are missing.',
  watch: [
    w('find what is missing', 'What is wrong here? “we saw uncle Dan in june.”', 'Look at the first word. “We” starts the sentence. It needs a big W. | “June” is a month. It needs a big J. | “Uncle Dan” is a name. So “Uncle” needs a big U.', 'The right way is “We saw Uncle Dan in June.”', 'The word “saw” is not a name. It stays small.'),
    w('a name or just a word?', 'Which one needs a capital letter: “my teacher” or “mr. lee”?', '“Teacher” is a word for many people. | “Mr. Lee” is the name of one person.', '“Mr. Lee” needs a big M and a big L.', '“Dog” is small, but “Spot” is a name. It begins with a capital.')],
  turn: [
    { q: 'Which sentence is written the right way?', a: 'On Sunday, Ella and I ride our bikes.', why: 'Look at the first word: “On” has a big letter.\n“Sunday” is a day, and “Ella” is a name.\n“I” is big.\nSo it is “On Sunday, Ella and I ride our bikes.”\nWhy? Every word that needs a capital letter has one.', wrong: [['On sunday, Ella and I ride our bikes.', 'Look at the day.'], ['On Sunday, Ella and i ride our bikes.', 'Look at the word for you.'], ['on Sunday, ella and I ride our bikes.', 'Look at the first word and the name.']] },
    { q: 'Which word needs a capital letter? “My cat was born in march last year.”', a: 'march', why: 'Look at each word.\n“My” has a big letter.\n“March” is the name of a month here.\nSo “march” needs a capital letter.\nWhy? Months and days always begin with one.', wrong: [['cat', 'This is a word for many animals. It is not a name.'], ['born', 'This is not a name.'], ['year', 'A year is not a day or a month.']] }],
  lead: 'Next, you choose the mark at the end.', tip: 'First word, names, days, months, and “I”: they all need a capital.' },
{ title: 'The mark at the end', emoji: '❓', pic: null, re: 'end mark|period|question mark|exclamation|asks|asking|telling|ends|mark|telling sentence',
  about: 'A period ends a telling sentence, a question mark ends a question, and an exclamation point shows a strong feeling. Your child learns to read the sentence out loud and to choose the mark.',
  hook: 'Say, “It is raining.” Now say, “Is it raining?” Your voice goes up! Say, “Wow, look at the rain!” Now your voice is loud. The mark at the end shows how to say a sentence.',
  ask: 'Why does each sentence end with its own mark?',
  fig: t(['Sentence', 'Mark'], ['The bus is late today.', '. period'], ['Where is my other shoe?', '? question mark'], ['Watch out for that bee!', '! exclamation point']),
  cap: 'Read each sentence out loud. Then look at its mark.',
  steps: ['“The bus is late today” tells you something. It ends with a period.', '“Where is my other shoe” asks something. It ends with a question mark.', '“Watch out for that bee” is loud. It ends with an exclamation point.'],
  ans: 'The first sentence tells, the second one asks, and the third one shows a strong feeling.',
  bridge: 'You read three kinds of sentences. Now choose the mark yourself.',
  watch: [
    w('choose the mark', 'Which mark goes at the end? “Can we feed the ducks ___”', 'Read it out loud. Somebody wants an answer. | The first word is “can.” Many questions start like that. | A question needs a question mark.', 'It is “Can we feed the ducks?”', 'Words like “who,” “what,” “where,” “can” and “do” often start a question.'),
    w('one sentence or two?', 'Where does the first sentence end? “The ducks are hungry they eat fast”', 'Read it out loud and stop for a breath. | “The ducks are hungry.” That is one whole idea. | “They eat fast.” That is the next one.', 'It is “The ducks are hungry. They eat fast.”', '')],
  turn: [
    { q: 'Which sentence has the right mark at the end?', a: 'What time does the movie start?', why: 'Read each sentence out loud.\n“What time does the movie start” asks something.\nSo it needs a question mark.\nThe right one is “What time does the movie start?”\nWhy? The mark must fit what the sentence does.', wrong: [['Who ate my sandwich.', 'Is it telling or asking?'], ['The movie starts at noon?', 'Is it telling or asking?'], ['When can we go!', 'Is there a question word at the start?']] },
    { q: 'Which mark goes at the end? “My shoes are next to the door ___”', a: 'a period', why: 'Read it out loud.\nThe sentence tells where the shoes are.\nIt does not ask anything.\nSo it needs a period.\nWhy? A period ends a telling sentence.', wrong: [['a question mark', 'Does somebody want an answer?'], ['a comma', 'A comma is never the last mark of a sentence.'], ['no mark', 'Every sentence needs a mark at the end.']] }],
  lead: 'Next, you learn where a comma goes.', tip: 'Does it tell? Use a period. Does it ask? Use a question mark.' },
{ title: 'Commas in a list and in a date', emoji: '🗓️', pic: null, re: 'comma|list|date|series',
  about: 'A comma is a small mark that shows a short stop. Your child learns to use commas between three or more things in a list and between the day and the year in a date.',
  hook: '“I like ham jam and eggs.” What is ham jam? Oh no! Commas help: “I like ham, jam, and eggs.” Now you see three foods. A comma is a small mark. It shows a short stop.',
  ask: 'Where do the commas go in this note, and why?',
  fig: P('Our Trip', 'A note from Lily', 'We went to the lake on July 9, 2026. We took a boat, a net, and a big lunch.'),
  cap: 'Find the three commas.',
  steps: ['Look at the date: “July 9, 2026.” The comma is between the day and the year.', 'Look at the list: “a boat, a net, and a big lunch.” There are three things.', 'There is a comma after each thing but the last one.'],
  ans: 'One comma goes between the day and the year. Two commas go in the list of three things.',
  bridge: 'Lily’s commas were all there. In the next sentences, you put them in.',
  watch: [
    w('a list of three', 'Where do the commas go? “Our flag is red white and blue.”', 'Count the colors: red, white, blue. That is three. | Put a comma after “red” and after “white.” | There is no comma after the last one.', 'It is “Our flag is red, white, and blue.”', 'Two things do not need a comma: “red and blue.”'),
    w('a date', 'Where does the comma go? “April 22 2027”', 'Find the day: 22. Find the year: 2027. | Put the comma between them.', 'It is “April 22, 2027.”', 'Do not put a comma between the month and the day.')],
  turn: [
    { q: 'Which sentence has the commas in the right places?', a: 'We saw a fox, a deer, and an owl.', why: 'Count the animals: a fox, a deer, an owl. That is three.\nPut a comma after “fox” and after “deer.”\nSo it is “We saw a fox, a deer, and an owl.”\nWhy? Commas keep the things in a list apart.', wrong: [['We saw, a fox a deer and an owl.', 'The list starts with “a fox.” Put the commas inside the list.'], ['We saw a fox a deer, and, an owl.', 'Look at “a fox a deer.” What is missing?'], ['We, saw a fox, a deer and an owl.', 'Do you stop after “We”?']] },
    { q: 'Grandma was born on this day. Which date is written the right way?', a: 'August 12, 1961', why: 'Find the day: 12. Find the year: 1961.\nThe comma goes between them.\nSo it is “August 12, 1961.”\nWhy? The comma keeps the two numbers apart.', wrong: [['August, 12 1961', 'The comma is in the wrong place. Which two numbers must it keep apart?'], ['August 12 1961,', 'The comma does not go at the end.'], ['August 1,2 1961', 'The day is twelve. Keep it in one piece.']] }],
  lead: 'Next, you find out what kinds of words there are.', tip: 'Three or more things? Put a comma after each one but the last.' });

// ---------- Nouns, pronouns and verbs ----------
T('gram', {
  title: 'Words that name, words that stand in', emoji: '👧', pic: null,
  about: 'A noun names a person, a place, a thing or an animal. A pronoun, such as “she,” “it” or “them,” takes the place of a noun. Your child learns to find the noun that a pronoun stands for.',
  hook: '“Zoe has a hat. Zoe likes the hat. Zoe wears the hat.” That sounds funny! Say, “Zoe has a hat. She likes it.” “Zoe” and “hat” are names for a person and a thing. They are nouns. “She” and “it” take their place. They are pronouns.',
  ask: 'What do the words “he,” “it” and “they” stand for?',
  fig: P('Grandpa’s Truck', 'A story', 'Grandpa has an old truck. He washes it every Sunday. Kim and Joe help. They love the bubbles.'),
  cap: 'Look at the words “he,” “it” and “they.”',
  steps: ['Find “He.” Look at the sentence before it. It is about Grandpa. So “he” stands for Grandpa.', 'Find “it.” What does he wash? It is the truck.', 'Find “They.” That is more than one. “They” stands for Kim and Joe.'],
  ans: '“He” stands for Grandpa, “it” stands for the truck, and “they” stands for Kim and Joe.',
  bridge: 'In the story, you went from the pronoun back to the noun. Now go the other way.',
  watch: [
    w('choose the pronoun', 'Which word can take the place of “my sister”? “My sister plays the drums.”', 'One girl is “she.” | Put the word in and read the sentence: “She plays the drums.” | It sounds right.', '“She” can take the place of “my sister.”', 'Two or more people are “they.”'),
    w('“she” or “her”?', 'Which word fits? “Dad gave ___ a book.” Is it “she” or “her”?', 'Who gives the book? Dad does. | The girl gets it. She does not do it. | Say both: “Dad gave her a book” sounds right.', '“Dad gave her a book.”', '“She” does something. “Her” gets something.')],
  turn: [
    { q: 'Which word is a noun in this sentence? “The little kitten sleeps.”', a: 'kitten', why: 'A noun names a person, a place, a thing or an animal.\nA kitten is an animal.\nSo “kitten” is the noun.\nWhy? The other words tell what it is like or what it does.', wrong: [['little', 'This word tells what the kitten is like.'], ['sleeps', 'This word tells what the kitten does.'], ['the', 'This small word comes before a noun.']] },
    { q: 'Which word can take the place of “the boys”? “Mom waves to the boys.”', a: 'them', why: '“The boys” are more than one.\nMom waves. The boys do not do it.\nSay it: “Mom waves to them.”\nSo the word is “them.”\nWhy? After “to,” you say “them,” not “they.”', wrong: [['they', 'Say it: “Mom waves to they.” Does that sound right?'], ['him', 'This word is for one boy.'], ['it', 'This word is for one thing or one animal.']] }],
  lead: 'Next, you look at words for things that people do.', tip: 'Put the pronoun in and read the sentence out loud.' },
{ title: 'Action words that fit', emoji: '🏃', pic: null, re: 'verb|action|sentence is right|sounds right|right way|Yesterday|tomorrow|fits|___|complete',
  about: 'A verb tells what somebody does. It changes with the person and the time: “one duck quacks,” “two ducks quack,” “yesterday they quacked.” Your child learns to make the verb fit.',
  hook: 'Run, eat, sing, jump. These words tell what you do. They are verbs. One dog runs. Two dogs run. Yesterday, the dogs ran. Look how the verb changes!',
  ask: 'Why does the verb “swim” look different in each row?',
  fig: t(['Who and when', 'The sentence'], ['one duck, every day', 'The duck swims in the pond.'], ['two ducks, every day', 'The ducks swim in the pond.'], ['yesterday', 'The ducks swam in the pond.']),
  cap: 'Look at the action word in each row.',
  steps: ['One duck: the verb ends in s. “The duck swims.”', 'Two ducks: the s is on “ducks.” The verb has no s. “The ducks swim.”', 'Yesterday is over. So the verb changes to “swam.”'],
  ans: 'The verb changes with who does it and when. One duck swims, two ducks swim, and yesterday they swam.',
  bridge: 'In the table, you saw one duck and two ducks. Count who does it in the next sentence, too.',
  watch: [
    w('one or more than one?', 'Which word fits? “My brother ___ his milk.” Is it “drink” or “drinks”?', 'Who does it? One brother. | For one, the verb ends in s. | Say it: “My brother drinks his milk.”', '“My brother drinks his milk.”', 'With “I” and “you,” there is no s: “I drink,” “you drink.”'),
    w('when does it happen?', 'Which word fits? “Yesterday, I ___ a letter.” Is it “write” or “wrote”?', 'Look for the time: “yesterday.” That is over. | “Write” is for now. | “Wrote” is for a time that is over.', '“Yesterday, I wrote a letter.”', 'Some verbs do not get -ed. We do not say “writed.”')],
  turn: [
    { q: 'Which sentence is right?', a: 'The girls play tag.', why: 'Count who does it.\n“The girls” are more than one. So the verb has no s.\nThe right sentence is “The girls play tag.”\nWhy? The verb must fit the person or thing that does it.', wrong: [['The girls plays tag.', 'How many girls are there?'], ['The girl play tag.', 'How many girls are there?'], ['The girl playing tag.', 'The ending -ing needs a helper, like “is.”']] },
    { q: 'Which word goes in the blank? “Tomorrow, we ___ a snowman.”', a: 'will build', why: 'Look for the time: “tomorrow.”\nIt has not come yet.\nFor that, we say “will” before the verb.\nSo it is “will build.”\nWhy? “Will” shows that something happens later.', wrong: [['built', 'This is for a time that is over.'], ['builds', 'This is for one person and for every day.'], ['building', 'This word needs a helper.']] }],
  lead: 'This is the last lesson. Now try the practice questions.', tip: 'Ask, “Who does it?” and “When?” Then choose the verb.' });
}
