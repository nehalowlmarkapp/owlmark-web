/* Alabama ACAP Summative grade 2 English language arts (added 2026-12-21).
   The 2024 Summative Test Blueprints and the 2024 technical report (Table 2.1) give grade 2 the same shape as grade 3:
   49 questions, 58 points: Phonological/Phonemic Awareness 6, Phonics 6, Fluency 6, Vocabulary 6, Comprehension 18
   (6 of them listening), Writing 6, Text-Dependent Writing 10. This file holds the grade 2 parts the reading bank
   does not have:
   - pa     heard sound tasks (rhymes, first and last sounds, word parts, beats). Whole spoken words only, because
            browser voices cannot say single sounds well. The choices are read aloud too.
   - flu    a common word is heard in a sentence and found among printed look-alikes (choices are not read aloud).
   - phon   printed phonics: vowel sounds and spellings, endings, prefixes and suffixes, syllables.
   - lang   printed writing questions: capitals, end marks, complete sentences, word forms, and building a paragraph.
   - listen short clips the child plays, with three questions each.
   - resp   one text-dependent writing prompt with a short text to read first.
   Every word list, sentence, clip, text and question is Owlmark's own. Pool key 'AL-R2'. Correct choice first
   (shuffled with a fixed seed by put()). */
{
const { put } = window.OWL_STATE.lib;
const items = [];
const mk = (cat, n, diff, o) => items.push({ id: `al2-${cat}-${String(n).padStart(2, '0')}`, cat, type: 'mc', diff, own: true, answer: 0, ...o });
const Q = w => `“${w}”`;

/* ---------- Phonological and phonemic awareness (heard) ---------- */
let n = 0;
const pa = (diff, skill, say, right, wrong, why) => mk('pa', ++n, diff, { align: { CCSS: 'RF.1.2' }, skill, stem: 'Press Listen. Then choose the answer.', say, heard: say, choices: [right, ...wrong], why });

// Rhymes.
[['cake', 'lake', ['cat', 'kick', 'cook']], ['moon', 'spoon', ['mop', 'man', 'mouse']], ['fish', 'dish', ['fin', 'fan', 'shell']], ['boat', 'coat', ['bat', 'bone', 'cot']],
 ['tree', 'bee', ['try', 'tray', 'bed']], ['star', 'car', ['stir', 'sat', 'care']], ['light', 'kite', ['lit', 'late', 'lake']], ['bear', 'chair', ['beer', 'bar', 'cheer']]
].forEach(([w, r, d], i) => pa(i < 5 ? 1 : 2, 'Hearing rhymes', `Which word rhymes with ${w}?`, r, d,
  `Say ${Q(w)} out loud and listen to how it ends.\nRhyming words have the same ending sound. Only the beginning changes.\nSay each choice after ${Q(w)}: ${Q(w)}, ${Q(r)}. They end the same way, so they rhyme.\nWhy not ${Q(d[0])}? ${Q(d[0])} starts like ${Q(w)} or looks close, but its ending sound is different.`));

// Same first sound.
[['moon', 'milk', ['nose', 'sun', 'lamp']], ['fish', 'fan', ['van', 'dish', 'sip']], ['sun', 'sock', ['zip', 'shell', 'bus']], ['dog', 'duck', ['bug', 'top', 'gate']],
 ['ball', 'bed', ['pig', 'doll', 'tub']], ['cat', 'kite', ['gate', 'tap', 'sit']], ['ship', 'shell', ['sip', 'chip', 'zip']], ['chair', 'cheese', ['ship', 'jar', 'tear']]
].forEach(([w, r, d], i) => pa(i < 5 ? 1 : 2, 'Hearing the first sound', `Which word begins with the same sound as ${w}?`, r, d,
  `Say ${Q(w)} slowly and stop right after the very first sound.\nSay the first sound of each choice and compare.\n${Q(r)} begins with the same sound as ${Q(w)}.\nWhy not ${Q(d[0])}? Its first sound is close, but it is not the same sound. Listen with your ears, since letters can fool you.`));

// Same last sound.
[['bus', 'glass', ['buzz', 'bug', 'dish']], ['cat', 'boat', ['cap', 'cab', 'dog']], ['dog', 'bag', ['dot', 'duck', 'bed']], ['sun', 'moon', ['sum', 'song', 'nut']],
 ['bed', 'mud', ['bet', 'bell', 'pen']], ['leaf', 'roof', ['leak', 'love', 'fan']]
].forEach(([w, r, d]) => pa(2, 'Hearing the last sound', `Which word ends with the same sound as ${w}?`, r, d,
  `Say ${Q(w)} slowly and hold on to the very last sound.\nSay each choice and listen to how it ends.\n${Q(r)} ends with the same sound as ${Q(w)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} begins like ${Q(w)} or ends with a sound that is close, but its last sound is different.`));

// Take one small word out of a compound word.
[['sunshine', 'sun', 'shine', ['sun', 'shy', 'sign']], ['cupcake', 'cake', 'cup', ['cake', 'cap', 'cub']], ['rainbow', 'bow', 'rain', ['bow', 'ran', 'ray']],
 ['football', 'foot', 'ball', ['foot', 'bell', 'fall']], ['bedroom', 'room', 'bed', ['room', 'bad', 'red']], ['snowman', 'snow', 'man', ['snow', 'men', 'moon']]
].forEach(([w, out, r, d]) => pa(1, 'Taking a word apart', `Say the word ${w}. Now say ${w} without ${out}. What word is left?`, r, d,
  `The word ${Q(w)} is made of two smaller words.\nSay the two parts slowly, with a little stop between them.\nLeave out ${Q(out)}. The part that is left is ${Q(r)}.\nWhy not ${Q(d[0])}? That is the part you were told to take away.`));

// Take away the first sound.
[['cup', 'up', ['cap', 'pup', 'cub']], ['farm', 'arm', ['far', 'form', 'am']], ['seat', 'eat', ['sea', 'set', 'at']], ['pink', 'ink', ['pin', 'pick', 'in']],
 ['ball', 'all', ['bell', 'bow', 'ill']], ['hand', 'and', ['had', 'end', 'ham']]
].forEach(([w, r, d]) => pa(2, 'Changing the sounds in a word', `Say the word ${w}. Now say ${w} without its first sound. What word is left?`, r, d,
  `Say ${Q(w)} slowly and listen for the very first sound.\nLeave that first sound off and say the rest of the word.\nWhat is left is ${Q(r)}.\nWhy not ${Q(d[0])}? ${Q(d[0])} is not what is left when only the first sound is taken away.`));

// Count the beats (syllables).
[['butterfly', '3', ['1', '2', '4'], 'but, ter, fly'], ['pencil', '2', ['1', '3', '4'], 'pen, cil'], ['elephant', '3', ['1', '2', '4'], 'el, e, phant'],
 ['dog', '1', ['2', '3', '4'], 'dog'], ['watermelon', '4', ['1', '2', '3'], 'wa, ter, mel, on'], ['table', '2', ['1', '3', '4'], 'ta, ble']
].forEach(([w, r, d, parts]) => pa(2, 'Counting the parts of a word', `Clap the beats in the word ${w}. How many beats does ${w} have?`, r, d,
  `Say ${Q(w)} and clap once for each beat. Your chin drops once for each beat, too.\nSay it slowly: ${parts}.\nCount the claps: ${r}.\nWhy count beats? Each beat is a syllable, and reading a long word is easier one syllable at a time.`));

/* ---------- Fluency: common words (heard, then found in print) ---------- */
n = 0;
const flu = (diff, w, sent, wrong) => mk('flu', ++n, diff, { align: { CCSS: 'RF.2.3' }, skill: 'Reading common words quickly', sayChoices: false,
  stem: 'Press Listen. Which word did you hear?', say: `Find the word ${w}. ${sent} Find the word ${w}.`, heard: `Find the word ${Q(w)}. ${sent}`, choices: [w, ...wrong],
  why: `Listen again and whisper the word to yourself, slowly.\nThe word is ${Q(w)}, as in: ${sent}\nLook at how each choice begins, then check the middle and the end of the word.\nOnly ${Q(w)} matches every sound you heard.\nWhy does this matter? Words like this one are in almost everything your child reads, so they should be known in a snap.` });
[['around', 'We ran around the tree.', ['round', 'ground', 'along']], ['always', 'I always brush my teeth.', ['also', 'away', 'almost']],
 ['before', 'Wash your hands before lunch.', ['because', 'belong', 'behind']], ['these', 'These shoes are too small.', ['those', 'there', 'this']],
 ['first', 'Kim was first in line.', ['fist', 'fast', 'forest']], ['found', 'I found my lost sock.', ['find', 'round', 'fond']],
 ['green', 'The frog is green.', ['grin', 'great', 'queen']], ['many', 'How many apples do you have?', ['money', 'any', 'mainly']],
 ['pull', 'Pull the door to open it.', ['pill', 'pool', 'full']], ['sleep', 'The baby went to sleep.', ['slip', 'sheep', 'sleepy']],
 ['very', 'The soup is very hot.', ['every', 'ever', 'berry']], ['wash', 'Please wash the dishes.', ['wish', 'watch', 'was']],
 ['work', 'Mom drives to work.', ['walk', 'word', 'worm']], ['your', 'Is this your coat?', ['you', 'our', 'year']],
 ['both', 'Both dogs like to dig.', ['bath', 'boat', 'booth']], ['cold', 'The water is cold.', ['could', 'called', 'cool']],
 ['does', 'Where does the bus stop?', ['goes', 'done', 'dust']], ['call', 'I will call my grandma.', ['calm', 'cell', 'tall']],
 ['sing', 'We sing a song each morning.', ['song', 'sang', 'sign']], ['tell', 'Tell me a story.', ['tall', 'till', 'bell']],
 ['wish', 'I wish I had a kite.', ['wash', 'with', 'fish']], ['why', 'Why is the sky blue?', ['who', 'way', 'what']],
 ['small', 'A small bug sat on the leaf.', ['smell', 'mall', 'smile']], ['under', 'The cat hid under the bed.', ['until', 'other', 'upper']],
 ['every', 'I read every night.', ['very', 'ever', 'even']], ['again', 'Can we play that game again?', ['gain', 'against', 'along']],
 ['laugh', 'The joke made me laugh.', ['light', 'large', 'lunch']], ['know', 'I know how to swim.', ['now', 'knew', 'snow']],
 ['thank', 'Thank you for the gift.', ['think', 'than', 'tank']], ['never', 'I have never seen a whale.', ['ever', 'river', 'seven']]
].forEach(([w, s, d], i) => flu(i % 3 === 2 ? 2 : 1, w, s, d));

/* ---------- Phonics (printed) ---------- */
n = 0;
const ph = (diff, skill, stem, choices, why) => mk('phon', ++n, diff, { align: { CCSS: 'RF.2.3' }, skill, stem, choices, why });

// Same vowel sound, different spelling.
[['rain', 'play', ['ran', 'car', 'pan'], 'long a'], ['feet', 'team', ['fed', 'tie', 'ten'], 'long e'], ['boat', 'snow', ['box', 'cow', 'book'], 'long o'],
 ['pie', 'night', ['pin', 'pay', 'pig'], 'long i'], ['moon', 'blue', ['mud', 'book', 'bone'], 'long “oo”'], ['cow', 'house', ['low', 'cool', 'coat'], '“ow”'],
 ['boy', 'coin', ['bone', 'bay', 'cone'], '“oy”'], ['car', 'farm', ['care', 'cat', 'fair'], '“ar”'], ['her', 'bird', ['here', 'hair', 'beard'], '“er”'], ['saw', 'ball', ['say', 'sand', 'bowl'], '“aw”']
].forEach(([w, r, d, snd], i) => ph(i < 5 ? 1 : 2, 'Vowel sounds and their spellings', `Which word has the same vowel sound as <b>${w}</b>?`, [r, ...d],
  `Say ${Q(w)} out loud and stretch the vowel sound.\nSay each choice the same way and listen for that sound.\n${Q(r)} has the same ${snd} sound as ${Q(w)}, even though it is spelled with different letters.\nWhy not ${Q(d[0])}? ${Q(d[0])} shares letters with ${Q(w)}, but its vowel sound is different.`));

// Long or short vowel.
[['long', 'cake', ['cat', 'cap', 'can'], 'a'], ['long', 'bike', ['big', 'bit', 'bib'], 'i'], ['long', 'home', ['hop', 'hot', 'hog'], 'o'], ['long', 'cute', ['cut', 'cup', 'cub'], 'u'],
 ['short', 'pin', ['pine', 'pie', 'pile'], 'i'], ['short', 'hat', ['hate', 'hay', 'hail'], 'a'], ['short', 'not', ['note', 'nose', 'no'], 'o']
].forEach(([kind, r, d, v]) => ph(1, 'Long and short vowels', `Which word has a <b>${kind}</b> vowel sound?`, [r, ...d],
  `A long vowel says its own name. A short vowel makes a different, quicker sound.\nSay each word and listen to the vowel in the middle.\nIn ${Q(r)}, the ${v} is ${kind}.\nWhy look for a silent e or a vowel team? A silent e at the end, or two vowels together, often makes the vowel long.`));

// Adding an ending.
[['hop', 'ing', 'hopping', ['hoping', 'hopeing', 'hoppin'], 'The word has one short vowel and ends in one consonant, so double the last letter before adding the ending.'],
 ['make', 'ing', 'making', ['makeing', 'makking', 'makin'], 'The word ends in a silent e, so drop the e before adding an ending that starts with a vowel.'],
 ['cry', 'ed', 'cried', ['cryed', 'cryd', 'cride'], 'The word ends in a consonant and y, so change the y to i before adding the ending.'],
 ['run', 'ing', 'running', ['runing', 'runeing', 'runnin'], 'The word has one short vowel and ends in one consonant, so double the last letter before adding the ending.'],
 ['smile', 'ed', 'smiled', ['smileed', 'smilled', 'smild'], 'The word ends in a silent e, so only a d is added.'],
 ['baby', 's', 'babies', ['babys', 'babyes', 'babbies'], 'The word ends in a consonant and y, so change the y to i and add es.'],
 ['stop', 'ed', 'stopped', ['stoped', 'stopt', 'stopd'], 'The word has one short vowel and ends in one consonant, so double the last letter before adding the ending.'],
 ['fox', 'es', 'foxes', ['foxs', 'foxies', 'foxxes'], 'Words that end in x, s, ch or sh add es.']
].forEach(([w, e, r, d, rule], i) => ph(i < 4 ? 2 : 3, 'Adding endings to words', `Which is the right way to spell <b>${w}</b> + <b>${e}</b>?`, [r, ...d],
  `Look at how the word ${Q(w)} ends before you add anything.\n${rule}\nSo ${w} + ${e} is spelled ${Q(r)}.\nWhy not ${Q(d[0])}? It skips the spelling change this word needs.`));

// Prefixes and suffixes.
[['unhappy', 'not happy', ['happy again', 'very happy', 'a person who is happy'], 'un', 'not'], ['retell', 'tell again', ['not tell', 'tell before', 'a person who tells'], 're', 'again'],
 ['careful', 'full of care', ['without care', 'care again', 'not caring'], 'ful', 'full of'], ['helpless', 'without help', ['full of help', 'help again', 'a person who helps'], 'less', 'without'],
 ['unlock', 'the opposite of lock', ['lock again', 'lock tightly', 'a person who locks'], 'un', 'not or the opposite of'], ['redo', 'do again', ['not do', 'do badly', 'done before'], 're', 'again'],
 ['painter', 'a person who paints', ['paint again', 'without paint', 'full of paint'], 'er', 'a person who'], ['quickly', 'in a quick way', ['not quick', 'a person who is quick', 'quick again'], 'ly', 'in a way that is']
].forEach(([w, r, d, part, means], i) => ph(i < 4 ? 2 : 3, 'Word parts: prefixes and suffixes', `What does the word <b>${w}</b> mean?`, [r, ...d],
  `Find the base word inside ${Q(w)} and the part that was added to it.\nThe added part is ${Q(part)}, which means ${Q(means)}.\nPut the two meanings together: ${Q(w)} means ${Q(r)}.\nWhy learn word parts? They unlock many new words. Once you know ${Q(part)}, you can figure out other words that have it.`));

// Break a word into syllables.
[['kitten', 'kit-ten', ['ki-tten', 'kitt-en', 'k-itten'], 'A double consonant splits between the two matching letters.'],
 ['basket', 'bas-ket', ['ba-sket', 'bask-et', 'b-asket'], 'Two consonants sit between the vowels, so the word splits between them.'],
 ['paper', 'pa-per', ['pap-er', 'p-aper', 'pape-r'], 'The first vowel says its name, so the first syllable ends with that vowel.'],
 ['pencil', 'pen-cil', ['pe-ncil', 'penc-il', 'p-encil'], 'Two consonants sit between the vowels, so the word splits between them.'],
 ['bathtub', 'bath-tub', ['ba-thtub', 'bat-htub', 'batht-ub'], 'A compound word splits between its two smaller words.'],
 ['window', 'win-dow', ['wi-ndow', 'wind-ow', 'w-indow'], 'Two consonants sit between the vowels, so the word splits between them.']
].forEach(([w, r, d, rule]) => ph(2, 'Breaking words into syllables', `Which shows the right way to break the word <b>${w}</b> into syllables?`, [r, ...d],
  `Clap the word ${Q(w)} and count the beats. Each beat is a syllable, and each syllable has one vowel sound.\n${rule}\nSo the word breaks as ${r}.\nWhy break words into syllables? A long word is easier to read one small part at a time.`));

/* ---------- Writing (printed) ---------- */
n = 0;
const wr = (diff, skill, cc, stem, choices, why) => mk('lang', ++n, diff, { align: { CCSS: cc }, skill, stem, choices, why });
const CAP = 'Capitals and end marks', SEN = 'Complete sentences', WF = 'Using the right form of a word', PUN = 'Apostrophes and commas', PAR = 'Building a paragraph';
wr(1, CAP, 'L.2.2', 'Which sentence is written correctly?', ['My dog likes to run.', 'my dog likes to run.', 'My dog likes to run', 'my Dog likes to run.'],
  'Check two things: how the sentence starts and how it ends.\nA sentence starts with a capital letter.\nA telling sentence ends with a period.\nOnly “My dog likes to run.” has both.\nWhy? Capitals and end marks show a reader where each idea starts and stops.');
wr(1, CAP, 'L.2.2a', 'Which sentence is written correctly?', ['We went to the park on Friday.', 'We went to the park on friday.', 'we went to the park on Friday.', 'We went to the Park on friday.'],
  'Look for words that are names.\nThe names of days of the week start with a capital letter. So does the first word of a sentence.\n“Friday” is a day, so it needs a capital F. “park” is not a name here, so it stays small.\nThe correct sentence is “We went to the park on Friday.”');
wr(2, CAP, 'L.2.2a', 'Which sentence is written correctly?', ['Mia and Ben live on Oak Street.', 'Mia and ben live on Oak Street.', 'Mia and Ben live on oak street.', 'mia and Ben live on Oak street.'],
  'Look for words that name one special person or place.\nNames of people and the names of streets start with capital letters.\n“Mia,” “Ben” and “Oak Street” are all names.\nThe correct sentence is “Mia and Ben live on Oak Street.”');
wr(1, CAP, 'L.2.2', 'Which end mark belongs at the end of this sentence?<br><br><b>Where is my blue hat</b>', ['a question mark (?)', 'a period (.)', 'an exclamation mark (!)', 'a comma (,)'],
  'Read the sentence out loud. Is it telling something or asking something?\nIt begins with “Where,” and it asks for an answer.\nAn asking sentence ends with a question mark.\nWhy not a period? A period ends a sentence that tells something.');
wr(1, SEN, 'L.2.1f', 'Which one is a complete sentence?', ['The frog jumped into the pond.', 'Jumped into the pond.', 'The little green frog.', 'Into the pond with a splash.'],
  'A complete sentence tells who or what, and what they do.\nAsk two questions of each choice: Who? Did what?\n“The frog” (who) “jumped into the pond” (did what). It has both parts.\nWhy not “Jumped into the pond.”? It does not say who jumped.');
wr(2, SEN, 'L.2.1f', 'Which one is a complete sentence?', ['My sister plays the drums.', 'Plays the drums loudly.', 'My sister and her drums.', 'After school on Monday.'],
  'A complete sentence tells who or what, and what they do.\nAsk two questions of each choice: Who? Does what?\n“My sister” (who) “plays the drums” (does what). It has both parts.\nWhy not “My sister and her drums.”? It names someone but never says what she does.');
wr(1, PUN, 'L.2.2c', 'Which word means the same as <b>do not</b>?', ['don’t', 'dont', 'do’nt', 'don,t'],
  'A contraction squeezes two words into one.\nAn apostrophe goes where a letter was taken out.\nIn “do not,” the o in “not” is taken out, so the apostrophe goes between n and t: don’t.\nWhy not “dont”? Without the apostrophe, nothing shows that a letter is missing.');
wr(2, PUN, 'L.2.2c', 'Which word correctly completes the sentence?<br><br><b>_____ going to the zoo today.</b> (We are)', ['We’re', 'Were', 'Wer’e', 'We’ar'],
  'A contraction squeezes two words into one.\nAn apostrophe goes where a letter was taken out.\nIn “We are,” the a is taken out, so the apostrophe takes its place: We’re.\nWhy not “Were”? “Were” is a different word, as in “We were late.”');
wr(2, PUN, 'L.2.2c', 'The hat belongs to Sam. Which is the right way to write this?', ['Sam’s hat', 'Sams hat', 'Sams’ hat', 'Sam hat’s'],
  'Find the owner. Who has the hat?\nTo show that one person owns something, add an apostrophe and s to the owner’s name.\nThe owner is Sam, so write Sam’s hat.\nWhy not “Sams hat”? Without the apostrophe, it does not show that the hat belongs to Sam.');
wr(2, WF, 'L.2.1b', 'Which word correctly completes the sentence?<br><br><b>I lost one tooth last week. Now I have lost two _____.</b>', ['teeth', 'tooths', 'toothes', 'teeths'],
  'Most words add s to mean more than one, but some words change in a special way.\n“Tooth” is one of the special words. Think of how you say it when you brush.\nOne tooth, two teeth.\nWhy not “tooths”? It follows the usual rule, but this word does not use that rule.');
wr(2, WF, 'L.2.1b', 'Which word correctly completes the sentence?<br><br><b>One child is on the swing. Three _____ are on the slide.</b>', ['children', 'childs', 'childrens', 'childes'],
  'Most words add s to mean more than one, but some words change in a special way.\n“Child” is one of the special words.\nOne child, three children.\nWhy not “childrens”? “Children” already means more than one, so it does not need an s.');
wr(2, WF, 'L.2.1d', 'Which word correctly completes the sentence?<br><br><b>Yesterday, I _____ to the store with Dad.</b>', ['went', 'goed', 'gone', 'going'],
  'The word “Yesterday” tells you this already happened.\nMost action words add ed for the past, but “go” changes in a special way.\nToday I go. Yesterday I went.\nWhy not “goed”? It follows the usual rule, but “go” does not use that rule.');
wr(2, WF, 'L.2.1d', 'Which word correctly completes the sentence?<br><br><b>Last night, Dad _____ us a story.</b>', ['told', 'telled', 'tell', 'tells'],
  'The words “Last night” tell you this already happened.\nMost action words add ed for the past, but “tell” changes in a special way.\nToday Dad tells. Last night Dad told.\nWhy not “telled”? It follows the usual rule, but “tell” does not use that rule.');
wr(2, WF, 'L.2.1c', 'Which word correctly completes the sentence?<br><br><b>I made this card all by _____.</b>', ['myself', 'meself', 'me', 'I'],
  'Who made the card, and who is the sentence talking about at the end?\nWhen the same person does the action and is named again, use a word that ends in “self.”\nThe person is “I,” so the word is “myself.”\nWhy not “me”? “By me” does not mean “alone, with no help,” which is what the sentence is saying.');
wr(2, WF, 'L.2.1e', 'Which word correctly completes the sentence?<br><br><b>The turtle walked _____ across the road.</b>', ['slowly', 'slow', 'slower', 'slowest'],
  'What is the missing word telling about: the turtle, or how it walked?\nA word that tells how an action is done often ends in ly.\nThe turtle walked slowly.\nWhy not “slow”? “Slow” describes a thing, as in “a slow turtle.” Here the word describes the walking.');
wr(1, PUN, 'L.2.2b', 'Elena is writing a letter to her grandma. Which greeting is written correctly?', ['Dear Grandma,', 'Dear, Grandma', 'Dear Grandma.', 'dear grandma,'],
  'A letter starts with a greeting on its own line.\nThe greeting starts with a capital letter, and the name has a capital letter, too.\nA comma goes after the name: Dear Grandma,\nWhy not “Dear, Grandma”? The comma belongs at the end of the greeting, after the name.');
wr(1, PUN, 'L.2.2b', 'Elena is ending her letter. Which closing is written correctly?', ['Your friend,', 'Your, friend', 'Your friend.', 'your Friend,'],
  'A letter ends with a closing, and then the writer signs a name under it.\nOnly the first word of the closing gets a capital letter.\nA comma goes at the end of the closing: Your friend,\nWhy not “Your friend.”? A closing ends with a comma, because the name comes next.');
wr(2, 'Spelling', 'L.2.2d', 'Which word is spelled correctly?', ['cage', 'caje', 'kage', 'cadge'],
  'Say the word slowly: it rhymes with “page.”\nAt the end of a word, the “j” sound after a long vowel is spelled ge.\nThe first sound is spelled with c, as in “cat.”\nSo the word is spelled cage.');
wr(2, 'Spelling', 'L.2.2d', 'Which word is spelled correctly?', ['boil', 'boyl', 'boyal', 'boile'],
  'Say the word slowly and listen for the “oy” sound in the middle.\nIn the middle of a word, that sound is usually spelled oi. At the end of a word, it is usually spelled oy, as in “toy.”\nThe sound is in the middle here, so the word is spelled boil.');
wr(2, SEN, 'L.2.1f', 'Which sentence is the best way to put these two sentences together?<br><br><b>The cat is black. The cat is small.</b>', ['The cat is small and black.', 'The cat is black the cat is small.', 'The cat is black, small cat.', 'The black cat is and small.'],
  'Both sentences are about the same cat, so the words “The cat is” do not need to be said twice.\nKeep the two describing words and join them with “and.”\n“The cat is small and black.” says both ideas in one smooth sentence.\nWhy not “The cat is black the cat is small.”? It runs two sentences together with nothing joining them.');
wr(2, SEN, 'L.2.1f', 'Which word best completes the sentence?<br><br><b>I was tired, _____ I went to bed early.</b>', ['so', 'but', 'or', 'because'],
  'Read the two parts. How does the second part connect to the first?\nBeing tired is the reason. Going to bed early is what happened next.\nThe word “so” shows what happened because of something.\nWhy not “because”? “Because” comes before a reason, and going to bed early is not the reason for being tired.');
wr(2, PAR, 'W.2.3', 'Leo is writing the steps for making a sandwich. Which sentence should come <b>first</b>?', ['First, get two slices of bread.', 'Next, spread the jam on the bread.', 'Last, put the two slices together.', 'Then, eat your sandwich.'],
  'Steps go in the order you do them.\nLook at the first word of each sentence. These order words are clues.\n“First” starts the steps. “Next” and “Then” come in the middle, and “Last” comes at the end.\nWhy does order matter? A reader who follows the steps out of order cannot make the sandwich.');
wr(2, PAR, 'W.2.1', 'Read the paragraph.<br><br><b>Dogs are great pets. They play fetch with you. They keep you company when you are sad.</b><br><br>Which sentence is the best ending for this paragraph?', ['That is why I think dogs are the best pets.', 'My cousin lives far away.', 'Fish swim in water.', 'I like pizza for lunch.'],
  'What is the whole paragraph about?\nEvery sentence gives a reason that dogs are great pets.\nA good ending sentence wraps up that same idea.\n“That is why I think dogs are the best pets.” closes the paragraph.\nWhy not the others? They bring up new topics that the paragraph is not about.');
wr(2, PAR, 'W.2.2', 'Read the paragraph. The first sentence is missing.<br><br><b>_____ You need a hat. You need mittens. You need warm boots.</b><br><br>Which sentence is the best beginning?', ['You need warm clothes on a snowy day.', 'Summer is my favorite season.', 'Mittens are hard to find.', 'Boots come in many colors.'],
  'A beginning sentence tells what the whole paragraph is about.\nLook at the details: a hat, mittens and warm boots. What do they have in common?\nThey are all warm clothes for cold weather.\n“You need warm clothes on a snowy day.” covers every detail.\nWhy not “Mittens are hard to find.”? It is about only one of the details.');
wr(2, PAR, 'W.2.2', 'Read the paragraph.<br><br><b>(1) Bees make honey. (2) They live in a hive. (3) My bike is red. (4) Bees visit many flowers.</b><br><br>Which sentence does <b>not</b> belong?', ['Sentence 3', 'Sentence 1', 'Sentence 2', 'Sentence 4'],
  'First decide what the paragraph is about.\nSentences 1, 2 and 4 all tell facts about bees.\nSentence 3 is about a bike, which has nothing to do with bees.\nWhy take it out? A paragraph should stay on one topic so the reader does not get lost.');
wr(3, PAR, 'W.2.1', 'Lena is writing that recess should be longer. Which sentence gives a <b>reason</b> for her opinion?', ['Kids need time to move and play.', 'Recess is after lunch.', 'Our playground has two slides.', 'I have recess with my friend Tia.'],
  'An opinion is what someone thinks. A reason tells why.\nAsk of each choice: does this explain why recess should be longer?\n“Kids need time to move and play.” explains why more recess would help.\nWhy not “Recess is after lunch.”? It is a fact about recess, but it does not tell why recess should be longer.');
wr(3, 'Choosing the best word', 'L.2.5b', 'Which word means to throw something <b>very hard</b>?', ['hurl', 'toss', 'drop', 'hold'],
  'These words are close in meaning, but they are not equally strong.\n“Toss” means to throw gently. “Drop” means to let go. “Hold” means to keep.\n“Hurl” means to throw with a lot of force.\nWhy choose the exact word? It helps the reader picture just what happened.');

/* ---------- Listening clips ---------- */
const clip = (title, intro, paras, diff = 1) => ({ title, intro, paras, diff, listen: true });
const passages = {
  'al2-l-snow': clip('Pip Sees Snow', 'You will listen to a story.', [
    'Pip was a small brown puppy. One morning, he looked out the window. The whole yard was white!',
    'Pip ran outside. The white stuff was cold on his paws. He sniffed it, and it stuck to his nose. He sneezed.',
    'Then Pip saw the children next door. They were rolling big white balls to make a snowman. Pip jumped into the snow and rolled, too.',
    'When Pip came inside, he was wet and tired. He curled up by the heater and fell asleep with a happy sigh.']),
  'al2-l-ducks': clip('How Ducks Stay Dry', 'You will listen to a short talk about ducks.', [
    'Have you ever watched a duck swim in a pond? The duck is in the water all day, but its body stays dry.',
    'A duck has a special spot near its tail that makes oil. The duck rubs its bill on that spot. Then it spreads the oil all over its feathers.',
    'Water cannot soak through oil. So the water rolls right off the duck in little drops.',
    'Under the oily feathers are soft, fluffy feathers called down. The down keeps the duck warm, even on a cold day.'], 2),
  'al2-l-library': clip('Library Day', 'You will listen to a morning announcement at a school.', [
    'Good morning, Maple School! Today is Library Day for all second graders.',
    'Your class will visit the library after lunch. Each student may check out two books.',
    'Please remember to bring back the books you borrowed last week. Put them in the blue bin by the library door.',
    'If you forgot your books, do not worry. You can bring them tomorrow. Happy reading!']),
  'al2-l-ant': clip('The Ant and the Big Crumb', 'You will listen to a story.', [
    'An ant found a big cookie crumb on the path. "This will feed my whole family," she said.',
    'She pushed the crumb. It did not move. She pulled the crumb. It still did not move.',
    'A beetle walked by and laughed. "That crumb is too big for you. Give up!"',
    'The ant did not give up. She ran home and came back with five sisters. Together they lifted the crumb and carried it all the way home.'], 2),
  'al2-l-seed': clip('From Seed to Sunflower', 'You will listen to a short talk about how a sunflower grows.', [
    'A sunflower starts as a small striped seed. First, the seed is planted in the soil.',
    'Rain and warm sun help the seed wake up. A tiny root grows down, and a green shoot grows up.',
    'Next, the stem grows taller and taller. Some sunflowers grow taller than a grown-up!',
    'Last, a big yellow flower opens at the top. The middle of the flower is full of new seeds. Birds love to eat them.'], 2),
  'al2-l-tools': clip('Grandpa\'s Toolbox', 'You will listen to a story.', [
    'The door of the birdhouse was hanging by one nail. "The birds cannot use it like that," said Ava.',
    'Grandpa opened his old red toolbox. He let Ava pick the tools. She took a small hammer and two nails.',
    'Grandpa held the door still. Ava tapped the nails in, one at a time. Tap, tap, tap.',
    'The next morning, a little blue bird flew into the birdhouse with a piece of grass in its beak. Ava smiled. "It is building a nest," she whispered.'])
};
n = 0;
const li = (psg, diff, skill, stem, choices, why) => mk('listen', ++n, diff, { align: { CCSS: 'SL.2.2' }, psg, skill, stem, choices, why });
const KD = 'Listening for key details', MI = 'Listening for the main idea', OR = 'Listening for the order of events';
li('al2-l-snow', 1, KD, 'What did Pip see when he looked out the window?', ['The yard was white.', 'The yard was full of leaves.', 'A cat was in the yard.', 'It was raining hard.'],
  'Think back to the start of the story, when Pip is at the window.\nThe story says, “The whole yard was white!”\nThe white stuff was snow.\nWhy listen for the beginning? The start of a story often tells what the story will be about.');
li('al2-l-snow', 1, KD, 'What were the children next door doing?', ['making a snowman', 'riding sleds', 'throwing snowballs at Pip', 'shoveling the path'],
  'Think about the part where Pip sees the children.\nThey were “rolling big white balls to make a snowman.”\nSo the children were making a snowman.\nWhy not sleds? The story never talks about sleds.');
li('al2-l-snow', 2, MI, 'How does Pip feel about the snow at the end of the story?', ['happy', 'scared', 'angry', 'sad'],
  'Listen for how the story ends.\nPip rolled in the snow and played. Then he fell asleep “with a happy sigh.”\nThose clues show that Pip was happy.\nWhy not scared? Pip ran right out and jumped into the snow.');
li('al2-l-ducks', 2, KD, 'What does a duck spread on its feathers?', ['oil', 'mud', 'water', 'sand'],
  'Think about the part that tells what the duck does with its bill.\nA spot near the duck’s tail makes oil. The duck spreads the oil over its feathers.\nSo the answer is oil.\nWhy does it matter? The oil is what keeps the water out.');
li('al2-l-ducks', 2, MI, 'What is this talk mostly about?', ['how a duck stays dry in the water', 'what ducks like to eat', 'where ducks build nests', 'how fast ducks can fly'],
  'Ask yourself: what did almost every part of the talk tell about?\nThe talk began with a duck that stays dry. Then it explained the oil and the feathers.\nSo the talk is mostly about how a duck stays dry.\nWhy not what ducks eat? The talk never said what ducks eat.');
li('al2-l-ducks', 2, KD, 'What do the soft feathers called down do?', ['keep the duck warm', 'help the duck fly fast', 'make the oil', 'help the duck find food'],
  'Think about the last part of the talk.\nIt said the down “keeps the duck warm, even on a cold day.”\nSo the down keeps the duck warm.\nWhy not make the oil? The oil comes from a spot near the duck’s tail.');
li('al2-l-library', 1, KD, 'When will the class visit the library?', ['after lunch', 'before school', 'at recess', 'tomorrow morning'],
  'Listen for a time word in the announcement.\nIt said, “Your class will visit the library after lunch.”\nSo the visit is after lunch.\nWhy not tomorrow? Tomorrow is when you may bring books you forgot.');
li('al2-l-library', 1, KD, 'How many books may each student check out?', ['two', 'one', 'three', 'five'],
  'Listen for a number in the announcement.\nIt said, “Each student may check out two books.”\nSo the answer is two.\nWhy listen for numbers? Announcements often give numbers and times you need to remember.');
li('al2-l-library', 2, KD, 'Where should students put the books they bring back?', ['in the blue bin by the library door', 'on the teacher’s desk', 'in their backpacks', 'on the shelf in the classroom'],
  'Think about the part that talks about last week’s books.\nIt said to put them “in the blue bin by the library door.”\nSo the books go in the blue bin.\nWhy not the teacher’s desk? The announcement never said that.');
li('al2-l-ant', 2, KD, 'What did the beetle tell the ant to do?', ['give up', 'ask for help', 'eat the crumb', 'push harder'],
  'Think about what the beetle said when it walked by.\nThe beetle laughed and said, “That crumb is too big for you. Give up!”\nSo the beetle told the ant to give up.\nWhy not ask for help? Getting help was the ant’s own idea.');
li('al2-l-ant', 2, OR, 'What did the ant do <b>after</b> the beetle laughed?', ['She ran home to get her sisters.', 'She pushed the crumb for the first time.', 'She ate the crumb by herself.', 'She found the crumb on the path.'],
  'Put the events in order in your mind.\nFirst the ant found the crumb. Then she pushed and pulled. Then the beetle laughed.\nAfter that, she “ran home and came back with five sisters.”\nWhy not finding the crumb? That happened at the very beginning.');
li('al2-l-ant', 3, MI, 'What lesson does this story teach?', ['Working together can get a hard job done.', 'Small animals should stay at home.', 'It is wrong to eat cookies.', 'Beetles are stronger than ants.'],
  'Think about the problem and how it was solved.\nThe ant could not move the crumb alone. With five sisters, she carried it home.\nThe lesson is that working together can get a hard job done.\nWhy not the beetle answer? The beetle did not lift anything in the story.');
li('al2-l-seed', 2, OR, 'What happens <b>first</b>?', ['The seed is planted in the soil.', 'A yellow flower opens.', 'The stem grows tall.', 'Birds eat the new seeds.'],
  'Listen for order words like first, next and last.\nThe talk said, “First, the seed is planted in the soil.”\nSo planting the seed comes first.\nWhy not the flower? The flower opens last.');
li('al2-l-seed', 2, KD, 'What helps the seed wake up?', ['rain and warm sun', 'wind and snow', 'birds and bees', 'rocks and sand'],
  'Think about the part right after the seed is planted.\nIt said, “Rain and warm sun help the seed wake up.”\nSo the answer is rain and warm sun.\nWhy not birds? Birds come at the end, to eat the new seeds.');
li('al2-l-seed', 2, KD, 'What is in the middle of the big yellow flower?', ['new seeds', 'a tiny root', 'a green shoot', 'soil'],
  'Think about the last part of the talk.\nIt said, “The middle of the flower is full of new seeds.”\nSo the middle holds new seeds.\nWhy not a root? The root grows down into the soil at the start.');
li('al2-l-tools', 2, KD, 'What was wrong with the birdhouse?', ['Its door was hanging by one nail.', 'Its roof had a hole.', 'It had fallen out of the tree.', 'It was too small for birds.'],
  'Think back to the very beginning of the story.\nIt said, “The door of the birdhouse was hanging by one nail.”\nSo the door was the problem.\nWhy listen for the problem? In a story, the problem tells you what the characters will try to fix.');
li('al2-l-tools', 2, KD, 'Which tools did Ava pick?', ['a small hammer and two nails', 'a saw and some glue', 'a paintbrush and paint', 'a shovel and a rake'],
  'Think about the part with the red toolbox.\nAva “took a small hammer and two nails.”\nSo she picked a hammer and nails.\nWhy not glue? The story never talks about glue.');
li('al2-l-tools', 3, MI, 'Why did Ava smile at the end of the story?', ['A bird began to use the birdhouse she fixed.', 'Grandpa gave her the toolbox.', 'She found a blue feather.', 'She finished painting the birdhouse.'],
  'Think about what Ava saw the next morning.\nA little blue bird flew into the birdhouse with grass to build a nest.\nAva fixed the door so birds could use it, and now one was moving in.\nWhy not the toolbox? Grandpa let her pick tools, but he did not give the toolbox away.');

/* ---------- Text-dependent writing ---------- */
Object.assign(passages, {
  'al2-w-beavers': { title: 'Busy Beavers', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'Beavers are animals that build their own homes. A beaver home is called a lodge.',
    'First, a beaver cuts down small trees with its strong front teeth. Then it drags the sticks and branches into the water.',
    'The beaver piles the sticks into a big heap. It packs mud between the sticks to hold them together.',
    'The door of the lodge is under the water. That keeps animals like foxes from getting in. Inside, the beaver family stays safe and dry.'] },
  'al2-w-mitten': { title: 'The Lost Mitten', diff: 2, intro: 'Read this story. Then you will write about it.', paras: [
    'Nora pulled on her coat. She found one red mitten in her pocket. Where was the other one?',
    'Nora looked under her bed. She looked in her backpack. No mitten.',
    'Then Nora stopped to think. "Where did I last have it?" she asked herself. She remembered making a snow fort in the yard after school.',
    'Nora ran outside. There, on top of the snow fort, sat her red mitten. "Thinking works better than just looking," she laughed.'] },
  'al2-w-sleep': { title: 'Why We Need Sleep', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'Every night, you close your eyes and go to sleep. But your body is still busy.',
    'While you sleep, your body grows. It also fixes small cuts and sore muscles.',
    'Sleep helps your brain, too. Your brain sorts out the things you learned that day. That helps you remember them.',
    'Children who get enough sleep feel happier and can pay attention at school. Most second graders need about ten hours of sleep each night.'] },
  'al2-w-swing': { title: 'One Swing', diff: 2, intro: 'Read this story. Then you will write about it.', paras: [
    'There was only one swing at the little park. Dev got to it first. He pumped his legs and flew high.',
    'A girl named June stood by the pole and waited. She waited a long time. Her shoulders dropped.',
    'Dev saw her face. He dragged his feet to stop. "Do you want a turn?" he asked. "We can count to fifty and then switch."',
    'June grinned and hopped on. They took turns all afternoon. When it was time to go home, Dev had a new friend.'] }
});
n = 0;
const tdw = (psg, cc, stem, plan, rubric, model) => items.push({ id: `al2-resp-${String(++n).padStart(2, '0')}`, cat: 'resp', type: 'write', solo: true, essay: true, own: true, diff: 2, align: { CCSS: cc }, psg, stem, plan, rubric, model,
  len: 'Write one paragraph with at least 4 sentences.', skill: 'Writing about a text' });
