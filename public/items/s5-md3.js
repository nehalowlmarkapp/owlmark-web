/* Grade 5 science: four more investigation sets, all on grade 5 standards (two on matter, two on living things).
   See s5-md.js for the design notes. Each set = information about one investigation + 6 questions (5 machine scored
   and 1 written answer, 3 points).

   WHY: Arkansas's ATLAS grade 5 science test is 6 clusters (2 Physical, 2 Life, 2 Earth and Space) and 10 stand-alone
   questions on the grade 5 standards only (Arkansas Division of Elementary and Secondary Education, "Science Grade
   3-8 Interim and Summative Blueprint", read 2026-12-24). Owlmark had three Earth sets and one life set on grade 5
   standards, and no physical science set. These sets are also used by the other set-based grade 5 tests.

   Every storyline, table and question is Owlmark's own. The data are made up for practice and agree with the science
   below. No state or vendor question was copied.

   FACTS CHECKED (2026-12-24, plus sources listed in s5.js and s5-md.js):
   - Next Generation Science Standards, grade 5: 5-PS1-1 (matter is made of particles too small to be seen), 5-PS1-2
     (the total weight of matter is conserved when it is heated, cooled or mixed), 5-PS1-3 (identify materials by
     their properties), 5-PS1-4 (whether mixing substances makes a new substance), 5-LS1-1 (plants get the materials
     they need for growth chiefly from air and water), 5-LS2-1 (matter moves among plants, animals, decomposers and the
     environment), with their clarification statements (nextgenscience.org)
   - Texas Education Agency rationales, spring 2026 (mass is conserved in solutions) (see s5.js)
   - Carnegie Mellon University, Gelfand Center, "Suspicious Groceries" teacher notes (baking soda foams with vinegar;
     iodine is the test for starch, so cornstarch gives the strong result)
     https://www.cmu.edu/gelfand/lgc-educational-media/super-sleuths/suspicious-groceries/teacher-notes.html
   - American Chemical Society, middleschoolchemistry.com chapter 6 (a gas forming is a sign of a chemical change;
     baking soda and vinegar) (see s7.js)
   - National Geographic Education, "Food Web" (producers, consumers, decomposers) (see s5.js) */
{
const B = window.OWL_BANK.S5;
const TOPIC = { '5-PS1-1': '5-PS1-1', '5-PS1-2': '5-PS1-2', '5-PS1-3': '5.6A', '5-PS1-4': '5-PS1-4', '5-LS1-1': '5-LS1-1', '5-LS2-1': '5-LS2-1', '5-PS3-1': '5-PS3-1' };
const base = (id, cat, md, code, psg) => ({ id, cat, md, psg, nat: true, pe: code, align: { 'FL-BEST': TOPIC[code], TEKS: TOPIC[code] } });
const mc = (id, cat, md, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'mc', stem, choices, answer, why, diff: 2 });
const multi = (id, cat, md, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, md, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, md, code, psg, stem, tiles, bins, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2 });
const write = (id, cat, md, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, md, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const M = 'me', O = 'oe';
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });

