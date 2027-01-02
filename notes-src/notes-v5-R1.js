/* ===== Owl Notes: grade 1 reading (2026-12-29). Format: notes-v0-k2kit.js. Checked against RF.1, RL.1, RI.1 and L.1. A letter between two lines, like /m/, is its sound. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, tbl, boxes, lines } = window.OWL_NOTE_K2PIC;
const row = (l, on, cap) => svg(cap ? 72 : 60, boxes(l, 12, on) + (cap ? T(160, 66, cap, B) : ''));
const P = {
 rhyme: tbl(['Sound the same', 'Spelled the same way', 'Spelled another way'], [['rain', 'train', 'cane'], ['light', 'night', 'bite'], ['blue', 'true', 'shoe']]),
 vowels: tbl(['Letter', 'Short sound', 'Words'], [['a', 'as in apple', 'cat, map'], ['e', 'as in egg', 'bed, ten'], ['i', 'as in itch', 'pig, sit'], ['o', 'as in octopus', 'hot, box'], ['u', 'as in up', 'cup, run']]),
 parts: svg(76, boxes(['pic', 'nic'], 10, [0, 1]) + T(160, 66, '2 vowels you can hear, so 2 syllables', B)),
 digraph: tbl(['Letters', 'At the start', 'At the end'], [['sh', 'ship', 'fish'], ['ch', 'chin', 'lunch'], ['th', 'thin, this', 'bath'], ['wh', 'when', '(not at the end)']]),
 longv: tbl(['Short', 'Add silent e', 'Long sound'], [['cap', 'cape', 'a says its name'], ['kit', 'kite', 'i says its name'], ['hop', 'hope', 'o says its name'], ['cub', 'cube', 'u says its name']]),
 dec: svg(76, boxes(['sh', 'i', 'p'], 10, [0]) + T(160, 66, 'see the team first: sh', B)),
 snd: svg(76, boxes(['s', 't', 'o', 'p'], 10, [0]) + T(160, 66, 'take s away, and you have “top”', B)),
 spell: tbl(['You hear', 'Write', 'Words'], [['k at the end', 'ck', 'duck, sock'], ['f at the end', 'ff', 'cliff, puff'], ['long a', 'a_e or ai', 'cake, rain'], ['s at the end', 'ss', 'kiss, grass']]),
 sight: row(['said', 'was', 'they', 'come'], [0, 1, 2, 3], 'the letters play a trick'),
 endings: tbl(['Ending', 'What it tells', 'Words'], [['-s, -es', 'more than one', 'cats, boxes'], ['-ing', 'it is happening now', 'jumping'], ['-ed', 'it already happened', 'jumped']]),
 opp: tbl(['Word', 'Opposite'], [['up', 'down'], ['full', 'empty'], ['early', 'late'], ['happy', 'unhappy']]),
 group: tbl(['Fruit', 'Tools', 'Weather'], [['apple', 'hammer', 'rain'], ['grape', 'saw', 'wind'], ['peach', 'drill', 'snow']]),
 story: lines([['Beginning', 'who, where, and a problem'], ['Middle', 'what they try'], ['End', 'how it works out'], ['Lesson', 'what the story teaches']], 88),
 info: lines([['Title', 'tells the topic'], ['Heading', 'tells what a part is about'], ['Caption', 'tells about a picture'], ['Glossary', 'tells what words mean']], 88),
 fo: lines([['Fact', 'Bees make honey.'], ['Opinion', 'Honey tastes better than jam.'], ['Clue words', 'best, better, I think, I like']], 92),
 caps: lines([['Name', 'Rosa and Ben'], ['Date', 'May 4, 2027'], ['List', 'eggs, milk, and bread'], ['Question', 'Where is Ben?']], 84),
 gram: tbl(['Noun', 'Pronoun', 'Verb'], [['girl', 'she', 'runs'], ['Max', 'he', 'reads'], ['cats', 'they', 'sleep'], ['ball', 'it', 'rolls']])
};
window.OWL_NOTE_K2('R1', 'Reading', [['Hearing sounds', ['rhyme', 'snd', 'parts']], ['Reading and spelling words', ['vowels', 'digraph', 'longv', 'dec', 'spell', 'sight', 'endings']], ['What words mean', ['opp', 'group']], ['Stories and facts', ['story', 'info', 'fo']], ['Writing sentences', ['caps', 'gram']]], ['vowels', 'digraph', 'story', 'caps'], P, `
# rhyme | Rhyming words
b: You know that rhymes sound the same at the end. Now you will see that some rhymes look the same, like rain and train, and some do not, like blue and shoe.
w: Rhyme = To have the same ending sound. | Spelling pattern = Letters that often go together, such as -ight. | Poem = Writing with lines, and often with rhymes. | Line = One row of a poem.
r: Listen first. Your ears decide if words rhyme. | Look for a spelling pattern. It helps you read new words. | The same letters do not always rhyme. | In a poem, the rhyming words are often at the ends of the lines.
c: All the words in a row rhyme, even if they are spelled in different ways.
x: Which word rhymes with boat: coat, boot or bat? | Say boat. The end is /oat/. | Say each word out loud. | Only coat has the same end. => Coat
y: Do these words rhyme: said and red? | They do not look alike. | Say them out loud: s-e-d, r-e-d. | They sound the same at the end. => Yes
o: Do not trust your eyes alone. “Word” and “lord” look alike at the end, but they do not rhyme.
t: Ears first, then eyes.
l: You use rhymes to remember songs and to guess the next word of a poem.
g: Read a poem together and ask your child to find the rhyming pairs. Then look at the spelling. Do the words look alike, too?
q: Does “fly” rhyme with “sky”? => Yes | Does “pin” rhyme with “pine”? => No | Which word rhymes with “feet”: “street” or “fit”? => “Street” | Say a word that rhymes with “chair.” => “Bear,” “hair,” “pear,” “stair” or another one | Find the two rhyming words: “The frog sat on a log in the rain.” => “Frog” and “log”
k: snd longv
dw: English has more than one way to spell some sounds. That is why “blue,” “shoe” and “two” rhyme and still look so different.
dx: Finish the poem: “The sun went down, the day was done. / We played and had a lot of ___.” The word must rhyme with “done” and mean “a good time.” | “Done” sounds like “dun.” | Which word rhymes with it and means a good time? => The word is “fun”: “We played and had a lot of fun.”
ds: Amy says that “done” and “bone” rhyme, because both end with o-n-e.
df: Say them out loud. “Done” rhymes with “sun.” “Bone” rhymes with “phone.”
dg: Name three words that rhyme with “play.” => “Day,” “say,” “stay,” “gray,” “they” or others | Which word does not rhyme: “light,” “kite,” “night” or “let”? => “Let” | Write two lines that rhyme about a cat. => One way: “I have a cat. / He sits on my hat.”
# vowels | Short vowel sounds
b: Every word has a vowel. In short words with one vowel in the middle, the vowel most often says its short sound: cat, bed, pig, hot, cup.
w: Vowel = a, e, i, o or u. | Short vowel = The sound in “cat,” “bed,” “pig,” “hot” and “cup.” | Consonant = A letter that is not a vowel. | Blend = To put the sounds together and say the word.
r: Find the vowel first. | One vowel with a consonant after it is most often short. | Say the short sound, and then blend. | Change the vowel, and you change the word: “bag,” “beg,” “big,” “bog,” “bug.”
c: Use the picture word to help you remember each sound.
x: Which word has the short e sound: bed, bead or bid? | Short e sounds like the start of egg. | B-e-d has that sound. | Bead has a long e, and bid has a short i. => Bed
y: Change the vowel in ham to make a word for something you do with your lips closed. | Ham has short a. | Try other vowels: hem, him, hum. | You hum with your lips closed. => Hum
o: Short e and short i sound almost alike. Smile a little wider for i, and drop your chin for e: “pin,” “pen.”
t: Say these words in a row: “apple,” “egg,” “itch,” “octopus,” “up.” They start with the five short vowels.
l: You use short vowels in most of the small words you read and write.
g: Write b_g and let your child fill in each vowel. Which ones make real words? Ask for a sentence with each one.
q: What vowel do you hear in “truck”? => Short u | Which word has a short o: “rock” or “rope”? => “Rock” | Read this: “The red hen sat.” Which two words have short e? => “Red” and “hen” | Change the a in “bag” to u. => “Bug” | Which word has a different vowel sound: “lamp,” “hand,” “tent” or “flag”? => “Tent”
k: dec longv spell
dw: The vowel is where your mouth is open. All the other letters stop or shape the air. That is why every word has a vowel sound.
dx: Put a vowel in each word so that the sentence makes sense: “The f_x r_n p_st the d_ck.” | The first word is an animal: fox. | The next word tells what it did: ran. | P_st is “past.” The last word is an animal that says “quack.” => The sentence is “The fox ran past the duck.”
ds: Joy reads “The pin is in my bag” as “The pen is in my bag.”
df: The word is p-i-n. The letter i has the first sound of “itch.” A pin and a pen are not the same thing.
dg: Read this: “mist,” “mast,” “must.” What changes? => Only the vowel | Name an animal with short i. => “Pig,” “fish,” “chick” or another one | How many real words can you make with t_p? => 3: “tap,” “tip” and “top”
# parts | Syllables and word parts
b: Every syllable has one vowel sound. If you hear two vowel sounds, the word has two syllables: pic-nic, rab-bit, sun-set.
w: Syllable = A word part with one vowel sound. | Compound word = Two words put together, such as “snowman.” | Split = Take a word apart. | Blend = Put the parts together.
r: Count the vowel sounds you hear. That is how many syllables there are. | Look for a small word inside a compound word. | Are two consonants in the middle? Split between them: rab-bit. | Read each part, and then blend them.
c: Read each part of “picnic,” and then say them fast.
x: How many syllables are in basket? | Say it: bas-ket. | You hear short a and short e. That is 2 vowel sounds. => 2
y: Read this word: napkin | Two consonants are in the middle: p and k. | Split between them: nap-kin. | Blend: napkin. => Napkin
o: A silent e does not count. “Cake” has two vowels, but you hear only one. So it has 1 syllable.
t: Hear a vowel, clap a part.
l: You use parts to read long words, such as “sandwich” on a menu.
g: Write a long word on paper, such as “sunset” or “rabbit,” and cut it between the parts. Let your child put it together and read it.
q: How many syllables are in “fantastic”? => 3 | Which two words make “raincoat”? => “Rain” and “coat” | How many syllables are in “jump”? => 1 | Split the word “muffin.” => muf-fin | How many syllables are in “watermelon”? => 4
k: vowels dec snd
dw: Long words look hard because you see many letters at once. In parts, each piece is a short word you can already read.
dx: Make as many compound words as you can: sun, rain, light, coat, bow, day | Start with “sun”: “sunlight,” “Sunday” (a name with a capital). | Start with “rain”: “raincoat,” “rainbow.” | Start with “day”: “daylight.” => You can make “sunlight,” “Sunday,” “raincoat,” “rainbow” and “daylight.”
ds: Hal says that “bike” has 2 syllables, because it has an i and an e.
df: Listen: you hear just one vowel sound, long i. The e is silent. “Bike” has 1 syllable.
dg: Say “sunflower” without “sun.” => “Flower” | Which word has more syllables: “spring” or “open”? => “Open” (2) | Put these parts in order: tas, fan, tic => “Fantastic”
# digraph | Digraphs: sh, ch, th, wh
b: Sometimes two letters work as a team and make one new sound. S and h make /sh/ as in ship. We call this team a digraph.
w: Digraph = Two letters that make one sound. | sh = The sound that means “be quiet.” | ch = The sound of a train: “choo-choo.” | th = Put your tongue between your teeth: “thin,” “this.” | wh = The start of “when” and “whale.”
r: Look for the team before you sound out the word. | Do not split the team. “Ship” is sh, i, p. | A team can be at the start or at the end. | The team th has two sounds. Say “thin” and “this.” | The team ck at the end makes the sound k, as in “duck.”
c: Find the team, say its one sound, and then read the rest.
x: Read this word: chop | See the team: ch. | Say its sound, then /o/ and /p/. | Blend: ch-o-p. => Chop
y: Which word has 3 sounds: wish, west or tent? | Wish: /w/ /i/ /sh/. That is 3. | West: /w/ /e/ /s/ /t/. That is 4. | Tent: /t/ /e/ /n/ /t/. That is 4. => Wish
o: Do not mix up sh and ch. “Ship” and “chip” are different things. Feel your tongue: for ch, it taps first.
t: Two letters, one sound, one team.
l: You read these teams in “she,” “they,” “when,” “lunch” and “with.”
g: Hunt for sh, ch, th and wh on one page of a book. Let your child put a finger under each team and read the word.
q: Which team starts the word “sheep”? => sh | Which team ends the word “bath”? => th | Read this: “Which fish is this?” How many teams do you see? => 4 (wh, ch, sh, th) | Change the sh in “shin” to ch. => “Chin” | How many sounds are in “chick”? => 3
k: dec spell snd
dw: We have 26 letters but more than 40 sounds. There are not enough letters, so some letters work together.
dx: Write sh, ch or th in each blank: “We ate lun__ on a ben__ wi__ a di__ of grapes.” | The first word is a meal: lunch. | You can sit on the next one: bench. | “With” has th. You put food in the last one: dish. => The sentence is “We ate lunch on a bench with a dish of grapes.”
ds: Sol reads “then” as “ten.”
df: He did not see the team. The letters t and h make one sound. The word is th-e-n: “then.”
dg: Write two words that end with sh. => “Fish,” “wish,” “dish,” “brush” or others | Do s and h make a team in the word “mishap”? Say it: mis-hap. => No. Each letter has its own sound there. | Which word has a team at both ends: “church,” “chest” or “shut”? => “Church”
# longv | Silent e and long vowels
b: A long vowel says its own name. An e at the end is often silent. It tells the other vowel to say its name: cap, cape. Two vowels can also team up, as in rain and boat.
w: Long vowel = A vowel that says its name. | Silent e = An e at the end that you do not hear. | Vowel team = Two letters that make one vowel sound, such as ai or ee. | Short vowel = The sound in “cap,” “kit,” “hop” and “cub.”
r: Do you see an e at the end? Try the long sound: “hop,” “hope.” | Teams for long a: ai (“rain”), ay (“day”). | Teams for long e: ee (“feet”), ea (“team”). | A team for long o: oa (“boat”). | If the word does not make sense, try the short sound.
c: The e is quiet, but it changes the vowel before it.
x: Read this word: bike | There is an e at the end. | It is silent, so the i says its name. | Blend: b-ike. => Bike
y: Read this sentence: “Pete can hop to the hope chest.” Which two words look alike, and how do they sound? | Hop has a short o. | Hope has a silent e, so the o says its name. => Hop (short o) and hope (long o)
o: Some words break the rule, like “have,” “give,” “come” and “love.” Learn them as sight words.
t: Silent e is quiet, but it is the boss of the vowel.
l: You use a silent e in words like “home,” “name,” “time” and “game.”
g: Write “cap,” “kit,” “hop,” “cub,” “tap” and “pin.” Let your child read each word, add an e, and read it again. Does it turn into a new word?
q: Put an e at the end of “pin.” => “Pine” | Which word has a long a: “rain” or “ran”? => “Rain” | Read this: “I see a green tree.” Which vowel sound is in “see,” “green” and “tree”? => Long e | You fly it in the wind. Is it a “kit” or a “kite”? => A “kite” | Which word does not have a long vowel: “cake,” “boat,” “bread” or “feet”? => “Bread”
k: vowels spell rhyme
dw: We have only five vowels, but each one has more than one sound. The silent e and the vowel teams are signs that tell you which sound to use.
dx: Take the e off each word and read what is left: “cute,” “tape,” “robe” | “Cute” turns into “cut.” | “Tape” turns into “tap.” | “Robe” turns into “rob.” => The words are “cut,” “tap” and “rob.” Now all the vowels are short.
ds: Max reads “I made a cake” as “I mad a cack.”
df: Both words have a silent e. Let the a say its name: “made,” “cake.”
dg: Spell the word for frozen water. It ends with a silent e. => “Ice” | Which two words sound the same: “sail,” “sell,” “sale”? => “Sail” and “sale” | Which word has a long i: “lip,” “line” or “lift”? => “Line”
# dec | Reading words and sentences
b: Good readers look all the way through a word. They find teams like sh and ai, read each part and ask, “Does that make sense?”
w: Decode = Find out what a word says. | Blend = Two or three consonants together, such as st or fl. You hear each one. | Vowel team = Two letters that make one vowel sound. | Smooth = Not too fast and not too slow, like talking.
r: Look for teams first. | Read from left to right, through the whole word. | In a blend, say each sound: s-t-o-p. | Read the sentence again when you know the word. | Ask, “Does it make sense? Does it sound right?”
c: The team sh is one sound, so “ship” has 3 sounds.
x: Read this word: stick | Blend: s-t. | Vowel: short i. Team at the end: ck says /k/. | S-t-i-ck. => Stick
y: Read: “The brave snail went up the green plant.” What did the snail go up? | Brave has a silent e. Snail has the team ai. Green has ee. | The sentence says “up the green plant.” => The green plant
o: Do not stop after the first two letters and guess. “Black,” “blank” and “blast” start the same way.
t: Teams, parts, blend, check.
l: You decode when you read a new word on a sign or in a game.
g: When your child reads a sentence word by word, say, “You got all the words. Now read it again so it sounds like talking.”
q: Read this word: “flag.” Where do you see one? => On a pole | How many sounds are in “frog”? => 4 | Read this: “Six ducks swim fast.” How many ducks are there? => 6 | Which word rhymes with “snail”: “trial,” “trail” or “trill”? => “Trail” | Which word fits? “The bee can (sting, string) you.” => “Sting”
k: vowels digraph parts
dw: When you read a word slowly and carefully a few times, your brain stores it. The next time, you know it at once. That is how good readers get fast.
dr: Read this out loud.\\n\\nFran had a plan. She put a dish of seeds on a branch. Then she sat still on the bench.\\n\\nA red bird came. It ate three seeds and flew off with one more.
dx: How many seeds did the bird take in all? | It ate three seeds. | It flew off with one more. | 3 and 1 make 4. => The bird took 4 seeds in all.
ds: Ted reads “Fran sat still on the beach.”
df: Look at the whole word: b-e-n-ch. It is “bench.” The word “beach” has the team ea.
dg: Which words in the text have ch? => “Branch” and “bench” | Why did Fran sit still? => She did not want to scare the bird. | Find a word in the text that rhymes with “needs.” => “Seeds”
# snd | Counting and changing sounds
b: You can take words apart and put them together with your ears. Say stop without /s/, and you get top. Say top with /s/ in front, and you get stop.
w: Blend = Push the sounds together. | Take apart = Say each sound alone. | Swap = Change one sound for another. | First sound = The sound at the start of a word. In “top,” it is t.
r: Put up a finger for each sound. | A team such as sh makes one sound. | In st or fl, you hear two sounds. | When you change one sound, keep all the others the same.
c: “Stop” has 4 sounds. “Top” has 3.
x: How many sounds are in flag? | Say each one: /f/ /l/ /a/ /g/. | That is 4 fingers. => 4
y: Say clap. Now say it without /l/. | Clap: /k/ /l/ /a/ /p/. | Take out /l/: /k/ /a/ /p/. => Cap
o: The number of letters and the number of sounds can be different. “Shell” has 5 letters and 3 sounds.
t: Tap it, drop it, swap it.
l: You use this when you spell a word you have never written before.
g: Play in the car. Say, “Say ‘smile.’ Now say it without the first sound.” Then let your child make one up for you.
q: Say “snail” without the first sound. => “Nail” | How many sounds are in “lamp”? => 4 | Change the first sound in “map” to t. => “Tap” | Put these sounds together: g, r, long e, n. => “Green” | Say “black” without the sound of l. => “Back”
k: rhyme digraph spell
dw: If you can hear every sound in a word, you will not leave out a letter when you spell it. Many children write “sop” for “stop,” because they do not hear the sound of t.
dx: Start with “slip.” Take the first sound away. Then change the last sound to d. What word do you have? | “Slip” without the first sound is “lip.” | “Lip” with a d at the end is “lid.” => You have the word “lid.”
ds: Ira says that there are 3 sounds in “crab.”
df: The c and the r are two sounds, not one. Say c, r, a, b. That is 4 sounds.
dg: Put the sound of s in front of “pin.” => “Spin” | How many sounds are in “splash”? => 5: s, p, l, a, sh | Say “cloud” without the first sound. => “Loud”
# spell | Spelling words you hear
b: Say a word slowly, and write the letters for each sound. Some sounds need two letters. Learn the patterns, and you can spell hundreds of words.
w: Pattern = Letters that go together in many words. | Double letter = The same letter two times, as in “bell.” | Digraph = Two letters for one sound, such as sh. | Silent e = The e that makes a vowel say its name.
r: Say it, count the sounds, and write. | After a short vowel, the sound k at the end is ck: “duck.” | After a short vowel, f, l and s are often doubled: “puff,” “bell,” “kiss.” | For a long vowel, try a silent e or a team. | Read the word back.
c: Look at the sound, and then pick the letters.
x: Spell the word sock. | Sounds: /s/ /o/ /k/. | Short o comes before /k/, so the end is ck. => s-o-c-k
y: Which is right: hil, hill or hile? | Sounds: /h/ /i/ /l/. | The i is short, so double the l. => Hill
o: Do not use c alone at the end of a short word. We write “back,” not “bac.”
t: Hear it, write it, check it with your eyes.
l: You spell when you write a story, a sign or a letter to a friend.
g: Give one word at a time, and let your child say each sound while writing it. If a word is wrong, ask, “Which part looks strange to you?”
q: Spell “bell.” => b-e-l-l | Spell “chin.” => c-h-i-n | It says “quack.” Which two letters come after “du”? => ck | Which one is right: “rane” or “rain”? => “Rain” | Spell the word that means “not short” and rhymes with “ball.” => t-a-l-l
k: vowels digraph longv
dw: Patterns come from the way words are built. If you know that ck comes after a short vowel, you can spell “back,” “neck,” “kick,” “sock” and “duck” without learning them one by one.
dx: Find the two mistakes: “The duk ran up the hill with a fich.” | “Duk” needs ck: “duck.” | “Fich” needs sh: “fish.” | “Hill” is right. => The right words are “duck” and “fish.”
ds: Bo writes “mak” for “make.”
df: The a says its name. So the word needs a sign for it. Write a silent e at the end: “make.”
dg: Spell three words that rhyme with “back.” => “Pack,” “sack,” “black,” “track” or others | Which one is right: “clif” or “cliff”? => “Cliff” | Put the letters in order: e, k, a, l. It is water with land all around. => “Lake”
# sight | Sight words
b: Some words do not follow the sound rules. Said does not rhyme with paid. You learn these words by heart, so that you can read and write them fast.
w: Sight word = A word you know as soon as you see it. | Tricky part = The letters that do not sound the way you expect. | Regular = Follows the rules. | By heart = So well that you do not have to think.
r: Read the word. | Find the part that follows the rules. | Find the tricky part and look at it hard. | Cover the word, write it, and check it.
c: In “said,” the letters s and d are fair. The letters ai play a trick.
x: Which is the tricky part of the word “was”? | W says /w/. That is fair. | The a sounds like short u, and the s sounds like /z/. => The letters a and s
y: Fill in the right word: “___ are my friends.” (They, Then, There) | It must stand for people. | Then tells when. There tells where. => They
o: “Were” and “where” look alike. “Where” asks about a place. It has the word “here” in it.
t: Most of the word is fair. Learn the part that is not.
l: You need sight words on every page: “they,” “from,” “have,” “once,” “some.”
g: Do not drill long lists. Take three tricky words a week. Put them on the fridge, find them in books and use them in notes to each other.
q: Read this word: “once.” => It sounds like “wuns.” | Which one is right: “hav” or “have”? => “Have” | Which word fits? “___ is my bag?” (Where, Were) => “Where” | Read this: “Some of them have come from far away.” => Read it smoothly, like talking | Which word can you sound out: “one,” “on” or “once”? => “On”
k: dec spell
dw: Long ago, people said some of these words in a different way. The sound changed, but the spelling stayed the same. That is why they look odd today.
dx: Find the wrong word: “There dog was with them, and they were happy.” | The dog belongs to them. | “There” means a place. The word for “belongs to them” is “their.” => The wrong word is “There.” It should be “Their dog was with them.”
ds: Ruby writes, “I no the answer.”
df: “No” is the opposite of “yes.” To have something in your mind is “know.” The k is silent.
dg: Write a sentence with “because.” => One way: “I ran because it was late.” | Which two words rhyme: “come,” “home,” “some”? => “Come” and “some” | Write “to,” “too” or “two” in each blank: “I want ___ go, ___.” => “I want to go, too.”
# endings | Word endings: -s, -ed, -ing
b: A small ending changes a word. One cat, two cats. Today I jump. Now I am jumping. Yesterday I jumped.
w: Ending = Letters that you put at the end. | Base word = The word before it gets an ending. | Past = It is over. | Plural = More than one.
r: Use -s for more than one: “dogs.” | Use -es after s, x, sh or ch: “boxes,” “dishes.” | Use -ing for now: “She is reading.” | Use -ed when it is over: “She played.” | The ending -ed has three sounds. Say “jumped,” “played” and “wanted.”
c: The base word is still there. Find it first.
x: Fill in: “Yesterday we ___ a cake.” (bake, baked, baking) | Yesterday tells you it is past. | Past needs -ed: baked. => Baked
y: Read this word: wanted. What is the base word, and how many syllables do you hear? | Take off -ed: want. | Say it: want-ed. You hear 2 parts. => Want; 2 syllables
o: Do not say -ed as a new part each time. “Jumped” has one syllable. It sounds like “jumpt,” not “jump-ed.”
t: Cover the ending, read the word, and put the ending back.
l: You use endings each time you tell what you did today.
g: Ask your child to say one sentence in three ways: “I walk. I am walking. I walked.” Listen for words that do not follow the rule, like “run” and “ran.”
q: What do you call more than one fox? => “Foxes” | Which word fits? “The baby is ___.” (sleep, sleeping) => “Sleeping” | What is the base word of “helped”? => “Help” | Which word fits? “She ___ every day.” (sing, sings) => “Sings” | Say “looked.” Does the end sound like t or like d? => Like t
k: gram dec
dw: Endings save words. You do not need a new word for “more than one cat” or for “jump before now.” You add one or two letters, and everybody knows what you mean.
dx: Put in the right endings: “Last night the two dog__ bark__ at a cat that was sit__ on the wall.” | “Two” means more than one: “dogs.” | Last night is over: “barked.” | After “was,” you need -ing: “sitting.” => The sentence is “Last night the two dogs barked at a cat that was sitting on the wall.”
ds: Lou writes, “I have two peach.”
df: “Two” means more than one. “Peach” ends with c-h, so add -es: “two peaches.”
dg: Which word fits? “He is ___.” (ran, running, run) => “Running” | What is wrong? “I goed home.” => “Go” has its own word for the past: “went.” | Write “lunch” for more than one. => “Lunches”
# opp | Opposites
b: Opposites are words that are as different as can be, such as “hot” and “cold.”
w: Opposite (antonym) = A word that means the other way. | un- = A part at the start that means “not.” | Pair = Two that go together. | Describe = Tell what something is like.
r: Ask, “What is the other end?” | The opposite must be the same kind of word: “big” and “small,” not “big” and “mouse.” | Put un- in front to mean “not”: “unkind,” “unsafe.” | Some words have no opposite, like “table.”
c: Each word on the right means the other way.
x: What is the opposite of noisy? | Noisy means there is a lot of sound. | The other end is no sound. => Quiet
y: Fill in the opposite: “The first box was light, but the second one was so ___ that I could not lift it.” | “But” tells you that something different comes. | You cannot lift it, so it is not light. => Heavy
o: “Light” can be the opposite of “heavy” or of “dark.” Read the sentence to see which one it is.
t: Think of a seesaw: one word at each end.
l: You use opposites when you say “on” and “off,” or “push” and “pull.”
g: Play “opposite day” for ten minutes. Say, “Please walk slowly,” and your child walks fast. Then talk about the words you used.
q: What is the opposite of “early”? => “Late” | What is the opposite of “asleep”? => “Awake” | What does “unsafe” mean? => Not safe | What is the opposite of “the first”? => “The last” | Which word fits? “The water is not deep. It is ___.” => “Shallow”
k: group story
dw: When you know one word of a pair, you get the other one almost for free. If “full” means that nothing more fits in, then “empty” must mean that nothing is in it.
dx: Change two words in this sentence so that it means the opposite: “The tall man opened the door.” | What is the other end of tall? Short. | What is the opposite of opened? Closed. => The new sentence is “The short man closed the door.”
ds: Vic says that the opposite of “cold” is “cool.”
df: Something cool is only a little less cold. The other end is “hot.”
dg: What is the opposite of “always”? => “Never” | To zip is to close a zipper. What is to unzip? => To open it | Find the opposites: “Tim was brave, but the lion in the play was scared.” => “Brave” and “scared”
# group | Words that go together
b: Words belong to groups. A duck is a bird that swims. When you say the group and one thing about it, you tell what a word means.
w: Category = A group of things that are alike. | Belong = Fit in the group. | Feature = Something you can tell about a thing. | Shade of meaning = A small difference, such as big, huge.
r: Name the group first: “A duck is a bird …” | Then say what is special about it: “… that swims.” | One thing can fit in two groups. | Words can be weak or strong: “like,” “love.”
c: Read down a list and ask, “What are all these?”
x: Which does not belong: train, bus, road, car? | A train, a bus and a car take you places. They move. | A road does not move. => Road
y: Tell what a tiger is. Use a group and a feature. | Group: a tiger is a big cat. | Feature: it has stripes. => A tiger is a big cat with stripes
o: Do not stop at the first group you think of. An orange can be a fruit or a color.
t: “It is a kind of ___ that ___.”
l: You use groups when you look for milk in the store.
g: Name a group, such as “things in a kitchen,” and take turns until someone runs out. Then put look, peek, stare and glare in order, from soft to strong.
q: What is the name of the group? “nurse, cook, teacher” => Jobs | Which word does not belong: “circle,” “square,” “green” or “triangle”? => “Green” | A robin is a kind of ___. => Bird | Which word is stronger: “big” or “gigantic”? => “Gigantic” | Name something that is both a toy and round. => A ball, a marble or a yo-yo
k: opp story
dw: A word and its group are like a house and its street. If you know the street, you can find the house more quickly.
dx: Put these in order from the weakest to the strongest: run, walk, race, crawl. Think of how fast they are. | Crawl is the slowest. | Walk is faster. | Run is faster than walk, and race means run as fast as you can. => The order is “crawl,” “walk,” “run,” “race.”
ds: Jen says a bat does not belong with a cat and a dog, because it can fly.
df: It depends on the rule. All three are animals, and all three have fur. If the rule is “animals that can fly,” only the bat fits.
dg: Finish the sentence: “A hammer is a tool that ___.” => One way: “… hits nails.” | Name a group with a whale, a shark and a crab in it. => Animals that live in the sea | “Sam was mad” or “Sam was furious.” Which one is stronger? => “Furious”
# story | Stories and poems
b: A story has characters, a setting and a problem. In the end, the problem is solved, and the story may teach a lesson. Ask how you know, and point to the words.
w: Character = Who the story is about. | Setting = Where and when it happens. | Problem = What goes wrong. | Lesson = What the story teaches. | Narrator = Who tells the story.
r: Ask: Who? Where? What is the problem? | Tell it in order: beginning, middle, end. | Look for feeling words and for things the characters do. | Ask, “What did the character learn?” | Compare two characters: what is the same, and what is different?
c: Most stories have these four parts.
x: Read: “Pip wanted the big nut. He pulled and pulled. Then he asked Mo for help, and they shared it.” What lesson does it teach? | The problem: Pip cannot get the nut alone. | He asks for help, and it works. => It is good to ask for help
y: In the same story, how does Pip feel after the first try? How can you tell? | He “pulled and pulled,” but it did not work. | People feel tired or upset when that happens. => Pip feels tired or upset. You can tell because he pulled and pulled and did not get it.
o: A lesson is not the same as what happened. “Fern moved the log” is what happened. “Ask for help” is the lesson.
t: Somebody wanted something, but there was a problem. So they did something. Then it ended.
l: You tell a story each time you say what happened at recess.
g: After a story, ask one question about the words (“Who helped Fern?”) and one that needs thinking (“Why do you think Mo helped?”). Ask your child to show you the page that gives the answer.
q: What is the setting? “At night, the camp was quiet.” => A camp, at night | Who tells the story? “I lost my shoe.” => The person who says “I” | What comes last in a retell? => The end | “Ana smiled and jumped.” How does she feel? => Happy | “Rex ate all the pie. Then his belly hurt.” What is the lesson? => Do not eat too much (or share)
k: info opp
dw: Writers do not always say, “She was sad.” They show you: “Her eyes were wet.” When you put the clues together with what you know, you understand more than the words say.
dr: Mole and the Moon\\n\\nMole had never seen the moon. “I am too shy to go out,” he said.\\n\\nBat hung by his door. “I will go with you,” she said. “I was shy, too, the first time.”\\n\\nThey went up the hill. The moon was round and gold. “Oh!” said Mole, and he did not think about being shy at all.
dx: How does Mole change in the story, and what helps him? | At the start he says, “I am too shy to go out.” | Bat goes with him. | At the end he does not think about being shy. => At first he is shy, and then he is brave. A friend who goes with him helps.
ds: Al says that Bat is never shy, because she offers to go.
df: Read what Bat says: “I was shy, too, the first time.” She knows how Mole feels.
dg: What is the setting at the end? => On the hill, at night | How are Mole and Bat alike? => Both were shy the first time | What lesson does the story teach? => New things are easier with a friend
# info | Facts and text features
b: A fact book teaches you about the real world. It has a main topic and key details. Headings, captions and a glossary help you find things fast.
w: Main topic = What the whole text is about. | Detail = One fact about the topic. | Heading = The title of one part. | Caption = Words near a picture that tell about it. | Table of contents = The list of parts at the front.
r: Read the title and look at the pictures first. | Ask, “What is it mostly about?” | Find two facts that tell more about it. | Use the table of contents to find a page. | Use the glossary to find what a word means.
c: These helpers are called text features.
x: Read: “Ants work as a team. Some ants find food. Some take care of the eggs.” What is the main topic? | All the sentences are about ants. | The details tell what ants do. => How ants work as a team
y: You want to know what “colony” means. Where do you look in an ant book? | A caption tells about a picture. | A table of contents tells the page of each part. | A glossary tells what words mean. => In the glossary
o: Do not pick one small fact as the main topic. The topic is what all the sentences are about.
t: Title, headings, pictures: look before you read.
l: You use text features on a map, on a menu and in a cookbook.
g: Let your child pick a fact book. Before you read, ask, “What do you think we will learn?” After you read, ask for the topic and two facts.
q: Where do you find the page of a part? => In the table of contents | What do words under a picture tell? => They tell about the picture | “Frogs start as eggs. Then they are tadpoles.” What is it about? => How frogs grow | Name one text feature. => Heading, caption, glossary, table of contents or another one | A book has the headings “What Bears Eat” and “Where Bears Sleep.” What is the book about? => Bears
k: story fo
dw: A fact book is not like a story. You do not have to read it from the first page to the last. Features work like signs in a store: they take you right to what you need.
dr: Sea Stars\\n\\nSea stars live in the sea, but they are not fish. They have no bones, and many have five arms.\\n\\nHow They Eat\\nA sea star can open a clam with its strong arms.\\n\\nA New Arm\\nIf a sea star loses an arm, it can grow a new one.
dx: Under which heading do you find out what happens when an arm comes off? What happens? | Read the headings: “How They Eat” and “A New Arm.” | The second one fits. | Read that part. => You find it under “A New Arm.” The sea star can grow a new arm.
ds: Kit says that the main topic is clams, because the text has the word “clam.”
df: “Clam” is in only one sentence. All the parts tell about sea stars.
dg: Name one way a sea star is not like a fish. => It has no bones | Think of a caption for a picture of a sea star on a rock. => One way: “This sea star has five arms.” | How is a fact book not like a story book? => It teaches real facts. A story tells about characters and what happens to them.
# fo | Facts and opinions
b: You can prove a fact. An opinion tells what someone thinks or feels. A good opinion has a reason: “I like bees because they help plants.”
w: Fact = Something you can prove. | Opinion = What someone thinks or feels. | Reason = Why someone thinks so. | Prove = Show that it is true.
r: Ask, “Can I look it up, count it or test it?” | Look for clue words: best, worst, better, should, I think. | Give a reason with “because.” | One sentence can be a fact, and the next one can be an opinion.
c: The word “better” is a clue. Not everyone will agree.
x: Fact or opinion? “Spiders have eight legs.” | You can count the legs. | Everyone gets the same number. => Fact
y: Which sentence is an opinion with a reason? A: “I have a cat.” B: “Cats are great pets because they are quiet.” | A can be checked, so it is a fact. | B has “great,” and it gives a reason after “because.” => B
o: A fact can be wrong if someone made a mistake. “Spiders have six legs” is not an opinion. It is just not true.
t: Prove it: fact. Feel it: opinion.
l: You share an opinion when you tell why you like a book.
g: Ask, “What do you think about this book? Why?” Help your child say one reason. In grade 1, children also learn to write an opinion with a reason.
q: Fact or opinion? “Winter is too long.” => Opinion | Fact or opinion? “The Sun is a star.” => Fact | What clue word is in “Kites are the best toy”? => Best | Add a reason: “Dogs are good friends because...” => One way: they play with you | “My bike is blue and it is the fastest bike of all.” Which part can you check right away? => It is blue
k: info story
dw: You need both. Facts help you know things, and opinions help you choose. If you know which is which, no one can trick you with a feeling that sounds like a fact.
dx: Read this ad: “Zip shoes come in red and blue. They are the coolest shoes ever. All kids love them.” How many facts are there that you can check? | Red and blue: you can look. | Coolest: opinion. | “All kids love them”: you cannot ask all kids. It is what the seller wants you to think. => There is only one fact that you can check: the shoes come in red and blue.
ds: Bea says that “We should have more recess” is a fact, because everyone in her class agrees.
df: Even if many people agree, “should” tells what they want. It is an opinion.
dg: Change this into an opinion: “Snow is cold.” => One way: Snow is fun. | Write one fact about your school. => For example: It has 20 rooms. | What reason fits? “We should plant trees because ___.” => One way: they give shade
# caps | Capitals, end marks and commas
b: Capitals and marks help people read what you write. Use a capital for the first word, for names, for days and months and for I. Use commas in dates and lists.
w: Capital letter = A big letter. | End mark = A period, a question mark or an exclamation point. | Comma (,) = A small mark that means “wait a bit.” | Date = The day, month and year.
r: Capitals: first word, names, days, months and “I.” | Telling: period. Asking: question mark. Strong feeling: exclamation point. | In a date, put a comma after the day: May 4, 2027. | In a list of three things, put commas between them.
c: Look for the capitals and the commas in each line.
x: Fix this sentence: “my friend maya has a cat” | First word: My. | A name: Maya. | It is telling, so add a period. => My friend Maya has a cat.
y: Put in the commas: “We saw ducks geese and swans on June 3 2027.” | A list: ducks, geese, and swans. | A date: June 3, 2027. => We saw ducks, geese, and swans on June 3, 2027.
o: Do not put a comma between the month and the day. It is June 3, not June, 3.
t: Names, days, months and “I” get a big letter.
l: You use capitals and commas on birthday cards.
g: Write the date with your child each morning. Leave out a capital or a comma now and then, and see if your child finds it.
q: Fix it: “it is monday.” => It is Monday. | Which mark? “What time is it” => ? | Write the date with a comma: March 9 2027 => March 9, 2027 | Which word needs a capital: dog, texas, river? => Texas | Fix it: “ben and i like pears plums and figs” => Ben and I like pears, plums, and figs.
k: gram sight
dw: When you talk, your voice goes up for a question and stops at the end. On paper, no one can hear you. The marks do the job of your voice.
dx: Fix this note: “dear sam, can you come on friday. bring a ball a bat and a hat” | Capitals: Dear, Sam, Can, Friday, Bring. | Asking needs a question mark after Friday. | The list needs a comma: a ball, a bat, and a hat. | Add a period at the end. => Dear Sam, Can you come on Friday? Bring a ball, a bat, and a hat.
ds: Oz writes, “I Love My Dog Spot.”
df: Only “I” and “Spot” need a capital letter. “Spot” is a name. The right way is “I love my dog Spot.”
dg: Write your full name and your birthday the right way. => Capitals for each name and for the month | What changes? “You are here.” “You are here?” => The first one tells, and the second one asks | How many commas do you need? “I like red blue green and gold.” => 3 (I like red, blue, green, and gold.)
# gram | Nouns, pronouns and verbs
b: A sentence needs someone or something, and it needs an action. A noun names it. A verb tells what it does. A pronoun, such as she or it, can take the place of a noun.
w: Noun = A person, a place, an animal or a thing. | Proper noun = The name of one person or place, such as “Maya” or “Ohio.” | Verb = An action word, such as “run.” | Pronoun = A short word for a noun: “he,” “she,” “it,” “they,” “we.” | Adjective = A word that describes, such as “soft.”
r: For one, the verb ends in s: “The dog runs.” | For more than one, it does not: “The dogs run.” | Say “he” for a boy, “she” for a girl and “it” for a thing. Say “they” for more than one, or for somebody when you do not know. | A sentence needs a noun (or a pronoun) and a verb.
c: Read across: “The girl runs. She runs.”
x: Find the noun and the verb: “The frog hops.” | Who or what? Frog. | What does it do? Hops. => Noun: frog. Verb: hops
y: Which word can take the place of “Tom and Ana”? “Tom and Ana ride bikes.” (He, She, They) | Tom and Ana are two people. | For more than one we say “they.” => They
o: Match the verb. Say “The birds sing,” not “The birds sings.” If there is more than one bird, the verb has no s.
t: Noun names. Verb does. Pronoun stands in.
l: You use pronouns so that you do not have to say a name again and again.
g: Take a sentence from a book and ask, “Who? What do they do?” Then change one noun to many nouns and listen to how the verb changes.
q: Which word is a verb: “tree,” “jump” or “blue”? => “Jump” | Which word fits? “The cat ___.” (sleep, sleeps) => “Sleeps” | Which word takes the place of “the ball”? => “It” | Which word is a proper noun: “city” or “Boston”? => “Boston” | Fix this sentence: “Them is my shoes.” => “They are my shoes.”
k: caps endings
dw: Think of a sentence as a tiny play. The noun is the actor, and the verb is what the actor does. If one of them is missing, there is no play.
dx: Make this longer. Add an adjective and tell where: “The fox ran.” | What kind of fox? For example: red. | Where did it run? For example: into the woods. => One way: The red fox ran into the woods.
ds: Kira says that “The happy dog” is a sentence.
df: Who? The dog. But what does it do? There is no verb. “The happy dog barks” is a sentence.
dg: Join these with “and”: “I sing. I dance.” => I sing and dance. | Which word is wrong? “Me and Jo went home.” => Me. It should be “Jo and I went home.” | Name the noun, the verb and the adjective: “The tiny bug crawls.” => Bug, crawls, tiny
`);
})();
