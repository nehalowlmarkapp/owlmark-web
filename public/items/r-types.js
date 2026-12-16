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
,
R4: [
  E('r4t-0001', 'shutters', 'ELA.4.R.1.1',
    { s: 'How does the narrator feel about putting up shutters at the beginning of the story?', c: ['annoyed', 'proud', 'excited', 'calm'] },
    { s: 'Which sentence from the story best supports the answer to Part A?', lead: 'From paragraphs 1 and 3:', hot: ['The day before the hurricane, Dad woke me up at six in the morning.', 'That one word ruined my whole Saturday.', 'Dad and I hauled the metal shutter panels out of the garage.', '"Why do we have to do this every single time?" I complained.'], a: [1, 3] },
    'Part A: Look at the narrator\'s words and actions in paragraphs 1 to 3.\nPart B asks for two sentences. Find the ones that show a feeling, not just an event.\nWhy this answer? "Ruined my whole Saturday" and "I complained" both show the narrator is annoyed.'),
  H('r4t-0002', 'shutters', 'ELA.4.R.1.2', 'Click the sentence in paragraph 9 that best states the message of the story.', 'From paragraph 9:',
    ['While we worked, Mr. Albright told us about the hurricane of 1960, when he was a boy.', 'He said the wind sounded like a freight train that never reached the station.', 'His family had no shutters, so they nailed boards over the windows.', 'Neighbors they had barely met came over to help.', '"Nobody gets through a storm alone," he said.'], [4],
    'A theme is a lesson the whole story teaches, not one event.\nThe narrator helps a neighbor, and Mr. Albright remembers neighbors helping his family.\nWhy this sentence? "Nobody gets through a storm alone" states the lesson about helping each other.', 3),
  G('r4t-0003', 'reef', 'ELA.4.R.2.1', 'Does each detail tell about a problem for the reef or a way people are helping? Click one box in each row.', ['Problem', 'Helping'],
    [['Ocean water stays too hot for too long.', 'Problem'], ['Divers attach nursery coral to the reef.', 'Helping'], ['A coral disease has killed many corals.', 'Problem'], ['Scientists cut slow-growing coral into tiny pieces.', 'Helping']],
    'The article is organized as a problem ("A Reef in Trouble") and solutions ("Coral Gardeners").\nSort each detail by the section it comes from.\nWhy this works: heat and disease hurt the reef; nurseries and microfragmenting help it grow back.'),
  S('r4t-0004', 'letter', 'ELA.4.R.2.4', 'Which TWO pieces of evidence does Aiden use to show that a bike lane is needed?',
    ['Eighty-three of 112 students said they would ride with a bike lane.', 'A neighbor\'s bike was clipped by a car\'s side mirror.', 'Riding a bike is good exercise.', 'Palmetto Street leads to the school.', 'Aiden is a fourth grader at Cypress Lake Elementary.'],
    'Evidence is a fact, number or example that supports a claim.\nWhy these two? The survey numbers and the true story about the neighbor show the need. Exercise is a benefit, and the other choices are background facts.', 3),
  G('r4t-0005', 'lib1+lib2', 'ELA.4.R.3.3', 'Where can each detail be found? Click one box in each row.', ['Text 1', 'Text 2', 'Both'],
    [['The library opened on June 14, 1958.', 'Both'], ['The children\'s room had a rug shaped like a turtle.', 'Text 1'], ['Families held bake sales to raise money.', 'Text 2'], ['Some people did not want to pay for the library.', 'Both']],
    'Text 1 is a firsthand letter from opening day. Text 2 is a secondhand news article.\nBoth give the date, and both mention people who did not want to pay ("grumbled" in Text 1, the council vote in Text 2).\nWhy this matters: a firsthand account gives feelings and small details; a secondhand account gives facts and the bigger history.', 3),
  E('r4t-0006', 'pitch', 'ELA.4.R.1.3',
    { s: 'How does Marisol\'s view of Jade change during the story?', c: ['She realizes Jade was on her side all along.', 'She decides Jade is too bossy.', 'She learns that Jade is a slow player.', 'She thinks Jade wants to be the pitcher.'] },
    { s: 'Which sentence from paragraph 7 best supports the answer to Part A?', lead: 'From paragraph 7:', hot: ['On Tuesday, we had stayed after practice because I kept throwing wild.', 'Jade had stayed too, catching for me for almost an hour without complaining.', 'I had thought she was just following Coach\'s orders.', 'Now I wondered if she\'d been on my side the whole time.'], a: [3] },
    'Part A: At first Marisol thinks Jade sees her as too slow (paragraph 5).\nPart B: Find the sentence where her thinking changes. Look for "Now."\nWhy this answer? "Now I wondered if she\'d been on my side the whole time" shows the new view.'),
  H('r4t-0007', 'attic', 'ELA.4.R.1.2', 'Click the sentence in paragraph 9 that best shows a theme of the story.', 'From paragraph 9:',
    ['Jamal looked from the map to the tree and back again.', 'The town had changed so much that the past had almost disappeared.', 'But the tree had stayed, quietly holding on to its piece of the story.'], [2],
    'A theme is a big idea about life. This story is about keeping the past alive.\nThe second sentence tells what was lost. The third tells what lasted.\nWhy this sentence? The tree holding "its piece of the story" shows that the past can stay with us, just as Jamal will keep the map.', 3),
  S('r4t-0008', 'pelican', 'ELA.4.R.1.1', 'Which TWO details explain WHY Pelican wishes for a pouch?',
    ['He could carry only one fish at a time.', 'The young birds in the mangroves were growing thin and weak.', 'Old Sea Turtle was very old and very wise.', 'Pelican had a short, sharp and plain beak.', 'Pelican still flies low over the waves today.'],
    'Look at paragraphs 1 to 3, before he makes the wish.\nWhy these two? His problem (one fish at a time) and the hungry young birds are the reasons for his wish. The other details describe characters or the ending.'),
  G('r4t-0009', 'bolt', 'ELA.4.R.2.2', 'Is each place safe or not safe during a thunderstorm, according to the article? Click one box in each row.', ['Safe', 'Not safe'],
    [['inside a building with plumbing and wiring', 'Safe'], ['under a lone tree', 'Not safe'], ['inside a car with a hard metal roof', 'Safe'], ['on a beach', 'Not safe']],
    'Paragraph 4 lists safe places and places that are not safe.\nWhy? Buildings with wiring and hard-top cars carry lightning around you. Open places and lone trees do not protect you.'),
  E('r4t-0010', 'iss', 'ELA.4.R.2.2',
    { s: 'Why do astronauts on the ISS exercise about two hours every day?', c: ['to keep their muscles and bones from growing weaker', 'to keep from floating away while they sleep', 'to finish experiments faster', 'to see more sunrises'] },
    { s: 'Which sentence from paragraph 4 best supports the answer to Part A?', lead: 'From paragraph 4:', hot: ['On Earth, our muscles and bones work against gravity all day long.', 'In space, they do not have to work as hard, so they can grow weaker.', 'To stay healthy, astronauts exercise about two hours every day.', 'They use special machines, including a treadmill with straps that hold them down so they do not float away while running.'], a: [1] },
    'Part A: The section "Staying Strong" explains the reason.\nPart B: The reason is a cause. Look for "so."\nWhy this answer? Muscles and bones "can grow weaker" in space, so exercise keeps them strong.'),
  H('r4t-0011', 'garden4', 'ELA.4.R.2.4', 'Click the sentence in paragraph 4 where the author answers people who disagree.', 'From paragraph 4:',
    ['Some people might say a garden is too much work, especially over the summer.', 'That is a fair worry.', 'But our parent group has already offered to make a summer watering schedule, and the high school\'s agriculture club said they could help too.'], [2],
    'The first sentence gives the other side\'s idea. The author then answers it.\nWhy this sentence? It begins with "But" and gives a solution: parents and the agriculture club will help.', 3),
  G('r4t-0012', 'pop', 'ELA.4.R.2.1', 'Put the events in order. Click one box in each row.', ['1st', '2nd', '3rd', '4th'],
    [['Frank applies for a patent.', '4th'], ['Frank leaves the cup on his porch.', '1st'], ['Frank makes frozen treats for his friends.', '3rd'], ['The drink freezes with the stick inside.', '2nd']],
    'The article is told in time order. Use dates and time words like "That night" and "Years later."\nWhy this order? He leaves the cup out, it freezes overnight, he makes more for friends, and in 1924 he applies for a patent.'),
  S('r4t-0013', 'train1+train2', 'ELA.4.R.3.3', 'Which TWO details appear in BOTH texts?',
    ['The first train reached Key West on January 22, 1912.', 'Henry Flagler arrived on the first train.', 'A band played at the station.', 'A hurricane destroyed the tracks in 1935.', 'Workers fought mosquitoes and heat.'],
    'Text 1 is Lucia\'s firsthand diary. Text 2 is a secondhand history.\nWhy these two? Both give the date and both say Flagler was on the train. The band is only in Text 1; the hurricane and mosquitoes are only in Text 2.', 3),
  H('r4t-0014', 'burrow', 'ELA.4.R.2.2', 'Click the sentence in paragraph 3 that best explains why the gopher tortoise is called a keystone species.', 'From paragraph 3:',
    ['Gopher tortoises are known as a keystone species.', 'That means many other animals depend on them.', 'Scientists have found more than 350 kinds of animals using gopher tortoise burrows, including frogs, snakes, mice, insects and owls.', 'Without the tortoises, many of these animals would have nowhere to hide.'], [1],
    'The question asks what the term means. Look for "That means."\nThe last two sentences are examples and effects.\nWhy this sentence? It defines keystone species: many other animals depend on them.'),
  E('r4t-0015', 'heron4', 'ELA.4.R.1.2',
    { s: 'What lesson does the narrator learn?', c: ['Some things can only be found by being quiet and patient.', 'Night herons are dangerous birds.', 'Canoe trips should start after sunrise.', 'Talking helps you notice more in nature.'] },
    { s: 'Which sentence best supports the answer to Part A?', c: ['"Some things," he said, "you have to be quiet to find."', '"We paddled for what felt like hours."', '"Night herons hunt in the dark, Grandpa said, and go to roost at dawn."', '"On the way home, I finally talked."'] },
    'Part A: The narrator listens quietly, waits, and then sees the heron.\nPart B: Find the words that state the lesson.\nWhy this answer? Grandpa says it at the end: "you have to be quiet to find" some things.'),
  G('r4t-0016', 'chess4', 'ELA.4.R.1.1', 'How does Ravi feel at each moment? Click one box in each row.', ['Worried', 'Angry', 'Proud of Asha'],
    [['Before the game with Asha starts', 'Worried'], ['Right after Asha says "Checkmate"', 'Angry'], ['When he asks Asha to show him how she won', 'Proud of Asha']],
    'Find each moment: paragraph 5, paragraph 7 and paragraph 10.\nWhy? His stomach twists before the game, his face burns after he loses, and then he remembers his uncle and grins.')
]
,
R5: [
  E('r5t-0001', 'partner', 'ELA.5.R.1.3',
    { s: 'How does Marcus\'s perspective of Lena change by the end of the story?', c: ['He sees that he judged her too quickly and that she is a valuable partner.', 'He decides she should only color the poster.', 'He thinks she wants to win first place by herself.', 'He believes she does not care about science.'] },
    { s: 'Which sentence from paragraph 14 best supports the answer to Part A?', lead: 'From paragraph 14:', hot: ['Marcus felt his face grow hot.', 'He thought about every time he had walked past her under the banyan tree without saying a word.', 'He had decided who she was before she ever had a chance to show him.'], a: [2] },
    'Part A: At the start, Marcus thinks Lena can "just color the poster." Then she explains his results.\nPart B: Find the sentence where Marcus admits his mistake about her.\nWhy this answer? "He had decided who she was before she ever had a chance to show him" shows he judged her too quickly.'),
  S('r5t-0002', 'partner', 'ELA.5.R.3.2', 'Which TWO sentences belong in a summary of the story?',
    ['Marcus is paired with Lena and plans to do the experiment himself.', 'Lena turns his confusing numbers into a graph and explains the results.', 'Lena eats lunch under a banyan tree.', 'Marcus bought the bean seeds before the fair.', 'The clay soil line crawls like a tired snail.'],
    'A summary tells the most important events, not small details.\nWhy these two? They tell the main problem and the turning point. The banyan tree, the seeds and the snail comparison are small details.', 3),
  G('r5t-0003', 'glades', 'ELA.5.R.2.1', 'Does each detail describe a cause or an effect of draining the Everglades? Click one box in each row.', ['Cause', 'Effect'],
    [['People dug canals and built levees.', 'Cause'], ['Wildfires spread more easily.', 'Effect'], ['Salt water moved into fresh areas.', 'Effect'], ['Developers wanted land for farms and cities.', 'Cause']],
    'The section "A River Divided" explains causes and effects.\nCauses are why the water was drained; effects are what happened after.\nWhy? People wanted farmland, so they built canals and levees. Then the land dried out, fires spread and salt water moved in.', 3),
  H('r5t-0004', 'trees', 'ELA.5.R.2.4', 'Click the sentence in paragraph 5 where the author begins to answer the counterclaim.', 'From paragraph 5:',
    ['Some people argue that trees cause problems.', 'Roots can crack sidewalks, and falling branches can be dangerous in a hurricane.', 'These are real concerns, but they can be solved.', 'Cities can choose kinds of trees that hold up well in high winds, such as live oaks, and plant them where roots have room to grow.'], [2],
    'A counterclaim is the other side\'s argument. The first two sentences state it.\nWhy this sentence? "These are real concerns, but they can be solved" is where the author turns and starts to answer.', 3),
  G('r5t-0005', 'moon1+moon2', 'ELA.5.R.3.3', 'Which text gives each detail? Click one box in each row.', ['Text 1', 'Text 2', 'Both'],
    [['About a million people watched the launch.', 'Both'], ['The sound felt like the sky was ripping in half.', 'Text 1'], ['Armstrong and Aldrin landed in a lunar module named Eagle.', 'Text 2'], ['The rocket lifted off on July 16, 1969.', 'Both']],
    'Text 1 is a primary source: Diane saw the launch. Text 2 is a secondary source written later.\nWhy this matters: Diane gives sights, sounds and feelings; Text 2 gives facts about the whole mission. Both mention the crowd and the date.', 3),
  E('r5t-0006', 'robot', 'ELA.5.R.1.2',
    { s: 'What is a theme of the story?', c: ['Learning from mistakes matters as much as getting things perfect.', 'Robots are better science projects than volcanoes.', 'It is best to work alone on a hard project.', 'Judges only care if a project works.'] },
    { s: 'Which sentence best supports the answer to Part A?', c: ['"This," one judge said, tapping a crossed-out diagram, "is what real engineers do."', '"Maybe we should just enter the volcano," said her partner, Desmond.', '"It rolled forward perfectly."', '"Two wires had been switched, so the left and right signals were backward."'] },
    'Part A: The judges care most about the notebook of mistakes and fixes.\nPart B: Find the words that show mistakes are valued.\nWhy this answer? The judge points to a crossed-out diagram and calls it what real engineers do.'),
  H('r5t-0007', 'recipe', 'ELA.5.R.1.1', 'Click the sentence that shows how the narrator has changed by the end of the story.', 'From paragraphs 2 and 13:',
    ['I had never paid much attention to it.', 'Abuela cooked; I ate.', 'That was our arrangement, and I liked it.', '"Because someday," I said, "I want to hand it to someone and tell them where it came from."'], [3],
    'Compare the beginning (paragraph 2) with the end (paragraph 13).\nThe first three sentences show the narrator before the change.\nWhy this sentence? Now the narrator wants to pass the family recipe on, which shows the change.'),
  S('r5t-0008', 'key', 'ELA.5.R.1.1', 'Which TWO details show why the lighthouse matters to Aunt Ruth?',
    ['Her grandmother used to bring her up to the lighthouse.', 'The light never went out while her great-grandfather kept it.', 'The path was choked with sea grapes and palmettos.', 'The lighthouse has one hundred and twelve steps.', 'The key was found in a bucket of fishing lures.'],
    'Look at what Aunt Ruth says and feels at the top of the lighthouse (paragraph 8).\nWhy these two? Her memories of her grandmother and the family\'s proud history explain her wet eyes. The path, steps and lures are setting details.'),
  H('r5t-0009', 'sleep5', 'ELA.5.R.2.2', 'Click the sentence in paragraph 2 that best supports the idea that sleep helps you learn.', 'From paragraph 2:',
    ['While you sleep, your brain is surprisingly busy.', 'Scientists have found that during sleep, the brain sorts through the day\'s experiences, strengthens new memories and clears away waste that builds up while you are awake.', 'Students who sleep well after learning something new often remember it better the next day than students who stay up late.'], [2],
    'The question asks for support that sleep helps LEARNING.\nThe second sentence names several things the brain does. The third gives a result about school learning.\nWhy this sentence? Students who sleep well remember new things better, which shows sleep helps learning.', 3),
  G('r5t-0010', 'aquifer', 'ELA.5.R.2.1', 'Under which heading would you find each detail? Click one box in each row.', ['What Is an Aquifer?', 'Where the Water Comes From', 'Protecting the Aquifer'],
    [['Fertilizer and chemicals can seep down and pollute it.', 'Protecting the Aquifer'], ['Water fills spaces and cracks in limestone.', 'What Is an Aquifer?'], ['Rain trickles down through soil and sand.', 'Where the Water Comes From']],
    'Headings tell what each section is about.\nWhy? A definition goes under "What Is an Aquifer?", recharge goes under "Where the Water Comes From", and pollution goes under "Protecting the Aquifer."'),
  E('r5t-0011', 'recess', 'ELA.5.R.2.4',
    { s: 'Which reason does the author say is MOST important?', c: ['Recess helps students pay attention.', 'Recess helps students make up games.', 'Recess helps students include new kids.', 'Recess gives teachers a break.'] },
    { s: 'Which TWO sentences from paragraph 4 support the answer to Part A?', lead: 'From paragraph 4:', hot: ['Most importantly, recess helps us pay attention.', 'When I come in from a short recess, I am still wiggly and my mind wanders.', 'On days when we have extra time outside, like field day, I can focus much better in the afternoon.', 'My teacher has noticed it too.'], a: [0, 2] },
    'Part A: Look for the words "Most importantly."\nPart B: Choose the sentence that names the reason and the one that gives the strongest example.\nWhy these two? The first states the reason, and the field day example shows students focus better with more recess.', 3),
  S('r5t-0012', 'andrew1+andrew2', 'ELA.5.R.3.3', 'How is Text 2 different from Text 1? Choose TWO answers.',
    ['Text 2 explains how the storm changed Florida\'s building rules.', 'Text 2 gives facts like wind speed and the storm\'s category.', 'Text 2 tells what the night felt like inside a house.', 'Text 2 describes neighbors sharing sandwiches.', 'Text 2 is written by someone who lived through the storm.'],
    'Text 1 is Gabe\'s primary-source journal. Text 2 is a secondary source written later.\nWhy these two? Only Text 2 gives facts like Category 5 and explains the 2002 building code. Feelings, sandwiches and the firsthand view come from Text 1.', 3),
  H('r5t-0013', 'kj', 'ELA.5.R.2.3', 'Click the sentence in paragraph 1 that best shows how much John Glenn trusted Katherine Johnson.', 'From paragraph 1:',
    ['In 1962, astronaut John Glenn was about to become the first American to orbit Earth.', 'The path his spacecraft would travel had been calculated by electronic computers, which were still new.', 'He asked for Katherine Johnson to confirm the computer\'s numbers by hand.', 'When she said they were right, he was ready to go.'], [3],
    'Trust is shown when someone acts because of another person\'s word.\nAsking for her shows he wanted a check. Flying once she said yes shows trust.\nWhy this sentence? Glenn was ready to fly only after Johnson said the numbers were right.', 3),
  G('r5t-0014', 'mangrove', 'ELA.5.R.2.2', 'Which kind of mangrove does each detail describe? Click one box in each row.', ['Red', 'Black', 'White'],
    [['Grows on higher ground, farthest from the water', 'White'], ['Stands on tall, curved prop roots', 'Red'], ['Sends up pencil-like roots from the mud', 'Black'], ['Grows closest to the water', 'Red']],
    'Paragraph 2 describes the three kinds in order from the water inland.\nWhy? Red mangroves stand on prop roots at the water\'s edge, black mangroves send up pencil roots, and white mangroves grow farthest inland.')
]
,
R6: [
  E('r6t-0001', 'fence', 'ELA.6.R.1.3',
    { s: 'How does Mr. Hollis\'s section of the story change the reader\'s view of him?', c: ['It shows he is lonely and kinder than Maya was told.', 'It proves he really does not like children.', 'It shows he wants Maya\'s family to move away.', 'It reveals that Theo was right about him.'] },
    { s: 'Which sentence from paragraph 5 best supports the answer to Part A?', lead: 'From paragraph 5:', hot: ['My wife, Ruth, used to say I had a face like a closed door.', 'Since she passed, I suppose I\'ve stopped bothering to open it.', 'The last family on that side had boys who climbed my fence to cut through to the canal, and I\'ll admit I shouted.', 'Maybe more than once.'], a: [1] },
    'Part A: Maya only knows what Theo told her. Mr. Hollis\'s own section shows his side.\nPart B: Find the sentence that explains why he seems unfriendly.\nWhy this answer? Since his wife died, he stopped "opening" his face. He is lonely, not mean.', 3),
  G('r6t-0002', 'reef', 'ELA.6.R.2.1', 'Under which heading does each detail belong? Click one box in each row.', ['What Is a Coral?', 'Why Reefs Matter', 'A Reef in Trouble'],
    [['A reef breaks up waves before they reach the shore.', 'Why Reefs Matter'], ['Polyps build hard cups of limestone.', 'What Is a Coral?'], ['Corals push out their algae and turn white.', 'A Reef in Trouble'], ['Divers and snorkelers support local jobs.', 'Why Reefs Matter']],
    'Each heading names the job of its section: a definition, the reasons reefs are valuable, and the threats.\nWhy? Polyps define coral; waves and jobs are benefits; bleaching is a threat.'),
  H('r6t-0003', 'lunch', 'ELA.6.R.2.4', 'Click the sentence in paragraph 3 that gives the strongest EVIDENCE for Jordan\'s reason.', 'From paragraph 3:',
    ['My first reason is simple: lunch is the only time in the school day built for talking.', 'In class, we are supposed to listen to the teacher.', 'Lunch is our one chance to talk with friends, and many of us are wasting it staring at screens.', 'Of the 84 students I counted, 61 were looking at a phone.'], [3],
    'A reason is an idea; evidence is a fact, number or observation that backs it up.\nThe first and third sentences state the reason.\nWhy this sentence? Counting 61 of 84 students on phones is data that proves students are wasting talk time.', 3),
  S('r6t-0004', 'lunch', 'ELA.6.R.3.4', 'Which TWO sentences are mainly appeals to emotion (pathos)?',
    ['Talking face to face gives everyone a chance to belong.', 'But I think we will be surprised how loud, and how happy, our cafeteria can be.', 'Of the 84 students I counted, 61 were looking at a phone.', 'But the front office has a phone, and teachers are in the cafeteria the whole period.', 'In the hallway, we have four minutes to get across the building.'],
    'Pathos tries to make the reader feel something, like belonging or happiness.\nWhy these two? "A chance to belong" and "how happy our cafeteria can be" appeal to feelings. The others give numbers or facts (logos).', 3),
  E('r6t-0005', 'signal', 'ELA.6.R.1.1',
    { s: 'How does the setting help change the relationship between Ezra and Lucía?', c: ['Getting lost on the trail lets Ezra show a skill Lucía respects.', 'The rain keeps them inside the tent together.', 'The phone signal lets Ezra look up directions.', 'The spring is too cold, so they argue.'] },
    { s: 'Which sentence best supports the answer to Part A?', c: ['"Then she laughed, a real laugh, not her know-it-all laugh. \'You were paying attention.\'"', '"The phone showed the same thing it had shown for two hours: No Service."', '"Lucía walked fast, naming plants Ezra had never heard of."', '"To Ezra it sounded like a sentence."'] },
    'Part A: When the trail splits into three paths, Lucía is unsure, and Ezra remembers the way.\nPart B: Find how Lucía reacts.\nWhy this answer? Her "real laugh" and praise show she now respects Ezra.', 3),
  G('r6t-0006', 'flood', 'ELA.6.R.2.1', 'Is each detail a cause of the molasses flood or an effect of it? Click one box in each row.', ['Cause', 'Effect'],
    [['The tank\'s steel was too thin.', 'Cause'], ['Engineers had to sign off on building plans.', 'Effect'], ['The tank was never properly tested.', 'Cause'], ['A train was knocked off its tracks.', 'Effect']],
    'The section "Who Was to Blame?" gives causes. "A Deadly Wave" and "What Changed" give effects.\nWhy? Thin steel and no testing made the tank fail; the wave and the new building rules came after.'),
  H('r6t-0007', 'tryout', 'ELA.6.R.1.1', 'Click the sentence that shows the turning point for Nadia at the tryout.', 'From paragraphs 9 to 11:',
    ['The first shot bounced off the backboard.', 'Someone near the bleachers snickered.', 'Then Nadia closed her eyes for one second and heard it, as clearly as if her sister were sitting on the bleachers: One hundred ninety-eight.', 'Swish.'], [2],
    'A turning point is the moment a character starts to change course.\nThe first two sentences show her failing. "Swish" is the result.\nWhy this sentence? Hearing Samira\'s counting in her head is what changes how she shoots.', 3),
  S('r6t-0008', 'ballad', 'ELA.6.R.1.4', 'Which TWO features show that "The Keeper\'s Daughter" is a ballad?',
    ['It tells a story with a beginning, middle and end.', 'It is written in rhyming four-line stanzas.', 'It has exactly three lines with 5, 7 and 5 syllables.', 'It has no rhyme or regular rhythm.', 'It is addressed to an object to praise it.'],
    'A ballad is a story poem, usually in four-line stanzas with rhyme and a steady beat.\nWhy these two? The poem tells Bess\'s story, and each stanza has four rhyming lines. The other choices describe haiku, free verse and odes.'),
  H('r6t-0009', 'bees', 'ELA.6.R.2.2', 'Click the sentence in paragraph 3 that explains how a bee shows DISTANCE.', 'From paragraph 3:',
    ['They are reading two pieces of information.', 'The angle of the straight run shows the direction of the food compared to the sun.', 'If the bee waggles straight up the comb, the food is in the direction of the sun.', 'The length of the waggle run shows distance: the longer she waggles, the farther away the flowers are.'], [3],
    'The question asks about distance, not direction.\nWhy this sentence? It says the length of the waggle run shows distance. The angle sentences are about direction.'),
  E('r6t-0010', 'swim', 'ELA.6.R.2.4',
    { s: 'What counterclaim does the author answer in paragraph 5?', c: ['Swim lessons are the parents\' job, not the community\'s.', 'Swimming is not good exercise.', 'Drowning is not a real danger.', 'Children are not afraid of the water.'] },
    { s: 'Which sentence from paragraph 5 is the author\'s response to that counterclaim?', lead: 'From paragraph 5:', hot: ['Some people argue that swim lessons are the parents\' job, not the community\'s.', 'In a perfect world, perhaps.', 'But lessons can be expensive, and not every family lives near a pool.', 'When a child cannot swim because their family cannot afford lessons, everyone loses.'], a: [2] },
    'Part A: "Some people argue..." introduces the counterclaim.\nPart B: The response gives a reason the counterclaim falls short. Look for "But."\nWhy this answer? Lessons cost money and not every family lives near a pool, so the community should help.', 3),
  G('r6t-0011', 'turtles', 'ELA.6.R.2.2', 'Does each action help hatchlings or put them in danger? Click one box in each row.', ['Helps', 'Danger'],
    [['Using a red flashlight instead of a white one', 'Helps'], ['Leaving a sandcastle on the beach overnight', 'Danger'], ['Closing curtains at night', 'Helps'], ['Turning on bright beachfront lights', 'Danger']],
    'Hatchlings move toward the brightest horizon, and holes or castles can trap them.\nWhy? Red light, closed curtains and flat sand keep the path clear and dark. Bright lights and sandcastles confuse or trap them.'),
  H('r6t-0012', 'words', 'ELA.6.R.1.1', 'Click the sentence in paragraph 7 that shows what the narrator realizes about Nani.', 'From paragraph 7:',
    ['I stared at her.', 'In five months, I had never heard her put that many English words together.', 'She was trying, I realized.', 'She had probably been trying all along, practicing in her head, nervous the way I was nervous.'], [3],
    'Look for the full realization, not just the first hint.\nWhy this sentence? It explains that Nani had been practicing and was nervous too, just like the narrator. That is what changes how the narrator acts.', 3),
  E('r6t-0013', 'camp', 'ELA.6.R.1.3',
    { s: 'How is Jada\'s view of the talent show different from Ben\'s at the start?', c: ['Jada sees it as a way to help Ben; Ben sees it as something forced on him.', 'Jada is scared of the stage; Ben wants to perform.', 'Both think the act will fail.', 'Ben signed them up; Jada is angry.'] },
    { s: 'Which sentence from Jada\'s first letter best shows her reason?', lead: 'From paragraph 2:', hot: ['Camp is AMAZING.', 'I signed Ben and me up for the talent show because he has been sitting alone at every meal, and I thought a project would help.', 'He is mad at me.', 'He says he "doesn\'t do stages."'], a: [1] },
    'Part A: The letters give two points of view on the same event.\nPart B: Jada\'s reason follows the word "because."\nWhy this answer? She signed them up because Ben sat alone, so the show is her way of helping him.', 3),
  G('r6t-0014', 'tsunami', 'ELA.6.R.2.1', 'Does each detail describe a tsunami in the deep ocean or near the shore? Click one box in each row.', ['Deep ocean', 'Near the shore'],
    [['Moves more than 500 miles per hour', 'Deep ocean'], ['May be only a foot or so tall', 'Deep ocean'], ['Slows down as water piles up', 'Near the shore'], ['Can grow into a wall of water', 'Near the shore']],
    'Paragraphs 3 and 4 compare the wave in two places.\nWhy? Far out, it is fast and low. In shallow water, it slows and grows tall.')
]
,
R7: [
  E('r7t-0001', 'storm', 'ELA.7.R.1.1',
    { s: 'How does the setting cause Grandpa Abe to change his mind?', c: ['Rising water on the road shows him the storm is worse than he thought.', 'The church bell reminds him of his childhood.', 'The neighbors make fun of his plywood.', 'A phone call from Ohio tells him to leave.'] },
    { s: 'Which sentence from paragraph 4 best supports the answer to Part A?', lead: 'From paragraph 4:', hot: ['By late afternoon the only bridge to the mainland was closed.', 'That was when Owen saw the change in his grandfather\'s face.', 'Abe stood at the screen door, watching water creep across the road where, an hour earlier, there had been only sand.', 'He wasn\'t saying "seen worse" anymore.'], a: [2] },
    'Part A: Abe keeps saying "Seen worse" until something about the setting changes.\nPart B: Find the detail about the setting that he reacts to.\nWhy this answer? He watches water creep across a road that was dry an hour earlier, and then he decides to go to the church.', 3),
  S('r7t-0002', 'brave', 'ELA.7.R.1.3', 'The narrator says, "I was not scared." Which TWO details show the narrator is NOT a reliable narrator?',
    ['The narrator keeps their eyes on their shoes for eleven minutes.', 'Dev says the narrator held on "like a koala in a thunderstorm."', 'The hayride is held every October at Brennan Farm.', 'The wagon left at 8:15.', 'Kayla Morrison was at the festival.'],
    'An unreliable narrator says one thing while the details show another.\nWhy these two? Staring at shoes and clinging to Dev show fear, even though the narrator claims to be calm. The other choices are plain facts.', 3),
  H('r7t-0003', 'tharp', 'ELA.7.R.2.2', 'Click the sentence in paragraph 3 that shows how Marie Tharp made sure her discovery was real.', 'From paragraph 3:',
    ['As she plotted readings from the Atlantic Ocean, she noticed something strange.', 'Running down the middle of a huge underwater mountain range was a deep, V-shaped valley.', 'She checked the data again and again.', 'The valley was there every time.'], [2],
    'The question asks what she DID to test her finding.\nNoticing and describing the valley are not checks; "there every time" is the result.\nWhy this sentence? Checking the data again and again is how she made sure.'),
  S('r7t-0004', 'repair', 'ELA.7.R.3.4', 'Which TWO rhetorical devices does the speaker use to get the audience involved?',
    ['asking listeners to raise their hands', 'telling a personal story about a grandfather', 'quoting a government report', 'listing statistics about landfills', 'comparing two scientific studies'],
    'Rhetorical devices are techniques a speaker uses to persuade.\nWhy these two? The speech opens by having the audience raise hands, and it tells the grandfather story to make the point personal. The speech has no report, statistics or studies.', 3),
  E('r7t-0005', 'locker', 'ELA.7.R.3.1',
    { s: 'Marcus compares Locker 214 to Pandora\'s box. How does Jasmine reinterpret the allusion at the end?', c: ['The locker held hope, like the last thing left in Pandora\'s box.', 'The locker released every bad thing in the world.', 'The locker should never have been opened.', 'The locker held only made-up stories.'] },
    { s: 'Which sentence from paragraph 12 best supports the answer to Part A?', lead: 'From paragraph 12:', hot: ['She thought about Marcus\'s warning.', 'In the old story, after everything bad escaped from Pandora\'s box, one thing stayed inside.', 'Hope.', 'He had just been wrong about what was in it.'], a: [3] },
    'Part A: In the myth, hope stayed in the box. The letters in the locker give hope to scared seventh graders.\nPart B: Find where Jasmine says Marcus was right about the box but wrong about its contents.\nWhy this answer? "Wrong about what was in it" shows the locker held hope, not danger.', 3),
  H('r7t-0006', 'interp', 'ELA.7.R.1.1', 'Click the sentence that best shows how the narrator feels when the phone interpreter takes over.', 'From paragraph 10:',
    ['A voice on the speakerphone speaks to my mother in smooth, quick Vietnamese, and I sit back in the plastic chair with nothing to do.', 'It feels strange, like setting down a heavy backpack you forgot you were carrying.'], [1],
    'Look for the sentence that names a feeling.\nThe first sentence tells what happens. The second compares the feeling to setting down a heavy backpack.\nWhy this sentence? The comparison shows relief from a burden she had carried so long she forgot it.'),
  G('r7t-0007', 'sonnet', 'ELA.7.R.1.4', 'Is each statement true or false about "Sonnet for the Night Shift"? Click one box in each row.', ['True', 'False'],
    [['It has fourteen lines.', 'True'], ['It ends with a rhyming couplet.', 'True'], ['It has no rhyme scheme.', 'False'], ['Each stanza is a haiku.', 'False']],
    'A sonnet has fourteen lines, a rhyme scheme and often ends with a two-line rhyming couplet.\nWhy? This poem has 3 four-line stanzas plus "word / heard" at the end, which is a couplet.'),
  G('r7t-0008', 'cool', 'ELA.7.R.2.2', 'Which inventor does each detail describe? Click one box in each row.', ['John Gorrie', 'Willis Carrier'],
    [['Tried to cool hospital rooms for sick patients', 'John Gorrie'], ['Controlled moisture so printing inks lined up', 'Willis Carrier'], ['Received a patent for an ice machine in 1851', 'John Gorrie'], ['Designed his system in 1902', 'Willis Carrier']],
    'The sections "A Doctor\'s Idea" and "Cooling a Printing Plant" each describe one inventor.\nWhy? Gorrie wanted to help patients in the 1840s and 1850s; Carrier solved a paper problem in 1902.'),
  E('r7t-0009', 'salt', 'ELA.7.R.2.2',
    { s: 'Why did Gandhi choose the salt tax as the target of his protest?', c: ['It hurt every Indian and was easy for everyone to understand.', 'Salt was the most expensive product in India.', 'The British had already planned to end it.', 'It only affected people who lived by the sea.'] },
    { s: 'Which sentence from paragraph 3 best supports the answer to Part A?', lead: 'From paragraph 3:', hot: ['Mohandas Gandhi, a leader of India\'s independence movement, chose the salt tax as a target.', 'He believed in nonviolent resistance: refusing to obey unjust laws, peacefully, and accepting the punishment.', 'The salt tax was a perfect symbol, because it hurt every Indian, rich or poor, and everyone could understand it.'], a: [2] },
    'Part A: The reason for his choice comes after "because."\nPart B: The second sentence is about his method, not why he chose salt.\nWhy this answer? The salt tax "hurt every Indian" and "everyone could understand it."'),
  H('r7t-0010', 'hw', 'ELA.7.R.2.4', 'Click the sentence that is the WEAKEST support for the author\'s claim.', 'Sentences from the essay:',
    ['When homework eats up two or three hours a night, something has to give, and it is usually sleep.', 'Homework rewards students who have more help at home, not students who learned more in class.', 'If something makes everyone this miserable, it should not exist.', 'If homework does not clearly help, why are we doing so much of it?'], [2],
    'Strong support uses reasons or evidence that apply to everyone. Weak support relies on feelings or a few people.\nWhy this sentence? It is based only on the author, a cousin and a friend hating homework, which is an overgeneralization, not evidence.', 3),
  S('r7t-0011', 'dark', 'ELA.7.R.1.2', 'Which TWO details best develop the theme that a shared problem can bring a community together?',
    ['Mrs. Okonkwo teaches everyone a clapping game.', 'Mr. Feld invites Tomás to sit and hear a story the next evening.', 'The power went out at 6:14 p.m.', 'The air conditioners rattled to life.', 'Inés was afraid of the dark.'],
    'A theme detail shows the big idea growing through the story.\nWhy these two? Neighbors share games during the blackout, and the friendship continues the next day. The times and machines are plot facts; Inés\'s fear is a character detail.', 3)
]
,
R8: [
  E('r8t-0001', 'sibs', 'ELA.8.R.1.3',
    { s: 'How does the reader\'s view of Mateo change by the end of the story?', c: ['He cares about the family\'s past more than he lets on.', 'He wants to sell the house to make money.', 'He is angry at Rosa for being emotional.', 'He has already forgotten about their father.'] },
    { s: 'Which sentence from paragraphs 9 and 10 best supports the answer to Part A?', lead: 'From paragraphs 9 and 10:', hot: ['That night Rosa heard a sound from Mateo\'s room and pushed the door open.', 'He was sitting on the floor with a cardboard box, holding a faded baseball glove, much too small for him.', 'He looked up, and for a second he didn\'t look logical at all.', '"I was going to throw it out."', '"I can\'t."'], a: [4] },
    'Part A: Early on Mateo says "Be logical." His mother says their father lives in Mateo too, "though he\'d never admit it."\nPart B: Find what Mateo says that shows his real feelings.\nWhy this answer? "I can\'t" shows he cannot throw away his father\'s gift, so he cares more than he admits.', 3),
  S('r8t-0002', 'storm2', 'ELA.8.R.3.1', 'Which TWO lines use figurative language to describe a SOUND?',
    ['a thousand fingers drumming on a table', 'a boulder bounced down a stairway of air', 'The herons hold still as nails.', 'white light stitching cloud to water,', 'Steam lifts off the road.'],
    'First find the lines that compare one thing to another. Then check which ones are about something you HEAR.\nThe herons line is a simile about stillness, and the white light line describes something you see. The steam line is literal.\nWhy these two? The rain on the roof sounds like "a thousand fingers drumming," and the thunder rolls like "a boulder bounced down a stairway of air."', 3),
  G('r8t-0003', 'hunt', 'ELA.8.R.2.2', 'Which group does each detail describe? Click one box in each row.', ['Air Force Reserve', 'NOAA'],
    [['Flies WC-130J aircraft', 'Air Force Reserve'], ['Has planes nicknamed "Kermit" and "Miss Piggy"', 'NOAA'], ['Is based at Keesler Air Force Base in Mississippi', 'Air Force Reserve'], ['Flies from an airport in Lakeland, Florida', 'NOAA']],
    'Paragraph 2 describes both groups, one sentence each.\nWhy? The 53rd squadron at Keesler flies WC-130Js; NOAA flies WP-3D Orions from Lakeland.'),
  H('r8t-0004', 'plastic', 'ELA.8.R.2.3', 'Click the sentence in paragraph 4 that shows the author is careful not to overstate what scientists know.', 'From paragraph 4:',
    ['Because microplastics are so small, animals often mistake them for food.', 'Tiny creatures such as zooplankton can swallow them.', 'Fish eat the zooplankton, and larger animals eat the fish.', 'Some studies suggest that microplastics can carry harmful chemicals, but many questions do not have clear answers yet.'], [3],
    'An author who does not overstate uses careful words like "some," "suggest" and "not yet."\nWhy this sentence? It admits many questions are not answered yet, which shows a careful, honest perspective.', 3),
  E('r8t-0005', 'north', 'ELA.8.R.1.2',
    { s: 'Which theme does the story develop?', c: ['A hard place can offer gifts you could not find anywhere else.', 'Moving to a new place is never worth it.', 'Friends from home are the only ones who matter.', 'Cold weather is dangerous and should be avoided.'] },
    { s: 'Which sentence best supports the answer to Part A?', c: ['"You only get this because it\'s dark and cold. Florida can\'t give you this."', '"He hated the boots, the layers, the way his glasses fogged every time he came inside."', '"It was twenty-one below zero."', '"They were moving from Fort Myers, Florida."'] },
    'Part A: Kai hates Alaska until he sees the northern lights, which happen only because of the dark and cold.\nPart B: Find the line that connects the hard place to the gift.\nWhy this answer? Mrs. Aguilar says the aurora comes from the dark and cold, something Florida cannot give.', 3),
  H('r8t-0006', 'compass', 'ELA.8.R.3.1', 'The compass is a symbol in the story. Click the sentence that best explains what it stands for.', 'From paragraphs 2 and 6:',
    ['"Your great-grandfather used to say a compass doesn\'t tell you where to go," Abuela said.', '"It only tells you where you are."', '"The choosing is up to you."', 'But he had known where he was, and he had known what mattered to him, and he had chosen a direction and kept going.'], [3],
    'A symbol is an object that stands for a bigger idea.\nAbuela\'s words hint at the idea; paragraph 6 explains it fully.\nWhy this sentence? Knowing where you are and what matters, then choosing a direction, is what the compass stands for and what Elena does with the orchestra.', 3),
  S('r8t-0007', 'monarch', 'ELA.8.R.2.2', 'Which TWO details best support the idea that the migration is a "relay"?',
    ['Most monarchs live only two to six weeks as adults.', 'Their children continue north, lay eggs and die.', 'Monarchs may sense Earth\'s magnetic field.', 'Planting milkweed gives monarchs places to lay eggs.', 'The eastern population has dropped since the 1990s.'],
    'In a relay, each runner goes part of the way and hands off to the next.\nWhy these two? Short adult lives and each generation passing the trip to its children show the hand-off. The other details are about navigation and threats.'),
  H('r8t-0008', 'library', 'ELA.8.R.3.4', 'Click the sentence in paragraph 4 that uses a metaphor to appeal to the council\'s emotions.', 'From paragraph 4:',
    ['A library is not a building full of books.', 'It is a lighthouse.', 'On a dark street, in a hard year, it is the one light that says: you are welcome here, and you can still get where you are going.'], [1],
    'A metaphor says one thing IS another thing.\nThe first sentence says what a library is NOT. The third explains the metaphor.\nWhy this sentence? "It is a lighthouse" is the metaphor, and it makes the library feel like a safe guiding light.', 3),
  G('r8t-0009', 'garden', 'ELA.8.R.2.4', 'Is each reason supported by evidence, or is it unsupported? Click one box in each row.', ['Supported', 'Unsupported'],
    [['Gardens teach science that textbooks cannot.', 'Supported'], ['Gardens are good for everyone\'s mental health.', 'Unsupported'], ['Gardens help students eat healthier.', 'Supported']],
    'Evaluate each reason: does the author give an example, fact or explanation?\nWhy? The science reason lists what students measure and test; the healthy eating reason gives the carrot example. The mental health reason only says "Everyone knows that," which is not evidence.', 3),
  E('r8t-0010', 'group', 'ELA.8.R.1.1',
    { s: 'What is the turning point in the group\'s conflict?', c: ['Nora and Dev see Camille\'s drawings.', 'Nora makes a timeline.', 'Dev suggests a floating city.', 'Mr. Patterson asks who designed the city.'] },
    { s: 'Which sentence from paragraph 11 shows how Nora changes because of this event?', lead: 'From paragraph 11:', hot: ['Nora looked at the drawings, then at her spreadsheet.', 'She closed the laptop.', '"Can you show us how to build it?" she asked.'], a: [2] },
    'Part A: Before Wednesday they argue; after the notebook is found, they work together.\nPart B: Look for what Nora DOES differently. She had been the self-named "Leader."\nWhy this answer? She asks Camille to show them, letting someone else lead.', 3),
  H('r8t-0011', 'wall', 'ELA.8.R.1.1', 'Click the sentence that shows the narrator understands Grandpa\'s hidden meaning.', 'From paragraphs 5 and 6:',
    ['He studied it for a long time.', '"Can\'t fix everything," he said.', '"Some things you just watch and take care of as long as they hold."', 'I understood that he was not only talking about the wall.'], [3],
    'Grandpa\'s words are about the wall and also about his own aging.\nWhy this sentence? The narrator says directly that Grandpa "was not only talking about the wall."')
]
};

