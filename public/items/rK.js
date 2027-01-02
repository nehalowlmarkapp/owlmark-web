/* Owlmark Kindergarten reading: 27 original multiple-choice items in the style of FAST Star Early Literacy
   (27 questions on test day, every question read aloud). Aligned to FLDOE B.E.S.T. ELA Kindergarten benchmarks
   (checked 2026-12-15). Every passage and item was written for Owlmark. Not copied or adapted from any released
   or secure item. Not affiliated with Renaissance or the Florida Department of Education.
   sayChoices: false means Read to me reads the question but not the choices, because the child must read them. */
{
const { mc } = window.OWL_Q;
const P = 'pa', H = 'ph', V = 'voc', C = 'comp';
const quiet = { sayChoices: false };
window.OWL_BANK['RK'] = {
  short: 'Star Early Literacy', test: 'Star Early Literacy practice', style: 'star', minutes: 0, shuffle: true, ordered: true,
  about: 'Short multiple-choice questions like the K-2 FAST Star Early Literacy test, 27 questions on test day. Tap Read to me to hear each question. Sit nearby and help with the buttons, but let your child choose the answers.',
  ttsNote: 'Read to me reads every question. When a question checks whether your child can read letters or words, it does not read the choices out loud, just like test day.',
  cats: { pa: 'Hearing sounds in words', ph: 'Letters, phonics and sight words', voc: 'Word meanings', comp: 'Understanding what we read' },
  passages: {
    pip: { diff: 1, title: 'Pip the Pup', paras: ['Pip is a pup.', 'Pip has a red ball.', 'The ball rolls in the mud.', 'Pip digs and digs. He gets the ball!', 'Now Pip is a mud pup.'] },
    duck: { diff: 1, title: 'Ducks', paras: ['Ducks live by ponds.', 'Ducks have webbed feet.', 'Webbed feet help ducks swim.', 'Ducks eat plants and bugs.'] }
  },
  items: [
    mc('rKr-0001', P, 'ELA.K.F.1.2', 'Which word rhymes with cat?', ['hat', 'cup', 'dog'], 'Cat and hat both end with "at." Words that rhyme sound the same at the end.', { diff: 1, sample: true }),
    mc('rKr-0002', P, 'ELA.K.F.1.2', 'Which word rhymes with bee?', ['tree', 'bed', 'sun'], 'Bee and tree both end with the "ee" sound.', { diff: 1 }),
    mc('rKr-0003', P, 'ELA.K.F.1.2', 'Which word begins with the same sound as sun?', ['sock', 'moon', 'fan'], 'Sun and sock both begin with the /s/ sound.', { diff: 1, sample: true }),
    mc('rKr-0004', P, 'ELA.K.F.1.2', 'Which word ends with the same sound as fish?', ['dish', 'fig', 'fin'], 'Fish and dish both end with the /sh/ sound.', { diff: 2 }),
    mc('rKr-0005', P, 'ELA.K.F.1.2', 'Clap the word parts in rabbit. How many parts do you hear?', ['2', '1', '3'], 'Rab-bit. Two claps, so rabbit has 2 parts (syllables).', { diff: 2, sample: true }),
    mc('rKr-0006', P, 'ELA.K.F.1.2', 'Put these word parts together: sun ... shine. What word do you hear?', ['sunshine', 'sunset', 'shiny'], 'Sun plus shine makes sunshine.', { diff: 1 }),
    mc('rKr-0007', P, 'ELA.K.F.1.2', 'Which word has the same middle sound as cat?', ['bag', 'big', 'bug'], 'Cat and bag both have the short a sound in the middle. Big has short i and bug has short u.', { diff: 3 }),

    mc('rKr-0008', H, 'ELA.K.F.1.3', 'Which letter makes the first sound in ball?', ['b', 'd', 'p'], 'Ball starts with the /b/ sound, and the letter b makes that sound. Lowercase b and d are easy to mix up: b has its bump on the right.', { diff: 1, ...quiet, sample: true }),
    mc('rKr-0009', H, 'ELA.K.F.1.3', 'Which letter makes the first sound in moon?', ['m', 'n', 'w'], 'Moon starts with /m/. The letter m makes the /m/ sound.', { ...quiet, diff: 1 }),
    mc('rKr-0010', H, 'ELA.K.F.1.3', 'Which letter makes the last sound in bus?', ['s', 'b', 'z'], 'Bus ends with the /s/ sound, spelled with the letter s.', { ...quiet, diff: 2 }),
    mc('rKr-0011', H, 'ELA.K.F.1.1', 'Which is the capital letter for g?', ['G', 'Q', 'C'], 'Capital G looks like a C with a little shelf. Q has a tail, and C has no shelf.', { ...quiet, diff: 2 }),
    mc('rKr-0012', H, 'ELA.K.F.1.1', 'Which one is a letter, not a word?', ['t', 'ten', 'top'], 'A letter is just one symbol, like t. Ten and top are words made of letters.', { ...quiet, diff: 1 }),
    mc('rKr-0013', H, 'ELA.K.F.1.3', 'Read this word: pig. Which picture shows the word?', ['🐷', '🐶', '🐔'], 'P-i-g says pig. The picture of the pig matches.', { diff: 2, ...quiet, say: 'Read the word on the screen. Then choose the picture that matches the word.', sample: true }),
    mc('rKr-0014', H, 'ELA.K.F.1.3', 'Find the word sun.', ['sun', 'sit', 'run'], 'Sun starts with s and ends with n: s-u-n. Sit ends with t, and run starts with r.', { ...quiet, diff: 2 }),
    mc('rKr-0015', H, 'ELA.K.F.1.4', 'Find the word the.', ['the', 'to', 'he'], '"The" is a sight word we see in almost every book: t-h-e.', { diff: 2, ...quiet, sample: true }),
    mc('rKr-0016', H, 'ELA.K.F.1.4', 'Find the word is.', ['is', 'it', 'in'], '"Is" is spelled i-s. It ends with t and in ends with n.', { ...quiet, diff: 3 }),

    mc('rKr-0017', V, 'ELA.K.V.1.3', 'Which one is a fruit?', ['🍌 banana', '🥕 carrot', '🧀 cheese'], 'A banana is a fruit. A carrot is a vegetable and cheese is made from milk.', { diff: 1, sample: true }),
    mc('rKr-0018', V, 'ELA.K.V.1.3', 'Red, blue, green, dog. Which word does not belong with the others?', ['dog', 'red', 'blue'], 'Red and blue are colors. A dog is an animal, so it does not belong.', { diff: 1 }),
    mc('rKr-0019', V, 'ELA.K.V.1.3', 'Which word names a feeling?', ['happy', 'table', 'run'], 'Happy is a way we can feel. A table is a thing, and run is something we do.', { diff: 2 }),
    mc('rKr-0020', V, 'ELA.K.R.3.1', 'Listen: The big, fluffy dog ran fast. Which word tells how the dog feels when you touch it?', ['fluffy', 'big', 'fast'], 'Fluffy describes soft fur, so it tells how the dog feels to touch. Big tells size and fast tells how it ran.', { diff: 2 }),
    mc('rKr-0021', V, 'ELA.K.R.3.1', 'Listen: The tiny mouse hid under a leaf. Which word tells the size of the mouse?', ['tiny', 'under', 'hid'], 'Tiny means very small, so it tells the size.', { diff: 2 }),

    mc('rKr-0022', C, 'ELA.K.R.1.1', 'Read "Pip the Pup." Who is the story about?', ['a pup named Pip', 'a red hen', 'a cat named Mud'], 'The story says "Pip is a pup." Pip is the main character.', { diff: 1, psg: 'pip', sample: true }),
    mc('rKr-0023', C, 'ELA.K.R.1.1', 'Where does the ball roll?', ['in the mud', 'up a hill', 'into a box'], 'The story says "The ball rolls in the mud."', { diff: 1, psg: 'pip', sample: true }),
    mc('rKr-0024', C, 'ELA.K.R.3.2', 'What happens at the end of the story?', ['Pip gets the ball and is all muddy.', 'Pip loses the ball.', 'Pip takes a nap.'], 'Pip digs, gets the ball, and "Now Pip is a mud pup." Retelling the end helps us remember the story.', { diff: 2, psg: 'pip' }),
    mc('rKr-0025', C, 'ELA.K.R.2.2', 'Read "Ducks." What is this text mostly about?', ['ducks', 'ponds', 'bugs'], 'Every sentence tells something about ducks, so ducks are the topic.', { diff: 2, psg: 'duck', sample: true }),
    mc('rKr-0026', C, 'ELA.K.R.2.2', 'What helps ducks swim?', ['webbed feet', 'long tails', 'soft beaks'], 'The text says "Webbed feet help ducks swim."', { diff: 2, psg: 'duck' }),
    mc('rKr-0027', C, 'ELA.K.R.2.4', 'Which sentence is an opinion, not a fact?', ['Ducks are the best pets.', 'Ducks have webbed feet.', 'Ducks live by ponds.'], 'An opinion tells what someone thinks or feels. "The best pets" is what someone thinks. The other two can be checked, so they are facts.', { diff: 3, psg: 'duck' })
  ]
};
}
