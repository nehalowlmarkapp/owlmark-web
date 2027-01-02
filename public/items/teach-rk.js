/* Grade K reading lessons, rewritten the way an experienced teacher explains (Nehal, 2026-12-31). Topic by topic, as in teach-s5.js:
   three pages (the idea, watch me, your turn), a short text first, full-sentence answers, and a note on each wrong choice. Loaded after the older reading lessons. Holds no questions.
   All stories, poems and texts are our own. Facts that are not general textbook knowledge are listed with their source beside the topic. */
{
const L = window.OWL_LESSONS.RK;
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-rk: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-rk: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });
const t = (h, ...rows) => ({ k: 'tbl', h, rows }), P = (title, s, ...paras) => ({ k: 'paper', t: title, s, paras: paras.map(x => x.replace(/\n/g, ' / ')) });

// ---------- Rhyming words ----------
T('rhyme', {
  title: 'Words that end the same way', emoji: '🐟', pic: null,
  about: 'Two words rhyme when they sound the same at the end, like “fish” and “dish.” Your child learns to listen to the end of a word and not to the start.',
  hook: 'Say “fish.” Now say “dish.” The start is different. The end is the same. These words rhyme! You hear rhymes in songs.',
  ask: 'Which two pictures rhyme?',
  fig: t(['Number', 'Picture'], ['1', '⭐ star'], ['2', '🌸 flower'], ['3', '🚗 car']),
  cap: 'Say the name of each picture. Listen to the end.',
  steps: ['Say each name slowly: “star,” “flower,” “car.”', '“Flower” has a different sound at the end.', 'Say “star” and “car.” They sound the same at the end.'],
  ans: 'Pictures 1 and 3 rhyme. “Star” and “car” sound the same at the end.',
  bridge: 'With the pictures, you listened to the end. Do it again with these words.',
  watch: [
    w('listen to the end', 'Which word rhymes with “moon”: “man,” “spoon” or “mouse”?', 'Say “moon.” Listen to the end. | “Man” and “mouse” start like “moon.” But the end is different. | Say “spoon.” It sounds like “moon” at the end.', '“Spoon” rhymes with “moon.”', 'Do not listen to the start. A rhyme is at the end.'),
    w('make a rhyme', 'Make a word that rhymes with “hop.” Start like “pig.”', 'Say “hop.” Take the first sound away. | “Pig” starts with the sound of p. | Put that sound at the start.', 'The new word is “pop.” It rhymes with “hop.”', '')],
  turn: [
    { q: 'Which word rhymes with “nose”?', a: 'toes', why: 'Say “nose.” Listen to the end.\nSay “toes.” The end is the same.\nSo “toes” rhymes with “nose.”\nWhy? Words rhyme when they sound the same at the end.', wrong: [['neck', 'It starts like “nose.” Listen to the end.'], ['ear', 'It is on your head, too. But does it rhyme?'], ['nine', 'It starts like “nose.” Listen to the end.']] },
    { q: 'Which word rhymes with “sheep”?', a: 'sleep', why: 'Say “sheep.” Listen to the end.\nSay “sleep.” The end is the same.\nSo “sleep” rhymes with “sheep.”\nWhy? The start can be different. The end must be the same.', wrong: [['ship', 'You are close. Say the middle of each word.'], ['lamb', 'A lamb is a baby sheep. But does it rhyme?'], ['sheet', 'You are close. Say the very last sound.']] }],
  lead: 'A rhyme can help you guess a word. See how!', tip: 'Say the words out loud. Your ears find the rhyme.' },
{ title: 'Rhymes in poems and riddles', emoji: '🐻', pic: null, re: 'poem|not rhyme|both|inish|ends the rhyme|Fix|I rhyme|two words|sentence|How many|Who|game|right\\?',
  about: 'In a poem or a riddle, the missing word must do two things. It must rhyme, and it must make sense. Your child learns to check both.',
  hook: '“Look at the bear! It sits in my …” Did you say “chair”? The word “bear” helped you. “Bear” and “chair” rhyme.',
  ask: 'Which word ends the poem: “tree,” “sky” or “air”?',
  fig: P('My Kite', 'A poem', 'My kite is up.\nIt is so high!\nIt looks very small\nup in the …'),
  cap: 'Listen to the poem. The last word is missing.',
  steps: ['The last word must rhyme with “high.”', '“Tree” and “air” do not rhyme with “high.”', 'Say “high” and “sky.” They sound the same at the end.'],
  ans: '“Sky” ends the poem. It rhymes with “high,” and it makes sense.',
  bridge: 'A rhyme helped you end the poem. Now it helps you with a riddle.',
  watch: [
    w('a riddle', 'I rhyme with “clock.” You wear me in a shoe. What am I?', 'What can you wear in a shoe? You can wear a sock. | Say “clock” and “sock.” | They sound the same at the end.', 'It is a sock. “Sock” rhymes with “clock.”', 'Check both things. Does it rhyme? Does it make sense?'),
    w('which one does not rhyme?', 'Which word does not rhyme with the others: “hill,” “pill,” “ball” or “mill”?', 'Say all the words. Listen to the end. | “Hill,” “pill” and “mill” sound the same at the end. | “Ball” does not sound like them.', '“Ball” does not rhyme with the others.', '')],
  turn: [
    { q: 'Which word ends the rhyme? “Look at the goat. It sits in a …”', a: 'boat', why: 'The word must rhyme with “goat.”\nSay “goat” and “boat.” The end is the same.\nA goat can sit in a boat. It is a funny picture!\nSo the word is “boat.”\nWhy? The word must rhyme, and it must make sense.', wrong: [['barn', 'It makes sense. But does it rhyme with “goat”?'], ['gate', 'It starts like “goat.” Listen to the end.'], ['tub', 'It makes sense. But does it rhyme with “goat”?']] },
    { q: 'Which two words rhyme?', a: 'wall and ball', why: 'Say the two words in each pair.\n“Wall” and “ball” sound the same at the end.\nSo “wall” and “ball” rhyme.\nWhy? A rhyme is at the end of the words.', wrong: [['ball and bell', 'They start the same. Listen to the middle, too.'], ['ball and bat', 'You play with both. But do they rhyme?'], ['wall and wet', 'They start the same. Listen to the end.']] }],
  lead: 'Next, you listen to each sound in a word.', tip: 'Say the poem out loud. Then try each word at the end.' });