// More new-format questions (second batch), merged into NEW below.
const MORE = {
R6: [
  G('r6t-0015', 'fly1+fly2', 'ELA.6.R.2.3', 'Which text includes each detail? Click one box in each row.', ['Text 1 only', 'Text 2 only', 'Both texts'],
    [['The first flight lasted about 12 seconds.', 'Both texts'], ['The brothers built a wind tunnel to test wing shapes.', 'Text 2 only'], ['The longest flight that day covered 852 feet.', 'Text 1 only'], ['Most newspapers ignored the story.', 'Text 2 only'], ['The Flyer now hangs in a museum.', 'Both texts']],
    'Text 1 informs, so it gives exact facts like times and distances. Text 2 is a guide\'s speech meant to inspire, so it tells about the brothers\' failures and hard work.\nWhy? Exact numbers like 852 feet are only in Text 1. The wind tunnel and the newspapers are only in Text 2. Both mention 12 seconds and the museum.'),
  E('r6t-0016', 'bike1+bike2', 'ELA.6.R.3.3',
    { s: 'Which idea about bicycles appears in BOTH texts?', c: ['Bicycles gave people, especially women, a new kind of freedom.', 'Bicycles were too dangerous for young people.', 'Bicycles were mostly used for racing.', 'Bicycles are less popular today than in the 1890s.'] },
    { s: 'Which TWO details, one from each text, best support the answer to Part A?', two: true, c: ['"Now I go where I please, when I please, under my own power." (Text 1)', 'A woman could travel on her own, without a horse or a driver. (Text 2)', '"Papa grumbled for a week that it was not proper for a young lady." (Text 1)', 'Today\'s riders face their own challenges, including busy traffic. (Text 2)', '"My skirts are a trouble, I confess." (Text 1)'] },
    'Part A: Hattie writes in 1896 and the article writer writes today, but both talk about going places on your own.\nPart B: Pick one detail from each text about that freedom.\nWhy this answer? Hattie goes "where I please," and the article says a woman could travel "without a horse or a driver."', 3),
  G('r6t-0017', 'trips', 'ELA.6.R.2.4', 'Is each sentence from Priya\'s speech a reason, evidence, or a counterclaim? Click one box in each row.', ['Reason', 'Evidence', 'Counterclaim'],
    [['Field trips turn lessons into memories.', 'Reason'], ['I saw a heron spear a fish.', 'Evidence'], ['Field trips are also fair.', 'Reason'], ['For some students in my class, our field trip to the planetarium was the first time they had ever seen one.', 'Evidence'], ['Some board members may say field trips cost too much.', 'Counterclaim']],
    'A reason is a general idea that supports the claim. Evidence is a specific example, fact or experience. A counterclaim is what the other side might say.\nWhy? "Turn lessons into memories" and "fair" are her two reasons. The heron and the planetarium are specific examples. "Cost too much" is the other side\'s view.', 3),
  G('r6t-0018', 'manatee', 'ELA.6.R.2.1', 'Under which heading does each detail belong? Click one box in each row.', ['Built for Warm Water', 'Plant Eaters', 'Dangers Today', 'How People Help'],
    [['Manatees have very little fat to keep them warm.', 'Built for Warm Water'], ['They can eat up to 10 percent of their body weight.', 'Plant Eaters'], ['Cloudy water kills the seagrass they need.', 'Dangers Today'], ['Boats must slow down in some areas.', 'How People Help']],
    'Each heading tells the job of its section.\nWhy? Little fat explains the need for warm water. Eating seagrass is about food. Dying seagrass is a threat. Slow-speed zones are a way people help.'),
  E('r6t-0019', 'manatee', 'ELA.6.R.2.2',
    { s: 'Why do many manatees gather near some power plants in winter?', c: ['They need warm water because their bodies hold little heat.', 'The power plants grow extra seagrass for them.', 'Boats are not allowed near power plants.', 'Scientists feed them there every winter.'] },
    { s: 'Click TWO sentences that best support the answer to Part A.', lead: 'From paragraph 2:', hot: ['The West Indian manatee can grow to about 10 feet long and weigh more than 1,000 pounds.', 'Despite its size, it has very little fat to keep it warm.', 'When water temperatures drop below about 68 degrees Fahrenheit, manatees can get sick from the cold.', 'So every winter, they travel to warm-water refuges, such as natural springs and the warm water released by some power plants.'], a: [1, 2] },
    'Part A: Paragraph 2 explains the manatee\'s body and what cold water does to it.\nPart B: Find the two sentences that give the cause, not the size or the trip itself.\nWhy this answer? Little fat plus getting sick below 68 degrees is WHY they look for warm water.', 3),
  H('r6t-0020', 'thief', 'ELA.6.R.1.1', 'Click the sentence where the reader first learns that Mr. Vance is not really stealing.', 'From paragraph 7:',
    ['Mr. Vance froze, a cookie in his hand.', 'Then, slowly, he held out his other hand.', 'In it was a small paper bag.', '"I was trading," he said.'], [3],
    'The first three sentences build suspense. He still looks guilty, and the bag is a mystery.\nWhy this sentence? "I was trading" is the moment the reader learns the truth: he was swapping cookies for lemon bars.'),
  S('r6t-0021', 'thief', 'ELA.6.R.1.1', 'Which TWO words best describe Oliver at the end of the story?', ['embarrassed', 'thankful', 'angry', 'bored', 'frightened'],
    'Look at what Oliver does after he learns the truth.\nWhy these two? He "went red to the tips of his ears," which shows embarrassment. His note praising the lemon bars and promising two cookies shows he is thankful.'),
  E('r6t-0022', 'kite', 'ELA.6.R.1.2',
    { s: 'What lesson does Leo learn at the contest?', c: ['Working with a challenge, instead of fighting it, leads to success.', 'Winning is the most important part of any contest.', 'Simple kites can never fly as high as fancy ones.', 'Grandparents always know who will win.'] },
    { s: 'Click TWO sentences that best support the answer to Part A.', lead: 'From paragraphs 3 to 6:', hot: ['Leo\'s kite was a simple blue diamond.', 'He licked his finger and held it up.', 'Leo let out the string slowly instead of yanking it.', 'The kite wobbled, caught a gust and climbed, higher and higher, until it was a small blue spot above all the others.'], a: [2, 3] },
    'Part A: Grandpa says, "You\'re fighting the wind." Leo changes how he flies the kite.\nPart B: Find the change Leo makes and what happens next.\nWhy this answer? Leo stops yanking the string, and then the kite climbs above all the others.', 3),
  G('r6t-0023', 'glades', 'ELA.6.R.2.1', 'Is each statement an old belief about the Everglades or something Marjory Stoneman Douglas explained? Click one box in each row.', ['Old belief', 'Douglas explained'],
    [['The Everglades is a useless swamp.', 'Old belief'], ['The land should be drained for farms and towns.', 'Old belief'], ['The Everglades is a very wide, very shallow river.', 'Douglas explained'], ['Water flows slowly south from Lake Okeechobee.', 'Douglas explained']],
    'The article is built as a problem and a new explanation: paragraph 1 gives the old view, and "A River, Not a Swamp" gives Douglas\'s view.\nWhy? "Useless swamp" and draining the land are the old ideas. The river and its slow flow are what Douglas explained.'),
  H('r6t-0024', 'bats', 'ELA.6.R.2.2', 'Click the sentence in paragraph 2 that explains what a bat learns from echoes.', 'From paragraph 2:',
    ['Many bats find food using echolocation.', 'A bat makes high-pitched calls, most of them too high for people to hear.', 'The sound waves travel out, hit an object such as an insect or a tree branch, and bounce back as echoes.', 'By listening to the echoes, the bat can tell how far away the object is, how big it is and which way it is moving.'], [3],
    'The paragraph explains echolocation in order: calls go out, echoes come back, the bat learns from them.\nWhy this sentence? It lists what the bat learns: how far, how big and which way the object is moving.'),
  S('r6t-0025', 'volcano', 'ELA.6.R.1.3', 'Which TWO sentences show that BOTH partners\' views changed?', ['Sam was surprised to find himself excited about the results.', 'Priya was surprised that a volcano could be a real experiment.', '"Everyone does a baking soda volcano."', 'Sam wanted to be done in an afternoon.', 'They didn\'t win first place.'],
    'At first Sam wants to be finished fast, and Priya thinks a volcano is boring.\nWhy these two? Each one uses "surprised" to show a partner seeing the project in a new way.'),
  H('r6t-0026', 'recess', 'ELA.6.R.2.4', 'Click the sentence that states the writer\'s claim.', 'From paragraphs 1 and 5:',
    ['At Palmview Middle School, the school day has seven class periods, four passing times and one twenty-five-minute lunch.', 'It has no recess.', 'I believe that is a mistake, and our school should add a fifteen-minute recess to every day.', 'We are not asking for less school.'], [2],
    'A claim is the position the whole essay argues for. It often uses words like "should."\nWhy this sentence? It says what the school should do: add a fifteen-minute recess. The first two sentences are facts, and the last answers a worry.')
],
R7: [
  G('r7t-0012', 'zoo1+zoo2', 'ELA.7.R.3.3', 'Which text includes each idea? Click one box in each row.', ['Text 1 only', 'Text 2 only', 'Both texts'],
    [['The California condor was saved by breeding programs.', 'Both texts'], ['Pacing back and forth can be a sign of stress.', 'Text 2 only'], ['Seeing animals up close can make children want to protect them.', 'Text 1 only'], ['Some roadside zoos should be shut down.', 'Text 1 only'], ['Sanctuaries for animals that cannot survive alone make sense.', 'Text 2 only']],
    'The authors disagree about zoos, but both know the condor story.\nWhy? Text 1 uses the condor as its main example; Text 2 admits "those stories are real." Pacing and sanctuaries are Text 2\'s points. Children and bad roadside zoos are Text 1\'s points.', 3),
  E('r7t-0013', 'zoo1+zoo2', 'ELA.7.R.2.4',
    { s: 'How does the author of Text 2 respond to the condor example from Text 1?', c: ['The author admits the story is real but says few zoo animals are ever returned to the wild.', 'The author says the condor story is not true.', 'The author says condors should never have been captured.', 'The author ignores the condor example.'] },
    { s: 'Click the sentence that best supports the answer to Part A.', lead: 'From Text 2, paragraphs 3 and 4:', hot: ['Zoo supporters point to success stories like the California condor, and those stories are real.', 'But only a small share of the animals in zoos are part of programs that ever return animals to the wild.', 'Many are there because visitors want to see them, not because their species needs saving.', 'Sanctuaries that rescue animals that cannot survive on their own make sense.'], a: [1] },
    'Part A: The author first agrees the condor story happened, then limits what it proves.\nPart B: Look for the sentence that turns with "But."\nWhy this answer? It says only a small share of zoo animals are ever returned to the wild, so one success story does not prove all zoos help.', 3),
  G('r7t-0014', 'clock1+clock2', 'ELA.7.R.3.3', 'Which author holds each view? Click one box in each row.', ['Text 1 only', 'Text 2 only', 'Both authors'],
    [['We should stop changing clocks twice a year.', 'Both authors'], ['Daylight saving time should last all year.', 'Text 1 only'], ['Morning light matters most for health.', 'Text 2 only'], ['Longer evenings would bring businesses more customers.', 'Text 1 only'], ['Students would wait for buses in the dark.', 'Text 2 only']],
    'Both authors want one time all year. They disagree about WHICH time.\nWhy? The business owner wants evening light and customers. The second author wants standard time for morning light and students\' sleep.'),
  H('r7t-0015', 'chef', 'ELA.7.R.1.3', 'Click TWO sentences where the narrator misreads how the family feels about the spaghetti.', 'From paragraphs 3 to 6:',
    ['I do not believe in recipes.', 'My father took one bite and then stared at the wall for a long time, which I believe was a sign of deep emotion.', 'She had not eaten lunch.', 'My family clearly wanted to protect it.'], [1, 3],
    'An unreliable narrator tells events in a way the reader can see is wrong.\nWhy these two? The father staring at the wall and the spaghetti hidden at the back of the fridge show the family disliked it, but the narrator calls it "deep emotion" and "protecting" it. "She had not eaten lunch" is something the narrator gets right.', 3),
  G('r7t-0016', 'wolves', 'ELA.7.R.2.2', 'Does each detail support the ripple effect idea or give a reason some scientists doubt it? Click one box in each row.', ['Supports the ripple effect', 'Reason for doubt'],
    [['After the wolves returned, the number of elk dropped.', 'Supports the ripple effect'], ['Bears and cougars also hunt elk.', 'Reason for doubt'], ['Some scientists observed willows growing taller along certain streams.', 'Supports the ripple effect'], ['Droughts and hunting outside the park affected elk numbers.', 'Reason for doubt'], ['In some places, willows did not recover much at all.', 'Reason for doubt']],
    'The article gives one idea (wolves set off a chain reaction) and then the doubts.\nWhy? Fewer elk and taller willows fit the ripple idea. Other hunters, droughts and willows that did not recover suggest wolves were not the only cause.', 3),
  E('r7t-0017', 'barton', 'ELA.7.R.2.2',
    { s: 'Which word best describes Clara Barton in the article?', c: ['determined', 'careless', 'cautious', 'shy'] },
    { s: 'Click TWO sentences that best support the answer to Part A.', lead: 'From paragraphs 4 and 6:', hot: ['At one point she knelt to give a soldier a drink of water.', 'She did not leave.', 'Many officials said the country did not need one.', 'She argued, wrote letters and kept pushing.'], a: [1, 3] },
    'Part A: Look at what Barton does when things get hard.\nPart B: Find her actions, not the danger or other people\'s opinions.\nWhy this answer? She stayed after a bullet passed through her sleeve, and she "kept pushing" until the Red Cross was founded.', 3),
  G('r7t-0018', 'pay1+pay2', 'ELA.7.R.3.3', 'Which author makes each point? Click one box in each row.', ['Text 1', 'Text 2'],
    [['A reward makes the payoff of learning real and immediate.', 'Text 1'], ['Rewards from the outside can crowd out the joy of learning.', 'Text 2'], ['Payments could teach students to save and budget.', 'Text 1'], ['Students working for a reward may pick easier classes.', 'Text 2']],
    'Text 1 argues for paying students; Text 2, by a teacher, argues against it.\nWhy? Immediate payoff and money skills are reasons FOR pay. Lost joy and easier classes are problems the teacher has seen.'),
  G('r7t-0019', 'dogs', 'ELA.7.R.2.4', 'What kind of support is each sentence from Mia\'s letter? Click one box in each row.', ['Fact from an expert', 'Example or story', 'Opinion with no support'],
    [['The American Kennel Club says most dogs need at least 30 minutes to two hours of activity a day.', 'Fact from an expert'], ['Last month, a loose dog knocked over a small child near the soccer field.', 'Example or story'], ['My aunt lives in Lakeview, and she says she has made more friends at the dog park than anywhere else.', 'Example or story'], ['Finally, every cool town has a dog park.', 'Opinion with no support']],
    'Strong arguments use facts from experts and real examples. A bare opinion is the weakest support.\nWhy? The Kennel Club is an expert source. The child and the aunt are examples. "Every cool town has a dog park" gives no proof at all.', 3),
  H('r7t-0020', 'station', 'ELA.7.R.2.2', 'Click TWO sentences that describe how astronauts adjust to living without gravity.', 'From paragraph 4:',
    ['Living without gravity sounds fun, and sometimes it is.', 'Without gravity pulling on them, muscles and bones grow weaker.', 'To fight this, astronauts exercise about two hours every day, using special machines with straps that hold them in place.', 'Even simple things are tricky: water forms floating blobs, so astronauts drink from pouches, and they sleep in sleeping bags strapped to the wall.'], [2, 3],
    'The question asks what astronauts DO, not what the problem is.\nWhy these two? Exercising with straps, drinking from pouches and sleeping strapped to the wall are their adjustments. Weaker muscles is the problem they adjust to.'),
  E('r7t-0021', 'bleach', 'ELA.7.R.2.2',
    { s: 'What happens to a coral when it bleaches?', c: ['It pushes out the algae that give it food and color.', 'It is eaten by fish and turns white.', 'It grows a new white skeleton.', 'It dies the moment the water warms.'] },
    { s: 'Click the sentence that best supports the answer to Part A.', lead: 'From paragraph 3:', hot: ['When ocean water stays too warm for too long, corals become stressed and push the algae out.', 'A bleached coral is not dead yet.', 'If the water cools soon enough, the algae can return.', 'But if the heat lasts, the coral may starve and die.'], a: [0] },
    'Part A: "Partners in Color" says the algae make food and give color.\nPart B: Find the sentence that tells what the coral does when the water is too warm.\nWhy this answer? Stressed corals "push the algae out," so they lose their color and food.'),
  G('r7t-0022', 'phones', 'ELA.7.R.2.4', 'What is the job of each sentence in the argument? Click one box in each row.', ['Claim', 'Reason', 'Counterclaim', 'Response'],
    [['Phones in class are a distraction, and Bayview Middle School should require students to keep them in lockers during class time.', 'Claim'], ['Phones pull our attention even when we try to ignore them.', 'Reason'], ['Some students say they need phones for emergencies.', 'Counterclaim'], ['But the front office has phones, and parents can always call the school.', 'Response']],
    'An argument states a claim, supports it with reasons, and answers the other side.\nWhy? "Should require" is the claim. "Pull our attention" is a reason. "Need phones for emergencies" is the other side, and "But the front office has phones" answers it.', 3)
],
R8: [
  G('r8t-0012', 'panther', 'ELA.8.R.2.1', 'Under which heading does each detail belong? Click one box in each row.', ['Counting a Shadow', 'The Danger on the Road', 'Building Bridges, Going Under', 'What Comes Next'],
    [['Biologists fit some panthers with GPS collars.', 'Counting a Shadow'], ['Young males often have to cross busy highways.', 'The Danger on the Road'], ['Fences guide animals toward tunnels beneath the road.', 'Building Bridges, Going Under'], ['Panthers need protected corridors to spread north.', 'What Comes Next']],
    'Each heading names the job of its section: how scientists count, the main threat, one solution, and the future.\nWhy? Collars are a counting tool. Highways are the danger. Tunnels with fences are the solution. Corridors are what scientists say is needed next.'),
  H('r8t-0013', 'panther', 'ELA.8.R.2.2', 'Click the sentence that best explains WHY panthers are hard to count.', 'From paragraph 2:',
    ['Panthers are hard to count.', 'They are shy, they hunt mostly at dawn and dusk, and a single male may roam a territory of 200 square miles.', 'The collars record where each panther travels.', 'Using all this evidence, the FWC estimates there are about 120 to 230 adult panthers in the wild.'], [1],
    'The first sentence states the idea; the reasons come right after it.\nWhy this sentence? Being shy, active at dawn and dusk, and spread over huge territories are the reasons panthers are hard to find and count.'),
  G('r8t-0014', 'bottles', 'ELA.8.R.2.4', 'Is each sentence from the argument backed by evidence or not? Click one box in each row.', ['Backed by evidence', 'Not backed by evidence'],
    [['We found 1,140 bottles, an average of 228 a day.', 'Backed by evidence'], ['Most were thrown in the trash, not the recycling bin.', 'Backed by evidence'], ['A refill station costs money to install, but after that, water is almost free.', 'Not backed by evidence'], ['It is the worst thing ever invented, and anyone who uses it is hurting the planet.', 'Not backed by evidence']],
    'Evidence is something counted, measured or reported by a source.\nWhy? The Green Club counted the bottles and saw where they went. The money reason gives no costs or numbers, and "worst thing ever invented" is an exaggeration with no proof.', 3),
  E('r8t-0015', 'bridge', 'ELA.8.R.2.4',
    { s: 'Which reason does the writer support with the strongest evidence?', c: ['A new bridge is the better deal over time.', 'The old bridge has a long history.', 'A plaque would honor the old bridge.', 'Everyone agrees something must be done.'] },
    { s: 'Click TWO sentences that give the evidence for the answer to Part A.', lead: 'From paragraph 2:', hot: ['I believe we should build a new bridge.', 'According to the engineers\' report, repairing the old bridge would cost about $4 million and would add only about fifteen years to its life.', 'A new bridge would cost about $7 million but would last seventy-five years or more.', 'Over time, the new bridge is the better deal.'], a: [1, 2] },
    'Part A: Paragraph 2 uses an engineers\' report with costs and years.\nPart B: The first and last sentences are the writer\'s opinions. The middle two are the facts.\nWhy this answer? $4 million for 15 more years versus $7 million for 75 years shows the new bridge costs less per year.', 3),
  G('r8t-0016', 'canal', 'ELA.8.R.2.1', 'Does each detail describe the time before the Erie Canal opened or after? Click one box in each row.', ['Before the canal', 'After the canal'],
    [['Shipping a ton of goods from Buffalo to New York City cost about $100.', 'Before the canal'], ['Critics called the project "Clinton\'s Ditch."', 'Before the canal'], ['Shipping from Buffalo took about a week or less.', 'After the canal'], ['Midwest farmers could sell grain in East Coast cities.', 'After the canal'], ['Rochester and Syracuse sprang up along the route.', 'After the canal']],
    'The article moves in time order and then compares before and after to show the canal\'s effects.\nWhy? High costs and the mocking nickname come before 1825. Cheaper, faster shipping and new towns came after.'),
  E('r8t-0017', 'jackie', 'ELA.8.R.2.2',
    { s: 'Why did Branch Rickey ask Robinson not to fight back at first?', c: ['So no one could use his reaction as an excuse to keep baseball segregated.', 'Because Robinson had a reputation for losing games.', 'Because rookies were not allowed to argue with umpires.', 'So Robinson could save his energy for hitting.'] },
    { s: 'Which sentence from paragraph 3 shows that the plan worked over time?', lead: 'From paragraph 3:', hot: ['That first season, some opposing players shouted cruel names.', 'Some pitchers threw at him.', 'Through it all, Robinson played brilliantly, and he was named the first Rookie of the Year.', 'Slowly, more teams added Black players.'], a: [3] },
    'Part A: Paragraph 2 gives Rickey\'s reason in his own plan.\nPart B: The goal was to open baseball to Black players. Find the sentence about that result.\nWhy this answer? "More teams added Black players" shows the game was opening up, which was the point of the promise.', 3),
  S('r8t-0018', 'grad', 'ELA.8.R.2.3', 'Which TWO sentences use humor to describe the students when they were sixth graders?', ['Some of you were so small that your backpacks looked like they were wearing you.', 'One of you, who shall remain nameless, set off the fire alarm trying to make popcorn in the science lab.', 'I have been a principal for twenty-two years, and I can tell you that middle school is not easy.', 'Middle school is a bridge, and tonight, you have crossed it.', 'Be kind, because everyone you meet is carrying something you cannot see.'],
    'Humor makes the audience laugh and brings back shared memories.\nWhy these two? Backpacks "wearing" the students and the popcorn fire alarm are funny pictures from sixth grade. The others give the principal\'s experience, a metaphor and advice.'),
  E('r8t-0019', 'map', 'ELA.8.R.1.3',
    { s: 'How does Grandpa Wen\'s reaction to the map differ from what the narrator expects?', c: ['He is happy to remember the town and wants to share it.', 'He is angry that the town was flooded.', 'He has forgotten most of the town.', 'He wants to move back to the valley.'] },
    { s: 'Click TWO sentences that best support the answer to Part A.', lead: 'From paragraphs 3 and 5:', hot: ['I expected him to be sad.', 'Instead, his whole face changed.', '"Some," he said.', '"Now you remember it too."'], a: [1, 3] },
    'Part A: The narrator expects sadness. Grandpa walks through the map "street by street."\nPart B: "I expected him to be sad" is the narrator\'s view, not Grandpa\'s. "Some" admits a little sadness.\nWhy this answer? His face changing and handing over the memory show he is glad to share the town.', 3),
  H('r8t-0020', 'solo', 'ELA.8.R.1.1', 'Click the sentence that shows Danny deciding to face the problem instead of giving up.', 'From paragraphs 4 to 6:',
    ['"Maybe you should give it to Priya," I told Ms. Okafor after the fourth squeaky rehearsal.', 'Ms. Okafor didn\'t look up from her music.', 'So I did.', 'Some days it was worse than the day before.'], [2],
    'First Danny tries to give the solo away. Then Ms. Okafor tells him to practice the G twenty minutes a day.\nWhy this sentence? "So I did" is the turning point: he follows her advice instead of quitting.'),
  G('r8t-0021', 'apollo', 'ELA.8.R.2.1', 'Is each detail a problem the Apollo 13 crew faced or a solution? Click one box in each row.', ['Problem', 'Solution'],
    [['An oxygen tank in the spacecraft failed.', 'Problem'], ['The crew moved into the lunar module.', 'Solution'], ['Carbon dioxide built up in the lunar module.', 'Problem'], ['Engineers found a way to fit square filters using bags, cardboard and tape.', 'Solution'], ['The lunar module was built for two people for about two days.', 'Problem']],
    'The article is organized as problems followed by solutions.\nWhy? The failed tank, the carbon dioxide and a too-small module are problems. Moving into the module and the homemade filter fix are solutions.', 3),
  E('r8t-0022', 'ferry', 'ELA.8.R.1.2',
    { s: 'What does the narrator come to understand by the end of the story?', c: ['The journey can matter as much as the destination.', 'Ferries are too slow to be worth taking.', 'Aunt Rosa likes dolphins more than islands.', 'It is safer to sit inside a boat.'] },
    { s: 'Click TWO sentences that best support the answer to Part A.', lead: 'From paragraphs 4 and 7:', hot: ['I thought that was ridiculous.', 'The ferry was just the boring forty minutes in between.', 'When we reached the island, I didn\'t run straight for the ice cream shop.', 'I stood on the dock a while longer, looking back at the water we had crossed.'], a: [2, 3] },
    'Part A: Aunt Rosa says "the crossing is the best part." The dolphins prove it.\nPart B: The first two sentences show the narrator\'s OLD view. Find the ending.\nWhy this answer? Not rushing to the ice cream shop and looking back at the water show the narrator now values the crossing.', 3),
  S('r8t-0023', 'codetalk', 'ELA.8.R.2.2', 'Which TWO details explain why the Navajo language made a strong code?', ['The Navajo language was complex and almost never written down.', 'Very few people outside the Navajo Nation spoke it.', 'Radio messages could be overheard.', 'The code was kept secret in case it was needed again.', 'The original 29 Code Talkers were awarded the Congressional Gold Medal.'],
    'The question asks about the language itself.\nWhy these two? A complex, unwritten language that few outsiders spoke was nearly impossible for the enemy to learn. The others describe the problem, the secrecy after the war and the later honor.')
]
};
for (const k in MORE) NEW[k] = (NEW[k] || []).concat(MORE[k]);

