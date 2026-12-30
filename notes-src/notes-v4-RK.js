/* ===== Owl Notes: Kindergarten reading (2026-12-29). Format: notes-v0-k2kit.js. Checked against RF.K, RL.K, RI.K and L.K. A letter between two lines, like /m/, is its sound. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, tbl, boxes, lines, dot, rect, SUN, SKY } = window.OWL_NOTE_K2PIC;
const row = (l, on, cap) => svg(cap ? 72 : 60, boxes(l, 12, on) + (cap ? T(160, 66, cap, B) : ''));
const P = {
 rhyme: row(['cat', 'hat', 'bat'], [0, 1, 2], 'They all end with -at.'),
 sounds: svg(78, boxes(['s', 'u', 'n'], 10, [0]) + T(118, 64, 'first', B) + T(160, 64, 'middle', B) + T(202, 64, 'last', B)),
 parts: svg(76, boxes(['ta', 'ble'], 10, [0, 1]) + T(160, 66, '2 claps', B)),
 letters: tbl(['Capital', 'Small', 'Sound', 'A word'], [['B', 'b', '/b/', 'ball'], ['M', 'm', '/m/', 'moon'], ['S', 's', '/s/', 'sock']]),
 words: svg(84, boxes(['m', 'a', 'p'], 10, []) + '<path d="M104 56 h112 m-8 -5 l8 5 l-8 5" fill="none" stroke-width="2"/>' + T(160, 78, 'slide the sounds: m-a-p, map', B)),
 snd: svg(86, boxes(['c', 'a', 't'], 6, [0]) + T(160, 56, 'change /k/ to /h/', B) + boxes(['h', 'a', 't'], 62, [0], 24)),
 spell: row(['d', 'o', 'g'], [1], 'one box for each sound'),
 sight: row(['the', 'I', 'see', 'you', 'is'], [0, 3], 'words you know right away'),
 meaning: tbl(['Animals', 'Food', 'Clothes'], [['dog', 'apple', 'hat'], ['fish', 'bread', 'sock'], ['hen', 'soup', 'coat']]),
 listen: lines([['Who?', 'a girl and her dog'], ['Where?', 'at the park'], ['What happens?', 'the dog finds a lost ball']], 92),
 fo: lines([['Fact', 'A dog has four legs.'], ['Opinion', 'Dogs are the best pets.']]),
 caps: lines([['Tell', 'The cat is on the bed.'], ['Ask', 'Is the cat on the bed?'], ['Wow!', 'The cat ran out the door!']])
};
window.OWL_NOTE_K2('RK', 'Reading', [['Hearing sounds', ['rhyme', 'sounds', 'parts', 'snd']], ['Letters and words', ['letters', 'words', 'spell', 'sight']], ['Meaning and stories', ['meaning', 'listen', 'fo']], ['Writing sentences', ['caps']]], ['letters', 'rhyme', 'listen'], P, `
# rhyme | Rhyming words
b: Words rhyme when they end with the same sound. Cat and hat rhyme. Say them out loud and listen to the end.
w: Rhyme = To have the same ending sound. | Ending = The last part of a word. | Word family = Words that end the same way, such as cat, hat and bat. | Sound = What you hear when you say a word.
r: Say both words out loud. | Listen to the end, not to the start. | Change only the first sound to make a new rhyme. | A rhyme can be a silly word, such as "zat."
c: Only the first sound is not the same.
x: Which word rhymes with bug: rug or bag? | Say bug. The end is -ug. | Say rug: -ug. Say bag: -ag. => Rug
y: Which word does not belong: pen, hen, pin, ten? | Pen, hen and ten end with -en. | Pin ends with -in. => Pin
o: Two words can start the same and still not rhyme. Bat and ball start with /b/, but they do not rhyme.
t: Rhymes match at the end.
l: You hear rhymes in songs and in many books you love.
g: Stop before the rhyming word when you read a rhyming book, and let your child say it. Silly made-up words count, too.
q: Do cake and lake rhyme? => Yes | Do sun and sit rhyme? => No | Say a word that rhymes with top. => Hop, mop, stop or pop | Which rhymes with red: bed or rock? => Bed | Say two words that rhyme with day. => Play, say, may, way or any word that ends with that sound
k: sounds snd
dw: When you change the first sound and keep the rest, the end stays the same. That is why b-at, c-at and h-at all rhyme.
dx: Finish the rhyme: "I see a fox. He is in a ___." | The word must end like fox: -ox. | It must be something a fox can be in. => Box
ds: Liv says that ship and shop rhyme, because they both start with "sh."
df: Rhymes match at the end. Ship ends with -ip and shop ends with -op. Ship rhymes with lip.
dg: Do bear and chair rhyme? Say them out loud. => Yes. They sound the same at the end. | Which does not rhyme: king, ring, rink, sing? => Rink | Make a rhyme with your name. => Any word with the same end, even a silly one
# sounds | Beginning, middle and ending sounds
b: Short words are made of sounds. Sun has three: /s/, /u/, /n/. You can hear the first sound, the middle sound and the last sound.
w: Beginning sound = The first sound you hear. | Middle sound = The sound inside the word. | Ending sound = The last sound you hear. | Vowel = The letters a, e, i, o and u. They are often in the middle.
r: Say the word slowly. | Stretch it out: sss-uuu-nnn. | The first sound is at the start of your word. | The last sound is where your mouth stops.
c: The first sound in sun is /s/. The middle is /u/. The last is /n/.
x: What is the first sound in moon? | Say it slowly: mmm-oo-n. | Your lips close first and hum: /m/. => /m/
y: What is the middle sound in pig? | Say it slowly: p-iii-g. | Between /p/ and /g/ you hear /i/. => /i/ as in it
o: Listen to the sound, not to the letter's name. The name of the letter is "em," but its sound is /m/.
t: First, middle, last: tap your shoulder, your elbow and your hand.
l: You use sounds when you want to write a word all by yourself.
g: Play "I spy" with sounds: "I spy something that starts with /b/." Then try last sounds. They are harder to hear.
q: What is the first sound in fish? => /f/ | What is the last sound in bus? => /s/ | Which starts like top: ten or pot? => Ten | What is the middle sound in cat? => /a/ | Say a word that ends like dog. => Bag, pig, frog or any word that ends with /g/
k: rhyme letters snd
dw: Your mouth moves each time a new sound comes. If you say a word slowly, you can feel each move. One move, one sound.
dx: Which two words have the same middle sound: hot, hat, fox? | Hot: h-ooo-t. | Hat: h-aaa-t. | Fox: f-ooo-x. => Hot and fox
ds: Kai says cat ends with /k/.
df: That is the first sound. Stretch the word to the end: c-a-ttt. The last sound is /t/.
dg: Which word has the same first and last sound: mom, map or man? => Mom | How many sounds does up have? => 2 | Change the last sound in cat to /p/. What word do you get? => Cap
# parts | Clapping word parts
b: Long words have parts called syllables. You can clap them. Ap-ple has 2 claps. Cat has 1 clap.
w: Syllable = One beat in a word. | Beat = A part you can clap. | Blend = Put parts together to say a word. | Compound word = A big word made of two small words, such as cupcake.
r: Say the word. Clap once for each beat. | Put your hand under your chin. Your chin drops once for each beat. | Put the parts together to hear the word: ti-ger, tiger. | A long word can have 3 or 4 beats: di-no-saur.
c: Say "ta" and clap. Say "ble" and clap. That is 2.
x: How many claps are in banana? | Say it slowly: ba-na-na. | Clap for each part: 1, 2, 3. => 3 claps
y: Say cupcake without cup. What is left? | Cupcake is cup and cake. | Take away cup. => Cake
o: Do not clap for every letter. Dog has 3 letters but only 1 beat.
t: One chin drop, one part.
l: You feel the beats when you sing or cheer a name.
g: Clap the names of the people in your home. Who has the most beats? Then say a word in parts, like "pen...cil," and let your child put it together.
q: How many claps in fish? => 1 | How many claps in rabbit? => 2 | Put it together: sun...flower => Sunflower | How many claps in elephant? => 3 | Which has more beats: train or butterfly? => Butterfly (3)
k: sounds words
dw: Each beat has one vowel sound. Your mouth has to open to make it. That is why your chin drops once for each beat.
dx: Which word has the most beats: spider, bee, caterpillar? | Spi-der: 2. | Bee: 1. | Cat-er-pil-lar: 4. => Caterpillar
ds: June says that bus has 3 beats, b-u-s.
df: Those are 3 sounds. Your chin drops only once when you say bus, so it has 1 beat.
dg: Say rainbow without bow. => Rain | Name a food with 3 beats. => Banana, potato, broccoli or another one | How many beats does your first name have? => Clap it to find out
# snd | Counting and changing sounds
b: You can count the sounds in a word. You can also change one sound to make a new word. Cat turns into hat if you change the first sound.
w: Sound = One small part you hear. | Blend = Push sounds together to say a word. | Break up = Say each sound alone. | Swap = Take one out and put another one in.
r: Say the word. Put up one finger for each sound. | To blend, say the sounds faster and faster: /m/ /o/ /p/, mop. | To change a word, keep the other sounds the same. | You do not need letters. Use your ears.
c: Change the first sound in cat and you get hat.
x: How many sounds are in dog? | Say each one: /d/, /o/, /g/. | Count your fingers: 1, 2, 3. => 3 sounds
y: Change the /p/ in pen to /t/. What word is it? | Pen is /p/ /e/ /n/. | Put /t/ first: /t/ /e/ /n/. => Ten
o: Count sounds, not letters. Fish has 4 letters, but "sh" makes one sound. Fish has 3 sounds.
t: One finger for each sound.
l: You use this every time you sound out a word.
g: Say three sounds with a little stop between them, such as /b/ ... /e/ ... /d/. Let your child say the word. Then trade places.
q: Blend: /s/ /i/ /t/ => Sit | How many sounds are in me? => 2 | Change the /b/ in bug to /r/. => Rug | Change the last sound in cup to /t/. => Cut | Change the middle sound in hat to /o/. => Hot
k: sounds rhyme words
dw: Words are like block towers. If you take out one block and put in another, you have a new tower. The other blocks stay in their places.
dx: Start with pig. Change the first sound to /w/. Then change the last sound to /n/. What word do you have? | Pig turns into wig. | Wig turns into win. => Win
ds: Ravi says that ship has 4 sounds, because it has 4 letters.
df: The letters s and h work together to make one sound. Ship has 3 sounds: /sh/ /i/ /p/.
dg: Say stop without the /s/. => Top | Which has more sounds: go or got? => Got | Make 3 words that end with -an. => Can, fan, man, pan, ran, tan or van
# letters | Letters and their sounds
b: There are 26 letters. Each letter has a capital form and a small form, like B and b. Letters stand for sounds, and sounds make words.
w: Alphabet = All 26 letters in order, from A to Z. | Capital letter = The big form, such as A, B, C. | Small letter = The little form, such as a, b, c. | Vowels = The letters a, e, i, o and u. | Consonants = All the other letters.
r: Every letter has a name and a sound. | The capital and the small letter make the same sound. | The vowels are a, e, i, o and u. | Read letters from left to right.
c: B and b look different, but they are the same letter.
x: Which small letter goes with G? | Say its name: G. | Find the small letter with the same name. => g
y: Which letter does the word lamp start with? | Say the first sound: /l/. | Which letter makes /l/? => The letter l
o: The letters b and d look alike. Make a "thumbs up" with both hands. Your left hand is b, and your right hand is d.
t: A letter has a name, a shape and a sound.
l: You find letters on signs, on boxes and in your own name.
g: Start with the letters in your child's name. Look for them on food boxes and street signs. Ask for the sound as well as the name.
q: What sound does m make? => /m/ as in moon | What is the capital for r? => R | Which one is a vowel: t, e or s? => e | What letter does zebra start with? => z | What letters come before and after h? => g and i
k: sounds words spell
dw: Long ago, people needed a way to write down what they said. They used one sign for a sound. That is what a letter is: a picture of a sound.
dx: Put these letters in ABC order: d, a, c, b | Sing the alphabet: a comes first. | Then b, c, d. => a, b, c, d
ds: Ella reads the word dog as "bog."
df: She mixed up d and b. In d, the round part comes first. In b, the tall line comes first.
dg: Name all five vowels. => a, e, i, o, u | Which two letters are in the word "it"? => i and t | Name a word that starts with the same letter as your name. => Any word that starts with that letter
# words | Reading short words
b: You can read a word by saying each sound and then sliding the sounds together. M-a-p says map.
w: Blend = Slide the sounds together. | Sound out = Say the sound of each letter. | Short vowel = The sound of a in cat, e in bed, i in pig, o in hot and u in cup. | Word = Letters that stand for something you can say.
r: Start at the left. | Say the sound of each letter. | Slide the sounds together without a stop. | Ask, "Is that a real word? Does it make sense?"
c: Put your finger under the word and slide it.
x: Read this word: s-i-t | Say /s/, /i/, /t/. | Slide: sssiiit. => Sit
y: Read these words: hen, hem, him. Which one is a bird? | Look at the vowel and at the last letter in each word. | H-e-n is hen. | A hen is a bird. => Hen
o: Do not guess from the first letter or from the picture. Look at every letter, up to the last one.
t: Say it slow, then say it fast.
l: You can read words on signs, such as "bus" and "stop."
g: When your child gets stuck, wait a little. Then say, "Say the sounds. Now slide them." Let your child do the reading before you give the word.
q: Read: b-e-d => Bed | Read: r-u-n => Run | Which word says pan: pin, pan or pen? => Pan | Read the sentence: "The dog is big." What is big? => The dog | Change the a in bat to i. What word is it? => Bit
k: letters spell snd
dw: Letters tell you the sounds, and the order tells you what comes first. Tap and pat have the same letters. They are different words because the order is different.
dx: Read: "A pig sat in the mud. It got wet." What got wet? | Sound out the words: p-i-g, s-a-t, m-u-d. | "It" stands for the pig. => The pig
ds: Matt sees "cot" and reads "cat."
df: He looked at c and t, but not at the middle letter. The letter o says /o/. The word is cot.
dg: Make a word with the letters t, n, e. => Net or ten | Read: "Can Sam hop?" Is that something Sam does or a question? => A question | Which word does not fit: red, bed, led, bad? => Bad
# spell | Spelling short words
b: To spell a word, say it slowly and write one letter for each sound you hear. D-o-g is dog.
w: Spell = Put the right letters in the right order. | Sound box = A box for one sound. | Vowel = a, e, i, o or u. Every word needs one. | Check = Read your word again.
r: Say the word. Count the sounds. | Write a letter for each sound, from left to right. | Do not forget the vowel in the middle. | Read it back. Does it sound right?
c: Three sounds need three boxes.
x: How do you spell hat? | Say it: /h/ /a/ /t/. | Write h, then a, then t. => h-a-t
y: What letter is missing? b _ g (Something you can carry things in) | The word is bag: /b/ /a/ /g/. | The middle sound is /a/. => a
o: Many short words sound alike. Pin and pen have different vowels. Stretch out the middle: piiin, peeen.
t: Say it, tap it, write it, read it.
l: You spell when you write a note or a name on a card.
g: Let your child write words the way they sound. "Kat" for cat shows good listening. Say what is right first, and then show the letter that is different.
q: Spell sun. => s-u-n | Spell pig. => p-i-g | What is missing? f _ x (an animal) => o | What is missing? be _ (you sleep in it) => d | Spell the word that rhymes with hop and starts with /m/. => m-o-p
k: words letters sounds
dw: Reading and spelling are the same road in two directions. When you read, you go from letters to sounds. When you spell, you go from sounds to letters.
dx: Change one letter each time: cat, then a word for something on your head, then a word that means "not cold." | Something on your head: hat. Change c to h. | Not cold: hot. Change a to o. => cat, hat, hot
ds: Nina writes "bd" for bed.
df: Say it slowly: b-eee-d. There is a sound in the middle. Every word needs a vowel: bed.
dg: Spell ten and net. What do you see? => t-e-n and n-e-t. The letters turn around. | Spell a word with u in the middle. => Cup, bug, sun, run or another one | What is wrong with "wgi" for wig? => The letters are not in the right order: w-i-g
# sight | Sight words
b: Some words show up in almost every book. Words like the, you and said are hard to sound out. Learn them so well that you know them right away.
w: Sight word = A word you know as soon as you see it. | Tricky part = The letters that do not say what you expect. | Read = Look at words and say what they mean. | Sentence = Words that tell a whole idea.
r: Look at the word and say it. | Spell it out loud. | Find the tricky part. | Write it, and then read it in a sentence.
c: These little words are in almost every story.
x: Which word is "the": he, the, ten? | Look for t-h-e. | He has no t. Ten ends with n. => the
y: Fill in the space with is or are: "The cat ___ on the mat." | There is one cat. | We say "The cat is." => is
o: Look at all the letters. Was and saw have the same letters, but they are different words.
t: See it, say it, spell it, write it.
l: You will find the, and, is and to on almost every page.
g: Put five sight words on cards and play a quick game each day. When your child knows a word right away three days in a row, put in a new one.
q: Read: we => We | Which word is "said": sad, said or sand? => Said | Fill in: "I ___ a dog." (see, he) => See | Read: "You can go." Who can go? => You | Make a sentence with the words like, I, to, play. => I like to play.
k: words caps
dw: Your brain can keep a word like a photo if you look at its letters many times. Then you do not have to stop, and you can think about the story.
dx: Read this: "He is my dad. She is my mom. They are at home." Which word stands for two people? | He stands for the dad. | She stands for the mom. | They stands for both. => They
ds: Leo reads "on" when he sees "no."
df: The letters are the same, but the order is not. Start at the left: n first is no. O first is on.
dg: Find the hidden word: xthez => the | Which word is longer: a, are or have? => have | Fill in: "I ___ not see you." (do, to) => do
# meaning | Sorting words by meaning
b: Words can go in groups. Dog, fish and hen are all animals. When you know the group, a new word is easier to learn.
w: Group (category) = Things that go together. | Opposite = As different as can be, such as hot and cold. | Action word = A word for something you do, such as run. | Describe = Tell what something is like.
r: Ask, "What are these? How are they alike?" | Find the one that does not belong. | Opposites are pairs: big and little, up and down. | Some action words are almost the same: walk, march, tiptoe.
c: Each list has one group name at the top.
x: Which one does not belong: apple, pear, shoe, grape? | Apple, pear and grape are food. | You wear a shoe. => Shoe
y: What is the opposite of wet? | Wet means it has water on it. | What do you call it when there is no water? => Dry
o: Do not sort by color or by the first letter when the question asks what the words mean.
t: Same kind, same group.
l: You sort by meaning when you put away food, toys and clothes.
g: At the store, ask your child to name five things in one group, such as fruit. Then act out walk, march, skip and tiptoe, and talk about how they are different.
q: Name the group: red, blue, green => Colors | What is the opposite of fast? => Slow | Which does not belong: bus, car, cow? => Cow | Name two things in the group "toys." => Ball, doll, blocks or others | A bat can be an animal. What else can a bat be? => Something you hit a ball with
k: listen fo
dw: Your brain keeps words in groups, like toys in boxes. If someone says a plum is a fruit, you already know that you can eat it, even if you have never seen one.
dx: Put these words in two groups: rain, sock, snow, coat, wind, hat | Rain, snow and wind are weather. | Sock, coat and hat are things you wear. => Weather: rain, snow, wind. Clothes: sock, coat, hat
ds: Pam says that hot and warm are opposites.
df: Hot and warm are almost the same. Opposites are as different as can be. The opposite of hot is cold.
dg: Which is the loudest: whisper, talk, shout? => Shout | What is the opposite of open? => Closed (or shut) | What group has a chair, a table and a bed? => Furniture (things in a house)
# listen | Listening to stories and facts
b: Good listeners think about who is in the story, where it happens and what happens. In a book of facts, they listen for what the book teaches.
w: Character = A person or an animal in a story. | Setting = Where and when a story happens. | Retell = Tell the story again in your own words. | Author = The person who wrote the book. | Illustrator = The person who made the pictures.
r: Listen all the way to the end. | Ask, "Who? Where? What happened?" | Tell it in order: first, next, last. | Look at the pictures. They tell a part, too. | If you do not know a word, ask about it.
c: These three questions help you retell any story.
x: Listen: "Tess lost her mitten in the snow. A bird sat next to it and sang. Tess ran to see the bird and found her mitten." Who helped Tess? | Tess looked for her mitten. | The bird sang next to it. | She ran to the bird. => The bird
y: In the same story, what happened first and what happened last? | First, she lost the mitten. | Next, the bird sang. | Last, she found the mitten. => First she lost her mitten. Last she found it.
o: Do not tell only the part you liked best. A good retell has a beginning, a middle and an end.
t: Who, where, what: then first, next, last.
l: You retell a story when you tell someone at dinner about your day.
g: Read aloud every day. Stop once or twice and ask, "What do you think will happen? Why?" At the end, let your child retell the story with the pictures.
q: Who is the person who writes a book? => The author | Who makes the pictures? => The illustrator | "Ben swam in the lake." Where is Ben? => In the lake | "The seed got water. It grew." What helped the seed grow? => Water | "Max shut the window. His hair was wet." What was the weather like? => It was raining
k: meaning fo
dw: A story is a chain. One thing makes the next thing happen. When you know why each thing happened, you can remember the whole story.
dr: Listen to the story.\\n\\nOwl wanted to sleep, but Frog was singing. "Please stop," said Owl. "I sing when I am lonely," said Frog.\\n\\nOwl thought about it. "Sing to me at night," he said. "I am awake then, and I will sing with you."\\n\\nThat night, two friends sang.
dx: Why did Frog sing, and how did Owl fix the problem? | Look at what Frog says: "I sing when I am lonely." | Look at what Owl says: "Sing to me at night." | At night, Owl is awake. => Frog was lonely. Owl asked Frog to sing with him at night.
ds: Dan says that Owl was angry with Frog until the end.
df: Listen again. Owl thought about it and made a kind plan. At the end they are friends.
dg: Who are the characters? => Owl and Frog | When do the two friends sing? => At night | How does Frog feel at the end? How do you know? => Happy, because Frog is not lonely now
# fo | Facts and opinions
b: A fact is true, and you can check it. An opinion is what someone thinks or feels. People can have different opinions.
w: Fact = Something you can check. | Opinion = What someone thinks, likes or feels. | Reason = Why you think so. | Check = Look, count or ask to find out if it is true.
r: Ask, "Can I check it?" Yes means it is a fact. | Words such as best, fun, pretty and yucky tell you it is an opinion. | An opinion is not wrong. It is what one person thinks. | Give a reason for your opinion: "because..."
c: You can count the legs. You cannot check "best."
x: Is this a fact or an opinion? "Ice is cold." | Ask: Can I check it? | Yes. You can touch ice and feel it. => A fact
y: Is this a fact or an opinion? "Winter is the best time of the year." | Look for a feeling word: best. | Another person may like summer more. => An opinion
o: Something many people like is still an opinion. "Pizza is yummy" is not a fact.
t: Facts: check. Opinions: feel.
l: You give an opinion when you say which game you want to play.
g: At dinner, let everyone say one fact and one opinion about the food. Ask your child to add "because" to the opinion.
q: Fact or opinion? A week has 7 days. => Fact | Fact or opinion? Red is the prettiest color. => Opinion | Fact or opinion? Cats are more fun than dogs. => Opinion | Fact or opinion? Fish live in water. => Fact | Say one fact and one opinion about apples. => Fact: they grow on trees. Opinion: they taste great. (Yours may be different.)
k: meaning listen
dw: If two people check a fact, they find the same thing. If two people share opinions, they can say different things, and both are fine.
dx: Listen: "My new kite is red. It is the coolest kite. It has a long tail." Which sentence is an opinion? | Red: you can look and see. | A long tail: you can look and see. | Coolest: this is what someone feels. => It is the coolest kite.
ds: Uri says, "Snakes are scary. That is a fact, because I am scared of them."
df: It is true that he is scared. But some people like snakes. "Snakes are scary" is an opinion.
dg: Turn this into a fact: "Milk is yummy." => Milk comes from cows (or is white) | Which word is an opinion word: tall, ten or awful? => Awful | "Recess is great because we can run." What is the reason? => We can run
# caps | Capital letters, periods and question marks
b: A sentence starts with a capital letter and ends with a mark. A period ends a telling sentence. A question mark ends an asking sentence.
w: Sentence = Words that tell a whole idea. | Capital letter = A big letter, such as T. | Period (.) = A dot at the end of a telling sentence. | Question mark (?) = The mark at the end of a question. | Exclamation point (!) = The mark that shows strong feeling.
r: Start each sentence with a capital letter. | The word I is always a capital. | Names start with a capital: Sam, Rosa. | Put a space between words. | End with a mark.
c: Look at the last mark. It tells you how to read the sentence.
x: What is wrong with this sentence? "the dog ran." | Look at the first letter. It is small. | A sentence starts with a capital. => It should be "The dog ran."
y: Which mark goes at the end? "Where is my hat" | Is it telling or asking? | "Where" asks something. => A question mark
o: Do not put a period after every word. Put just one mark at the end of the sentence.
t: Big letter at the start, mark at the end.
l: You use sentences when you write a card to your grandma.
g: Write a short sentence with a mistake and let your child be the teacher. Children love to catch a missing capital or period.
q: What does a sentence start with? => A capital letter | Which mark goes here? "Can you jump" => A question mark | Fix it: "i like cats." => I like cats. | Which is right: sam, Sam or SaM? => Sam | Fix it: "is ana home" => Is Ana home?
k: sight words
dw: The marks are like signs on the road. A capital says "Start here." A period says "Stop." Without them, all the words run together and are hard to read.
dx: How many sentences are here? "We went to the park. Did you see us? It was fun!" | Count the end marks: a period, a question mark and an exclamation point. | That is 3 marks. => 3 sentences
ds: Gabe writes, "Do you like My Dog?"
df: My and dog are not names, so they do not need a capital: "Do you like my dog?"
dg: Write a question for this answer: "I am five." => How old are you? | Fix it: "my cat is max" => My cat is Max. | Which mark shows that you are excited? => An exclamation point
`);
})();
