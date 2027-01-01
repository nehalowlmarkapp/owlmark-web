/* Grade 5 science for Florida, part 2 (2026-12-23). Loaded after s5-ga.js.

   WHY: Florida's own grade 5 science sample questions (12) and the 2025 released Statewide Science Assessment
   (44 questions), captured by the site owner from the state's practice site, were compared with our Florida practice
   test. They were used ONLY to judge coverage, format and level: every question here is Owlmark's own.
   What the comparison showed: every question is multiple choice with four options; most open with a short scenario,
   and about a quarter have a table or diagram; about nine of 44 ask about how an investigation is planned, repeated,
   improved or supported by evidence. Skills on the released test that our Florida test did not yet ask about:
   sound and pitch, how plants respond to light and gravity, how to make a solid dissolve faster, people's good and bad
   effects on an ecosystem, learned and inherited behavior, and classifying animals (the last two now come from
   s5-ga.js). This file adds questions for the others and more Nature of Science questions.

   FACTS CHECKED (2026-12-23):
   - NASA, "Good Vibrations" educator guide (all sounds are produced by vibrating objects; pitch depends on how fast
     the object vibrates; a shorter string vibrates faster and has a higher pitch)
   - NASA Technical Reports Server, abstract 20040088310 (shoots grow toward light and away from gravity; roots grow
     toward gravity and away from light)
   - American Chemical Society, Inquiry in Action (checked earlier for s5.js: dissolving; warm water dissolves faster)
   - National Geographic Education, food webs (checked earlier: removing one link affects others)
   Investigation data are made up for practice. Flags: nat keeps these off the Texas test; fl: 'n' = Nature of Science. */
{
const { mc } = window.OWL_SCI;
const B = window.OWL_BANK.S5;
const M = 'me', F = 'fme', O = 'oe';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
const NEW = [
  // ----- Sound (energy topic) -----
  mc('s5-0470', F, 'SC.5.P.10.1', 'A student plucks a rubber band stretched across a box and hears a sound. She then touches the rubber band, and the sound stops. What does this show?',
    ['Sound is produced by a vibrating object.', 'Sound is produced by still objects.', 'Rubber bands store sound.', 'The box absorbs all sound.'],
    'Step 1: When the rubber band was plucked, it moved back and forth very quickly. That motion is vibration.\nStep 2: Touching it stopped the vibration.\nStep 3: The sound stopped at the same moment.\nWhy: All sounds are produced by vibrating objects.'),
  mc('s5-0471', F, 'SC.5.P.10.1', 'A guitar player presses a string against the neck of the guitar so that a shorter part of the string vibrates. How does the sound change?',
    ['The pitch becomes higher.', 'The pitch becomes lower.', 'The sound stops.', 'The pitch stays the same.'],
    'Step 1: Pressing the string makes the vibrating part shorter.\nStep 2: A shorter string vibrates faster.\nStep 3: Faster vibration makes a higher pitch.\nWhy: Pitch depends on how fast an object vibrates.'),
  mc('s5-0472', F, 'SC.5.P.10.1', 'A student stretches four strings of the same kind across a board and plucks each one. The table shows the lengths. Which string makes the lowest pitch?',
    ['String 4', 'String 1', 'String 2', 'String 3'],
    'Step 1: A longer string vibrates more slowly.\nStep 2: Slower vibration makes a lower pitch.\nStep 3: String 4 is the longest, at 60 centimeters.\nWhy: The longer the vibrating string, the lower the pitch.',
    T(['String', 'Length'], [['1', '15 centimeters'], ['2', '30 centimeters'], ['3', '45 centimeters'], ['4', '60 centimeters']])),
  mc('s5-0473', F, 'SC.5.P.10.1', 'A student blows across the tops of four bottles with different amounts of water. Which question is she most likely investigating?',
    ['How does the amount of water in a bottle affect the pitch of the sound?', 'How does the color of a bottle affect its mass?', 'How long does it take until all of the water in a bottle has evaporated?', 'How much water can a bottle hold?'],
    'Step 1: Find what she changed: the amount of water.\nStep 2: Find what she can observe: the sound each bottle makes.\nStep 3: The question links the two.\nWhy: A testable question names what is changed and what is observed.'),
  mc('s5-0474', F, 'SC.5.P.10.2', 'A drummer hits a drum, and grains of rice on the drumhead jump. What causes the rice to move?',
    ['The vibrating drumhead transfers energy to the rice.', 'The rice is attracted to the drumstick each time that it comes near.', 'Gravity pushes the rice up.', 'The rice becomes lighter.'],
    'Step 1: Hitting the drum makes the drumhead vibrate.\nStep 2: The moving drumhead pushes on the rice.\nStep 3: Energy passes from the drumhead to the rice, and the rice moves.\nWhy: Sound is a form of energy, and energy can cause motion.'),
  // ----- How plants respond (plants topic) -----
  mc('s5-0475', O, 'SC.3.L.14.1', 'A potted plant sits beside a window. After two weeks, its stem leans toward the window. What is the plant responding to?',
    ['Light', 'Sound', 'Gravity', 'Wind'],
    'Step 1: Think about what is different on the window side of the plant.\nStep 2: The window is where the light comes from.\nStep 3: The stem bent toward that side.\nStep 4: Stems grow toward light.\nWhy: Plants respond to light by growing toward it, which helps their leaves make food.'),
  mc('s5-0476', O, 'SC.3.L.14.1', 'Wind tips a flowerpot onto its side, and it is left that way. How will the plant most likely grow over the next few weeks?',
    ['The stem will bend and grow upward, and the roots will grow downward.', 'The stem will keep growing sideways.', 'The stem will grow down into the ground.', 'The stem will grow down into the ground, and the roots will grow up into the air.'],
    'Step 1: Plants respond to gravity.\nStep 2: Stems grow up, away from the pull of gravity.\nStep 3: Roots grow down, toward the pull of gravity.\nWhy: Even when a plant is turned, its new growth follows gravity and light.'),
  mc('s5-0477', O, 'SC.3.L.14.1', 'A seed is planted upside down in soil. Which way will its first root grow?',
    ['Down', 'Up', 'Sideways', 'In a circle'],
    'Step 1: A root responds to gravity.\nStep 2: Roots grow toward the pull of gravity.\nStep 3: So the root curves and grows down, no matter how the seed was placed.\nWhy: Roots grow down, where they can reach water and hold the plant in place.'),
  mc('s5-0478', O, 'SC.3.L.14.1', 'A student puts one bean plant in a box with a hole cut in the left side and another in a box with a hole cut in the top. Both get the same water. After ten days the first plant leans left and the second grows straight up. What is the best conclusion?',
    ['The stems grew toward the light coming through the holes.', 'The stems grew away from the light coming through the holes.', 'The boxes pushed the plants.', 'Water made one plant lean.'],
    'Step 1: The only difference was where the hole, and so the light, was.\nStep 2: Each stem grew toward its hole.\nStep 3: So the stems were growing toward the light.\nWhy: A conclusion must match what was changed and what was observed.'),
  // ----- Dissolving faster (solutions topic) -----
  mc('s5-0479', M, '5.6C', 'A student drops a large lump of sugar into a cup of cool water. Which action would make the sugar dissolve faster?',
    ['Crushing the lump into small pieces', 'Using less water', 'Cooling the water with ice', 'Leaving the cup still'],
    'Step 1: Sugar dissolves where water touches it.\nStep 2: Crushing the lump makes many small pieces, so water touches much more of the sugar.\nStep 3: Colder water and no stirring both slow dissolving.\nWhy: Smaller pieces, warmer water and stirring all make a solid dissolve faster.'),
  mc('s5-0480', M, '5.6C', 'The table shows how long one sugar cube took to dissolve in 200 milliliters of water. What conclusion do the data support?',
    ['Sugar dissolves faster in warmer water.', 'Sugar dissolves faster in colder water.', 'Temperature does not affect dissolving.', 'Sugar does not dissolve in warm water.'],
    'Step 1: Read the times: 180 seconds at 10°C, 95 seconds at 30°C and 40 seconds at 50°C.\nStep 2: As the temperature went up, the time went down.\nStep 3: Less time means faster dissolving.\nWhy: Warm water dissolves a solid faster than cold water.',
    T(['Water temperature', 'Time to dissolve'], [['10°C (50°F)', '180 seconds'], ['30°C (86°F)', '95 seconds'], ['50°C (122°F)', '40 seconds']])),
  mc('s5-0481', M, '5.6C', 'A student wants to test whether stirring makes salt dissolve faster. Which setup is a fair test?',
    ['Two cups with the same amount of water at the same temperature and the same amount of salt; stir one and not the other.', 'One cup of hot water that is stirred and one cup of cold water that is not.', 'One cup with a spoonful of salt and a lot of cold water, and one cup with a cup of salt and very little hot water; stir both cups.', 'Two cups that are both stirred.'],
    'Step 1: The question is about stirring, so only stirring should differ.\nStep 2: The water amount, the temperature and the salt amount must be the same.\nStep 3: So the fair test has the same water, the same temperature and the same salt in both cups, and only one cup is stirred.\nWhy: A fair test changes one variable and keeps the others the same.'),
  mc('s5-0482', M, '5.6C', 'A spoonful of salt is stirred into a glass of water until it can no longer be seen. Which statement is correct?',
    ['The salt is still in the water, and the solution has the mass of the water plus the salt.', 'The salt is gone, so the mass of the solution is only the mass that the water had before.', 'The salt turned into water.', 'The salt floated away into the air.'],
    'Step 1: Dissolving breaks the salt into pieces too small to see.\nStep 2: Those pieces spread out in the water.\nStep 3: All of the salt is still there, so its mass is still part of the total.\nWhy: Matter is conserved when a solid dissolves.'),
  // ----- People and ecosystems (ecosystems topic) -----
  mc('s5-0483', O, '5.12A', 'A coastal town wants to help the fish and birds that live along its shore. Which action would most likely have a positive effect on the ecosystem?',
    ['Replanting native mangrove trees along the shore', 'Releasing pet fish that are not native into the bay', 'Spreading extra fertilizer on lawns near the water', 'Clearing shoreline plants to build parking lots'],
    'Step 1: Ask which action gives native animals food or shelter.\nStep 2: Native plants along the shore provide shelter and food.\nStep 3: Animals that are not native, extra fertilizer and clearing plants all harm the organisms living there.\nWhy: People can help an ecosystem by restoring the habitats of native organisms.'),
  mc('s5-0484', O, '5.12A', 'A kind of large snake that is not native is released in a wetland. It has no predators there and eats rabbits and birds. What will most likely happen?',
    ['The number of rabbits and birds will go down.', 'The number of rabbits and birds will go up.', 'Nothing in the wetland will change.', 'The snakes will become plants.'],
    'Step 1: The snake eats rabbits and birds.\nStep 2: Nothing in the wetland eats the snake, so its numbers can grow.\nStep 3: More snakes eat more rabbits and birds.\nWhy: Organisms that are brought into an ecosystem can upset the balance of the food web.'),
  mc('s5-0485', O, '5.12A', 'Fertilizer from farms washes into a lake. Soon a thick layer of algae covers the water, and many fish die. What does this show?',
    ['A human activity on land can harm organisms in the water.', 'Fertilizer always helps fish.', 'Algae are not living things.', 'Lakes are not affected by the land that is around them.'],
    'Step 1: The fertilizer came from farms on land.\nStep 2: Rain washed it into the lake, where it changed the conditions in the water.\nStep 3: The fish were harmed by that change.\nWhy: The parts of an environment are connected, so a change in one place can affect organisms in another.'),
  mc('s5-0486', O, '5.12A', 'A city turns an empty lot into a park with native trees, a pond and flowering plants. A year later, students count more kinds of birds and butterflies there than before. What is the best explanation?',
    ['The park gave the animals food, water and shelter.', 'The animals were brought in by truck.', 'Birds and butterflies do not need habitats.', 'The empty lot had more plants than the park.'],
    'Step 1: Animals live where their needs are met.\nStep 2: The trees, pond and flowers supply food, water and shelter.\nStep 3: More kinds of animals could then live in the park.\nWhy: When people restore habitat, more organisms can survive there.'),
  // ----- Nature of Science -----
  mc('s5-0487', F, 'SC.5.N.1.1', 'Students test which paper towel soaks up the most water. They dip one sheet of Brand A in a cup for 5 seconds and one sheet of Brand B in a bowl for 20 seconds. How can they improve the procedure?',
    ['Dip both brands in the same container for the same amount of time.', 'Use a larger bowl and more water for Brand B than for Brand A.', 'Dip Brand A for less time.', 'Test only Brand A.'],
    'Step 1: They want to compare the brands.\nStep 2: The container and the time were different too, so they cannot tell what caused a difference.\nStep 3: Everything except the brand must be the same.\nWhy: In a fair test only one variable is changed.',
    { fl: 'n' }),
  mc('s5-0488', F, 'SC.5.N.1.1', 'A student measures how far a toy car rolls from a ramp. She gets 82, 85 and 31 centimeters in three trials. What should she do next?',
    ['Repeat the trial, because one result is very different from the others.', 'Report 31 centimeters as the answer.', 'Erase the 31 and write 85.', 'Stop at this point, because three trials are always enough for any kind of test.'],
    'Step 1: Two results are close together: 82 and 85.\nStep 2: The third, 31, is far from them. Something may have gone wrong in that trial.\nStep 3: More trials will show which results can be trusted. Data should never be changed.\nWhy: Scientists repeat trials to check results and to find mistakes.',
    { fl: 'n' }),
  mc('s5-0489', O, 'SC.5.N.2.1', 'Which statement about a pond is an observation rather than an inference?',
    ['There are seven turtles on the log.', 'The turtles are on the log because they are cold.', 'The turtles must be hungry.', 'The pond is probably the best home for turtles.'],
    'Step 1: An observation is something seen, counted or measured.\nStep 2: Counting seven turtles is an observation.\nStep 3: The other statements explain or judge what was seen, so they are inferences or opinions.\nWhy: Observations are the evidence. Inferences are explanations based on that evidence.',
    { fl: 'n' }),
  mc('s5-0490', O, 'SC.5.N.2.2', 'Two groups grow the same kind of seeds and measure the plants after two weeks. Group 1 reports an average height of 12 centimeters. Group 2 reports 5 centimeters. What should the groups do first?',
    ['Compare their procedures to look for differences.', 'Decide that Group 1 is right.', 'Average the two numbers and write down the result.', 'Throw away both results.'],
    'Step 1: Different results often come from different methods.\nStep 2: The groups may have used different amounts of water or light, or measured in different ways.\nStep 3: Comparing procedures shows what was different.\nWhy: Results in science should be repeatable by others, so scientists compare methods when results differ.',
    { fl: 'n' }),
  mc('s5-0491', F, 'SC.5.N.1.1', 'Which question can be answered by doing an experiment?',
    ['Does a ball bounce higher on tile or on carpet?', 'Which ball is the prettiest?', 'Is soccer more fun than basketball?', 'Should every school have a playground?'],
    'Step 1: An experiment needs something that can be changed and something that can be measured.\nStep 2: The floor can be changed, and the bounce height can be measured.\nStep 3: The other questions ask for opinions.\nWhy: Science answers questions that can be tested with evidence.',
    { fl: 'n' }),
  mc('s5-0492', M, 'SC.5.N.2.1', 'A student claims that a metal spoon gets hot faster than a wooden spoon in hot soup. Which evidence would best support the claim?',
    ['Temperature readings of both spoon handles taken each minute', 'A drawing that shows what the two spoons look like in the soup', 'The price of each spoon', 'The opinion of a friend'],
    'Step 1: The claim is about how fast each spoon heats up.\nStep 2: That can be shown by measuring temperature over time.\nStep 3: A drawing, a price and an opinion do not measure heating.\nWhy: A scientific claim must be supported by evidence that can be measured and checked.',
    { fl: 'n' }),
  mc('s5-0493', O, 'SC.5.N.1.1', 'A student wants to learn whether plants grow taller with fertilizer. She gives fertilizer to 5 plants and none to 5 other plants of the same kind. Why does she keep 5 plants without fertilizer?',
    ['To have a group to compare with', 'To save fertilizer', 'To make the experiment shorter', 'Because those plants do not need water'],
    'Step 1: She needs to know how tall the plants would grow without fertilizer.\nStep 2: The 5 plants with no fertilizer show that.\nStep 3: Comparing the two groups shows the effect of the fertilizer.\nWhy: A control group is left unchanged so that results can be compared.',
    { fl: 'n' }),
  mc('s5-0494', F, 'SC.5.N.1.1', 'The table shows a test of how the height of a ramp affects how far a marble rolls. Which step would make the results more trustworthy?',
    ['Doing more than one trial at each height', 'Using a different marble at each height', 'Measuring with a different ruler each time', 'Changing the floor for each trial'],
    'Step 1: The table shows only one trial at each height.\nStep 2: One trial could be affected by a mistake.\nStep 3: Several trials at each height show whether the results repeat.\nWhy: Repeated trials make evidence stronger.',
    { fl: 'n', fig: { k: 'tbl', h: ['Ramp height', 'Trial 1 distance'], rows: [['10 centimeters', '40 centimeters'], ['20 centimeters', '75 centimeters'], ['30 centimeters', '118 centimeters']] } }),
  mc('s5-0495', O, 'SC.5.N.2.1', 'A student writes, "Ants like sugar better than salt." Which data would turn this into a statement supported by evidence?',
    ['A count of the ants at a pile of sugar and at a pile of salt after one hour', 'A sentence saying that ants are smart', 'A picture of an ant from a book', 'A list of all the foods that the student likes to eat, with sugar at the top of it'],
    'Step 1: The statement compares sugar and salt.\nStep 2: Counting the ants at each pile gives numbers that can be compared.\nStep 3: The other choices do not measure what the ants did.\nWhy: Evidence is data from observations or measurements.',
    { fl: 'n' })
];
for (const it of NEW) { it.nat = true; it.flx = true; it.diff = it.fig || it.stem.length > 190 ? 2 : 1; B.items.push(it); }
}