const RUB = ['Starts with a sentence that answers the question', 'Uses at least two details from the text', 'Sentences are in an order that makes sense', 'Ends with a closing sentence', 'Uses capital letters and end marks'];
tdw('al2-w-beavers', 'W.2.2, RI.2.1', 'Write a paragraph that explains how a beaver builds its home. Use details from the article.',
  ['Start by telling what your paragraph is about.', 'Tell the steps in order. Use words like first, next and last.', 'End with a closing sentence.'], RUB,
  'A beaver builds its home in steps. First, it cuts down small trees with its teeth. Next, it drags the sticks into the water and piles them up. Then it packs mud between the sticks. The lodge keeps the beaver family safe and dry.');
tdw('al2-w-mitten', 'W.2.1, RL.2.3', 'How does Nora solve her problem? Write a paragraph. Use details from the story.',
  ['Start by telling what Nora’s problem is.', 'Tell what she tries, and what works in the end.', 'End with a closing sentence.'], RUB,
  'Nora cannot find her red mitten. At first she looks under her bed and in her backpack, but it is not there. Then she stops to think about where she last had it. She remembers the snow fort and finds the mitten on top of it. Nora solves her problem by thinking.');
tdw('al2-w-sleep', 'W.2.2, RI.2.1', 'Write a paragraph that explains why sleep is important. Use at least two reasons from the article.',
  ['Start by telling what your paragraph is about.', 'Give two or more reasons from the article.', 'End with a closing sentence.'], RUB,
  'Sleep is important for many reasons. One reason is that your body grows while you sleep. Another reason is that your brain sorts out what you learned, so you can remember it. Sleep also helps children feel happy and pay attention. That is why second graders need about ten hours of sleep.');
tdw('al2-w-swing', 'W.2.1, RL.2.3', 'What does Dev do that shows he is kind? Write a paragraph. Use details from the story.',
  ['Start by telling who Dev is and what he is doing.', 'Tell what he notices and what he does about it.', 'End with a closing sentence.'], RUB,
  'Dev shows he is kind at the park. He is on the only swing, and he sees that June has waited a long time. He stops and asks if she wants a turn. He even makes a plan to count to fifty and then switch. Because Dev shares, he makes a new friend.');

put('AL-R2', passages, items);
put('TN-R2', passages, items.filter(it => it.cat === 'phon' || it.cat === 'lang' || it.cat === 'resp')); // Tennessee optional grade 2 (items/state-tests2.js)
put('IN-R2', {}, items.filter(it => it.cat === 'phon')); // Indiana IREAD segment 1 phonics (items/state-in.js)
}