Object.assign(B.passages, {
  mdsugar: { title: 'Where Did the Sugar Go?', paras: [
    'A student stirs a spoonful of sugar into a cup of water. After a minute she cannot see the sugar any more. Her brother says the sugar is gone. She thinks it is still there, and she plans a test.',
    'She puts a cup of water on a balance and finds its mass. She finds the mass of some sugar on a paper. Then she pours the sugar into the water, stirs until the water is clear, and puts the cup and the empty paper back on the balance.',
    'Last, she pours the sugar water into a shallow dish and leaves it by a sunny window. Four days later the water is gone, and white crystals cover the bottom of the dish. She scrapes them onto the balance. The table shows her measurements. The mass of the cup, the paper and the dish has already been subtracted.'],
    fig: tbl(['What she measured', 'Mass'], [['Water, before mixing', '200 grams'], ['Sugar, before mixing', '25 grams'], ['Sugar water, after stirring until clear', '225 grams'], ['White crystals left in the dish after 4 days', '25 grams']], 'Sugar and water') },
  mdpowder: { title: 'The Mystery Powder', paras: [
    'A teacher gives each group three white powders that look almost alike: baking soda, cornstarch and salt. The students test a small scoop of each powder in three ways. They stir it into water. They add drops of vinegar. They add drops of iodine solution, which is brown.',
    'Then the teacher hands out a fourth white powder, labeled Powder X. She tells the class that Powder X is either one of the three powders or a mixture of two of them.',
    'The table shows what one group saw.'],
    fig: tbl(['Powder', 'Stirred into water', 'With vinegar', 'With iodine solution'], [['Baking soda', 'Dissolves; the water is clear', 'Fizzes and bubbles', 'Stays brown'], ['Cornstarch', 'Does not dissolve; the water is cloudy', 'No bubbles', 'Turns blue-black'], ['Salt', 'Dissolves; the water is clear', 'No bubbles', 'Stays brown'], ['Powder X', 'Part dissolves; the water is cloudy', 'Fizzes and bubbles', 'Turns blue-black']], 'Tests of four white powders') },
  mdradish: { title: 'The Radish Pots', paras: [
    'A class wonders where the material in a growing plant comes from. Some students think plants eat soil. To test this idea, each group dries some soil in an oven, finds its mass and fills a pot with it. They plant radish seeds and set the pot by a sunny window. For six weeks they add only water.',
    'At the end, the students pull up the radish plants, brush every bit of soil back into the pot, and find the mass of the plants. Then they dry the soil again and find its mass.',
    'A second pot is treated the same way but is kept in a dark closet. The table shows the results for one group.'],
    fig: tbl(['Pot', 'Dry soil at the start', 'Dry soil after 6 weeks', 'Mass of the plants after 6 weeks'], [['By the sunny window', '400 grams', '399 grams', '62 grams'], ['In the dark closet', '400 grams', '400 grams', '2 grams (thin, pale sprouts that died)']], 'Two pots of radishes') },
  mdjar: { title: 'The Sealed Jar', paras: [
    'A class fills a large glass jar with pond water. The students add gravel from the pond, a few water plants and three small snails. They screw the lid on tightly so that nothing can get in or out. Then they set the jar near a bright window.',
    'The snails eat the plants and the green film that grows on the glass. They leave droppings on the gravel. Tiny living things from the pond water, called bacteria, break down the droppings and dead leaves. Month after month the plants keep growing, and the snails stay alive.',
    'To learn why this works, the class sets up two more sealed jars. The table shows all three jars after eight weeks.'],
    fig: tbl(['Jar', 'What is inside', 'Where it sits', 'After 8 weeks'], [['1', 'Water plants and snails', 'Near a bright window', 'Plants green and growing; snails alive'], ['2', 'Water plants and snails', 'In a dark closet', 'Plants brown and dying; snails dead'], ['3', 'Snails only', 'Near a bright window', 'Snails dead']], 'Three sealed jars') }
});