// ---------- Beginning, middle and ending sounds ----------
T('sounds', {
  title: 'The first sound and the last sound', emoji: '🐻', pic: null,
  about: 'A short word has a first sound, a middle sound and a last sound. Your child starts with the first and the last one, because they are easier to hear.',
  hook: 'Say “bear.” Your lips are closed at the start. That is the first sound! Each word has a first sound. It has a last sound, too.',
  ask: 'Which word starts with the same sound as “bear”?',
  fig: t(['Number', 'Picture'], ['1', '🦁 lion'], ['2', '🍌 banana'], ['3', '🐢 turtle']),
  cap: 'Say each name. What does your mouth do first?',
  steps: ['Say “bear.” First, your lips are closed.', 'Say “lion” and “turtle.” Your lips are open at the start.', 'Say “banana.” Your lips are closed first, as in “bear.”'],
  ans: 'Number 2 is right. “Banana” starts with the same sound as “bear.”',
  bridge: 'You found a word by its first sound. Now listen to the last sound.',
  watch: [
    w('the last sound', 'Which word ends with the same sound as “book”: “bed,” “duck” or “boat”?', 'Say “book” slowly. Listen to the very end. | “Bed” and “boat” start like “book.” But the end is different. | Say “duck.” It ends like “book.”', '“Duck” ends with the same sound as “book.”', 'Listen to the question. Is it about the first sound or the last one?'),
    w('a different start', 'Which word starts with a different sound: “soup,” “sand,” “milk” or “seven”?', 'Say all the words. Listen to the start. | “Soup,” “sand” and “seven” start with the sound of s. | “Milk” starts with the sound of m.', '“Milk” starts with a different sound.', '')],
  turn: [
    { q: 'Which word begins with the same sound as “goat”?', a: 'gift', why: 'Say “goat.” Listen to the start.\nSay “gift.” It starts the same way.\nSo “gift” begins with the same sound as “goat.”\nWhy? The first sound is the one you say first.', wrong: [['boat', 'It rhymes with “goat.” Listen to the start.'], ['cow', 'It lives on a farm, too. But how does it start?'], ['hat', 'It ends like “goat.” Listen to the start.']] },
    { q: 'Which word ends with the same sound as “drum”?', a: 'team', why: 'Say “drum.” Your lips are closed at the end.\nSay “team.” Your lips are closed at the end, too.\nSo “team” ends with the same sound as “drum.”\nWhy? The last sound is the one you say last.', wrong: [['drop', 'It starts like “drum.” Listen to the end.'], ['dog', 'It starts like “drum.” Listen to the end.'], ['sun', 'You are close. But are your lips closed at the end?']] }],
  lead: 'Next, you listen to the middle of a word.', tip: 'Look in a mirror. See what your mouth does first and last.' },
{ title: 'The sound in the middle', emoji: '🎩', pic: null, re: 'middle|ends with the same sound as it|two words have|sound of the word before',
  about: 'The middle sound is the hardest one to hear. Your child learns to say a word very slowly and to compare words that differ only in the middle.',
  hook: 'Say “hat.” Now say “hot.” The first sound is the same. The last sound is the same. But the middle is different! Can you hear it?',
  ask: 'Which word has the same middle sound as “bus”?',
  fig: t(['Number', 'Picture'], ['1', '🛏️ bed'], ['2', '🥤 cup'], ['3', '📦 box']),
  cap: 'Say each word very slowly. Listen to the middle.',
  steps: ['Say “bus” very slowly. Listen to the middle.', '“Bed” and “box” start like “bus.” But the middle is different.', 'Say “cup.” The middle is the same as in “bus.”'],
  ans: 'Number 2 is right. “Cup” has the same middle sound as “bus.”',
  bridge: 'You listened to the middle of “bus.” Listen to the middle again here.',
  watch: [
    w('what is different?', 'Say “pet” and “pot.” Which sound is different: the first, the middle or the last?', 'Both words start with the sound of p. | Both words end with the sound of t. | Only the sound in the middle is different.', 'The middle sound is different.', 'Say the words slowly. It is easy to miss the middle.'),
    w('build the word', 'Find a word. It starts like “run.” It ends like “dog.” The middle is like “cup.”', '“Run” starts with the sound of r. | “Dog” ends with the sound of g. | Put the middle of “cup” between them.', 'The word is “rug.”', '')],
  turn: [
    { q: 'Which word has the same middle sound as “net”?', a: 'leg', why: 'Say “net” slowly. Listen to the middle.\nSay “leg” slowly. The middle is the same.\nSo “leg” has the same middle sound as “net.”\nWhy? The first and the last sounds can be different.', wrong: [['nut', 'It starts and ends like “net.” Listen to the middle.'], ['nap', 'It starts like “net.” Listen to the middle.'], ['cat', 'It ends like “net.” Listen to the middle.']] },
    { q: 'Which two words have the same middle sound?', a: 'pig and lid', why: 'Say the two words in each pair slowly.\n“Pig” and “lid” have the same sound in the middle.\nSo the two words are “pig” and “lid.”\nWhy? You only listen to the middle here.', wrong: [['pig and pan', 'They start the same. Listen to the middle.'], ['lid and bed', 'They end the same. Listen to the middle.'], ['hot and hit', 'They start and end the same. Listen to the middle.']] }],
  lead: 'Next, you clap the parts of a long word.', tip: 'Say the word like a turtle: very, very slowly.' });

// ---------- Clapping word parts ----------
T('parts', {
  title: 'Clap the parts', emoji: '🍪', pic: null,
  about: 'Words have parts that you can clap. “Cookie” has two: cook-ie. A part like this is called a syllable. Your child learns to clap a word and to count the claps.',
  hook: 'Say “cookie” and clap: cook-ie. You clap two times! Each clap is one part of the word. Some words have one part. Some have many.',
  ask: 'Which animal name has the most parts?',
  fig: t(['Animal', 'Clap it'], ['🐻 bear', 'bear'], ['🐒 monkey', 'mon - key'], ['🐊 crocodile', 'croc - o - dile']),
  cap: 'Say each name. Clap one time for each part.',
  steps: ['Say “bear” and clap. That is 1 clap.', 'Say “monkey” and clap: mon-key. That is 2 claps.', 'Say “crocodile” and clap: croc-o-dile. That is 3 claps.'],
  ans: '“Crocodile” has the most parts. It has 3 parts.',
  bridge: 'You clapped the names of animals. Now clap other words.',
  watch: [
    w('count the claps', 'How many parts are in “window”?', 'Say it slowly: win-dow. | Clap one time for each part. | Count your claps: 1, 2.', '“Window” has 2 parts.', 'Do not clap for each letter. Clap for each part that you hear.'),
    w('clap the names', 'Which two names have the same number of parts: “Ben,” “Lucas” or “Maya”?', 'Clap “Ben.” That is 1 clap. | Clap “Lucas”: Lu-cas. That is 2 claps. | Clap “Maya”: Ma-ya. That is 2 claps, too.', '“Lucas” and “Maya” have the same number. They have 2 parts each.', '')],
  turn: [
    { q: 'How many parts do you hear in “umbrella”?', a: '3', why: 'Say it slowly and clap: um-brel-la.\nCount your claps: 1, 2, 3.\nSo “umbrella” has 3 parts.\nWhy? Each clap is one part of the word.', wrong: [['1', 'Say it slowly. You can clap more than one time.'], ['2', 'You are close. Do not forget the middle part.'], ['4', 'That is one clap too many. Try again.']] },
    { q: 'Which word has just one part?', a: 'shoe', why: 'Clap each word.\nYou clap one time for “shoe.”\nSo “shoe” has just one part.\nWhy? You count the claps that you need.', wrong: [['sandal', 'Clap it: san-dal. How many claps do you need?'], ['slipper', 'Clap it: slip-per. How many claps do you need?'], ['sneaker', 'Clap it: sneak-er. How many claps do you need?']] }],
  lead: 'You can take words apart. Can you put them together?', tip: 'Put your hand under your chin. It goes down for each part.' },
{ title: 'Put the parts together', emoji: '⛄', pic: null, re: 'ogether|ake away|away|robot|two little|cuts|Say pancake|Say cowboy',
  about: 'Your child hears the parts of a word and says the whole word. Then your child takes one part away or puts a new one in. This helps later with reading long words.',
  hook: 'Say “snow.” Now say “man.” Say them fast: “snowman”! Two small words can make one big word.',
  ask: 'Which big word do you get in each row?',
  fig: t(['First part', 'Second part'], ['🔥 fire', '🪰 fly'], ['🦷 tooth', '🖌️ brush'], ['🌧️ rain', '💧 drop']),
  cap: 'Say the two parts. Then say them fast.',
  steps: ['Say “fire” and “fly.” Say them fast: “firefly.”', 'Say “tooth” and “brush.” Say them fast: “toothbrush.”', 'Say “rain” and “drop.” Say them fast: “raindrop.”'],
  ans: 'You get three big words: “firefly,” “toothbrush” and “raindrop.”',
  bridge: 'You put small words together. You can do it with other parts, too.',
  watch: [
    w('talk like a robot', 'A robot says, “Pen … guin.” Which animal is it?', 'The first part is “pen.” | The second part is “guin.” | Say the two parts fast, with no stop.', 'The animal is a penguin.', 'Keep the parts in order. Start with the first one.'),
    w('take a part away', 'Say “bedtime.” Now say it without “bed.” What is left?', '“Bedtime” has two parts: “bed” and “time.” | Take “bed” away. | Say the part that you still have.', '“Time” is left.', '')],
  turn: [
    { q: 'Put the parts together: “zip … per.” Which word do you hear?', a: 'zipper', why: 'The first part is “zip.”\nThe second part is “per.”\nSay them fast: “zipper.”\nSo the word is “zipper.”\nWhy? You use both parts, and you keep them in order.', wrong: [['zip', 'That is just the first part.'], ['paper', 'It ends like the word. How does the word start?'], ['slipper', 'It rhymes with the word. How does the word start?']] },
    { q: 'Say “football.” Take “foot” away. Put in “basket.” Which word do you get?', a: 'basketball', why: '“Football” has two parts: “foot” and “ball.”\nTake “foot” away. “Ball” is left.\nPut “basket” in front of “ball.”\nSo you get “basketball.”\nWhy? You change one part and keep the other one.', wrong: [['basket', 'You forgot the part that was left.'], ['baseball', 'You are close. Which part do you put in?'], ['football', 'This is the word that you started with.']] }],
  lead: 'Next, you look at letters.', tip: 'Say the first part. Say the next part. Then say them fast.' });

