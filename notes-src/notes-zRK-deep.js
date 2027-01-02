/* Grade K reading notes: the idea in plain words, worked examples with full-sentence answers (Nehal, 2026-12-31). Read last, changes only the fields named here.
   The notes themselves are in the older notes files. All example texts are our own. */
(() => {
const N = window.OWL_NOTES.RK;
const R = (id, x) => { if (!N[id]) throw new Error('notes-zRK: no note ' + id); N[id] = { ...N[id], ...x, deep: { ...N[id].deep, ...(x.deep || {}) } }; };
R('rhyme', {
  ex: { q: 'Which word rhymes with “bell”: “ball,” “shell” or “bed”?', steps: ['Say “bell.” Listen to the end.', '“Ball” and “bed” start like “bell.” But they do not end like it.', 'Say “shell.” It sounds like “bell” at the end.'], a: '“Shell” rhymes with “bell.”' },
  ex2: { q: 'Which word does not rhyme with the others: “pen,” “hen,” “pin” or “ten”?', steps: ['Say all four words. Listen to the end.', '“Pen,” “hen” and “ten” sound the same at the end.', '“Pin” does not sound like them.'], a: '“Pin” does not rhyme with the others.' } });
R('sounds', {
  ex: { q: 'Which word starts with the same sound as “moon”: “nut,” “milk” or “sun”?', steps: ['Say “moon.” First, your lips are closed.', 'Say “nut” and “sun.” Your lips are open at the start.', 'Say “milk.” Your lips are closed first.'], a: '“Milk” starts with the same sound as “moon.”' },
  ex2: { q: 'Which word has the same middle sound as “fin”: “fun,” “lid” or “fan”?', steps: ['Say “fin” very slowly. Listen to the middle.', '“Fun” and “fan” start and end like “fin.” But the middle is different.', 'Say “lid” slowly. The middle is the same.'], a: '“Lid” has the same middle sound as “fin.”' } });
R('parts', {
  ex: { q: 'How many claps do you need for “pajamas”?', steps: ['Say it slowly: pa-ja-mas.', 'Clap one time for each part.', 'Count your claps: 1, 2, 3.'], a: 'You need 3 claps. “Pajamas” has 3 parts.' },
  ex2: { q: 'Say “doghouse.” Now say it without “dog.” What is left?', steps: ['“Doghouse” is made of two small words: “dog” and “house.”', 'Take “dog” away.', 'Say the word that you still have.'], a: '“House” is left.' } });
R('snd', {
  ex: { q: 'How many sounds are in “fish”?', steps: ['Say it very slowly. Put up one finger for each sound.', 'The last two letters, s and h, make one sound.', 'Count your fingers: 1, 2, 3.'], a: '“Fish” has 3 sounds.' },
  ex2: { q: 'Say “hen.” Now start with the sound of p. What word do you get?', steps: ['Take the first sound of “hen” away.', 'Put the sound of p in front.', 'Say the new word fast.'], a: 'You get the word “pen.”' } });
R('letters', {
  ex: { q: 'Which letter makes the first sound in “lamp”?', steps: ['Say “lamp” slowly.', 'It starts like “lion” and “leg.”', 'These words start with the letter l.'], a: 'The letter l makes the first sound in “lamp.”' },
  ex2: { q: 'Which small letter goes with the big letter R: n, r or p?', steps: ['Say the name of the big letter.', 'The small letter has the same name. But it has a new shape.', 'It has a short line and a small arm at the top: r.'], a: 'The small letter r goes with the big letter R.' } });
R('words', {
  ex: { q: 'Read this word: six. What does it mean?', steps: ['Say the sound of each letter: s, i, x.', 'Say the sounds fast, with no stop.', 'You read “six.” It is a number.'], a: 'The word is “six.” It is the number that comes after five.' },
  ex2: { q: 'Read these words: hen, hem, him. Which one is a bird?', steps: ['All three words start with h.', 'Look at the middle and at the end of each word.', 'The word with e and n is “hen.” A hen is a bird.'], a: 'The hen is a bird.' } });
R('spell', {
  ex: { q: 'How do you spell “jet”?', steps: ['Say it slowly. You hear three sounds.', 'It starts like “jam.” The middle is like the middle of “bed.” It ends like “cat.”', 'Write one letter for each sound: j, e, t.'], a: 'You spell it j, e, t.' },
  ex2: { q: 'You carry things in it. Which letter is missing? b _ g', steps: ['You carry things in a bag.', 'Say “bag” slowly. Listen to the middle.', 'It is like the middle of “cat.” So you write an a.'], a: 'The letter a is missing. The word is “bag.”' } });
R('sight', {
  ex: { q: 'Which word is “the”: he, the or ten?', steps: ['You need the letters t, h and e.', 'Look at the first word. It has no t.', 'Look at the last word. It has no h.'], a: 'The word in the middle is “the.” It has all three letters: t, h, e.' },
  ex2: { q: 'Which word goes in the blank: “is” or “are”? “The cat ___ on the mat.”', steps: ['Who is the sentence about? It is about one cat.', 'For one, you say “is.”', 'Read it again: “The cat is on the mat.” It sounds right.'], a: 'The word “is” goes in the blank.' } });
R('meaning', {
  ex: { q: 'Which word does not belong: “apple,” “pear,” “shoe” or “grape”?', steps: ['You can eat an apple, a pear and a grape. They are fruit.', 'You wear a shoe on your foot.', 'You cannot eat a shoe.'], a: '“Shoe” does not belong. The others are fruit.' },
  ex2: { q: 'What is the opposite of “wet”?', steps: ['“Wet” means that there is water on it.', 'Think of a towel in the sun. Soon there is no water in it.', 'Then the towel is dry.'], a: 'The opposite of “wet” is “dry.”' } });
R('listen', {
  ex: { q: 'Listen: “Tess lost her mitten in the snow. A bird sat next to it and sang. Tess ran to the bird and found her mitten.” Who helped Tess?', steps: ['Tess wanted to find her mitten.', 'The bird sat next to the mitten and sang.', 'Tess ran to the bird. There was the mitten!'], a: 'The bird helped Tess find her mitten.' },
  ex2: { q: 'Tell the story about Tess in order. What happened first, next and last?', steps: ['Think of the start. Tess lost her mitten.', 'Think of the middle. A bird sat next to the mitten and sang.', 'Think of the end. Tess found her mitten.'], a: 'First, Tess lost her mitten. Next, a bird sat by it and sang. Last, Tess found her mitten.' } });
R('fo', {
  ex: { q: '“Ice is cold.” Is this a fact or an opinion?', steps: ['Ask, “Can I check it?”', 'Yes. You can touch ice and feel it.', 'Ice is cold for everybody.'], a: 'It is a fact, because you can check it.' },
  ex2: { q: '“Winter is the best time of the year.” Is this a fact or an opinion?', steps: ['Listen for a feeling word. It is “best.”', 'Your friend may like summer more.', 'You cannot check which one is the best.'], a: 'It is an opinion, because it is what somebody thinks.' } });
R('caps', {
  ex: { q: 'What is wrong with this sentence? “the sun is hot.”', steps: ['Look at the end. There is a period. That is right.', 'Look at the first letter. It is a small t.', 'A sentence starts with a capital letter.'], a: 'The first letter must be a capital: “The sun is hot.”' },
  ex2: { q: 'Which mark goes at the end? “Where is my hat”', steps: ['Say it out loud. Does it tell or ask?', 'The word “Where” asks for a place.', 'So the sentence is a question.'], a: 'A question mark goes at the end: “Where is my hat?”' } });
})();
