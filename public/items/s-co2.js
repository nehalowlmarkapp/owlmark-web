/* Colorado CMAS Science, grades 5 and 8: more mini clusters.
   Like items/s5-co.js and items/s8-co.js, these are NOT in the shared banks. They reach only the Colorado tests.

   WHY: a check of four tests in a row (2026-12-30) showed that a third Colorado test used the same mini clusters again.
   Grade 8 needs four mini clusters a test (two of them life science) and had seven; grade 5 needs two and had four.
   This file adds five for grade 8 and two for grade 5, and two Colorado written answers for "Two Wet Powders".
   Shape of a mini cluster: a short account with a table, two one-point questions and two written answers of 2 points.

   Every storyline and question is Owlmark's own. The class results, the trail and the two prairie dog towns are made up for
   practice. No state or vendor question was copied.

   FACTS CHECKED (read 2026-12-30):
   - National Library of Medicine, "Your lungs and exercise" (about 15 breaths a minute at rest and 40 to 60 during exercise;
     working muscles use more oxygen and make more carbon dioxide) https://pmc.ncbi.nlm.nih.gov/articles/PMC4818249/
   - OpenStax, Concepts of Biology, 8.1 (Mendel: all plants of the first generation had violet flowers; in the next one 705
     were violet and 224 white; violet is dominant, white is recessive)
     https://openstax.org/books/concepts-biology/pages/8-1-mendels-experiments
   - National Park Service, "Black-footed Ferret: Rebounding in the Badlands" (about 90% of the diet is prairie dogs; ferrets
     live in prairie dog burrows; one eats about 100 a year; plague is carried by fleas, and crews dust the holes)
     https://www.nps.gov/articles/000/black-footed-ferret-badl.htm
   - National Park Service, "Great Sand Dunes System" (the wind blows from the southwest and, in storms, from the northeast;
     creeks pick up sand at the edge of the dunes and carry it back toward the valley; this recycling helps to make the
     dunes tall; grasses hold the sand of the sand sheet) https://www.nps.gov/grsa/learn/nature/sand_system.htm
   - Kinetic energy worked out by Owlmark with one half times mass times speed squared. */
{
const A = code => ({ 'FL-BEST': code, TEKS: code });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const one = (id, cat, code, psg, o) => ({ id, cat, psg, pe: code, nat: true, align: A(code), diff: 2, co: 'mini', ...o });
const mc = (id, cat, code, psg, stem, choices, why) => one(id, cat, code, psg, { type: 'mc', stem, choices, answer: 0, why });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => one(id, cat, code, psg, { type: 'drop', stem, text, opts, answer, why });
const multi = (id, cat, code, psg, stem, choices, answer, why) => one(id, cat, code, psg, { type: 'multi', stem, choices, answer, why });
const cr = (id, cat, code, psg, stem, plan, rubric, model, co = 'mini') => ({ id, cat, psg, type: 'write', scr: true, points: 2, nat: true, pe: code, align: A(code), stem, plan, rubric, model, len: 'Write two or three sentences.', diff: 3, co });
const P = 'ps', L = 'ls', E = 'es', M = 'me', ES = 'es';

Object.assign(window.OWL_BANK.S8.passages, {
  co8stairs: { title: 'Up the Stairs', paras: [
    'Your muscles are always at work, and they work much harder when you climb stairs. Muscle cells use oxygen and food to release energy, and they make carbon dioxide as waste.',
    'A student measures her pulse and counts her breaths. She does it while she sits still, right after two minutes of climbing stairs, and again after she has rested for five minutes.',
    'The table shows her results.'],
    fig: tbl(['When', 'Heartbeats in one minute', 'Breaths in one minute'], [['Sitting still', '76', '15'], ['Right after the stairs', '142', '41'], ['After five minutes of rest', '84', '17']], 'One student, three measurements') },
  co8peas: { title: 'The Color That Came Back', paras: [
    'In the 1800s Gregor Mendel studied how traits pass from parents to offspring. He grew thousands of pea plants. Some plants came from families that always had violet flowers. Others came from families that always had white flowers.',
    'First he crossed violet plants with white plants. Every one of the offspring had violet flowers. Then he let these offspring make seeds by themselves and planted the seeds. The table shows what grew.',
    'In a pea plant, each trait depends on two copies of a gene, one from each parent. Call the violet form V and the white form v.'],
    fig: tbl(['Generation', 'Violet flowers', 'White flowers'], [['Parents', 'One group', 'One group'], ['Their offspring', 'All of the plants', 'None'], ['The next generation', '705 plants', '224 plants']], 'Flower color in three generations') },
  co8ferret: { title: 'The Ferret and the Prairie Dog Town', paras: [
    'Black-footed ferrets are among the rarest mammals in North America. About 90 percent of what they eat is prairie dogs. They also live in old prairie dog burrows, where they raise their young and hide from other animals.',
    'Plague is a disease that fleas carry. It can kill nearly all of the prairie dogs in a town. In some places workers put a powder into the burrows that kills the fleas.',
    'The table follows two made-up prairie dog towns. Plague came to both areas in Year 2. Workers had treated the burrows at Town B but not those at Town A.'],
    fig: tbl(['', 'Year 1', 'Year 2', 'Year 3'], [['Town A (not treated): prairie dogs', '2,000', '150', '60'], ['Town A: ferrets', '14', '5', '0'], ['Town B (treated): prairie dogs', '1,900', '1,700', '1,800'], ['Town B: ferrets', '13', '12', '14']], 'Two prairie dog towns') },
  co8cart: { title: 'The Cart and the Clay', paras: [
    'A class rolls a cart into a block of soft clay. The cart stops in the clay and leaves a dent. A motion sensor measures the speed of the cart just before it hits.',
    'The students want to know how the kinetic energy of the cart depends on its mass and on its speed. They change the mass by putting metal bars on the cart. They use the sensor data to work out the kinetic energy in joules. The dent shows how much energy went into the clay.',
    'The table shows five trials.'],
    fig: tbl(['Trial', 'Mass of the cart', 'Speed', 'Kinetic energy'], [['1', '2 kilograms', '1 meter per second', '1 joule'], ['2', '4 kilograms', '1 meter per second', '2 joules'], ['3', '6 kilograms', '1 meter per second', '3 joules'], ['4', '2 kilograms', '2 meters per second', '4 joules'], ['5', '2 kilograms', '3 meters per second', '9 joules']], 'Five trials with one cart') },
  co8dunes: { title: 'Dunes That Stay Put', paras: [
    'Great Sand Dunes National Park is in southern Colorado, between a wide, flat valley and a wall of mountains. It has the tallest dunes in North America. The dunes change shape all the time, but the whole field of dunes stays in about the same place.',
    'Most of the time the wind blows from the southwest, across the valley toward the mountains. During storms, strong wind blows the other way, down from the mountains in the northeast. Creeks from the mountains flow along the edge of the dunes.',
    'The table shows how each part of the system moves sand.'],
    fig: tbl(['Part of the system', 'What it does to the sand'], [['Wind from the southwest', 'Carries sand from the valley toward the mountains'], ['Storm wind from the northeast', 'Pushes sand back toward the valley and piles the dunes up higher'], ['Creeks', 'Pick up sand at the edge of the dunes by the mountains and carry it back to the valley side'], ['Grass on the flat land near the dunes', 'Holds sand in place with its roots']], 'How sand moves at the Great Sand Dunes') }
});
Object.assign(window.OWL_BANK.S5.passages, {
  co5metal: { title: 'Which Metal Is It?', paras: [
    'A museum has four small bars. All of them are gray or silver, and the labels have fallen off. The museum knows that one is steel, one is aluminum, one is silver-colored plastic and one is wood with gray paint.',
    'A class helps to find out which is which. The students do three tests on each bar. They hold a magnet close to it. They use it to close a circuit with a battery and a small light bulb. They put one end in warm water and feel if the other end gets warm.',
    'The table shows the results. The students know that a magnet pulls on steel but not on aluminum.'],
    fig: tbl(['Bar', 'Does a magnet pull on it?', 'Does the bulb light up?', 'Does the other end get warm?'], [['1', 'No', 'Yes', 'Yes'], ['2', 'No', 'No', 'No'], ['3', 'Yes', 'Yes', 'Yes'], ['4', 'No', 'No', 'No']], 'Three tests on four bars') },
  co5trail: { title: 'The Trail That Washed Away', paras: [
    'A hiking trail goes straight up a steep hill in Colorado. Thousands of boots have worn away the grass. When it rains hard, water races down the bare trail and carries soil into a creek. Trout in the creek need clean water for their eggs.',
    'A group of students and rangers tries three plans on three parts of the trail. Each part has the same length and the same slope. After one summer they measure how much soil has washed off each part.',
    'The table shows the results.'],
    fig: tbl(['Part of the trail', 'What was done', 'Soil lost in one summer'], [['1', 'Nothing', '90 kilograms'], ['2', 'Logs were set across the trail to slow the water', '35 kilograms'], ['3', 'Logs were set, and grass was planted along both sides', '12 kilograms']], 'Three parts of the trail') }
});

const C8 = [
  // ===== Up the Stairs (MS-LS1-3) =====
  mc('co8-201', L, 'MS-LS1-3', 'co8stairs', 'Why do the heart and the lungs both work faster during the climb?',
    ['Working muscles need more oxygen and make more carbon dioxide.', 'The lungs need to cool the air down before it leaves the body.', 'The heart makes the oxygen that the muscles need to work.', 'The stairs push more air into the lungs with each step.'],
    'Step 1: What do muscle cells use, and what do they make? Read the first paragraph.\nStep 2: They use oxygen and food, and they make carbon dioxide. During the climb they do more of both.\nStep 3: The lungs take in oxygen and get rid of carbon dioxide. The heart moves the blood that carries both gases. So both must work faster.\nWhy: Body systems work together to give cells what they need.'),
  drop('co8-202', L, 'MS-LS1-3', 'co8stairs', 'Complete the sentences.', 'During the climb the number of breaths went up by {0} in a minute. The extra oxygen moved from the lungs into the {1}, which carried it to the {2}.',
    [['24', '26', '66'], ['blood', 'stomach', 'bones'], ['lungs', 'muscles', 'skin']], ['26', 'blood', 'muscles'],
    'Step 1: Find the breaths for sitting still and for right after the stairs.\nStep 2: 41 − 15 = 26 more breaths in a minute.\nStep 3: In the lungs, oxygen moves into the blood. The heart pumps the blood to the muscles, which need the oxygen.\nWhy: The breathing system and the blood system are two parts of one path for oxygen.'),
  cr('co8-203', L, 'MS-LS1-3', 'co8stairs', 'A student says, "Only my legs climbed the stairs, so only my leg muscles were working harder." Use the data to explain why more than one body system was involved.',
    ['Which numbers in the table went up?', 'Which systems do these numbers belong to?'],
    ['Uses data for the heart and for the breathing (76 to 142 beats, and 15 to 41 breaths)', 'Explains how the two systems help the muscles (blood carries oxygen from the lungs, or takes carbon dioxide away)'],
    'One good answer: The heart went from 76 to 142 beats in a minute, and the breaths went from 15 to 41. So the heart and the lungs worked harder too. The lungs took in more oxygen, and the blood carried it to the leg muscles.\n\nWhy: A muscle cannot do extra work for long unless other systems bring it oxygen and food.'),
  cr('co8-204', L, 'MS-LS1-3', 'co8stairs', 'Predict the student\'s pulse and breathing after 15 minutes of rest. Explain your prediction with the data.',
    ['What were the numbers after five minutes of rest?', 'What were they before the climb?'],
    ['Predicts numbers close to the ones for sitting still (about 76 beats and 15 breaths)', 'Uses the data to explain: after five minutes they had already fallen to 84 and 17'],
    'One good answer: After 15 minutes the pulse will be about 76, and she will take about 15 breaths a minute. After only five minutes of rest they had already dropped to 84 and 17. The muscles no longer need extra oxygen, so the heart and lungs go back to normal.\n\nWhy: The body keeps its systems in balance. When the need is over, they slow down.'),
  // ===== The Color That Came Back (MS-LS3-2) =====
  mc('co8-205', L, 'MS-LS3-2', 'co8peas', 'Why did all of the plants in the first group of offspring have violet flowers?',
    ['Each had one V and one v, and V hides v.', 'Each had two copies of v from the white plants.', 'The gene for white flowers was destroyed.', 'White flowers turn violet in the sun.'],
    'Step 1: One parent gave only V, and the other gave only v. What did each of the offspring get?\nStep 2: Each got one V and one v.\nStep 3: All of them had violet flowers. So the violet form must hide the white form when both are there.\nWhy: The form that shows is called dominant. The form that is hidden is called recessive.'),
  drop('co8-206', L, 'MS-LS3-2', 'co8peas', 'Complete the sentences.', 'A plant with white flowers must have the genes {0}. In the next generation about {1} of every 4 plants had white flowers. Their violet parents each had the genes {2}.',
    [['VV', 'Vv', 'vv'], ['1', '2', '3'], ['VV', 'Vv', 'vv']], ['vv', '1', 'Vv'],
    'Step 1: V hides v. So what must a plant have for white to show?\nStep 2: It must have no V at all: vv. Add the plants: 705 + 224 = 929. 224 is about one fourth of 929.\nStep 3: To give v to their offspring but look violet, the parents must each have Vv.\nWhy: When two Vv plants make seeds, the four pairs VV, Vv, vV and vv are equally likely. Only one of the four is white.'),
  cr('co8-207', L, 'MS-LS3-2', 'co8peas', 'White flowers were gone in one generation and came back in the next. Explain how this can happen.',
    ['What genes did the violet offspring have?', 'What did a white plant get from each parent?'],
    ['Says that the violet offspring still carried the white form (Vv)', 'Says that some plants in the next generation got v from both parents (vv), so white showed again'],
    'One good answer: The violet offspring had one V and one v. The white form was still there, but it was hidden. In the next generation some plants got a v from both sides, so they were vv and had white flowers.\n\nWhy: A gene can be passed on even when its trait does not show.'),
  cr('co8-208', L, 'MS-LS3-2', 'co8peas', 'A gardener crosses a white plant (vv) with a violet plant (Vv). She expects 40 offspring. About how many should have white flowers? Explain.',
    ['What can each parent give?', 'Which pairs can the offspring get?'],
    ['Says about 20 (or half)', 'Explains with genes: the white plant gives only v, and the violet plant gives V half of the time and v half of the time'],
    'One good answer: About 20 plants should have white flowers. The white parent can give only v. The violet parent gives V half of the time and v half of the time. So about half of the offspring will be Vv and violet, and half will be vv and white.\n\nWhy: A model of the genes tells what to expect. Real results can be a little higher or lower.'),
  // ===== The Ferret and the Prairie Dog Town (MS-LS2-4) =====
  mc('co8-209', L, 'MS-LS2-4', 'co8ferret', 'What do the data show best?',
    ['When the prairie dogs were lost, the ferrets were lost too.', 'Ferrets do better in a town that has few prairie dogs.', 'The powder killed most of the prairie dogs at Town B.', 'Plague came to the area of Town B but not to the area of Town A.'],
    'Step 1: For Town A, follow the prairie dogs and then the ferrets over the three years.\nStep 2: Prairie dogs: 2,000, 150, 60. Ferrets: 14, 5, 0. At Town B both stayed about the same.\nStep 3: So where the prairie dogs were lost, the ferrets were lost too.\nWhy: Prairie dogs are about 90 percent of a ferret\'s food, and their burrows are its home.'),
  multi('co8-210', L, 'MS-LS2-4', 'co8ferret', 'Select the TWO reasons why the ferrets at Town A disappeared.',
    ['They lost most of their food.', 'They could not find any water.', 'There were too many ferrets for the burrows.', 'Fewer prairie dogs were left to dig and keep up burrows.', 'The powder in the burrows made them sick.'], [0, 3],
    'Step 1: What two things does a ferret get from prairie dogs? Read the first paragraph.\nStep 2: It gets food and a place to live.\nStep 3: At Town A both were lost with the prairie dogs. No powder was used there, and the text says nothing about water.\nWhy: An animal that depends on one other species is in danger when that species is in trouble.'),
  cr('co8-211', L, 'MS-LS2-4', 'co8ferret', 'Did treating the burrows work? Use data from both towns to support your answer.',
    ['How did the prairie dogs change in each town?', 'Why is Town A needed for the comparison?'],
    ['Makes a claim: the treatment worked', 'Uses data from both towns (such as 1,700 prairie dogs at Town B and 150 at Town A in Year 2)'],
    'One good answer: Yes, it worked. When plague came in Year 2, the treated town still had 1,700 prairie dogs, but the other town had only 150. The ferrets at Town B went from 13 to 14 over the three years, and at Town A they went from 14 to 0.\n\nWhy: Town A shows what plague does when nobody treats the burrows. Without it we could not tell if the powder helped.'),
  cr('co8-212', L, 'MS-LS2-4', 'co8ferret', 'A ranger wants to bring 10 new ferrets to Town A in Year 4. Explain why this would not work yet, and tell what should happen first.',
    ['How many prairie dogs are left at Town A?', 'What do ferrets need from them?'],
    ['Says that only about 60 prairie dogs are left, far too few to feed the ferrets', 'Names a first step (treat the burrows for fleas, or bring back prairie dogs)'],
    'One good answer: It would not work yet, because only 60 prairie dogs are left at Town A. Ferrets eat mostly prairie dogs, so 10 ferrets would soon run out of food. First the burrows should be treated to kill the fleas, and the number of prairie dogs should grow again.\n\nWhy: To save one species, people often have to bring back the whole system that it lives in.'),
  // ===== The Cart and the Clay (MS-PS3-1) =====
  mc('co8-213', P, 'MS-PS3-1', 'co8cart', 'The mass stays the same and the speed doubles. What happens to the kinetic energy?',
    ['It becomes 4 times as large.', 'It becomes 2 times as large.', 'It stays the same.', 'It becomes 8 times as large.'],
    'Step 1: Find two trials with the same mass in which one speed is double the other.\nStep 2: Trials 1 and 4 both have 2 kilograms. The speeds are 1 and 2 meters per second.\nStep 3: The energy goes from 1 joule to 4 joules. That is 4 times as large.\nWhy: Kinetic energy depends on the speed multiplied by itself. 2 × 2 = 4.'),
  drop('co8-214', P, 'MS-PS3-1', 'co8cart', 'Complete the sentences.', 'Trials 1, 2 and 3 show how energy depends on {0}. On a graph these three points make a {1}. Trials 1, 4 and 5 show how energy depends on {2}. On a graph these three points make a {3}.',
    [['mass', 'speed'], ['straight line', 'curve that gets steeper'], ['mass', 'speed'], ['straight line', 'curve that gets steeper']], ['mass', 'straight line', 'speed', 'curve that gets steeper'],
    'Step 1: In each group of trials, find the thing that changes.\nStep 2: In Trials 1, 2 and 3 the mass goes 2, 4, 6 and the energy goes 1, 2, 3. Equal steps make a straight line.\nStep 3: In Trials 1, 4 and 5 the speed goes 1, 2, 3 and the energy goes 1, 4, 9. The steps grow, so the curve gets steeper.\nWhy: Energy grows evenly with mass, but it grows faster and faster with speed.'),
  cr('co8-215', P, 'MS-PS3-1', 'co8cart', 'Predict the kinetic energy of a 2-kilogram cart that moves at 4 meters per second. Use the pattern in the table to explain.',
    ['What are the energies at 1, 2 and 3 meters per second?', 'What is the pattern?'],
    ['Predicts 16 joules', 'Explains the pattern: 1, 4, 9 are 1 × 1, 2 × 2 and 3 × 3, so the next is 4 × 4'],
    'One good answer: The kinetic energy will be 16 joules. For the 2-kilogram cart the energy was 1, 4 and 9 joules at 1, 2 and 3 meters per second. Each number is the speed multiplied by itself, and 4 × 4 = 16.\n\nWhy: For this cart the pattern is easy to see, because half of 2 kilograms is 1.'),
  cr('co8-216', P, 'MS-PS3-1', 'co8cart', 'A city wants to make crashes on a street less harmful. Use the pattern in the data to explain why a lower speed limit helps so much.',
    ['What happens to the energy when the speed is cut in half?', 'What does the energy do in a crash?'],
    ['Uses the data: half of the speed means only one fourth of the energy (such as 4 joules and 1 joule)', 'Links less kinetic energy to less damage'],
    'One good answer: When the speed is cut from 2 to 1 meters per second, the energy drops from 4 joules to 1 joule. So half of the speed means only one fourth of the energy. In a crash this energy goes into bending and breaking things, so slower cars do much less damage.\n\nWhy: Speed matters more than mass, because its effect is multiplied by itself.'),
  // ===== Dunes That Stay Put (MS-ESS2-2) =====
  mc('co8-217', E, 'MS-ESS2-2', 'co8dunes', 'Why does the field of dunes stay in about the same place?',
    ['Winds from two sides and the creeks keep moving the sand back.', 'The sand is too heavy for the wind to move it at all.', 'The mountains keep every kind of wind away from the loose sand.', 'The creeks have washed all of the sand out of the valley.'],
    'Step 1: Look at the first three rows of the table. Which way does each part move the sand?\nStep 2: One wind moves it toward the mountains. The storm wind and the creeks bring it back toward the valley.\nStep 3: Sand keeps moving, but it moves both ways. So the field of dunes stays in about the same place.\nWhy: A place can look steady even while many small changes go on, as long as they balance.'),
  drop('co8-218', E, 'MS-ESS2-2', 'co8dunes', 'Complete the sentences.', 'A gust of wind that changes the top of a dune takes {0}. Building the whole field of tall dunes took {1}. Both changes are made by {2}.',
    [['a short time', 'thousands of years'], ['a few days', 'thousands of years'], ['wind and water that move sand', 'melted rock that cools']], ['a short time', 'thousands of years', 'wind and water that move sand'],
    'Step 1: Compare the size of the two changes.\nStep 2: One gust moves a little sand in a short time. A huge field of dunes needs a very large number of gusts, so it took thousands of years.\nStep 3: The same thing did both: wind and water that move sand.\nWhy: Small, slow changes add up to very large ones when there is enough time.'),
  cr('co8-219', E, 'MS-ESS2-2', 'co8dunes', 'Suppose the storm winds from the northeast stopped. Predict how the dunes would change over many years, and explain why.',
    ['What do the storm winds do now?', 'Which wind would be left?'],
    ['Predicts that the sand would move toward the mountains (or that the dunes would not be piled as high)', 'Explains that only the southwest wind would push the sand, with less to push it back'],
    'One good answer: The dunes would slowly move toward the mountains in the northeast. Now the storm winds push sand back and pile the dunes up higher. Without them, the wind from the southwest would keep carrying sand one way, and only the creeks would bring some back.\n\nWhy: When one part of a balanced system stops, the other parts can change the land.'),
  cr('co8-220', E, 'MS-ESS2-2', 'co8dunes', 'In a very dry year much of the grass near the dunes dies. Explain how this could change the land.',
    ['What do the roots of the grass do?', 'What could the wind do without them?'],
    ['Says that the roots hold the sand in place', 'Says that without them the wind could carry more sand away (or build new dunes)'],
    'One good answer: The roots of the grass hold the sand in place. If the grass dies, the wind can pick up more of that sand. More sand would blow toward the dunes, and new small dunes could form on the flat land.\n\nWhy: Living things can slow down the wind and water that shape the land.')
];
const C5 = [
  // ===== Two written answers for "Two Wet Powders" (items/s5-md6.js) =====
  cr('co5-401', M, '5-PS1-4', 'mdplaster', 'The thermometer in Cup 1 went up, but no one heated the cup. Explain what this tells about the plaster and the water.',
    ['How much did the temperature change in each cup?', 'What can a change like this be a sign of?'],
    ['Uses the data: 21 °C to 38 °C in Cup 1, and no change in Cup 2', 'Says that it is a sign that a new substance formed'],
    'One good answer: The plaster mix went from 21 °C to 38 °C, and the sand mix stayed at 21 °C. The heat came from the mix itself. That is a sign that the plaster and the water joined to make a new substance.\n\nWhy: Heat that comes from a mixture is one clue that its parts are becoming something new.', 'cl'),
  cr('co5-402', M, '5-PS1-4', 'mdplaster', 'A student wants to know if flour and water make a new substance. Plan a test like the one in the passage. Tell one result that would show that no new substance formed.',
    ['What would you mix, and what would you measure?', 'What would you look for after two days?'],
    ['Describes a fair test (mix flour and water, and check the temperature or the dried mix)', 'Names a result that fits "no new substance" (no change in temperature, or it can be crushed back into powder)'],
    'One good answer: I would mix flour with water in one cup and use a thermometer for 20 minutes. After two days I would look at the dry mix, crush it and add water again. If the temperature did not change and the dry mix could be crushed back into flour, it would show that no new substance formed.\n\nWhy: To find out if a substance is new, compare its properties before and after.', 'cl'),
  // ===== Which Metal Is It? (5-PS1-3) =====
  mc('co5-403', M, '5-PS1-3', 'co5metal', 'Which bar is made of aluminum?',
    ['Bar 1', 'Bar 2', 'Bar 3', 'Bar 4'],
    'Step 1: What do the students know about a magnet and the two metals? Read the last sentence.\nStep 2: The two metals let the bulb light up and carry heat to the other end. These are Bars 1 and 3.\nStep 3: A magnet pulls on steel but not on aluminum. It pulls on Bar 3, so that one is steel. Bar 1 is aluminum.\nWhy: One test is often not enough. Two properties together can tell materials apart.'),
  drop('co5-404', M, '5-PS1-3', 'co5metal', 'Complete the sentences.', 'The bulb lights up when electricity can go through the bar. So Bars {0} conduct electricity. The same two bars also conduct {1} well. The other two bars are the plastic and the {2}.',
    [['1 and 2', '1 and 3', '2 and 4'], ['heat', 'sound', 'water'], ['steel', 'wood', 'aluminum']], ['1 and 3', 'heat', 'wood'],
    'Step 1: Find the rows with "Yes" under the bulb.\nStep 2: Bars 1 and 3 made the bulb light up. Their other ends got warm too, so they conduct heat.\nStep 3: Bars 2 and 4 did neither. They are the plastic and the wood.\nWhy: Metals conduct both electricity and heat. Plastic and wood do not do this well.'),
  cr('co5-405', M, '5-PS1-3', 'co5metal', 'The class still cannot tell Bar 2 from Bar 4. Explain why, and describe one more test that could tell them apart.',
    ['What are the results for Bars 2 and 4?', 'How are plastic and wood different?'],
    ['Says that both bars have the same results in all three tests', 'Describes a test that would give different results (such as scratching off the paint, checking if it soaks up water, or bending it)'],
    'One good answer: Bars 2 and 4 have the same result in every test: no magnet, no light and no warm end. The class could leave both in water for an hour and find the mass before and after. Wood soaks up some water, but plastic does not.\n\nWhy: To tell two materials apart, you need a property that is different.'),
  cr('co5-406', M, '5-PS1-3', 'co5metal', 'A student says, "All four bars are gray, so color is a good way to sort them." Explain what is wrong, and name a better property to use.',
    ['Is the color different from bar to bar?', 'Which property gave different answers?'],
    ['Says that color does not help, because all of the bars look alike', 'Names a better property from the table and what it shows (such as the magnet, which finds the steel bar)'],
    'One good answer: Color does not help, because all four bars look gray or silver. A better property is how the bar acts near a magnet. Only Bar 3 is pulled, so we know that it is steel.\n\nWhy: Paint can change how something looks. It does not change what it is made of.'),
  // ===== The Trail That Washed Away (5-ESS3-1) =====
  mc('co5-407', ES, '5-ESS3-1', 'co5trail', 'Which plan protected the soil best?',
    ['Logs across the trail and grass along both sides', 'Logs across the trail', 'Doing nothing to the trail', 'All of the plans protected the soil equally well'],
    'Step 1: Which number is best here, a large one or a small one? Look at the last column.\nStep 2: Losing less soil is better. The amounts are 90, 35 and 12 kilograms.\nStep 3: The smallest is 12 kilograms, for Part 3. It had logs across the trail and grass along both sides.\nWhy: The logs slow the water, and the roots of the grass hold the soil.'),
  drop('co5-408', ES, '5-ESS3-1', 'co5trail', 'Complete the sentences.', 'With logs alone, the trail lost {0} kilograms less soil than with nothing done. When less soil is lost, the creek stays {1}. This helps the {2}.',
    [['35', '55', '78'], ['muddier', 'cleaner'], ['trout eggs', 'hiking boots', 'logs']], ['55', 'cleaner', 'trout eggs'],
    'Step 1: Compare Part 1 with Part 2.\nStep 2: 90 − 35 = 55 kilograms less.\nStep 3: The soil from the trail goes into the creek. With less soil the creek stays cleaner, and the trout need clean water for their eggs.\nWhy: What people do on the land can change the water below it.'),
  cr('co5-409', ES, '5-ESS3-1', 'co5trail', 'The whole trail is ten times as long as Part 1. Write a short message to the park that tells what to do with it. Use data from the table.',
    ['Which plan worked best?', 'How much less soil did it lose than Part 1?'],
    ['Asks the park to use logs and grass on the whole trail', 'Uses data (12 kilograms instead of 90)'],
    'One good answer: Please set logs across the whole trail and plant grass along both sides. In one summer the part with logs and grass lost only 12 kilograms of soil. The part with nothing lost 90 kilograms. This would keep a lot of mud out of the creek.\n\nWhy: Communities use what they learn from a small test to protect a larger place.'),
  cr('co5-410', ES, '5-ESS3-1', 'co5trail', 'Explain how hikers, soil, water and trout are connected in this place.',
    ['What do the boots do to the grass?', 'Where does the soil go when it rains?'],
    ['Says that boots wear away the grass, so rain washes soil off the trail', 'Says that the soil goes into the creek and harms the water that trout eggs need'],
    'One good answer: The boots of hikers wear away the grass that holds the soil. When it rains hard, the water carries the bare soil down into the creek. The creek gets muddy, and trout need clean water for their eggs.\n\nWhy: People, land, water and living things are parts of one system. A change in one part can reach the others.')
];
window.OWL_CO_SCI[8].push(...C8);
window.OWL_CO_SCI[5].push(...C5);
}
