/* Grade 3 science: questions written for Tennessee's grade 3 standards (TCAP Science), flag tn.
   Tennessee's grade 3 standards include topics our grade 3 bank did not cover: how biodiversity and human resources
   change together (3.LS4.2), the water cycle (3.ESS2.2) and how Earth's spheres interact (3.ESS2.1). These questions
   fill those standards and add to animal groups (3.LS2.1) and changing habitats (3.LS4.1). They carry Tennessee's
   standard codes and appear on Tennessee's practice test only; the habitat and group questions also join grade 3
   topic practice for every state.
   Every question is Owlmark's own. Counts and stories in the questions are made up for the question.
   Sources read (2026-12-25):
   - Tennessee State Board of Education, Tennessee Academic Standards for Science (attachment of October 28, 2022):
     the grade 3 standards.
     https://tn.gov/content/dam/tn/stateboardofeducation/documents/2022-sbe-meetings/october-28%2c-2022-sbe-meeting/10-28-22%20IV%20L%20TN%20Academic%20Science%20Standards%20Attachment.pdf
   - Tennessee Department of Education, TCAP Grade 3 Science Assessment Blueprint 2026-27.
     https://www.tn.gov/content/dam/tn/education/blueprints/Grade_3_SCI_Blueprint_2026-27.pdf
   - U.S. Geological Survey, Water cycle (energy from the Sun and the force of gravity drive the water cycle; the
     Sun's energy makes liquid water evaporate into water vapor; clouds form when water condenses; gravity makes
     rain and snow fall and water flow downhill; oceans store 96% of Earth's water)
     https://www.usgs.gov/water-science-school/water-cycle
   - U.S. Geological Survey, The Sun and the Water Cycle (the Sun is what makes the water cycle go around;
     evaporation is the main way water gets from the land and oceans back into the sky)
     https://www.usgs.gov/special-topics/water-science-school/science/sun-and-water-cycle
   - USDA Forest Service, Pollinators (pollination moves pollen from flower to flower; bees and other animal
     pollinators are crucial to producing most fruits and vegetables and more than 100 crops grown in the United States)
     https://www.fs.usda.gov/managing-land/wildflowers/pollinators
   - National Park Service, Shenandoah National Park, Brook Trout (brook trout do best in streams cooler than 20
     degrees Celsius; closed canopy forest cover is key to their long-term success)
     https://www.nps.gov/shen/learn/nature/brook-trout.htm */
{
const B = window.OWL_BANK.S3;
const base = (id, cat, code, skill) => ({ id, cat, tn: true, align: { 'FL-BEST': code, TEKS: code }, diff: 2, ...(skill ? { skill } : {}) });
const mc = (id, cat, code, stem, choices, why, fig, skill) => ({ ...base(id, cat, code, skill), type: 'mc', stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
const multi = (id, cat, code, stem, choices, answer, why, skill) => ({ ...base(id, cat, code, skill), type: 'multi', stem, choices, answer, why });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const WC = 'The water cycle', SP = "Earth's spheres";
const NEW = [
  // 3.LS4.2 Biodiversity and the resources people use change together.
  mc('s3-0111', 'ls', '3.LS4.2', "A forest at the edge of a town was cut down to build stores. A class counted the kinds of birds there before and after. Which statement do the data support?",
    ["Fewer kinds of birds live there now.", "More kinds of birds live there now.", "The same kinds of birds live there now.", "No birds ever lived in the forest."],
    "Step 1: Biodiversity means how many different kinds of living things are in a place. Compare the two counts.\nStep 2: The table shows 14 kinds of birds before the forest was cut and 5 kinds after.\nStep 3: 5 is less than 14, so the answer is that fewer kinds of birds live there now.\nWhy: When people change a habitat, the number of kinds of living things there can change too.",
    tbl(['When', 'Kinds of birds'], [['Before', '14'], ['After', '5']], 'Bird count at the edge of town')),
  mc('s3-0112', 'ls', '3.LS4.2', "A farmer plants rows of wildflowers next to her apple trees. The next year, more kinds of bees visit the farm, and the trees grow more apples. What does this show?",
    ["Having more kinds of living things can help people grow food.", "Bees stop apple trees from growing fruit.", "Wildflowers take all the water from the trees.", "Apple trees grow the same with or without bees."],
    "Step 1: Look for what changed first and what changed next on the farm.\nStep 2: First the farmer added wildflowers, and more kinds of bees came. Bees carry pollen from flower to flower, which helps plants make fruit.\nStep 3: Then the trees grew more apples. So the answer is that having more kinds of living things can help people grow food.\nWhy: People depend on living things for resources such as food. When biodiversity goes up or down, those resources can change with it."),
  mc('s3-0113', 'ls', '3.LS4.2', "People catch fish in a lake for food. Each year they catch more, and now very few big fish are left. Which plan keeps fish in the lake for people in the future?",
    ["Set a limit on how many fish each person may catch.", "Catch the last big fish before they are gone.", "Take the plants out of the lake.", "Let everyone catch as many fish as they want."],
    "Step 1: The fish are a resource. Think about what must stay in the lake so that there are fish next year.\nStep 2: Fish that stay in the lake can lay eggs, and the eggs grow into new fish.\nStep 3: A catch limit leaves enough fish to make more fish. So the answer is to set a limit on how many fish each person may catch.\nWhy: A living resource lasts only if people do not use it faster than it can grow back."),
  multi('s3-0114', 'ls', '3.LS4.2', "A town wants to use some land next to a marsh. Many kinds of plants and animals live in the marsh. Select the TWO choices that let people use the land and still protect the kinds of living things there.",
    ["Build a raised walkway so visitors do not step on the plants.", "Drain the water from the marsh and plant grass.", "Leave most of the marsh as it is and build on the dry land.", "Fill the marsh with soil to make a parking lot.", "Pull out every plant that grows in the water."], [0, 2],
    "Step 1: The marsh plants and animals need their wet home. Cross out any choice that takes the water or the plants away.\nStep 2: Draining the marsh, filling it with soil, and pulling out the water plants all destroy the habitat.\nStep 3: A raised walkway keeps feet off the plants, and building on the dry land leaves the marsh in place. So the answers are \"Build a raised walkway so visitors do not step on the plants\" and \"Leave most of the marsh as it is and build on the dry land.\"\nWhy: People can meet their needs and still leave habitats whole, which protects biodiversity."),
  mc('s3-0115', 'ls', '3.LS4.2', "A class counts the kinds of plants and animals in two places at school. Which place has more biodiversity?",
    ["The meadow, because it has more kinds of living things.", "The lawn, because it has fewer kinds of living things.", "The lawn, because the grass is cut short.", "Both places, because both have living things."],
    "Step 1: Biodiversity is the number of different kinds of living things in a place. Find the bigger count.\nStep 2: The table shows 6 kinds in the mowed lawn and 23 kinds in the meadow.\nStep 3: 23 is more than 6. So the answer is the meadow, because it has more kinds of living things.\nWhy: Places that people change a lot, such as a mowed lawn, often have fewer kinds of living things than places left to grow.",
    tbl(['Place', 'Kinds counted'], [['Mowed lawn', '6'], ['Meadow', '23']], 'Kinds of living things at school')),
  // 3.ESS2.2 The water cycle, driven by energy from the Sun.
  mc('s3-0116', 'es', '3.ESS2.2', "Water in oceans and lakes changes into water vapor and rises into the air. What gives the energy for this change?",
    ["the Sun", "the Moon", "the wind", "the clouds"],
    "Step 1: Liquid water needs heat energy to change into a gas. Think about what warms the oceans and lakes every day.\nStep 2: Sunlight warms the water at the surface. Some of the warm water changes into water vapor. This is called evaporation.\nStep 3: The heat comes from sunlight, so the answer is the Sun.\nWhy: The Sun's energy keeps the water cycle going.", null, WC),
  mc('s3-0117', 'es', '3.ESS2.2', "A student makes a model of the water cycle. She puts warm water in a bowl, covers the bowl with clear plastic wrap, and sets it in a sunny window. Soon, drops of water form under the plastic wrap. Which part of the water cycle do the drops show?",
    ["condensation", "evaporation", "precipitation", "runoff"],
    "Step 1: The drops formed from water vapor in the air inside the bowl. Name the change from a gas to a liquid.\nStep 2: Water in the bowl evaporated into water vapor. The vapor touched the cooler plastic wrap and turned back into liquid drops.\nStep 3: Water vapor changing into liquid water is condensation, so the answer is condensation.\nWhy: Clouds form the same way: water vapor cools high in the air and condenses into tiny drops.", null, WC),
  mc('s3-0118', 'es', '3.ESS2.2', "Which list shows how water moves from the ocean to the land in the water cycle, in order?",
    ["evaporation, condensation, precipitation", "precipitation, evaporation, condensation", "condensation, precipitation, evaporation", "evaporation, precipitation, condensation"],
    "Step 1: Start with liquid water in the ocean and follow it step by step.\nStep 2: First the Sun's heat changes ocean water into water vapor. That is evaporation. Next the vapor cools and forms clouds. That is condensation.\nStep 3: Last, water falls from the clouds as rain or snow. That is precipitation. So the answer is evaporation, condensation, precipitation.\nWhy: The water cycle is a pattern that repeats. The same water is used again and again.", null, WC),
  multi('s3-0119', 'es', '3.ESS2.2', "Select the TWO statements about the water cycle that are correct.",
    ["Energy from the Sun changes liquid water into water vapor.", "Rain that falls on land can flow into rivers and back to the ocean.", "New water is made each time it rains.", "Clouds are made of smoke from fires.", "Water stops moving when it reaches the ocean."], [0, 1],
    "Step 1: The water cycle moves the same water around and around. Cross out any statement that says water is made new or stops moving.\nStep 2: Rain is not new water, clouds are made of tiny drops of water, and ocean water evaporates again.\nStep 3: The Sun's heat makes water evaporate, and gravity pulls rain downhill into rivers that flow to the ocean. So the answers are \"Energy from the Sun changes liquid water into water vapor\" and \"Rain that falls on land can flow into rivers and back to the ocean.\"\nWhy: The Sun's energy lifts water into the air, and gravity brings it back down and moves it across the land.", WC),
  // 3.ESS2.1 Earth's spheres: rock and soil (geosphere), water (hydrosphere), air (atmosphere), living things (biosphere).
  mc('s3-0120', 'es', '3.ESS2.1', "Earth has four main parts called spheres: the geosphere (rock and soil), the hydrosphere (water), the atmosphere (air) and the biosphere (living things). A river carries sand downstream and drops it on its banks. Which two spheres are working together?",
    ["the hydrosphere and the geosphere", "the atmosphere and the biosphere", "the biosphere and the hydrosphere", "the atmosphere and the geosphere"],
    "Step 1: Name the two things in the story, and match each one to its sphere.\nStep 2: The river is water, so it is part of the hydrosphere. The sand is tiny bits of rock, so it is part of the geosphere.\nStep 3: Water is moving rock. So the answer is the hydrosphere and the geosphere.\nWhy: Earth's spheres are always changing one another. Moving water is one way land is shaped.", null, SP),
  mc('s3-0121', 'es', '3.ESS2.1', "Earth has four main spheres: the geosphere (rock and soil), the hydrosphere (water), the atmosphere (air) and the biosphere (living things). A tree takes in a gas from the air through its leaves. Which two spheres are working together?",
    ["the biosphere and the atmosphere", "the geosphere and the hydrosphere", "the hydrosphere and the atmosphere", "the geosphere and the atmosphere"],
    "Step 1: Name the two things in the story, and match each one to its sphere.\nStep 2: The tree is a living thing, so it is part of the biosphere. The gas comes from the air, so it is part of the atmosphere.\nStep 3: A living thing is using air. So the answer is the biosphere and the atmosphere.\nWhy: Living things depend on the other spheres for what they need, such as air, water and soil.", null, SP),
  mc('s3-0122', 'es', '3.ESS2.1', "A student builds a model of Earth's spheres. She uses a tray of soil for the geosphere, a spray bottle of water for the hydrosphere, a fan for the atmosphere and small plants for the biosphere. She sprays water on bare soil and on soil with plants. More soil washes away from the bare soil. What does the model show?",
    ["Living things can help hold the land in place when water flows.", "Water cannot move soil from one place to another.", "Air is the only thing that changes the land.", "Plants make the soil wash away faster."],
    "Step 1: Compare the two parts of the tray. Only one thing is different between them.\nStep 2: One part has plants and the other part is bare. The same water was sprayed on both.\nStep 3: Less soil washed away where plants were growing. So the answer is that living things can help hold the land in place when water flows.\nWhy: The biosphere, the hydrosphere and the geosphere act on each other. Plant roots hold soil that moving water would carry away.", null, SP),
  // 3.LS2.1 Animals in groups.
  mc('s3-0123', 'ls', '3.LS2.1', "A student watches a flock of geese eating in a field. A few geese keep their heads up and look around while the others eat. When a fox comes near, those geese honk and the whole flock flies away. How does living in a group help the geese?",
    ["Some can watch for danger while the others eat.", "Each goose gets more food than it would alone.", "The geese no longer need to fly.", "The fox cannot see a large flock."],
    "Step 1: Look at the jobs the geese have in the story.\nStep 2: Most geese eat. A few look around, and they honk when the fox comes.\nStep 3: The honk warns every goose in time to get away. So the answer is that some can watch for danger while the others eat.\nWhy: In a group, animals can share jobs such as watching for danger. That helps the members survive."),
  mc('s3-0124', 'ls', '3.LS2.1', "Small fish called sardines swim close together in a large group called a school. A bigger fish hunts them. Why is a sardine safer in a school than alone?",
    ["It is hard for the hunter to pick out one fish from the moving group.", "The school makes each sardine grow bigger than the hunter.", "The hunter is not able to swim anywhere near a school.", "Sardines in a school do not need to find any food."],
    "Step 1: Picture the hunter looking at one fish alone, and then at hundreds of fish moving together.\nStep 2: One fish alone is easy to follow. In a school, many fish flash and turn at once.\nStep 3: The hunter has trouble following just one of them. So the answer is that it is hard for the hunter to pick out one fish from the moving group.\nWhy: Being part of a group can protect animals from the animals that hunt them."),
  // 3.LS4.1 When a habitat changes.
  mc('s3-0125', 'ls', '3.LS4.1', "Frogs lay their eggs in the water of a small pond. The pond is drained to build houses. What will most likely happen to the frogs that lived there?",
    ["They will move away or die, because they have no water for their eggs.", "They will lay their eggs on the dry ground.", "They will stay, because frogs do not need water.", "They will change into animals that live on dry land."],
    "Step 1: Think about what the frogs need from the pond.\nStep 2: The story says frogs lay their eggs in the pond water. With the pond gone, there is no place for the eggs.\nStep 3: Frogs that cannot find water nearby will not have young there. So the answer is that they will move away or die, because they have no water for their eggs.\nWhy: When a habitat changes, living things that cannot meet their needs there must move or they do not survive."),
  mc('s3-0126', 'ls', '3.LS4.1', "A fire burned many trees in a forest. A year later, grass covered the ground. Scientists counted two kinds of animals before the fire and one year after. Which statement do the data support?",
    ["The change hurt the squirrels and helped the rabbits.", "The change helped the squirrels and hurt the rabbits.", "The change hurt both kinds of animals.", "The change did not affect either kind of animal."],
    "Step 1: Read across each row to see whether the number went up or down.\nStep 2: The table shows squirrels went from 40 to 6. Squirrels live in trees, and many trees burned. Rabbits went from 10 to 25. Rabbits eat grass, and grass grew after the fire.\nStep 3: Fewer squirrels and more rabbits means the answer is that the change hurt the squirrels and helped the rabbits.\nWhy: The same change in a habitat can make life harder for some living things and easier for others.",
    tbl(['Animal', 'Before', 'After'], [['Squirrels', '40', '6'], ['Rabbits', '10', '25']], 'Animals counted before and after the fire')),
  mc('s3-0127', 'ls', '3.LS4.1', "Trout are fish that need cold water. Tall trees shade a stream and keep its water cold. Then the trees are cut down, and the stream gets warmer. What will most likely happen?",
    ["Fewer trout will live in the stream.", "More trout will live in the stream.", "The trout will start to live on land.", "The trout will make the water cold again."],
    "Step 1: Find what trout need, and check whether the stream still has it.\nStep 2: Trout need cold water. Without shade, the Sun warms the stream.\nStep 3: The stream no longer meets the trout's need, so trout will leave or die. The answer is that fewer trout will live in the stream.\nWhy: Living things survive only where their needs are met. A change to one part of a habitat can change which animals can live there.")
];
for (const it of NEW) B.items.push(it);
// Topic practice: the habitat questions join "Surviving in a habitat" and the group questions join "Animals that live in groups".
const TP = window.OWL_TOPICS.S3, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('survive', ['3.LS4.1', '3.LS4.2']); join('groups', ['3.LS2.1']);
}
