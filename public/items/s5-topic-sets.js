/* Grade 5 science: one investigation set for 11 more topics that had none (2026-12-29): mixtures, shadows and Earth's spin, how scientists
   work, breathing, light from space, minerals, states of matter, classifying, cells, microbes and electromagnets. Same shape as
   s5-pool-sets.js. pool: true keeps the sets in topic practice and out of the state tests, which have their own blueprints.
   FACTS WERE CHECKED AGAINST (read 2026-12-29), with the lists in the files of these topics:
   - Solubility table (about 202 g of sugar and 36 g of table salt in 100 mL of water at 20 degrees C; about 289 g and 37 g at 60 degrees C)
   - LibreTexts Anatomy and Physiology, A closer look at the air we breathe (nitrogen 78 and 78%, oxygen 21 and 16 to 17%, carbon dioxide
     0.04 and 4% in inhaled and exhaled air)
   - American Museum of Natural History, Looking back in time at the speed of light (Moon 1.3 seconds, Sun 8.3 minutes, nearest stars 4.2
     years, Andromeda galaxy 2.5 million years)
   - Geology.com, Fool's gold (gold: yellow streak, hardness 2.5; pyrite: greenish black streak, 6 to 6.5; chalcopyrite: greenish black, 3.5 to 4)
   - Scientific American, Watch yeast live and breathe, and Exploratorium, Science of cooking: yeast (living, eats sugar, gives off carbon dioxide)
   The students and measurements are made up for practice and agree with the science above. */
{
const B = window.OWL_BANK.S5, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
let n = 0;
const set = (code, cat, key, title, paras, fig, qs) => { B.passages[key] = { title, paras, fig };
  for (const [type, diff, stem, ...a] of qs) { const it = { id: `s5v${String(++n).padStart(4, '0')}`, cat, psg: key, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code }, pool: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + n * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], k) => { const r = (n + k * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write three or four sentences.' }); else if (diff > 2) it.think = true;
    B.items.push(it); } };

// ===== Mixtures and solutions =====
set('5.6B', 'me', 'p5candy', 'How Much Will Dissolve?', [
  'A class stirs three solids into water. They keep adding more of the solid until some of it stays on the bottom, no matter how long they stir. Then they know how much can dissolve.',
  'They use 100 milliliters of water each time. First the water is cool, 20°C. Then they try again with hot water, 60°C.'],
  tbl(['Solid', 'Cool water', 'Hot water'], [['Sugar', '200 g', '290 g'], ['Table salt', '36 g', '37 g'], ['Sand', '0 g', '0 g']], 'The most that dissolves in 100 mL'), [
  ['mc', 2, 'What do the data show about HOT water?', ['It dissolves much more sugar, but hardly any more salt.', 'It dissolves much more salt, but hardly any more sugar.', 'It dissolves much more of every solid, even of sand.', 'It dissolves less of each solid than the cool water does.'],
    'Compare the two numbers in each row. | Sugar goes from 200 to 290 grams. Salt goes from 36 to 37. Sand stays at 0. | So heat helps sugar a lot, salt very little and sand not at all. Each solid has its own pattern.'],
  ['mc', 3, 'A student stirs 50 grams of salt into 100 milliliters of COOL water. What will happen?', ['36 grams dissolve, and 14 grams stay on the bottom.', 'All 50 grams dissolve if the student stirs long enough.', '14 grams dissolve, and 36 grams stay on the bottom.', 'None of the salt dissolves, because there is too much.'],
    'What is the most salt that cool water can hold? | It can hold 36 grams. | 50 − 36 = 14, so 14 grams of salt stay on the bottom. Stirring makes it faster, but it does not raise the limit.'],
  ['ebsr', 4, 'A cook dissolves 290 grams of sugar in 100 milliliters of hot water. Then the syrup cools to 20°C. What will most likely happen?', ['About 90 grams of sugar come out as crystals.', 'About 200 grams of sugar come out as crystals.', 'All of the sugar stays dissolved in the water.', 'The sugar turns into salt when it gets cool.'],
    ['Which numbers support your answer?', ['290 g in hot water and 200 g in cool water', '290 g of sugar and 37 g of salt in hot water', '36 g in cool water and 37 g in hot water', '0 g of sand in cool water and in hot water']],
    'How much sugar can the water hold when it is cool? | It can hold 200 grams, but 290 grams are in it. | 290 − 200 = 90, so about 90 grams have to come out. This is how people make rock candy.'],
  ['mc', 4, 'The class mixes 20 grams of salt, 20 grams of sand and 100 milliliters of water. They stir it and pour it through a filter. What stays in the filter?', ['20 grams of sand, and a little water', '20 grams of salt, and a little water', '40 grams of sand and salt together', 'Nothing, because both go through'],
    'Which of the two solids dissolves? Is there more of it than the water can hold? | Up to 36 grams of salt can dissolve, so all 20 grams do. Sand does not dissolve. | The salt water runs through the filter, and the wet sand stays in it.'],
  ['write', 4, 'You find a jar with a white solid. It is sugar or table salt. You may NOT taste it. How can you use this table to find out which one it is?',
    ['Which test tells sugar and salt apart?', 'How much solid and how much water do you need?', 'What will you see in each case?'],
    ['Describes a test with a measured amount of solid and water', 'Uses numbers from the table', 'Tells what the result means for sugar and for salt'],
    'One good answer: I would stir 60 grams of the solid into 100 mL of cool water. If all of it dissolves, it is sugar, because cool water can hold 200 grams of sugar. If some of it stays on the bottom, it is salt, because only 36 grams of salt can dissolve. I would stir for a long time to be sure.\n\nWhy: How much of a solid dissolves is a property that helps to identify it. Scientists never taste an unknown material.']]);

// ===== Earth, Sun and Moon =====
set('5.9A', 'es', 'p5shade', 'The Moving Shadow', [
  'A class in Texas stands a pole in a sunny schoolyard. Every two hours on one day, the students draw a chalk line where the shadow is. They write down how long it is and which way it points.',
  'All day long, nobody moves the pole.'],
  tbl(['Time', 'Shadow length', 'It points'], [['8 a.m.', '290 cm', 'west'], ['10 a.m.', '125 cm', 'northwest'], ['Noon', '80 cm', 'north'], ['2 p.m.', '125 cm', 'northeast'], ['4 p.m.', '290 cm', 'east']], 'The shadow of the pole'), [
  ['mc', 3, 'Where is the Sun in the sky at 8 a.m.?', ['Low in the east', 'Low in the west', 'High in the south', 'Straight overhead'],
    'A shadow always points away from the light. Which way does the shadow point at 8 a.m.? | It points west, so the Sun is on the other side, in the east. | The shadow is long, and long shadows come from a Sun that is low.'],
  ['ebsr', 4, 'Why does the shadow move during the day?', ['Earth spins, so the Sun seems to move across our sky.', 'The Sun travels once around Earth on each day.', 'The Moon pulls on the shadow as it moves around Earth.', 'Earth moves around the Sun one time on each day.'],
    ['What would the class most likely see at the same times on the NEXT sunny day?', ['Nearly the same shadows, because Earth spins once in a day', 'Shadows twice as long, because Earth spins faster each day', 'No shadows, because Earth faces away from the Sun that day', 'Shadows that point south, because Earth turned halfway']],
    'What makes day and night on Earth? | Earth spins once in about 24 hours. We turn with it, so the Sun seems to rise in the east and to set in the west. | After one full spin, the pole is in the same place again. So the pattern repeats.'],
  ['mc', 4, 'A student drew a line at 11 a.m. but forgot to write down its length. Which length fits the pattern best?', ['95 cm', '60 cm', '150 cm', '210 cm'],
    '11 a.m. lies between 10 a.m. and noon. | So the length must be between 125 cm and 80 cm. | Only 95 cm lies between them. The shadow gets shorter until the middle of the day.'],
  ['mc', 3, 'How could the class use the pole as a CLOCK on the next day?', ['Write the times next to the chalk lines and see which line the shadow is on.', 'Measure how tall the pole is every hour and write it next to the chalk lines.', 'Turn the pole a little every hour so that the shadow stays in the same place.', 'Count how many chalk lines there are and divide them by the number of hours.'],
    'What changes in the same way on both days? | The place of the shadow does. At 10 a.m., it is on the 10 a.m. line again. | So the shadow is like the hand of a clock. People have used sundials like this for thousands of years.'],
  ['write', 3, 'A friend says, "The shadow moves, so the Sun must be moving around us." Explain what really happens, and tell how you could show it with a lamp and a globe.',
    ['What spins?', 'What stays in its place in the model?', 'What will the shadow of a small stick on the globe do?'],
    ['Says that Earth spins', 'Describes a model with a lamp as the Sun and a globe that turns', 'Tells how the shadow on the globe changes'],
    'One good answer: The Sun does not move around us. Earth spins once each day, and we spin with it. I can stick a small piece of clay with a toothpick on a globe and shine a lamp at it. The lamp stays in its place. When I turn the globe, the shadow gets shorter, then longer, and it points another way.\n\nWhy: It looks the same to us if the Sun moves or if we turn. The spin of Earth explains day and night, too.']]);

// ===== How scientists work =====
set('SC.5.N.1.1', 'fme', 'p5spin', 'Paper Spinners', [
  'Priya cuts three spinners out of the same paper. They look alike, but the wings have different lengths. She drops each one from a height of 3 meters and measures the time until it lands. She does this three times for each spinner.',
  'In her notebook, she writes: "Test 2 with the long wings: a door opened, and I felt a wind."'],
  tbl(['Wings', 'Test 1', 'Test 2', 'Test 3'], [['6 cm', '1.8 s', '1.9 s', '1.7 s'], ['8 cm', '2.3 s', '2.4 s', '2.2 s'], ['10 cm', '2.9 s', '1.5 s', '2.8 s']], 'Time until it lands, in seconds'), [
  ['drag', 2, 'Match each part of Priya\'s experiment to its name.', ['The length of the wings', 'The time until it lands', 'The paper and the height'], ['What she changes', 'What she measures', 'What she keeps the same'], [0, 1, 2],
    'What is different from spinner to spinner because Priya made it so? | The length of the wings is. The time is the result that she measures. | The paper and the height are the same in each test, so the test is fair.'],
  ['mc', 3, 'What should Priya do about Test 2 with the 10 cm wings?', ['Close the door and do this test again, and keep the note about it.', 'Erase it, so that nobody will ever find out about the open door.', 'Use only this test, because it is the most interesting one of all.', 'Change the 1.5 to 2.9, so that all of the numbers look alike.'],
    'Why is 1.5 so far away from 2.9 and 2.8? | Her note gives a reason: a wind came in. So this test was not fair. | She should repeat it. Scientists write down what went wrong, and they never change a number to make it look better.'],
  ['ebsr', 4, 'What can Priya conclude from her data?', ['Longer wings make the spinner fall more slowly.', 'Longer wings make the spinner fall faster.', 'The length of the wings makes no difference.', 'Heavier paper makes the spinner fall faster.'],
    ['Which data support this the most?', ['About 1.8, 2.3 and 2.85 seconds, without the windy test', 'About 1.8, 2.3 and 1.5 seconds, with the windy test', '2.9, 1.5 and 2.8 seconds with the wings of 10 cm', '1.8, 1.9 and 1.7 seconds with the wings of 6 cm']],
    'Leave out the test with the wind. What happens to the time when the wings get longer? | The time goes from about 1.8 to 2.3 to 2.85 seconds. | More time means a slower fall. She did not test other paper, so she cannot say anything about it.'],
  ['mc', 4, 'Another student gets different times with the same spinners. What should they do FIRST?', ['Compare how each of them did the test, step by step', 'Take the average of all their numbers and stop there', 'Agree on the times of the student who has better grades', 'Decide that nobody can find out anything about spinners'],
    'What could make the results different? | The height, the way they let go, or the clock could be different. | If they compare the steps, they can find the reason. Then both can test again in the same way. Good results can be repeated by others.'],
  ['write', 4, 'Priya has a new question: "Does a paper clip on the bottom make the spinner fall faster?" Write a plan for a fair test.',
    ['What will you change?', 'What will you measure?', 'What must stay the same? How many times will you test?'],
    ['Changes only the paper clip', 'Measures the time, and keeps wings, paper and height the same', 'Repeats the test and tells how the results answer the question'],
    'One good answer: I use two spinners with wings of 8 cm, cut from the same paper. I put a paper clip on only one of them. I drop both from 3 meters with the door closed, and I measure the time. I do this five times for each spinner. If the times with the clip are shorter, the clip makes it fall faster.\n\nWhy: If only one thing changes, we know what caused the difference. Several tests show if the result was only luck.']]);

// ===== Human organs =====
set('SC.5.L.14.1', 'oe', 'p5breath', 'Air In, Air Out', [
  'The air that you breathe in is not the same as the air that you breathe out. Scientists have measured how much of each gas is in it.',
  'In your lungs, there are millions of tiny air sacs. Very thin blood vessels go around each one. The heart pumps blood through these vessels and then to all parts of the body.'],
  tbl(['Gas', 'Air in', 'Air out'], [['Nitrogen', '78%', '78%'], ['Oxygen', '21%', '17%'], ['Carbon dioxide', '0.04%', '4%']], 'Part of the air'), [
  ['mc', 2, 'Which gas does the body take OUT of the air?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'None of them'],
    'Which gas is less in the air that comes out? | Oxygen goes down from 21% to 17%. Nitrogen stays the same, and carbon dioxide goes up. | So the body keeps some of the oxygen.'],
  ['drag', 3, 'Put the path of the oxygen in order.', ['The heart pumps the blood to the body.', 'Air comes in through the nose or mouth.', 'Muscles and other parts use the oxygen.', 'Oxygen goes into the blood in the lungs.'], ['First', 'Second', 'Third', 'Fourth'], [2, 0, 3, 1],
    'Begin outside of the body. | Air comes in and fills the lungs. There, the oxygen goes into the blood. | The heart pumps this blood to the body, and the muscles and other parts use the oxygen.'],
  ['ebsr', 4, 'A friend says, "We breathe out only carbon dioxide." What is wrong with this?', ['Most of the air that we breathe out is nitrogen.', 'We breathe out no carbon dioxide at all.', 'Most of the air that we breathe out is oxygen.', 'We breathe out the same air that we breathe in.'],
    ['Which numbers show it?', ['78% nitrogen and 4% carbon dioxide in the air out', '21% oxygen in the air in and 17% in the air out', '0.04% carbon dioxide in the air that goes in', '78% nitrogen and 21% oxygen in the air that goes in']],
    'Look only at the column for the air that comes out. Which number is the biggest? | Nitrogen is, with 78%. Then comes oxygen with 17%. | Only 4% is carbon dioxide. That is much more than in the air that we breathe in, but it is a small part.'],
  ['mc', 4, 'When you run, your heart beats faster AND you breathe faster. Why does it help that both change together?', ['More oxygen gets into the blood, and it gets to the muscles faster.', 'More nitrogen gets into the blood, and the muscles use it to move.', 'The lungs rest while the heart works, and then they change places.', 'The blood stays in the lungs longer, so that it can cool off there.'],
    'What do the muscles need more of when you run? | They need more oxygen. The lungs bring it into the blood. | But the oxygen must also travel to the muscles, and that is the job of the heart. So the two organs work as a team.'],
  ['write', 3, 'Smoke can damage the tiny air sacs in the lungs. How would this change the way a person feels when climbing stairs? Use what you know about the lungs, the heart and the muscles.',
    ['What happens in the air sacs?', 'What will the blood carry less of?', 'What will the muscles and the heart do?'],
    ['Says that less oxygen gets into the blood', 'Says that the muscles get too little oxygen', 'Tells what the person feels, such as getting tired or out of breath, or a faster heartbeat'],
    'One good answer: With damaged air sacs, less oxygen can go into the blood. When the person climbs stairs, the muscles need more oxygen than they get. So the person gets tired and out of breath quickly. The heart has to beat faster to bring enough oxygen.\n\nWhy: The organs depend on each other. If one of them does not work well, the others have to work harder.']]);

// ===== Solar system and galaxies =====
set('SC.5.E.5.1', 'es', 'p5light', 'Old Light', [
  'Nothing is faster than light. But space is so big that even light needs time to get to us. When we see the Sun, we see light that left it more than eight minutes ago.',
  'Our Sun is one of the billions of stars in the Milky Way galaxy. The Andromeda galaxy is another huge group of stars. On a very dark night, it looks like a small, faint cloud.'],
  tbl(['Object', 'Its light needs'], [['The Moon', '1.3 seconds'], ['The Sun', '8.3 minutes'], ['The nearest star after the Sun', '4.2 years'], ['The Andromeda galaxy', '2.5 million years']], 'Time for the light to get to Earth'), [
  ['mc', 2, 'What does a LONGER time in the table tell you?', ['The object is farther away.', 'The object is much hotter.', 'The object is much older.', 'The object moves faster.'],
    'Light always travels at the same speed through space. | So if it needs more time, it has a longer way to go. | The Moon is the closest, and the Andromeda galaxy is by far the farthest.'],
  ['mc', 4, 'A student is 10 years old. The student looks at the nearest star after the Sun. How old was the student when this light LEFT the star?', ['About 6 years old', 'About 4 years old', 'About 10 years old', 'About 14 years old'],
    'How long was the light on its way? | It needed 4.2 years. | 10 − 4.2 = 5.8, so the student was almost 6 years old. We see the star as it was then, and not as it is today.'],
  ['ebsr', 4, 'The Sun looks much bigger and brighter than the nearest star after it. What is the best reason?', ['The Sun is much closer to us.', 'The Sun is the biggest star of all.', 'The Sun is the only star that gives light.', 'The Sun is a planet and not a star.'],
    ['Which data support your answer?', ['8.3 minutes and 4.2 years', '1.3 seconds and 8.3 minutes', '4.2 years and 2.5 million years', '1.3 seconds and 2.5 million years']],
    'Think of a flashlight close to you and one on a far hill. | The close one looks brighter, even if both are alike. | Light from the Sun needs only minutes, but light from the nearest other star needs years. The Sun is a star of middle size.'],
  ['drag', 3, 'Put these in order from the SMALLEST to the LARGEST.', ['The Milky Way galaxy', 'Earth', 'The solar system', 'The Sun'], ['Smallest', 'Second', 'Third', 'Largest'], [3, 0, 2, 1],
    'Which one is a part of which? | Earth is much smaller than the Sun. The Sun and its planets make up the solar system. | The solar system is only a tiny part of the Milky Way, so the galaxy is the largest.'],
  ['write', 4, 'A writer says, "When you look at the night sky, you look into the past." Explain what this means. Use two objects from the table.',
    ['What do our eyes catch when we see a star?', 'When did this light begin its trip?', 'Which two examples show it well?'],
    ['Explains that light needs time to get to us', 'Uses two objects with their times', 'Says that we see an object as it was when the light left it'],
    'One good answer: We see a star when its light gets into our eyes, but this light has traveled for a long time. The light from the nearest star after the Sun left it 4.2 years ago, so we see how it looked then. The light of the Andromeda galaxy is 2.5 million years old. If something changed there today, nobody on Earth would see it for 2.5 million years.\n\nWhy: Light is fast, but the distances in space are so large that its trip takes years.']]);

// ===== Minerals and rocks =====
set('SC.4.E.6.2', 'es', 'p5gold', 'Is It Gold?', [
  'Mateo finds three shiny yellow stones in his uncle\'s collection. All three look like gold. He wants to find out what they are, so he does three tests.',
  'A book says that real gold leaves a yellow streak. It is so soft that a copper coin scratches it, and it bends when a hammer hits it. Pyrite is called "fool\'s gold." It is hard enough to scratch glass. Another yellow mineral, chalcopyrite, is too soft to scratch glass. Both of these leave a greenish black streak.'],
  tbl(['Stone', 'Streak', 'Scratches glass?', 'Tap with a hammer'], [['1', 'greenish black', 'yes', 'breaks'], ['2', 'yellow', 'no', 'bends'], ['3', 'greenish black', 'no', 'breaks']], 'What Mateo found'), [
  ['drag', 2, 'Match each stone to the mineral.', ['Stone 1', 'Stone 2', 'Stone 3'], ['Pyrite', 'Gold', 'Chalcopyrite'], [0, 1, 2],
    'Which stone has a yellow streak and bends? | Stone 2 does, so it is gold. Stones 1 and 3 have a greenish black streak. | Stone 1 scratches glass, so it is pyrite. Stone 3 does not, so it is chalcopyrite.'],
  ['mc', 3, 'Which test ALONE is enough to tell Stone 1 from Stone 3?', ['The glass test', 'The streak test', 'The hammer test', 'The color of the stone'],
    'Compare rows 1 and 3. Where are they different? | The streak, the hammer test and the color are the same for both. | Only the glass test gives two different results, yes and no.'],
  ['mc', 3, 'Why is COLOR alone not a good way to find out which mineral it is?', ['Different minerals can have the same color.', 'Minerals lose their color when it gets dark.', 'Color can be seen only through a microscope.', 'Each mineral has a color that nobody knows.'],
    'What did all three stones look like at the beginning? | They were all shiny and yellow, but they are three different minerals. | So color can fool you. Streak and hardness tell you more.'],
  ['ebsr', 4, 'A shop sells a "pure gold" necklace. Which safe test should an expert do first to check if it is gold?', ['Rub a hidden spot on a rough white tile.', 'Hit the necklace with a heavy hammer.', 'Look at its color in the bright sunlight.', 'Drop the necklace from a tall building.'],
    ['Which result would show that it is pyrite or chalcopyrite and NOT gold?', ['A greenish black streak', 'A yellow streak', 'A yellow, shiny color', 'A spot that bends a little']],
    'Which test does almost no harm and tells gold apart from both of the other minerals? | The streak test does. A hammer would ruin the necklace, and color can fool you. | Gold leaves a yellow streak. A greenish black one means that it is another mineral.'],
  ['write', 3, 'Long ago, some miners filled their bags with "fool\'s gold." Write three rules that would help a miner find out what is in the bag. Use Mateo\'s results.',
    ['What do gold and pyrite have in common?', 'Which tests give different results?', 'What should the miner see if it is gold?'],
    ['Gives rules that use tests and not only color', 'Uses results from the table', 'Tells what the result means'],
    'One good answer: Rule 1: Do not trust the color, because all three stones were yellow. Rule 2: Rub the stone on a rough white tile. Gold leaves a yellow streak, and pyrite leaves a greenish black one. Rule 3: Tap a small piece with a hammer. Gold bends, but pyrite breaks.\n\nWhy: Each mineral has its own set of properties. Several tests together are safer than one.']]);

// ===== States of matter =====
set('SC.5.P.8.1', 'me', 'p5ice', 'From Ice to Steam', [
  'A teacher heats a pot with 500 grams of crushed ice from the freezer. The heat stays the same the whole time. The class reads the thermometer and writes down what is in the pot.',
  'The teacher asks, "Does the temperature go up all the time?"'],
  tbl(['Time', 'Temperature', 'In the pot'], [['0 minutes', '−18°C', 'ice'], ['1 minute', '0°C', 'ice and water'], ['5 minutes', '0°C', 'ice and water'], ['9 minutes', '0°C', 'the last ice melts'], ['15 minutes', '60°C', 'water'], ['19 minutes', '100°C', 'boiling water'], ['24 minutes', '100°C', 'boiling water']], 'Heating the pot'), [
  ['mc', 3, 'The heat was on the whole time. Why did the temperature stay at 0°C from 1 to 9 minutes?', ['The heat was used to melt the ice.', 'The heat was going around the pot.', 'The thermometer stopped working.', 'Ice cannot take in any heat at all.'],
    'What was happening in the pot during this time? | Ice was turning into water. | Changing a solid to a liquid takes energy. While there is still ice, the heat melts it and does not make the water warmer.'],
  ['mc', 2, 'What was in the pot at 12 minutes?', ['Only liquid water', 'Only solid ice', 'Ice and liquid water', 'Boiling water'],
    'Find 12 minutes between two rows of the table. | The last ice melted at 9 minutes, and the water began to boil at about 19 minutes. | So between them, there was only liquid water, and it was getting warmer.'],
  ['ebsr', 4, 'The class weighs the water right after the last ice has melted. No steam has left the pot. What is its mass?', ['500 grams', 'Less than 500 grams', 'More than 500 grams', '0 grams'],
    ['Why?', ['Melting changes the state, but no matter comes or goes.', 'Ice is heavier than water, so some mass gets lost.', 'Water is heavier than ice, so it gains some mass.', 'The heat adds mass to the water as it warms up.']],
    'Did anything leave the pot or come into it? | No. The ice only changed into water. | The amount of matter stays the same, so 500 grams of ice make 500 grams of water.'],
  ['mc', 4, 'The class does the test again with 1,000 grams of ice and the SAME heat. What will most likely be different?', ['The ice will need more time to melt.', 'The ice will melt at a higher temperature.', 'The water will boil at 200°C and not at 100°C.', 'The ice will melt without taking in any heat.'],
    'What changes with more ice, and what is a property of water? | More ice needs more energy to melt, so it takes longer. | The melting point and the boiling point do not depend on the amount. They stay at 0°C and 100°C.'],
  ['write', 3, 'A cook says, "If the water boils harder, it gets hotter, and the noodles are done sooner." Is this right? Use the table to explain.',
    ['What was the temperature at 19 minutes and at 24 minutes?', 'Where does the extra heat go?', 'What does this mean for the noodles?'],
    ['Says that boiling water does not get hotter', 'Uses the data 100°C at 19 and at 24 minutes', 'Explains that the extra heat turns water into gas'],
    'One good answer: The cook is not right. The water was at 100°C after 19 minutes, and it was still at 100°C after 24 minutes, even though the heat was on. The extra heat turns more water into a gas, but it does not make the water hotter. So the noodles need the same time, and the cook can turn the heat down a little.\n\nWhy: While water boils, energy goes into the change from liquid to gas.']]);

// ===== Classifying animals and plants =====
set('S5L1a', 'oe', 'p5mystery', 'The Animal That Fits Nowhere', [
  'About 200 years ago, scientists in England got the skin of an animal from Australia. It had a bill like a duck, fur like an otter and webbed feet. Some of them thought that it was a joke.',
  'Today we know that this animal, the platypus, is real. The table compares it with four other animals. Mammals are animals with a backbone that have hair or fur and feed their young with milk.'],
  tbl(['Animal', 'Back\u00ADbone', 'Covering', 'Eggs', 'Milk'], [['Duck', 'yes', 'feathers', 'yes', 'no'], ['Otter', 'yes', 'fur', 'no', 'yes'], ['Turtle', 'yes', 'scales', 'yes', 'no'], ['Crab', 'no', 'hard shell', 'yes', 'no'], ['Platypus', 'yes', 'fur', 'yes', 'yes']], 'Five animals'), [
  ['mc', 3, 'To which group does the platypus belong?', ['Mammals', 'Birds', 'Reptiles', 'Amphibians'],
    'Check the platypus against the meaning of "mammal" in the text. | It has a backbone, it has fur, and it feeds its young with milk. | So it is a mammal, even though it lays eggs. Nearly all other mammals do not.'],
  ['mc', 3, 'Which feature is NOT enough to say that an animal is a bird?', ['It lays eggs.', 'It has feathers.', 'It has feathers and wings.', 'It has feathers and a bill.'],
    'Look for a feature in the table that many different animals share. | The duck, the turtle, the crab and the platypus all lay eggs. | They belong to four different groups. But only birds have feathers.'],
  ['ebsr', 3, 'Which animal in the table is an INVERTEBRATE?', ['The crab', 'The turtle', 'The duck', 'The otter'],
    ['Which fact tells you so?', ['It has no backbone.', 'It has a hard shell.', 'It lays eggs.', 'It does not make milk.']],
    'Invertebrate means that something is missing in the body. What is it? | It is the backbone. Look for "no" in that column. | Only the crab has no backbone. The turtle has a shell, too, but it has a backbone inside.'],
  ['mc', 4, 'Explorers find a new animal. It has a backbone, dry scales and lungs, and it lays eggs on land. Which animal in the table is most like it?', ['The turtle', 'The duck', 'The crab', 'The platypus'],
    'Which animal in the table has scales? | The turtle has a backbone and scales, and it lays eggs. | So the new animal is most likely a reptile, too. Birds have feathers, and mammals have hair or fur.'],
  ['write', 4, 'Some people wanted to put the platypus into the group of birds. Write to them and explain which group is right. Use at least two facts from the table.',
    ['What does the platypus share with a duck?', 'What does it share with an otter?', 'Which features count for the group?'],
    ['Says that the platypus is a mammal', 'Uses the fur and the milk', 'Explains why the bill or the eggs are not enough'],
    'One good answer: The platypus is a mammal and not a bird. It has a bill and lays eggs like a duck, but turtles and crabs lay eggs, too, and they are not birds. All birds have feathers, and the platypus has none. It has fur, and it feeds its young with milk, like the otter.\n\nWhy: Scientists look at several features together. Fur and milk are the ones that all mammals share.']]);

// ===== Plant and animal cells =====
set('S5L3a', 'oe', 'p5slides', 'The Mixed-Up Slides', [
  'Kayla has looked at four samples under a microscope: skin from an onion, a green leaf, the inside of her own cheek and the skin of a frog. But the names have fallen off the slides.',
  'She looks at each slide again and writes down which parts she can see in the cells.'],
  tbl(['Slide', 'Cell wall', 'Nucleus', 'Chloroplasts'], [['1', 'yes', 'yes', 'none'], ['2', 'no', 'yes', 'none'], ['3', 'yes', 'yes', 'many'], ['4', 'no', 'yes', 'none']], 'What Kayla sees'), [
  ['mc', 2, 'Which slides show PLANT cells?', ['Slides 1 and 3', 'Slides 2 and 4', 'Slides 1 and 2', 'Slides 3 and 4'],
    'Which part do plant cells have that animal cells do not have? | Plant cells have a stiff cell wall around them. | Slides 1 and 3 have a cell wall, so they come from the onion and the leaf.'],
  ['ebsr', 4, 'Slide 1 shows a plant, but it has no chloroplasts. Which sample is it?', ['The skin of the onion', 'The green leaf', 'The inside of the cheek', 'The skin of the frog'],
    ['Why does this make sense?', ['An onion grows under the ground, where it gets no light.', 'An onion is an animal that is shaped like a plant.', 'An onion has only one large cell with no parts inside.', 'An onion loses all of its cell walls when it is cut.']],
    'What do chloroplasts do? | They use light to make food. They are green. | An onion grows in the dark soil, and its cells are not green. They store food that the green leaves have made. So not every plant cell has chloroplasts.'],
  ['mc', 3, 'Can Kayla tell from her table which of the two animal slides is the FROG?', ['No, because both show the same cell parts.', 'Yes, because only frogs have a nucleus.', 'Yes, because only frogs have a skin.', 'No, because frogs are not made of cells.'],
    'Compare the rows for Slides 2 and 4. | Both have a nucleus, and both have no cell wall and no chloroplasts. | These parts are the same in most animals, so the table is not enough. She needs another clue.'],
  ['mc', 3, 'Plants have no bones. Which part of the cell helps a stem to stand up?', ['The cell wall', 'The nucleus', 'The cell membrane', 'The chloroplasts'],
    'Which part is stiff? | The cell wall is. It is like the frame of a box. | Many stiff cells, one on top of the other, hold the stem up, like bricks in a wall.'],
  ['write', 3, 'A student says, "A cell without chloroplasts must be an animal cell." Is this right? Use Kayla\'s slides to explain.',
    ['Which slides have no chloroplasts?', 'Is one of them a plant?', 'Which part is a better sign?'],
    ['Says that this is not right', 'Uses Slide 1, a plant cell with no chloroplasts', 'Names the cell wall as a better sign'],
    'One good answer: This is not right. Slide 1 has no chloroplasts, but it has a cell wall, so it is a plant cell. It comes from the onion, which grows under the ground and does not need chloroplasts there. The cell wall is a better sign, because plant cells have one and animal cells do not.\n\nWhy: One example that does not fit is enough to show that a rule is wrong.']]);

// ===== Microorganisms =====
set('S5L4a', 'oe', 'p5yeast', 'Balloons and Yeast', [
  'Yeast is a living thing so small that you need a microscope to see it. Bakers use it to make bread rise. Yeast eats sugar and gives off a gas, carbon dioxide.',
  'A class puts the same amount of dry yeast into four bottles and adds water. Then the students pull a balloon over each bottle. After one hour, they measure the distance around each balloon. Before Bottle 4 was filled, its yeast was boiled for ten minutes.'],
  tbl(['Bottle', 'Water', 'Sugar', 'Around the balloon'], [['1', 'warm', 'yes', '24 cm'], ['2', 'warm', 'no', '3 cm'], ['3', 'ice cold', 'yes', '4 cm'], ['4', 'warm, yeast boiled', 'yes', '0 cm']], 'After one hour'), [
  ['mc', 3, 'Which two bottles show that yeast needs FOOD?', ['Bottles 1 and 2', 'Bottles 1 and 3', 'Bottles 2 and 3', 'Bottles 1 and 4'],
    'Only the sugar should be different. | Bottles 1 and 2 both have warm water. One has sugar, and the other has none. | With sugar, the balloon grew to 24 cm. Without it, it grew to only 3 cm.'],
  ['ebsr', 4, 'Why did the balloon on Bottle 4 stay empty?', ['Boiling killed the yeast, so it could not make gas.', 'Boiling used up the sugar, so there was no food.', 'The water was too cold for the yeast to wake up.', 'The balloon was too small to hold any of the gas.'],
    ['What does this show about yeast?', ['Yeast is alive, and too much heat kills it.', 'Yeast is a kind of sugar that melts in water.', 'Yeast makes gas only when it is ice cold.', 'Yeast is a gas that is trapped in a powder.']],
    'What is the only difference between Bottle 1 and Bottle 4? | The yeast in Bottle 4 was boiled. | It had sugar and warm water, but it made no gas. So the yeast had been alive before, and the heat killed it.'],
  ['mc', 4, 'The class puts Bottle 3 into warm water for one more hour. What will most likely happen?', ['The balloon will grow, because cold yeast is slow but not dead.', 'The balloon will stay the same, because the yeast has died.', 'The balloon will shrink, because warm air takes up less room.', 'The balloon will grow only if somebody adds boiled yeast to it.'],
    'Bottle 3 made a little gas. What does this tell you about the yeast? | It is still alive, but the cold slows it down. | In warm water it can work faster, so the balloon will grow. That is why cold food in a refrigerator spoils more slowly.'],
  ['mc', 3, 'How does yeast help to make bread soft?', ['Its gas makes many small bubbles in the dough.', 'Its sugar melts and makes the bread very wet.', 'It cuts the dough into very small pieces.', 'It keeps the dough cold while it is baked.'],
    'What does yeast give off when it eats sugar? | It gives off carbon dioxide, the same gas that filled the balloon. | In dough, the gas is trapped and makes bubbles, so the bread rises. The holes in a slice of bread are from these bubbles.'],
  ['write', 3, 'A baker has bread dough that does not rise. Name two things that could be wrong, and tell what to check. Use the results of the class.',
    ['What did Bottle 1 have that the others did not?', 'What happened with cold water? With boiled yeast?', 'What can the baker check?'],
    ['Names two causes that fit the data', 'Uses results from the table', 'Tells what the baker can check or change'],
    'One good answer: The dough could be too cold. With ice cold water, the balloon grew to only 4 cm. The baker can put the dough in a warm place. The water could also have been too hot and killed the yeast, because the boiled yeast made no gas. The baker can check the water with a thermometer and use new yeast.\n\nWhy: Yeast is a living thing. It needs food, water and the right temperature.']]);

// ===== Electromagnets =====
set('S5P3a', 'fme', 'p5coil', 'Build a Stronger Magnet', [
  'Sofia wraps a wire around a rod and connects the ends to a battery. Now the rod works as a magnet. She counts how many paper clips it can lift.',
  'She changes one thing at a time. She connects the battery for only a few seconds, so that the wire does not get hot.'],
  tbl(['Test', 'Rod', 'Turns of wire', 'Batteries', 'Clips'], [['1', 'iron', '10', '1', '4'], ['2', 'iron', '20', '1', '8'], ['3', 'iron', '30', '1', '12'], ['4', 'iron', '20', '2', '16'], ['5', 'wood', '20', '1', '0']], 'Paper clips lifted'), [
  ['mc', 2, 'Which tests show what more TURNS of wire do?', ['Tests 1, 2 and 3', 'Tests 2 and 4', 'Tests 2 and 5', 'Tests 3 and 4'],
    'Look for tests in which only the number of turns changes. | Tests 1, 2 and 3 all have an iron rod and one battery. The turns go from 10 to 20 to 30. | The clips go from 4 to 8 to 12, so more turns make a stronger magnet.'],
  ['mc', 4, 'The pattern goes on. How many clips will an iron rod with 30 turns and TWO batteries lift?', ['24', '12', '18', '36'],
    'What did the second battery do in Test 4? Compare it with Test 2. | The clips went from 8 to 16, so they doubled. | With 30 turns and one battery, it was 12. Twice 12 is 24.'],
  ['ebsr', 4, 'What does Test 5 show about the ROD?', ['An iron rod makes the magnet much stronger than a wooden one.', 'A wooden rod makes the magnet much stronger than an iron one.', 'The material of the rod makes no difference at all to the magnet.', 'A wooden rod works only when there are more than 100 turns.'],
    ['With which test must you compare Test 5?', ['Test 2', 'Test 1', 'Test 3', 'Test 4']],
    'Which test is like Test 5 in everything but the rod? | Test 2 also has 20 turns and one battery. | The iron rod lifted 8 clips, and the wooden one lifted none. So the iron makes the difference.'],
  ['mc', 3, 'A crane with an electromagnet picks up old cars. Why is it better here than a permanent magnet?', ['It lets go of the car when the current is turned off.', 'It can also pick up cars made only of wood and glass.', 'It needs no electricity while it is lifting the car.', 'It never gets warm, no matter how long it is used.'],
    'The crane has to pick up the car. What does it have to do after that? | It has to drop it. A permanent magnet would hold on to it. | An electromagnet stops when the current stops, so the worker can turn it off.'],
  ['write', 3, 'Sofia wants to lift 20 clips with only ONE battery. Tell her what to build, and use the pattern in the data.',
    ['Which rod is best?', 'How many clips are there for 10 turns?', 'How many turns make 20 clips?'],
    ['Chooses an iron rod', 'Finds about 50 turns with the pattern', 'Explains the pattern (4 more clips for 10 more turns)'],
    'One good answer: Sofia should use the iron rod and wrap 50 turns of wire around it. With one battery, 10 turns lift 4 clips, 20 turns lift 8, and 30 turns lift 12. So 10 more turns lift 4 more clips. 40 turns should lift 16, and 50 turns should lift 20.\n\nWhy: Each turn of wire adds to the magnet, and the iron rod makes it stronger. A real test could be a little lower, so she should try it.']]);
}
