/* Grade 5 science, Oklahoma clusters: six clusters of three questions on Oklahoma standards that had no cluster or
   only one.

   WHY: Oklahoma's Grade 5 Science test is made of 15 clusters. A cluster is a short stimulus with three questions:
   three multiple-choice questions, or two multiple-choice questions and one technology-enhanced question. Each cluster
   is written to ONE standard (OSDE Test Blueprint, Science Grade 5, revised 23-24). Owlmark's longer investigation sets
   cover most of the standards. These clusters add the ones that were missing or thin:
     ok5pond   The Green Pond             5.LS2.2  factors that upset the stability of an ecosystem
     ok5dry    The Dry Summer             5.LS2.2
     ok5plumb  The Weight on a String     5.PS2.1  gravity pulls objects toward the center of Earth
     ok5solids Four Mystery Solids        5.PS1.3  identify materials by their properties
     ok5lunch  Where Lunch Gets Its Energy 5.PS3.1 energy in food was once energy from the Sun
     ok5water  The Town That Saved Water  5.ESS3.1 communities use science ideas to protect resources
   Every passage, table and question is Owlmark's own. The towns, classes and numbers are made up for practice.

   The flags nat and ok keep these clusters on Oklahoma's test. The code is the matching NGSS code. This file loads
   after OWL_SCI.finish('S5') has run, so answer positions are set here (a multiple-choice answer of 0 is shuffled
   when the question is shown).

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - NOAA National Ocean Service, What is eutrophication? (extra nutrients cause too much algae; the algae block
     sunlight and plants die; when the algae die, bacteria break them down and use up oxygen; fish become unhealthy
     or die without oxygen) https://oceanservice.noaa.gov/facts/eutrophication.html
   - OpenStax, Concepts of Biology, 20.1 Energy Flow through Ecosystems (producers capture the energy of sunlight;
     consumers get energy by eating other living things)
     https://openstax.org/books/concepts-biology/pages/20-1-energy-flow-through-ecosystems
   - NASA Space Place, What Is Gravity? (gravity is the force by which a planet draws objects toward its center)
     https://spaceplace.nasa.gov/what-is-gravity/en/ */
{
const B = window.OWL_BANK.S5;
const base = (id, cat, code, psg) => ({ id, cat, psg, nat: true, ok: true, pe: code, align: { 'FL-BEST': code, TEKS: code }, diff: 2 });
const mc = (id, cat, code, psg, stem, choices, why) => ({ ...base(id, cat, code, psg), type: 'mc', stem, choices, answer: 0, why });
const multi = (id, cat, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, code, psg), type: 'multi', stem, choices, answer, why });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg), type: 'drop', stem, text, opts, answer, why });
const tbl = (h, rows) => ({ k: 'tbl', h, rows });
const M = 'me', F = 'fme', O = 'oe', E = 'es';