// ---------- Letters and their sounds ----------
T('letters', {
  title: 'Each letter has a sound', emoji: '🌙', pic: null,
  about: 'A letter has a name and a sound. Your child learns to hear the first or the last sound of a word and to choose the letter for it.',
  hook: 'Look at this letter: m. It has a name. It has a sound, too. You hear the sound at the start of “moon.”',
  ask: 'Which letter makes the first sound in “fan”?',
  fig: t(['Letter', 'A word with this letter'], ['t', '🐢 turtle'], ['f', '🐟 fish'], ['l', '🦁 lion']),
  cap: 'Say the word in each row. Listen to the first sound.',
  steps: ['Say “fan” slowly. Listen to the first sound.', 'Say “turtle” and “lion.” They do not start like “fan.”', 'Say “fish.” It starts like “fan.” Its first letter is f.'],
  ans: 'The letter f makes the first sound in “fan.”',
  bridge: 'You found the first letter. Now find the last letter of a word.',
  watch: [
    w('the last sound', 'Which letter makes the last sound in “bag”: b, d or g?', 'The letter b makes the first sound. You need the last one. | Say “bag” slowly. Listen to the end. | It is the sound at the start of “goat.”', 'The letter g makes the last sound in “bag.”', 'Listen to the question. Is it about the first sound or the last one?'),
    w('a letter is missing', 'Jo wants to write “run.” Jo has r and u. Which letter is missing?', 'Say “run” slowly. | Jo has the first sound and the middle sound. | The last sound is like the start of “nose.”', 'The letter n is missing.', '')],
  turn: [
    { q: 'Which letter makes the first sound in “kite”?', a: 'k', why: 'Say “kite” slowly.\nThe first sound is like the start of “king.”\nSo the letter k makes the first sound.\nWhy? The first letter goes with the first sound.', wrong: [['t', 'You hear it in “kite.” But does it come first?'], ['g', 'You are close. Say “goat” and “kite.”'], ['h', 'Say “hat” and “kite.” Do they start the same?']] },
    { q: 'Which letter makes the last sound in “bird”?', a: 'd', why: 'Say “bird” slowly. Listen to the end.\nThe last sound is like the start of “dog.”\nSo the letter d makes the last sound.\nWhy? The last letter goes with the last sound here.', wrong: [['b', 'It comes first. You need the last sound.'], ['t', 'You are close. Say “bird” and “hat.”'], ['m', 'Your lips close for m. Do they close at the end?']] }],
  lead: 'Next, you look at big letters and small letters.', tip: 'Think of a word for each letter, like “moon” for m.' },
{ title: 'Big letters and small letters', emoji: '🔠', pic: null, re: 'apital|big letter|Big|small letter|not a word|looks|turn|Turn|two times|in both|is in |lowercase|group',
  about: 'Each letter has a big form, called a capital, and a small form. Some pairs look alike, and some do not. Your child learns to match them and to keep b and d apart.',
  hook: 'Each letter has a big form and a small form. Look at A and a. They look different. But they are the same letter! A big letter is also called a capital letter.',
  ask: 'Which letters look almost the same, big and small?',
  fig: t(['Big', 'Small'], ['C', 'c'], ['G', 'g'], ['O', 'o'], ['E', 'e']),
  cap: 'Look at the big letter and the small letter in each row.',
  steps: ['Look at C and c. They have the same shape.', 'Look at O and o. They have the same shape, too.', 'Look at the other two rows. The small letter has a new shape.'],
  ans: 'The letters C and O look almost the same, big and small.',
  bridge: 'You looked at the shape of each letter. Some letters are easy to mix up.',
  watch: [
    w('b or d?', 'You write a letter. First you make the tall line. Then you make the round part on the right. Is it b or d?', 'Write it in the air. Start with the tall line. | The round part comes after the line. | That is the first letter in “bat.”', 'It is the letter b.', 'In d, the round part comes before the line.'),
    w('a letter or a word?', 'Which one is a word: k, m or go?', 'Look at k. It is just one letter. | Look at m. It is just one letter, too. | Look at “go.” It has two letters, and it means something.', '“Go” is a word.', '')],
  turn: [
    { q: 'Which is the small letter for N?', a: 'n', why: 'Say the name of the big letter: N.\nLook for the small letter with the same name.\nIt has one line and one bump: n.\nSo the small letter is n.\nWhy? A big letter and its small letter have the same name.', wrong: [['m', 'Count the bumps. This letter has two.'], ['u', 'It is open at the top. Turn it around.'], ['h', 'It has a tall line.']] },
    { q: 'Which word starts with a big letter?', a: 'Ben', why: 'Look at the first letter of each word.\n“Ben” starts with a big B.\nSo the word is “Ben.”\nWhy? A big letter is taller, and it often has a new shape.', wrong: [['bed', 'This is a small b.'], ['baG', 'There is a big letter. But it comes last.'], ['bUs', 'There is a big letter. But it is in the middle.']] }],
  lead: 'Next, you read words all by yourself.', tip: 'Point to big and small letters in a book.' });