const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
let joined = 0, grids = 0, added = 0, bad = [];
// Add one new question to a bank: passage check, hot-text check, category and Common Core tag from a question on the same skill.
function addNew(key, q){
  const b = BANK[key]; if (!b) return;
  const psg = q.psg.includes('+') ? q.psg.split('+') : q.psg;
  for (const pk of [].concat(psg)) if (!b.passages || !b.passages[pk]) bad.push(q.id + ': no passage ' + pk);
  // Hot-text sentences must come word for word from the passage.
  const txt = norm([].concat(psg).map(pk => (b.passages[pk] || { paras: [] }).paras.join(' ')).join(' '));
  for (const p of q.type === 'ebsr' ? q.parts : [q]) if (p.type === 'hot') for (const o of p.opts) if (!txt.includes(norm(o))) bad.push(q.id + ': not in passage: ' + o.slice(0, 40));
  const cc = b.items.find(it => it.align && it.align.CCSS && it.align['FL-BEST'] === q.code);
  const { code, ...rest } = q;
  b.items.push({ ...rest, psg, cat: catOf(code), align: { 'FL-BEST': code, ...(cc ? { CCSS: cc.align.CCSS } : {}) } });
  added++;
}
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
  // 3. New questions (see addNew below).
  for (const q of NEW[key] || []) addNew(key, q);
}
if (bad.length) console.warn('r-types.js:', bad);
const info = { joined, grids, get added(){ return added; }, bad };
Object.defineProperty(BANK, '_readingTypes', { value: info, enumerable: false }); // not a bank: keep it out of Object.keys(BANK)
// Builders for later files (r-long.js adds questions about the paragraphs it adds).
Object.defineProperty(BANK, '_typeQ', { value: { ...Q, add: addNew }, enumerable: false });
}
