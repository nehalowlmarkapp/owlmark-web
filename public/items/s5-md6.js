/* Grade 5 science, eleven more investigation sets.

   WHY: a check of four full tests in a row (2026-12-30; Nehal: "review thoroughly practice questions and full-length
   practice questions for correct alignment, quality, and quantity") showed that a third grade 5 test repeated sets in
   Oklahoma, New Jersey, Illinois, Minnesota and Iowa. These eleven go to the standards that ran out first. Format as in
   s5-md4.js: three paragraphs, one table of at most four columns, five questions and one written answer.

   Every storyline, class, lake and test result is made up by Owlmark, except where the passage names a real place or gives
   measurements by scientists. No state or vendor question was copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-30):
   - University of Florida IFAS, Gardening Solutions, "Spanish Moss" (not a moss and not a parasite; a flowering plant that
     grows on other plants for support and light; no roots, but scales that take in water; it gets what it needs from air,
     rainwater and bits that land on it) https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/bromeliads/spanish-moss/
   - University of Florida IFAS, SS662, "Grow Your Own Oyster Mushrooms at Home" (they feed on dead matter; wheat straw is
     soaked and heated first; the threads fill the bag in two to three weeks; the first mushrooms come soon after)
     https://ask.ifas.ufl.edu/ss662
   - Alaska Department of Fish and Game, "Why Fish Need Trees and Trees Need Fish" (bears carry salmon to the forest edge; one
     adult chum salmon brings about 130 grams of nitrogen; just under one fourth of the nitrogen in streamside plants came
     from salmon; Sitka spruce reached 50 cm thick in 86 years instead of about 300)
     https://www.adfg.alaska.gov/index.cfm?adfg=wildlifenews.view_article&articles_id=407
   - U.S. Geological Survey, "Frequently Asked Questions about the Zebra Mussel" (about an inch long, from Eastern Europe and
     western Asia, found in the U.S. in 1988; each filters up to one liter of water a day; eats algae that tiny native animals
     need; the lake gets clear, but clear is not the same as clean; few predators here)
     https://nas.er.usgs.gov/taxgroup/mollusks/zebramussel/zebra_mussel_faqs.pdf
   - American Association of Chemistry Teachers, "Diffusion of Particles" (a smell crosses a closed room because its particles
     move and bump into air particles until they are spread out) https://teachchemistry.org/classroom-resources/diffusion-of-particles
   - Scientific American, "Shaking Up Butter" (shaking makes the fat in cream clump; the liquid left over is buttermilk; it
     takes about 5 to 20 minutes) https://www.scientificamerican.com/article/bring-science-home-shaking-butter/
   - Royal Society of Chemistry, "Plaster of Paris" (the powder takes water into its crystals, gives off heat and sets hard: a
     chemical change) https://edu.rsc.org/resources/plaster-of-paris/2021.article
   - timeanddate.com, "Sunlight on the planets" (Mercury 668%, Mars 44%, Jupiter 3.7% and Neptune 0.1% of the sunlight on
     Earth) https://timeanddate.com/astronomy/sun/sunlight-planets and NASA (the Sun is 900 times dimmer at Neptune)
     https://science.nasa.gov/missions/hubble/nasa-no-spring-picnic-on-neptune/
   - U.S. Geological Survey, "Where is Earth's Water?" (oceans 96.54%, ice 1.74%, fresh groundwater 0.76%, salty groundwater
     0.93%, freshwater lakes 0.007%, rivers 0.0002% of all water)
     https://www.usgs.gov/water-science-school/science/where-earths-water
   - Salt water worked out by Owlmark: about 12 grams (10 milliliters) of table salt in 100 milliliters of water makes about
     104 milliliters. */
{
const B = window.OWL_BANK.S5;
const base = (id, cat, md, code, psg) => ({ id, cat, md, psg, nat: true, pe: code, align: { 'FL-BEST': code, TEKS: code } });
const mc = (id, cat, md, code, psg, stem, choices, why) => ({ ...base(id, cat, md, code, psg), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, cat, md, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, md, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, md, code, psg, stem, tiles, bins, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2 });
const write = (id, cat, md, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, md, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const M = 'me', O = 'oe', E = 'es';
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });

