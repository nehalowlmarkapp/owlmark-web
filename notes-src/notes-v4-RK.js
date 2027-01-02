/* ===== Owl Notes: Kindergarten reading (2026-12-29). Format: notes-v0-k2kit.js. Checked against RF.K, RL.K, RI.K and L.K. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, tbl, boxes, lines, dot, rect, SUN, SKY } = window.OWL_NOTE_K2PIC;
const row = (l, on, cap) => svg(cap ? 72 : 60, boxes(l, 12, on) + (cap ? T(160, 66, cap, B) : ''));
const P = {
 rhyme: row(['cat', 'hat', 'bat'], [0, 1, 2], 'They sound the same at the end.'),
 sounds: svg(78, boxes(['s', 'u', 'n'], 10, [0]) + T(118, 64, 'first', B) + T(160, 64, 'middle', B) + T(202, 64, 'last', B)),
 parts: svg(76, boxes(['ta', 'ble'], 10, [0, 1]) + T(160, 66, '2 claps', B)),
 letters: tbl(['Capital', 'Small', 'A word with this letter'], [['B', 'b', 'ball'], ['M', 'm', 'moon'], ['S', 's', 'sock']]),
 words: svg(84, boxes(['m', 'a', 'p'], 10, []) + '<path d="M104 56 h112 m-8 -5 l8 5 l-8 5" fill="none" stroke-width="2"/>' + T(160, 78, 'Slide the sounds together.', B)),
 snd: svg(86, boxes(['c', 'a', 't'], 6, [0]) + T(160, 56, 'Change the first sound.', B) + boxes(['h', 'a', 't'], 62, [0], 24)),
 spell: row(['d', 'o', 'g'], [1], 'One box for each sound'),
 sight: row(['the', 'I', 'see', 'you', 'is'], [0, 3], 'Words that you know right away'),
 meaning: tbl(['Animals', 'Food', 'Clothes'], [['dog', 'apple', 'hat'], ['fish', 'bread', 'sock'], ['hen', 'soup', 'coat']]),
 listen: lines([['Who?', 'a girl and her dog'], ['Where?', 'at the park'], ['What happens?', 'the dog finds a lost ball']], 92),
 fo: lines([['Fact', 'A dog has four legs.'], ['Opinion', 'Dogs are the best pets.']]),
 caps: lines([['Tell', 'The cat is on the bed.'], ['Ask', 'Is the cat on the bed?'], ['Wow!', 'The cat ran out the door!']])
};
window.OWL_NOTE_K2('RK', 'Reading', [['Hearing sounds', ['rhyme', 'sounds', 'parts', 'snd']], ['Letters and words', ['letters', 'words', 'spell', 'sight']], ['Meaning and stories', ['meaning', 'listen', 'fo']], ['Writing sentences', ['caps']]], ['letters', 'rhyme', 'listen'], P, `
# rhyme | Rhyming words
b: Words rhyme when they sound the same at the end, like “cat” and “hat.” Say them out loud and listen to the end.
w: Rhyme = To sound the same at the end. | Ending = The last part of a word. | Word family = Words that end the same way, such as “cat,” “hat” and “bat.” | Sound = What you hear when you say a word.
r: Say both words out loud. | Listen to the end, not to the start. | Change only the first sound to make a new rhyme. | A rhyme can be a silly word, such as “zat.”
c: The first sound is different. The end is the same.
x: Which word rhymes with “bug”: “rug” or “bag”? | Say “bug.” Listen to the end. | Say “rug” and “bag.” => “Rug”
y: Which word does not belong: “pen,” “hen,” “pin” or “ten”? | “Pen,” “hen” and “ten” rhyme. | “Pin” does not. => “Pin”
o: Two words can start the same and still not rhyme. “Bat” and “ball” start the same way. But they do not rhyme.
t: Rhymes match at the end.
l: You hear rhymes in songs and in many books that you love.
g: Stop before the rhyming word when you read a rhyming book, and let your child say it. Silly made-up words count, too.
q: Do “cake” and “lake” rhyme? => Yes | Do “sun” and “sit” rhyme? => No | Say a word that rhymes with “top.” => “Hop,” “mop,” “stop” or “pop” | Which word rhymes with “red”: “bed” or “rock”? => “Bed” | Say two words that rhyme with “day.” => “Play,” “say,” “may,” “way” or other words with the same end
k: sounds snd
dw: When you change the first sound and keep the rest, the end stays the same. That is why “bat,” “cat” and “hat” all rhyme.
dx: Finish the rhyme: “I see a fox. He is in a ___.” | The word must sound like “fox” at the end. | A fox must fit in it. | Try “box.” => The word is “box.” It rhymes with “fox,” and it makes sense.
ds: Liv says, “‘Ship’ and ‘shop’ rhyme, because they start the same way.”
df: Liv listened to the start. Rhymes match at the end. “Ship” rhymes with “lip,” and “shop” rhymes with “mop.”
dg: Do “blue” and “shoe” rhyme? Say them out loud. => Yes. They sound the same at the end. | Which word does not rhyme: “king,” “ring,” “rink” or “sing”? => “Rink” | Make a rhyme with your name. => Any word with the same end, even a silly one
# sounds | Beginning, middle and ending sounds
b: Short words are made of sounds. “Sun” has three. You can hear the first sound, the middle sound and the last sound.
w: Beginning sound = The first sound that you hear. | Middle sound = The sound inside the word. | Ending sound = The last sound that you hear. | Vowel = The letters a, e, i, o and u. They are often in the middle.
r: Say the word slowly. | Stretch it out, like a long rubber band. | The first sound is at the start of the word. | The last sound is where your mouth stops.
c: “Sun” has a first sound, a middle sound and a last sound.
x: Which word starts like “moon”: “milk” or “nut”? | Say “moon.” Your lips are closed first. | Say both words. => “Milk”
y: Which word has the same middle sound as “pig”: “pan” or “lid”? | Say them slowly. | Listen to the middle. => “Lid”
o: Listen to the sound, not to the name of the letter. You say the name of m like “em.” But the sound of m is at the start of “moon.”
t: First, middle, last: tap your shoulder, your elbow and your hand.
l: You use sounds when you want to write a word by yourself.
g: Play “I spy” with sounds: “I spy something that starts like ‘ball.’” Then try last sounds. They are harder to hear.
q: What is the first sound in “fish”? => The sound of f | What is the last sound in “bus”? => The sound of s | Which word starts like “top”: “ten” or “pot”? => “Ten” | Which word has the same middle sound as “cat”: “map” or “cup”? => “Map” | Say a word that ends like “dog.” => “Bag,” “pig,” “frog” or other words with g at the end
k: rhyme letters snd
dw: Your mouth moves each time a new sound comes. Say a word slowly, and you can feel each move. One move is one sound.
dx: Which two words have the same middle sound: “hot,” “hat” or “fox”? | Say “hot” slowly, and listen to the middle. | Say “hat.” The middle is different. | Say “fox.” The middle is the same as in “hot.” => “Hot” and “fox” have the same middle sound.
ds: Kai says, “‘Cat’ ends with the sound of c.”
df: That is the first sound. Say the word slowly, all the way to the end. The last sound is the sound of t.
dg: Which word starts and ends with the same sound: “dad,” “dig” or “sad”? => “Dad” | How many sounds does “up” have? => 2 | Change the last sound in “cat” to the sound of p. What word do you get? => “Cap”
# parts | Clapping word parts
b: Long words have parts. You can clap them. “Ap-ple” has 2 claps. “Cat” has 1 clap. A part like this is called a syllable.
w: Syllable = One part of a word that you can clap. | Clap = One part, one clap. | Blend = To put parts together and say the word. | Compound word = A big word made of two small words, such as “cupcake.”
r: Say the word. Clap one time for each part. | Put your hand under your chin. Your chin goes down for each part. | Put the parts together to hear the word: “ti-ger,” “tiger.” | A long word can have 3 or 4 parts: “di-no-saur.”
c: Say “ta” and clap. Say “ble” and clap. That is 2.
x: How many claps are in “pajamas”? | Say it slowly: pa-ja-mas. | Count the claps. => 3 claps
y: Say “cupcake” without “cup.” What is left? | “Cupcake” is “cup” and “cake.” | Take “cup” away. => “Cake”
o: Do not clap for every letter. “Dog” has 3 letters but only 1 part.
t: Your chin goes down one time for each part.
l: You feel the parts when you sing or cheer a name.
g: Clap the names of the people in your home. Whose name has the most parts? Then say a word in parts, like “pen … cil,” and let your child put it together.
q: How many claps are in “fish”? => 1 | How many claps are in “rabbit”? => 2 | Put it together: “sun … flower.” => “Sunflower” | How many claps are in “elephant”? => 3 | Which word has more parts: “train” or “butterfly”? => “Butterfly.” It has 3.
k: sounds words
dw: Each part has one vowel sound. Your mouth opens to make it. That is why your chin goes down for each part.
dx: Which word has the most parts: “spider,” “bee” or “caterpillar”? | Clap “spi-der.” That is 2. | Clap “bee.” That is 1. | Clap “cat-er-pil-lar.” That is 4. => “Caterpillar” has the most parts. It has 4.
ds: June says, “‘Bus’ has 3 parts: b, u, s.”
df: Those are 3 sounds. Your chin goes down only one time when you say “bus.” So it has 1 part.
dg: Say “rainbow” without “bow.” => “Rain” | Name a food with 3 parts. => “Banana,” “potato,” “broccoli” or another one | How many parts does your first name have? => Clap it to find out
# snd | Counting and changing sounds
b: You can count the sounds in a word. You can change one sound, too. Then you have a new word.
w: Sound = One small part that you hear. | Blend = To put sounds together and say a word. | Count = To find out how many there are. | Change = To take one sound out and put a new one in.
r: Say the word slowly. Put up one finger for each sound. | To blend, say the sounds faster and faster. | When you change one sound, keep the others. | You do not need letters. Use your ears.
c: Change the first sound in “cat,” and you get “hat.”
x: How many sounds are in “dog”? | Put up one finger for each sound. | Count your fingers. => 3 sounds
y: Say “pen.” Start with the sound of t. What word is it? | Take the first sound away. | Put the sound of t first. => “Ten”
o: Count sounds, not letters. “Fish” has 4 letters. But s and h make one sound here. So “fish” has 3 sounds.
t: One finger for each sound.
l: You use this each time you read a new word.
g: Say three sounds with a little stop between them, such as the sounds in “bed.” Let your child say the word. Then trade places.
q: Put these sounds together: s, i, t. => “Sit” | How many sounds are in “me”? => 2 | Say “bug.” Start with the sound of r. => “Rug” | Say “cup.” End with the sound of t. => “Cut” | Say “hat.” Put in the middle sound of “pot.” => “Hot”
k: sounds rhyme words
dw: Words are like towers of blocks. Take out one block and put in a new one. You have a new tower, but the other blocks are the same.
dx: Say “pig.” Start with the sound of w. Then end with the sound of n. What word do you have? | With the sound of w at the start, “pig” is “wig.” | With the sound of n at the end, “wig” is “win.” => The word is “win.”
ds: Ravi says, “‘Ship’ has 4 sounds, because it has 4 letters.”
df: The letters s and h make one sound together. Put up your fingers: “ship” has 3 sounds.
dg: Say “stop” without the first sound. => “Top” | Which word has more sounds: “go” or “got”? => “Got” | Say 3 words that rhyme with “can.” => “Fan,” “man,” “pan,” “ran,” “tan” or “van”
# letters | Letters and their sounds
b: There are 26 letters. Each letter has a big form and a small form, like B and b. Letters stand for sounds, and sounds make words.
w: Alphabet = All 26 letters in order, from A to Z. | Capital letter = The big form, such as A, B and C. | Small letter = The little form, such as a, b and c. | Vowels = The letters a, e, i, o and u. | Consonants = All the other letters.
r: Each letter has a name and a sound. | The big letter and the small letter have the same sound. | The vowels are a, e, i, o and u. | Read letters from left to right.
c: B and b look different. But they are the same letter.
x: Which small letter goes with G? | Say its name. | Find the small letter with the same name. => g
y: Which letter does “lamp” start with? | Say “lamp” slowly. | It starts like “lion.” => The letter l
o: The letters b and d look alike. Make a “thumbs up” with both hands. Your left hand looks like b, and your right hand looks like d.
t: A letter has a name, a shape and a sound.
l: You find letters on signs, on boxes and in your own name.
g: Start with the letters in your child’s name. Look for them on food boxes and street signs. Ask for the sound as well as the name.
q: Which letter makes the first sound in “moon”? => m | What is the big letter for r? => R | Which one is a vowel: t, e or s? => e | Which letter does “zebra” start with? => z | Which letters come right before and right after h? => g and i
k: sounds words spell
dw: Long ago, people wanted to write down what they said. So they made one sign for a sound. That is what a letter is: a sign for a sound.
dx: Put these letters in ABC order: d, a, c, b. | Sing the alphabet. The letter a comes first. | Then come b, c and d. => The order is a, b, c, d.
ds: Ella sees “dog” and reads “bog.”
df: She mixed up d and b. In d, the round part comes first. In b, the tall line comes first.
dg: Name all five vowels. => a, e, i, o, u | Which two letters are in the word “it”? => i and t | Name a word that starts with the same letter as your name. => Any word that starts with that letter
# words | Reading short words
b: You can read a new word. Say the sound of each letter. Then put the sounds together, with no stop.
w: Blend = To put the sounds together. | Sound out = To say the sound of each letter. | Short vowel = The sound in the middle of “cat,” “bed,” “pig,” “hot” and “cup.” | Word = Letters that stand for something that you can say.
r: Start on the left. | Say the sound of each letter. | Put the sounds together with no stop. | Ask, “Is that a real word? Does it make sense?”
c: Put your finger under the word and slide it.
x: Read this word: “sit.” | Say the sounds: s, i, t. | Say them fast. => “Sit”
y: Read these words: “hen,” “hem,” “him.” Which one is a bird? | Look at the middle and at the end. | A hen is a bird. => “Hen”
o: Do not guess from the first letter or from the picture. Look at every letter, up to the last one.
t: Say it slowly. Then say it fast.
l: You can read words on signs, such as “bus” and “stop.”
g: When your child gets stuck, wait a little. Then say, “Say the sounds. Now put them together.” Let your child do the reading before you give the word.
q: Read this word: bed. Where do you see one? => In a bedroom | Read this word: run. Can you do it? => Yes. I can run. | Which word is “pan”: pin, pan or pen? => The one with an a in the middle | Read this: “The dog is big.” What is big? => The dog | Change the a in “bat” to an i. What word is it? => “Bit”
k: letters spell snd
dw: The letters tell you the sounds. The order tells you which sound comes first. “Tap” and “pat” have the same letters. But the order is different, so they are two words.
dx: Read this: “A pig sat in the mud. It got wet.” What got wet? | Say the sounds and read each word. | The first sentence is about a pig. | “It” takes the place of “a pig.” => The pig got wet.
ds: Matt sees “cot” and reads “cat.”
df: He looked at the first letter and at the last one. But he did not look at the middle. There is an o, so the word is “cot.”
dg: Make a word with the letters t, n and e. => “Net” or “ten” | Read this: “Can Sam hop?” Does it tell something or ask something? => It asks something. | Which word does not rhyme with the others: red, bed, led, bad? => “Bad”
# spell | Spelling short words
b: To spell a word, say it slowly. Write one letter for each sound that you hear. Then read your word again.
w: Spell = To put the right letters in the right order. | Sound box = A box for one sound. | Vowel = The letters a, e, i, o and u. Every word needs one. | Check = To read your word again.
r: Say the word. Count the sounds. | Write one letter for each sound, from left to right. | Do not forget the vowel in the middle. | Read it again. Does it sound right?
c: Three sounds need three boxes.
x: How do you spell “hat”? | Say it slowly. | Write one letter for each sound. => h, a, t
y: Which letter is missing? b _ g (You carry things in it.) | The word is “bag.” | Listen to the middle. => a
o: Many short words sound almost alike. “Pin” and “pen” have different vowels. Say the middle very slowly.
t: Say it, tap it, write it, read it.
l: You spell when you write a note or a name on a card.
g: Let your child write words the way they sound. “Kat” for “cat” shows good listening. Say what is right first, and then show the letter that is different.
q: Spell “sun.” => s, u, n | Spell “pig.” => p, i, g | Which letter is missing? f _ x (an animal) => o | Which letter is missing? b e _ (You sleep in it.) => d | Spell the word that rhymes with “hop” and starts like “moon.” => m, o, p
k: words letters sounds
dw: Reading and spelling are one road with two directions. When you read, you go from letters to sounds. When you spell, you go from sounds to letters.
dx: Start with “cat.” Change one letter to make a thing for your head. Then change one letter to make a word for “not cold.” | A thing for your head is a hat. Change the c to an h. | “Not cold” is hot. Change the a to an o. => You write “cat,” “hat,” “hot.”
ds: Nina wants to write “cup.” She writes “cp.”
df: Nina forgot the middle. Say the word slowly, and you hear one more sound. Every word needs a vowel. Here it is u: “cup.”
dg: Spell “ten.” Now read it from the end. What word do you get? => “Net” | Spell a word with a u in the middle. => “Cup,” “bug,” “sun,” “run” or another one | Ana writes “wgi” for “wig.” What is wrong? => The letters are not in the right order.
# sight | Sight words
b: Some words are in almost every book, like “the,” “you” and “said.” They can be hard to sound out. Learn them so well that you know them right away.
w: Sight word = A word that you know as soon as you see it. | Tricky part = The letters that do not sound the way you think. | Read = To look at words and say what they mean. | Sentence = Words that tell a whole idea.
r: Look at the word and say it. | Spell it out loud. | Find the tricky part. | Write it, and then read it in a sentence.
c: These little words are in almost every story.
x: Which word is “the”: he, the, ten? | Look for the letters t, h, e. | Check all three letters. => The one with t, h, e
y: Which word goes in the blank: “is” or “are”? “The cat ___ on the mat.” | There is one cat. | For one, you say “is.” => “Is”
o: Look at all the letters. “Was” and “saw” have the same letters. But they are different words.
t: See it, say it, spell it, write it.
l: You will find “the,” “and,” “is” and “to” on almost every page.
g: Put five sight words on cards and play a quick game each day. When your child knows a word right away three days in a row, put in a new one.
q: Read this: “We can go.” Who can go? => We can. | Which word is “said”: sad, said or sand? => The one with an i in it | Which word goes in the blank: “see” or “he”? “I ___ a dog.” => “See” | Read this: “You can look.” Who can look? => You | Make a sentence with these words: like, I, to, play. => “I like to play.”
k: words caps
dw: Look at a word many times, and your brain keeps it like a photo. Then you do not have to stop at it. You can think about the story.
dx: Read this: “He is my dad. She is my mom. They are at home.” Which word stands for two people? | “He” stands for the dad. | “She” stands for the mom. | “They” stands for both of them. => “They” stands for two people, the dad and the mom.
ds: Leo sees “my” and reads “me.”
df: Both words start with m. So look at the end. “My” ends with a y, and “me” ends with an e.
dg: Find the small word in here: xthez. => “The” | Which word has the most letters: a, are or have? => “Have” | Which word goes in the blank: “do” or “to”? “I ___ not see you.” => “Do”
# meaning | Sorting words by meaning
b: Words can go in groups. A dog, a fish and a hen are all animals. When you know the group, a new word is easier to learn.
w: Group = Things that go together. | Opposite = As different as can be, such as hot and cold. | Action word = A word for something that you do, such as “run.” | Describe = To tell what something is like.
r: Ask, “What are these? How are they alike?” | Find the one that does not belong. | Opposites come in pairs: big and little, up and down. | Some action words are almost the same: walk, march, tiptoe.
c: Each list has the name of its group at the top.
x: Which one does not belong: apple, pear, shoe, grape? | You can eat three of them. | You wear a shoe. => The shoe
y: What is the opposite of “wet”? | “Wet” means that there is water on it. | Think of a word for no water. => “Dry”
o: Listen to the question. When it asks what words mean, do not sort by color or by the first letter.
t: Same kind, same group.
l: You sort by meaning when you put away food, toys and clothes.
g: At the store, ask your child to name five things in one group, such as fruit. Then act out “walk,” “march,” “skip” and “tiptoe,” and talk about how they are different.
q: Name the group: red, blue, green. => Colors | What is the opposite of “fast”? => “Slow” | Which one does not belong: bus, car, cow? => The cow | Name two things in the group “toys.” => A ball, a doll, blocks or others | A bat can be an animal. What else can a bat be? => A stick that you hit a ball with
k: listen fo
dw: Your brain keeps words in groups, like toys in boxes. Somebody tells you that a plum is a fruit. Now you know that you can eat it, even if you have never seen one.
dx: Put these words in two groups: bus, pig, train, duck, car, cow. | You can ride in a bus, a train and a car. | A pig, a duck and a cow are animals. => One group is things to ride in: bus, train, car. The other group is animals: pig, duck, cow.
ds: Pam says, “‘Hot’ and ‘warm’ are opposites.”
df: Hot and warm are almost the same. Opposites are as different as can be. The opposite of “hot” is “cold.”
dg: Which one is the loudest: whisper, talk, shout? => Shout | What is the opposite of “open”? => “Closed” or “shut” | A nose, an ear and a hand are in one group. What is its name? => Parts of the body
# listen | Listening to stories and facts
b: When you hear a story, think about who is in it, where it happens and what happens. When you hear facts, think about what you can learn.
w: Character = A person or an animal in a story. | Setting = Where and when a story happens. | Retell = To tell the story again in your own words. | Author = The person who wrote the book. | Illustrator = The person who made the pictures.
r: Listen all the way to the end. | Ask, “Who? Where? What happened?” | Tell it in order: first, next, last. | Look at the pictures. They tell a part, too. | If you do not know a word, ask about it.
c: These three questions help you retell any story.
x: Listen: “Tess lost her mitten in the snow. A bird sat next to it and sang. Tess ran to the bird and found her mitten.” Who helped Tess? | The bird sat next to the mitten. | Tess ran to the bird. => The bird
y: In the same story, what happened first? | First, she lost the mitten. | Then the bird sang. => She lost her mitten.
o: Do not tell only the part that you liked best. Tell the start, the middle and the end.
t: Who, where, what: then first, next, last.
l: You retell a story when you tell somebody at dinner about your day.
g: Read aloud every day. Stop once or twice and ask, “What do you think will happen? Why?” At the end, let your child retell the story with the pictures.
q: Who writes a book? => The author | Who makes the pictures? => The illustrator | “Ben swam in the lake.” Where is Ben? => In the lake | “The seed got water. It grew.” What helped the seed grow? => Water | “Max ran in and shut the window. His hair was wet.” What was the weather like? => It was raining.
k: meaning fo
dw: A story is like a chain. One thing makes the next thing happen. When you know why each thing happened, you can remember the whole story.
dr: Listen to the story.\\n\\nOwl wanted to sleep, but Frog was singing. “Please stop,” said Owl. “I sing when I am lonely,” said Frog.\\n\\nOwl thought about it. “Sing to me at night,” he said. “I am awake then, and I will sing with you.”\\n\\nThat night, two friends sang.
dx: Why did Frog sing, and how did Owl help? | Listen to Frog: “I sing when I am lonely.” | Listen to Owl: “Sing to me at night.” | At night, Owl is awake. He can sing, too. => Frog sang because he was lonely. Owl asked Frog to sing with him at night.
ds: Dan says, “Owl was angry with Frog until the end.”
df: Listen again. Owl thought about it and made a kind plan. At the end, they are friends.
dg: Who is in the story? => Owl and Frog | When do the two friends sing? => At night | How does Frog feel at the end? How do you know? => Happy, because Frog is not lonely now
# fo | Facts and opinions
b: A fact is true, and you can check it. An opinion is what somebody thinks or feels. People can have different opinions.
w: Fact = Something that you can check. | Opinion = What somebody thinks, likes or feels. | Reason = Why you think so. | Check = To look, count or ask if it is true.
r: Ask, “Can I check it?” Yes means that it is a fact. | Words such as “best,” “fun,” “pretty” and “yucky” show an opinion. | An opinion is not wrong. It is what one person thinks. | Give a reason for your opinion. Say “because.”
c: You can count the legs. You cannot check “best.”
x: “Ice is cold.” Is this a fact or an opinion? | Can you check it? | Yes. You can touch ice. => A fact
y: “Winter is the best time of the year.” Is this a fact or an opinion? | Look for a feeling word: “best.” | You cannot check it. => An opinion
o: Many people can like the same thing. It is still an opinion. “Pizza is yummy” is not a fact.
t: Facts: check. Opinions: feel.
l: You give an opinion when you say which game you want to play.
g: At dinner, let everyone say one fact and one opinion about the food. Ask your child to add “because” to the opinion.
q: “A week has 7 days.” Fact or opinion? => Fact | “Red is the prettiest color.” Fact or opinion? => Opinion | “Cats are more fun than dogs.” Fact or opinion? => Opinion | “Fish live in water.” Fact or opinion? => Fact | Say one fact and one opinion about apples. => Fact: They grow on trees. Opinion: They taste great.
k: meaning listen
dw: Two people check a fact. They find the same thing. Two people tell their opinions. They can say different things, and that is fine.
dx: Listen: “My new kite is red. It is the coolest kite. It has a long tail.” Which sentence is an opinion? | The kite is red. You can look and see. | It has a long tail. You can look and see. | You cannot check “coolest.” It is what somebody feels. => “It is the coolest kite” is an opinion.
ds: Uri says, “Snakes are scary. That is a fact, because I am scared of them.”
df: It is true that Uri is scared. But some people like snakes. So “Snakes are scary” is an opinion.
dg: “Milk is yummy.” Say a fact about milk. => Milk comes from cows, or milk is white. | Which word shows an opinion: tall, ten or awful? => “Awful” | “Recess is great because we can run.” What is the reason? => We can run.
# caps | Capital letters, periods and question marks
b: A sentence starts with a capital letter and has a mark at the end. A period ends a sentence that tells. A question mark ends a sentence that asks.
w: Sentence = Words that tell a whole idea. | Capital letter = A big letter, such as T. | Period (.) = A dot at the end of a sentence that tells. | Question mark (?) = The mark at the end of a question. | Exclamation point (!) = The mark that shows a strong feeling.
r: Start each sentence with a capital letter. | The word “I” is always a capital. | Names start with a capital: Sam, Rosa. | Put a space between words. | End with a mark.
c: Look at the last mark. It tells you how to read the sentence.
x: What is wrong with this sentence? “the dog ran.” | Look at the first letter. It is small. | It must be big. => It should be “The dog ran.”
y: Which mark goes at the end? “Where is my hat” | “Where” asks something. | So it is a question. => A question mark
o: Do not put a period after every word. Put just one mark at the end of the sentence.
t: Big letter at the start, mark at the end.
l: You write sentences when you make a card for your grandma.
g: Write a short sentence with a mistake and let your child be the teacher. Children love to catch a missing capital or period.
q: What does a sentence start with? => A capital letter | Which mark goes at the end? “Can you jump” => A question mark | Fix it: “i like cats.” => “I like cats.” | Which name is right: sam, Sam or SaM? => Sam | Fix it: “is ana home” => “Is Ana home?”
k: sight words
dw: The marks are like signs on a road. A capital says, “Start here.” A period says, “Stop.” Without them, all the words run together and are hard to read.
dx: How many sentences are here? “We went to the park. Did you see us? It was fun!” | Find the marks at the end: a period, a question mark and an exclamation point. | That is 3 marks. | Each sentence has one mark at its end. => There are 3 sentences.
ds: Gabe writes, “Do you like My Dog?”
df: “My” and “dog” are not names. So they do not need a capital: “Do you like my dog?”
dg: Write a question for this answer: “I am five.” => How old are you? | Fix it: “my cat is max” => “My cat is Max.” | Which mark shows a strong feeling? => An exclamation point
`);
})();