// ---------- Reading short words ----------
T('words', {
  title: 'Say the sounds and read the word', emoji: '🐔', pic: null,
  about: 'To read a short word, your child says the sound of each letter and then says the sounds fast. It is important to look at every letter and not to guess from the first one.',
  hook: 'You can read a new word! The letters are h, e, n. Say the sound of each one. Now say the sounds fast. It is “hen”!',
  ask: 'Which picture goes with the word “bed”?',
  fig: t(['Number', 'Picture'], ['1', '🦇'], ['2', '📦'], ['3', '🛏️']),
  cap: 'Read the word first. Then look at the pictures.',
  steps: ['The letters are b, e, d. Say the sound of each one.', 'Now say the sounds fast: “bed.”', 'Picture 1 is a bat. Picture 2 is a box. Picture 3 is a bed.'],
  ans: 'Picture 3 goes with the word “bed.”',
  bridge: 'You said the sounds in “bed.” Now read some more words this way.',
  watch: [
    w('say it slowly, say it fast', 'Read this word: mud. What is it?', 'The letters are m, u, d. Say the sound of each one. | Now say the sounds fast. | Think of wet dirt after the rain.', 'The word is “mud.”', 'Look at each letter. Do not guess from the first one.'),
    w('look at the middle', 'Look at these words: tap, top, tip. Which one is “top”?', 'All three words start with t. | All three words end with p. | So look at the middle. You need the o.', 'The word with an o in the middle is “top.”', '')],
  turn: [
    { q: 'Read this word: leg. Which picture goes with it?', a: '🦵', why: 'The letters are l, e, g. Say the sound of each one.\nSay the sounds fast: “leg.”\nSo you choose the picture of the leg.\nWhy? The letters tell you the sounds of the word.', wrong: [['🪵', 'This is a log. Look at the middle letter.'], ['🥚', 'This is an egg. Look at the first letter.'], ['🐶', 'This is a dog. Look at the first letter.']] },
    { q: 'Read the words. Which thing can you wear?', a: 'hat', why: 'The letters are h, a, t. They say “hat.”\nYou can wear a hat on your head.\nSo the word is “hat.”\nWhy? One letter in the middle can change the word.', wrong: [['hot', 'This word has an o. It tells how the sun feels.'], ['hit', 'This word has an i. You can hit a ball.'], ['ham', 'Look at the last letter. You can eat this.']] }],
  lead: 'Next, you read a sentence by yourself.', tip: 'Put your finger under each letter and say its sound.' },
{ title: 'Read a sentence', emoji: '📖', pic: null, re: 'Read this:|by yourself|sentence|Read these words',
  about: 'Now your child reads two or three short sentences and answers a question about them. Your child learns to go back to the words to find the answer.',
  hook: 'You can read words. Now you can read a sentence! Read each word. Then ask, “What does it tell me?”',
  ask: 'Where is Tab the cat?',
  fig: P('Tab the Cat', 'A story', 'Tab has a red bed. But Tab is not in bed. Tab is on the rug.'),
  cap: 'Put your finger under each word and read.',
  steps: ['The question asks where Tab is.', 'Tab has a bed. But the story says, “Tab is not in bed.”', 'Read the last sentence again: “Tab is on the rug.”'],
  ans: 'Tab the cat is on the rug.',
  bridge: 'In the story about Tab, you read all the sentences. Do it again here.',
  watch: [
    w('what is it?', 'Read this: “It is big. It can run. You can sit on it.” Is it a bug, a bed or a horse?', 'A bug is not big. | A bed is big. You can sit on it. But it cannot run. | A horse is big. It can run, and you can sit on it.', 'It is a horse.', 'One sentence is not enough. Check all three.'),
    w('what comes next?', 'Read this: “Dad has a mop. The dog ran in with mud on its legs.” What will Dad do?', 'You clean with a mop. | The dog has mud on its legs. Now there is mud in the house. | So Dad has to clean.', 'Dad will clean up the mud with the mop.', '')],
  turn: [
    { q: 'Read this: “The pup is in the tub. It is wet.” Why is the pup wet?', a: 'It is in the tub.', why: 'Read the first sentence again.\nIt says, “The pup is in the tub.”\nThere is water in a tub.\nSo the pup is wet because it is in the tub.\nWhy? One sentence can help you with the next one.', wrong: [['It is in the rain.', 'Does the story tell about rain?'], ['It is in the mud.', 'Read the first sentence again. Where is the pup?'], ['It is in bed.', 'Is a bed wet? Read the first sentence again.']] },
    { q: 'Read this: “A bug is on the leg of the dog. The dog cannot see it.” Where is the bug?', a: 'on a leg', why: 'Read the first sentence again.\nIt says, “A bug is on the leg of the dog.”\nSo the bug is on a leg.\nWhy? You look at each letter. “Leg” and “log” are almost the same.', wrong: [['on a log', 'You are close. Look at the middle letter.'], ['in a bed', 'Is there a bed in the sentence?'], ['in a bag', 'Is there a bag in the sentence?']] }],
  lead: 'Next, you count the sounds in a word.', tip: 'Read it one more time. Then answer the question.' });

// ---------- Counting and changing sounds ----------
T('snd', {
  title: 'How many sounds are there?', emoji: '🐝', pic: null,
  about: 'Your child says a word slowly and puts up one finger for each sound. Letters do not count here: “sheep” has five letters but only three sounds.',
  hook: 'Say “bee” very slowly. First, your lips are closed. Then you hear the long e. Put up a finger for each sound. You see two fingers!',
  ask: 'How many sounds are in each word?',
  fig: t(['Word', 'Say it slowly'], ['🐝 bee', 'b … ee'], ['🐔 hen', 'h … e … n'], ['🐑 sheep', 'sh … ee … p']),
  cap: 'Say each word slowly. Put up one finger for each sound.',
  steps: ['Say “bee” slowly. You hear 2 sounds.', 'Say “hen” slowly. You hear 3 sounds.', 'Say “sheep” slowly. You hear 3 sounds, too.'],
  ans: '“Bee” has 2 sounds. “Hen” and “sheep” have 3 sounds each.',
  bridge: 'You used your fingers for each animal. Use them for the next word.',
  watch: [
    w('count with your fingers', 'How many sounds are in “zoo”?', 'Say “zoo” very slowly. | Put up one finger for the sound of z. | Put up one finger for the other sound.', '“Zoo” has 2 sounds.', 'Do not count the letters. “Zoo” has three letters.'),
    w('put sounds together', 'Start like “rain.” Put in the middle of “bed.” End like “bird.” Which word is it?', 'Say the three sounds slowly. | Say them again, a little faster. | Now say them with no stop.', 'The word is “red.”', '')],
  turn: [
    { q: 'How many sounds do you hear in “leaf”?', a: '3', why: 'Say “leaf” very slowly.\nIt starts like “lion,” and it ends like “roof.” There is a long e in the middle.\nThat is 3 fingers.\nSo “leaf” has 3 sounds.\nWhy? You count what you hear, not the letters.', wrong: [['1', 'You said it too fast. Say it very slowly.'], ['2', 'You are close. Did you hear the very last sound?'], ['4', 'It has four letters. But how many sounds are there?']] },
    { q: 'Which word has just 2 sounds?', a: 'shoe', why: 'Say each word very slowly.\n“Shoe” has a first sound and a last sound. There is no more.\nSo “shoe” has just 2 sounds.\nWhy? The letters s and h make one sound together.', wrong: [['sock', 'Put up a finger for each sound. Do not forget the end.'], ['ship', 'Put up a finger for each sound. Do not forget the end.'], ['sun', 'Put up a finger for each sound. Do not forget the end.']] }],
  lead: 'Next, you change one sound and get a new word.', tip: 'One finger for each sound. Then count your fingers.' },
{ title: 'Change a sound', emoji: '🐛', pic: null, re: 'hange|ake away|without|ut the|add|Take the first|begin|last to the first|different|two words',
  about: 'Your child changes one sound in a word, or takes one away, and hears a new word. This is done with the ears, without letters.',
  hook: 'Say “bug.” Now start with the sound of h. You say “hug”! One new sound makes a new word.',
  ask: 'Which new word do you get in each row?',
  fig: t(['Start with', 'Do this'], ['🐱 cat', 'Start with the sound of h.'], ['🐷 pig', 'End with the sound of n.'], ['🍽️ plate', 'Take the first sound away.']),
  cap: 'Say the word. Do what the row says. Then say the new word.',
  steps: ['Say “cat.” Start with the sound of h. Now it is “hat.”', 'Say “pig.” End with the sound of n. Now it is “pin.”', 'Say “plate.” Take the first sound away. Now it is “late.”'],
  ans: 'The new words are “hat,” “pin” and “late.”',
  bridge: 'In each row, you changed just one sound. Do the same here.',
  watch: [
    w('take a sound away', 'Say “seat.” Take the first sound away. What is left?', 'Say “seat” slowly. The first sound is the sound of s. | Take it away. | Say all the other sounds.', '“Eat” is left.', 'Take away just one sound. Keep all the others.'),
    w('change the middle', 'Say “map.” Put in the middle sound of “hot.” Which word do you get?', 'Keep the first sound of “map.” It is the sound of m. | Keep the last sound. It is the sound of p. | Put the middle of “hot” between them.', 'You get the word “mop.”', '')],
  turn: [
    { q: 'Say “fan.” Now start like “cup.” Which word do you get?', a: 'can', why: 'Take away the first sound of “fan.”\n“An” is left.\n“Cup” starts with the sound of c. Put it in front.\nSo you get the word “can.”\nWhy? You change the first sound and keep the others.', wrong: [['fun', 'You changed the middle. Change the first sound.'], ['pan', 'You are close. How does “cup” start?'], ['cap', 'The start is right. Keep the end of “fan.”']] },
    { q: 'Say “farm.” Take the first sound away. Which word is left?', a: 'arm', why: '“Farm” starts with the sound of f.\nTake that sound away.\nSay the other sounds.\nSo “arm” is left.\nWhy? You take away one sound and keep the others.', wrong: [['far', 'You took the last sound away.'], ['harm', 'You put in a new sound. Just take one away.'], ['ham', 'Say “farm” slowly. Which sounds are left?']] }],
  lead: 'Next, you write the sounds that you hear.', tip: 'Say the word slowly first. Then change just one sound.' });