Object.assign(B.passages, {
  mdmoss: { title: 'The Plant With No Roots', paras: [
    'In the warm, damp South, long gray strands hang from the branches of old oak trees. People call the strands Spanish moss, but they are not a moss at all. Spanish moss is a flowering plant. It has no roots. It holds on to a branch, but it does not take food or water from the tree. Tiny scales on the strands soak up rain and dew.',
    'A class wonders what this plant needs to grow. The students make three bundles of Spanish moss. Each has a mass of 50 grams. They hang the bundles from strings, so none of them touches a tree or soil.',
    'Bundle A hangs by a sunny window and is sprayed with rainwater every day. Bundle B hangs by the same window but is never sprayed. Bundle C is sprayed every day but hangs in a dark closet. After eight weeks the students let the outside of each bundle dry and find its mass again.'],
    fig: tbl(['Bundle', 'Light', 'Sprayed with rainwater?', 'Mass after 8 weeks'], [['A', 'Sunny window', 'Yes', '56 grams'], ['B', 'Sunny window', 'No', '31 grams'], ['C', 'Dark closet', 'Yes', '44 grams']], 'Three bundles that started at 50 grams') },
  mdmush: { title: 'Mushrooms on Straw', paras: [
    'Oyster mushrooms are not plants. They are fungi. They have no leaves, and they cannot use sunlight to make food. In nature they grow on dead logs. Fungi spread through dead matter as thin white threads. The threads break the dead matter down and take in what they need. Later, mushrooms pop out.',
    'A class grows oyster mushrooms on wheat straw, the dry stems that are left after a farmer cuts the wheat. The students fill two bags with 500 grams of straw each. They wet the straw and heat it to kill anything that already lives on it. They mix threads of oyster mushroom into Bag 1. They add nothing to Bag 2. Both bags are kept damp, in dim light, for eight weeks.',
    'At the end the students pick and weigh the mushrooms. Fresh mushrooms are mostly water. The students also dry the straw that is left and weigh it.'],
    fig: tbl(['', 'Bag 1 (with fungus)', 'Bag 2 (no fungus)'], [['Dry straw at the start', '500 grams', '500 grams'], ['Dry straw after 8 weeks', '330 grams', '496 grams'], ['Fresh mushrooms picked', '250 grams', '0 grams'], ['How the straw looks', 'Soft, white and crumbly', 'Yellow and stiff']], 'Two bags of straw') },
  mdsalmon: { title: 'The Trees That Eat Fish', paras: [
    'Salmon hatch in small streams, swim to the ocean and grow big there for several years. Then they swim back up the same streams to lay eggs. After that, most of them die. In Alaska, bears catch many of the salmon. They carry them into the woods and eat the best parts. The rest of the fish is left on the ground.',
    'Insects, fungi and bacteria break down the fish that is left. Nutrients from the fish, such as nitrogen, go into the soil. Plants need nitrogen to grow. The streams and soils there have very little of it, but the ocean has plenty.',
    'Scientists can tell nitrogen from the ocean apart from nitrogen from the land. They have measured both in plants that grow beside salmon streams. They have also counted the rings of spruce trees to learn how fast they grew. The table shows some of what they found.'],
    fig: tbl(['What was measured', 'Result'], [['Nitrogen that one large salmon brings from the ocean', 'about 130 grams'], ['Share of the nitrogen in streamside plants that came from salmon', 'almost one fourth'], ['Time for a spruce beside a salmon stream to grow 50 centimeters thick', 'about 86 years'], ['Time for a spruce where there are no salmon to grow 50 centimeters thick', 'about 300 years']], 'Salmon and trees in Alaska') },
  mdmussel: { title: 'The Lake That Turned Clear', paras: [
    'Zebra mussels are striped shellfish about as long as a thumbnail or a little longer. They come from lakes and rivers in Europe and Asia. In the 1980s ships carried them to the Great Lakes by accident. Few animals in North America eat them, so they can spread fast.',
    'A zebra mussel pulls water through its body and filters out algae, the tiny green living things that float in the water. One mussel can filter up to a liter of water in a day. But the tiny animals of the lake eat algae too. Young fish eat the tiny animals, and big fish eat the young fish.',
    'Pine Lake is a made-up lake where zebra mussels arrived on a boat. Scientists checked the lake in three different years. To test how clear the water was, they lowered a white disk until they could not see it.'],
    fig: tbl(['', 'Before the mussels', '3 years after', '6 years after'], [['Zebra mussels on one square meter', '0', '900', '6,000'], ['How deep the disk could be seen', '2 meters', '4 meters', '7 meters'], ['Tiny animals in one liter of water', '80', '45', '15'], ['Young perch in one net', '300', '180', '60']], 'Pine Lake') },
  mdsmell: { title: 'The Orange at the Front of the Room', paras: [
    'A teacher stands at the front of a classroom with an orange. The windows and doors are closed, and the fans are off. The students sit in rows. Each student closes both eyes and raises a hand at the moment they smell the orange.',
    'In Test 1, the teacher peels the orange and starts a timer. A helper writes down when the hands go up in each row. In Test 2, after the room has been aired out, the teacher peels another orange inside a plastic bag that is sealed tight. She holds up the bag for five minutes.',
    'Nobody sees anything move through the air in either test. The table shows the times.'],
    fig: tbl(['Distance from the orange', 'Test 1: peeled in the open', 'Test 2: peeled in a sealed bag'], [['1 meter', '10 seconds', 'No smell'], ['3 meters', '45 seconds', 'No smell'], ['6 meters', '2 minutes', 'No smell'], ['9 meters', '4 minutes', 'No smell']], 'When the students smelled the orange') },
  mdsand: { title: 'Is the Jar Full?', paras: [
    'A teacher fills a jar to the 500-milliliter line with marbles. "Is the jar full?" she asks. The class says yes. Then she slowly pours in 180 milliliters of dry sand and shakes the jar. All of the sand goes in, and the top is still at the 500 line. "Is it full now?" Then she pours in 60 milliliters of water. The water goes in too.',
    '"This jar is a model," the teacher says. "The marbles, the sand and the spaces are big enough to see. Now let\'s look at matter that is made of pieces too small to see."',
    'She measures 100 milliliters of water. She stirs in 10 milliliters of salt until no salt can be seen. The class expects the water to rise to the 110 line. The table shows what happened.'],
    fig: tbl(['Mixture', 'The volumes added together', 'The volume that was measured'], [['Marbles, sand and water', '500 + 180 + 60 = 740 milliliters', '500 milliliters'], ['Water and salt', '100 + 10 = 110 milliliters', '104 milliliters']], 'Two mixtures') },
  mdbutter: { title: 'Shake It Into Butter', paras: [
    'Cream is the thick part of milk. It has a lot of fat in it, in drops too small to see. When cream is shaken for a long time, the drops of fat bump into each other and stick together. They form a yellow lump of butter. A thin liquid called buttermilk is left over.',
    'A class pours 240 grams of cream into a jar and screws on the lid. The jar with its lid has a mass of 400 grams. The students take turns shaking the jar. They stop three times to look inside and to find the mass of the closed jar.',
    'After 12 minutes they open the jar and pour everything through a strainer into a bowl. They find the mass of the butter and of the buttermilk. The strainer is still wet and a little greasy.'],
    fig: tbl(['When', 'What the students saw', 'Mass'], [['Before shaking', 'Thick white cream', '640 grams (closed jar)'], ['After 5 minutes', 'Fluffy whipped cream', '640 grams (closed jar)'], ['After 12 minutes', 'A yellow lump in a thin white liquid', '640 grams (closed jar)'], ['After straining', 'Butter in the strainer, buttermilk in the bowl', 'Butter 105 grams, buttermilk 132 grams']], 'From cream to butter') },
  mdplaster: { title: 'Two Wet Powders', paras: [
    'Artists make copies of leaves and shells with plaster, a white powder that is mixed with water. A teacher wants her class to compare plaster with sand.',
    'The teacher mixes plaster powder and water in Cup 1. In Cup 2 she mixes fine white sand and the same amount of water. A thermometer stands in each cup. Everyone keeps their hands out of the plaster, because it can get hot enough to burn skin. The students read the thermometers after 20 minutes. They look at both cups again after two days, when the extra water is gone.',
    'Last, the teacher crushes what is in each cup and adds water again.'],
    fig: tbl(['', 'Cup 1: plaster and water', 'Cup 2: sand and water'], [['Temperature at the start', '21 °C', '21 °C'], ['Temperature after 20 minutes', '38 °C', '21 °C'], ['After two days', 'One hard white block', 'Dry, loose sand'], ['Crushed, with water added again', 'A gritty mix that does not get hard', 'Wet sand, the same as the first time']], 'Two powders mixed with water') },
  mdorange: { title: 'People on an Orange', paras: [
    'Ravi looks at a globe and has a question. "Australia is on the bottom. Why don\'t the people there fall off?" His class builds a model to find out. An orange stands for Earth. The students push in four toothpicks. Each points straight at the center of the orange. A small paper person stands on each one, with its feet on the peel.',
    'The students set the orange on a desk with the North Pole at the top. They draw a picture of it from the side. Then they read reports from four real places. In all of them, people say the same thing: "When I let go of a ball, it falls straight down to the ground by my feet."',
    'The students draw an arrow for the path of each ball. The table tells which way each head and each arrow points on the drawing.'],
    fig: tbl(['Where the person stands', 'On the drawing, the head points', 'On the drawing, the dropped ball moves'], [['The North Pole', 'To the top of the page', 'To the bottom of the page'], ['The South Pole', 'To the bottom of the page', 'To the top of the page'], ['Ecuador', 'To the left', 'To the right'], ['Singapore, almost on the other side of Earth', 'To the right', 'To the left']], 'Four people on one drawing of Earth') },
  mdsun: { title: 'One Sun, Five Skies', paras: [
    'How bright would the Sun look if you stood somewhere else in the solar system? Space scientists need to know. Many spacecraft make electricity from sunlight, and the light gets weaker as they travel out.',
    'The table lists five planets. The second column tells how far each one is from the Sun, compared with Earth. The third column tells how strong the sunlight is there, compared with the sunlight at Earth.',
    'A class makes a model of this with one flashlight in a dark gym. The students stand at different distances and look at a white card held in the light. The flashlight never changes, but the card looks bright when it is near and dim when it is far away.'],
    fig: tbl(['Planet', 'Distance from the Sun (Earth = 1)', 'Strength of the sunlight (Earth = 1)'], [['Mercury', '0.4', 'almost 7'], ['Earth', '1', '1'], ['Mars', '1.5', 'a little less than 1/2'], ['Jupiter', '5', 'about 1/27'], ['Neptune', '30', 'about 1/900']], 'Sunlight at five planets') },
  mdcups: { title: 'All the Water in 1,000 Cups', paras: [
    'Earth looks blue from space because water covers most of it. A class wants to show where all of that water is. The students cannot picture the real amounts, so they use a model. They pretend that all of the water on Earth fits into 1,000 cups.',
    'They use numbers from the U.S. Geological Survey to decide how many cups belong to each place. They set up blue cups for salt water, white cups for ice and clear cups for fresh water under the ground.',
    'When they come to lakes and rivers, there is not enough for even one cup. They take a spoon instead. The table shows their model.'],
    fig: tbl(['Where the water is', 'Salty or fresh', 'Amount in the model'], [['Oceans', 'Salty', '965 cups'], ['Salty water under the ground and in salt lakes', 'Salty', '10 cups'], ['Ice and snow that stay frozen all year', 'Fresh', '17 cups'], ['Fresh water under the ground', 'Fresh', '8 cups'], ['Freshwater lakes', 'Fresh', 'about 1 tablespoon'], ['Rivers', 'Fresh', 'a few drops']], 'Earth\'s water in 1,000 cups') }
});

