/* Grade 3 science, part 3: seven more investigation sets.

   WHY: Nick, 2026-12-25: "Richer science questions" (card choice "Deepen science question banks"). Grade 3 had one
   set for each of its ten topics, so a child met the same story again after a few tests. These seven add a second
   story where the first ten left a standard without one: static electricity (3-PS2-3), a design problem solved with
   magnets (3-PS2-4), the life cycle of a flowering plant (3-LS1-1), a trait changed by the environment (3-LS3-2),
   a habitat that changes (3-LS4-3), weather records used to make a choice (3-ESS2-1) and a design that lowers the
   damage from a flood (3-ESS3-1). Format as in s4d.js: a short passage, one data table, five questions and one
   written answer of two or three sentences. This file loads after OWL_SCI.finish('S3') has run, so answer
   positions are final as written (a multiple-choice answer of 0 is shuffled when the question is shown).

   Written for third graders: short sentences, everyday words, small numbers. Every storyline, table and question
   is Owlmark's own. The children, the school, Willow Pond and all test results are made up for practice. No state
   or vendor question was copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-25 unless a date is given):
   - National Weather Service, lightning science experiments (read 2026-12-23, see s3.js): a balloon rubbed on
     hair, wool or fur picks up an electric charge and can then pull on light things without touching them.
   - National MagLab, "Magnet Exploration" (read 2026-12-23, see s3.js): a magnet attracts things that contain
     iron, nickel or cobalt, such as steel paper clips. It does not attract plastic.
   - Utah State University Extension, "How to Grow Beans in Your Garden" (plant seeds 1 inch deep; "Seedlings will
     emerge in 7-10 days"; "Bush beans require 50-60 days to mature"; "Pods are ready for harvest about 7-14 days
     after flowering"; for dry beans "delay harvest until pods are yellow and dry")
     https://extension.usu.edu/yardandgarden/research/beans-in-the-garden.pdf
   - U.S. Botanic Garden, "Flower to seed" (read 2026-12-23, see s3.js): a seed holds a young plant and food; part
     of the flower swells into a fruit and the seeds grow inside it.
   - University of Minnesota Extension, "Marigolds" (marigolds need full sun all day to bloom all season; French
     marigolds are usually 6 to 12 inches tall; blossoms can be orange, yellow, red or gold)
     https://extension.umn.edu/flowers/marigolds
   - National Park Service, "Dragonfly Larvae" ("Dragonfly larvae live underwater before emerging as adults";
     "dragonflies spend most of their life in the water as larvae") https://www.nps.gov/articles/dragonfly-larvae.htm
   - National Park Service, Cabrillo, amphibians (read 2026-12-23, see s3.js): most frogs lay eggs in water, and
     tadpoles breathe with gills.
   - National Park Service, Joshua Tree, "Reptiles" (scales greatly slow water loss through the skin; most reptiles
     get the water they need from their food) https://www.nps.gov/jotr/learn/nature/reptiles.htm
   - U.S. Army Corps of Engineers, "Flood Fighting: How To Use Sandbags" (offset each layer by one-half of a bag;
     "Stagger the joint connections"; "stamp into place to eliminate voids, and form a tight seal"; "Sandbag
     construction does not guarantee a water-tight seal, but is satisfactory for use in most situations")
     https://www.nww.usace.army.mil/Portals/28/docs/Missions/Flood%20Assistance/20180205_FloodFighting_HowToUseSandbags.pdf */
{
const P = 'ps', L = 'ls', E = 'es', B = window.OWL_BANK.S3;
const base = (id, cat, code, psg) => ({ id, cat, psg, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code } });
const mc = (id, cat, code, psg, stem, choices, why) => ({ ...base(id, cat, code, psg), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, cat, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, code, psg, stem, tiles, bins, answer, why) => ({ ...base(id, cat, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2 });
const write = (id, cat, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write two or three sentences.', diff: 3 });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const SE = '3-PS2-3', MD = '3-PS2-4', LC = '3-LS1-1', TE = '3-LS3-2', HB = '3-LS4-3', WE = '3-ESS2-1', HZ = '3-ESS3-1';

Object.assign(B.passages, {
  g3balloon: { title: 'The Balloon and the Paper Bits', paras: [
    'Mia rubs a balloon on a wool sweater. Then she holds the balloon just above some tiny bits of paper. Some of the bits jump up and stick to the balloon! The balloon never touched them.',
    'Rubbing gives the balloon an electric charge. A charged balloon can pull on light things that are close to it. This pull is a force.',
    'Mia wants to know if more rubbing makes a stronger pull. She puts 20 bits of paper on a desk. She rubs the balloon and holds it 2 centimeters above the paper. Then she counts the bits that jump up. The table shows her four tests.',
    'Last, Mia rubs the balloon 20 times again. This time she holds it 10 centimeters above the paper. No bits jump up. When she lowers the balloon to 2 centimeters, many bits jump up.'],
    fig: tbl(['Number of rubs', 'Bits of paper that jumped up'], [['0', '0'], ['5', '4'], ['10', '9'], ['20', '15']], 'Mia\'s balloon tests (balloon 2 centimeters above the paper)') },
  g3latch: { title: 'A Latch for the Art Box', paras: [
    'The lid of the class art box keeps popping open. Crayons spill when someone carries the box. The class wants a latch that holds the lid shut. A third grader must still be able to open the lid with one hand.',
    'The students know that a magnet pulls on steel. They glue a small steel plate inside the lid. Then they try different numbers of magnets on the edge of the box.',
    'They test each design in two ways. First they shake the box five times. Then five students each try to open the lid with one hand. The table shows the results.',
    'The class also tries Design B with a plastic plate in place of the steel plate. With the plastic plate, the lid does not stay shut at all.'],
    fig: tbl(['Design', 'Magnets', 'Stayed shut?', 'Students who could open it'], [['A', '1', 'No', '5 of 5'], ['B', '2', 'Yes', '5 of 5'], ['C', '4', 'Yes', '1 of 5']], 'Tests of three latch designs') },
  g3bean: { title: 'From Bean to Bean', paras: [
    'In May a class plants bean seeds in the school garden. A bean seed has a tiny young plant inside it. The seed also holds food for the young plant.',
    'The students visit the garden often and keep a log. The table shows what they saw.',
    'By fall the bean plants are brown and dead. But the class has a jar of new seeds to plant next spring.'],
    fig: tbl(['When', 'What the class saw'], [['Day 1', 'We planted each seed 1 inch deep.'], ['Day 8', 'A small plant came up. Two leaves opened.'], ['Day 44', 'The plants were tall and leafy. White flowers opened.'], ['Day 54', 'Long green pods hung where the flowers had been.'], ['End of summer', 'The pods were yellow and dry. Each pod held 5 hard seeds.']], 'Bean plant log') },
  g3sun: { title: 'Seeds from One Flower', paras: [
    'Leo saved the seeds from one orange marigold flower. Marigolds are garden plants. They need a lot of sunlight to bloom well.',
    'In spring Leo planted the seeds in three pots. He put four seeds in each pot. He used the same soil and gave every pot the same amount of water. Then he put each pot in a different place.',
    'After ten weeks Leo counted the flowers in each pot. He also wrote down their color. The table shows what he found.'],
    fig: tbl(['Where the pot stood', 'Sun each day', 'Flowers', 'Flower color'], [['On the sunny porch', '8 hours', '14', 'Orange'], ['Under the maple tree', '3 hours', '5', 'Orange'], ['By the shady wall', '1 hour', '1', 'Orange']], 'Leo\'s three pots after ten weeks') },
  g3pond: { title: 'The Summer the Pond Dried Up', paras: [
    'Willow Pond is a small pond at the edge of a field. Fish, frogs and young dragonflies live in the water. Grasshoppers and lizards live in the grass around the pond. Willow Pond is a made-up place.',
    'Frogs lay their eggs in water, and their tadpoles grow there. Young dragonflies live under the water too. Lizards are different. Their scaly skin holds water in, and they get water from their food.',
    'One year very little rain fell. By August the pond was only a patch of cracked mud. A class counts the animals at the pond every August. The table shows the counts for a rainy year and for the dry year.'],
    fig: tbl(['Animal', 'Rainy year', 'Dry year'], [['Fish', '40', '0'], ['Frogs', '25', '6'], ['Dragonflies', '30', '8'], ['Grasshoppers', '50', '55'], ['Lizards', '12', '14']], 'Animals counted at Willow Pond in August') },
  g3field: { title: 'Picking a Month for Field Day', paras: [
    'Cedar Hill School holds a Field Day every spring. The children run races and play games outside all afternoon. The principal asks the third grade to pick the best month for it.',
    'The class has kept weather records for three years. The students find the usual weather for April, May and June. Cedar Hill School is a made-up school.',
    'The table shows what they found.'],
    fig: tbl(['Month', 'Usual afternoon', 'Rainy days', 'Very windy days'], [['April', '58 °F', '14', '9'], ['May', '72 °F', '6', '3'], ['June', '91 °F', '4', '2']], 'Usual weather at Cedar Hill School') },
  g3bags: { title: 'Holding Back the Water', paras: [
    'When a river floods, water can flow into streets and homes. People often stack bags of sand to hold the water back. Flood workers shift each new row by half a bag, the way bricks are laid. They also stamp on the bags to press them tightly together.',
    'A class tests these ideas with a model. The students put a toy house at one end of a long tray. They build a wall across the tray with small bags of sand. Then they pour 1,000 milliliters of water into the other end.',
    'After one minute they measure the water that got past the wall. The table shows the results.'],
    fig: tbl(['Wall', 'Water that got past'], [['No wall', '1,000 mL'], ['Bags stacked straight up', '300 mL'], ['Top row shifted like bricks', '120 mL'], ['Shifted like bricks and pressed down', '40 mL']], 'Model flood test (mL = milliliters)') }
});
const NEW = [
  // ===== The Balloon and the Paper Bits (3-PS2-3) =====
  mc('s3-0128', P, SE, 'g3balloon', 'Which test made the most bits of paper jump up?', ['The test with 20 rubs', 'The test with 10 rubs', 'The test with 5 rubs', 'The test with 0 rubs'],
    'Step 1: Look at the column "Bits of paper that jumped up" in the table. Find the biggest number.\nStep 2: The numbers are 0, 4, 9 and 15. The biggest is 15.\nStep 3: The 15 is in the row for 20 rubs.\nWhy: A table lets you compare the results of each test.'),
  mc('s3-0129', P, SE, 'g3balloon', 'What pattern does the table show?', ['More rubs made more bits of paper jump up.', 'More rubs made fewer bits of paper jump up.', 'The number of rubs did not change anything.', 'The paper jumped only when the balloon was not rubbed.'],
    'Step 1: Read down the table. Watch what happens to the bits of paper as the rubs go up.\nStep 2: The rubs go 0, 5, 10, 20. The bits go 0, 4, 9, 15.\nStep 3: Both numbers get bigger together. More rubs made more bits jump up.\nWhy: More rubbing gives the balloon more charge, so its pull is stronger.'),
  drop('s3-0130', P, SE, 'g3balloon', 'Complete the sentences.', 'The balloon pulled on the paper {0} touching it. With 0 rubs, {1} bits jumped up. A balloon that has not been rubbed has {2} pull on the paper.',
    [['by', 'without'], ['20', '4', '0'], ['a strong', 'no']], ['without', '0', 'no'],
    'Step 1: Read the first paragraph. Then find the row for 0 rubs in the table.\nStep 2: The balloon was held above the paper, so it pulled without touching.\nStep 3: With 0 rubs, 0 bits jumped up. A balloon with no charge does not pull on the paper.\nWhy: The pull comes from the electric charge that rubbing gives the balloon.'),
  multi('s3-0131', P, SE, 'g3balloon', 'Select the TWO things Mia kept the same in the four tests in the table.', ['How many times she rubbed the balloon', 'How high she held the balloon above the paper', 'How many bits of paper jumped up', 'How many bits of paper were on the desk', 'How strong the pull was'], [1, 3],
    'Step 1: Read the third paragraph. Look for what Mia did the same way each time.\nStep 2: She held the balloon 2 centimeters above the paper in every test in the table.\nStep 3: She put 20 bits of paper on the desk each time. Only the number of rubs changed.\nWhy: In a fair test you change one thing and keep the other things the same.'),
  mc('s3-0132', P, SE, 'g3balloon', 'Read the last paragraph again. What does Mia\'s last test show?', ['The pull is weaker when the balloon is farther from the paper.', 'The pull is stronger when the balloon is farther from the paper.', 'The balloon lost all of its charge.', 'Paper bits can jump only one time.'],
    'Step 1: Compare what happened at 10 centimeters with what happened at 2 centimeters.\nStep 2: At 10 centimeters, no bits jumped up. At 2 centimeters, many bits jumped up.\nStep 3: The balloon still had its charge, because it worked up close. So the pull is weaker from far away.\nWhy: The pull of a charged thing gets weaker as the distance grows.'),
  write('s3-0133', P, SE, 'g3balloon', 'Mia says, "A rubbed balloon can move things without touching them." Use her tests to tell why she is right. Then tell one way to make the pull stronger.',
    ['What did the bits of paper do?', 'Did the balloon touch the paper?', 'What made more bits jump up?'],
    ['Says the bits of paper moved (they jumped up to the balloon)', 'Says the balloon did not touch the paper (it was held 2 centimeters above it)', 'Tells one way to make the pull stronger: rub the balloon more times, or hold it closer to the paper'],
    'One good answer: Mia is right. The bits of paper jumped up to the balloon, but the balloon was 2 centimeters above them and never touched them. To make the pull stronger, she can rub the balloon more times.\n\nWhy: An electric charge can push or pull on things without touching them.'),
  // ===== A Latch for the Art Box (3-PS2-4) =====
  mc('s3-0134', P, MD, 'g3latch', 'What problem is the class trying to solve?', ['The lid of the art box pops open, and crayons spill.', 'The art box is too heavy to carry.', 'The crayons in the box are too short.', 'The magnets are too small to see, so the class keeps losing them.'],
    'Step 1: Read the first paragraph. Look for what goes wrong with the art box.\nStep 2: The lid keeps popping open.\nStep 3: When the lid pops open, crayons spill. The class wants a latch to stop that.\nWhy: A design starts with a clear problem to solve.'),
  mc('s3-0135', P, MD, 'g3latch', 'Which design in the table did NOT hold the lid shut when the box was shaken?', ['Design A', 'Design B', 'Design C', 'All three designs held the lid shut.'],
    'Step 1: Find the column "Stayed shut?" in the table. Look for the word "No".\nStep 2: The word "No" is in the row with 1 magnet.\nStep 3: That row is Design A. One magnet did not pull hard enough.\nWhy: A test shows whether a design does its job.'),
  drag('s3-0136', P, MD, 'g3latch', 'Drag each design to the sentence that tells how it did.', ['Design A', 'Design B', 'Design C'],
    ['Stayed shut and was easy to open', 'Stayed shut but was too hard to open', 'Did not stay shut'], [2, 0, 1],
    'Step 1: Read each row of the table. Use both of the last two columns.\nStep 2: Design A did not stay shut. Design B stayed shut, and 5 of 5 students could open it.\nStep 3: Design C stayed shut, but only 1 of 5 students could open it. It was too hard to open.\nWhy: A good design must pass every test, not just one.'),
  multi('s3-0137', P, MD, 'g3latch', 'A good latch for the art box must do TWO things. Select them.', ['Use as many magnets as it can', 'Hold the lid shut when the box is shaken', 'Make the box a new color', 'Hold the lid so tightly that no one can open it', 'Be easy for a third grader to open with one hand'], [1, 4],
    'Step 1: Read the first paragraph again. Find the two things the class wants.\nStep 2: The class wants a latch that holds the lid shut.\nStep 3: A third grader must still be able to open the lid with one hand. The table has one test for each of these.\nWhy: A design problem tells what a good answer must do.'),
  mc('s3-0138', P, MD, 'g3latch', 'With a plastic plate in place of the steel plate, the lid did not stay shut. Why?', ['A magnet pulls on steel, but it does not pull on plastic.', 'Plastic is heavier than steel.', 'The magnets stopped working after they were used with the steel.', 'Plastic pushes magnets away.'],
    'Step 1: Read the last paragraph. Think about what a magnet pulls on.\nStep 2: A magnet pulls on some metals, such as the iron in steel.\nStep 3: A magnet does not pull on plastic. So the magnets had nothing to hold, and the lid opened.\nWhy: A magnet latch works only if the other part is a metal that magnets pull on.'),
  write('s3-0139', P, MD, 'g3latch', 'Which design should the class use? Use the table to tell why. Then tell why Design C is not the best one, even though it has the most magnets.',
    ['Which design stayed shut?', 'How many students could open each one?', 'What is wrong with Design C?'],
    ['Chooses Design B', 'Gives the reason from the table: Design B stayed shut when shaken, and 5 of 5 students could open it', 'Says Design C is too hard to open (only 1 of 5 students could open it)'],
    'One good answer: The class should use Design B. It stayed shut when the box was shaken, and all 5 students could open it. Design C also stayed shut, but only 1 of 5 students could open it, so it is too hard to open.\n\nWhy: The best design is the one that solves the whole problem.'),
  // ===== From Bean to Bean (3-LS1-1) =====
  mc('s3-0140', L, LC, 'g3bean', 'What did the class see on Day 8?', ['A small plant came up out of the soil.', 'White flowers opened.', 'Long green pods hung on the plants.', 'The pods turned yellow and dry.'],
    'Step 1: Find the row for Day 8 in the log.\nStep 2: Read across the row.\nStep 3: On Day 8 a small plant came up, and two leaves opened. The seed had sprouted.\nWhy: A new plant begins its life when a seed sprouts.'),
  mc('s3-0141', L, LC, 'g3bean', 'Where on the plants did the pods grow?', ['Where the flowers had been', 'On the roots, under the soil', 'Inside the first two leaves', 'On the old seed'],
    'Step 1: Find the row for Day 54 in the log. Read where the pods hung.\nStep 2: The log says the pods hung where the flowers had been.\nStep 3: So each pod grew from a flower.\nWhy: A flower is the part of a plant that makes a fruit, and the seeds grow inside the fruit. A bean pod is a fruit.'),
  drag('s3-0142', L, LC, 'g3bean', 'Drag each sentence to the part of the bean plant\'s life that it tells about.', ['Flowers make pods with new seeds inside.', 'The plant turns brown and dries up.', 'A seed sprouts.', 'The plant gets taller and grows more leaves.'],
    ['The start of life', 'Growing', 'Making new plants', 'Dying'], [2, 3, 0, 1],
    'Step 1: Use the log. Put the sentences in the order they happened.\nStep 2: First a seed sprouts. That is the start of a plant\'s life. Then the plant gets taller and leafier. That is growing.\nStep 3: Next the flowers make pods with seeds. That is making new plants. Last the plant turns brown and dies.\nWhy: Every plant has a life cycle: it starts life, grows, makes new plants and dies.'),
  multi('s3-0143', L, LC, 'g3bean', 'Select the TWO statements that the log supports.', ['The pods grew before the leaves.', 'The plants made flowers before they made pods.', 'The plants made new seeds on Day 8.', 'The class planted the seeds at the end of summer.', 'New seeds grew inside the pods.'], [1, 4],
    'Step 1: Check each statement against the rows of the log.\nStep 2: Flowers opened on Day 44. Pods hung on the plants on Day 54. So the flowers came first.\nStep 3: At the end of summer each dry pod held 5 hard seeds. So new seeds grew inside the pods.\nWhy: The parts of a plant\'s life happen in the same order every time.'),
  mc('s3-0144', L, LC, 'g3bean', 'A butterfly and a bean plant look very different. What is the same about their lives?', ['Both start life, grow, make young and die.', 'Both hatch from eggs on a leaf.', 'Both make flowers and pods.', 'Both live for many years.'],
    'Step 1: Think about the big parts of the bean plant\'s life in the log.\nStep 2: The bean plant sprouted, grew, made seeds for new plants and died.\nStep 3: A butterfly hatches, grows, lays eggs for new butterflies and dies. The big parts are the same.\nWhy: Living things have different life cycles, but all of them start life, grow, make young and die.'),
  write('s3-0145', L, LC, 'g3bean', 'The bean plants died in the fall. Tell how there can still be bean plants in the garden next year. Use the log.',
    ['What did the plants make before they died?', 'Where were the new seeds?', 'What can the class do with the seeds?'],
    ['Says the plants made new seeds before they died', 'Uses the log: the flowers made pods, and each dry pod held 5 hard seeds', 'Says the seeds can be planted and will grow into new bean plants'],
    'One good answer: The plants made new seeds before they died. The flowers made pods, and each dry pod held 5 hard seeds. Next spring the class can plant the seeds, and new bean plants will grow.\n\nWhy: A life cycle goes around again and again, because living things make young before they die.'),
  // ===== Seeds from One Flower (3-LS3-2) =====
  mc('s3-0146', L, TE, 'g3sun', 'Which pot had the most flowers?', ['The pot on the sunny porch', 'The pot under the maple tree', 'The pot by the shady wall', 'All three pots had the same number.'],
    'Step 1: Find the column "Flowers" in the table. Look for the biggest number.\nStep 2: The numbers are 14, 5 and 1. The biggest is 14.\nStep 3: The 14 is in the row for the sunny porch.\nWhy: A table lets you compare what happened in each place.'),
  mc('s3-0147', L, TE, 'g3sun', 'What was the same about the flowers in all three pots?', ['Their color', 'Their number', 'The hours of sun they got', 'The place where they grew'],
    'Step 1: Read down each column of the table. Find a column where every row says the same thing.\nStep 2: The hours of sun are 8, 3 and 1. The flowers are 14, 5 and 1. These are different.\nStep 3: The last column says "Orange" three times. The color was the same.\nWhy: The seeds all came from one orange flower, and young plants get traits such as flower color from their parent.'),
  drop('s3-0148', L, TE, 'g3sun', 'Complete the sentences.', 'Every flower was orange, like the parent flower. Flower color is a trait the plants got from {0}. The pots had different numbers of flowers. The number of flowers was changed by {1}.',
    [['the soil', 'their parent plant', 'the pot'], ['the amount of sunlight', 'the color of the seeds', 'the amount of water']], ['their parent plant', 'the amount of sunlight'],
    'Step 1: Use the table. Ask what was different for the three pots.\nStep 2: The flower color was the same as the parent flower in every pot. The plants got that trait from their parent.\nStep 3: The pots got 8 hours, 3 hours and 1 hour of sun. They had 14, 5 and 1 flowers. Sunlight changed the number of flowers.\nWhy: Some traits come from parents. Other traits are changed by the place where a living thing grows.'),
  multi('s3-0149', L, TE, 'g3sun', 'Select the TWO things Leo kept the same for every pot.', ['The soil', 'The hours of sun each day', 'The amount of water', 'The number of flowers', 'The place where the pot stood'], [0, 2],
    'Step 1: Read the second paragraph. Look for the word "same".\nStep 2: Leo used the same soil in every pot.\nStep 3: He gave every pot the same amount of water. Only the place, and so the sunlight, was different. That is why the table can show what sunlight does.\nWhy: In a fair test you change one thing and keep the other things the same.'),
  mc('s3-0150', L, TE, 'g3sun', 'Leo moves the pot by the shady wall to the sunny porch for the rest of the summer. What will most likely happen?', ['The plants will grow more flowers, and the flowers will be orange.', 'The plants will grow more flowers, and the flowers will be blue.', 'The plants will grow fewer flowers.', 'Nothing about the plants will change.'],
    'Step 1: Look at the row for the sunny porch in the table. That is the place the pot is going.\nStep 2: Plants with 8 hours of sun grew 14 flowers. Plants with 1 hour grew only 1. More sun should bring more flowers.\nStep 3: The color will stay orange, because color comes from the parent plant.\nWhy: A change in the place where a plant grows can change some traits, but not the ones it got from its parent.'),
  write('s3-0151', L, TE, 'g3sun', 'Leo\'s sister says, "The plants by the shady wall grew from bad seeds." Use the table to tell why she is not right. What made those plants have so few flowers?',
    ['Where did all of the seeds come from?', 'How much sun did each pot get?', 'How many flowers did each pot grow?'],
    ['Says the seeds were alike: they all came from the same flower', 'Uses data from the table: the pot with 8 hours of sun had 14 flowers, and the pot with 1 hour of sun had 1 flower', 'Says too little sunlight (the place where the plants grew) caused the few flowers'],
    'One good answer: The seeds were not bad. All of the seeds came from the same flower. The pot with 8 hours of sun grew 14 flowers, but the pot with 1 hour of sun grew only 1. The plants by the wall had few flowers because they got too little sunlight.\n\nWhy: The place where a living thing grows can change its traits.'),
  // ===== The Summer the Pond Dried Up (3-LS4-3) =====
  mc('s3-0152', L, HB, 'g3pond', 'Which animal was not found at all in the dry year?', ['Fish', 'Frogs', 'Lizards', 'Grasshoppers'],
    'Step 1: Find the column "Dry year" in the table. Look for a zero.\nStep 2: The numbers are 0, 6, 8, 55 and 14.\nStep 3: The 0 is in the first row. No fish were found.\nWhy: When a habitat changes, some kinds of animals cannot live there any more.'),
  mc('s3-0153', L, HB, 'g3pond', 'Why were the fish gone in the dry year?', ['Fish must live in water, and the water was gone.', 'The fish walked to the field.', 'The lizards ate all of the fish.', 'The mud was too cold for fish, so they swam to a warmer part.'],
    'Step 1: Read the third paragraph. What happened to the pond?\nStep 2: The pond dried up. Only cracked mud was left.\nStep 3: Fish live and breathe in water. With no water, the 40 fish in the table dropped to 0.\nWhy: An animal can live only where its habitat gives it what it needs.'),
  drag('s3-0154', L, HB, 'g3pond', 'Drag each animal to the sentence that tells how it did in the dry year.', ['Fish', 'Frogs', 'Lizards'],
    ['Did well', 'Some lived, but far fewer than before', 'None lived there'], [2, 1, 0],
    'Step 1: Compare the two numbers in the table for each animal.\nStep 2: Fish went from 40 to 0. None lived there. Frogs went from 25 to 6. Some lived, but far fewer.\nStep 3: Lizards went from 12 to 14. They did well.\nWhy: In one habitat, some animals do well, some do less well and some cannot live at all.'),
  multi('s3-0155', L, HB, 'g3pond', 'Select the TWO animals that did well in the dry year.', ['Fish', 'Grasshoppers', 'Frogs', 'Lizards', 'Dragonflies'], [1, 3],
    'Step 1: Look in the table for animals whose numbers did not drop.\nStep 2: Grasshoppers went from 50 to 55.\nStep 3: Lizards went from 12 to 14. These two live in the grass and do not need the pond. The other three dropped.\nWhy: Animals that do not need water to live in can do well when a pond dries up.'),
  mc('s3-0156', L, HB, 'g3pond', 'Next year a lot of rain falls, and the pond fills again. Which animals will most likely be counted in bigger numbers than in the dry year?', ['Frogs and dragonflies, because their young grow in water', 'Grasshoppers and lizards, because they need a pond', 'No animals, because a pond can never come back', 'Only the animals that live in the grass'],
    'Step 1: Read the second paragraph. Which animals need the water for their young?\nStep 2: Frogs lay their eggs in water. Young dragonflies live under the water.\nStep 3: In the table, both dropped when the pond dried up. With water again, more of their young can grow.\nWhy: When a habitat gives animals what they need again, their numbers can grow.'),
  write('s3-0157', L, HB, 'g3pond', 'Use the table to explain this sentence: "When a habitat changes, some animals do well, some do less well and some cannot live there at all."',
    ['Which animal did well? Give its numbers.', 'Which animal did less well?', 'Which animal could not live there?'],
    ['Names an animal that did well and gives its numbers (grasshoppers 50 to 55, or lizards 12 to 14)', 'Names an animal that did less well and gives its numbers (frogs 25 to 6, or dragonflies 30 to 8)', 'Says the fish could not live there at all (40 to 0) because the water was gone'],
    'One good answer: When the pond dried up, the lizards did well. Their number went from 12 to 14. The frogs did less well and dropped from 25 to 6. The fish could not live there at all, because they need water. Their number went from 40 to 0.\n\nWhy: Each kind of animal needs different things from its habitat, so a change helps some and hurts others.'),
  // ===== Picking a Month for Field Day (3-ESS2-1) =====
  mc('s3-0158', E, WE, 'g3field', 'Which month had the most rainy days?', ['April', 'May', 'June', 'May and June had the same number.'],
    'Step 1: Find the column "Rainy days" in the table. Look for the biggest number.\nStep 2: The numbers are 14, 6 and 4.\nStep 3: The biggest number, 14, is in the first row.\nWhy: Weather records show which times of year are wet and which are dry.'),
  mc('s3-0159', E, WE, 'g3field', 'How many more rainy days does April have than May?', ['8', '20', '6', '10'],
    'Step 1: Find the rainy days for the two months in the table.\nStep 2: April has 14 rainy days. May has 6.\nStep 3: Subtract: 14 - 6 = 8 more rainy days.\nWhy: Comparing numbers shows how much the weather changes from month to month.'),
  drop('s3-0160', E, WE, 'g3field', 'Complete the sentences.', 'June is the {0} month in the table. June also has the {1} rainy days.',
    [['coolest', 'warmest'], ['fewest', 'most']], ['warmest', 'fewest'],
    'Step 1: Find the row for June. Compare its numbers with the other two rows.\nStep 2: The afternoons are 58 °F, 72 °F and 91 °F. June has the highest number, so it is the warmest.\nStep 3: The rainy days are 14, 6 and 4. June has the smallest number, so it has the fewest.\nWhy: One row of a table can tell several things about a month.'),
  multi('s3-0161', E, WE, 'g3field', 'Select the TWO reasons that April is a poor choice for Field Day.', ['It has the most rainy days.', 'It is the hottest month.', 'It has no wind.', 'It has the most very windy days.', 'It has the fewest rainy days.'], [0, 3],
    'Step 1: Read the row for April. Compare each number with May and June.\nStep 2: April has 14 rainy days. That is more than May or June.\nStep 3: April has 9 very windy days. That is also the most. April is the coolest month, not the hottest.\nWhy: Rain and strong wind can spoil a day of games outside.'),
  mc('s3-0162', E, WE, 'g3field', 'The class makes a bar graph of the rainy days. Which month has the shortest bar?', ['June', 'April', 'May', 'All of the bars are the same.'],
    'Step 1: The shortest bar goes with the smallest number. Look at the column "Rainy days".\nStep 2: The numbers are 14, 6 and 4.\nStep 3: The smallest number is 4, in the last row of the table.\nWhy: In a bar graph, a taller bar means a bigger number and a shorter bar means a smaller number.'),
  write('s3-0163', E, WE, 'g3field', 'The principal wants a day that is not too hot, not too cold and likely to be dry. Which month should the class pick? Use numbers from the table.',
    ['Which month is not too hot and not too cold?', 'How many rainy days does it have?', 'What is wrong with the other two months?'],
    ['Picks May', 'Uses the temperature: May is about 72 °F, while April is cool (58 °F) and June is hot (91 °F)', 'Uses the rainy days: May has 6, far fewer than April (14)'],
    'One good answer: The class should pick May. A usual afternoon in May is 72 °F. April is cool at 58 °F, and June is hot at 91 °F. May has only 6 rainy days, but April has 14.\n\nWhy: Records of past weather help people plan, because the weather follows a pattern from year to year.'),
  // ===== Holding Back the Water (3-ESS3-1) =====
  mc('s3-0164', E, HZ, 'g3bags', 'Which wall let the least water get past?', ['The wall that was shifted like bricks and pressed down', 'The wall with the top row shifted like bricks', 'The wall with bags stacked straight up', 'No wall'],
    'Step 1: Look at the column "Water that got past" in the table. Find the smallest number.\nStep 2: The numbers are 1,000, 300, 120 and 40 milliliters.\nStep 3: The smallest is 40 milliliters, in the last row.\nWhy: The best wall is the one that holds back the most water.'),
  mc('s3-0165', E, HZ, 'g3bags', 'Why did the class do one test with no wall?', ['To see how much water reaches the house when nothing holds it back', 'To keep the toy house dry', 'To use less sand', 'To make the water flow faster, so that the test would be over before the bell'],
    'Step 1: Find the row "No wall" in the table. Think about what that number is for.\nStep 2: With no wall, all 1,000 milliliters got past.\nStep 3: Now the class can compare each wall with that number. Every wall let less water past.\nWhy: To know if a design helps, you must know what happens without it.'),
  drop('s3-0166', E, HZ, 'g3bags', 'Complete the sentences.', 'With no wall, {0} milliliters of water got past. With the best wall, only {1} milliliters got past. The best wall let much {2} water reach the house.',
    [['40', '300', '1,000'], ['120', '40', '300'], ['more', 'less']], ['1,000', '40', 'less'],
    'Step 1: Find the first row and the last row of the table.\nStep 2: With no wall, 1,000 milliliters got past.\nStep 3: With the wall that was shifted and pressed down, only 40 milliliters got past. That is much less water.\nWhy: A good wall of sandbags lowers the harm a flood can do.'),
  multi('s3-0167', E, HZ, 'g3bags', 'Select the TWO changes that made the wall hold back more water.', ['Taking the wall away', 'Shifting the top row, the way bricks are laid', 'Pouring in more water', 'Pressing the bags down tightly', 'Leaving gaps between the bags'], [1, 3],
    'Step 1: Read down the table from the second row. See what the class changed each time.\nStep 2: Bags stacked straight up let 300 milliliters past. Shifting the top row cut that to 120.\nStep 3: Pressing the bags down cut it again, to 40.\nWhy: Shifting the rows covers the gaps, and pressing the bags closes the small spaces between them.'),
  mc('s3-0168', E, HZ, 'g3bags', 'Even the best wall let 40 milliliters of water past. What does this show?', ['A wall of sandbags lowers the harm from a flood, but it may not stop all of the water.', 'Sandbags do not help at all.', 'Sandbags stop every drop of water, so a town behind a wall like this one is always safe.', 'The toy house was never in danger.'],
    'Step 1: Compare the last row of the table with the first row.\nStep 2: The best wall cut the water from 1,000 milliliters to 40. That is a big help.\nStep 3: But 40 milliliters still got past. The wall did not stop all of the water.\nWhy: A design can make a weather hazard less harmful, even when it cannot take the danger away.'),
  write('s3-0169', E, HZ, 'g3bags', 'A town near a river asks the class for help before a flood. What should the class tell the town about stacking bags of sand? Use the test results.',
    ['How should each new row be placed?', 'What should be done to the bags?', 'How much water got past the best wall?'],
    ['Says to shift each new row, the way bricks are laid', 'Says to press (or stamp) the bags down tightly', 'Uses the results: this wall let only 40 milliliters past, while bags stacked straight up let 300 past (or no wall let 1,000 past)'],
    'One good answer: The town should shift each new row of bags, the way bricks are laid. Then people should press the bags down tightly. In our test, this wall let only 40 milliliters of water past. Bags stacked straight up let 300 milliliters past.\n\nWhy: Testing models helps people choose a design that lowers the harm from a weather hazard.')
];
for (const it of NEW) B.items.push(it);
}