// ---------- Spelling short words ----------
T('spell', {
  title: 'Say it slowly and write it', emoji: '☀️', pic: null,
  about: 'To spell a short word, your child says it slowly and writes one letter for each sound. The vowel in the middle is the letter that children forget most often.',
  hook: 'You want to write “sun.” Say it slowly. You hear three sounds. Write one letter for each sound: s, u, n. You did it!',
  ask: 'Which letter is missing in each word?',
  fig: t(['Picture', 'Word'], ['☀️', 's _ n'], ['🐜', '_ n t'], ['🦊', 'f o _']),
  cap: 'Say the name of each picture slowly. Which letter is missing?',
  steps: ['Say “sun” slowly. The letter u is missing in the middle.', 'Say “ant” slowly. The first letter is missing. It is a.', 'Say “fox” slowly. The last letter is missing. It is x.'],
  ans: 'The missing letters are u, a and x. The words are “sun,” “ant” and “fox.”',
  bridge: 'In each row, you found one letter. Now find all the letters.',
  watch: [
    w('write each sound', 'How do you spell “lip”?', 'Say it slowly. | You hear three sounds. | Write one letter for each sound.', 'You spell it l, i, p.', 'Do not forget the middle. A word needs a vowel: a, e, i, o or u.'),
    w('which vowel?', 'You sleep in it. Is it “bad” or “bed”?', 'Say “bed” slowly. | The middle sounds like the middle of “ten.” | So you need the letter e.', '“Bed” is right.', '')],
  turn: [
    { q: 'You want to write “web.” Which letter is missing? w _ b', a: 'e', why: 'Say “web” slowly.\nThe middle sounds like the middle of “ten.”\nSo the missing letter is e.\nWhy? You write one letter for each sound.', wrong: [['a', 'Say “cat” and “web.” Is the middle the same?'], ['i', 'Say “pig” and “web.” Is the middle the same?'], ['u', 'Say “sun” and “web.” Is the middle the same?']] },
    { q: 'You drink milk from it. Which word is spelled right?', a: 'cup', why: 'You drink milk from a cup.\nSay “cup” slowly. You hear three sounds.\nSo you write c, u, p.\nWhy? The sound in the middle tells you the vowel.', wrong: [['cap', 'You wear this on your head. Look at the middle.'], ['cip', 'Say “pig” and “cup.” Is the middle the same?'], ['cub', 'This is a baby bear. Look at the last letter.']] }],
  lead: 'Next, you find a mistake and fix it.', tip: 'Say it, write it, and read it again.' },
{ title: 'Find the mistake and fix it', emoji: '✏️', pic: null, re: 'wrote|not right|not spelled|hange|letters|spelled|NOT|leave out|add|next',
  about: 'Good writers read their words again. Your child learns to compare what is written with what the ear hears, and to change one letter.',
  hook: 'Did you write a word the wrong way? That is okay! Good writers read their words again. Then they find the mistake and fix it.',
  ask: 'Which word in this note is not right?',
  fig: P('For Mom', 'A note from Max', 'I fed the cat. She is in my bd. Can I get up?'),
  cap: 'Read each word slowly.',
  steps: ['Read the note. Say each word slowly.', 'Stop at “bd.” It has no vowel.', 'Max wants to write “bed.” You hear an e in the middle.'],
  ans: '“Bd” is not right. Max must write “bed.”',
  bridge: 'You fixed a word for Max. Now help some more kids.',
  watch: [
    w('change one letter', 'Ned wants to write “get.” But he wrote “gat.” What must he change?', 'Say “get” slowly. | Look at “gat.” The first letter is right. The last letter is right. | The middle is not right.', 'He must change the a to an e.', 'Look at one letter at a time.'),
    w('make a word', 'You have the letters g, r and u. Which word can you make?', 'The vowel is u. Put it in the middle. | You can write “gur” or “rug.” | “Gur” is not a word. A rug is on the floor.', 'You can make the word “rug.”', '')],
  turn: [
    { q: 'One word is not spelled right. Which one?', a: 'sn', why: 'Say the sounds in each word.\n“Sn” has no vowel. It is not a word.\n“Sun” needs a u in the middle.\nSo “sn” is not spelled right.\nWhy? Each word needs a vowel.', wrong: [['dug', 'Say the sound of each letter. Is it a word?'], ['pet', 'Say the sound of each letter. Is it a word?'], ['nap', 'Say the sound of each letter. Is it a word?']] },
    { q: 'Change the last letter of “hat.” Make a thing that you can eat. Which word is it?', a: 'ham', why: 'Keep the h and the a.\nTry a new last letter: “had,” “ham.”\nYou can eat ham.\nSo the word is “ham.”\nWhy? One new letter makes a new word.', wrong: [['had', 'The last letter is new. But can you eat it?'], ['jam', 'You can eat it. But does it start like “hat”?'], ['hot', 'You changed the middle. Change the last letter.']] }],
  lead: 'Next, you learn words that you see a lot.', tip: 'Read your word again. Does it say what you want?' });