Object.assign(B.passages, {
  ok5pond: { title: 'The Green Pond', paras: [
    'A pond on a farm had clear water. Water plants grew on the bottom, and minnows and bass swam among them. In May, heavy rain washed fertilizer from a nearby field into the pond. Fertilizer contains nutrients that make plants and algae grow faster.',
    'A class measured the pond three times. The table shows what the students found. In August they also found dead fish along the shore.'],
    fig: tbl(['Month', 'Algae on the surface', 'Oxygen in the water'], [['April', 'a few patches', 'high'], ['June', 'a thick green layer', 'medium'], ['August', 'a thick layer, dying and sinking', 'very low']]) },
  ok5dry: { title: 'The Dry Summer', paras: [
    'Every July for three years, a class studied the same meadow. In the meadow, grasshoppers eat grass, and birds called meadowlarks eat grasshoppers. The students counted grasshoppers by sweeping a net through the grass 10 times.',
    'Year 2 was much drier than the other years. The students also counted meadowlark nests: 6 in Year 1, 2 in Year 2 and 5 in Year 3. The table shows their other data.'],
    fig: tbl(['Year and spring rain', 'Ground covered by green grass', 'Grasshoppers in 10 sweeps'], [['Year 1: 30 centimeters', '90 out of 100 parts', '40'], ['Year 2: 8 centimeters', '35 out of 100 parts', '12'], ['Year 3: 28 centimeters', '80 out of 100 parts', '33']]) },
  ok5plumb: { title: 'The Weight on a String', paras: [
    'Builders check that a wall stands straight with a simple tool: a weight tied to a string. When the weight hangs still, the string shows which way is straight down.',
    'A class in Oklahoma made this tool and asked two partner classes to make one too. One partner class is in Australia, on the southern half of Earth. The other is at a science station in Antarctica, near the South Pole. Each class let the weight hang still and then dropped a ball beside it. The table shows what the classes reported.'],
    fig: tbl(['Place', 'The string', 'The ball'], [['Oklahoma', 'pointed straight at the ground', 'fell along the string to the ground'], ['Australia', 'pointed straight at the ground', 'fell along the string to the ground'], ['Antarctica', 'pointed straight at the ground', 'fell along the string to the ground']]) },
  ok5solids: { title: 'Four Mystery Solids', paras: [
    'A teacher has four jars, labeled A to D. Each jar holds one of these solids: iron filings, salt, sand or sugar. The name labels have fallen off. The students may not taste anything in the science room.',
    'The students know some properties of the four solids. A magnet pulls iron. Salt and sugar both dissolve in water. Sand is not pulled by a magnet and does not dissolve. The students test a spoonful from each jar in two ways. The table shows the results.'],
    fig: tbl(['Jar', 'Pulled by a magnet?', 'Dissolves in water?'], [['A', 'no', 'yes'], ['B', 'yes', 'no'], ['C', 'no', 'no'], ['D', 'no', 'yes']]) },
  ok5lunch: { title: 'Where Lunch Gets Its Energy', paras: [
    'Maya uses energy all day. Her body uses it to grow, to move, to repair a scraped knee and to stay warm. She gets that energy from food.',
    'Maya makes a table to trace the energy in three foods from her lunch back to where it started.'],
    fig: tbl(['Food', 'Comes from', 'How that living thing gets energy'], [['Apple', 'an apple tree', 'makes its own food using sunlight'], ['Egg', 'a chicken', 'eats corn and other seeds'], ['Tuna', 'a tuna fish', 'eats small fish that eat algae']]) },
  ok5water: { title: 'The Town That Saved Water', paras: [
    'The town of Pine Hollow gets all of its water from one lake. In dry summers the level of the lake drops, and there is less water for people and for the fish and birds that live at the lake.',
    'The town asked scientists and engineers for help and then took three actions. Water that is sprayed on a lawn in the heat of the afternoon quickly evaporates, which means it turns into a gas and goes into the air. The table shows how much water each action saves.'],
    fig: tbl(['Action', 'Water saved each day'], [['Fixed leaking water pipes', '40,000 gallons'], ['Lawns watered only in the early morning', '25,000 gallons'], ['Park lawns replaced with plants that need little water', '15,000 gallons']]) }
});

