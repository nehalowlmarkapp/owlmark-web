/* Grade 5 science: performance tasks in the design Massachusetts uses from spring 2027, and Technology/Engineering.
   Loaded after s5-fl.js.

   WHAT MASSACHUSETTS TESTS (read 2026-12-23): DESE "MCAS Grades 5 and 8 STE Revised Test Designs for 2027 and Beyond"
   (doe.mass.edu/mcas/tdd/ste-5-8-transition/ste-revised-test-design.docx): two sessions; the test is six performance
   tasks (five count); each task = an illustrated storyline about students making sense of a phenomenon, an interactive
   simulation, and 8 questions = 6 one-point selected-response questions, 1 two-point two-part question and 1
   constructed response worth 3 points (11 points). Reporting categories 25% each: Earth and Space Science, Life
   Science, Physical Science, Technology/Engineering. Also read: DESE "Instructional Guidelines 3rd-5th Grade"
   (Technology/Engineering: criteria and constraints, comparing solutions, properties of materials, prototypes,
   failure points, controlled tests, drawings that show how parts relate) and the released-item catalog for grade 5
   (format and level only).

   Each task below follows that shape. Since 2026-12-26 most tasks have a simulation (items/sci-sim.js; the SIMQ
   list at the end of this file): the child runs the planned trials and fills in the data table under the questions
   that use it. Every storyline, data set and question is Owlmark's own; the data are made up for practice.
   Science facts used are the ones already checked for s5.js, s5-fl.js and s6.js (see their headers).
   Flags: ma = Massachusetts reporting category (es, ls, ps, te); nat keeps these off the Texas test. */
{
const B = window.OWL_BANK.S5;
const A = code => ({ 'FL-BEST': code, TEKS: code });
const base = (id, cat, ma, code, psg) => ({ id, cat, ma, psg, nat: true, align: A(code) });
const mc = (id, cat, ma, code, psg, stem, choices, answer, why, x) => ({ ...base(id, cat, ma, code, psg), type: 'mc', stem, choices, answer, why, fixed: true, diff: 2, ...(x || {}) });
const multi = (id, cat, ma, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, ma, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, ma, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, ma, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, ma, code, psg, stem, tiles, bins, answer, why, x) => ({ ...base(id, cat, ma, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2, ...(x || {}) });
const two = (id, cat, ma, code, psg, P1, P2, why) => ({ ...base(id, cat, ma, code, psg), type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.', points: 2,
  parts: [{ type: 'mc', stem: P1[0], choices: P1[1], answer: P1[2] }, { type: 'mc', stem: P2[0], choices: P2[1], answer: P2[2] }], why, diff: 3 });
const write = (id, cat, ma, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, ma, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const F = 'fme', M = 'me', E = 'es', O = 'oe';

Object.assign(B.passages, {
  cooler: { title: 'Task: The Lunch Cooler', paras: [
    'A fifth-grade class eats lunch outside on field day. By noon the lunches are warm. The class decides to design a lunch cooler: a box that keeps lunches cold from 8:00 a.m. until noon.',
    'The class agrees on what the cooler must do. It must keep the inside below 10°C for four hours. It must hold 25 lunches. It must cost less than $20 to build, and two students must be able to carry it.',
    'Three teams each build a small test box from a different wall material. Each team puts the same bag of ice and the same thermometer inside, closes the lid and sets the box in the sun at 8:00 a.m. The inside of every box starts at 2°C. The data table is with the questions that use it. It shows the temperature inside each box at 10:00 and at noon, and what a full-size box of that material would cost.'] },
  gully: { title: 'Task: The Schoolyard Gully', paras: [
    'After a week of heavy rain, students notice a new channel cut into the bare hill behind their school. Soil from the hill has washed onto the sidewalk below. A grassy hill next to it has no channel at all.',
    'The students wonder why one hill washed away and the other did not. They build a model. They fill three trays with the same soil. They leave Tray 1 bare, cover Tray 2 with a layer of dead leaves, and use a tray of soil with grass growing in it for Tray 3. They tilt each tray at the same gentle angle and pour 1 liter of water over the top of each from the same watering can.',
    'They collect the water that runs off the bottom of each tray, let the soil settle, and measure the soil. The data table for the three trays is with the questions that use it.'] },
  radish: { title: 'Task: The Radish Jars', paras: [
    'A class grows radish plants in clear jars. One student asks, "Where does the stuff that makes up a plant come from? Does the plant eat the soil?"',
    'To find out, the class weighs dry soil and puts exactly 500 grams into each of four pots. They plant one radish seed in each pot. Pots A and B sit on a sunny windowsill. Pots C and D sit in a dark closet. All four pots get the same amount of water each day.',
    'After 30 days the students pull out the plants, dry them and measure their mass. They also dry the soil from each pot and measure it again. The data table for the four pots is with the questions that use it. Pot A is the first pot on the windowsill and Pot B is the second. Pot C is the first pot in the closet and Pot D is the second.'] },
  fizz: { title: 'Task: The Fizzing Bag', paras: [
    'A student drops a white tablet into a cup of water. The tablet fizzes and seems to disappear. She wonders whether the matter in the tablet is gone.',
    'Her group plans a test. They put 100 grams of water into a zip bag. They add a 5-gram tablet, quickly squeeze out the air and seal the bag. The bag sits on a balance the whole time. The tablet fizzes, bubbles form, and the bag puffs up like a pillow. The bag also feels cooler than before.',
    'The group repeats the test with warm water and with cold water and times how long the fizzing lasts. The data table for the three trials is with the questions that use it. "Mass before" is the mass of the bag, the water and the tablet together. The empty bag has a mass of 3 grams.'] },
  bumper: { title: 'Task: The Egg Car', paras: [
    'For a class challenge, each team must send a small cart down a ramp into a wall without cracking the raw egg that rides in it. Teams may add a bumper to the front of the cart, but the bumper must be shorter than 10 centimeters and the whole cart must have a mass of less than 400 grams.',
    'One team first studies the cart with no egg and no bumper. They release it from three heights on the ramp and measure its speed at the bottom. They also press a ball of clay onto the wall and measure how deep a dent the cart makes.',
    'Then the team builds three bumper prototypes and tests each one with an egg, releasing the cart from the 60-centimeter mark every time. Bumper 1 is made of craft sticks and is 6 centimeters long. With it the cart has a mass of 350 grams. Bumper 2 is a sponge 8 centimeters long, and the cart has a mass of 330 grams. Bumper 3 is a sponge 14 centimeters long, and the cart has a mass of 345 grams. The data table for the six tests is with the questions that use it.'] }
});

const NEW = [
  // ===== Task 1: The Lunch Cooler (Technology/Engineering) =====
  mc('s5-0300', F, 'te', '3.3-5-ETS1-2', 'cooler', 'Which of these is a constraint on the design of the lunch cooler?',
    ['It must keep lunches cold.', 'It must cost less than $20 to build.', 'It should be used on field day.', 'It was tested with a bag of ice.'], 1,
    'Step 1: A constraint is a limit the design must stay within, such as cost, size, time or materials.\nStep 2: Look for a limit in the second paragraph.\nStep 3: "Less than $20" limits what the class may spend.\nWhy: Criteria tell what a design must do. Constraints are the limits on the design.'),
  mc('s5-0301', F, 'te', '4.3-5-ETS1-3', 'cooler', 'Why did every team use the same bag of ice and the same kind of thermometer, and set the boxes in the same sunny place?',
    ['So the test would be finished faster', 'So the only thing that differed between the boxes was the wall material', 'So that every box would have the same result', 'So the boxes would cost the same'], 1,
    'Step 1: Ask what the teams wanted to find out: which wall material works best.\nStep 2: If the ice or the place were different too, they could not tell what caused a difference.\nStep 3: Keeping everything else the same makes the material the only variable.\nWhy: In a controlled test, one feature is changed and all the others are kept the same.'),
  mc('s5-0302', F, 'te', '3.3-5-ETS1-2', 'cooler', 'Based on the data table, which material best meets the criterion of keeping the inside below 10°C until noon?',
    ['Cardboard', 'Thin metal sheet', 'Foam board', 'None of the materials'], 2,
    'Step 1: Read the "Inside at noon" column of the data table.\nStep 2: Cardboard: 17°C. Metal: 24°C. Foam board: 7°C.\nStep 3: Only 7°C is below 10°C.\nWhy: A solution is judged by whether it meets the criteria, using test data.'),
  drop('s5-0303', M, 'te', '3.3-5-ETS1-2', 'cooler', 'Complete the explanation of the test results.', 'The metal box warmed the fastest because metal is a good {0} of heat. The foam board worked best because it is a good {1}.',
    [['conductor', 'insulator'], ['conductor', 'insulator']], ['conductor', 'insulator'],
    'Step 1: In the data table, compare how much each box warmed from 2°C at 8:00 to its temperature at noon.\nStep 2: Heat moved through the metal quickly, so metal conducts heat well.\nStep 3: Heat moved through the foam slowly, so foam insulates well.\nWhy: The properties of a material, such as how well it conducts heat, decide whether it fits a design.'),
  multi('s5-0304', F, 'te', '3.3-5-ETS1-2', 'cooler', 'A full-size foam board cooler is built. Select the TWO criteria or constraints that the test data show it meets.',
    ['It can be carried by two students.', 'It costs less than $20.', 'It holds 25 lunches.', 'It keeps the inside below 10°C for four hours.', 'It will last for many years.'], [1, 3],
    'Step 1: Use only what the data table shows.\nStep 2: The foam board box costs $12, which is less than $20. Its inside stayed at 7°C at noon, which is below 10°C.\nStep 3: The data table says nothing about carrying, the number of lunches or how long the box lasts.\nWhy: A claim that a design meets a criterion needs evidence from a test.'),
  mc('s5-0305', F, 'te', '5.3-5-ETS3-2', 'cooler', 'The class wants to show how the lid, the walls, the handles and the ice shelf of the cooler fit together. Which would be the best way to show this?',
    ['A list of the materials and their costs', 'A labeled drawing of the cooler with the lid open, showing each part', 'A graph of temperature over time', 'A paragraph about why lunches get warm'], 1,
    'Step 1: Ask what needs to be shown: where each part is and how the parts connect.\nStep 2: A list or a graph does not show positions.\nStep 3: A labeled drawing shows each part and how it relates to the others.\nWhy: Engineers use sketches and drawings to show how the parts of a product fit and work together.'),
  two('s5-0306', F, 'te', '4.3-5-ETS1-3', 'cooler',
    ['The full-size foam cooler is tested on a hot day. At noon the inside is 13°C. Students notice a gap between the lid and the walls. What is the most likely failure point?', ['The foam walls are too thick.', 'Warm air gets in through the gap around the lid.', 'The ice was too cold.', 'The cooler costs too much.'], 1],
    ['Which change to the design would best fix this problem?', ['Paint the cooler a brighter color.', 'Make the handles longer.', 'Add a soft strip around the edge of the lid so that it seals tightly.', 'Use thinner foam for the lid.'], 2],
    'Step 1: Find what is different from the small test box: there is a gap at the lid.\nStep 2: Warm air can flow in through a gap, carrying heat past the foam.\nStep 3: Sealing the gap blocks that path.\nWhy: Testing a prototype shows its failure points, and the design is improved by fixing them.'),
  write('s5-0307', F, 'te', '4.3-5-ETS1-3', 'cooler', 'One student says, "Thin metal is stronger than foam, so we should build the cooler from metal." Use the test data to explain whether metal is a good choice for the walls. Then describe one way the class could use metal in the design and still keep lunches cold.',
    ['What did the metal box do in the test?', 'Why did that happen?', 'How could metal be used along with another material?'],
    ['Uses the data: the metal box reached 24°C by noon (or warmed the fastest), so it does not meet the temperature criterion', 'Explains why: metal conducts heat well, so heat from outside moves in quickly', 'Gives a workable idea, such as a thin metal shell or corners for strength with foam inside as the insulator'],
    'One good answer: Metal alone is not a good choice. In the data table, the metal box was 24°C at noon, far above the 10°C limit, because metal is a good conductor and lets heat in quickly. The class could use a thin metal shell on the outside to make the cooler strong and line the inside with foam board, which is a good insulator.\n\nWhy: A design can combine materials so that each one does the job its properties fit.'),
  // ===== Task 2: The Schoolyard Gully (Earth and Space Science) =====
  mc('s5-0308', E, 'es', '5.10C', 'gully', 'Which process moved the soil from the bare hill onto the sidewalk?',
    ['Erosion by running water', 'Weathering by ice', 'Deposition by wind', 'Evaporation of rain'], 0,
    'Step 1: The soil ended up in a new place, so something carried it.\nStep 2: The channel formed after heavy rain, so water ran down the hill.\nStep 3: Moving material from one place to another is erosion.\nWhy: Erosion is the movement of rock and soil by water, wind, ice or gravity.'),
  mc('s5-0309', E, 'es', '5.10C', 'gully', 'In the model, what does the water poured from the watering can represent?',
    ['The soil on the hill', 'The sidewalk', 'Heavy rain falling on the hill', 'The roots of the grass'], 2,
    'Step 1: Match each part of the model to the real hill.\nStep 2: The trays of soil stand for the hills.\nStep 3: The water poured on top stands for the rain.\nWhy: Each part of a model represents a part of the real system.'),
  mc('s5-0310', E, 'es', '5-ESS2-1', 'gully', 'Which statement is supported by the data?',
    ['The tray with growing grass lost the least soil.', 'The tray with leaves lost the most soil.', 'All three trays lost the same amount of soil.', 'The bare tray lost the least soil.'], 0,
    'Step 1: Read the "Soil washed off" column of the data table.\nStep 2: Bare: 120 grams. Leaves: 35 grams. Grass: 10 grams.\nStep 3: 10 grams is the least.\nWhy: Plants help hold soil in place, so less of it is eroded.'),
  drag('s5-0311', E, 'es', '5-ESS2-1', 'gully', 'Drag each part of the investigation to the correct group.', ['Angle of the trays', 'Surface of the soil (bare, leaves or grass)', 'Amount of water poured', 'Kind of soil'],
    ['Kept the same in every tray', 'Changed on purpose'], [0, 1, 0, 0],
    'Step 1: Find the one thing the students made different between trays.\nStep 2: Only the surface was different: bare, leaves or grass. The Surface column of the data table shows this.\nStep 3: The angle, the water and the soil were the same for all three.\nWhy: A fair test changes one variable and controls the rest.'),
  mc('s5-0312', E, 'es', '5-ESS2-1', 'gully', 'Less water ran off the tray with growing grass than off the bare tray. What most likely happened to the rest of the water in the grass tray?',
    ['It was destroyed by the grass.', 'It soaked into the soil around the roots.', 'It turned into soil.', 'It flowed uphill.'], 1,
    'Step 1: In the data table, 800 mL ran off the bare tray but only 300 mL ran off the grass tray. Both trays got 1 liter, so the missing water must be somewhere.\nStep 2: Grass slows the water, which gives it time to sink in.\nStep 3: The water soaked into the soil instead of running off.\nWhy: Plants slow runoff, so more water soaks into the ground. This is the living part of Earth affecting water and land.'),
  mc('s5-0313', E, 'es', '5-ESS2-1', 'gully', 'This investigation shows interactions among parts of the Earth system. Which interaction explains why the grassy hill did not wash away?',
    ['Living things (the grass) hold the land (the soil) in place against moving water.', 'The air makes the soil heavier.', 'The water makes the grass grow instantly.', 'The soil pushes the rain back up.'], 0,
    'Step 1: Name the parts involved: grass, soil and rain.\nStep 2: Grass is a living thing, soil is land, and rain is water.\nStep 3: The roots hold the soil and the leaves slow the water.\nWhy: Earth\'s living things, land, water and air interact, and each affects the others.'),
  two('s5-0314', E, 'es', '5.10C', 'gully',
    ['The students tilt Tray 1 more steeply and pour 1 liter of water again. What will most likely happen?', ['Less soil will wash off.', 'The same amount of soil will wash off.', 'More soil will wash off.', 'No water will run off.'], 2],
    ['Which reason best supports the answer to Part A?', ['Water moves faster down a steeper slope and can carry more soil.', 'Steeper trays hold more water.', 'Soil is lighter on a steep slope.', 'Water soaks in better on a steep slope.'], 0],
    'Step 1: In the data table, Tray 1 lost 120 grams of soil at a gentle tilt. Think about water on a gentle slide and on a steep slide.\nStep 2: On the steeper slope the water moves faster.\nStep 3: Faster water has more energy and carries away more soil.\nWhy: The faster water flows, the more material it can erode.'),
  write('s5-0315', E, 'es', '5-ESS3-1', 'gully', 'The principal asks the class how to stop the bare hill from washing onto the sidewalk. Describe one solution, and use the data from the investigation to explain why it should work.',
    ['What could be put on the bare hill?', 'Which tray shows that this works?', 'Which numbers prove it?'],
    ['Gives a solution that covers or holds the soil, such as planting grass or other plants (or covering the soil with leaves or mulch)', 'Uses data from the table, such as 10 grams lost with grass (or 35 with leaves) compared with 120 grams from bare soil', 'Explains the reason: roots hold the soil, or plants slow the water so more soaks in'],
    'One good answer: The school should plant grass on the bare hill. In our model the tray with grass lost only 10 grams of soil, and the bare tray lost 120 grams. Grass roots hold the soil, and the grass slows the water so more of it soaks in and less runs off.\n\nWhy: People can protect land by using what they learn about how water, soil and plants interact.'),
  // ===== Task 3: The Radish Jars (Life Science) =====
  mc('s5-0316', O, 'ls', '5-LS1-1', 'radish', 'Which question is this investigation designed to answer?',
    ['Do radish plants grow faster than bean plants?', 'Does the matter in a growing plant come mainly from the soil?', 'How much water does a radish plant need each day?', 'What color are radish flowers?'], 1,
    'Step 1: Look at what the students measured: the mass of the plants and the mass of the soil, before and after.\nStep 2: Measuring the soil shows whether the plant took its matter from it.\nStep 3: That matches the student\'s question, "Does the plant eat the soil?"\nWhy: An investigation is planned so that its measurements can answer the question asked.'),
  mc('s5-0317', O, 'ls', '5-LS1-1', 'radish', 'The plant in Pot A gained 14 grams of dry mass. How much mass did the soil in Pot A lose?',
    ['14 grams', '1 gram', '499 grams', '0 grams'], 1,
    'Step 1: In the data table, find the dry soil at the end for Pot A. Every pot started with 500 grams of dry soil.\nStep 2: Start: 500 grams. End: 499 grams.\nStep 3: 500 − 499 = 1 gram.\nWhy: The soil lost far less mass than the plant gained, so the soil cannot be the main source of the matter in the plant.'),
  mc('s5-0318', O, 'ls', '5-LS1-1', 'radish', 'Which claim is best supported by the data from Pots A and B?',
    ['Plants get most of the matter they need to grow from the soil.', 'Plants get most of the matter they need to grow from air and water.', 'Plants do not need water.', 'Plants lose mass as they grow.'], 1,
    'Step 1: In the data table, compare the dry mass of each plant with the loss of its soil.\nStep 2: Each plant gained about 14 or 15 grams, and the soil lost only 1 gram.\nStep 3: The rest of the matter must have come from the other things the plant took in: air and water.\nWhy: Plants get the materials they need for growth chiefly from air and water.'),
  drop('s5-0319', O, 'ls', '5-PS3-1', 'radish', 'Complete the explanation of the results for the closet pots.', 'The plants in the closet got water and air but no {0}. Without it, they could not make {1}, so they gained almost no mass.',
    [['light', 'soil'], ['food', 'seeds']], ['light', 'food'],
    'Step 1: In the data table, the plants in Pots C and D have a dry mass of only 1 gram. Find what the closet pots were missing.\nStep 2: They had the same soil, water and air. They had no light.\nStep 3: Plants need the energy of sunlight to make food from air and water.\nWhy: The energy that plants use to make food comes from the Sun.'),
  multi('s5-0320', O, 'ls', '5-LS1-1', 'radish', 'Select the TWO parts of the plan that made this a fair test.',
    ['Every pot started with exactly 500 grams of dry soil.', 'Two pots were put in the closet.', 'The students were curious.', 'Every pot got the same amount of water each day.', 'The jars were clear.'], [0, 3],
    'Step 1: A fair test keeps everything the same except the thing being tested.\nStep 2: The thing tested was the place: sun or dark.\nStep 3: The same soil mass and the same water in every pot are controlled variables.\nWhy: Controlling variables lets you say what caused the result.'),
  mc('s5-0321', O, 'ls', '5-LS2-1', 'radish', 'A rabbit eats the radish plant from Pot B. Later, the rabbit dies and decomposers break down its body. Which statement describes what happens to the matter?',
    ['The matter is destroyed when the rabbit dies.', 'The matter moves from the plant to the rabbit and is later returned to the soil.', 'The matter moves from the rabbit to the Sun.', 'The matter stays in the plant.'], 1,
    'Step 1: Follow the matter step by step.\nStep 2: When the rabbit eats the plant, matter from the plant becomes part of the rabbit.\nStep 3: Decomposers break down the dead rabbit, and matter goes back into the soil.\nWhy: Matter cycles among plants, animals, decomposers and the environment. It is not destroyed.'),
  two('s5-0322', O, 'ls', '5-LS1-1', 'radish',
    ['A student says, "We used two pots in each place, but one pot in each place would have been enough." Why was using two pots in each place the better plan?', ['It used up more seeds.', 'It showed that the result happened more than once, so the result is more reliable.', 'It made the plants grow faster.', 'It kept the soil from drying.'], 1],
    ['Which data show this?', ['Pots A and B gave nearly the same result, and so did Pots C and D.', 'Pot A was on the windowsill.', 'All pots got water.', 'The soil was dry when it was weighed.'], 0],
    'Step 1: With one pot, a strange result could be an accident.\nStep 2: With two pots, the students can see whether the result repeats.\nStep 3: In the data table, the plants in A and B both gained about 14 to 15 grams, and the plants in C and D both gained 1 gram.\nWhy: Repeated trials that agree make evidence stronger.'),
  write('s5-0323', O, 'ls', '5-LS1-1', 'radish', 'At the start, a student asked, "Does the plant eat the soil?" Write an answer to her question. Use data from the data table as evidence, and say where most of the matter in the plant came from.',
    ['How much did the plants in the sun gain?', 'How much did their soil lose?', 'So where did the matter come from?'],
    ['States the claim: the plant does not get most of its matter from the soil', 'Gives evidence from the data table: plants in the sun gained about 14 to 15 grams while the soil lost only 1 gram', 'Says that most of the matter came from air and water (made into food using light)'],
    'One good answer: No, the plant does not eat the soil. The plants on the windowsill gained 14 and 15 grams, but their soil lost only 1 gram. So most of the matter in the plant came from air and water, which the plant used to make food with the energy of light.\n\nWhy: A scientific answer makes a claim, gives evidence and explains how the evidence supports the claim.'),
  // ===== Task 4: The Fizzing Bag (Physical Science) =====
  mc('s5-0324', M, 'ps', '5-PS1-4', 'fizz', 'Which observation is the best evidence that a new substance formed in the bag?',
    ['The water stayed in the bag.', 'Bubbles of gas formed and puffed up the bag.', 'The bag was sealed.', 'The tablet was white.'], 1,
    'Step 1: Look for something that was not there before the mixing.\nStep 2: At the start there were only water and a solid tablet.\nStep 3: A gas appeared. The gas has different properties from both.\nWhy: When mixing two substances produces a substance with new properties, such as a gas, a new substance has formed.'),
  mc('s5-0325', M, 'ps', '5-PS1-2', 'fizz', 'What does the mass data show?',
    ['The mass went down because the tablet disappeared.', 'The mass went up because gas was made.', 'The total mass stayed the same before and after the change.', 'The mass cannot be measured in a bag.'], 2,
    'Step 1: Compare the two mass columns of the data table for each trial.\nStep 2: Before: 108 grams. After: 108 grams, in all three trials.\nStep 3: The mass did not change.\nWhy: When matter changes, the total amount of matter is conserved, as long as nothing enters or leaves.'),
  mc('s5-0326', M, 'ps', '5-PS1-2', 'fizz', 'Why was it important to seal the bag before the fizzing began?',
    ['To keep the gas from escaping, so that all the matter was measured', 'To make the water colder', 'To stop the tablet from fizzing', 'To make the bag heavier'], 0,
    'Step 1: Ask what would happen to the gas in an open cup.\nStep 2: It would float away into the room and would not be on the balance.\nStep 3: Sealing the bag keeps all of the matter where it can be measured.\nWhy: To test whether matter is conserved, nothing can be allowed to enter or leave.'),
  mc('s5-0327', M, 'ps', '5-PS1-1', 'fizz', 'The tablet can no longer be seen after the fizzing stops. Which model best explains where its matter is?',
    ['The matter of the tablet no longer exists.', 'The matter is now in particles too small to see, in the water and in the gas.', 'The matter changed into energy and left the bag.', 'The matter is stuck to the outside of the bag.'], 1,
    'Step 1: Use the mass columns of the data table: the mass is still 108 grams after the fizzing.\nStep 2: So all the matter of the tablet is still inside the bag.\nStep 3: It cannot be seen because it is now in particles too small to see.\nWhy: Matter is made of particles too small to be seen, and it still exists when it cannot be seen.'),
  mc('s5-0328', M, 'ps', '5-PS1-4', 'fizz', 'How did the temperature of the water affect the fizzing?',
    ['The fizzing was fastest in the warmest water.', 'The fizzing was fastest in the coldest water.', 'Temperature made no difference.', 'The fizzing did not happen in warm water.'], 0,
    'Step 1: In the data table, match each water temperature with its fizzing time.\nStep 2: 40°C: 25 seconds. 20°C: 60 seconds. 5°C: 140 seconds.\nStep 3: The shortest time is in the warmest water.\nWhy: Many changes in matter happen faster at higher temperatures.'),
  drag('s5-0329', M, 'ps', '5-PS1-4', 'fizz', 'Drag each observation to what it is evidence of.', ['The mass was 108 grams before and after', 'A gas formed that was not there before', 'The bag felt cooler after the fizzing', 'The fizzing took 25 seconds in warm water and 140 seconds in cold water'],
    ['Matter is conserved', 'A new substance formed', 'Temperature affects how fast the change happens'], [0, 1, 1, 2],
    'Step 1: Take one observation at a time and ask what it tells you. The masses and the fizzing times are in the data table.\nStep 2: Equal mass before and after shows that matter is conserved.\nStep 3: A new gas and a change in temperature are signs of a new substance. The different times show the effect of water temperature.\nWhy: Each claim in science is tied to the observation that supports it.'),
  two('s5-0330', M, 'ps', '5-PS1-2', 'fizz',
    ['The group repeats Trial 1 in an open cup instead of a sealed bag. After the fizzing stops, what will the balance most likely show?', ['A mass greater than before', 'The same mass as before', 'A mass less than before', 'A mass of zero'], 2],
    ['Which statement explains this result?', ['Matter was destroyed in the open cup.', 'The gas left the cup, so its mass was no longer on the balance.', 'The water became lighter.', 'The tablet gained mass.'], 1],
    'Step 1: In the data table, Trial 1 has the same mass before and after because the bag was sealed. In an open cup the gas is free to leave.\nStep 2: The gas has mass. When it floats away, that mass is no longer on the balance.\nStep 3: The reading goes down, but the matter still exists in the air of the room.\nWhy: Matter is conserved. A lower reading in an open container means some matter left, not that it was destroyed.'),
  write('s5-0331', M, 'ps', '5-PS1-2', 'fizz', 'The student who started the investigation said, "The tablet disappeared, so its matter is gone." Use the data to explain why she is not correct. Then predict the mass after fizzing if a 10-gram tablet is added to 100 grams of water in the same 3-gram sealed bag.',
    ['What do the mass columns show?', 'Where is the matter of the tablet now?', 'Add the masses for the new test.'],
    ['Uses the data: the mass was 108 grams before and 108 grams after', 'Explains that the matter of the tablet is still in the bag, in the water and the gas, in particles too small to see', 'Predicts 113 grams (3 + 100 + 10)'],
    'One good answer: She is not correct, because the mass was 108 grams before the fizzing and 108 grams after. The matter of the tablet is still in the bag. It is in the water and in the gas, in particles too small to see. With a 10-gram tablet, the mass would be 3 + 100 + 10 = 113 grams before and after.\n\nWhy: The total mass of matter stays the same when substances are mixed or changed in a closed container.'),
  // ===== Task 5: The Egg Car (Physical Science and Technology/Engineering) =====
  mc('s5-0332', F, 'ps', '5.7B', 'bumper', 'What pattern do the first three tests show?',
    ['The higher the release point, the faster the cart moved and the deeper the dent.', 'The higher the release point, the slower the cart moved.', 'The dent was the same at every height.', 'The cart did not move from 20 centimeters.'], 0,
    'Step 1: Read the three tests with no bumper (Tests 1, 2 and 3) in the data table in order.\nStep 2: Speed goes slow, medium, fast. The dent goes 2, 5, then 9 millimeters.\nStep 3: Both increase as the height increases.\nWhy: A faster object has more energy, so it can cause a bigger change when it hits something.'),
  mc('s5-0333', F, 'ps', '5.7B', 'bumper', 'When the cart hits the clay on the wall, the cart stops and the clay is dented. What happened to the energy of motion of the cart?',
    ['It was destroyed.', 'It was transferred to the clay and the wall, changing the shape of the clay.', 'It went back up the ramp.', 'It stayed in the cart.'], 1,
    'Step 1: The cart had energy because it was moving.\nStep 2: After the hit, the cart is still and the clay has a new shape.\nStep 3: The energy passed from the cart to the clay and the wall.\nWhy: When objects collide, energy is transferred from one object to another.'),
  drop('s5-0334', F, 'ps', '5.7B', 'bumper', 'Complete the sentences.', 'A cart released from a higher point reaches the wall moving {0}. A cart that is moving faster has {1} energy to transfer when it hits the wall.',
    [['faster', 'slower'], ['less', 'more']], ['faster', 'more'],
    'Step 1: Use the data table: the release from 60 centimeters gave the fastest speed.\nStep 2: Higher release, faster cart.\nStep 3: The fastest cart made the deepest dent, so it had the most energy.\nWhy: The faster an object moves, the more energy it has.'),
  mc('s5-0335', F, 'ps', '5.7B', 'bumper', 'Why did the egg crack with the craft-stick bumper but not with the sponge bumpers?',
    ['The sponge squashes and takes in energy over a longer time, so less is passed to the egg at once.', 'The craft sticks made the cart slower.', 'The sponge made the ramp shorter.', 'The craft sticks were heavier than the egg.'], 0,
    'Step 1: In the data table, the egg cracked with Bumper 1 and did not crack with Bumpers 2 and 3. Compare the materials: craft sticks are stiff, and a sponge is soft and can be squeezed.\nStep 2: A stiff bumper stops the cart suddenly, so the egg takes a hard hit.\nStep 3: A soft bumper squashes, so the stop is gentler and the bumper takes in much of the energy.\nWhy: The properties of a material, such as flexibility, decide how well it protects in a collision.'),
  mc('s5-0336', F, 'te', '3.3-5-ETS1-2', 'bumper', 'Which bumper meets all the criteria and constraints of the challenge?',
    ['Bumper 1', 'Bumper 2', 'Bumper 3', 'Bumpers 2 and 3'], 1,
    'Step 1: List the rules: the egg must not crack, the bumper must be shorter than 10 centimeters, and the cart must be under 400 grams.\nStep 2: In the data table, the egg cracked with Bumper 1. Bumper 3 is 14 centimeters long, which is too long.\nStep 3: Bumper 2 is 8 centimeters, the cart is 330 grams, and the egg did not crack.\nWhy: A successful design must meet every criterion and stay within every constraint.'),
  multi('s5-0337', F, 'te', '4.3-5-ETS1-3', 'bumper', 'Select the TWO things the team did that made the bumper tests fair.',
    ['They released the cart from 60 centimeters every time.', 'They used a different ramp for each bumper.', 'They used an egg in every bumper test.', 'They changed the wall for each test.', 'They tested each bumper on a different day at a different height.'], [0, 2],
    'Step 1: The feature being tested is the bumper.\nStep 2: Everything else must stay the same.\nStep 3: The same release height and an egg in every test are controlled.\nWhy: When one feature of a prototype is tested, the other variables are controlled.'),
  two('s5-0338', F, 'te', '4.3-5-ETS1-3', 'bumper',
    ['The team wants to improve Bumper 1 instead of throwing it away. What was its failure point?', ['It was too long.', 'It made the cart too heavy.', 'It was too stiff to soften the hit.', 'It was the wrong color.'], 2],
    ['Which redesign best addresses that failure point and still follows the rules?', ['Add 10 more craft sticks.', 'Make the craft-stick bumper 15 centimeters long.', 'Add a layer of sponge in front of the craft sticks, keeping the bumper under 10 centimeters.', 'Remove the bumper.'], 2],
    'Step 1: Check Bumper 1 against the rules: 6 centimeters and 350 grams are fine, but the data table shows that the egg cracked.\nStep 2: So the problem is how it handled the hit: craft sticks are stiff.\nStep 3: Adding a soft layer fixes the stiffness, and keeping it under 10 centimeters follows the constraint.\nWhy: Engineers use test results to find failure points and redesign only what needs to change.'),
  write('s5-0339', F, 'te', '3.3-5-ETS1-2', 'bumper', 'Another team suggests a new rule: carts must be released from the 20-centimeter mark instead of the 60-centimeter mark. Explain how this change would affect the collision, using data from the three tests with no bumper. Then say whether Bumper 1 might work under the new rule and how the team could find out.',
    ['What does the table show about 20 cm and 60 cm?', 'What does that mean for the egg?', 'How could the team check?'],
    ['Uses the data: from 20 cm the cart is slow and the dent is 2 mm, compared with fast and 9 mm from 60 cm', 'Explains that a slower cart has less energy to transfer, so the hit on the egg is weaker', 'Says Bumper 1 might work but must be tested (release from 20 cm with an egg, keeping everything else the same)'],
    'One good answer: In the data table, from 20 centimeters the cart is slow and dents the clay only 2 millimeters, but from 60 centimeters it is fast and dents the clay 9 millimeters. A slower cart has less energy to transfer, so the egg is hit less hard. Bumper 1 might work then, but the team would have to test it by releasing the cart with an egg from 20 centimeters.\n\nWhy: A prediction about a design should be checked with a controlled test.')
];
for (const it of NEW) B.items.push(it);

window.OWL_TOPICS.S5.push({ id: 'design', name: 'Engineering design', codes: ['3.3-5-ETS1-2', '4.3-5-ETS1-3', '5.3-5-ETS3-2'] });
const L = o => ({ ...o, txt: true });
window.OWL_LESSONS.S5.design = L({ emoji: '🛠️', hook: 'Engineers solve problems by designing, testing and improving. A good design does its job and stays within its limits.',
  pic: ['criteria: what the design must do', 'constraints: limits such as cost, size, time and materials', 'prototype: a first model built for testing', 'failure point: the place where a design does not work', 'redesign: change what failed, then test again'], cap: 'Define the problem, compare solutions, test a prototype, improve it.',
  steps: ['Sort the rules into criteria (what it must do) and constraints (limits). These are the first two lines of the card. The card lists cost, size, time and materials as constraints.', 'Compare each solution with every rule, using the data.', 'When a prototype is tested, change one feature at a time and keep the rest the same. The card calls a prototype a first model built for testing.', 'Find the failure point, then change only what failed. These are the last two lines of the card: find the failure point, then redesign and test again.', 'Choose materials by their properties: strong, flexible, waterproof, a good insulator, light.'],
  watch: [{ q: 'A kite must fly in light wind and cost under $5. Design X flies well and costs $8. Design Y flies well and costs $4. Which should be chosen?', steps: ['Criterion: it flies in light wind. Both do.', 'Constraint: it costs under $5.', 'Only Design Y is under $5.'], a: 'Design Y', careful: 'A design that works but breaks a constraint is not a successful solution.' }],
  ex: { q: 'A paper bridge falls down when the tenth coin is added. The middle of the bridge bent first. What is the failure point?', a: 'The middle of the bridge', why: 'A failure point is the place where the design stops working.\nThe middle bent first.\nWhy? Knowing where it failed tells the engineer what to strengthen.' }, wrong: ['The coins', 'The table', 'The tenth test'],
  tip: 'A labeled drawing is the best way to show how the parts of a device fit together.' });
// Tasks with a simulation (items/sci-sim.js, since 2026-12-26): the questions that use the data show it between the question and the
// answers; the child runs the planned trials and fills in the data table. On a state test that does not use simulations (Utah uses
// some of these tasks) the same figure is the finished data table of the planned trials. Sources are in the header of sci-sim.js.
const SIMQ = { 's5-0325': 'fizz', 's5-0327': 'fizz', 's5-0328': 'fizz', 's5-0329': 'fizz', 's5-0330': 'fizz', 's5-0331': 'fizz',
  's5-0310': 'gully', 's5-0311': 'gully', 's5-0312': 'gully', 's5-0314': 'gully', 's5-0315': 'gully',
  's5-0317': 'radish', 's5-0318': 'radish', 's5-0319': 'radish', 's5-0322': 'radish', 's5-0323': 'radish',
  's5-0302': 'cooler', 's5-0303': 'cooler', 's5-0304': 'cooler', 's5-0307': 'cooler',
  's5-0332': 'eggcar', 's5-0334': 'eggcar', 's5-0335': 'eggcar', 's5-0336': 'eggcar', 's5-0338': 'eggcar', 's5-0339': 'eggcar' };
for (const it of B.items) if (it.ma && SIMQ[it.id] && !it.fig) it.fig = { k: 'sim', id: SIMQ[it.id] };
}
