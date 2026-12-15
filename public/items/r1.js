/* Owlmark Grade 1 reading: 27 original multiple-choice items in the style of FAST Star Early Literacy
   (taken by first graders in PM1 and PM2; 27 questions, every question read aloud). Aligned to FLDOE B.E.S.T. ELA
   Grade 1 benchmarks (checked 2026-12-15). Every passage and item was written for Owlmark. Not copied or adapted
   from any released or secure item. Not affiliated with Renaissance or the Florida Department of Education.
   sayChoices: false means Read to me reads the question but not the choices, because the child must read them. */
{
const { mc } = window.OWL_Q;
const P = 'pa', H = 'ph', V = 'voc', C = 'comp';
const quiet = { sayChoices: false };
window.OWL_BANK['R1'] = {
  short: 'Star Early Literacy', test: 'FAST Star Early Literacy practice', style: 'star', minutes: 0, shuffle: true, ordered: true,
  about: 'Multiple-choice questions like FAST Star Early Literacy, which first graders take in the fall and winter (27 questions on test day). In spring, first graders move to Star Reading, so try the Grade 2 reading test for a stretch. Tap Read to me to hear each question.',
  ttsNote: 'Read to me reads every question. When a question checks whether your child can read the words, it does not read the choices or the story out loud, just like test day.',
  cats: { pa: 'Hearing sounds in words', ph: 'Phonics and sight words', voc: 'Word meanings', comp: 'Understanding what we read' },
  passages: {
    rosa: { diff: 1, title: 'Two Crayons', paras: [
      'My name is Rosa. At art time, I had two crayons left. One was red and one was blue.',
      'My friend Ben had no crayons at all. He looked at his empty paper and frowned.',
      'I gave Ben my blue crayon. He smiled a big smile.',
      'Ben made a blue sky. I made a red sun. We put our papers side by side.',
      'It was the best picture we ever made.'] },
    bats: { diff: 2, title: 'Bats at Night', paras: [
      'Bats are animals that can fly. Most bats sleep in the day and wake up at night.',
      '## Where Bats Sleep',
      'Bats sleep upside down. They hang by their feet in caves, trees and even under bridges.',
      '## What Bats Eat',
      'Many bats eat bugs. One bat can eat hundreds of bugs in one night!',
      '## How Bats Find Food',
      'Bats make sounds as they fly. The sounds bounce back to the bat. This helps the bat find bugs in the dark.'] }
  },
  items: [
    mc('r1r-0001', P, 'ELA.1.F.1.2', 'How many sounds do you hear in the word ship? Say it slowly: sh... i... p.', ['3', '4', '2'], 'Ship has 3 sounds: /sh/, /i/, /p/. The letters s and h work together to make one sound.', { diff: 2, sample: true }),
    mc('r1r-0002', P, 'ELA.1.F.1.2', 'Which word rhymes with light?', ['kite', 'lit', 'lime'], 'Light and kite both end with the "ite" sound. Lit and lime start like light but do not end the same.', { diff: 1, sample: true }),
    mc('r1r-0003', P, 'ELA.1.F.1.2', 'Which word begins with the same two sounds as stop?', ['step', 'sock', 'top'], 'Stop and step both begin with /s/ and /t/ blended together: st.', { diff: 2, sample: true }),
    mc('r1r-0004', P, 'ELA.1.F.1.2', 'Which word ends with the same sound as bath?', ['teeth', 'bat', 'bass'], 'Bath and teeth both end with the /th/ sound.', { diff: 2 }),
    mc('r1r-0005', P, 'ELA.1.F.1.2', 'Which word has the same vowel sound as boat?', ['rope', 'cot', 'bat'], 'Boat and rope both have the long o sound, like the letter name O.', { diff: 3 }),

    mc('r1r-0006', H, 'ELA.1.F.1.3', 'Find the word chip.', ['chip', 'ship', 'chop'], 'Chip starts with ch and has a short i: ch-i-p. Ship starts with sh, and chop has an o.', { diff: 1, ...quiet, sample: true }),
    mc('r1r-0007', H, 'ELA.1.F.1.3', 'Find the word frog.', ['frog', 'from', 'fog'], 'Frog has the blend fr and ends with g: f-r-o-g. Fog has no r, and from ends with m.', { ...quiet, diff: 2 }),
    mc('r1r-0008', H, 'ELA.1.F.1.3', 'Which word has a long a sound, like in cake?', ['lake', 'lack', 'lick'], 'The silent e at the end of lake makes the a say its name. Lack has a short a.', { diff: 2, ...quiet, sample: true }),
    mc('r1r-0009', H, 'ELA.1.F.1.3', 'Which word has the same vowel sound as rain?', ['paint', 'pant', 'pin'], 'The vowel team ai says long a in both rain and paint.', { ...quiet, diff: 3 }),
    mc('r1r-0010', H, 'ELA.1.F.1.3', 'Find the word bird.', ['bird', 'bid', 'bread'], 'In bird, the letters ir make one sound, like in her and fur.', { ...quiet, diff: 2 }),
    mc('r1r-0011', H, 'ELA.1.F.1.3', 'Find the word napkin.', ['napkin', 'napping', 'kitten'], 'Break it into two parts: nap + kin = napkin.', { ...quiet, diff: 3 }),
    mc('r1r-0012', H, 'ELA.1.F.1.4', 'Find the word were.', ['were', 'where', 'wear'], '"Were" is a sight word: w-e-r-e. Where has an h, and wear has an a.', { ...quiet, diff: 3 }),
    mc('r1r-0013', H, 'ELA.1.F.1.4', 'Find the word said.', ['said', 'sad', 'sand'], '"Said" is a tricky sight word. It is spelled s-a-i-d but sounds like "sed."', { diff: 2, ...quiet, sample: true }),

    mc('r1r-0014', V, 'ELA.1.V.1.2', 'Listen: Jen jumped over the puddle. When did Jen jump?', ['It already happened.', 'It is happening now.', 'It will happen later.'], 'The ending -ed in jumped tells us the action already happened.', { diff: 2 }),
    mc('r1r-0015', V, 'ELA.1.V.1.2', 'Which word means more than one box?', ['boxes', 'boxs', 'boxed'], 'For words that end in x, add -es to show more than one: boxes.', { ...quiet, diff: 2 }),
    mc('r1r-0016', V, 'ELA.1.V.1.3', 'Listen: The puppy was so sleepy that it yawned and curled up in its bed. What does yawned mean?', ['opened its mouth wide because it was sleepy', 'barked very loudly', 'ran in a circle'], 'The clues "so sleepy" and "curled up in its bed" tell us the puppy opened its mouth wide because it was tired.', { diff: 2, sample: true }),
    mc('r1r-0017', V, 'ELA.1.V.1.3', 'Listen: Tom wore his warmest coat because it was chilly outside. What does chilly mean?', ['cold', 'hot', 'bright'], 'People wear their warmest coat when it is cold, so chilly means cold.', { diff: 1 }),
    mc('r1r-0018', V, 'ELA.1.R.3.1', 'Listen: The dry leaves crunched under my feet. Which word tells what the leaves sounded like?', ['crunched', 'leaves', 'feet'], 'Crunched is a describing word that helps you hear the leaves.', { diff: 2 }),
    mc('r1r-0019', V, 'ELA.1.V.1.3', 'Apple, pear, plum. Which word belongs with these words?', ['peach', 'carrot', 'bread'], 'Apple, pear and plum are all fruits. A peach is a fruit too.', { diff: 1 }),

    mc('r1r-0020', C, 'ELA.1.R.1.3', 'Read "Two Crayons." Who is telling the story?', ['Rosa', 'Ben', 'the teacher'], 'The story says "My name is Rosa." The words I and my tell us Rosa is telling it.', { diff: 1, psg: 'rosa', sample: true }),
    mc('r1r-0021', C, 'ELA.1.R.1.1', 'Why does Ben frown at the start of the story?', ['He has no crayons.', 'He does not like art.', 'His paper is torn.'], 'The story says Ben "had no crayons at all," so he looked at his empty paper and frowned.', { diff: 1, psg: 'rosa' }),
    mc('r1r-0022', C, 'ELA.1.R.1.1', 'What do Rosa and Ben draw?', ['a sky and a sun', 'a red barn', 'a blue fish'], 'Ben made a blue sky and Rosa made a red sun.', { diff: 1, psg: 'rosa' }),
    mc('r1r-0023', C, 'ELA.1.R.1.2', 'What lesson does the story teach?', ['Sharing can make things better for everyone.', 'Always use a red crayon.', 'Art time is too short.'], 'Rosa shared, Ben smiled, and they made their best picture. The lesson is that sharing helps everyone.', { diff: 2, psg: 'rosa' }),
    mc('r1r-0024', C, 'ELA.1.R.2.2', 'Read "Bats at Night." What is this text mostly about?', ['how bats live', 'how to build a cave', 'why bugs are small'], 'Each part tells something about bats: where they sleep, what they eat and how they find food.', { diff: 2, psg: 'bats', sample: true }),
    mc('r1r-0025', C, 'ELA.1.R.2.1', 'Which heading would help you find out what bats eat?', ['What Bats Eat', 'Where Bats Sleep', 'How Bats Find Food'], 'Headings tell what each part is about. "What Bats Eat" is the part about food.', { diff: 2, sample: true, psg: 'bats' }),
    mc('r1r-0026', C, 'ELA.1.R.2.2', 'How do bats find bugs in the dark?', ['Sounds bounce back to them.', 'They use a light.', 'They follow the moon.'], 'The text says bats make sounds that bounce back, and this helps them find bugs.', { diff: 2, psg: 'bats' }),
    mc('r1r-0027', C, 'ELA.1.R.2.2', 'Where do bats sleep?', ['hanging upside down in caves and trees', 'in nests on the ground', 'in the water'], 'Under "Where Bats Sleep," the text says bats hang by their feet in caves, trees and under bridges.', { diff: 3, psg: 'bats' })
  ]
};
}