const NEW = [
  // The Green Pond (5.LS2.2)
  mc('s5-0795', O, '5-LS2-2', 'ok5pond', 'What upset the stability of the pond?',
    ['Extra nutrients from fertilizer washed into the pond.', 'The fish in the pond ate too much of the algae.', 'The water in the pond became too cold for plants.', 'The students took too much water out of the pond.'],
    'Step 1: Look in the passage for something that changed just before the pond turned green.\nStep 2: The passage says heavy rain washed fertilizer into the pond in May, and fertilizer makes algae grow faster. The table shows the algae going from a few patches in April to a thick green layer in June.\nStep 3: So the answer is that extra nutrients from fertilizer washed into the pond.\nWhy: An ecosystem stays stable when its parts are in balance. Adding a lot of something, even something that helps plants grow, can upset that balance.'),
  mc('s5-0796', O, '5-LS2-2', 'ok5pond', 'Why did the oxygen in the water fall to very low in August?',
    ['Bacteria used up oxygen as they broke down the dying algae.', 'The fish gave off more oxygen than the pond could hold.', 'The fertilizer turned the oxygen in the water into algae.', 'The rain washed the oxygen out of the pond in May.'],
    'Step 1: Find the row for August in the table. What was happening to the algae?\nStep 2: The table shows that in August the thick layer of algae was dying and sinking. Dead algae are food for decomposers such as bacteria, and bacteria use oxygen as they work.\nStep 3: So the answer is that bacteria used up oxygen as they broke down the dying algae.\nWhy: Decomposers are a normal part of a pond. When there is far more dead material than usual, they use far more oxygen than usual, and less is left for the fish.'),
  drop('s5-0797', O, '5-LS2-2', 'ok5pond', 'Complete the sentences about what happened in the pond.',
    'The thick layer of algae blocked {0}, so the plants on the bottom {1}. With very little oxygen in the water, the fish {2}.',
    [['air', 'sunlight'], ['died', 'grew faster'], ['became unhealthy or died', 'grew larger']], ['sunlight', 'died', 'became unhealthy or died'],
    'Step 1: Think about what plants on the bottom of a pond need, and what was now floating above them.\nStep 2: The table shows a thick green layer on the surface in June. The layer blocked sunlight, so the plants on the bottom died.\nStep 3: Fish take in oxygen from the water. The table shows very low oxygen in August, and the passage says dead fish were found. So the fish became unhealthy or died. The answers are sunlight, died, and became unhealthy or died.\nWhy: One change set off a chain of other changes. In an ecosystem, living things depend on each other and on the water, light and air around them.'),
  // The Dry Summer (5.LS2.2)
  mc('s5-0798', O, '5-LS2-2', 'ok5dry', 'Which factor upset the meadow in Year 2?',
    ['Much less rain fell than in the other years.', 'Many more meadowlarks moved into the meadow.', 'The students swept their nets too many times.', 'The grasshoppers ate all of the green grass.'],
    'Step 1: Compare the first column of the table for the three years. Which year stands out?\nStep 2: The table shows 30 centimeters of rain in Year 1, 8 centimeters in Year 2 and 28 centimeters in Year 3. Year 2 had far less rain.\nStep 3: So the answer is that much less rain fell than in the other years.\nWhy: Living things in an ecosystem depend on nonliving things too, such as water. A big change in rain, heat or light can upset the whole system.'),
  mc('s5-0799', O, '5-LS2-2', 'ok5dry', 'Which statement best explains why there were fewer grasshoppers in Year 2?',
    ['There was less green grass for the grasshoppers to eat.', 'There were more meadowlarks to eat the grasshoppers.', 'The grasshoppers moved away to find a drier meadow.', 'The students caught most of the grasshoppers in Year 1.'],
    'Step 1: The passage tells what grasshoppers eat. Find that food in the table for Year 2.\nStep 2: Grasshoppers eat grass. The table shows that green grass covered 90 out of 100 parts of the ground in Year 1 and only 35 out of 100 parts in Year 2. Grasshoppers fell from 40 to 12.\nStep 3: So the answer is that there was less green grass for the grasshoppers to eat. Meadowlarks cannot be the cause, because their nests went down too.\nWhy: When a food supply shrinks, the population that depends on it shrinks too.'),
  multi('s5-0800', O, '5-LS2-2', 'ok5dry', 'Select the TWO statements that the data support.',
    ['The grasshoppers caused the dry weather in Year 2.', 'When the rain returned in Year 3, the meadow began to recover.', 'Meadowlarks do not depend on grasshoppers.', 'A change in one part of the meadow affected living things that depend on it.', 'The meadow was the same in all three years.'], [1, 3],
    'Step 1: Test each statement against the table and the nest counts in the passage.\nStep 2: The table shows that in Year 3 the rain went back up to 28 centimeters, grass went back up to 80 out of 100 parts and grasshoppers went back up to 33. Nests rose from 2 to 5. So when the rain returned in Year 3, the meadow began to recover.\nStep 3: In Year 2, less rain meant less grass, fewer grasshoppers and fewer meadowlark nests. So a change in one part of the meadow affected living things that depend on it.\nWhy: The parts of an ecosystem are linked like a chain. A healthy ecosystem can often recover after a hard year, as long as the change does not last too long.'),
  // The Weight on a String (5.PS2.1)
  mc('s5-0801', E, '5-PS2-1', 'ok5plumb', 'What do the results from the three places show?',
    ['At every place, objects were pulled toward the ground.', 'Objects fall toward the ground only in Oklahoma.', 'Objects fall more slowly on the southern half of Earth.', 'The string pointed toward the North Pole at every place.'],
    'Step 1: Read down the last two columns of the table. Are the results different or the same?\nStep 2: The table shows the same result at all three places: the string pointed straight at the ground, and the ball fell along the string to the ground.\nStep 3: So the answer is that at every place, objects were pulled toward the ground.\nWhy: Earth pulls on every object near it. That pull is the force of gravity, and it acts everywhere on Earth.'),
  mc('s5-0802', E, '5-PS2-1', 'ok5plumb', 'On a classroom globe, Antarctica is at the bottom. Why did the ball in Antarctica fall to the ground instead of falling away from Earth?',
    ['Gravity pulls objects toward the center of Earth, so "down" is toward the ground everywhere.', 'Gravity pulls objects toward the bottom of the globe, and the ice holds them in place.', 'Gravity is much weaker near the South Pole, so the ball stayed close to the ground.', 'The air above Antarctica pushed the ball back down to the ground.'],
    'Step 1: Earth is shaped like a ball. Think about where the ground is for a person standing in Antarctica.\nStep 2: For every person on Earth, the ground is under their feet, between them and the middle of the planet. The table shows that the ball in Antarctica fell to the ground, just like the balls in Oklahoma and Australia.\nStep 3: So the answer is that gravity pulls objects toward the center of Earth, so "down" is toward the ground everywhere.\nWhy: There is no top or bottom of Earth in space. "Down" simply means toward the center of Earth.'),
  drop('s5-0803', E, '5-PS2-1', 'ok5plumb', 'Complete the sentences about the three strings.',
    'Imagine that the three strings could be stretched deep into Earth. The strings would {0}. That place is the {1} of Earth.',
    [['cross each other at one place', 'never meet', 'spread farther apart'], ['center', 'northern tip', 'surface']], ['cross each other at one place', 'center'],
    'Step 1: Picture a ball with three pins pushed straight in from three different sides. Where do the points of the pins go?\nStep 2: The table shows that each string pointed straight at the ground. Oklahoma, Australia and Antarctica are on different sides of Earth, so the three strings point inward from three directions.\nStep 3: Lines that point straight in from the outside of a ball cross each other at one place, and that place is the center. The answers are cross each other at one place, and center.\nWhy: The force of gravity on an object points toward the center of Earth. That is the evidence behind the word "down".'),
  // Four Mystery Solids (5.PS1.3)
  mc('s5-0804', M, '5-PS1-3', 'ok5solids', 'Which jar holds the iron filings, and what is the evidence?',
    ['Jar B, because it was the only solid pulled by the magnet', 'Jar A, because it dissolved in the water', 'Jar C, because it did not dissolve in the water', 'Jar D, because it was the only one not pulled by the magnet'],
    'Step 1: The passage names one property that only iron has. Look for it in the table.\nStep 2: The passage says a magnet pulls iron. The table shows "yes" under "Pulled by a magnet?" for Jar B only.\nStep 3: So the answer is Jar B, because it was the only solid pulled by the magnet.\nWhy: A property is something about a material that can be observed or measured. A property that only one material has is the best one for identifying it.'),
  mc('s5-0805', M, '5-PS1-3', 'ok5solids', 'Why can the students NOT yet tell which jar holds the salt?',
    ['Jar A and Jar D gave the same results in both tests.', 'Jar B and Jar C gave the same results in both tests.', 'Salt does not have any properties that can be tested.', 'None of the solids in the jars dissolved in water.'],
    'Step 1: Salt dissolves in water and is not pulled by a magnet. Find every jar in the table with those results.\nStep 2: The table shows "no" for the magnet and "yes" for dissolving in both Jar A and Jar D. The passage says salt and sugar both dissolve, so one of these jars is salt and the other is sugar.\nStep 3: So the answer is that Jar A and Jar D gave the same results in both tests.\nWhy: Two different materials can share some properties. To tell them apart, a scientist has to find a property that is different.'),
  drop('s5-0806', M, '5-PS1-3', 'ok5solids', 'Complete the sentences about the investigation.',
    'Jar C holds the {0}. To tell the solid in Jar A from the solid in Jar D, the students should {1}.',
    [['iron filings', 'salt', 'sand'], ['repeat the same two tests', 'test a different property']], ['sand', 'test a different property'],
    'Step 1: Use the properties in the passage to match Jar C. Then think about what a new test must do.\nStep 2: The table shows that the solid in Jar C was not pulled by the magnet and did not dissolve. The passage says that describes sand.\nStep 3: Jar A and Jar D already gave the same results, so the same tests cannot separate them. The students should test a different property. The answers are sand, and test a different property.\nWhy: Materials are identified by their properties. The more properties are tested, the more surely a material can be named.'),
  // Where Lunch Gets Its Energy (5.PS3.1)
  mc('s5-0807', O, '5-PS3-1', 'ok5lunch', 'Which statement describes how the energy got into the egg?',
    ['Corn plants captured energy from sunlight, and the chicken got that energy by eating the corn.', 'The chicken captured energy from sunlight through its feathers and stored it in the egg.', 'The egg took in energy from the soil in the yard where the chicken lives.', 'The energy was made inside the egg when the shell formed around it.'],
    'Step 1: Find the egg in the table and follow its row. Then ask where the food of the chicken got its energy.\nStep 2: The table shows that the egg comes from a chicken, and the chicken eats corn and other seeds. Corn is a plant, and plants make their own food using sunlight.\nStep 3: So the answer is that corn plants captured energy from sunlight, and the chicken got that energy by eating the corn.\nWhy: Animals cannot capture the energy of sunlight. They get energy that plants captured, by eating plants or by eating animals that ate plants.'),
  mc('s5-0808', O, '5-PS3-1', 'ok5lunch', 'What do all three rows of the table have in common?',
    ['The energy in each food can be traced back to the Sun.', 'The energy in each food can be traced back to the soil.', 'Each food comes from a living thing that makes its own food.', 'Each food comes from an animal that eats other animals.'],
    'Step 1: Trace each food back as far as the table lets you. Where does each path end?\nStep 2: The table shows that the apple tree uses sunlight. The chicken eats corn, which is a plant that uses sunlight. The tuna eats small fish that eat algae, and algae use sunlight too.\nStep 3: So the answer is that the energy in each food can be traced back to the Sun.\nWhy: The Sun is the first source of energy for almost every food chain on Earth, on land and in the ocean.'),
  multi('s5-0809', O, '5-PS3-1', 'ok5lunch', 'Select the TWO ways that Maya\'s body uses the energy from her lunch.',
    ['To make its own food from sunlight', 'To keep her body warm', 'To change the food back into sunlight', 'To move when she runs at recess', 'To take in water from the soil'], [1, 3],
    'Step 1: Reread the first paragraph of the passage. It lists what the body does with energy.\nStep 2: The passage says her body uses energy to grow, to move, to repair itself and to stay warm.\nStep 3: So the answers are to keep her body warm, and to move when she runs at recess. Only plants and algae make their own food from sunlight.\nWhy: The energy that animals use for body repair, growth, motion and warmth was once energy from the Sun.'),
  // The Town That Saved Water (5.ESS3.1)
  mc('s5-0810', E, '5-ESS3-1', 'ok5water', 'How much water do the three actions save each day in all?',
    ['80,000 gallons', '65,000 gallons', '55,000 gallons', '40,000 gallons'],
    'Step 1: Find the amount saved by each action in the table. Then add the three amounts.\nStep 2: The table shows 40,000 gallons, 25,000 gallons and 15,000 gallons.\nStep 3: 40,000 + 25,000 = 65,000, and 65,000 + 15,000 = 80,000. So the answer is 80,000 gallons.\nWhy: Measuring is how a community knows that an action is really working. Each action helps, and together they add up.'),
  mc('s5-0811', E, '5-ESS3-1', 'ok5water', 'Why does watering lawns only in the early morning save water?',
    ['The air is cooler then, so less of the water evaporates before it soaks in.', 'The lake is fuller in the morning, so the water costs less to pump.', 'Grass grows only in the morning, so it needs no water later.', 'The pipes leak less water in the morning than in the afternoon.'],
    'Step 1: Look in the passage for what happens to water sprayed on a lawn in the afternoon heat.\nStep 2: The passage says that water sprayed in the heat of the afternoon quickly evaporates. Water that goes into the air does not reach the roots of the grass, so more must be used.\nStep 3: So the answer is that the air is cooler then, so less of the water evaporates before it soaks in.\nWhy: The town used a science idea, evaporation, to solve a problem. Knowing how water behaves helps people waste less of it.'),
  drop('s5-0812', E, '5-ESS3-1', 'ok5water', 'Complete the sentences about Pine Hollow.',
    'The lake is a {0} resource. When the town uses less water, more stays in the lake for {1}.',
    [['human-made', 'natural'], ['dry summers and the living things at the lake', 'faster evaporation in the afternoon']], ['natural', 'dry summers and the living things at the lake'],
    'Step 1: Ask whether people made the lake water or whether it comes from nature. Then reread the first paragraph of the passage.\nStep 2: Water in a lake comes from rain and streams, so it is a natural resource. The passage says that when the lake drops there is less water for people and for the fish and birds.\nStep 3: The table shows 80,000 gallons saved each day in all, and that water stays in the lake. The answers are natural, and dry summers and the living things at the lake.\nWhy: Communities protect natural resources so that people and other living things can keep using them in the future.')
];
for (const it of NEW) B.items.push(it);
// Topic practice: the two codes that no grade 5 topic listed yet join the topic they belong to.
const TP = window.OWL_TOPICS.S5, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('eco', ['5-LS2-2']); join('matter', ['5-PS1-3']);
}
