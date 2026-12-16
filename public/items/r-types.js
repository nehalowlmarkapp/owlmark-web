/* FAST-style question types for Owlmark reading tests (Grades 3-8), all original.
   FLDOE's FAST ELA Reading test design lists these item types besides plain multiple choice:
   two-part evidence questions (Part A / Part B), multiselect ("choose two"), selectable hot text
   (click a sentence from the passage) and table match (click one box in each row).
   This file, loaded after r-teach.js:
   1. joins our old back-to-back "Part A:" / "Part B:" questions into one two-part question (type 'ebsr'),
   2. shows passage table-match questions as a clickable table (match.grid) and gives "two answers" questions a limit (multi.n),
   3. adds new questions in these formats for the passages (ids r3t-, r4t-, ...).
   Answer choices are written correct-first and mixed here with a fixed seed, so ids and order stay stable.
   Hot-text options stay in passage order. */
{
const BANK = window.OWL_BANK;
const hash = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
// Mix choices (correct ones first in `c`, `nOk` of them) with a seed; returns { choices, answer } (answer: index or array).
function mixC(id, c, nOk = 1){
  let x = hash(id) || 1; const r = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
  const order = c.map((_, j) => j); for (let i = order.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const choices = order.map(o => c[o]), ok = order.map((o, k) => o < nOk ? k : -1).filter(k => k >= 0);
  return { choices, answer: nOk === 1 ? ok[0] : ok };
}
// Same mix for an existing question whose right answer is at index `ans`.
const mixAt = (id, c, ans) => { const m = mixC(id, [c[ans], ...c.filter((_, j) => j !== ans)]); return m; };
const catOf = code => /\.R\.1\./.test(code) ? 'lit' : /\.R\.2\./.test(code) ? 'inf' : 'voc';
// Part definitions: mc {s, c}  ·  two answers {s, c, two:true}  ·  hot text {s, hot:[sentences], a:[indexes], lead}
function part(id, p){
  if (p.hot) return { type: 'hot', stem: p.s, opts: p.hot, answer: p.a, lead: p.lead };
  if (p.two) return { type: 'multi', n: 2, stem: p.s, ...mixC(id, p.c, 2) };
  return { type: 'mc', stem: p.s, ...mixC(id, p.c) };
}
const Q = {
  // Two-part: Part A then Part B.
  E: (id, psg, code, A, B, why, diff = 3) => ({ id, psg, code, diff, type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.', parts: [part(id + 'a', A), part(id + 'b', B)], why }),
  // Click the sentence(s).
  H: (id, psg, code, s, lead, hot, a, why, diff = 2) => ({ id, psg, code, diff, ...part(id, { s, hot, a, lead }), stem: s, why }),
  // Choose two.
  S: (id, psg, code, s, c, why, diff = 2) => ({ id, psg, code, diff, ...part(id, { s, c, two: true }), stem: s, why }),
  // Table match: columns, then rows of [statement, right column].
  G: (id, psg, code, s, cols, rows, why, diff = 2) => ({ id, psg, code, diff, type: 'match', grid: true, stem: s, opts: cols, rows: rows.map(r => [r[0]]), answer: rows.map(r => r[1]), why })
};
const { E, H, S, G } = Q;

const NEW = {
R3: [
  H('r3t-0001', 'nadia', 'ELA.3.R.1.1', 'Paragraph 2 tells how Nadia feels while she waits. Click the TWO sentences that show how nervous she is.', 'From paragraph 2:',
    ['Now she sat in the third row of the Riverside Community Center, waiting for her name to be called.', 'Her stomach was a tangle of knots.', 'Her hands felt like they weighed a thousand pounds.'], [1, 2],
    'Look for sentences about Nadia\'s body and feelings, not about where she is.\nThe first sentence only tells where she sits and what she is waiting for.\n"A tangle of knots" and hands that weigh "a thousand pounds" both show a scared, nervous feeling.\nWhy these two? They describe how her body feels, which shows how nervous she is.'),
  H('r3t-0002', 'bees', 'ELA.3.R.2.2', 'Click the sentence in paragraph 5 that tells what the DIRECTION of the waggle dance means.', 'From paragraph 5:',
    ['The waggle dance holds two important clues.', 'The direction of the straight line tells the other bees which way to fly, compared to the direction of the sun.', 'The length of the waggle tells them how far to go.', 'A longer waggle means the flowers are farther away.'], [1],
    'The question asks about direction, so look for the word direction.\nThe third and fourth sentences are about length and distance, not direction.\nWhy this sentence? It says the direction of the line tells bees which way to fly.'),
  E('r3t-0003', 'swim', 'ELA.3.R.2.4',
    { s: 'Which reason does the author say matters MOST?', c: ['Swimming keeps children safe.', 'Swimming is great exercise.', 'Swimming opens the door to fun.', 'Swimming lessons are free in every city.'] },
    { s: 'Which sentence from paragraph 2 tells the reader that this reason matters most?', lead: 'From paragraph 2:', hot: ['The most important reason is safety.', 'According to the Centers for Disease Control and Prevention, drowning is the leading cause of death for children ages 1 to 4 in the United States.', 'Swimming lessons teach children how to float, how to get back to the side of a pool and how to stay calm in the water.', 'These skills can help keep children safe.'], a: [0] },
    'Part A: The author gives three reasons: safety, exercise and fun.\nPart B: Look for words that rank a reason, like "most important."\nWhy this answer? Paragraph 2 begins, "The most important reason is safety," so safety matters most.'),
  E('r3t-0004', 'lemon', 'ELA.3.R.1.3',
    { s: 'How does Ava feel about Leo\'s idea at the end of the story?', c: ['She thinks it was better than her own idea.', 'She thinks it took too long to work.', 'She is upset that Leo got all the credit.', 'She thinks the lemonade sold better.'] },
    { s: 'Which sentence from paragraph 8 best supports the answer to Part A?', lead: 'From paragraph 8:', hot: ['By lunchtime, the pops were gone.', 'Ava counted the money twice.', '"We have enough for the kite," she said.', 'Then she looked at Leo.', '"Your idea was better than mine."'], a: [4] },
    'Part A: At ten o\'clock Ava had sold only three cups, but the pops sold out.\nPart B: Find the sentence where Ava says what she thinks of Leo\'s idea.\nWhy this answer? Ava tells Leo, "Your idea was better than mine."'),
  G('r3t-0005', 'creek', 'ELA.3.R.1.1', 'What does each animal do in the story? Click one box in each row.', ['Deer', 'Bear', 'Tortoise'],
    [['Tries to jump across in one leap', 'Deer'], ['Places flat stones one at a time', 'Tortoise'], ['Shoves a huge boulder that will not move', 'Bear'], ['Lands with a splash in the cold water', 'Deer']],
    'Reread paragraphs 3, 4 and 5. Each one tells what a different animal tries.\nDeer leaps and lands in the water (paragraph 3). Bear shoves a boulder (paragraph 4). Tortoise places stones (paragraph 5).\nWhy this matters: comparing what each character does shows why Tortoise\'s slow, steady plan works.'),
  S('r3t-0006', 'mateo', 'ELA.3.R.1.1', 'Which TWO events show that Mateo has changed by the end of the story?',
    ['A younger boy asks Mateo how to get to the park.', 'Mateo tells the boy to turn right at the robot hydrant.', 'Mateo turns right on Ray instead of Bay.', 'Mateo says "No" when Priya asks if he is lost.', 'Mateo stands in front of a pond he has never seen.'],
    'At the start, Mateo gets lost and does not know his way.\nLook for events near the end that show the opposite.\nWhy these two? Someone now asks Mateo for help, and he gives directions using landmarks. The other choices happen at the beginning, when he is still lost.'),
  G('r3t-0007', 'storm', 'ELA.3.R.2.1', 'Does each event make a hurricane grow stronger or lose power? Click one box in each row.', ['Grows stronger', 'Loses power'],
    [['The storm stays over warm ocean water.', 'Grows stronger'], ['The storm moves over land.', 'Loses power'], ['Warm, moist air rises faster and faster.', 'Grows stronger'], ['The storm moves over cooler water.', 'Loses power']],
    'The article explains causes and effects. Reread "Growing Stronger" and "Losing Power."\nWarm water is the storm\'s fuel, so warm water and rising warm air make it stronger.\nWhy? Land and cooler water cut off the fuel, so the storm weakens.'),
  G('r3t-0008', 'monarch', 'ELA.3.R.2.1', 'Which stage of a monarch\'s life does each detail describe? Click one box in each row.', ['Egg', 'Caterpillar', 'Chrysalis', 'Adult'],
    [['Sheds its skin several times', 'Caterpillar'], ['Is about the size of a pinhead', 'Egg'], ['Hangs inside a hard green case', 'Chrysalis'], ['Pumps fluid into its wings', 'Adult']],
    'The headings Egg, Caterpillar, Chrysalis and Adult tell where to look.\nFind each detail under its heading.\nWhy this works: the article is organized in time order, one stage per section.'),
  H('r3t-0009', 'monarch', 'ELA.3.R.2.2', 'Click the sentence in paragraph 3 that shows how much a caterpillar grows.', 'From paragraph 3:',
    ['The caterpillar\'s first meal is its own eggshell.', 'Then it begins to eat milkweed leaves, and it hardly stops.', 'As it grows, it sheds its skin several times.', 'In about two weeks, it can become thousands of times heavier than when it hatched.'], [3],
    'The question asks HOW MUCH it grows, so look for an amount.\nWhy this sentence? "Thousands of times heavier" tells how much it grows. The others tell what it eats or does.'),
  S('r3t-0010', 'gator', 'ELA.3.R.2.2', 'Which TWO details are true of BOTH alligators and crocodiles?',
    ['They lay eggs in nests.', 'They can stay underwater for a long time.', 'They have a wide snout shaped like a U.', 'They live only in fresh water.', 'They are usually dark gray or almost black.'],
    'Paragraph 1 tells how the two animals are alike. The other sections tell how they are different.\nWhy these two? Paragraph 1 says both lay eggs in nests and both can stay underwater a long time. The U snout, fresh water and dark color describe only alligators.'),
  E('r3t-0011', 'recycle', 'ELA.3.R.2.4',
    { s: 'What is one reason Kayla gives to support her claim?', c: ['A club would cut down on trash.', 'Sorting trash is too messy.', 'Lunch would be shorter.', 'Recycling bins cost too much.'] },
    { s: 'Which detail supports the answer to Part A?', c: ['"less garbage would end up in the landfill"', '"everyone would get a chance to be a leader"', '"it would only take a few seconds per student"', '"Kids from different grades could work as a team"'] },
    'Part A: Kayla\'s reasons begin with First, Second and Third.\nPart B: The detail must be about trash.\nWhy this answer? Less garbage in the landfill shows how a club would cut down on trash.'),
  H('r3t-0012', 'owl1+owl2', 'ELA.3.R.2.2', 'In Text 1, click the sentence in paragraph 3 that explains how an owl finds where a mouse is hiding.', 'From Text 1, paragraph 3:',
    ['Owls also have amazing hearing.', 'In some owls, one ear opening is a little higher than the other.', 'Sounds reach each ear at slightly different times, which helps the owl find exactly where a mouse is hiding, even under leaves.'], [2],
    'The question asks HOW the owl finds the mouse.\nThe first two sentences set up the idea. The last one gives the reason.\nWhy this sentence? Sounds reaching each ear at different times is what helps the owl find the mouse.'),
  E('r3t-0013', 'wright', 'ELA.3.R.2.2',
    { s: 'According to the author, what helped the Wright brothers succeed?', c: ['careful observation, testing and learning from mistakes', 'good luck on a windy day', 'money from their bicycle shop', 'the numbers in other scientists\' books'] },
    { s: 'Which sentence from the article best supports the answer to Part A?', c: ['"When their test results did not match the numbers in other scientists\' books, they built their own wind tunnel and tested about 200 wing shapes."', '"Wilbur and Orville Wright owned a bicycle shop in Dayton, Ohio."', '"The Flyer rose into the air and stayed up for 12 seconds, traveling 120 feet."', '"For thousands of years, people dreamed of flying like birds."'] },
    'Part A: Paragraph 6 says their success "did not come from luck."\nPart B: Look for a sentence that shows them testing and learning.\nWhy this answer? Building a wind tunnel and testing 200 wing shapes is careful testing after a mistake.'),
  G('r3t-0014', 'bee', 'ELA.3.R.1.1', 'Who does each thing in the story? Click one box in each row.', ['Keisha', 'Owen'],
    [['Spells "enormous" correctly', 'Owen'], ['Pictures her notebook', 'Keisha'], ['Says, "Next year I\'m going to beat you."', 'Owen'], ['Offers to practice together', 'Keisha']],
    'Reread who speaks and acts in paragraphs 4, 7, 10 and 11.\nWhy this matters: what each character says and does shows who they are. Keisha is kind even after she wins.'),
  E('r3t-0015', 'heron', 'ELA.3.R.1.2',
    { s: 'What lesson does Young Heron learn?', c: ['Being patient can help you reach your goal.', 'It is fun to splash in a marsh.', 'Turtles know more than herons.', 'You should always fish alone.'] },
    { s: 'Which sentence from the story best supports the answer to Part A?', c: ['"Soon a little fish swam right up to Young Heron\'s feet."', '"He splashed into the water."', '"Turtle watched from a log."', '"\'Waiting is boring,\' said Young Heron."'] },
    'Part A: Young Heron catches nothing while splashing, then catches a fish when he stands still.\nPart B: Find what happens BECAUSE he is still.\nWhy this answer? Once he waits quietly, a fish comes right to him, so patience works.'),
  H('r3t-0016', 'camera', 'ELA.3.R.1.1', 'Click the sentence in paragraph 5 that shows the moment Sofia changes how she takes pictures.', 'From paragraph 5:',
    ['At first, Sofia wanted to snap everything.', 'But each time she lifted the camera, she remembered: only twenty-four.', 'So she started to wait.', 'She waited for the dog next door to stop wiggling.', 'She waited for the light to turn gold in the evening.'], [2],
    'Look for the turning point: what she does differently.\n"At first" tells what she did before. The "She waited..." sentences are examples after the change.\nWhy this sentence? "So she started to wait" is the change itself.'),
  S('r3t-0017', 'hatch', 'ELA.3.R.2.2', 'Which TWO actions can beach visitors take to help hatchlings reach the sea?',
    ['Fill in holes they dug', 'Take their chairs off the beach at night', 'Turn on bright porch lights', 'Build tall sandcastles near nests', 'Shine flashlights at the water'],
    'Paragraph 4 lists ways people can help.\nWhy these two? Filling in holes and removing chairs give hatchlings a clear path. Bright lights confuse them, and sandcastles block the way.'),
  G('r3t-0018', 'hunters', 'ELA.3.R.2.2', 'What does each tool do? Click one box in each row.', ['Satellites', 'Dropsondes'],
    [['Take pictures of hurricanes from space', 'Satellites'], ['Fall toward the ocean with a small parachute', 'Dropsondes'], ['Measure wind, temperature and air pressure as they fall', 'Dropsondes']],
    'Paragraph 3 tells about satellites. Paragraph 4 tells about dropsondes.\nWhy this matters: pictures from space cannot tell everything, so crews drop dropsondes to measure the storm.'),
  G('r3t-0019', 'sprout', 'ELA.3.R.2.1', 'When does each step happen? Click one box in each row.', ['First', 'Next', 'Then', 'Finally'],
    [['Check the beans every day', 'Finally'], ['Line the cup with a folded paper towel', 'First'], ['Pour a little water into the bottom', 'Then'], ['Push the beans between the towel and the cup', 'Next']],
    'The steps use order words: First, Next, Then, After that, Finally.\nMatch each step to its order word in paragraphs 3 to 7.\nWhy this works: the "Steps" section is organized in time order.'),
  H('r3t-0020', 'dolph1+dolph2', 'ELA.3.R.3.3', 'Text 1 explains echolocation. Click the sentence from Text 2, paragraph 3, that connects to that idea.', 'From Text 2, paragraph 3:',
    ['The captain turned off the motor.', 'In the quiet, he lowered a special microphone into the water.', 'Through the speaker, we heard squeaky whistles and fast clicks.', '"They\'re talking to each other," the captain said.', '"And the clicks help them find fish."'], [4],
    'Echolocation in Text 1 means using clicks and echoes to find fish.\nHearing clicks is not the same as using them to find food.\nWhy this sentence? The captain says the clicks help dolphins find fish, which is echolocation.'),
  E('r3t-0021', 'marble', 'ELA.3.R.1.1',
    { s: 'How does Theo change by the end of the story?', c: ['He learns that a plan can help.', 'He decides to build alone.', 'He stops liking marble runs.', 'He becomes slower at taping.'] },
    { s: 'Which sentence best supports the answer to Part A?', c: ['"They built it together, Ruby reading the plan and Theo taping."', '"\'Plans are slow,\' said Theo."', '"Theo crossed his arms."', '"He grabbed a stack of paper towel tubes and began taping them to the side of the bookshelf."'] },
    'Part A: At first Theo says "Plans are slow." His run falls apart.\nPart B: Find what Theo does at the end.\nWhy this answer? He builds with Ruby\'s plan, which shows he now sees that a plan helps.')
]
};

const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
let joined = 0, grids = 0, added = 0, bad = [];
for (const key of ['R3', 'R4', 'R5', 'R6', 'R7', 'R8']){
  const b = BANK[key]; if (!b) continue;
  const its = b.items, drop = new Set();
  // 1. Part A + Part B in a row on the same passage -> one two-part question.
  its.forEach((A, i) => { const B = its[i + 1];
    if (!B || A.type !== 'mc' || B.type !== 'mc' || !/^Part A[:.]/.test(A.stem) || !/^Part B[:.]/.test(B.stem) || String(A.psg) !== String(B.psg)) return;
    const pa = { type: 'mc', stem: A.stem.replace(/^Part A[:.]\s*/, ''), ...mixAt(A.id + 'a', A.choices, A.answer) }, pb = { type: 'mc', stem: B.stem.replace(/^Part B[:.]\s*/, ''), ...mixAt(B.id + 'b', B.choices, B.answer) };
    const wb = String(B.why || '').split('\n').pop().replace(/^Why this answer\?\s*/, '');
    its[i] = { ...A, type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.', parts: [pa, pb], why: `${A.why}\nPart B: ${wb}`, diff: Math.max(A.diff || 2, B.diff || 2), choices: undefined, answer: undefined };
    drop.add(B.id); joined++; });
  b.items = its.filter(it => !drop.has(it.id));
  // 2. Table match and "choose two".
  for (const it of b.items){
    if (it.type === 'match' && it.opts && it.psg && !it.grid){ it.grid = true; grids++; }
    if (it.type === 'multi' && Array.isArray(it.answer) && it.answer.length === 2 && /\btwo\b/i.test(it.stem)) it.n = 2;
  }
  // 3. New questions. They copy the Common Core tag of a question on the same skill.
  const byCode = {}; for (const it of b.items) if (it.align && it.align.CCSS) byCode[it.align['FL-BEST']] = byCode[it.align['FL-BEST']] || it.align.CCSS;
  for (const q of NEW[key] || []){
    const psg = q.psg.includes('+') ? q.psg.split('+') : q.psg;
    for (const pk of [].concat(psg)) if (!b.passages || !b.passages[pk]) bad.push(q.id + ': no passage ' + pk);
    // Hot-text sentences must come word for word from the passage.
    const txt = norm([].concat(psg).map(pk => (b.passages[pk] || { paras: [] }).paras.join(' ')).join(' '));
    for (const p of q.type === 'ebsr' ? q.parts : [q]) if (p.type === 'hot') for (const o of p.opts) if (!txt.includes(norm(o))) bad.push(q.id + ': not in passage: ' + o.slice(0, 40));
    const { code, ...rest } = q;
    b.items.push({ ...rest, psg, cat: catOf(code), align: { 'FL-BEST': code, ...(byCode[code] ? { CCSS: byCode[code] } : {}) } });
    added++;
  }
}
if (bad.length) console.warn('r-types.js:', bad);
Object.defineProperty(BANK, '_readingTypes', { value: { joined, grids, added, bad }, enumerable: false }); // not a bank: keep it out of Object.keys(BANK)
}