// ---------- Sight words ----------
T('sight', {
  title: 'Words that you see a lot', emoji: '👀', pic: null,
  about: 'Small words like “the,” “you” and “is” are in every book. Your child learns to know them right away, and to look at the whole word, because many of them look alike.',
  hook: '“The,” “you” and “is” are small words. You see them in every book. Learn them well. Then you can read them right away!',
  ask: 'How many times is the word “see” in this story?',
  fig: P('At the Zoo', 'A story', 'We see a big bear. It is in the water. She likes to swim! Can you see her?'),
  cap: 'Look for the letters s, e, e.',
  steps: ['Look at the first sentence: “We see a big bear.” That is 1 time.', 'Look at “She.” It starts with s. But it is not “see.”', 'Look at the last sentence: “Can you see her?” That is 2 times.'],
  ans: 'The word “see” is in the story 2 times.',
  bridge: '“See” and “she” look almost the same. Look well at these words, too.',
  watch: [
    w('look at the end', 'Which word is “they”: the, they or then?', 'All three words start with t, h, e. | So look at the end of each word. | “They” ends with a y.', 'The word with y at the end is “they.”', 'Look at the whole word, up to the last letter.'),
    w('start on the left', 'Which word is “on”: no or on?', 'Both words have an n and an o. | Read from left to right. | “On” starts with an o.', 'The word that starts with o is “on.”', '')],
  turn: [
    { q: 'Which word has the letters s, a, i, d?', a: 'said', why: 'Look at the letters one by one.\n“Said” has an s, an a, an i and a d.\nSo the word is “said.”\nWhy? You must look at all the letters.', wrong: [['sad', 'This word has just three letters.'], ['and', 'Look at the first letter. It is not an s.'], ['is', 'This word has just two letters.']] },
    { q: 'Look at the word “was.” Which word has the same three letters?', a: 'saw', why: '“Was” has a w, an a and an s.\n“Saw” has an s, an a and a w.\nThe letters are the same.\nSo the word is “saw.”\nWhy? The letters are in a different order. So it is a new word.', wrong: [['we', 'It starts with a w. But it has just two letters.'], ['has', 'Look at the first letter. “Was” does not have an h.'], ['want', 'It starts like “was.” But it has four letters.']] }],
  lead: 'Next, you find the word that fits in a sentence.', tip: 'Look at the word. Say it. Close your eyes and spell it.' },
{ title: 'Find the word that fits', emoji: '🧩', pic: null, re: 'sentence|goes here|can go|Make|fits|asks|Who can play|question|sentences|start',
  about: 'Your child puts a small word into a sentence and listens: does it sound right, and does it make sense? This also trains “is” and “are,” and words like “she” and “they.”',
  hook: 'Read this: “I like ___ dog.” A word is missing! Is it “my” or “go”? Try both. “I like my dog.” Yes, it is “my.”',
  ask: 'Which word goes in the blank: “is” or “are”?',
  fig: P('My Friends', 'A note', 'Tom is in the yard. He is my friend. Ana and Liz ___ in the house. They are my friends, too.'),
  cap: 'Say “blank” when you come to the line.',
  steps: ['Read the sentence with the blank. It is about Ana and Liz.', 'Ana and Liz are two girls. For one, you say “is.” For two, you say “are.”', 'Read it again: “Ana and Liz are in the house.” It sounds right.'],
  ans: 'The word “are” goes in the blank.',
  bridge: 'You read the sentence again with the new word. Do it here, too.',
  watch: [
    w('try both words', 'Which word goes in the blank: “Where” or “We”? “___ is my hat?”', 'Look at the end. There is a question mark. | Try “We”: “We is my hat?” That does not sound right. | Try “Where”: “Where is my hat?” That sounds right.', 'The word “Where” goes in the blank.', 'Read the whole sentence again with your word.'),
    w('who is it?', 'Read this: “Mom is sick. She is in bed.” Who is “she”?', '“She” takes the place of a name. | Look at the sentence before it. It is about Mom. | Put “Mom” in: “Mom is in bed.” That makes sense.', '“She” is Mom.', '')],
  turn: [
    { q: 'Which word goes in the blank? “Come and play with ___.”', a: 'me', why: 'Read the sentence with each word.\n“Come and play with me.” That sounds right.\nSo the word is “me.”\nWhy? The word must sound right and make sense.', wrong: [['I', 'Say the sentence out loud. Does it sound right?'], ['he', 'Say the sentence out loud. Does it sound right?'], ['is', 'Say the sentence out loud. Does it make sense?']] },
    { q: 'Which word goes in the blank? “I ___ a sister and a brother.”', a: 'have', why: 'Read the sentence with each word.\n“I have a sister and a brother.” That sounds right.\nSo the word is “have.”\nWhy? After “I,” you say “have.”', wrong: [['has', 'You say “Tom has.” What do you say after “I”?'], ['am', 'Say it out loud. Does it make sense?'], ['see', 'Say it out loud. Then look for a better word.']] }],
  lead: 'Next, you put words into groups.', tip: 'Read the sentence again with your word in it.' });

// ---------- Sorting words by meaning ----------
T('meaning', {
  title: 'Words that go together', emoji: '🔨', pic: null,
  about: 'Words can be sorted into groups, such as animals, food or tools. Your child learns to say what the words have in common and to find the one that does not belong.',
  hook: 'A hammer and a saw are tools. You fix things with them. Words can go in one group when they are alike.',
  ask: 'Which one does not belong with the others?',
  fig: t(['Number', 'Picture'], ['1', '🔨 hammer'], ['2', '🪚 saw'], ['3', '🍉 melon'], ['4', '🪛 screwdriver']),
  cap: 'Say what each thing is for.',
  steps: ['You use a hammer and a saw to fix things. They are tools.', 'You use a screwdriver to fix things, too. It is a tool.', 'You eat a melon. It is not a tool.'],
  ans: 'Number 3 does not belong. A melon is food, and the others are tools.',
  bridge: 'The tools were one group. Now find a name for a new group.',
  watch: [
    w('name the group', '“Chair, table, bed.” What is a good name for this group: toys, furniture or rooms?', 'They are big things in your house. | You do not play with them. So they are not toys. | They are in a room. But they are not rooms.', 'A good name is “furniture.”', 'The name must fit all the words, not just one.'),
    w('what is in the wrong place?', 'Sam has a toy box. In it are a ball, a doll and a spoon. What is in the wrong place?', 'You play with a ball. It is a toy. | You play with a doll. It is a toy, too. | You eat soup with a spoon.', 'The spoon is in the wrong place. It is not a toy.', '')],
  turn: [
    { q: 'Which word does not belong: bee, ant, fly, cow?', a: 'cow', why: 'A bee, an ant and a fly are bugs. They are very small.\nA cow is a big farm animal. It is not a bug.\nSo “cow” does not belong.\nWhy? The others are in one group.', wrong: [['bee', 'A bee is a bug. Are there more bugs?'], ['ant', 'An ant is a bug. Are there more bugs?'], ['fly', 'This fly is a bug. Are there more bugs?']] },
    { q: 'Which word belongs with rain, snow and wind?', a: 'storm', why: 'Rain, snow and wind are kinds of weather.\nA storm is a kind of weather, too.\nSo “storm” belongs with them.\nWhy? All the words in a group must be alike.', wrong: [['coat', 'You wear it in the rain. But is it weather?'], ['boot', 'You wear it in the snow. But is it weather?'], ['tree', 'The wind blows in a tree. But is it weather?']] }],
  lead: 'Next, you find out what a word means.', tip: 'Ask, “What is it? What do you do with it?”' },
{ title: 'What does the word mean?', emoji: '🐢', pic: null, re: 'pposite|tells how|tells the size|means|mean|two things|feeling|zoomed|very small to|goes with|same way|like Hop',
  about: 'Some words tell what a thing is like. Your child learns to use the other words in a sentence as clues, and learns that opposites are as different as can be.',
  hook: 'A turtle is slow. A rabbit is fast. “Slow” and “fast” are opposites. They are as different as can be!',
  ask: 'Which two words in this story are opposites?',
  fig: P('Two Bags', 'A story', 'Mom has a full bag. It has ten apples in it. My bag is empty. I can lift it with one finger!'),
  cap: 'Listen to what each bag is like.',
  steps: ['Mom has ten apples in her bag. Her bag is full.', 'The other bag has nothing in it. It is empty.', 'The two words are as different as can be.'],
  ans: '“Full” and “empty” are opposites.',
  bridge: 'The ten apples showed you what “full” means. Look for help in these sentences, too.',
  watch: [
    w('a word that tells more', 'Listen: “The little kitten has soft fur.” Which word tells how the fur feels?', 'Look for a word that goes with “fur.” | “Little” tells about the kitten, not about its fur. | You can touch fur. It feels soft.', 'The word “soft” tells how the fur feels.', 'Listen well. Which thing does the word tell about?'),
    w('how do you do it?', 'Listen: “The baby is asleep. Tom whispers to Dad.” How does Tom talk?', 'The baby is asleep. Tom does not want to wake it. | So he does not shout. | To whisper is to talk very quietly.', 'Tom talks very quietly.', '')],
  turn: [
    { q: 'What is the opposite of “day”?', a: 'night', why: 'In the day, it is light outside.\nAt night, it is dark outside.\nSo the opposite of “day” is “night.”\nWhy? Opposites are as different as can be.', wrong: [['sun', 'You see the sun in the day. It is not the opposite.'], ['week', 'A week has seven days. It is not the opposite.'], ['lunch', 'You eat lunch in the day. It is not the opposite.']] },
    { q: '“Huge” means very, very big. Which one is huge?', a: 'a whale', why: '“Huge” means very, very big.\nA whale can be as long as a bus.\nSo a whale is huge.\nWhy? When you know a word, you can think of things that fit it.', wrong: [['an ant', 'An ant is very small.'], ['a cup', 'You can hold a cup in your hand.'], ['a cat', 'A cat can sit on your lap.']] }],
  lead: 'Next, you listen to stories.', tip: 'Listen to all the words in the sentence. They help you.' });