const NEW = [
  // ===== The Plant With No Roots (5-LS1-1) =====
  mc('s5-1023', O, 'ls', '5-LS1-1', 'mdmoss', 'Which claim do the data support best?',
    ['Spanish moss needs both water and light to gain mass.', 'Spanish moss needs soil to gain mass.', 'Spanish moss gets its food from the tree it hangs on.', 'Spanish moss needs water, but it grows just as well in the dark.'],
    'Step 1: Compare each mass in the last column with 50 grams, the mass at the start.\nStep 2: Bundle A had both light and water and went up to 56 grams. Bundle B had no water and fell to 31. Bundle C had no light and fell to 44.\nStep 3: Only the bundle with both gained mass. So Spanish moss needs both water and light to gain mass.\nWhy: Plants use the energy in light to turn water and air into the matter of their own bodies.'),
  mc('s5-1024', O, 'ls', '5-LS1-1', 'mdmoss', 'Bundle A gained 6 grams of mass. Where did most of the matter for its new growth come from?',
    ['From the air and the rainwater', 'From the soil under the window', 'From the string that held it up', 'From the sunlight that turned into matter'],
    'Step 1: List what touched Bundle A during the eight weeks.\nStep 2: It hung from a string. It touched no soil and no tree. Air was all around it, and rainwater was sprayed on it.\nStep 3: So the matter for new growth came from the air and the rainwater. Sunlight gives energy, but it is not matter.\nWhy: Most of the material in any plant comes from water and from carbon dioxide, a gas in the air.'),
  drop('s5-1025', O, 'ls', '5-LS1-1', 'mdmoss', 'Complete the sentences.', 'Bundles A and B both had {0}, but only Bundle A had {1}. To see what light does, compare Bundle A with Bundle {2}.',
    [['light', 'water', 'soil'], ['light', 'water', 'soil'], ['B', 'C']], ['light', 'water', 'C'],
    'Step 1: Read the rows for Bundles A and B. Find what is the same and what is different.\nStep 2: Both hung by the sunny window, so both had light. Only Bundle A was sprayed with water.\nStep 3: Bundles A and C were both sprayed, but only A had light. So A and C show what light does.\nWhy: To test one thing, compare two setups in which only that thing is different.'),
  multi('s5-1026', O, 'ls', '5-LS1-1', 'mdmoss', 'Select the TWO facts that show Spanish moss does not take what it needs from the oak tree.',
    ['It can grow on a string, far from any tree.', 'It hangs from the branches of old oaks.', 'It has no roots that could go into the tree.', 'It looks gray instead of green.', 'It is called a moss, but it is not one.'], [0, 2],
    'Step 1: Ask of each fact, "Does it tell where the plant gets its water and food?"\nStep 2: Bundle A grew on a string, with no tree. And a plant with no roots has nothing to push into the tree.\nStep 3: Its place, its color and its name do not tell how it gets what it needs.\nWhy: The tree gives Spanish moss a place in the light, not a meal.'),
  mc('s5-1027', O, 'ls', '5-LS1-1', 'mdmoss', 'A student says, "Bundle C got water every day, so it should have gained mass." Why did it lose mass instead?',
    ['Without light it could not make new plant matter.', 'Without soil it could not take in any water.', 'The rainwater washed all of its scales away.', 'The closet was too small for it to grow longer.'],
    'Step 1: Find the one thing that Bundle C did not have and Bundle A did.\nStep 2: Bundle C was sprayed every day, but it hung in the dark.\nStep 3: A plant needs the energy of light to build new matter. Without light it used up matter that it already had, so its mass fell from 50 grams to 44.\nWhy: Water alone is not enough. The energy to put the pieces together comes from the Sun.'),
  write('s5-1028', O, 'ls', '5-LS1-1', 'mdmoss', 'A friend says, "All plants get their food from the soil." Use the test of Bundle A to argue against this idea.',
    ['Did Bundle A touch any soil?', 'What happened to its mass?', 'Where did the new matter come from?'],
    ['Says that Bundle A had no soil (and no roots)', 'Uses the data: it went from 50 grams to 56 grams', 'Says that the new matter came from air and water (with energy from light)'],
    'One good answer: Bundle A hung on a string and never touched soil. It does not even have roots. Still, its mass went from 50 grams to 56 grams in eight weeks. The new matter came from air and water, and the energy came from sunlight. So a plant does not need soil to make its food.\n\nWhy: Soil can hold water and give a plant small amounts of nutrients, but it is not a plant\'s food.'),
  // ===== Mushrooms on Straw (5-LS2-1) =====
  mc('s5-1029', O, 'ls', '5-LS2-1', 'mdmush', 'How much dry straw did the fungus in Bag 1 break down?',
    ['170 grams', '330 grams', '250 grams', '4 grams'],
    'Step 1: Find the two rows about dry straw. Look only at the Bag 1 column.\nStep 2: There were 500 grams at the start and 330 grams after eight weeks.\nStep 3: 500 − 330 = 170 grams were broken down.\nWhy: Bag 2 lost only 4 grams, so nearly all of the change in Bag 1 was the work of the fungus.'),
  mc('s5-1030', O, 'ls', '5-LS2-1', 'mdmush', 'What is the job of the oyster mushroom in an ecosystem?',
    ['It is a decomposer that breaks down dead matter.', 'It is a producer that makes food from sunlight.', 'It is a consumer that hunts living animals.', 'It is a plant that puts oxygen into the air.'],
    'Step 1: Read the first paragraph. Where does this living thing get what it needs?\nStep 2: It has no leaves and cannot use sunlight. Its threads break down dead logs and dead straw.\nStep 3: A living thing that breaks down dead matter is a decomposer.\nWhy: Without decomposers, dead plants would pile up, and the matter in them could not be used again.'),
  drag('s5-1031', O, 'ls', '5-LS2-1', 'mdmush', 'Is each sentence true for a wheat plant, for an oyster mushroom or for both? Drag each one to the right box.',
    ['It uses sunlight to make food.', 'It gets its food from dead matter.', 'It needs water.', 'It can grow well in dim light.'], ['Wheat plant', 'Oyster mushroom', 'Both'], [0, 1, 2, 1],
    'Step 1: Think about where each living thing gets its food.\nStep 2: Wheat is a plant, so it uses sunlight. The mushroom feeds on dead matter, and the class grew it in dim light.\nStep 3: The class kept the bags damp, and plants need water as well. So water is for both.\nWhy: Plants need light because they make their own food. Fungi do not, so they do not need light for energy.'),
  multi('s5-1032', O, 'ls', '5-LS2-1', 'mdmush', 'Select the TWO reasons why the class needed Bag 2.',
    ['To see what happens to wet straw without the fungus', 'To grow twice as many mushrooms', 'To show that the change in Bag 1 was caused by the fungus', 'To keep Bag 1 warm', 'To have more straw for the next class'], [0, 2],
    'Step 1: What was different about Bag 2? Read the second paragraph.\nStep 2: It had the same straw, water and heat, but no fungus.\nStep 3: Its straw hardly changed: 500 grams became 496. That shows what happens without the fungus. So the big change in Bag 1 was caused by the fungus.\nWhy: A setup without the thing you are testing gives you something to compare with.'),
  mc('s5-1033', O, 'ls', '5-LS2-1', 'mdmush', 'After the test the students dig the crumbly straw from Bag 1 into the garden. Why is this good for the bean plants?',
    ['The nutrients in the straw are now easier for plants to use.', 'The straw will turn back into living wheat.', 'The straw gives off light that the beans need.', 'The straw keeps all of the rain away from the roots.'],
    'Step 1: How is the straw in Bag 1 different from the straw in Bag 2?\nStep 2: It is soft and crumbly, because the fungus has broken it down.\nStep 3: When dead matter is broken down, the nutrients in it can go into the soil. Then plants can take them in.\nWhy: Matter moves in a cycle: from soil and air to plants, to dead matter, to decomposers and back.'),
  write('s5-1034', O, 'ls', '5-LS2-1', 'mdmush', 'Explain how matter moved from the wheat plant to the mushrooms on a dinner plate. Use at least one number from the table.',
    ['What is straw?', 'What did the threads of the fungus do to it?', 'Which number shows this?'],
    ['Says that straw is the dead stem of a wheat plant', 'Says that the fungus broke down the straw and used its matter to grow', 'Uses a number (such as 500 grams of straw falling to 330, or 250 grams of mushrooms)'],
    'One good answer: The wheat plant made its stems from air and water. After the harvest the dead stems were straw. The threads of the fungus broke down the straw, so 500 grams became only 330. The fungus used that matter to grow, and the class picked 250 grams of mushrooms.\n\nWhy: The matter in food has a long history. It moves from one living thing to another.'),
  // ===== The Trees That Eat Fish (5-LS2-1) =====
  mc('s5-1035', O, 'ls', '5-LS2-1', 'mdsalmon', 'Which path shows how nitrogen gets from the ocean into a spruce tree?',
    ['Ocean, salmon, bear, soil, tree', 'Ocean, tree, soil, bear, salmon', 'Ocean, soil, salmon, tree, bear', 'Ocean, bear, tree, salmon, soil'],
    'Step 1: Start with the animal that swims in from the ocean.\nStep 2: Salmon grow in the ocean and swim up the stream. Bears carry them into the woods.\nStep 3: What the bears leave breaks down, and the nitrogen goes into the soil. Then the tree\'s roots take it in.\nWhy: Matter can move between ecosystems that are far apart when animals carry it.'),
  mc('s5-1036', O, 'ls', '5-LS2-1', 'mdsalmon', 'Which data are the best evidence that salmon help trees grow?',
    ['Spruces by salmon streams got 50 centimeters thick in about 86 years, not 300.', 'One large salmon brings about 130 grams of nitrogen from the ocean.', 'Bears carry salmon into the woods and leave some parts.', 'Salmon swim up the streams to lay eggs, and then most of them die.'],
    'Step 1: The question is about how trees grow. Look for data that compare the growth of trees.\nStep 2: The last two rows do this. With salmon it took about 86 years. Without salmon it took about 300.\nStep 3: The other facts are true and useful, but they do not measure the growth of a tree.\nWhy: Good evidence measures the very thing that the claim is about.'),
  drop('s5-1037', O, 'ls', '5-LS2-1', 'mdsalmon', 'Complete the sentences.', 'Insects, fungi and bacteria are the {0} in this forest. They break down the fish and leave {1} in the soil. Plants take it in through their {2}.',
    [['decomposers', 'producers', 'predators'], ['nitrogen', 'sunlight', 'salt water'], ['roots', 'flowers', 'bark']], ['decomposers', 'nitrogen', 'roots'],
    'Step 1: Read the second paragraph again.\nStep 2: Living things that break down dead matter are decomposers. They leave nutrients such as nitrogen in the soil.\nStep 3: Plants take in water and nutrients from the soil through their roots.\nWhy: Decomposers link the dead parts of an ecosystem to the living parts.'),
  multi('s5-1038', O, 'ls', '5-LS2-1', 'mdsalmon', 'A dam is built, and salmon can no longer reach a stream. Select the TWO changes that are most likely over many years.',
    ['Less nitrogen from the ocean gets into the soil by the stream.', 'The spruces by the stream grow faster than before.', 'The bears by the stream must find other food.', 'The ocean loses all of its nitrogen.', 'The trees by the stream turn into fungi.'], [0, 2],
    'Step 1: What do salmon bring to the stream, and who eats them?\nStep 2: They bring nitrogen from the ocean. Without them, less of it gets into the soil. Trees would then grow more slowly, not faster.\nStep 3: Bears catch many salmon. Without salmon, they must find other food.\nWhy: In an ecosystem, one change can reach animals, soil and plants.'),
  mc('s5-1039', O, 'ls', '5-LS2-1', 'mdsalmon', 'The title says that the trees "eat fish." What is a more exact way to say this?',
    ['Trees take in nutrients that decomposers set free from dead fish.', 'Trees catch fish with roots that grow into the stream.', 'Trees use dead fish for energy in place of sunlight.', 'Trees grow only in places where bears live.'],
    'Step 1: What do trees need for energy, and what do they take from soil?\nStep 2: Trees get energy from sunlight. From the soil they take water and small amounts of nutrients.\nStep 3: The fish must be broken down first. Then the trees take in nutrients that decomposers set free from the dead fish.\nWhy: Plants make their own food. Nutrients such as nitrogen are building material, not food.'),
  write('s5-1040', O, 'ls', '5-LS2-1', 'mdsalmon', 'Explain why it helps a forest when bears are messy eaters. Use one piece of data from the table.',
    ['Where do bears take the salmon?', 'What happens to the parts that are left?', 'Which data show that trees gain from it?'],
    ['Says that bears carry salmon into the woods and leave parts on the ground', 'Says that decomposers break down the parts and nutrients go into the soil', 'Uses data (such as almost one fourth of the nitrogen, or 86 years and 300 years)'],
    'One good answer: Bears carry salmon into the woods and leave a lot of the fish on the ground. Insects, fungi and bacteria break it down, and nitrogen goes into the soil. Trees take in the nitrogen. Almost one fourth of the nitrogen in plants by the stream came from salmon, and spruces there grew thick in 86 years, not 300.\n\nWhy: Animals can move matter from one place to another, and plants use it again.'),
  // ===== The Lake That Turned Clear (5-LS2-1; Oklahoma 5.LS2.2) =====
  mc('s5-1041', O, 'ls', '5-LS2-1', 'mdmussel', 'Why did the water in Pine Lake become clearer?',
    ['The mussels filtered algae out of the water.', 'The young perch ate most of the mussels.', 'The tiny animals cleaned the white disk.', 'Rain filled the lake with new water.'],
    'Step 1: Read the second paragraph. What makes lake water look green and cloudy?\nStep 2: Algae float in the water. Each mussel can filter up to a liter of water in a day and take the algae out.\nStep 3: With 6,000 mussels on each square meter, far fewer algae were left. So the water became clearer.\nWhy: One small animal does little, but a very large number of them can change a whole lake.'),
  mc('s5-1042', O, 'ls', '5-LS2-1', 'mdmussel', 'The mussels do not eat fish. Why did the number of young perch fall?',
    ['The tiny animals that young perch eat ran out of algae.', 'The young perch could not see in the clear water.', 'The mussels used up all of the water in the lake.', 'The big fish stopped eating the young perch.'],
    'Step 1: Follow the food chain from the algae up to the young perch.\nStep 2: Algae feed the tiny animals, and the tiny animals feed the young perch.\nStep 3: The mussels took the algae. The tiny animals fell from 80 to 15 in one liter, because they ran out of algae. Then the young perch had less to eat.\nWhy: In a food web, a change at the bottom can reach animals that never meet.'),
  drag('s5-1043', O, 'ls', '5-LS2-1', 'mdmussel', 'What happened to each part of the lake from the first check to the last one? Drag each part to the right box.',
    ['Zebra mussels', 'Algae in the water', 'Tiny animals', 'Young perch'], ['Went up', 'Went down'], [0, 1, 1, 1],
    'Step 1: Read each row of the table from left to right.\nStep 2: Zebra mussels went from 0 to 6,000. That is up.\nStep 3: Tiny animals went from 80 to 15, and young perch from 300 to 60. The clear water shows that algae went down too.\nWhy: A new kind of animal can push many others down when nothing keeps its own numbers small.'),
  multi('s5-1044', O, 'ls', '5-LS2-1', 'mdmussel', 'Select the TWO facts that help explain why zebra mussels spread so fast in this lake.',
    ['Few animals in North America eat them.', 'They have stripes on their shells.', 'There were plenty of algae for them to eat.', 'The scientists checked the lake three times.', 'They are smaller than a perch.'], [0, 2],
    'Step 1: What does any animal need in order to grow in number?\nStep 2: It needs food, and it must not be eaten faster than it can multiply.\nStep 3: The lake had plenty of algae, and few animals there eat zebra mussels. The stripes and the checks by scientists did not matter.\nWhy: In their first home, zebra mussels live with animals that eat them. In a new home, that balance is missing.'),
  mc('s5-1045', O, 'ls', '5-LS2-1', 'mdmussel', 'A visitor says, "The water is so clear now! The lake must be healthier." Which answer fits the data?',
    ['Clear water is not proof of health. The lake now feeds far fewer fish.', 'Yes. Clear water always means that more fish can live in it.', 'No. The lake was clearer before the mussels came.', 'Yes. The number of young perch went up each time.'],
    'Step 1: What does the row about young perch say?\nStep 2: One net held 300 young perch at first and only 60 six years later.\nStep 3: The water got clearer because the food at the bottom of the food web was gone. So clear water is not proof of health.\nWhy: A healthy ecosystem has enough food for many kinds of living things.'),
  write('s5-1046', O, 'ls', '5-LS2-1', 'mdmussel', 'At the next lake, a sign asks people to wash and dry their boats before they put them in the water. Explain why. Use data from Pine Lake.',
    ['How did the mussels get to Pine Lake?', 'What changed in the lake?', 'Why is it better to keep them out?'],
    ['Says that boats can carry mussels from lake to lake', 'Uses data from the table (such as young perch falling from 300 to 60)', 'Explains the link: mussels take the algae that the food web needs'],
    'One good answer: Zebra mussels came to Pine Lake on a boat, so a wet boat can bring them to the next lake. In Pine Lake the mussels took the algae that tiny animals eat. In six years the tiny animals fell from 80 to 15 in a liter, and the young perch in a net fell from 300 to 60. Washing boats keeps the next lake\'s food web safe.\n\nWhy: It is much easier to keep a new species out than to take it out later.'),
  // ===== The Orange at the Front of the Room (5-PS1-1) =====
  mc('s5-1047', M, 'ps', '5-PS1-1', 'mdsmell', 'What moved from the orange to the students in Test 1?',
    ['Bits of matter too small to see', 'A kind of light from the orange', 'Nothing at all moved', 'Pieces of peel that they could see'],
    'Step 1: Nobody saw anything move, but every row smelled the orange. What does that tell you?\nStep 2: Something from the orange must have reached the students. In the sealed bag it could not get out, and nobody smelled it.\nStep 3: So bits of matter too small to see moved through the air.\nWhy: Matter is made of particles too small to see. We can still notice them in other ways, such as by smell.'),
  mc('s5-1048', M, 'ps', '5-PS1-1', 'mdsmell', 'Why did the students in the last row smell the orange later than the students in the first row?',
    ['The particles needed more time to spread that far.', 'The particles got bigger on the way to the back.', 'The students in the back closed their eyes later.', 'The orange was peeled a second time for them.'],
    'Step 1: Compare the times in the Test 1 column with the distances.\nStep 2: At 1 meter it took 10 seconds. At 9 meters it took 4 minutes.\nStep 3: The particles move and bump into particles of air, so they spread little by little. They needed more time to spread as far as the last row.\nWhy: Particles of a gas are always moving. That is why a smell fills a room even when there is no wind.'),
  drop('s5-1049', M, 'ps', '5-PS1-1', 'mdsmell', 'Complete the sentences.', 'In Test 2 no one smelled the orange, because the particles could not get out of the {0}. This shows that a smell is made of {1}. The windows and doors were closed so that {2} would not carry the particles.',
    [['bag', 'orange', 'room'], ['matter', 'light', 'sound'], ['wind', 'sunlight', 'heat']], ['bag', 'matter', 'wind'],
    'Step 1: What was the only big difference between Test 1 and Test 2?\nStep 2: In Test 2 the orange was peeled in a sealed bag. The bag held the particles in.\nStep 3: Something that a bag can hold in is matter. The windows and doors were closed, so wind could not carry it.\nWhy: If something can be trapped in a bag, it takes up space. That is one sign of matter.'),
  multi('s5-1050', M, 'ps', '5-PS1-1', 'mdsmell', 'Select the TWO other events that are best explained by particles too small to see.',
    ['A balloon gets bigger when you blow into it.', 'A book falls when you let go of it.', 'Sugar disappears in tea, but the tea tastes sweet.', 'A magnet picks up a nail.', 'A shadow gets longer in the afternoon.'], [0, 2],
    'Step 1: For each event, ask, "Is there matter here that I cannot see?"\nStep 2: The balloon grows because particles of air push on it from the inside. The tea tastes sweet because particles of sugar are spread through it.\nStep 3: The falling book, the magnet and the shadow are about forces and light.\nWhy: The same idea, tiny particles, explains air, smells and things that dissolve.'),
  mc('s5-1051', M, 'ps', '5-PS1-1', 'mdsmell', 'The class repeats Test 1 with a fan blowing from the front to the back. What will most likely happen?',
    ['The last row will smell the orange sooner.', 'No one will smell the orange.', 'The first row will smell it after the last row.', 'All of the times will stay the same.'],
    'Step 1: What will the fan do to the air in the room?\nStep 2: It will push the air, and the particles in it, from the front to the back.\nStep 3: The particles will not have to spread only by their own bumping. So the last row will smell the orange sooner than 4 minutes.\nWhy: This is why the class kept the fans off. Moving air would change the result.'),
  write('s5-1052', M, 'ps', '5-PS1-1', 'mdsmell', 'A student says, "A smell is not a real thing, because you can\'t see it." Use both tests to explain why the student is wrong.',
    ['What happened in Test 1?', 'What happened when the orange was in a sealed bag?', 'What does that say about a smell?'],
    ['Uses Test 1: students smelled the orange, and it took longer to get farther away', 'Uses Test 2: no one smelled it, because the bag held it in', 'Says that a smell is matter, made of particles too small to see'],
    'One good answer: A smell is real matter. In Test 1 it reached the first row in 10 seconds and the last row in 4 minutes, so something was moving through the room. In Test 2 the bag was sealed, and no one smelled the orange. A bag can only hold in matter. The particles are just too small to see.\n\nWhy: Seeing is not the only way to get evidence. A fair test can show what our eyes cannot.'),
  // ===== Is the Jar Full? (5-PS1-1) =====
  mc('s5-1053', M, 'ps', '5-PS1-1', 'mdsand', 'How could 180 milliliters of sand fit into a jar that was already full of marbles?',
    ['The sand filled the spaces between the marbles.', 'The sand made the marbles smaller.', 'The sand turned into air inside the jar.', 'The sand pushed some marbles out of the jar.'],
    'Step 1: Picture a jar of marbles. Do the marbles touch on every side?\nStep 2: No. Marbles are round, so there are spaces between them.\nStep 3: Grains of sand are much smaller than marbles. The sand filled the spaces between the marbles, so the top stayed at the 500 line.\nWhy: Something can look full and still have empty spaces in it.'),
  mc('s5-1054', M, 'ps', '5-PS1-1', 'mdsand', 'The salt and the water made 104 milliliters, not 110. What does the model with the marbles suggest?',
    ['Tiny particles of the salt and the water fit in between each other.', 'Some of the salt was destroyed when it was stirred.', 'Some of the water turned into salt in the cup.', 'The salt floated up into the air of the room.'],
    'Step 1: In the marble model, why was the total volume less than the volumes added together?\nStep 2: Small pieces went into the spaces between big pieces.\nStep 3: If water and salt are also made of pieces, the same can happen. Tiny particles of the salt and the water fit in between each other.\nWhy: We cannot see these particles. But the missing 6 milliliters are evidence that there are particles with spaces around them.'),
  drag('s5-1055', M, 'ps', '5-PS1-1', 'mdsand', 'In this model, what do the parts of the jar stand for? Drag each one to the right box.',
    ['Marbles', 'Grains of sand', 'Gaps between the marbles'], ['Particles of matter', 'Space between particles'], [0, 0, 1],
    'Step 1: Which things in the jar are pieces you could pick up?\nStep 2: Marbles and grains of sand are pieces, so they stand for particles of matter.\nStep 3: The gaps are not pieces. They stand for the space between particles.\nWhy: A good model has a match for each important part of the real thing.'),
  multi('s5-1056', M, 'ps', '5-PS1-1', 'mdsand', 'Select the TWO ways in which the jar is different from real salt water.',
    ['The marbles are far bigger than real particles.', 'The jar holds pieces, but salt water does not.', 'The marbles stay in place, but particles of water keep moving.', 'The jar has a volume, but salt water does not.', 'The jar can be measured, but salt water cannot.'], [0, 2],
    'Step 1: Think about size and about motion.\nStep 2: Marbles can be seen. Real particles are far too small to see.\nStep 3: Marbles sit still in the jar, but particles in a liquid move all the time. Both the jar and the salt water are made of pieces, have a volume and can be measured.\nWhy: Every model leaves something out. It helps to say what.'),
  mc('s5-1057', M, 'ps', '5-PS1-1', 'mdsand', 'The cup of water had a mass of 100 grams, and the salt had a mass of 12 grams. What mass will the salt water have?',
    ['112 grams', '104 grams', '100 grams', '88 grams'],
    'Step 1: Ask whether any matter left the cup or came into it.\nStep 2: All of the salt and all of the water are still there.\nStep 3: 100 + 12 = 112 grams.\nWhy: Volume can shrink a little when particles fit in between each other. Mass counts all of the matter, so it does not change.'),
  write('s5-1058', M, 'ps', '5-PS1-1', 'mdsand', 'Explain how a jar of marbles and sand can help someone understand why salt "disappears" in water. Tell one thing that the model does not show well.',
    ['Where did the sand go in the jar?', 'What do the pieces stand for?', 'How are real particles different?'],
    ['Says that small pieces go into the spaces between bigger pieces', 'Links it to particles of salt and water that are too small to see (or to 104 instead of 110 milliliters)', 'Names one limit (size, motion, or that the marbles can be seen)'],
    'One good answer: When sand is poured on marbles, it goes into the spaces between them. In the same way, tiny particles of salt spread out between the particles of water. That is why the volume was only 104 milliliters, not 110. The model does not show that real particles are too small to see and that they are always moving.\n\nWhy: The salt is still there. It is only in pieces too small for our eyes.'),
  // ===== Shake It Into Butter (5-PS1-2) =====
  mc('s5-1059', M, 'ps', '5-PS1-2', 'mdbutter', 'Which data show that shaking did not change the amount of matter in the jar?',
    ['The closed jar had a mass of 640 grams all three times.', 'The cream turned into a yellow lump and a liquid.', 'The students took turns shaking for 12 minutes.', 'The butter had less mass than the buttermilk.'],
    'Step 1: Which measurement tells how much matter there is: the color, the time or the mass?\nStep 2: The mass. Find the three rows for the closed jar.\nStep 3: Before shaking, after 5 minutes and after 12 minutes, the mass was 640 grams. So the amount of matter did not change.\nWhy: No matter how different something looks, its mass stays the same if nothing gets in or out.'),
  mc('s5-1060', M, 'ps', '5-PS1-2', 'mdbutter', 'The class put in 240 grams of cream. The butter and the buttermilk add up to 237 grams. Where are the other 3 grams?',
    ['Stuck to the strainer and the jar', 'Destroyed by the shaking', 'Turned into the energy of the shaking', 'Used up to make the butter yellow'],
    'Step 1: Add the two masses: 105 + 132 = 237 grams. Then compare with 240.\nStep 2: 240 − 237 = 3 grams. Read the last sentence of the passage for a clue.\nStep 3: The strainer was still wet and a little greasy. So the 3 grams were stuck to the strainer and the jar.\nWhy: Matter is not destroyed. When some seems to be missing, look for the place where it went.'),
  drop('s5-1061', M, 'ps', '5-PS1-2', 'mdbutter', 'Complete the sentences.', 'The jar and lid had a mass of 400 grams, and the cream had a mass of {0} grams. Together that is {1} grams. After 12 minutes the butter and the buttermilk in the closed jar had a total mass of {2} grams.',
    [['105', '132', '240'], ['240', '400', '640'], ['237', '240', '640']], ['240', '640', '240'],
    'Step 1: Find the mass of the cream in the second paragraph.\nStep 2: It is 240 grams. 400 + 240 = 640 grams for the closed jar.\nStep 3: After 12 minutes the closed jar still had a mass of 640 grams. Take away the 400 grams of the jar and lid: 240 grams are left.\nWhy: Nothing had left the jar yet, so the butter and buttermilk together had the same mass as the cream.'),
  multi('s5-1062', M, 'ps', '5-PS1-2', 'mdbutter', 'Select the TWO actions that would make the mass of the closed jar go down.',
    ['Shaking it for 20 minutes', 'Spilling a spoonful of cream when the lid is off', 'Letting it stand still on the desk', 'Taking a taste of the butter and closing the jar again', 'Turning the jar upside down'], [1, 3],
    'Step 1: Mass goes down only if some matter leaves the jar.\nStep 2: Spilled cream leaves the jar. So does a taste of butter.\nStep 3: Shaking, standing and turning do not take anything out of a closed jar.\nWhy: The amount of matter depends on what is in the jar, not on how it is moved.'),
  mc('s5-1063', M, 'ps', '5-PS1-2', 'mdbutter', 'A bigger class starts with 720 grams of cream in a large closed jar. About how much butter should it get?',
    ['About 315 grams', 'About 105 grams', 'About 720 grams', 'About 585 grams'],
    'Step 1: How many times as much cream is this?\nStep 2: 720 ÷ 240 = 3 times as much.\nStep 3: The first class got 105 grams of butter. 3 × 105 = 315 grams.\nWhy: The butter comes from fat that is already in the cream. Three times the cream has three times the fat.'),
  write('s5-1064', M, 'ps', '5-PS1-2', 'mdbutter', 'A student says, "We made butter, so there is more matter now than before." Explain why this is wrong. Use numbers.',
    ['What was the mass before and after shaking?', 'Where did the butter come from?', 'What else was in the jar with the butter?'],
    ['Uses the mass of the closed jar: 640 grams before and after', 'Says that the butter was made from fat that was already in the cream', 'Counts the buttermilk too (105 + 132 grams, with a little stuck to the strainer)'],
    'One good answer: The closed jar had a mass of 640 grams before shaking and 640 grams after 12 minutes. So there is not more matter. The butter is made of fat that was already in the cream. We got 105 grams of butter and 132 grams of buttermilk from 240 grams of cream, and a little stuck to the strainer.\n\nWhy: Shaking moves matter around. It does not make any.'),
  // ===== Two Wet Powders (5-PS1-4) =====
  mc('s5-1065', M, 'ps', '5-PS1-4', 'mdplaster', 'In which cup did a new substance form?',
    ['Only in the cup with plaster', 'Only in the cup with sand', 'In both cups', 'In neither cup'],
    'Step 1: Compare what each cup held at the start with what it held after two days.\nStep 2: The sand was loose sand again when it dried. The plaster was a powder, and it became a hard block.\nStep 3: The plaster also got warm by itself, and the crushed block did not harden again. So a new substance formed only in the cup with plaster.\nWhy: When a mixture makes something with different properties, a new substance has formed.'),
  mc('s5-1066', M, 'ps', '5-PS1-4', 'mdplaster', 'Which result is the best sign that mixing sand and water did not make a new substance?',
    ['When the water was gone, the sand was loose sand again.', 'The sand was white, like the plaster.', 'The teacher used the same amount of water in both cups.', 'The thermometer stood in the cup for 20 minutes.'],
    'Step 1: Look at the column for Cup 2. Which row compares the sand before and after?\nStep 2: After two days it was dry, loose sand, the same as at the start.\nStep 3: A substance that comes back unchanged was only mixed. It did not become something new.\nWhy: In a mixture, each part keeps its own properties.'),
  drag('s5-1067', M, 'ps', '5-PS1-4', 'mdplaster', 'Did mixing make a new substance in each case? Drag each one to the right box.',
    ['Vinegar and baking soda fizz.', 'Peas and rice are stirred together.', 'Cake batter is baked into a cake.', 'Beads are mixed with sand.'], ['A new substance forms', 'Only a mixture'], [0, 1, 0, 1],
    'Step 1: For each case, ask, "Are there new properties, or could I sort the parts out again?"\nStep 2: Fizzing makes a new gas. A baked cake is firm and spongy and cannot be turned back into batter.\nStep 3: Peas and rice, or beads and sand, can be sorted out. They are only mixtures.\nWhy: A gas, heat, a new color or a new firmness can be signs of a new substance.'),
  multi('s5-1068', M, 'ps', '5-PS1-4', 'mdplaster', 'Select the TWO observations that support the idea that plaster and water make a new substance.',
    ['The mix got 17 degrees warmer by itself.', 'The mix was in a cup.', 'The crushed block did not get hard again with water.', 'The powder was white.', 'The teacher stirred the mix.'], [0, 2],
    'Step 1: Look for changes that did not happen in the cup of sand.\nStep 2: The plaster went from 21 °C to 38 °C. 38 − 21 = 17 degrees. The sand stayed at 21 °C.\nStep 3: The first powder got hard with water, but the crushed block did not. So the block is not the same substance as the powder.\nWhy: Different properties mean a different substance.'),
  mc('s5-1069', M, 'ps', '5-PS1-4', 'mdplaster', 'A student wants to use the crushed plaster to make another copy of a leaf. Will it work?',
    ['No. The crushed block does not get hard with water again.', 'Yes. The crushed block is the same powder as before.', 'No. Plaster can never be mixed with water.', 'Yes. The crushed block gets hot, so it will set.'],
    'Step 1: Which row tells what happened when the teacher added water a second time?\nStep 2: The last row. Cup 1 became a gritty mix that does not get hard.\nStep 3: To make a copy, the mix must get hard. So it will not work.\nWhy: The powder joined with water to make the block. That change is not undone by crushing.'),
  write('s5-1070', M, 'ps', '5-PS1-4', 'mdplaster', 'Compare the two cups. Explain how you know that one made a new substance and the other did not. Use at least two results from the table.',
    ['What happened to the temperatures?', 'What was in each cup after two days?', 'What happened with water the second time?'],
    ['Says that plaster and water made a new substance and that sand and water did not', 'Uses one result for the plaster (warmer by 17 degrees, a hard block, or did not set again)', 'Uses one result for the sand (same temperature, loose again, or the same when wet)'],
    'One good answer: The plaster and water made a new substance. The mix warmed up from 21 °C to 38 °C and turned into a hard block, and when it was crushed it did not get hard again. The sand stayed at 21 °C and was loose sand again when it dried. So the sand and water were only a mixture.\n\nWhy: Scientists compare properties before and after to find out if a substance is new.'),
  // ===== People on an Orange (5-PS2-1) =====
  mc('s5-1071', E, 'es', '5-PS2-1', 'mdorange', 'What is the same about the paths of all four balls?',
    ['Each one points toward the center of Earth.', 'Each one points to the bottom of the page.', 'Each one points to the South Pole.', 'Each one points away from the person\'s feet.'],
    'Step 1: On the drawing the four arrows point in four ways: to the bottom, the top, the right and the left. What do they all point at?\nStep 2: The ball at the North Pole moves down the page. The one at the South Pole moves up the page. The two at the sides move inward.\nStep 3: All four move toward the middle of the orange. That is the center of Earth.\nWhy: Gravity pulls things toward the center of Earth from every place on it.'),
  mc('s5-1072', E, 'es', '5-PS2-1', 'mdorange', 'What is the best answer to Ravi\'s question about Australia?',
    ['People there are pulled toward the center of Earth, just like us.', 'People there hold on, because they are upside down.', 'Gravity is not needed there, because it is on the bottom.', 'Australia is not really on the other side of Earth.'],
    'Step 1: What do people in all four places say about a dropped ball?\nStep 2: They say that it falls to the ground by their feet. So the ground is "down" for all of them.\nStep 3: People in Australia are pulled toward the center of Earth, just like us. They have no reason to fall off.\nWhy: "Down" is not the bottom of a page or a globe. Down means toward the center of Earth.'),
  drop('s5-1073', E, 'es', '5-PS2-1', 'mdorange', 'Complete the sentences.', 'On the drawing, the ball in Ecuador moves to the {0}, and the ball in Singapore moves to the {1}. The arrows point in {2} directions on the page, but both balls fall toward {3}.',
    [['left', 'right'], ['left', 'right'], ['the same', 'opposite'], ['the center of Earth', 'the South Pole']], ['right', 'left', 'opposite', 'the center of Earth'],
    'Step 1: Find the rows for Ecuador and Singapore. Read the last column.\nStep 2: The ball in Ecuador moves to the right. The ball in Singapore moves to the left. Left and right are opposite directions.\nStep 3: The two people stand on opposite sides, so both arrows point to the middle, the center of Earth.\nWhy: The direction on the page depends on where you stand. The place it points to is always the same.'),
  multi('s5-1074', E, 'es', '5-PS2-1', 'mdorange', 'Select the TWO ways in which the orange is a good model for this question.',
    ['It is round, like Earth.', 'It has a peel that smells good.', 'It pulls the paper people down with strong gravity.', 'It has a center that the toothpicks can point to.', 'It is the same size as Earth.'], [0, 3],
    'Step 1: Which parts of the orange did the class use to answer the question?\nStep 2: People can stand on all sides of it, because it is round, like Earth. The toothpicks show the direction to its center.\nStep 3: The orange is not as big as Earth, and its own pull is far too weak to notice. Its smell has nothing to do with the question.\nWhy: A model is good when it matches the parts that matter for the question.'),
  mc('s5-1075', E, 'es', '5-PS2-1', 'mdorange', 'The students turn the orange so that the South Pole is at the top of the page. What will now be true for the person at the South Pole?',
    ['On the drawing, the ball now moves to the bottom of the page.', 'On the drawing, the ball still moves to the top of the page.', 'The ball no longer falls to the person\'s feet.', 'The ball now falls away from the orange.'],
    'Step 1: Where is the center of the orange for a person who stands on top?\nStep 2: It is below the feet, toward the bottom of the page.\nStep 3: The ball always moves toward the center. So on the drawing the ball now moves to the bottom of the page.\nWhy: Turning the drawing changes the words "top" and "bottom." It does not change what gravity does.'),
  write('s5-1076', E, 'es', '5-PS2-1', 'mdorange', 'Explain what "down" means on a round Earth. Use two of the places in the table.',
    ['Which way does a dropped ball move at each place, on the drawing?', 'What do both arrows point to?', 'So what does "down" mean?'],
    ['Uses two places from the table and their arrows', 'Says that the arrows point in different directions on the page', 'Says that down means toward the center of Earth (gravity pulls that way)'],
    'One good answer: At the North Pole a dropped ball moves to the bottom of the page, and at the South Pole it moves to the top of the page. The arrows point in opposite directions, but both point to the center of Earth. So "down" means toward the center of Earth, because gravity pulls everything that way.\n\nWhy: That is why people can stand on every side of Earth and feel right side up.'),
  // ===== One Sun, Five Skies (5-ESS1-1) =====
  mc('s5-1077', E, 'es', '5-ESS1-1', 'mdsun', 'Why is sunlight so much weaker at Neptune than at Earth?',
    ['Neptune is much farther from the Sun.', 'The Sun gives off less light on that side.', 'Neptune is a much smaller planet.', 'The Sun gets smaller as time goes by.'],
    'Step 1: Compare the second column for Earth and for Neptune.\nStep 2: Neptune is 30 times as far from the Sun as Earth is.\nStep 3: It is the same Sun with the same light. The light is weaker there because Neptune is much farther away.\nWhy: Light spreads out as it travels. The farther it goes, the less of it reaches any one spot.'),
  mc('s5-1078', E, 'es', '5-ESS1-1', 'mdsun', 'Many stars give off more light than the Sun does. Why does the Sun look so much brighter to us?',
    ['The Sun is far closer to Earth than any other star.', 'The Sun is the only star that makes its own light.', 'The other stars shine only at night.', 'The Sun is the largest star in space.'],
    'Step 1: What does the flashlight model say about near and far?\nStep 2: The card looks bright when it is near the light and dim when it is far away.\nStep 3: The other stars are very far away. The Sun is far closer to Earth than any other star, so it looks brightest.\nWhy: How bright a star looks depends on how much light it gives off and on how far away it is.'),
  drag('s5-1079', E, 'es', '5-ESS1-1', 'mdsun', 'Compare the sunlight at each planet with the sunlight at Earth. Drag each planet to the right box.',
    ['Mercury', 'Mars', 'Jupiter', 'Neptune'], ['Stronger than at Earth', 'Weaker than at Earth'], [0, 1, 1, 1],
    'Step 1: Earth is 1 in the table. Decide if each number is more than 1 or less than 1.\nStep 2: Mercury is almost 7, which is more than 1. So the light there is stronger.\nStep 3: 1/2, 1/27 and 1/900 are all less than 1. The light at Mars, Jupiter and Neptune is weaker.\nWhy: Only Mercury is closer to the Sun than Earth is, and closer means brighter.'),
  multi('s5-1080', E, 'es', '5-ESS1-1', 'mdsun', 'Select the TWO things that the flashlight model shows correctly.',
    ['The source of the light stays the same for everyone.', 'The Sun has a switch that can turn it off.', 'Light looks dimmer from farther away.', 'The Sun is about as big as a flashlight.', 'The planets stand in a gym.'], [0, 2],
    'Step 1: What did the students change, and what stayed the same?\nStep 2: The flashlight never changed. Only the distance did.\nStep 3: That is like the Sun: one source for all planets, and dimmer light farther away. A switch, the size and the gym are only parts of the model.\nWhy: When you use a model, ask which parts match the real thing and which do not.'),
  mc('s5-1081', E, 'es', '5-ESS1-1', 'mdsun', 'A spacecraft makes electricity from sunlight. It works well near Earth. What should engineers plan for a trip to Jupiter?',
    ['Much larger panels, because the light there is only about 1/27 as strong', 'Much smaller panels, because the light there is stronger', 'The same panels, because the Sun is the same', 'No panels at all, because no sunlight reaches Jupiter'],
    'Step 1: Find the strength of the sunlight at Jupiter.\nStep 2: It is about 1/27 of the strength at Earth. That is weak, but it is not zero.\nStep 3: To catch enough of the weak light, the spacecraft needs much larger panels.\nWhy: Engineers use data about distance and light to plan what a spacecraft must carry.'),
  write('s5-1082', E, 'es', '5-ESS1-1', 'mdsun', 'A student says, "The Sun must be a weaker star at Mars, because it looks dimmer from there." Use the table and the flashlight model to explain what is wrong.',
    ['Did the flashlight change?', 'How far away is Mars, compared with Earth?', 'What does the distance do to the light?'],
    ['Says that the Sun is the same star with the same light', 'Uses the table: Mars is 1.5 times as far, and the sunlight is a little less than 1/2', 'Uses the model: the card looked dimmer farther away, but the flashlight did not change'],
    'One good answer: The Sun does not change. It is the same star for every planet. Mars is 1.5 times as far from the Sun as Earth is, so the sunlight there is a little less than half as strong. In the gym the card looked dimmer from far away, but the flashlight was the same.\n\nWhy: How bright something looks depends on how far away you are.'),
  // ===== All the Water in 1,000 Cups (5-ESS2-2) =====
  mc('s5-1083', E, 'es', '5-ESS2-2', 'mdcups', 'How many of the 1,000 cups hold fresh water?',
    ['About 25', 'About 8', 'About 965', 'About 975'],
    'Step 1: Use the middle column. Pick out the rows that say "Fresh."\nStep 2: Ice has 17 cups, and fresh water under the ground has 8 cups. Lakes and rivers add only a spoonful.\nStep 3: 17 + 8 = 25. So about 25 of the 1,000 cups hold fresh water.\nWhy: Nearly all of the water on Earth is salty. People, farm animals and most crops need fresh water.'),
  mc('s5-1084', E, 'es', '5-ESS2-2', 'mdcups', 'Where is most of the fresh water on Earth?',
    ['In ice and snow', 'In rivers', 'In lakes', 'Under the ground'],
    'Step 1: Look only at the rows that say "Fresh." Find the largest amount.\nStep 2: The amounts are 17 cups, 8 cups, 1 tablespoon and a few drops.\nStep 3: 17 cups is the largest. It is the row for ice and snow that stay frozen all year.\nWhy: Most of this ice is near the poles, far from most people. That makes it hard to use.'),
  drop('s5-1085', E, 'es', '5-ESS2-2', 'mdcups', 'Complete the sentences.', 'In the model, {0} cups hold salty water. For every cup of fresh water under the ground, there are about {1} cups of ice and snow. All of the rivers on Earth together would be {2}.',
    [['965', '975', '990'], ['2', '9', '17'], ['a few drops', 'one tablespoon', '10 cups']], ['975', '2', 'a few drops'],
    'Step 1: Add the two rows that say "Salty."\nStep 2: 965 + 10 = 975 cups. For the ice, compare 17 cups with 8 cups: 17 is about 2 times 8.\nStep 3: The last row says that rivers are a few drops.\nWhy: Rivers look big to us, but they hold a tiny part of the water on Earth at any one time.'),
  multi('s5-1086', E, 'es', '5-ESS2-2', 'mdcups', 'Select the TWO statements that the model supports.',
    ['Oceans hold more than 9 of every 10 cups of water.', 'There is more fresh water in rivers than under the ground.', 'Most of the water on Earth cannot be used for drinking as it is.', 'Lakes hold most of the fresh water.', 'Half of the water on Earth is ice.'], [0, 2],
    'Step 1: Check each statement against the numbers in the table.\nStep 2: Oceans have 965 of 1,000 cups. That is more than 9 of every 10.\nStep 3: 975 cups are salty, and people cannot drink salty water. So most of the water cannot be used as it is. Rivers and lakes hold far less than the ground, and ice is only 17 cups.\nWhy: A model with numbers lets you test what people say.'),
  mc('s5-1087', E, 'es', '5-ESS2-2', 'mdcups', 'Many towns dig wells. Which row of the table explains why this makes sense?',
    ['Fresh water under the ground: 8 cups, far more than lakes and rivers hold', 'Oceans: 965 cups, the most water of all', 'Ice and snow: 17 cups, the most fresh water of all', 'Rivers: a few drops, the easiest water to reach'],
    'Step 1: What kind of water does a well reach, and is it fresh?\nStep 2: A well goes down to water under the ground. In the model, 8 cups of it are fresh.\nStep 3: Lakes hold about 1 tablespoon, and rivers a few drops. So the ground holds far more fresh water than lakes and rivers do.\nWhy: Many people drink water from under the ground, even if they never see it.'),
  write('s5-1088', E, 'es', '5-ESS2-2', 'mdcups', 'A friend says, "Earth is covered with water, so we can never run out of water to drink." Use the model to answer your friend.',
    ['How much of the water is salty?', 'Where is most of the fresh water?', 'How much is in lakes and rivers?'],
    ['Says that almost all water is salty (965 or 975 of 1,000 cups)', 'Says that most fresh water is ice, or is under the ground (17 cups or 8 cups)', 'Says that only a little is easy to use, so we should take care of it'],
    'One good answer: Earth has a lot of water, but 975 of every 1,000 cups are salty, and we cannot drink that. Of the 25 cups of fresh water, 17 are frozen. Lakes hold only about a tablespoon, and rivers a few drops. So the water we can use is a small part, and we should not waste it or make it dirty.\n\nWhy: What matters is not how much water there is, but how much of it is fresh and easy to reach.')
];
for (const it of NEW) B.items.push(it);
}