const NEW = [
  // ===== Set 17: Where Did the Sugar Go? (Physical: 5-PS1-1, 5-PS1-2) =====
  mc('s5-0630', M, 'ps', '5-PS1-2', 'mdsugar', 'Which measurement is the best evidence that the sugar was still in the cup after it could no longer be seen?',
    ['The water looked clear.', 'The sugar water had a mass of 225 grams, the mass of the water plus the mass of the sugar.', 'The water alone had a mass of 200 grams before the sugar was put in and the spoon was used.', 'The spoon was wet.'], 1,
    'Step 1: In the table, add the mass of the water and the mass of the sugar before mixing.\nStep 2: 200 + 25 = 225 grams. The sugar water also had a mass of 225 grams.\nStep 3: If the sugar were gone, the cup would hold only 200 grams. All 25 grams of sugar must still be there.\nWhy: When substances are mixed, the total amount of matter stays the same, even when one of them can no longer be seen.'),
  mc('s5-0631', M, 'ps', '5-PS1-1', 'mdsugar', 'Why can the student no longer see the sugar after it dissolves?',
    ['The sugar turned into water.', 'The sugar was destroyed by stirring.', 'The sugar broke apart into particles too small to see, spread out among the water.', 'The sugar sank into the bottom of the cup, where the light in the room cannot reach it.'], 2,
    'Step 1: Think about what the sugar is made of and what the water does to it.\nStep 2: A grain of sugar is made of a huge number of tiny particles. In water the grain comes apart, and the particles spread out evenly.\nStep 3: Each particle is far too small to see, so the water looks clear. The sugar is still sugar.\nWhy: Matter is made of particles too small to be seen. Dissolving spreads those particles out. It does not destroy them.'),
  mc('s5-0632', M, 'ps', '5-PS1-2', 'mdsugar', 'The student repeats the test with 200 grams of water and 40 grams of sugar. What should the mass of the sugar water be after all the sugar dissolves?',
    ['240 grams', '200 grams', '160 grams', '225 grams'], 0,
    'Step 1: Use the pattern in the table: the mass after mixing equals the two masses before mixing, added together.\nStep 2: 200 grams of water + 40 grams of sugar = 240 grams.\nStep 3: Dissolving does not add or remove matter, so the sugar water has a mass of 240 grams.\nWhy: The total mass of matter is conserved when substances are mixed.'),
  drop('s5-0633', M, 'ps', '5-PS1-2', 'mdsugar', 'Complete the sentences about the dish by the window.', 'After four days the {0} had evaporated into the air. The {1} was left behind, and its mass was {2}.',
    [['water', 'sugar'], ['sugar', 'water'], ['25 grams', '225 grams', '200 grams']], ['water', 'sugar', '25 grams'],
    'Step 1: Read the last row of the table and the third paragraph of the passage.\nStep 2: The water changed to a gas and went into the air. Sugar does not evaporate at room temperature, so it stayed in the dish as crystals.\nStep 3: The crystals had a mass of 25 grams, the same as the sugar that went in.\nWhy: Evaporating the water from a solution gets the dissolved solid back. That shows the solid was there all along.'),
  multi('s5-0634', M, 'ps', '5-PS1-2', 'mdsugar', 'Select the TWO other changes in which the total mass stays the same.',
    ['An ice cube melts inside a sealed bag.', 'Water boils away from an open pot, and only the pot is weighed.', 'Salt is stirred into water in a cup.', 'A student drinks half a glass of juice, and the glass is weighed.', 'A puddle dries up, and the ground is weighed.'], [0, 2],
    'Step 1: For each change, ask whether any matter can leave what is being weighed.\nStep 2: The bag is sealed, so all of the water from the ice is still inside. The salt and the water are both still in the cup.\nStep 3: In the other three, matter leaves: steam leaves the pot, juice leaves the glass, and water vapor leaves the puddle.\nWhy: Matter is conserved when it melts, freezes or is mixed. The measured mass changes only if some matter gets away.'),
  write('s5-0635', M, 'ps', '5-PS1-2', 'mdsugar', 'The brother says, "The sugar is gone." Use two pieces of evidence from the investigation to show that he is wrong, and explain why the sugar cannot be seen.',
    ['What did the balance show after mixing?', 'What was left in the dish?', 'Why can\'t you see dissolved sugar?'],
    ['Uses the mass after mixing as evidence (225 grams = 200 grams of water + 25 grams of sugar)', 'Uses the crystals as evidence (25 grams of sugar was left when the water evaporated)', 'Explains that the sugar broke into particles too small to see that spread through the water'],
    'One good answer: The sugar is not gone. First, the sugar water had a mass of 225 grams, which is the 200 grams of water plus the 25 grams of sugar. Second, when the water evaporated, 25 grams of white crystals were left in the dish. The sugar could not be seen in the water because it had broken into particles too small to see, spread out among the water.\n\nWhy: Matter is made of particles too small to be seen, and the total amount of matter does not change when substances are mixed.'),
  // ===== Set 18: The Mystery Powder (Physical: 5-PS1-3, 5-PS1-4) =====
  mc('s5-0636', M, 'ps', '5-PS1-3', 'mdpowder', 'Which test tells baking soda and salt apart?',
    ['Stirring each powder into water', 'Adding vinegar', 'Adding iodine solution', 'Looking at the color of each powder'], 1,
    'Step 1: In the table, compare the baking soda row and the salt row, one test at a time.\nStep 2: Both dissolve in water, both stay brown with iodine, and both are white. Those tests give the same result.\nStep 3: With vinegar, baking soda fizzes and salt does nothing. Only that test gives different results.\nWhy: To tell two materials apart, use a property that is different for each one.'),
  mc('s5-0637', M, 'ps', '5-PS1-4', 'mdpowder', 'When vinegar is added to baking soda, the mixture fizzes and bubbles. What does this show?',
    ['The baking soda is melting.', 'The vinegar is evaporating.', 'A new substance, a gas, is being formed.', 'The baking soda is dissolving, like salt in water.'], 2,
    'Step 1: Ask what the bubbles are made of. Neither vinegar nor baking soda is a gas.\nStep 2: Bubbles are pockets of gas. The gas was not there before the two were mixed.\nStep 3: So mixing them made a substance that was not there at the start.\nWhy: When two substances are mixed, a new substance with different properties may form. Bubbles of gas are one sign.'),
  mc('s5-0638', M, 'ps', '5-PS1-3', 'mdpowder', 'What is Powder X most likely to be?',
    ['Salt only', 'Baking soda only', 'A mixture of baking soda and cornstarch', 'A mixture of salt and baking soda'], 2,
    'Step 1: Match each result for Powder X to the powder that gives the same result in the table.\nStep 2: Powder X fizzes with vinegar. Only baking soda does that. Powder X turns blue-black with iodine and makes cloudy water. Only cornstarch does that.\nStep 3: No single powder does both, so Powder X must contain both baking soda and cornstarch.\nWhy: A mixture keeps the properties of the materials in it. Testing those properties shows what the mixture contains.'),
  drag('s5-0639', M, 'ps', '5-PS1-3', 'mdpowder', 'Drag each result to the powder that it identifies.',
    ['Turns blue-black with iodine', 'Dissolves in water, no bubbles with vinegar, stays brown with iodine', 'Fizzes with vinegar'],
    ['Baking soda', 'Cornstarch', 'Salt'], [1, 2, 0],
    'Step 1: Find each result in the table and see which powder it belongs to.\nStep 2: Only cornstarch turns blue-black with iodine. Only baking soda fizzes with vinegar.\nStep 3: Salt dissolves but does nothing with vinegar or iodine. That set of three results fits salt alone.\nWhy: Each material has its own set of properties. One clear property, or a set of them, can identify it.'),
  multi('s5-0640', M, 'ps', '5-PS1-3', 'mdpowder', 'Select the TWO reasons the students should test each powder in a clean cup with a clean spoon.',
    ['So that a trace of one powder is not carried into another test', 'So that the powders will dissolve faster', 'So that each result is caused only by the powder being tested', 'So that the vinegar will be stronger', 'So that the powders will change color'], [0, 2],
    'Step 1: Think about what would happen if a spoon with baking soda on it were used for the salt.\nStep 2: The salt test might fizz with vinegar, and the students would record the wrong result for salt.\nStep 3: Clean cups and spoons keep the powders apart, so each result belongs to one powder only.\nWhy: Careful methods keep an investigation fair, so that the evidence can be trusted.'),
  write('s5-0641', M, 'ps', '5-PS1-3', 'mdpowder', 'The teacher gives the class a new white powder, Powder Y. Describe the tests you would do and the results you would expect if Powder Y is salt.',
    ['Which tests did the class use?', 'What does salt do in each test?', 'How do the results rule out the other powders?'],
    ['Names the three tests (stir into water, add vinegar, add iodine solution)', 'Gives the results expected for salt (dissolves and leaves clear water; no bubbles with vinegar; stays brown with iodine)', 'Explains how the results rule out the others (no fizz means no baking soda; no blue-black color and no cloudy water mean no cornstarch)'],
    'One good answer: I would stir Powder Y into water, add vinegar to a second scoop and add iodine solution to a third scoop. If it is salt, it will dissolve and the water will be clear, there will be no bubbles with vinegar, and the iodine will stay brown. No fizzing means it has no baking soda. No blue-black color and no cloudy water mean it has no cornstarch.\n\nWhy: Materials can be identified by their properties.'),
  // ===== Set 19: The Radish Pots (Life: 5-LS1-1) =====
  mc('s5-0642', O, 'ls', '5-LS1-1', 'mdradish', 'In the pot by the window, how did the mass of the dry soil change while the plants gained 62 grams?',
    ['It fell by 62 grams.', 'It fell by only 1 gram.', 'It rose by 62 grams.', 'It fell by 400 grams.'], 1,
    'Step 1: In the table, compare the dry soil at the start with the dry soil after 6 weeks for the window pot.\nStep 2: 400 − 399 = 1 gram. The soil lost only 1 gram.\nStep 3: The plants gained 62 grams in the same time, far more than the soil lost.\nWhy: Comparing two measurements shows whether one change can account for another. Here it cannot.'),
  mc('s5-0643', O, 'ls', '5-LS1-1', 'mdradish', 'What do the results for the window pot show about where the material in the plants came from?',
    ['Almost all of it came from the soil.', 'Most of it came from air and water.', 'It came from the sunlight.', 'It came from the pot.'], 1,
    'Step 1: List what could have supplied material to the plants: soil, water and air.\nStep 2: The table shows the soil gave up only 1 gram, but the plants gained 62 grams. So the soil cannot be the main source.\nStep 3: That leaves the water the students added and the air around the leaves. Sunlight is energy, not material.\nWhy: Plants get the materials they need for growth chiefly from air and water.'),
  mc('s5-0644', O, 'ls', '5-LS1-1', 'mdradish', 'The plants in the closet got the same soil and water but grew into thin, pale sprouts and died. What does this show?',
    ['Plants need light to make the food they use to grow.', 'Plants get all of the material in their bodies from light.', 'Soil in a closet has no water.', 'Radishes cannot sprout in the dark.'], 0,
    'Step 1: Find the one difference between the two pots in the table.\nStep 2: The soil and water were the same. Only the light was different, and the closet plants reached just 2 grams.\nStep 3: The seeds did sprout, using food stored in the seed. Without light they could not make more food, so they stopped growing and died.\nWhy: Plants use the energy of sunlight to make food from air and water. Light supplies energy, and air and water supply the material.'),
  multi('s5-0645', O, 'ls', '5-LS1-1', 'mdradish', 'Select the TWO steps that made the soil measurements trustworthy.',
    ['Drying the soil before finding its mass each time', 'Planting the seeds near a window', 'Brushing every bit of soil from the roots back into the pot', 'Using radishes because they grow fast', 'Measuring the plants at the end'], [0, 2],
    'Step 1: Think about what could change the mass of the soil without the plant using any of it.\nStep 2: Wet soil has more mass than dry soil, so the soil had to be dried both times to compare soil with soil.\nStep 3: Soil stuck to the roots would be counted as lost. Brushing it back kept all of the soil in the measurement.\nWhy: To compare two measurements fairly, everything except the thing being studied must be the same.'),
  drop('s5-0646', O, 'ls', '5-LS1-1', 'mdradish', 'Complete the sentences.', 'A plant takes in {0} through its roots and a gas from the {1} through its leaves. It uses energy from {2} to make food from them.',
    [['water', 'sunlight'], ['air', 'soil'], ['sunlight', 'soil']], ['water', 'air', 'sunlight'],
    'Step 1: Sort the three things a plant uses into materials and energy.\nStep 2: The materials are water, taken in by the roots, and a gas from the air, taken in by the leaves.\nStep 3: The energy comes from sunlight. That is why the closet plants in the table could not keep growing.\nWhy: Plants make their own food from air and water, using the energy of sunlight.'),
  write('s5-0647', O, 'ls', '5-LS1-1', 'mdradish', 'Some students think plants grow by eating soil. Use the data from the window pot to argue for or against this idea, and say where the material in the plants did come from.',
    ['How much mass did the plants gain?', 'How much did the soil lose?', 'What else did the plants take in?'],
    ['States that the plants did not get most of their material from soil', 'Uses both numbers as evidence (the plants gained 62 grams, but the dry soil lost only 1 gram)', 'Says the material came mainly from water and air'],
    'One good answer: The data do not support the idea that plants grow by eating soil. The radish plants gained 62 grams, but the dry soil went only from 400 grams to 399 grams. One gram of soil cannot make 62 grams of plant. The rest of the material came from the water the students added and from the air.\n\nWhy: Plants get the materials they need for growth chiefly from air and water.'),
  // ===== Set 20: The Sealed Jar (Life: 5-LS2-1) =====
  mc('s5-0648', O, 'ls', '5-LS2-1', 'mdjar', 'In Jar 1, what do the water plants provide for the snails?',
    ['Food and oxygen', 'Light and gravel', 'Only a place to hide', 'Droppings'], 0,
    'Step 1: Use the passage: the snails eat the plants and the green film on the glass.\nStep 2: So the plants are food. Plants in light also give off oxygen as they make their food.\nStep 3: The jar is sealed, so the plants are the only source of new food and oxygen for the snails.\nWhy: Plants are producers. They make the food, and release the oxygen, that animals depend on.'),
  mc('s5-0649', O, 'ls', '5-LS2-1', 'mdjar', 'What job do the bacteria do in the jar?',
    ['They make food from sunlight and give most of it to the snails and to the plants.', 'They eat the snails.', 'They break down droppings and dead leaves, returning materials that the plants can use.', 'They keep the lid sealed.'], 2,
    'Step 1: Find what the passage says the bacteria do: they break down droppings and dead leaves.\nStep 2: Living things that break down wastes and dead material are called decomposers.\nStep 3: The material they release goes back into the water and gravel, where the plants take it in again.\nWhy: Decomposers return materials from wastes and dead organisms to the environment, so the materials can be used again.'),
  mc('s5-0650', O, 'ls', '5-LS2-1', 'mdjar', 'Why did the snails in Jar 3 die, even though the jar was near a bright window?',
    ['Snails need darkness to live.', 'With no plants, the snails ran out of food and oxygen.', 'The window made the water so cold that it froze at night.', 'The bacteria ate the gravel.'], 1,
    'Step 1: Compare Jar 3 with Jar 1 in the table. Both sat near the window.\nStep 2: The only difference is that Jar 3 had no plants.\nStep 3: Snails cannot make food or oxygen. Without plants to make them, the snails used up what was in the jar and died.\nWhy: Animals depend on plants for food and oxygen. In a sealed system, removing the producers breaks the cycle.'),
  drag('s5-0651', O, 'ls', '5-LS2-1', 'mdjar', 'Drag each living thing in Jar 1 to its role.',
    ['Snails', 'Bacteria', 'Water plants'],
    ['Producer: makes its own food', 'Consumer: eats other living things', 'Decomposer: breaks down wastes and dead material'], [1, 2, 0],
    'Step 1: Ask how each living thing gets its food.\nStep 2: The water plants make their own food using light, so they are producers. The snails eat the plants, so they are consumers.\nStep 3: The bacteria break down droppings and dead leaves, so they are decomposers.\nWhy: In an ecosystem, matter moves from producers to consumers to decomposers, and back into the environment.'),
  multi('s5-0652', O, 'ls', '5-LS2-1', 'mdjar', 'Select the TWO things that explain why the plants and snails in Jar 2 died.',
    ['Without light, the plants could not make food.', 'The closet was too warm.', 'As the plants died, the snails lost their food and oxygen.', 'The lid let air leak in.', 'The snails ate the gravel.'], [0, 2],
    'Step 1: Compare Jar 2 with Jar 1 in the table. They hold the same things. Only the place differs.\nStep 2: Jar 2 was in the dark. Plants need light to make food, so the plants could not keep growing and began to die.\nStep 3: The snails depend on the plants. As the plants died, the food and oxygen ran out, and the snails died too.\nWhy: Energy from sunlight keeps an ecosystem going. Without it, producers fail, and the consumers that depend on them fail next.'),
  write('s5-0653', O, 'ls', '5-LS2-1', 'mdjar', 'Nothing enters or leaves Jar 1 except light, yet the plants and snails live for months. Explain how matter moves among the plants, the snails, the bacteria and the water so that it is never used up.',
    ['What do the snails take from the plants?', 'What happens to the droppings and dead leaves?', 'What do the plants take back in?'],
    ['Says matter moves from the plants to the snails (the snails eat the plants and use the oxygen the plants release)', 'Says bacteria break down droppings and dead leaves and return materials to the water and gravel', 'Says the plants take those materials (and the gas the snails give off) back in, so the same matter is used again and again'],
    'One good answer: The matter in the jar goes around in a cycle. The plants make food and give off oxygen. The snails eat the plants and use the oxygen. The snails leave droppings, and bacteria break down the droppings and dead leaves. That returns materials to the water and gravel, and the plants take them in again. The same matter is used over and over, so it is never used up.\n\nWhy: Matter cycles among plants, animals, decomposers and the environment.')
];
for (const it of NEW) B.items.push(it);
}