// ---------- Listening to stories and facts ----------
T('listen', {
  title: 'Who, where and what happens', emoji: '🪁', pic: null,
  about: 'After a story, your child can say who is in it, where it happens, what goes wrong and how it ends. That is how children retell a story.',
  hook: 'You hear a story. Ask, “Who is in it? Where are they? What happens?” Then you can tell the story to Mom or Dad.',
  ask: 'What is the problem, and who helps?',
  fig: P('Fox and the Kite', 'A story', 'Fox had a new kite. The wind took it up into a tree. Fox could not get it.', 'Bird flew up and pulled the string. Down came the kite! “Now we can fly it together,” said Fox.'),
  cap: 'Listen to the story. Who is in it?',
  steps: ['Who is in the story? It is Fox and Bird.', 'What goes wrong? The wind takes the kite up into a tree.', 'Who helps? Bird flies up and pulls the string.'],
  ans: 'Fox’s kite is in a tree. Bird helps and gets it down.',
  bridge: 'In the story about Fox, you heard what went wrong. Now listen to these stories.',
  watch: [
    w('how does she feel?', 'Listen: “Boom! There was a loud storm. Ella hid under her blanket.” How does Ella feel?', 'The story does not say how she feels. Look for clues. | There is a loud storm. | Ella hides under her blanket. You may hide when you are scared.', 'Ella feels scared, because the storm is loud.', 'Think about what somebody does. It shows how they feel.'),
    w('what comes first?', 'Listen: “Jon put on his boots. Then he went out. He jumped in a puddle.” What did Jon do first?', 'Look for three things: boots, out, puddle. | The story starts with the boots. | The word “then” shows what comes next.', 'First, Jon put on his boots.', '')],
  turn: [
    { q: 'Listen: “Nia put a seed in a pot. She gave it water each day. Then she saw a green leaf!” What happened at the end?', a: 'A leaf came up.', why: 'Look at the last sentence.\nIt says that Nia saw a green leaf.\nSo at the end, a leaf came up.\nWhy? A story has a start, a middle and an end.', wrong: [['Nia put a seed in a pot.', 'That was at the start.'], ['Nia gave it water.', 'That was in the middle.'], ['The pot fell down.', 'Did you hear this in the story?']] },
    { q: 'Listen: “Kim looked for her cat in the shed. She looked in the yard. It was on the roof!” Where was the cat?', a: 'on the roof', why: 'Kim looked in the shed and in the yard. The cat was not there.\nThe last sentence says, “It was on the roof!”\nSo the cat was on the roof.\nWhy? You must listen to the end of the story.', wrong: [['in the shed', 'Kim looked there. Did she find the cat?'], ['in the yard', 'Kim looked there. Did she find the cat?'], ['in the house', 'Does the story tell about a house?']] }],
  lead: 'Next, you listen to facts about real things.', tip: 'Ask, “Who? Where? What happens?”' },
{ title: 'Facts about real things', emoji: '🐧', pic: null, re: 'text|helps ducks|frogs use|frogs live|bees|siren|elephant|trunk|irefighter|lid|baby|Before|BEFORE|forget|shake',
  about: 'Some books teach facts. Your child learns to listen for what the text is mostly about, to find a fact in it, and to guess a new word from the words around it.',
  hook: 'Some books tell a story. Other books teach you about real things. In a book like that, you listen for new facts.',
  ask: 'What does a penguin do with its wings?',
  fig: P('Penguins', 'A text with facts', 'A penguin is a bird. But it cannot fly. It swims with its wings.', 'Penguins eat fish. Their thick feathers keep them warm.'),
  cap: 'Listen for the word “wings.”',
  steps: ['The question asks about the wings.', 'The text says that a penguin cannot fly.', 'Then it says, “It swims with its wings.”'],
  ans: 'A penguin swims with its wings. It does not fly.',
  bridge: 'The text about penguins had more than one fact. These texts do, too.',
  watch: [
    w('what is it mostly about?', 'Listen: “A plant needs water. It needs light. It needs air, too.” What is this mostly about?', 'Think about all three sentences. | Each one tells about a plant. | Each one tells what a plant needs.', 'It is mostly about what a plant needs.', 'Water is just one part. Look for what all the sentences tell you.'),
    w('a new word', 'Listen: “A fawn is small. It has white spots. It stays close to its mother, the deer.” What is a fawn?', 'A fawn is small. | Its mother is a deer. | So a fawn is a baby animal.', 'A fawn is a baby deer.', '')],
  turn: [
    { q: 'Listen: “A bear sleeps in a den in the winter. The den is dry. It can be a hole in the ground.” What is a den?', a: 'a place to sleep', why: 'The text says that a bear sleeps in a den.\nIt says that a den can be a hole in the ground.\nSo a den is a place to sleep.\nWhy? The other words help you with a new word.', wrong: [['a baby bear', 'Can a baby bear be a hole in the ground?'], ['a cold day', 'Can a bear sleep in a cold day? Listen again.'], ['a kind of food', 'Does the text tell about food?']] },
    { q: 'Listen: “Cows eat grass. They drink a lot of water. They give us milk.” What is this mostly about?', a: 'cows', why: 'Think about all three sentences.\nEach one tells about cows.\nSo the text is mostly about cows.\nWhy? The other things are just one part.', wrong: [['grass', 'Just one sentence tells about grass.'], ['milk', 'Just one sentence tells about milk.'], ['horses', 'Does the text tell about horses?']] }],
  lead: 'Next, you learn what a fact is.', tip: 'Ask, “What new thing did I learn?”' });

// ---------- Facts and opinions ----------
T('fo', {
  title: 'Can you check it?', emoji: '🍎', pic: null,
  about: 'A fact is true, and you can check it. An opinion is what somebody thinks or feels. Your child learns to ask, “Can I check it?”',
  hook: '“This apple is red.” You can look and see. That is a fact. “Apples are yummy.” That is what somebody thinks. It is an opinion.',
  ask: 'Which sentences about the snake are facts?',
  fig: P('My Snake', 'What Ana says', '(1) My snake is green.', '(2) It has no legs.', '(3) It is the best pet.'),
  cap: 'Ask about each sentence: “Can I check it?”',
  steps: ['Sentence 1: You can look. You see if the snake is green.', 'Sentence 2: You can look. A snake has no legs.', 'Sentence 3: You cannot check “best.” Other kids like dogs more.'],
  ans: 'Sentences 1 and 2 are facts. Sentence 3 is an opinion.',
  bridge: 'You asked, “Can I check it?” Ask it again now.',
  watch: [
    w('a fact', '“A spider has eight legs.” Is it a fact or an opinion?', 'Can you check it? Yes. | You can count the legs of a spider. | Everybody will count eight.', 'It is a fact.', 'Somebody may not like spiders. But they still have eight legs.'),
    w('an opinion', '“Monday is the worst day.” Is it a fact or an opinion?', 'Listen for a feeling word. It is “worst.” | Some kids like Monday. | You cannot check which day is the worst.', 'It is an opinion.', '')],
  turn: [
    { q: 'Which one is a fact?', a: 'A bike has two wheels.', why: 'You can look at a bike and count the wheels.\nSo “A bike has two wheels” is a fact.\nWhy? You can check a fact.', wrong: [['Bikes are fun.', '“Fun” is a feeling word. Can you check it?'], ['A red bike is the best.', '“Best” is what somebody thinks. Can you check it?'], ['I love my bike.', 'This tells how somebody feels.']] },
    { q: 'Which one is an opinion?', a: 'Soup is yummy.', why: 'Some kids like soup. Some kids do not.\n“Yummy” tells what somebody thinks.\nSo “Soup is yummy” is an opinion.\nWhy? You cannot check if soup is yummy for everybody.', wrong: [['The soup is in a pot.', 'You can look and see. Can you check it?'], ['The soup has rice in it.', 'You can look into the soup. Can you check it?'], ['Dad made the soup.', 'You can ask Dad. Can you check it?']] }],
  lead: 'Next, you tell why you think so.', tip: 'Ask, “Can I check it?” Yes: it is a fact.' },
{ title: 'Tell what you think, and why', emoji: '🛝', pic: null, re: 'why|Why|helps|word|Which part|says|count|hange|check|find out|both',
  about: 'An opinion is stronger with a reason. Your child learns to find the reason, to hear a fact and an opinion in one sentence, and to accept that two people can think different things.',
  hook: '“I like this park best.” Why? “Because it has a big slide!” Now your friend knows your reason. A reason tells why you think so.',
  ask: 'What does Tim want, and what is his reason?',
  fig: P('Our Class Pet', 'What Tim says', 'We should get a fish. A fish is quiet. So we can still hear our teacher.'),
  cap: 'Listen to what Tim wants. Then listen for why.',
  steps: ['Tim tells what he wants: “We should get a fish.” It is his opinion.', 'Then he tells why: “A fish is quiet.”', 'So the class can still hear the teacher.'],
  ans: 'Tim wants a fish for the class. His reason is that a fish is quiet.',
  bridge: 'Tim told his opinion and a reason. Now listen to some more kids.',
  watch: [
    w('two parts', 'Listen: “My new bed is blue, and it is the best bed.” Which part is an opinion?', 'The sentence has two parts. | You can look and see that the bed is blue. That is a fact. | You cannot check “best.”', '“It is the best bed” is an opinion.', 'One sentence can have a fact and an opinion in it.'),
    w('two kids', 'Eva says, “Rain is nice.” Omar says, “I do not like rain.” Who is wrong?', 'Eva tells what she thinks. | Omar tells what he thinks. | They can both think what they want.', 'Nobody is wrong. They have two different opinions.', '')],
  turn: [
    { q: 'Jin says, “Grapes are the best snack.” Which reason helps Jin?', a: 'They are sweet and easy to eat.', why: 'Jin likes grapes as a snack.\nA good reason tells why grapes are a good snack.\n“They are sweet and easy to eat” tells why.\nSo this reason helps Jin.\nWhy? A reason must go with the opinion.', wrong: [['Some grapes are green.', 'It is a fact. But does it tell why they are the best snack?'], ['My lunch box is blue.', 'Does it tell about grapes?'], ['I do not like grapes.', 'Jin likes grapes. Does this help Jin?']] },
    { q: 'Listen: “The clown has a funny hat.” Which word tells what somebody thinks?', a: 'funny', why: 'You can see the clown and the hat.\nBut is the hat funny? Some kids laugh, and some do not.\nSo the word is “funny.”\nWhy? A word like “funny” shows an opinion.', wrong: [['clown', 'You can look and see a clown.'], ['hat', 'You can look and see a hat.'], ['has', 'This small word does not tell a feeling.']] }],
  lead: 'Next, you write a sentence the right way.', tip: 'Say what you think. Then say “because.”' });

