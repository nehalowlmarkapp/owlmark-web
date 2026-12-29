/* Grade 5 science: the Georgia Standards of Excellence topics that the rest of the grade 5 bank did not cover.
   Loaded after s5-md.js.

   WHAT GEORGIA TESTS (read 2026-12-23): Georgia Milestones Grade 5 Science Assessment Blueprint (GaDOE, July 2025):
   46 points; Earth Science 23% (S5E1), Physical Science 35% (S5P1, S5P2, S5P3), Life Science 42% (S5L1, S5L2, S5L3,
   S5L4); 30 one-point selected-response or technology-enhanced questions, 8 two-point technology-enhanced questions
   (multiple-part, multiple-select, drag-and-drop, drop-down) and 4 field-test questions that do not count.
   Coverage and limits of each standard follow the Georgia Milestones Grade 5 Science Assessment Guide (the unit
   descriptions for "Dynamics of Classification", "Cells and Microorganisms" and "Energy Transfer through Electricity
   and Magnetism"). Its sample questions were used only to judge format and level.

   FACTS CHECKED (2026-12-23):
   - GaDOE Assessment Guide unit texts: vertebrates and invertebrates; fish, amphibians, reptiles, birds, mammals and
     their features; dolphins are mammals and sharks are fish; bats are mammals; amphibian eggs have no shell and are
     laid in water, reptile eggs have shells and are laid on land; plants that make seeds (with or without flowers)
     and plants that make spores (ferns); instincts and learned behaviors; inherited and acquired traits; cell parts
     and their jobs (cell membrane, cell wall, cytoplasm, nucleus, chloroplasts); microscopes and hand lenses;
     microorganisms (bacteria are single cells; some help, some harm, some have no effect; decomposers); static
     electricity and electric current; permanent magnets and electromagnets; magnetic fields pass through most
     materials; iron and steel are attracted, aluminum and copper are not.
   - National MagLab, "Making Electromagnets" (wire from a battery wrapped around an iron nail; the more coils, the
     stronger the field; the iron nail makes the field stronger)
   - National Academies, "Are all microbes dangerous?" (most microbes help or have no effect on health; only a very
     small share cause disease; gut bacteria help digest food and make vitamins)
   - USGS Circular 1375, "A brief history and summary of the effects of river engineering and dams on the Mississippi
     River system and delta" (dams and river engineering reduce the sediment that reaches a delta)
   - Checked earlier for s6.js: National Geographic Education and NHGRI on cell parts.
   Every question and every data table is Owlmark's own; investigation data are made up for practice.
   Flags: ga = Georgia domain (l life, p physical); nat keeps these off the Texas test. */
{
const { mc, multi, drag, drop, two } = window.OWL_SCI;
const B = window.OWL_BANK.S5;
const O = 'oe', F = 'fme';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
const NEW = [];
const add = (ga, list) => { for (const it of list) { it.nat = true; it.ga = ga; it.diff = it.type === 'ebsr' ? 3 : it.type !== 'mc' || it.fig ? 2 : it.stem.length > 170 ? 2 : 1; if (it.type !== 'mc') it.points = 2;
  if (it.type === 'ebsr') it.parts.forEach((pt, n) => { const k = (+it.id.slice(-2) + n * 2 + 1) % pt.choices.length, right = pt.choices[pt.answer]; pt.choices = pt.choices.slice(k).concat(pt.choices.slice(0, k)); pt.answer = pt.choices.indexOf(right); }); // vary where the right answer sits
  NEW.push(it); } };

// ===== Classifying animals and plants (S5L1) =====
add('l', [
  mc('s5-0400', O, 'S5L1a', 'A student sorts animal cards into two groups. Group 1: trout, frog, robin, deer. Group 2: earthworm, spider, snail, butterfly. Which rule did the student use?',
    ['Group 1 animals have a backbone, and Group 2 animals do not.', 'Group 1 animals live in water, and Group 2 animals live on land.', 'Group 1 animals can fly, and Group 2 animals cannot.', 'Group 1 animals are large, and Group 2 animals are small.'],
    'Step 1: Look for one feature that every animal in Group 1 shares.\nStep 2: A trout, a frog, a robin and a deer all have a backbone.\nStep 3: An earthworm, a spider, a snail and a butterfly have no backbone.\nWhy: Animals with a backbone are vertebrates. Animals without one are invertebrates.'),
  mc('s5-0401', O, 'S5L1a', 'An animal has dry scales, breathes with lungs and lays eggs with shells on land. To which group does it belong?',
    ['Reptiles', 'Amphibians', 'Fish', 'Mammals'],
    'Step 1: Match the features to a group.\nStep 2: Dry scales, lungs and shelled eggs laid on land are features of reptiles.\nStep 3: Fish have scales too, but they breathe with gills.\nWhy: Scientists classify animals by the features they share.'),
  mc('s5-0402', O, 'S5L1a', 'A dolphin and a shark both live in the ocean and have fins. Why do scientists classify a dolphin as a mammal and a shark as a fish?',
    ['A dolphin breathes air with lungs and feeds milk to its young, and a shark breathes with gills.', 'A dolphin is larger than a shark.', 'A dolphin swims faster than a shark.', 'A dolphin lives near the surface and swims fast, and a shark lives in deep water and swims slowly.'],
    'Step 1: Looking alike is not enough to put two animals in the same group.\nStep 2: A dolphin breathes air with lungs, gives birth to live young and makes milk for them. Those are features of mammals.\nStep 3: A shark takes oxygen from water with gills. That is a feature of fish.\nWhy: Classification is based on shared body features, not on where an animal lives.'),
  mc('s5-0403', O, 'S5L1a', 'A student says, "A bat should be classified as a bird because it has wings and flies." Which evidence best shows that a bat is a mammal?',
    ['A bat has fur and feeds milk to its young.', 'A bat is active at night.', 'A bat eats insects.', 'A bat lives in dark caves and hunts at night.'],
    'Step 1: Birds have feathers and lay eggs.\nStep 2: A bat has fur, not feathers. It gives birth to live young and feeds them milk.\nStep 3: Fur and milk are features of mammals.\nWhy: An argument about classification must use the features that define the group.'),
  mc('s5-0404', O, 'S5L1a', 'A salamander looks like a lizard, but a salamander is an amphibian and a lizard is a reptile. Which difference supports this?',
    ['Salamander eggs have no shell and are laid in water, and lizard eggs have shells and are laid on land.', 'Salamanders have four legs, and lizards have two.', 'Salamanders have backbones and live near water, and lizards have no backbones and live only in deserts.', 'Salamanders are green, and lizards are brown.'],
    'Step 1: Both animals have a backbone, four legs and a tail, so those features cannot separate them.\nStep 2: Amphibians lay eggs without shells in water, and their young breathe with gills.\nStep 3: Reptiles lay eggs with shells on land.\nWhy: Sometimes the clearest differences between groups show up in how the young begin life.'),
  mc('s5-0405', O, 'S5L1a', 'The table shows features of four animals. Which animal is a bird?',
    ['Animal 3', 'Animal 1', 'Animal 2', 'Animal 4'],
    'Step 1: Birds have feathers, breathe with lungs and lay eggs with hard shells.\nStep 2: Look for feathers in the body covering column.\nStep 3: Only Animal 3 has feathers.\nWhy: Feathers are a feature that only birds have.',
    T(['Animal', 'Body covering', 'Breathes with', 'Young'], [['1', 'Wet scales', 'Gills', 'Hatch from eggs in water'], ['2', 'Fur', 'Lungs', 'Born live, drink milk'], ['3', 'Feathers', 'Lungs', 'Hatch from eggs with hard shells'], ['4', 'Dry scales', 'Lungs', 'Hatch from eggs with leathery shells']])),
  mc('s5-0406', O, 'S5L1b', 'A student sorts plants into two groups. Group 1: apple tree, rose, pine tree. Group 2: fern, moss. Which rule did the student use?',
    ['Group 1 plants make seeds, and Group 2 plants do not.', 'Group 1 plants have flowers, and Group 2 plants do not.', 'Group 1 plants are trees, and Group 2 plants are not.', 'Group 1 plants make their own food, and Group 2 plants do not.'],
    'Step 1: Check each rule against every plant.\nStep 2: A pine tree has no flowers, and a rose is not a tree, so those rules fail. All plants make their own food.\nStep 3: Apple trees, roses and pine trees all make seeds. Ferns and mosses make spores instead.\nWhy: Plants can be classified by how they reproduce: with seeds or without seeds.'),
  mc('s5-0407', O, 'S5L1b', 'A pine tree makes seeds in cones. An apple tree makes seeds inside fruit that grows from flowers. Which statement correctly classifies these two plants?',
    ['Both are seed plants, but only the apple tree is a flowering plant.', 'Both are flowering plants.', 'Neither plant makes seeds.', 'The pine tree is a plant that makes spores, and only the apple tree makes seeds.'],
    'Step 1: Both plants make seeds, so both are seed plants.\nStep 2: The apple tree makes its seeds using flowers.\nStep 3: The pine tree makes its seeds in cones, without flowers.\nWhy: Seed plants are divided into those that use flowers and those that do not.'),
  mc('s5-0408', O, 'S5L1b', 'On the underside of a fern leaf, a student finds rows of small brown dots. The dots release a fine dust that can grow into new ferns. What is the dust?',
    ['Spores', 'Seeds', 'Pollen from flowers', 'Fruit'],
    'Step 1: Ferns do not make flowers or seeds.\nStep 2: Plants without seeds reproduce with tiny spores.\nStep 3: The dust from the brown dots is made of spores.\nWhy: Ferns are classified as plants that do not make seeds.'),
  two('s5-0409', O, 'S5L1a', ['A scientist finds an animal with moist, smooth skin and no scales. Its young live in water and breathe with gills. The adults breathe with lungs and live on land. In which group does the animal belong?', ['Fish', 'Amphibians', 'Reptiles', 'Mammals'], 1],
    ['Which feature is the best evidence for the answer to Part A?', ['It has a backbone.', 'Its young have gills and its adults have lungs.', 'It lives near water for all of its life.', 'It is small.'], 1],
    'Step 1: Moist skin without scales rules out fish and reptiles.\nStep 2: Young that breathe with gills in water and adults that breathe with lungs on land is the pattern of amphibians.\nStep 3: Having a backbone is true of all five groups, so it does not tell them apart.\nWhy: The best evidence for a classification is a feature that only that group has.'),
  drag('s5-0410', O, 'S5L1a', 'Drag each animal to its group.', ['Bass', 'Tree frog', 'Alligator', 'Deer', 'Spider'],
    ['Reptile', 'Invertebrate', 'Fish', 'Mammal', 'Amphibian'], [2, 4, 0, 3, 1],
    'Step 1: A bass has scales and gills: fish. A tree frog has moist skin and begins life in water: amphibian.\nStep 2: An alligator has dry scales and lays shelled eggs: reptile. A deer has fur and feeds its young milk: mammal.\nStep 3: A spider has no backbone: invertebrate.\nWhy: Vertebrates are sorted into fish, amphibians, reptiles, birds and mammals. Animals without a backbone are invertebrates.'),
  multi('s5-0411', O, 'S5L1a', 'Select the TWO features that all mammals share.', ['They live on land.', 'They have hair or fur.', 'They lay eggs with shells.', 'Mothers make milk for their young.', 'They have four legs.'], [1, 3],
    'Step 1: Test each feature against mammals you know.\nStep 2: Whales and dolphins are mammals that live in water and have no legs, so living on land and having four legs are not shared by all.\nStep 3: All mammals have hair or fur at some time in their lives, and mothers make milk.\nWhy: A feature used to define a group must be true for every member of the group.')
]);

// ===== Inherited and acquired traits, instincts and learned behaviors (S5L2) =====
add('l', [
  mc('s5-0412', O, 'S5L2b', 'Which of these is an inherited trait of a dog?',
    ['The color of its fur', 'A scar on its ear', 'Sitting when told to sit', 'A broken tooth'],
    'Step 1: An inherited trait is passed from parents to offspring.\nStep 2: Fur color comes from the parents.\nStep 3: A scar, a trick and a broken tooth all happened after the dog was born.\nWhy: Inherited traits come from parents. Acquired traits develop during life.'),
  mc('s5-0413', O, 'S5L2b', 'A girl trains for a year and becomes a fast runner. Which statement is true?',
    ['Being a fast runner from training is an acquired trait and will not be passed to her children.', 'Being a fast runner from training is an inherited trait and will be passed to all of her children.', 'Her children will be born as fast runners.', 'Training changed her eye color.'],
    'Step 1: She was not born a fast runner. She became one through training.\nStep 2: A trait developed after birth is an acquired trait.\nStep 3: Acquired traits are not passed from parents to offspring.\nWhy: Only inherited traits are passed to the next generation.'),
  mc('s5-0414', O, 'S5L2a', 'A baby sea turtle hatches on a beach and crawls straight to the ocean with no adult to show it the way. What kind of behavior is this?',
    ['An instinct', 'A learned behavior', 'An acquired trait', 'A habit taught by its mother'],
    'Step 1: No one taught the hatchling what to do.\nStep 2: A behavior an animal does without being taught is an instinct.\nStep 3: Learned behaviors are taught or discovered through experience.\nWhy: Instincts are inherited behaviors. Animals are born knowing how to do them.'),
  mc('s5-0415', O, 'S5L2a', 'Which of these is a learned behavior?',
    ['A child tying her shoelaces', 'A spider spinning its first web', 'A newborn baby crying when hungry', 'A bird building its first nest without being shown'],
    'Step 1: Ask whether the behavior had to be taught or practiced.\nStep 2: A child is taught to tie shoelaces and gets better with practice.\nStep 3: The spider, the baby and the bird all act without being taught.\nWhy: Learned behaviors come from teaching or experience.'),
  mc('s5-0416', O, 'S5L2b', 'Two puppies from the same parents have the same floppy ears and brown fur. One puppy later gets a limp after hurting its leg. Which trait is acquired?',
    ['The limp', 'The floppy ears', 'The brown fur', 'The shape of the nose'],
    'Step 1: Both puppies share ears and fur with their parents, so those traits are inherited.\nStep 2: The limp came from an injury after birth.\nStep 3: A trait that develops after birth is acquired.\nWhy: Injuries change an individual, but they are not passed to offspring.'),
  mc('s5-0417', O, 'S5L2a', 'A student wants to find out whether a behavior of young ducks is an instinct or learned. Which question would be the most useful to ask?',
    ['Do ducklings raised with no adult ducks nearby still do it?', 'How many ducklings are there in the nest of each mother?', 'What color are the ducklings?', 'How much do the ducklings weigh?'],
    'Step 1: An instinct appears without teaching.\nStep 2: If ducklings that never saw an adult still do the behavior, no one taught them.\nStep 3: So that question separates an instinct from a learned behavior.\nWhy: A good scientific question can be answered with evidence that tells the two ideas apart.'),
  mc('s5-0418', O, 'S5L2b', 'The table shows traits of a tomato plant and where each came from. Which trait is acquired?',
    ['Yellow leaves from too little water', 'Red fruit', 'Leaf shape, with many small points', 'Flower color'],
    'Step 1: Fruit color, leaf shape and flower color match the parent plants, so they are inherited.\nStep 2: The yellow leaves were caused by the plant\'s surroundings.\nStep 3: A change caused by the environment during life is acquired.\nWhy: Plants, like animals, have both inherited and acquired traits.',
    T(['Trait', 'What the student found out'], [['Red fruit', 'Both parent plants had red fruit'], ['Leaf shape', 'Same as both parent plants'], ['Flower color', 'Same as both parent plants'], ['Yellow leaves', 'Appeared after two weeks with too little water']])),
  mc('s5-0419', O, 'S5L2a', 'Young chimpanzees watch adults use sticks to pull insects out of a nest. After many tries, the young ones can do it too. What does this show?',
    ['Using a stick as a tool is a learned behavior.', 'Using a stick as a tool is an instinct.', 'Using a stick is an inherited physical trait.', 'Chimpanzees are born knowing how to use tools.'],
    'Step 1: The young chimpanzees watch adults first.\nStep 2: They need many tries before they succeed.\nStep 3: Watching and practicing are signs of learning.\nWhy: A behavior that must be watched and practiced is learned, not inherited.'),
  two('s5-0420', O, 'S5L2b', ['A farmer has a brown hen and a brown rooster. A chick hatches with brown feathers. Later the chick loses a toe in an accident. Which trait can the chick pass to its own offspring?', ['The missing toe', 'Brown feathers', 'Both traits', 'Neither trait'], 1],
    ['Which statement explains the answer to Part A?', ['Injuries are always passed to offspring.', 'Only traits that came from the parents are inherited and can be passed on.', 'Feather color is caused by what the chick eats in its first week of life.', 'A missing toe is an instinct.'], 1],
    'Step 1: Brown feathers came from the parents, so the trait is inherited.\nStep 2: The missing toe came from an accident, so it is acquired.\nStep 3: Only inherited traits are passed to offspring.\nWhy: Acquired traits affect one individual. Inherited traits pass from one generation to the next.'),
  drag('s5-0421', O, 'S5L2b', 'Drag each trait or behavior to the correct group.', ['Eye color', 'A scar', 'Reading', 'Beak shape', 'Riding a bicycle'],
    ['Inherited', 'Acquired or learned'], [0, 1, 1, 0, 1],
    'Step 1: Eye color and beak shape come from parents.\nStep 2: A scar comes from an injury during life.\nStep 3: Reading and riding a bicycle must be taught and practiced.\nWhy: Inherited traits come from parents. Acquired traits and learned behaviors develop after birth.'),
  multi('s5-0422', O, 'S5L2a', 'Select the TWO instincts.', ['A baby bird opening its mouth for food', 'A dog shaking hands for a treat', 'A spider spinning a web', 'A parrot saying "hello"', 'A student writing her name'], [0, 2],
    'Step 1: An instinct is done without being taught.\nStep 2: A baby bird opens its mouth for food from the day it hatches, and a spider spins a web without lessons.\nStep 3: Shaking hands, saying a word and writing are all taught.\nWhy: Instincts help young animals survive before they have had time to learn.')
]);

// ===== Plant and animal cells (S5L3) =====
add('l', [
  mc('s5-0423', O, 'S5L3a', 'A student looks at a thin piece of onion skin with a microscope and sees rows of tiny box shapes. What is the best claim the student can make?',
    ['The onion is made of cells that are too small to see without magnification.', 'The onion is made of one large cell that has many small boxes in it.', 'The microscope added the boxes to the onion.', 'Only onions are made of cells.'],
    'Step 1: The boxes cannot be seen with the eyes alone.\nStep 2: With the microscope, the onion skin is seen to be made of many small units.\nStep 3: Those units are cells.\nWhy: Plants and animals are made of cells that are too small to be seen without magnification.'),
  mc('s5-0424', O, 'S5L3a', 'Which tool should a student use to see the cells in a leaf?',
    ['A microscope', 'A ruler', 'A balance', 'A thermometer'],
    'Step 1: Cells are too small to see with the eyes alone.\nStep 2: A microscope makes very small things look larger.\nStep 3: A ruler, a balance and a thermometer measure length, mass and temperature.\nWhy: Magnifying tools let scientists gather evidence about things too small to see.'),
  mc('s5-0425', O, 'S5L3b', 'Which cell part controls what the cell does?',
    ['The nucleus', 'The cell wall', 'The cytoplasm', 'The chloroplast'],
    'Step 1: Think of the job of each part.\nStep 2: The nucleus is the control center of the cell.\nStep 3: The cell wall gives support, the cytoplasm fills the cell, and chloroplasts make food.\nWhy: Each part of a cell has its own job.'),
  mc('s5-0426', O, 'S5L3b', 'Which cell part surrounds the cell and controls what goes in and out?',
    ['The cell membrane', 'The nucleus', 'The chloroplast', 'The cytoplasm'],
    'Step 1: Look for the part that is the outer boundary of every cell.\nStep 2: The cell membrane surrounds the cell.\nStep 3: It lets some materials in and out and keeps others out.\nWhy: Both plant cells and animal cells have a cell membrane.'),
  mc('s5-0427', O, 'S5L3c', 'A student looks at two cells with a microscope. Cell X has a stiff outer layer and many small green parts. Cell Y has neither. Which conclusion is best supported?',
    ['Cell X is a plant cell, and Cell Y is an animal cell.', 'Cell X is an animal cell, and Cell Y is a plant cell.', 'Both are plant cells.', 'Both are animal cells.'],
    'Step 1: The stiff outer layer is a cell wall. The green parts are chloroplasts.\nStep 2: Plant cells have cell walls and chloroplasts.\nStep 3: Animal cells have neither.\nWhy: Cell walls and chloroplasts are the parts that tell a plant cell from an animal cell.'),
  mc('s5-0428', O, 'S5L3c', 'Why do plant cells have chloroplasts, while animal cells do not?',
    ['Plants make their own food using sunlight, and animals get food by eating.', 'Plants need to move, and animals do not.', 'Animals are larger than plants.', 'Animals do not need any energy, but plants need a lot of it to grow tall.'],
    'Step 1: Chloroplasts use sunlight to make food from carbon dioxide and water.\nStep 2: Plants make their own food this way.\nStep 3: Animals get their food by eating plants or other animals, so their cells have no chloroplasts.\nWhy: The parts a cell has match what the organism needs to do.'),
  mc('s5-0429', O, 'S5L3c', 'A tree can grow very tall without a skeleton. Which cell part helps make this possible?',
    ['The cell wall, which is rigid and supports each cell', 'The nucleus, which stores the water that holds up each cell', 'The cytoplasm, which makes food', 'The cell membrane, which captures sunlight'],
    'Step 1: Look for the part that gives a plant cell support and shape.\nStep 2: The cell wall is a rigid layer outside the cell membrane.\nStep 3: Millions of cells with stiff walls together hold the plant up.\nWhy: The cell wall supports and protects plant cells.'),
  mc('s5-0430', O, 'S5L3b', 'The table compares two kinds of cells. Which part belongs in the empty row?',
    ['Cytoplasm', 'Cell wall', 'Chloroplast', 'Leaf'],
    'Step 1: The empty row has "Yes" for both plant cells and animal cells.\nStep 2: Cell walls and chloroplasts are found only in plant cells.\nStep 3: Cytoplasm fills both kinds of cells.\nWhy: Plant and animal cells both have a cell membrane, cytoplasm and a nucleus.',
    T(['Cell part', 'In plant cells?', 'In animal cells?'], [['Cell membrane', 'Yes', 'Yes'], ['Nucleus', 'Yes', 'Yes'], ['?', 'Yes', 'Yes'], ['Cell wall', 'Yes', 'No'], ['Chloroplasts', 'Yes', 'No']])),
  two('s5-0431', O, 'S5L3c', ['A student builds a model of a cell in a clear plastic box. The box stands for a rigid outer layer. Inside are a plastic bag filled with gelatin, one grape, and several green beads. Which kind of cell does the model show?', ['An animal cell', 'A plant cell', 'A bacterium', 'A skin cell'], 1],
    ['Which two parts of the model are the evidence?', ['The bag and the gelatin', 'The grape and the gelatin', 'The box and the green beads', 'The bag and the grape'], 2],
    'Step 1: Match each model part: box = cell wall, bag = cell membrane, gelatin = cytoplasm, grape = nucleus, green beads = chloroplasts.\nStep 2: A cell wall and chloroplasts are found only in plant cells.\nStep 3: So the box and the green beads show that this is a plant cell.\nWhy: A model uses everyday objects to stand for the parts of a system.'),
  drag('s5-0432', O, 'S5L3b', 'Drag each cell part to its job.', ['Nucleus', 'Chloroplast', 'Cell wall', 'Cell membrane'],
    ['Gives rigid support', 'Controls the cell', 'Controls what enters and leaves', 'Makes food using sunlight'], [1, 3, 0, 2],
    'Step 1: The nucleus is the control center.\nStep 2: Chloroplasts make food using sunlight. The cell wall is rigid and supports the cell.\nStep 3: The cell membrane controls what goes in and out.\nWhy: The structure of each cell part fits its function.'),
  multi('s5-0433', O, 'S5L3c', 'Select the TWO parts found in plant cells but not in animal cells.', ['Nucleus', 'Cell wall', 'Cytoplasm', 'Chloroplasts', 'Cell membrane'], [1, 3],
    'Step 1: List what both kinds of cells have: nucleus, cytoplasm and cell membrane.\nStep 2: Cross those out.\nStep 3: The cell wall and the chloroplasts are left.\nWhy: Plant cells have a cell wall for support and chloroplasts for making food.')
]);

// ===== Microorganisms (S5L4) =====
add('l', [
  mc('s5-0434', O, 'S5L4a', 'What is a microorganism?',
    ['A living thing too small to be seen without magnification', 'Any animal without a backbone', 'A nonliving speck of dust', 'A small part of a plant cell that takes in light and makes food'],
    'Step 1: "Micro" means very small.\nStep 2: An organism is a living thing.\nStep 3: A microorganism is a living thing that can be seen only with magnification.\nWhy: Bacteria and many other single-celled organisms are microorganisms.'),
  mc('s5-0435', O, 'S5L4a', 'Milk is turned into yogurt when certain bacteria are added and the milk is kept warm. What does this show?',
    ['Some microorganisms are helpful to people.', 'All microorganisms are harmful.', 'Bacteria are not living things.', 'Yogurt contains no microorganisms.'],
    'Step 1: The bacteria change milk into a food that people eat.\nStep 2: That is a benefit to people.\nStep 3: So some microorganisms are helpful.\nWhy: People use helpful bacteria to make foods such as yogurt and cheese.'),
  mc('s5-0436', O, 'S5L4b', 'Several people get sick after eating chicken that was not cooked all the way through. A lab finds a kind of bacteria in the chicken. Which claim does this evidence support?',
    ['Some microorganisms can harm larger organisms by causing illness.', 'All bacteria cause illness.', 'Cooking adds bacteria to food.', 'Microorganisms have no effect on people, because they are so small.'],
    'Step 1: The people became sick after eating the food.\nStep 2: Bacteria were found in the food.\nStep 3: This supports the claim that some bacteria cause illness. It does not show that all bacteria do.\nWhy: A claim should go only as far as the evidence does.'),
  mc('s5-0437', O, 'S5L4a', 'Bacteria in soil break down dead leaves into materials that plants can use. Which word describes the role of these bacteria?',
    ['Decomposers', 'Producers', 'Predators', 'Parasites'],
    'Step 1: The bacteria break down dead material.\nStep 2: Organisms that break down dead material are decomposers.\nStep 3: The materials they release go back into the soil for plants.\nWhy: Decomposers are helpful microorganisms because they recycle materials in the environment.'),
  mc('s5-0438', O, 'S5L4a', 'Which statement about microorganisms is correct?',
    ['Some help other living things, some harm them, and some have no effect.', 'All of them cause disease in people, but none of them can harm plants.', 'All of them are helpful.', 'They live only in dirty places.'],
    'Step 1: Think of examples. Bacteria that make yogurt are helpful.\nStep 2: Bacteria that cause food poisoning are harmful.\nStep 3: Many others live around us and do not affect us at all.\nWhy: Only a small share of microorganisms cause disease.'),
  mc('s5-0439', O, 'S5L4b', 'A student leaves one slice of bread in a sealed bag on a warm counter and another in a sealed bag in the refrigerator. After a week, mold covers the slice from the counter. The slice from the refrigerator has almost none. What is the best conclusion?',
    ['Mold grows more slowly in the cold.', 'Mold cannot grow on bread.', 'Refrigerators make mold.', 'Mold needs no food to grow.'],
    'Step 1: The two slices were treated the same except for temperature.\nStep 2: The warm slice had much more mold.\nStep 3: So cold slowed the growth of the mold.\nWhy: Keeping food cold slows the growth of the microorganisms that spoil it.'),
  mc('s5-0440', O, 'S5L4a', 'Bacteria that live in the human intestine help break down food and make some vitamins. What does this show about these bacteria?',
    ['They benefit the person they live in.', 'They always make the person sick.', 'They are not microorganisms.', 'They are plants.'],
    'Step 1: The bacteria help digest food and make vitamins.\nStep 2: Those are benefits to the person.\nStep 3: So these bacteria are helpful.\nWhy: Many of the microorganisms that live in and on our bodies help keep us healthy.'),
  mc('s5-0441', O, 'S5L4b', 'The table shows how many students in two classrooms were absent with a stomach illness. In Room A, students washed their hands with soap before lunch. In Room B, they did not. Which statement do the data support?',
    ['Washing hands with soap helped keep harmful microorganisms from spreading.', 'Washing hands caused more illness.', 'Hand washing made no difference in how many students got sick in Room A or B.', 'Room B had fewer students absent.'],
    'Step 1: Compare the absences: Room A had 3, 2 and 1. Room B had 9, 11 and 8.\nStep 2: Room A, where students washed their hands, had far fewer absences every week.\nStep 3: Washing with soap removes microorganisms from the skin before they reach the mouth.\nWhy: Harmful microorganisms spread from person to person, and washing hands helps stop them.',
    T(['Week', 'Room A absences (washed hands)', 'Room B absences (did not)'], [['1', '3', '9'], ['2', '2', '11'], ['3', '1', '8']])),
  two('s5-0442', O, 'S5L4a', ['A student claims, "All bacteria are harmful, so we should get rid of every one of them." Which evidence best shows that the claim is wrong?', ['Some bacteria cause sore throats, and others spoil the food that people want to keep.', 'Bacteria in soil break down dead plants and return materials that living plants need.', 'Bacteria are very small.', 'Bacteria can spoil food.'], 1],
    ['What would most likely happen in a forest if all the decomposing bacteria disappeared?', ['Dead plants and animals would pile up, and the soil would have fewer materials for new plants.', 'Trees would grow faster, because the bacteria would no longer take water away from the roots.', 'Nothing would change.', 'Animals would stop eating.'], 0],
    'Step 1: To show that the claim is wrong, find a way bacteria help.\nStep 2: Soil bacteria are decomposers. They recycle the materials in dead organisms.\nStep 3: Without them, dead material would not break down and the soil would lose its supply of those materials.\nWhy: Many microorganisms are needed by larger organisms and by whole ecosystems.'),
  drag('s5-0443', O, 'S5L4a', 'Drag each action of microorganisms to the correct group.', ['Turning milk into cheese', 'Causing a sore throat', 'Breaking down dead leaves', 'Spoiling meat', 'Helping digest food in the intestine'],
    ['Helpful', 'Harmful'], [0, 1, 0, 1, 0],
    'Step 1: Making cheese, breaking down dead leaves and helping digestion all benefit people or the environment.\nStep 2: Causing a sore throat harms the body.\nStep 3: Spoiling meat ruins food and can make people sick.\nWhy: Microorganisms can be helpful or harmful to larger organisms.'),
  multi('s5-0444', O, 'S5L4b', 'Select the TWO actions that help protect people from harmful microorganisms.', ['Washing hands with soap', 'Leaving cooked food on the counter overnight', 'Cooking meat all the way through', 'Sharing a drinking cup', 'Keeping milk in a warm place'], [0, 2],
    'Step 1: Soap and water remove microorganisms from hands.\nStep 2: Cooking meat fully kills harmful bacteria in it.\nStep 3: Warm food left out, shared cups and warm milk all help microorganisms grow or spread.\nWhy: Knowing how harmful microorganisms grow and spread helps people stay healthy.')
]);

// ===== Static electricity, magnets and electromagnets (S5P2a, S5P3) =====
add('p', [
  mc('s5-0445', F, 'S5P2a', 'A student rubs a balloon on her hair and then holds it near small bits of paper. The paper jumps up to the balloon. What caused this?',
    ['Rubbing built up an electric charge on the balloon, and the charged balloon pulled on the paper.', 'The balloon became a magnet.', 'The paper is made of iron.', 'Air inside the balloon pulled the paper up, because rubbing had made the air much warmer than before.'],
    'Step 1: Rubbing moves tiny charged particles from one object to the other.\nStep 2: A charge builds up on the balloon. This is static electricity.\nStep 3: A charged object can pull on light objects without touching them.\nWhy: Static electricity is the buildup of an electric charge on the surface of an object.'),
  mc('s5-0446', F, 'S5P2a', 'Which of these is an example of static electricity in nature?',
    ['Lightning', 'A flashlight shining', 'A toaster heating bread', 'A fan plugged into the wall'],
    'Step 1: Static electricity is a charge that builds up and then jumps.\nStep 2: In a storm, charge builds up in clouds and is released as lightning.\nStep 3: The flashlight, the toaster and the fan use electric current that people control in a circuit.\nWhy: Lightning is a large discharge of static electricity.'),
  mc('s5-0447', F, 'S5P2a', 'How is the electricity in a house lamp different from the static electricity on a rubbed balloon?',
    ['In the lamp, charge flows steadily through a circuit. On the balloon, charge builds up and stays in place until it jumps.', 'The lamp uses no electric charge.', 'The balloon has a complete circuit, so its charge flows all the time. The lamp has no circuit, so its charge cannot move.', 'There is no difference.'],
    'Step 1: A lamp is part of a circuit. Electric current flows through its wires as long as the switch is on.\nStep 2: A rubbed balloon has a charge that sits on its surface.\nStep 3: That charge does not flow until it suddenly jumps to another object.\nWhy: People use flowing electric current in circuits. Static electricity is a charge that builds up.'),
  mc('s5-0448', F, 'S5P2a', 'Two balloons hang side by side on strings. A student rubs both with the same wool cloth. The balloons then swing away from each other. What does this show?',
    ['Two objects with the same kind of charge push each other apart.', 'Charged objects always pull together.', 'The balloons lost all of their charge, so nothing holds them together.', 'Wool is a magnet.'],
    'Step 1: Both balloons were rubbed with the same cloth, so they have the same kind of charge.\nStep 2: The balloons moved apart without touching.\nStep 3: So objects with the same kind of charge push on each other.\nWhy: Charged objects can push or pull other charged objects without touching them.'),
  mc('s5-0449', F, 'S5P3a', 'A student wraps wire around an iron nail and connects the ends of the wire to a battery. The nail picks up paper clips. When she disconnects the battery, the clips fall. What did she build?',
    ['An electromagnet', 'A permanent magnet', 'A switch', 'An insulator'],
    'Step 1: The nail acts as a magnet only while electric current flows in the wire.\nStep 2: When the current stops, the magnetism fades.\nStep 3: A magnet made with electric current is an electromagnet.\nWhy: An electromagnet is a temporary magnet. It works only while current flows.'),
  mc('s5-0450', F, 'S5P3a', 'A crane in a scrapyard must lift a load of steel, carry it and then drop it. Why is an electromagnet a better choice than a permanent magnet for this crane?',
    ['An electromagnet can be turned off to drop the steel.', 'An electromagnet does not need electricity.', 'A permanent magnet cannot attract steel at all.', 'An electromagnet is always weaker.'],
    'Step 1: The crane must let go of the steel at the right moment.\nStep 2: A permanent magnet pulls all the time, so the steel would stay stuck.\nStep 3: An electromagnet stops pulling when the current is switched off.\nWhy: Electromagnets are useful because they can be turned on and off.'),
  mc('s5-0451', F, 'S5P3a', 'The table shows a test of an electromagnet. What can the student conclude?',
    ['More coils of wire made the electromagnet stronger.', 'More coils of wire made the electromagnet weaker.', 'The number of coils made no difference.', 'The battery made the nail lighter.'],
    'Step 1: Read the table: 10 coils lifted 3 clips, 20 coils lifted 7, and 30 coils lifted 12.\nStep 2: The battery and the nail stayed the same.\nStep 3: As the number of coils went up, the number of clips went up.\nWhy: The more coils of wire, the stronger the magnetic field of an electromagnet.',
    T(['Coils of wire around the nail', 'Paper clips lifted'], [['10', '3'], ['20', '7'], ['30', '12']])),
  mc('s5-0452', F, 'S5P3b', 'A magnet on a table holds a steel paper clip through a sheet of paper. The student adds more sheets one at a time. The table shows the results. Which statement do the data support?',
    ['A magnetic field passes through paper, but it gets weaker as the magnet and the clip get farther apart.', 'A magnetic field cannot pass through paper.', 'Paper makes a magnet stronger, so the clip is pulled harder each time that a sheet of paper is added.', 'The clip is not affected by the magnet.'],
    'Step 1: With 1, 10 and 30 sheets, the magnet still held the clip. So the field passed through the paper.\nStep 2: With 60 sheets the clip fell.\nStep 3: A thick stack puts the clip farther from the magnet, where the pull is weaker.\nWhy: Magnetic fields pass through most materials, and the force weakens with distance.',
    T(['Sheets of paper between magnet and clip', 'Does the magnet hold the clip?'], [['1', 'Yes'], ['10', 'Yes'], ['30', 'Yes, weakly'], ['60', 'No']])),
  mc('s5-0453', F, 'S5P3b', 'Which object will a magnet pull on?',
    ['A steel nail', 'An aluminum can', 'A copper wire', 'A glass marble'],
    'Step 1: Magnets pull on objects made of iron or steel.\nStep 2: Steel is made mostly of iron.\nStep 3: Aluminum, copper and glass are not pulled by a magnet.\nWhy: Only some materials, such as iron and steel, are affected by a magnetic field.'),
  two('s5-0454', F, 'S5P3a', ['A student needs a magnet to hold a note on a refrigerator for a whole year. Which should she choose?', ['An electromagnet', 'A permanent magnet', 'A charged balloon holds its charge for many years without any help.', 'A copper wire'], 1],
    ['Which reason supports the choice?', ['A permanent magnet keeps its magnetic field without a battery or current.', 'A permanent magnet can be switched off.', 'An electromagnet never needs electricity.', 'A charged balloon holds its charge for years.'], 0],
    'Step 1: The magnet must work all the time for a year.\nStep 2: An electromagnet works only while current flows, so it would need a battery the whole time.\nStep 3: A permanent magnet has its magnetic field all the time.\nWhy: Permanent magnets are best when a steady pull is needed. Electromagnets are best when the pull must be switched on and off.'),
  drag('s5-0455', F, 'S5P3a', 'Drag each statement to the kind of magnet it describes.', ['Works only while electric current flows', 'Has a magnetic field all the time', 'Can be made stronger by adding coils of wire', 'A refrigerator magnet is one'],
    ['Electromagnet', 'Permanent magnet'], [0, 1, 0, 1],
    'Step 1: An electromagnet needs electric current, and more coils of wire make it stronger.\nStep 2: A permanent magnet has its field all the time.\nStep 3: A refrigerator magnet needs no battery, so it is a permanent magnet.\nWhy: Electromagnets are temporary magnets, and permanent magnets keep their magnetism.'),
  multi('s5-0456', F, 'S5P2a', 'Select the TWO examples of static electricity.', ['A sock clinging to a shirt from the dryer', 'A battery lighting a bulb', 'A small shock from a doorknob after walking on carpet', 'A magnet holding a paper clip', 'A lamp plugged into the wall'], [0, 2],
    'Step 1: Static electricity is a charge that builds up when objects rub together.\nStep 2: Clothes rub in the dryer and cling. Shoes rub on carpet, and the charge jumps to the doorknob as a small shock.\nStep 3: The battery and the lamp use electric current in a circuit. The magnet is magnetism.\nWhy: Static charge builds up by rubbing and is released when it jumps to another object.')
]);

// ===== Constructive and destructive processes (S5E1), added so the Georgia test has enough Earth questions =====
const E = 'es';
add('e', [
  mc('s5-0457', E, '5.10C', 'Which landform is built up by a constructive process?',
    ['A delta at the mouth of a river', 'A canyon cut by a river', 'A cliff worn back by waves', 'A gully on a bare hill'],
    'Step 1: A constructive process builds land up. A destructive process wears land down.\nStep 2: A delta forms where a river slows and drops the sediment it carries.\nStep 3: A canyon, a worn cliff and a gully are all made by wearing land away.\nWhy: Deposition is a constructive process. It builds new land.'),
  mc('s5-0458', E, '5.10C', 'After a volcano erupts on the sea floor many times, a new island rises above the water. What kind of process is this?',
    ['Constructive, because cooled lava builds up new land', 'Destructive, because lava is hot', 'Destructive, because the sea floor is worn away', 'Neither, because volcanoes do not change the land'],
    'Step 1: Each eruption adds lava.\nStep 2: The lava cools and hardens into rock, layer on layer.\nStep 3: The pile grows until it rises above the sea as an island.\nWhy: Volcanic eruptions can be constructive because they build new land.'),
  mc('s5-0459', E, '5.10C', 'Waves pound a rocky shore for thousands of years, and the cliff slowly moves back. Which statement describes this?',
    ['It is a destructive process, because rock is broken down and carried away.', 'It is a constructive process, because the cliff grows.', 'It is a constructive process, because waves add rock to the cliff.', 'It is not a change to Earth\'s surface.'],
    'Step 1: The waves break pieces off the cliff. That is weathering.\nStep 2: The water carries the pieces away. That is erosion.\nStep 3: Land is being worn down, not built up.\nWhy: Weathering and erosion are destructive processes.'),
  mc('s5-0460', E, '5.10C', 'An earthquake can change the land in minutes. Which change is an example?',
    ['A crack opens in the ground and a hillside slides down.', 'A canyon is carved by a river.', 'A sand dune is built by steady wind.', 'A valley is carved by a glacier that slides slowly downhill.'],
    'Step 1: Earthquakes are sudden.\nStep 2: The shaking can crack the ground and start landslides.\nStep 3: Canyons, dunes and glacier valleys form slowly over a very long time.\nWhy: Some processes change Earth\'s surface quickly, and others take thousands of years.'),
  mc('s5-0461', E, '5.10C', 'A town beside a river floods every few years. Which structure is built to hold the river back from the town?',
    ['A levee', 'A seismograph', 'A lighthouse', 'A windmill'],
    'Step 1: The problem is river water spreading onto the land.\nStep 2: A levee is a raised bank or wall built along a river.\nStep 3: It keeps high water in the river channel.\nWhy: People use technology to reduce the harm caused by natural processes such as flooding.'),
  mc('s5-0462', E, '5.10C', 'A beach town is losing sand to storm waves each winter. Which action would reduce the erosion?',
    ['Planting dune grass and building a sea wall', 'Removing the plants from the dunes', 'Digging the beach lower', 'Building houses closer to the water'],
    'Step 1: Storm waves carry sand away.\nStep 2: Dune grass roots hold sand in place, and a sea wall blocks some of the force of the waves.\nStep 3: Removing plants or lowering the beach would make the erosion worse.\nWhy: People can slow destructive processes with plants and barriers.'),
  mc('s5-0463', E, '5.10C', 'Scientists place instruments around a volcano to measure small earthquakes and changes in the shape of the ground. How does this help people?',
    ['It can warn people so they can leave before an eruption.', 'It stops the volcano from erupting while people are near it.', 'It cools the lava.', 'It builds new land.'],
    'Step 1: The instruments cannot change what the volcano does.\nStep 2: They can show signs that an eruption may be coming.\nStep 3: A warning gives people time to move to safety.\nWhy: Technology cannot stop volcanoes or earthquakes, but it can reduce their harm to people.'),
  mc('s5-0464', E, '5.10C', 'A student pours water on a tray of sand to model a river. The table shows what she saw. Which part of the model shows a constructive process?',
    ['Sand piling up in a fan shape at the bottom of the tray', 'A channel being cut at the top of the tray', 'The edges of the channel caving in near the top of the tray', 'Water running off the tray'],
    'Step 1: A constructive process builds land up.\nStep 2: At the bottom of the tray the water slows and drops its sand.\nStep 3: The sand piles up in a fan shape, like a delta.\nWhy: The same river wears land down in one place and builds land up in another.',
    T(['Place on the tray', 'What happened'], [['Top', 'Water cut a channel into the sand'], ['Middle', 'The edges of the channel caved in'], ['Bottom', 'Sand piled up in a fan shape']])),
  mc('s5-0465', E, '5.10C', 'A dam is built across a river. Which effect does the dam have on the land downstream?',
    ['Less sediment reaches the river mouth, so the delta there may shrink.', 'More sediment reaches the river mouth, so the delta grows faster.', 'The river stops being made of water.', 'The dam has no effect on sediment.'],
    'Step 1: A river carries sediment.\nStep 2: Behind a dam the water slows, and much of the sediment settles there.\nStep 3: Less sediment is left to build the delta downstream.\nWhy: Human structures can change constructive and destructive processes, sometimes in ways people did not plan.')
]);

for (const it of NEW) B.items.push(it);

window.OWL_TOPICS.S5.push(
  { id: 'classify', name: 'Classifying animals and plants', codes: ['S5L1a', 'S5L1b'] },
  { id: 'traits', name: 'Inherited and learned traits', codes: ['S5L2a', 'S5L2b'] },
  { id: 'gcells', name: 'Plant and animal cells', codes: ['S5L3a', 'S5L3b', 'S5L3c'] },
  { id: 'microbes', name: 'Microorganisms', codes: ['S5L4a', 'S5L4b'] },
  { id: 'static', name: 'Static electricity and electromagnets', codes: ['S5P2a', 'S5P3a', 'S5P3b'] });
const L = o => ({ ...o, txt: true });
Object.assign(window.OWL_LESSONS.S5, {
  classify: L({ emoji: '🦎', hook: 'Scientists sort living things into groups by the features they share. The first question for an animal is: does it have a backbone?',
    pic: ['fish: scales, gills, fins', 'amphibians: moist skin, young with gills, eggs in water', 'reptiles: dry scales, lungs, shelled eggs on land', 'birds: feathers, lungs, hard-shelled eggs', 'mammals: hair or fur, lungs, milk for young'], cap: 'The five groups of vertebrates. Animals with no backbone are invertebrates.',
    steps: ['Backbone? Yes means vertebrate. No means invertebrate.', 'For a vertebrate, check the body covering: scales, moist skin, feathers or fur. Match it to the card: scales mean a fish or a reptile, moist skin means an amphibian, feathers mean a bird, and hair or fur means a mammal.', 'Check how it breathes and how its young begin life. The card helps tell fish from reptiles: fish have gills and fins, and reptiles have lungs and lay shelled eggs on land.', 'For a plant, ask: does it make seeds? If yes, does it use flowers?', 'Classify by body features, not by where it lives or what it looks like from far away.'],
    watch: [{ q: 'A whale lives in the ocean. It breathes air with lungs and feeds its young milk. Which group is it in?', steps: ['Living in water does not make it a fish.', 'Lungs and milk are features of mammals.', 'Fish breathe with gills.'], a: 'Mammals', careful: 'Do not classify by home. Classify by body features.' }],
    ex: { q: 'A fern makes spores. A pine tree makes seeds in cones. Which is a seed plant?', a: 'The pine tree', why: 'Seed plants make seeds.\nThe pine makes seeds in cones. The fern makes spores, not seeds.\nWhy? Plants are sorted by how they reproduce.' }, wrong: ['The fern', 'Both', 'Neither'],
    tip: 'Feathers mean bird. Fur and milk mean mammal. Those two never fail.' }),
  traits: L({ emoji: '🐕', hook: 'Some traits come from parents. Others are picked up during life. The same is true of behaviors.',
    pic: ['inherited trait: from parents (eye color, fur color, beak shape)', 'acquired trait: after birth (a scar, strong muscles from training)', 'instinct: done without being taught (a spider spinning a web)', 'learned behavior: taught or practiced (reading, a dog doing a trick)'], cap: 'Ask: was the organism born with it, or did it happen later?',
    steps: ['Ask where the trait came from: parents, or something that happened during life.', 'Traits from parents are inherited and can be passed on. The card gives eye color, fur color and beak shape as examples.', 'Traits from injury, practice or surroundings are acquired and are not passed on. The card gives a scar and strong muscles from training as examples.', 'For a behavior, ask: did anyone teach it? Did it take practice?', 'No teaching means instinct. Teaching or practice means learned. In the card, a spider spinning a web is an instinct. Reading, and a dog doing a trick, are learned.'],
    watch: [{ q: 'A cat has white paws like its mother. It also comes running when it hears a can opener. Which is inherited?', steps: ['White paws match the mother, so they came from a parent.', 'Running to the sound was picked up from experience.', 'That is a learned behavior.'], a: 'The white paws', careful: 'A behavior an animal picks up from experience is learned, even if nobody meant to teach it.' }],
    ex: { q: 'A man lifts weights and gets strong arms. Will his baby be born with strong arms because of this?', a: 'No', why: 'Strong arms from lifting weights are an acquired trait.\nAcquired traits are not passed to offspring.\nWhy? Only inherited traits are passed from parents to their young.' }, wrong: ['Yes', 'Only if the baby is a boy', 'Only the left arm'],
    tip: 'Scars, tans, tricks and skills are never inherited.' }),
  gcells: L({ emoji: '🔬', hook: 'Every plant and animal is made of cells, far too small to see without a microscope. Plant cells have two parts that animal cells lack.',
    pic: ['cell membrane: controls what goes in and out (both)', 'nucleus: control center (both)', 'cytoplasm: fills the cell (both)', 'cell wall: rigid support (plants only)', 'chloroplasts: make food with sunlight (plants only)'], cap: 'Three parts in both kinds of cells, two more in plant cells.',
    steps: ['Cells are seen with a microscope or a strong hand lens.', 'Find the parts both kinds have: cell membrane, nucleus, cytoplasm. These are the first three lines of the card, each marked "both".', 'Look for a cell wall and green chloroplasts. If they are there, it is a plant cell. These are the last two lines of the card, each marked "plants only".', 'Match each part to its job. Use the card: the membrane controls what goes in and out, the nucleus is the control center, the cell wall gives support and the chloroplasts make food.', 'Explain differences by need: plants make food and need stiff support.'],
    watch: [{ q: 'A cell has a nucleus, cytoplasm and a cell membrane, but no cell wall and no chloroplasts. What kind of cell is it?', steps: ['All cells of plants and animals have the first three parts.', 'A plant cell would also have a cell wall and chloroplasts.', 'Those are missing.'], a: 'An animal cell', careful: 'Both kinds of cells have a cell membrane. Only plant cells have a cell wall outside it.' }],
    ex: { q: 'Which cell part makes food for a plant cell?', a: 'The chloroplast', why: 'Chloroplasts use sunlight to make food from carbon dioxide and water.\nWhy? Plants make their own food, so their cells need this part.' }, wrong: ['The nucleus', 'The cell wall', 'The cell membrane'],
    tip: 'Wall and chloroplasts: plants only.' }),
  microbes: L({ emoji: '🦠', hook: 'Microorganisms are living things too small to see without magnification. Some help us, some harm us, and many do neither.',
    pic: ['helpful: make yogurt and cheese', 'helpful: break down dead plants and animals (decomposers)', 'helpful: help digest food in the intestine', 'harmful: cause some illnesses', 'harmful: spoil food'], cap: 'Only a small share of microorganisms cause disease.',
    steps: ['Decide what the microorganism does to the larger organism.', 'If it helps (food, digestion, recycling), it is helpful. The card lists three helpful jobs: making yogurt and cheese, breaking down dead plants and animals, and helping to digest food in the intestine.', 'If it causes illness or spoils food, it is harmful. The card lists both.', 'Use evidence, such as a data table, to support the claim.', 'Never say "all": some help, some harm, some do neither. The line under the card says only a small share of microorganisms cause disease.'],
    watch: [{ q: 'Milk left in a warm room turns sour and smells bad after two days. Milk in the refrigerator stays fresh. What explains this?', steps: ['Microorganisms in the milk grow quickly when it is warm.', 'As they grow, they spoil the milk.', 'Cold slows their growth.'], a: 'Microorganisms grow faster in warm milk and spoil it.', careful: 'Cold slows microorganisms down. It does not remove them.' }],
    ex: { q: 'Bacteria in soil break down dead leaves. Is this helpful or harmful to the forest?', a: 'Helpful', why: 'Breaking down dead leaves returns materials to the soil.\nPlants use those materials to grow.\nWhy? Decomposers recycle materials in an ecosystem.' }, wrong: ['Harmful', 'Neither', 'It destroys the soil'],
    tip: 'Washing hands with soap and cooking food fully are the two best protections.' }),
  static: L({ emoji: '⚡', hook: 'Rub a balloon on your hair and it sticks to the wall: that is static electricity. Wrap a wire around a nail and add a battery: that is an electromagnet.',
    pic: ['static electricity: a charge builds up by rubbing, then jumps (lightning, a doorknob shock)', 'current electricity: charge flows steadily in a circuit', 'permanent magnet: magnetic all the time', 'electromagnet: magnetic only while current flows', 'more coils of wire: a stronger electromagnet'], cap: 'Static builds up and jumps. Current flows. Electromagnets switch on and off.',
    steps: ['Static electricity: rubbing builds up a charge on a surface. The first line of the card adds that the charge can then jump, as in lightning or a doorknob shock.', 'A charged object pulls on uncharged objects and pushes or pulls other charged objects without touching.', 'Current electricity flows around a complete circuit. This is the second line of the card: the charge flows steadily.', 'An electromagnet is a wire coiled around an iron core with current flowing in it. The card says it is magnetic only while the current flows, and that more coils of wire make it stronger. A permanent magnet is magnetic all the time.', 'Magnetic fields pass through most materials, but the pull weakens with distance.'],
    watch: [{ q: 'A nail wrapped with wire picks up 5 paper clips when a battery is connected. What happens when the battery is disconnected?', steps: ['The nail is magnetic only while current flows.', 'Disconnecting the battery stops the current.', 'The magnetic field quickly fades.'], a: 'The paper clips fall off.', careful: 'An electromagnet is a temporary magnet.' }],
    ex: { q: 'Which is an example of static electricity: lightning or a flashlight?', a: 'Lightning', why: 'In a storm, charge builds up and then jumps. That is a static discharge.\nA flashlight uses current flowing in a circuit.\nWhy? Static electricity builds up and jumps. Current electricity flows.' }, wrong: ['A flashlight', 'Both', 'Neither'],
    tip: 'Need to let go of the load? Use an electromagnet. Need a steady hold? Use a permanent magnet.' })
});
}
