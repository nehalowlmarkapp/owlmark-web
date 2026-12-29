/* Grade 4 science: questions written for Tennessee's grade 4 standards (TCAP Science), flag tn.
   Tennessee's grade 4 standards include topics our grade 4 bank did not cover: food chains and food webs (4.LS2.1),
   producers, consumers and decomposers (4.LS2.2), adding or removing a species (4.LS2.3), and how living things
   change the land (4.ESS2.3). These questions fill those standards and add to using fossils to order rock layers
   (4.ESS1.2). They carry Tennessee's standard codes and appear on Tennessee's practice test only; the land and rock
   layer questions also join grade 4 topic practice for every state.
   Every question is Owlmark's own. Food webs, counts and rock layers in the questions are made up for the question.
   Sources read (2026-12-25):
   - Tennessee State Board of Education, Tennessee Academic Standards for Science (attachment of October 28, 2022):
     the grade 4 standards (4.ESS2.3 names roots holding soil, beaver shelters redirecting water, paved surfaces
     changing runoff and leaves blocking waterways).
     https://tn.gov/content/dam/tn/stateboardofeducation/documents/2022-sbe-meetings/october-28%2c-2022-sbe-meeting/10-28-22%20IV%20L%20TN%20Academic%20Science%20Standards%20Attachment.pdf
   - Tennessee Department of Education, TCAP Grade 4 Science Assessment Blueprint 2025-26 (the 2026-27 file could not
     be opened).
     https://www.tn.gov/content/dam/tn/education/blueprints/GR4_SCI_TCAP_Blueprint_2025-26.pdf
   - National Park Service, Rocky Mountain National Park, Beavers (beavers cut willow and aspen to build dams and
     lodges; dams make ponds and wetlands that change the landscape and give many plants and animals a home; an
     abandoned pond may become a meadow)
     https://www.nps.gov/romo/learn/nature/beavers.htm
   - U.S. Geological Survey, Watersheds and Drainage Basins (rain cannot soak into pavement, so it runs quickly to
     streams)
     https://www.usgs.gov/special-topics/water-science-school/science/watersheds-and-drainage-basins
   - National Park Service, Prairie Dogs of the Southwest: Ecology (digging prairie dogs mix subsoil and topsoil and
     help water soak into the ground)
     https://www.nps.gov/articles/prairie-dogs-ecology.htm
   - National Park Service, Colorado National Monument, Breaking and Moving (tree roots pry at rock and make cracks
     grow, which breaks the rock)
     https://www.nps.gov/features/colm/virtualtour/section/easy/activity/breaking-and-moving/index.htm */
{
const B = window.OWL_BANK.S4;
const base = (id, cat, code, skill) => ({ id, cat, tn: true, align: { 'FL-BEST': code, TEKS: code }, diff: 2, ...(skill ? { skill } : {}) });
const mc = (id, cat, code, stem, choices, why, fig, skill) => ({ ...base(id, cat, code, skill), type: 'mc', stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
const multi = (id, cat, code, stem, choices, answer, why, skill) => ({ ...base(id, cat, code, skill), type: 'multi', stem, choices, answer, why });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const FW = 'Food chains and food webs';
const NEW = [
  // 4.ESS2.3 Living things change the land.
  mc('s4-0197', 'es', '4.ESS2.3', "A family of beavers cuts down small trees and builds a dam across a stream. How does the dam change the land around the stream?",
    ["Water backs up behind the dam and forms a pond.", "The stream flows faster above the dam.", "The land above the dam becomes a desert.", "The stream bed above the dam turns into solid rock."],
    "Step 1: A dam is a wall across a stream. Think about where the water goes when it reaches the wall.\nStep 2: The water cannot flow past the dam as fast as it arrives, so it spreads out behind the dam.\nStep 3: The spreading water covers the low land and makes a pond. So the answer is that water backs up behind the dam and forms a pond.\nWhy: Animals can change the physical features of the place where they live. A beaver pond turns dry land into a wetland where many other plants and animals can live."),
  mc('s4-0198', 'es', '4.ESS2.3', "Students pour the same amount of water down two trays of soil set at the same slope. Tray A is bare soil. Tray B has grass growing in it. Which claim do the results support?",
    ["Plant roots help hold soil in place.", "Plant roots make soil wash away faster.", "Water cannot move soil on a slope.", "Bare soil holds together better than soil with plants."],
    "Step 1: Find the one thing that is different between the two trays, and compare the results.\nStep 2: The table shows 60 grams of soil washed out of the bare tray and 8 grams washed out of the tray with grass.\nStep 3: Much less soil moved where grass was growing. So the answer is that plant roots help hold soil in place.\nWhy: Roots grow through soil and grip it. Plants are one way living things keep the land from wearing away.",
    tbl(['Tray', 'Cover', 'Soil lost'], [['A', 'bare soil', '60 grams'], ['B', 'grass', '8 grams']], 'Soil washed out of each tray')),
  mc('s4-0199', 'es', '4.ESS2.3', "A grassy field is covered with a paved parking lot. During the next heavy rain, more water runs into the nearby creek, and the creek's banks wear away. Why did this happen?",
    ["Rain cannot soak into pavement, so more water runs off into the creek.", "Pavement soaks up rain like a sponge and holds it for many days.", "Paved land always gets much more rain than grassy land nearby.", "Grass stops every drop of rain from reaching the ground below."],
    "Step 1: Think about where rain goes when it lands on soil and when it lands on pavement.\nStep 2: Rain soaks into the soil of a grassy field. Pavement is hard and sealed, so rain stays on top and flows downhill.\nStep 3: The extra water rushes into the creek and cuts into its banks. So the answer is that rain cannot soak into pavement, so more water runs off into the creek.\nWhy: People are living things too, and what people build changes how water moves across the land."),
  mc('s4-0200', 'es', '4.ESS2.3', "In the fall, leaves from trees pile up in a narrow stream and block it. What change to the land is most likely?",
    ["Water backs up and floods the low ground beside the stream.", "The stream dries up at once and stays dry for the rest of the year.", "The stream cuts a deep canyon in one day.", "The leaves change into rock and form a hill."],
    "Step 1: The leaves act like a small dam. Think about where the stream water can go.\nStep 2: Water keeps flowing down to the pile of leaves, but it cannot get through quickly.\nStep 3: The water rises and spreads over the low ground. So the answer is that water backs up and floods the low ground beside the stream.\nWhy: Even small parts of living things, such as fallen leaves, can change where water flows and what the land is like."),
  multi('s4-0201', 'es', '4.ESS2.3', "Select the TWO examples of living things changing the physical features of the land.",
    ["Prairie dogs dig tunnels and mix the soil as they dig.", "A river freezes solid during a long, cold winter season.", "Tree roots pry at a crack in a rock until the rock breaks.", "Wind blows loose sand into a tall dune beside a beach.", "Rain fills a low spot in a field and makes a muddy puddle."], [0, 2],
    "Step 1: For each choice, ask whether a living thing is doing the changing.\nStep 2: Cold, wind and rain are not living things, so the frozen river, the dune and the puddle do not count.\nStep 3: Prairie dogs and tree roots are living. So the answers are \"Prairie dogs dig tunnels and mix the soil as they dig\" and \"Tree roots pry at a crack in a rock until the rock breaks.\"\nWhy: Plants and animals shape the land as they dig, grow and build.") ,
  // 4.LS2.1 Food chains and food webs: how matter moves.
  mc('s4-0202', 'ls', '4.LS2.1', "In a meadow, grasshoppers eat grass, frogs eat grasshoppers, and snakes eat frogs. Which food chain shows how matter moves in this meadow?",
    ["grass, grasshopper, frog, snake", "snake, frog, grasshopper, grass", "grasshopper, grass, snake, frog", "frog, snake, grass, grasshopper"],
    "Step 1: A food chain starts with the living thing that makes its own food and goes to each living thing that eats the one before it.\nStep 2: Grass makes its own food. Grasshoppers eat the grass, frogs eat the grasshoppers, and snakes eat the frogs.\nStep 3: In that order, the answer is grass, grasshopper, frog, snake.\nWhy: When one living thing eats another, the matter in the food becomes part of the eater's body. A food chain shows that path.", null, FW),
  mc('s4-0203', 'ls', '4.LS2.1', "The table shows what four animals in a pond eat. Which animal gets matter from both plants and animals?",
    ["the turtle", "the snail", "the heron", "the minnow"],
    "Step 1: Read the food list for each animal. Look for a list with a plant and an animal in it.\nStep 2: The table shows the snail eats only algae, the minnow eats only insects, and the heron eats only fish and frogs.\nStep 3: The turtle eats pond plants and insects. So the answer is the turtle.\nWhy: A food web has many paths. Some animals take in matter along more than one path because they eat both plants and animals.",
    tbl(['Animal', 'Eats'], [['Snail', 'algae'], ['Minnow', 'insects'], ['Turtle', 'pond plants, insects'], ['Heron', 'fish, frogs']], 'What four pond animals eat'), FW),
  mc('s4-0204', 'ls', '4.LS2.1', "A food web has more arrows than a food chain. What does a food web show that one food chain does not?",
    ["that most living things have more than one food or more than one eater", "that plants get all of their matter by eating small animals", "that each animal in a place eats only one kind of food", "that matter stops moving when it reaches a plant eater"],
    "Step 1: Think about how many things a real animal eats.\nStep 2: A food chain is one single path. A food web joins many food chains from the same place.\nStep 3: The extra arrows show extra foods and extra eaters. So the answer is that most living things have more than one food or more than one eater.\nWhy: Matter moves through an ecosystem along many paths at once. A web is a better model of this than one chain.", null, FW),
  multi('s4-0205', 'ls', '4.LS2.1', "In a forest, mice eat acorns from oak trees, and owls eat mice. Select the TWO statements that correctly describe how matter moves in this food chain.",
    ["Matter from the acorns becomes part of the mouse's body.", "Matter from the mouse becomes part of the owl's body.", "Matter moves from the owl to the mouse.", "The oak tree gets its matter by eating mice.", "No matter moves when one living thing eats another."], [0, 1],
    "Step 1: Matter moves from the food to the eater. Find who eats what.\nStep 2: The mouse eats acorns, so matter moves from the acorns to the mouse. The owl eats the mouse, so matter moves from the mouse to the owl.\nStep 3: So the answers are \"Matter from the acorns becomes part of the mouse's body\" and \"Matter from the mouse becomes part of the owl's body.\"\nWhy: Animals build and repair their bodies with the matter in their food.", FW),
  // 4.LS2.2 Producers, consumers and decomposers depend on each other.
  mc('s4-0206', 'ls', '4.LS2.2', "A dead tree lies on the forest floor. Over many years, mushrooms and bacteria break it down until it is part of the soil. How does this help the producers in the forest?",
    ["It puts nutrients back into the soil that plants take in to grow.", "It gives the plants more hours of sunlight for making food.", "It keeps the forest animals from eating any of the plants.", "It slowly turns the plants of the forest into consumers."],
    "Step 1: Mushrooms and bacteria are decomposers. Think about what is left when they finish breaking down the tree.\nStep 2: The matter of the dead tree ends up in the soil as nutrients.\nStep 3: Plants are producers, and their roots take in nutrients from the soil. So the answer is that it puts nutrients back into the soil that plants take in to grow.\nWhy: Decomposers recycle matter. Without them, dead plants and animals would pile up and the soil would run out of nutrients.", null, FW),
  mc('s4-0207', 'ls', '4.LS2.2', "A student sorts the living things in a garden into three groups. Which group is correct?",
    ["Group 1 is producers, Group 2 is consumers, and Group 3 is decomposers.", "Group 1 is consumers, Group 2 is producers, and Group 3 is decomposers.", "Group 1 is decomposers, Group 2 is consumers, and Group 3 is producers.", "Group 1 is producers, Group 2 is decomposers, and Group 3 is consumers."],
    "Step 1: Producers make their own food. Consumers eat other living things. Decomposers break down dead things.\nStep 2: The table shows Group 1 is bean plants and grass, which make food from sunlight. Group 2 is rabbits and ladybugs, which eat other living things. Group 3 is mushrooms and bacteria, which break down dead matter.\nStep 3: So the answer is that Group 1 is producers, Group 2 is consumers, and Group 3 is decomposers.\nWhy: Each group depends on the others: consumers need producers for food, and producers need the nutrients that decomposers return to the soil.",
    tbl(['Group', 'Living things'], [['1', 'bean plants, grass'], ['2', 'rabbits, ladybugs'], ['3', 'mushrooms, bacteria']], 'Groups in a garden'), FW),
  // 4.LS2.3 Adding or removing a species.
  mc('s4-0208', 'ls', '4.LS2.3', "In a field, hawks eat mice, and mice eat seeds. One year, most of the hawks leave the field. What will most likely happen next?",
    ["There will be more mice, and they will eat more seeds.", "There will be fewer mice, and more seeds will be left.", "The mice will begin to eat hawks.", "Nothing in the field will change."],
    "Step 1: Find the animal that the hawks were eating, and think about what happens when it is hunted less.\nStep 2: With fewer hawks, fewer mice are eaten, so more mice survive and have young.\nStep 3: More mice eat more seeds. So the answer is that there will be more mice, and they will eat more seeds.\nWhy: Taking one species out of an ecosystem changes the numbers of other living things linked to it in the food web.", null, FW),
  mc('s4-0209', 'ls', '4.LS2.3', "People put a new kind of fish into a lake. The new fish eats the same small insects that the lake's sunfish eat. Scientists count the sunfish for four years. Which statement do the data support?",
    ["After the new fish was added, the number of sunfish went down.", "After the new fish was added, the number of sunfish went up.", "The new fish did not change the number of sunfish.", "The sunfish began to eat the new fish."],
    "Step 1: Read down the table and look for the pattern in the sunfish count.\nStep 2: The table shows 400 sunfish in Year 1, then 310, then 220, then 150.\nStep 3: The count drops every year after the new fish arrives. So the answer is that after the new fish was added, the number of sunfish went down.\nWhy: A new species can compete with the species already there for the same food. That can upset the balance of the ecosystem.",
    tbl(['Year', 'Sunfish'], [['1', '400'], ['2', '310'], ['3', '220'], ['4', '150']], 'Sunfish counted after the new fish was added'), FW),
  mc('s4-0210', 'ls', '4.LS2.3', "In a pond food web, algae are eaten by snails, and snails are eaten by ducks. A student makes a model of the food web with cards and string. She takes away the snail card. What should her model predict for the real pond if the snails were gone?",
    ["Algae would increase, and the ducks would have less food.", "Algae would decrease, and the ducks would have more food.", "Algae and ducks would both stay the same.", "Ducks would begin to make their own food."],
    "Step 1: Look at the two strings tied to the snail card: one to what the snail eats and one to what eats the snail.\nStep 2: Snails eat algae. With no snails, less algae is eaten.\nStep 3: Ducks eat snails. With no snails, ducks lose a food. So the answer is that algae would increase, and the ducks would have less food.\nWhy: A model of a food web lets you trace what happens to other species when one is removed.", null, FW),
  multi('s4-0211', 'ls', '4.LS2.3', "A plant from another part of the world starts growing in a forest. It grows quickly and shades the ground. No forest animal eats it. Select the TWO changes that are most likely.",
    ["Native plants that need sunlight will become harder to find.", "Animals that eat the native plants will have less food.", "Native plants will grow faster in the shade.", "The new plant will disappear within a few days.", "Every forest animal will have more food."], [0, 1],
    "Step 1: Follow the links: what the new plant takes away, and who depends on that.\nStep 2: The new plant blocks sunlight, so native plants that need light do poorly.\nStep 3: Animals that eat those native plants then find less to eat. So the answers are \"Native plants that need sunlight will become harder to find\" and \"Animals that eat the native plants will have less food.\"\nWhy: Adding one species can change an ecosystem step by step through the food web.", FW),
  // 4.ESS1.2 Fossils help put rock layers in order.
  mc('s4-0212', 'es', '4.ESS1.2', "A cliff has three rock layers that have never been turned over. The table shows the fossils found in each layer. Which fossils are the oldest?",
    ["the sea shells", "the fern leaves", "the land snails", "They are all the same age."],
    "Step 1: New layers form on top of older layers. Find the layer at the bottom.\nStep 2: The table shows the bottom layer holds sea shells, the middle layer holds fern leaves, and the top layer holds land snails.\nStep 3: The bottom layer formed first, so the answer is the sea shells.\nWhy: In rock layers that have not been disturbed, the deeper the layer, the older the rock and its fossils.",
    tbl(['Layer', 'Fossils'], [['Top', 'land snails'], ['Middle', 'fern leaves'], ['Bottom', 'sea shells']], 'Fossils in a cliff')),
  mc('s4-0213', 'es', '4.ESS1.2', "The same kind of fossil clam is found in a rock layer at Hill A and in a rock layer at Hill B, many kilometers away. This kind of clam lived for only a short time long ago. What can scientists conclude?",
    ["The two layers formed at about the same time.", "The layer at Hill A is much older than the layer at Hill B.", "The two hills are made of the same kind of rock.", "Clams still live on both hills today."],
    "Step 1: Think about when an animal can become a fossil in a layer.\nStep 2: A living thing can be buried only in layers that form while its kind is alive. This clam lived for only a short time.\nStep 3: Both layers must have formed during that short time. So the answer is that the two layers formed at about the same time.\nWhy: Fossils work like time stamps. Layers in different places that hold the same short-lived fossil can be matched by age."),
  mc('s4-0214', 'es', '4.ESS1.2', "A road cut shows four rock layers, numbered 1 at the bottom to 4 at the top. Fish fossils are in Layer 2. Leaf fossils are in Layer 4. Which statement is supported?",
    ["The fish lived before the plants that left the leaf fossils.", "The plants lived long before the fish in Layer 2 did.", "The fish and the plants lived at exactly the same time.", "Layer 4 formed a long time before Layer 2 formed."],
    "Step 1: Put the two fossil layers in order from bottom to top.\nStep 2: Layer 2 is below Layer 4, so Layer 2 formed first.\nStep 3: The fish fossils are in the older layer. So the answer is that the fish lived before the plants that left the leaf fossils.\nWhy: The order of the layers gives the order in which the living things lived, even when no one knows their age in years.")
];
for (const it of NEW) B.items.push(it);
// Topic practice: the land questions join "Weathering and erosion" and the rock layer questions join "Rock layers and fossils".
const TP = window.OWL_TOPICS.S4, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('erosion', ['4.ESS2.3']); join('layers', ['4.ESS1.2']);
}