// ---------- Capital letters, periods and question marks ----------
T('caps', {
  title: 'Big letters', emoji: '👵', pic: null,
  about: 'A sentence starts with a capital letter. Names and the word “I” have a capital, too. Your child learns to look for these three places.',
  hook: 'The first word of a sentence starts with a big letter. A name starts with a big letter, too. And the word “I” is always big!',
  ask: 'Which three words in this note need a big letter?',
  fig: P('For Grandma', 'A note from Kim', 'we had fun at the park. I ran with rosa. Can i see you on Sunday?'),
  cap: 'Look at the first word, at the names and at the word “I.”',
  steps: ['The first word is “we.” It starts the sentence. So write “We.”', 'Rosa is a name. So write “Rosa.”', 'The word “I” is always big. So write “Can I see you?”'],
  ans: '“We,” “Rosa” and “I” need a big letter.',
  bridge: 'You fixed a note for Kim. Now look at these sentences.',
  watch: [
    w('fix the start', 'What is wrong here? “the bus is late.”', 'Look at the first word. It is “the.” | It starts with a small t. | The first word needs a big letter.', 'The first word needs a big T: “The bus is late.”', 'Just the first letter is big. Write “The,” not “THE.”'),
    w('a name', 'Listen: “My cat Fluff is fat.” Why does “Fluff” have a big letter?', 'There are many cats. The word “cat” is not a name. | This cat has a name. Her name is Fluff. | A name starts with a big letter.', '“Fluff” has a big letter because it is a name.', '')],
  turn: [
    { q: 'Which sentence is right?', a: 'I see Ben.', why: 'The first word is “I.” It must be big.\nBen is a name. It needs a big B.\n“See” is not a name. It has a small s.\nSo “I see Ben.” is right.\nWhy? Big letters go at the start and in names.', wrong: [['i see Ben.', 'Look at the first word.'], ['I see ben.', 'Look at the name.'], ['I See Ben.', 'Look at the word “see.” Is it a name?']] },
    { q: 'Which word needs a big letter? “Can we call anna?”', a: 'anna', why: 'Anna is the name of a girl.\nA name starts with a big letter.\nSo “anna” needs a big A.\nWhy? A big letter shows that it is a name.', wrong: [['call', 'This word tells what you do. It is not a name.'], ['we', 'It is not a name, and it is not the first word.'], ['Can', 'Look at the first letter. Is it big or small?']] }],
  lead: 'Next, you look at the end of a sentence.', tip: 'Look at the start. Look at the names. Look for “I.”' },
{ title: 'The mark at the end', emoji: '🛑', pic: null, re: 'mark goes|question mark|a question|how you feel|two sentences|whole sentence|cat is big|How many marks|get a drink',
  about: 'A period ends a sentence that tells something. A question mark ends a sentence that asks something. An exclamation point shows a strong feeling. Your child listens to the sentence and chooses the mark.',
  hook: 'A sentence needs a mark at the end. It says, “Stop here!” A sentence that tells gets a period. A sentence that asks gets a question mark.',
  ask: 'Which mark goes at the end of each sentence?',
  fig: t(['Number', 'Sentence'], ['1', 'The dog is wet'], ['2', 'Where is the dog'], ['3', 'Oh no, my bed is wet']),
  cap: 'Say each sentence out loud. Does it tell, ask or shout?',
  steps: ['Sentence 1 tells you something. It gets a period.', 'Sentence 2 asks for a place. It gets a question mark.', 'Sentence 3 shows a strong feeling. It gets an exclamation point.'],
  ans: 'Sentence 1 gets a period. Sentence 2 gets a question mark. Sentence 3 gets an exclamation point.',
  bridge: 'You said each sentence about the dog out loud. Do it again here.',
  watch: [
    w('tell or ask?', 'Which mark is missing? “Who has my pen”', 'Look at the first word. It is “Who.” | “Who” asks for a person. | So the sentence asks something.', 'A question mark is missing: “Who has my pen?”', 'Words like “who,” “what” and “where” often start a question.'),
    w('two sentences', 'This is two sentences: “It is late we go to bed.” Where does the first one end?', 'The first part tells about the time: “It is late.” | The next part tells what we do: “We go to bed.” | So the first one ends after “late.”', 'You write: “It is late. We go to bed.”', 'The next sentence starts with a big letter.')],
  turn: [
    { q: 'Which mark goes at the end? “When can we eat”', a: 'a question mark', why: 'The sentence starts with “When.”\n“When” asks for a time.\nSo it needs a question mark: “When can we eat?”\nWhy? A sentence that asks gets a question mark.', wrong: [['a period', 'A period is for a sentence that tells. Does this one tell or ask?'], ['a comma', 'A comma does not go at the end.'], ['no mark', 'A sentence needs a mark at the end.']] },
    { q: 'Which one is a question?', a: 'Do you like milk?', why: 'Look at the mark at the end.\n“Do you like milk?” has a question mark.\nYou can answer it with yes or no.\nSo “Do you like milk?” is a question.\nWhy? A question asks for an answer.', wrong: [['You like milk.', 'Look at the mark. It is a period.'], ['I like milk!', 'Look at the mark. It is an exclamation point.'], ['Drink your milk.', 'This tells you what to do.']] }],
  lead: 'Now you can read and write a sentence. Good job!', tip: 'Read it out loud. Does it tell, ask or shout?' });
}
