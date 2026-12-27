/* Grade 5 science: a second set of five performance tasks in the Massachusetts design (see s5-ma.js for the design
   notes and sources). Loaded after s5-fl2.js. With these, a second Massachusetts practice test can be all new.

   Each task = a storyline, a data table standing in for the on-screen simulation, and 8 questions: 6 one-point
   questions, 1 two-part question (2 points) and 1 written answer (3 points). Storylines, data and questions are
   Owlmark's own; the data are made up for practice.

   FACTS CHECKED (2026-12-23):
   - American Chemical Society, middleschoolchemistry.com chapter 6 lesson 6 testing chart (baking soda: no change in
     water, bubbles with vinegar, no change with iodine; cornstarch: purple with iodine only; cream of tartar: no
     change with water or vinegar; baking powder: bubbles with water and with vinegar, purple with iodine)
   - NSTA, "Exploring Sound With Plastic Cup Telephones" (voice vibrates the cup, the vibration travels along the
     string; the string must be stretched tight; pinching the string stops the vibration)
   - USGS Water Science School, evaporation (checked for s5.js: heat speeds evaporation; water vapor is a gas)
   - National Geographic Education, food webs (checked for s5.js: producers, consumers, a change in one population
     affects others)
   Since 2026-12-26 "The Disappearing Puddle" has a simulation (items/sci-sim.js, model 'puddle'; the SIMOF list at the
   end of this file): the child runs the four dishes and fills in the data table under each question. Its sources
   (two USGS Water Science School pages, read 2026-12-26) are in the header of sci-sim.js.
   Flags: ma = Massachusetts reporting category; nat keeps these off the Texas test; form: 2 marks the second set. */
{
const B = window.OWL_BANK.S5;
const A = code => ({ 'FL-BEST': code, TEKS: code });
const base = (id, cat, ma, code, psg) => ({ id, cat, ma, psg, nat: true, form: 2, align: A(code) });
const mc = (id, cat, ma, code, psg, stem, choices, answer, why, x) => ({ ...base(id, cat, ma, code, psg), type: 'mc', stem, choices, answer, why, fixed: true, diff: 2, ...(x || {}) });
const multi = (id, cat, ma, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, ma, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, ma, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, ma, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, ma, code, psg, stem, tiles, bins, answer, why, x) => ({ ...base(id, cat, ma, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2, ...(x || {}) });
const two = (id, cat, ma, code, psg, P1, P2, why) => ({ ...base(id, cat, ma, code, psg), type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.', points: 2,
  parts: [{ type: 'mc', stem: P1[0], choices: P1[1], answer: P1[2] }, { type: 'mc', stem: P2[0], choices: P2[1], answer: P2[2] }], why, diff: 3 });
const write = (id, cat, ma, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, ma, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const F = 'fme', M = 'me', E = 'es', O = 'oe';

Object.assign(B.passages, {
  bridge: { title: 'Task: The Paper Footbridge', paras: [
    'A class is asked to design a model footbridge for a toy town. The bridge must cross a gap of 20 centimeters between two stacks of books. It must hold at least 40 pennies in a cup at its middle. Each team may use only 2 sheets of paper and 30 centimeters of tape, and nothing may touch the table under the gap.',
    'One team builds four prototypes. Each is made from the same kind of paper and is tested the same way: a paper cup is set on the middle of the bridge, and pennies are added one at a time until the bridge bends down and touches the table.',
    'Prototype 1 is one flat sheet. Prototype 2 is one sheet folded like a fan. Prototype 3 is two sheets, each rolled into a tube, side by side. Prototype 4 is three sheets folded like a fan and stacked. The data table for the four prototypes is with the questions that use it.'] },
  puddle: { title: 'Task: The Disappearing Puddle', paras: [
    'After a morning rain, students see a large puddle on the blacktop. By the end of the school day it is gone. A puddle in the shade of the building is still there. The students wonder where the water went and why one puddle lasted longer.',
    'They build a model. They pour 100 milliliters of water into each of four identical dishes at 9:00 a.m. Dish 1 sits in the sun. Dish 2 sits in the shade. Dish 3 sits in the sun with a small fan blowing across it. Dish 4 sits in the sun with clear plastic wrap sealed over the top.',
    'At 3:00 p.m. they measure the water left in each dish. They also notice small drops of water on the underside of the plastic wrap on Dish 4. The data table for the four dishes is with each question. It shows the water left in each dish at 3:00 p.m.'] },
  powders: { title: 'Task: The Mystery Powder', paras: [
    'A teacher sets out four white powders from the kitchen: baking soda, cornstarch, cream of tartar and baking powder. They all look alike. Then she holds up a fifth jar with no label and asks, "Which of the four is this?"',
    'The students may not taste anything. Instead they test a small scoop of each known powder with three liquids: water, vinegar and iodine solution. They use a clean spoon and a clean cup for every test and write down what they see.',
    'The table shows their observations of the four known powders. Last, they run the same three tests on the mystery powder. The data table for the mystery powder is with the questions that use it.'],
    fig: { k: 'tbl', h: ['Powder', 'With water', 'With vinegar', 'With iodine solution'], rows: [['Baking soda', 'No change', 'Lots of bubbles', 'No change'], ['Cornstarch', 'No change', 'No change', 'Turns dark purple'], ['Cream of tartar', 'No change', 'No change', 'Stays orange'], ['Baking powder', 'Bubbles', 'Bubbles', 'Bubbles and turns purple']], title: 'The four known powders' } },
  phone: { title: 'Task: The Cup Telephone', paras: [
    'Two students make a telephone from two plastic cups and 5 meters of kite string. One student whispers into a cup, and the other holds the second cup to her ear. They wonder how a whisper can travel so far.',
    'They plan a test. The speaker whispers a list of 10 words, always just as softly, and the listener writes down each word she hears correctly. They try it five ways: with no telephone, with the string pulled tight, with the string hanging loose, with the string tight while a third student pinches the middle, and with the tight string touching a doorframe. The speaker and the listener stand 5 meters apart every time.',
    'When the string is tight, the listener can feel the bottom of her cup buzz against her fingers. The data table for the five tests is with the questions that use it.'] }
});
Object.assign(B.passages, { newpond: { title: 'Task: The School Pond', paras: [
    'A school has a small pond. Every May, fifth graders count the living things in it. They scoop water samples, count what they find, and estimate how much of the surface is covered by green algae.',
    'This year the students find something new: several largemouth bass. Nobody knows who put them in. The students also notice that the pond looks much greener than last year.',
    'From books, the students learn what each pond organism eats. Table 1 shows this. The students also put the counts for both years into a computer model of the pond, so that they can test what the bass change. Table 2, the data table for the pond, is with the questions that use it.'],
    fig: { k: 'tbl', title: 'Table 1: What the pond organisms eat', h: ['Organism', 'What it eats'], rows: [['Algae', 'Makes its own food using sunlight'], ['Water fleas', 'Algae'], ['Minnows', 'Algae and water fleas'], ['Dragonfly young', 'Water fleas'], ['Largemouth bass', 'Dragonfly young and small animals on the bottom']] } } });

const NEW = [
  // ===== Task 6: The Paper Footbridge (Technology/Engineering) =====
  mc('s5-0500', F, 'te', '3.3-5-ETS1-2', 'bridge', 'Which of these is a criterion for a successful bridge?',
    ['It may use only 2 sheets of paper.', 'It may use only 30 centimeters of tape.', 'It must hold at least 40 pennies.', 'It was tested with a paper cup.'], 2,
    'Step 1: A criterion tells what the design must do.\nStep 2: Holding at least 40 pennies is something the bridge must do.\nStep 3: The paper and tape limits are constraints. The cup is part of the test.\nWhy: Criteria describe success. Constraints are limits on materials, cost, size or time.'),
  mc('s5-0501', F, 'te', '4.3-5-ETS1-3', 'bridge', 'Why did the team add pennies one at a time, at the middle of every bridge?',
    ['So each prototype was tested in the same way and the results could be compared', 'So the bridges would hold more pennies', 'So the test would use fewer pennies', 'So the tape would not be needed'], 0,
    'Step 1: The team wants to compare the four shapes.\nStep 2: If one bridge were loaded at its end and another at its middle, the results could differ for that reason.\nStep 3: Testing each one the same way makes the shape the only thing that differs.\nWhy: A fair test changes one feature and keeps the testing method the same.'),
  drop('s5-0502', F, 'te', '4.3-5-ETS1-3', 'bridge', 'Complete the sentences about Prototypes 1 and 2.', 'Prototypes 1 and 2 used the same amount of paper. Prototype 2 held {0} pennies because the paper was {1}.',
    [['fewer', 'more'], ['folded', 'thicker']], ['more', 'folded'],
    'Step 1: Read the data table: both used 1 sheet. Prototype 1 held 3 pennies and Prototype 2 held 28.\nStep 2: The only difference is the fan fold.\nStep 3: So the folded shape made the bridge stronger.\nWhy: The shape of a material, not only how much is used, changes how strong a structure is.'),
  mc('s5-0503', F, 'te', '3.3-5-ETS1-2', 'bridge', 'Prototype 4 held the most pennies. Why is it NOT a successful solution?',
    ['It used too much tape.', 'It used more paper than the constraint allows.', 'It held fewer than 40 pennies.', 'It did not cross the gap.'], 1,
    'Step 1: Check Prototype 4 against each rule.\nStep 2: In the data table, it held 70 pennies and used 10 centimeters of tape, so those are fine.\nStep 3: It used 3 sheets, but only 2 are allowed.\nWhy: A design must meet the criteria and stay within every constraint.'),
  multi('s5-0504', F, 'te', '3.3-5-ETS1-2', 'bridge', 'Select the TWO statements that the data support.',
    ['Prototype 3 meets the criterion and both material constraints.', 'A flat sheet is the strongest shape.', 'Folding or rolling paper lets it hold more weight.', 'Tape is the reason Prototype 2 was stronger than Prototype 1.', 'Prototype 2 meets the criterion.'], [0, 2],
    'Step 1: In the data table, Prototype 3 held 55 pennies (at least 40), used 2 sheets and 24 centimeters of tape (under 30).\nStep 2: The folded and rolled bridges held far more than the flat one.\nStep 3: Prototype 2 used no tape and held only 28, so the other statements are not supported.\nWhy: Claims about a design must match the test data.'),
  drag('s5-0505', F, 'te', '3.3-5-ETS1-2', 'bridge', 'Drag each statement to the correct group.', ['Cross a 20-centimeter gap', 'Use no more than 2 sheets of paper', 'Hold at least 40 pennies', 'Use no more than 30 centimeters of tape'],
    ['Criterion (what it must do)', 'Constraint (a limit)'], [0, 1, 0, 1],
    'Step 1: Ask of each statement: is this a job the bridge must do, or a limit on what may be used?\nStep 2: Crossing the gap and holding pennies are jobs.\nStep 3: The paper and tape amounts are limits.\nWhy: Engineers sort the rules of a problem into criteria and constraints before they design.'),
  two('s5-0506', F, 'te', '4.3-5-ETS1-3', 'bridge',
    ['The team wants a bridge that holds even more pennies and still follows every rule. Which change should they test next?', ['Use 4 sheets of flat paper.', 'Fold each of the 2 sheets like a fan before rolling it into a tube.', 'Add 20 more centimeters of tape to Prototype 3.', 'Move the books closer together.'], 1],
    ['Which evidence from the data table supports trying this change?', ['Prototype 1 held only 3 pennies.', 'Prototype 4 used 3 sheets.', 'Folding made one sheet hold many more pennies, and tubes of 2 sheets held the most within the rules.', 'Prototype 3 used the most tape.'], 2],
    'Step 1: Rule out changes that break a rule: 4 sheets, more than 30 centimeters of tape, or a smaller gap.\nStep 2: In the data table, folding and rolling both made paper hold more pennies.\nStep 3: Combining them keeps to 2 sheets and may add strength, so it is worth testing.\nWhy: Engineers improve a design by using what earlier tests showed, then testing again.'),
  write('s5-0507', F, 'te', '4.3-5-ETS1-3', 'bridge', 'A student on another team says, "Prototype 4 held 70 pennies, so it is the best design." Do you agree? Use the criterion, the constraints and the data to explain which prototype is the best solution.',
    ['What must the bridge do?', 'Which limits does each prototype stay within?', 'Which prototype does both?'],
    ['Says Prototype 4 breaks a constraint (3 sheets, but only 2 are allowed)', 'Names Prototype 3 as the best solution', 'Supports this with data: it held 55 pennies (at least 40) using 2 sheets and 24 centimeters of tape'],
    'I do not agree. Prototype 4 held the most pennies, but it used 3 sheets of paper and only 2 are allowed. In the data table, Prototype 3 held 55 pennies, which is more than the 40 needed, so it is the best solution. It used 2 sheets and 24 centimeters of tape, so it stays within both limits.'),

  // ===== Task 7: The Disappearing Puddle (Earth and Space Science) =====
  mc('s5-0508', E, 'es', '5.10A', 'puddle', 'What happened to the water that was missing from Dish 1 at 3:00 p.m.?',
    ['It soaked into the dish.', 'It was destroyed by sunlight.', 'It changed into water vapor and moved into the air.', 'It changed into ice.'], 2,
    'Step 1: In the data table, Dish 1 has 62 milliliters left. It started with 100 milliliters, so 38 milliliters are missing.\nStep 2: Dish 1 sat in the sun. Energy from the Sun warmed the water.\nStep 3: Liquid water at the surface changed into water vapor, a gas that cannot be seen, and mixed into the air.\nWhy: Evaporation moves water from Earth\'s surface into the air. The water is not destroyed.'),
  mc('s5-0509', E, 'es', '5.10A', 'puddle', 'How much water evaporated from Dish 2, and how does this compare with Dish 1?',
    ['15 mL, which is less than Dish 1', '85 mL, which is more than Dish 1', '15 mL, which is more than Dish 1', '38 mL, the same as Dish 1'], 0,
    'Step 1: Read the data table: Dish 2 has 85 milliliters left and Dish 1 has 62 milliliters left. Each dish started with 100 milliliters.\nStep 2: Dish 2 lost 100 − 85 = 15 milliliters. Dish 1 lost 100 − 62 = 38 milliliters.\nStep 3: 15 is less than 38, so less water evaporated from Dish 2.\nWhy: Water in the shade receives less energy from the Sun, so it evaporates more slowly.'),
  drop('s5-0510', E, 'es', '5.10A', 'puddle', 'Complete the sentences about the model.', 'In this model, the dishes of water stand for {0}. The energy that causes the water to evaporate comes from {1}.',
    [['clouds', 'puddles'], ['the Sun', 'the dish']], ['puddles', 'the Sun'],
    'Step 1: The students want to explain the puddles on the blacktop.\nStep 2: Each dish of water stands for a puddle.\nStep 3: In the data table, the open dishes in the sun have the least water left, so the Sun supplies the energy.\nWhy: A model uses simple objects to stand for parts of a real system.'),
  mc('s5-0511', E, 'es', '5.10A', 'puddle', 'Which variable did the students change between Dish 1 and Dish 3?',
    ['The amount of water at the start', 'The size of the dish', 'The time of day', 'Whether air was blowing across the water'], 3,
    'Step 1: Read the rows for Dish 1 and Dish 3 in the data table. Both dishes sat in the sun with an open top, and both started with 100 milliliters.\nStep 2: Only Dish 3 had the fan on.\nStep 3: So moving air is the variable that changed.\nWhy: Comparing two setups that differ in one way shows the effect of that one variable.'),
  multi('s5-0512', E, 'es', '5.10A', 'puddle', 'Select the TWO conditions that made water evaporate faster in this investigation.',
    ['Shade', 'Sunlight', 'Plastic wrap', 'Moving air', 'A larger starting amount of water'], [1, 3],
    'Step 1: In the data table, compare Dish 1 (sun, 62 mL left, so it lost 38 mL) with Dish 2 (shade, 85 mL left, so it lost 15 mL): sunlight sped up evaporation.\nStep 2: Compare Dish 3 (fan on, 41 mL left, so it lost 59 mL) with Dish 1 (fan off, lost 38 mL): moving air sped it up.\nStep 3: The sealed dish lost no water, and the starting amounts were all the same.\nWhy: Evaporation is faster when water is warmer and when wind carries water vapor away.'),
  drag('s5-0513', E, 'es', '5-ESS2-1', 'puddle', 'Drag each observation to the water cycle process it shows.', ['Dish 3 has only 41 mL left', 'Small drops form on the underside of the plastic wrap', 'The puddle on the sunny blacktop is gone by the end of the day', 'A cold window fogs up on a damp morning'],
    ['Evaporation', 'Condensation'], [0, 1, 0, 1],
    'Step 1: Evaporation is liquid water changing into water vapor. It explains water that seems to disappear.\nStep 2: Condensation is water vapor changing back into liquid drops on a cooler surface.\nStep 3: Missing water shows evaporation, like the 59 milliliters gone from Dish 3 in the data table. New drops show condensation.\nWhy: The same two changes move water between Earth\'s surface and the air everywhere on Earth.'),
  two('s5-0514', E, 'es', '5-ESS2-1', 'puddle',
    ['Dish 4 still had 100 mL at 3:00 p.m. Which statement best explains this?', ['No water evaporated in Dish 4.', 'Water evaporated, condensed on the plastic wrap and dripped back into the dish.', 'The plastic wrap blocked all of the sunlight.', 'Water moved into Dish 4 from the air outside.'], 1],
    ['Which observation supports this explanation?', ['Dish 4 sat in the sun.', 'Dish 2 lost 15 mL.', 'All dishes started with 100 mL.', 'Small drops of water were on the underside of the plastic wrap.'], 3],
    'Step 1: Dish 4 sat in the sun like Dish 1, so its water was warmed and some evaporated.\nStep 2: The drops under the wrap show that water vapor condensed there.\nStep 3: The wrap was sealed, so the water could not leave. It dripped back, and the total stayed 100 mL, as the row for Dish 4 in the data table shows.\nWhy: In a closed system water changes state and moves, but the amount stays the same.'),
  write('s5-0515', E, 'es', '5-ESS2-1', 'puddle', 'Explain why the puddle on the sunny blacktop was gone by the end of the day while the puddle in the shade was still there. Then tell where the water from the sunny puddle is now. Use data from the investigation.',
    ['Which dishes stand for the two puddles?', 'What do their numbers show?', 'Where does water go when it evaporates?'],
    ['Says water evaporates faster in the sun than in the shade', 'Uses data: the dish in the sun lost 38 mL and the dish in the shade lost 15 mL', 'Says the water is now water vapor in the air (it may later condense into clouds and fall as rain)'],
    'The sunny puddle got more energy from the Sun, so its water evaporated faster. In the model, the dish in the sun lost 38 mL but the dish in the shade lost only 15 mL. The water from the sunny puddle is not gone. It is water vapor in the air, and it can condense into clouds later.'),

  // ===== Task 8: The School Pond (Life Science) =====
  mc('s5-0516', O, 'ls', '5-LS2-1', 'newpond', 'Which organism in Table 1 is a producer?',
    ['Algae', 'Water fleas', 'Minnows', 'Largemouth bass'], 0,
    'Step 1: A producer makes its own food.\nStep 2: Table 1 says algae make their own food using sunlight.\nStep 3: Every other organism in Table 1 eats something.\nWhy: Producers bring energy from the Sun into a food web.'),
  mc('s5-0517', O, 'ls', '5-LS2-1', 'newpond', 'Which food chain is supported by Table 1?',
    ['Algae → largemouth bass → water fleas', 'Water fleas → algae → minnows', 'Algae → water fleas → dragonfly young → largemouth bass', 'Largemouth bass → dragonfly young → algae'], 2,
    'Step 1: Start with the producer, algae.\nStep 2: Water fleas eat algae. Dragonfly young eat water fleas. Bass eat dragonfly young.\nStep 3: The arrows point from the food to the animal that eats it.\nWhy: A food chain shows how matter and energy pass from one organism to the next.'),
  drop('s5-0518', O, 'ls', '5-LS2-1', 'newpond', 'Complete the sentences using Table 1 and Table 2.', 'From last year to this year, the number of dragonfly young went {0}. The most likely cause is that the bass {1} them.',
    [['down', 'up'], ['ate', 'fed']], ['down', 'ate'],
    'Step 1: Read the dragonfly young in Table 2: 30 last year with no bass, 6 this year with 5 bass. The number went down.\nStep 2: Table 1 says bass eat dragonfly young.\nStep 3: Bass were new this year, so they are the likely cause.\nWhy: A new predator can quickly lower the number of the animals it eats.'),
  mc('s5-0519', O, 'ls', '5.12A', 'newpond', 'The number of water fleas fell from about 900 to about 150 per scoop. Which change in Table 2 best explains this?',
    ['There was less algae for them to eat.', 'Bass ate the water fleas.', 'There were fewer dragonfly young.', 'There were many more minnows, and minnows eat water fleas.'], 3,
    'Step 1: Use Table 1 to find what eats water fleas: minnows and dragonfly young.\nStep 2: In Table 2, dragonfly young went down, so they ate fewer water fleas, not more.\nStep 3: Minnows went up from 40 to 95, so many more water fleas were eaten.\nWhy: When the number of a consumer rises, the number of its food usually falls.'),
  multi('s5-0520', O, 'ls', '5.12A', 'newpond', 'Select the TWO statements, supported by the tables, that help explain why algae now cover more of the pond.',
    ['There are far fewer water fleas, and water fleas eat algae.', 'The bass eat algae.', 'Algae make their own food, so they can spread when less of them is eaten.', 'There are more dragonfly young.', 'Minnows stopped eating algae.'], [0, 2],
    'Step 1: Use Table 1 to find what eats algae: water fleas and minnows.\nStep 2: In Table 2, water fleas fell from about 900 to about 150 per scoop, so much less algae was eaten.\nStep 3: Algae make their own food from sunlight, so they keep growing and spread.\nWhy: When fewer consumers eat a producer, the producer can increase.'),
  drag('s5-0521', O, 'ls', '5-LS2-1', 'newpond', 'Drag each organism to the group that describes it.', ['Algae', 'Water fleas', 'Dragonfly young', 'Largemouth bass'],
    ['Makes its own food', 'Eats only producers', 'Eats other animals'], [0, 1, 2, 2],
    'Step 1: Use the "What it eats" column of Table 1.\nStep 2: Algae make their own food. Water fleas eat only algae, which is a producer.\nStep 3: Dragonfly young eat water fleas, and bass eat dragonfly young and other small animals.\nWhy: Organisms in a food web can be grouped by how they get their food.'),
  two('s5-0522', O, 'ls', '5.12A', 'newpond',
    ['Suppose all of the bass are removed from the pond. What will most likely happen to the number of dragonfly young over the next year?', ['It will increase.', 'It will fall to zero.', 'It will stay at 6.', 'It will change into bass.'], 0],
    ['Which evidence supports this prediction?', ['Algae make their own food.', 'There were 30 dragonfly young last year, when no bass lived in the pond.', 'Minnows eat algae.', 'The pond is small.'], 1],
    'Step 1: Table 1 shows that bass eat dragonfly young.\nStep 2: Without bass, fewer dragonfly young would be eaten.\nStep 3: Table 2 shows that last year, with no bass, there were 30, so the number would likely rise toward that again.\nWhy: Removing a predator usually lets the number of its prey grow.'),
  write('s5-0523', O, 'ls', '5.12A', 'newpond', 'Explain how adding a few bass could have made the pond greener. Describe the chain of changes, using the feeding information in Table 1 and the counts in Table 2.',
    ['What do bass eat, and what happened to that animal?', 'What happened to the water fleas, and why?', 'What eats algae?'],
    ['Says bass ate dragonfly young (30 down to 6)', 'Says water fleas went down (about 900 to about 150), linked to more minnows or to the changed food web', 'Says fewer water fleas ate less algae, so algae spread (20% to 60%)'],
    'The bass ate dragonfly young, so in Table 2 their number fell from 30 to 6. The minnows more than doubled, and they eat water fleas, so the water fleas dropped from about 900 to about 150 per scoop. Water fleas eat algae. With far fewer water fleas, more algae survived and now cover 60% of the pond instead of 20%.'),

  // ===== Task 9: The Mystery Powder (Physical Science) =====
  mc('s5-0524', M, 'ps', '5.6A', 'powders', 'Why can the students NOT identify the powders just by looking at them?',
    ['All four powders have the same color and look alike.', 'The powders are too small to see.', 'The powders are all the same substance.', 'Powders have no properties.'], 0,
    'Step 1: The first paragraph says all four are white powders that look alike.\nStep 2: Color is a property, but it is the same for all four, so it cannot tell them apart.\nStep 3: The students need properties that differ.\nWhy: A substance is identified by a property, or a set of properties, that other substances do not share.'),
  mc('s5-0525', M, 'ps', '5-PS1-4', 'powders', 'What is the best evidence that a new substance formed when vinegar was added to baking soda?',
    ['The powder got wet.', 'The vinegar is a liquid.', 'Bubbles of gas formed.', 'The powder was white.'], 2,
    'Step 1: Look at the table: baking soda with vinegar made lots of bubbles.\nStep 2: Bubbles mean that a gas formed. The gas was not there before.\nStep 3: A new gas is a sign of a new substance.\nWhy: When two substances are mixed and a gas forms, a chemical change has happened.'),
  mc('s5-0526', M, 'ps', '5.6A', 'powders', 'Which single test tells cornstarch apart from cream of tartar?',
    ['Adding water', 'Adding vinegar', 'Looking at the color of the powder', 'Adding iodine solution'], 3,
    'Step 1: Compare the two rows of the table.\nStep 2: With water and with vinegar, both show no change.\nStep 3: With iodine, cornstarch turns dark purple and cream of tartar stays orange.\nWhy: A useful test gives different results for the substances being compared.'),
  drop('s5-0527', M, 'ps', '5.6A', 'powders', 'Complete the conclusion.', 'The mystery powder is most likely {0} because it {1} with vinegar and did not change with water or iodine.',
    [['baking soda', 'cornstarch', 'cream of tartar'], ['bubbled', 'turned purple']], ['baking soda', 'bubbled'],
    'Step 1: Read the three tests of the mystery powder in the data table: no change with water, lots of bubbles with vinegar, no change with iodine.\nStep 2: In the table of known powders, find the powder with the same three results.\nStep 3: Only baking soda matches all three.\nWhy: An unknown substance is identified by matching its properties with those of a known substance.'),
  multi('s5-0528', M, 'ps', '5.6A', 'powders', 'A student guesses that the mystery powder is baking powder. Select the TWO observations that show the guess is wrong.',
    ['The mystery powder is white.', 'The mystery powder did not bubble with water.', 'The mystery powder bubbled with vinegar.', 'The mystery powder did not turn purple with iodine.', 'The mystery powder is a solid.'], [1, 3],
    'Step 1: Read the baking powder row of the table of known powders: it bubbles with water, and it bubbles and turns purple with iodine.\nStep 2: In the data table, the mystery powder did neither of those things.\nStep 3: Bubbling with vinegar is true of both, so it does not rule baking powder out.\nWhy: One result that does not match is enough to rule a substance out.'),
  mc('s5-0529', F, 'ps', '5.6A', 'powders', 'Why did the students use a clean spoon and a clean cup for every test?',
    ['To make the powders dissolve', 'To keep a bit of one powder or liquid from mixing into another test and changing the result', 'To use up more spoons', 'To make the bubbles larger'], 1,
    'Step 1: A used spoon may carry a little of another powder or liquid.\nStep 2: That leftover bit could react and give a false result.\nStep 3: Clean tools keep each test separate.\nWhy: Careful methods make sure a result is caused only by the substances being tested.'),
  two('s5-0530', M, 'ps', '5-PS1-4', 'powders',
    ['The teacher mixes two of the known powders in one jar. The mixture shows no change with water, bubbles with vinegar and turns dark purple with iodine. Which two powders are in the jar?', ['Cream of tartar and cornstarch', 'Baking soda and cream of tartar', 'Baking soda and cornstarch', 'Baking powder and cream of tartar'], 2],
    ['Which reasoning supports the answer?', ['Each powder in a mixture keeps its own properties, so the jar shows the vinegar result of one and the iodine result of the other.', 'Mixing two powders always makes a new substance.', 'Both powders bubble with water.', 'Neither powder changes with any liquid.'], 0],
    'Step 1: Bubbling with vinegar but not with water points to baking soda.\nStep 2: Dark purple with iodine and no bubbles with water points to cornstarch.\nStep 3: Baking powder is ruled out because it would bubble with water.\nWhy: Substances in a mixture keep their own properties.'),
  write('s5-0531', M, 'ps', '5.6A', 'powders', 'A student tests the mystery powder only with water, sees no change, and says, "It must be cornstarch." Explain why one test is not enough. Then tell what the mystery powder is and give the evidence.',
    ['Which known powders show no change with water?', 'Which tests give different results for those powders?', 'Which row matches the mystery row?'],
    ['Says three known powders (baking soda, cornstarch, cream of tartar) show no change with water, so the water test cannot tell them apart', 'Identifies the mystery powder as baking soda', 'Gives evidence: it bubbled with vinegar and did not change with iodine, which matches only baking soda'],
    'One test is not enough because baking soda, cornstarch and cream of tartar all show no change with water. The mystery powder is baking soda. In the data table, it made lots of bubbles with vinegar and did not change with iodine. Cornstarch would have turned dark purple with iodine and would not have bubbled with vinegar.'),

  // ===== Task 10: The Cup Telephone (Physical Science) =====
  mc('s5-0532', F, 'ps', 'SC.5.P.10.1', 'phone', 'What does the buzzing of the cup against the listener\'s fingers show?',
    ['The cup is getting hot.', 'The string is too long.', 'The cup is vibrating.', 'The listener is holding the cup too tightly.'], 2,
    'Step 1: A buzz that can be felt is a very fast back-and-forth motion.\nStep 2: That motion is vibration.\nStep 3: The vibrating cup moves the air next to the ear, and the listener hears the whisper.\nWhy: Sound is made by vibrations and is carried by vibrations.'),
  drag('s5-0533', F, 'ps', 'SC.5.P.10.2', 'phone', 'Put the steps in order to show how the whisper travels in Test 2. Drag each step to its place.', ['The string vibrates along its whole length', 'The speaker\'s voice makes the air in the first cup vibrate', 'The second cup vibrates and moves the air by the listener\'s ear', 'The bottom of the first cup vibrates'],
    ['First', 'Second', 'Third', 'Fourth'], [2, 0, 3, 1],
    'Step 1: The sound starts with the voice, which makes the air in the first cup vibrate.\nStep 2: The air shakes the bottom of the cup, and the cup shakes the string.\nStep 3: The string carries the vibration to the second cup, which moves the air at the ear.\nWhy: Sound energy passes from one material to the next as each one makes the next vibrate.', { one: true }),
  mc('s5-0534', F, 'ps', 'SC.5.P.10.2', 'phone', 'Which two tests should be compared to find out whether the telephone works better than whispering through the air?',
    ['Tests 1 and 2', 'Tests 3 and 4', 'Tests 4 and 5', 'Tests 3 and 5'], 0,
    'Step 1: Test 1 has no telephone. Test 2 has the telephone set up with a tight string.\nStep 2: The whisper and the distance were the same in both.\nStep 3: In the data table, the listener heard 1 word through the air and 9 words with the telephone.\nWhy: To see the effect of one thing, compare a test with it and a test without it.'),
  mc('s5-0535', F, 'ps', 'SC.5.P.10.2', 'phone', 'Why did the listener hear only 1 word in Test 4?',
    ['The speaker whispered more softly.', 'The string was too tight.', 'The cups were too far apart.', 'The pinch stopped the vibrations from passing along the string.'], 3,
    'Step 1: In the data table, Test 4 has a tight string, as in Test 2, but fingers pinch the string.\nStep 2: Fingers on the string stop it from vibrating at that spot.\nStep 3: The vibrations could not reach the second cup.\nWhy: Sound travels along the string only while the string is free to vibrate.'),
  drop('s5-0536', F, 'ps', 'SC.5.P.10.2', 'phone', 'Complete the sentences about Tests 2 and 3.', 'The listener heard more words when the string was {0}. A loose string does not pass {1} along well.',
    [['loose', 'tight'], ['vibrations', 'light']], ['tight', 'vibrations'],
    'Step 1: Read the data table. Test 2 (tight): 9 words. Test 3 (loose): 2 words.\nStep 2: The only difference was how tight the string was.\nStep 3: A tight string passes each small shake on to the next part of the string. A loose one does not.\nWhy: Sound needs matter that can carry vibrations from one place to another.'),
  multi('s5-0537', F, 'ps', 'SC.5.N.1.1', 'phone', 'Select the TWO things the students kept the same in every test so that the test was fair.',
    ['How tight the string was', 'The distance between the speaker and the listener', 'Whether anything touched the string', 'How softly the speaker whispered', 'The number of words heard'], [1, 3],
    'Step 1: Read the second paragraph: the speaker whispers just as softly every time, and the two stand 5 meters apart every time.\nStep 2: The tightness and what touched the string were changed on purpose.\nStep 3: The number of words heard is the result that was measured.\nWhy: In a fair test, everything except the variable being tested is kept the same.'),
  two('s5-0538', F, 'ps', 'SC.5.P.10.2', 'phone',
    ['In Test 5 the tight string touched a doorframe, and the listener heard 4 words. Which statement best explains this result?', ['The doorframe made the whisper louder.', 'Some of the energy of the vibrations passed into the doorframe instead of reaching the second cup.', 'The doorframe made the string longer.', 'The string stopped being tight.'], 1],
    ['Which other test gives a result that fits the same idea?', ['Test 1, because there was no telephone', 'Test 2, because the string was tight', 'Test 3, because the string was loose', 'Test 4, because touching the string with fingers also kept vibrations from getting through'], 3],
    'Step 1: In the data table, Test 5 has a tight string, as in Test 2, but 4 words were heard instead of 9.\nStep 2: The only difference was that the string touched the doorframe.\nStep 3: Something touching the string takes away some of the vibration. Pinching in Test 4 did the same, even more strongly.\nWhy: Energy carried by vibrations can pass into any object the vibrating material touches.'),
  write('s5-0539', F, 'ps', 'SC.5.P.10.2', 'phone', 'The students want to use their telephone between two rooms, and the string has to go around a corner. Predict how well the telephone will work if the string rubs against the corner of the wall. Use the data to support your prediction, and suggest one way to solve the problem.',
    ['Which test had something touching the string?', 'What happened to the number of words heard?', 'How could the string be kept from touching the wall?'],
    ['Predicts the telephone will work poorly (fewer words heard)', 'Supports with data: 9 words with a free tight string, but 4 when it touched a doorframe and 1 when it was pinched', 'Suggests a reasonable fix, such as keeping the string tight and away from the wall, or using a straight path'],
    'The telephone will not work well. In the data table, when nothing touched the tight string, the listener heard 9 words, but she heard only 4 when it touched a doorframe and 1 when it was pinched. The wall would take away the vibrations in the same way. They could move so that the string runs straight through the doorway without touching anything.')
];
for (const it of NEW) B.items.push(it);
// Tasks with a simulation (items/sci-sim.js): every question of the task shows it between the question and the answers.
// On a state test that does not use simulations the same figure is the finished data table of the planned trials.
// SIMQ lists single questions, for tasks where only some questions use the data.
const SIMOF = { puddle: 'puddle' }, SIMQ = { 's5-0518': 'bass', 's5-0519': 'bass', 's5-0520': 'bass', 's5-0522': 'bass', 's5-0523': 'bass', 's5-0534': 'phone', 's5-0535': 'phone', 's5-0536': 'phone', 's5-0538': 'phone', 's5-0539': 'phone',
  's5-0527': 'powder', 's5-0528': 'powder', 's5-0531': 'powder',
  's5-0502': 'bridge', 's5-0503': 'bridge', 's5-0504': 'bridge', 's5-0506': 'bridge', 's5-0507': 'bridge' };
for (const it of B.items) { const id = it.ma && (SIMQ[it.id] || SIMOF[it.psg]); if (id && !it.fig) it.fig = { k: 'sim', id }; }
}
