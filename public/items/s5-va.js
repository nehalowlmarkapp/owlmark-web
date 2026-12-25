/* Virginia SOL Science, Grade 5 test: questions written for Virginia's 2018 Science Standards of Learning (grades 4
   and 5), on the parts our other banks did not cover: the ocean (4.7), Virginia's watersheds and resources (4.8),
   weather events and ecosystems (4.4b), tides (4.6c) and how sound travels and is used (5.5). All original writing.
   Flag va keeps them on Virginia's test (state-sci.js); the codes are Virginia standard numbers.

   Facts were checked against these pages, read 2026-12-25:
   - Virginia Department of Education, Grade 4 Science Standards of Learning Curriculum Framework (2018)
     (doe.virginia.gov/home/showpublisheddocument/23371/638043814865530000): features of the ocean floor, what ocean
     water is made of, why salinity varies, what drives currents, ocean producers and the three groups of ocean
     organisms, Virginia's three watershed systems, uses of forests, rocks and minerals, weather events, the four
     moon phases and tidal range.
   - Virginia Department of Conservation and Recreation: Virginia's Major Watersheds (dcr.virginia.gov/soil-and-water/wsheds),
     for the areas in the watershed table.
   - NOAA National Ocean Service: ocean floor features; How far does light travel in the ocean?
     (oceanservice.noaa.gov/facts/light_travel.html); What is sonar? (oceanservice.noaa.gov/facts/sonar.html).
   - NOAA JetStream: Sea Water. NOAA NESDIS: What causes tides?
   - OpenStax Physics: 14.1 Speed of Sound, Frequency, and Wavelength (the speeds in the table, sonar, echolocation).
   The times and heights in the tide table are made up for the question. */
{
const B = window.OWL_BANK.S5;
const base = (id, cat, code, skill) => ({ id, cat, nat: true, va: true, align: { 'FL-BEST': code, TEKS: code }, diff: 2, skill });
const mc = (id, cat, code, skill, stem, choices, why, fig) => ({ ...base(id, cat, code, skill), type: 'mc', stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
const multi = (id, cat, code, skill, stem, choices, answer, why) => ({ ...base(id, cat, code, skill), type: 'multi', stem, choices, answer, why });
const drop = (id, cat, code, skill, stem, text, opts, answer, why) => ({ ...base(id, cat, code, skill), type: 'drop', stem, text, opts, answer, why });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const FLR = 'The ocean floor', OCW = 'Ocean water and currents', OFW = 'Living things in the ocean', VAR = "Virginia's watersheds and resources", WXE = 'Weather events and ecosystems', TID = 'Moon phases and tides', SND = 'How sound travels';
const MOVE = ['drift with the moving water', 'stay attached to one place', 'swim on their own'], STORM = ['drought', 'hurricane', 'tornado'];
const NEW = [
  // 4.7a The ocean floor.
  mc('s5-0877', 'es', '4.7', FLR, "The ocean floor is not flat. Which part of the ocean floor is the shallow, gently sloping land that lies under the water at the edge of a continent?",
    ["continental shelf", "abyssal plain", "ocean trench", "continental rise"],
    "Step 1: Picture walking from a beach out under the water. Ask which part of the ocean floor you would cross first.\nStep 2: The land of a continent keeps going under the water for some distance. This first part is shallow and slopes gently.\nStep 3: So the answer is continental shelf.\nWhy: Past the shelf, the floor drops down the continental slope to the deep, flat abyssal plain. Trenches are the deepest places of all."),
  mc('s5-0878', 'es', '4.7', FLR, "The Mariana Trench is the deepest place in the ocean. Its floor is about 36,000 feet below the surface. What is an ocean trench?",
    ["a very deep, narrow valley in the ocean floor", "a wide, flat plain on the deep ocean floor", "a tall mountain that rises from the ocean floor", "the shallow edge of a continent under the water"],
    "Step 1: Use the clue in the question: a trench holds the deepest place in the ocean.\nStep 2: The deepest places must be low spots, not flat plains or mountains. A trench is a long, narrow cut that goes far below the floor around it.\nStep 3: So the answer is a very deep, narrow valley in the ocean floor.\nWhy: The depth of the ocean changes from place to place. The continental shelf is shallow, and trenches are very deep."),
  mc('s5-0879', 'es', '4.7', FLR, "Sunlight does not reach the deep ocean floor, so people on a ship cannot see it. How do scientists on ships map the shape of the ocean floor?",
    ["They send sound down and time how long the echo takes to come back.", "They shine flashlights down and take photographs from the deck.", "They lower a very long ruler until it touches the bottom.", "They watch the color of the waves at the top of the water."],
    "Step 1: Light does not travel far in water. Think about a kind of energy that does.\nStep 2: Sound travels a long way under water. A ship sends a pulse of sound down. The sound bounces off the bottom and returns as an echo. A longer wait means deeper water.\nStep 3: So the answer is that they send sound down and time how long the echo takes to come back.\nWhy: This tool is called sonar. By measuring depth at many places, scientists draw maps of mountains, plains and trenches that no one can see."),

  // 4.7b Ocean water: what it is made of, salinity, currents.
  mc('s5-0880', 'es', '4.7', OCW, "Ocean water is salty. In which place would the water at the surface of the ocean most likely be LESS salty than usual?",
    ["where a large river flows into the ocean", "where hot, dry air makes a lot of water evaporate", "where sea ice is forming in very cold weather", "in a warm sea where very little rain falls"],
    "Step 1: Ask what would add fresh water to the ocean, and what would take fresh water away.\nStep 2: A river carries fresh water. When it pours into the ocean, the fresh water mixes with the salt water. Evaporation and freezing take water away and leave the salt behind.\nStep 3: So the answer is where a large river flows into the ocean.\nWhy: The amount of salt in ocean water is not the same everywhere. Rain, rivers and melting ice lower it. Evaporation and freezing raise it."),
  multi('s5-0881', 'es', '4.7', OCW, "The Gulf Stream is an ocean current that flows north along the east coast of the United States. Select the TWO things that mainly drive ocean currents like this one.",
    ["fish swimming in large groups", "wind blowing over the water", "ships sailing across the ocean", "differences in the temperature of the water", "light from the Moon at night"], [1, 3],
    "Step 1: A current is like a river inside the ocean. Think about what could push so much water.\nStep 2: Steady winds push the water at the surface. Warm water and cold water also move in different ways, so differences in temperature keep water flowing.\nStep 3: The answers are wind blowing over the water, and differences in the temperature of the water.\nWhy: Currents mix ocean water and carry heat from place to place. They affect the weather on land and the living things in the sea."),
  drop('s5-0882', 'es', '4.7', OCW, "Complete the sentences about ocean water.",
    'Ocean water is a mixture of water, gases and dissolved {0}. When ocean water evaporates, the salt {1}, so the water that is left is {2} than before.',
    [['pieces of ice', 'solids such as salt', 'sand and rocks'], ['rises into the air', 'stays behind', 'turns into fresh water'], ['saltier', 'less salty', 'colder']], ['solids such as salt', 'stays behind', 'saltier'],
    "Step 1: Think about what you taste in ocean water and what is left when a puddle of it dries.\nStep 2: Salt and other solids are dissolved in ocean water. Only the water evaporates. The salt cannot rise into the air with it.\nStep 3: The answers are solids such as salt, stays behind, and saltier.\nWhy: The same salt in less water makes the water saltier. That is why warm, dry parts of the ocean are saltier than parts with a lot of rain."),

  // 4.7c Ocean organisms and food webs.
  mc('s5-0883', 'oe', '4.7c', OFW, "Which living things are the main producers in the open ocean?",
    ["tiny floating algae that make food with sunlight", "sharks that hunt for fish near the surface", "crabs that eat dead animals on the bottom", "whales that swallow many small animals"],
    "Step 1: A producer makes its own food. Decide which choice does that.\nStep 2: Sharks, crabs and whales all eat other living things, so they are consumers. Algae use sunlight to make food.\nStep 3: So the answer is tiny floating algae that make food with sunlight.\nWhy: Floating algae are too small to see one by one, but there are huge numbers of them. Almost every ocean food chain starts with them."),
  mc('s5-0884', 'oe', '4.7c', OFW, "In the ocean, photosynthesis happens only in about the top 200 meters of water. The deep ocean can be thousands of meters deep. Why do algae not grow on the deep ocean floor?",
    ["They need sunlight, and very little sunlight reaches below 200 meters.", "They need salt, and only the water near the surface is salty.", "They need air, and they have to float out of the water to breathe.", "They need warmth, and the deep ocean floor is much too hot."],
    "Step 1: Ask what algae must have to make food.\nStep 2: Algae make food by photosynthesis, which needs light. Water soaks up sunlight, so the light fades with depth. Below about 200 meters there is too little light.\nStep 3: So the answer is that they need sunlight, and very little sunlight reaches below 200 meters.\nWhy: Most ocean life is found near the surface or depends on food that sinks from above."),
  drop('s5-0885', 'oe', '4.7c', OFW, "Scientists group ocean organisms by how they move. Complete the sentences.",
    'Plankton, such as tiny algae, {0}. Fish and whales {1}. Barnacles {2} once they settle on a rock.',
    [[...MOVE], [...MOVE], [...MOVE]], ['drift with the moving water', 'swim on their own', 'stay attached to one place'],
    "Step 1: Picture each living thing. Ask whether it can choose where it goes.\nStep 2: Plankton float and are carried along. Fish and whales use fins and tails to go where they want. Barnacles fasten themselves to a hard surface and stay there.\nStep 3: The answers are drift with the moving water, swim on their own, and stay attached to one place.\nWhy: Floating, swimming and attached organisms live in different parts of the ocean, so they find food in different ways."),
  mc('s5-0886', 'oe', '4.7c', OFW, "In an ocean food chain, tiny algae are eaten by small drifting animals. The drifting animals are eaten by small fish, and the small fish are eaten by tuna. A change in the water kills most of the algae. What will most likely happen?",
    ["Every other population in the chain will have less food and may shrink.", "Only the small drifting animals will be affected, since they eat algae.", "The tuna will grow in number, because tuna do not eat any algae.", "Nothing will change, because ocean animals can make their own food."],
    "Step 1: Follow the food chain one link at a time, starting with the algae.\nStep 2: With fewer algae, the drifting animals have less food, so there are fewer of them. Then the small fish have less food, and then the tuna do.\nStep 3: So the answer is that every other population in the chain will have less food and may shrink.\nWhy: Energy enters the food chain through the producers. A change at the start of a chain reaches every link after it."),
  multi('s5-0887', 'oe', '4.7c', OFW, "Select the TWO statements about ocean food webs that are correct.",
    ["Large animals such as whales are the producers in the ocean.", "Floating algae are producers at the start of most ocean food chains.", "Ocean animals do not depend on any other living things.", "The energy in most ocean food webs first comes from sunlight.", "Every food chain in the ocean has only one link."], [1, 3],
    "Step 1: Recall what producers do and where their energy comes from.\nStep 2: Algae use sunlight to make food. Small animals eat the algae, and larger animals eat the small ones. Whales are consumers.\nStep 3: The answers are that floating algae are producers at the start of most ocean food chains, and that the energy in most ocean food webs first comes from sunlight.\nWhy: Ocean food webs work like food webs on land. Producers capture energy from the Sun, and consumers pass it along."),

  // 4.8 Virginia's natural resources: watersheds, forests, rocks and minerals.
  mc('s5-0888', 'es', '4.8', VAR, "A watershed is an area of land that drains to the same body of water. Rain falls on a farm in Virginia and runs into a creek. The creek flows into a river, and the river flows into the Chesapeake Bay. In which watershed is the farm?",
    ["the Chesapeake Bay watershed", "the Gulf of Mexico watershed", "the North Carolina sounds watershed", "no watershed, because it is not beside the bay"],
    "Step 1: Follow the water from the farm to the place where it ends up.\nStep 2: The rain goes from the farm to the creek, then to the river, then to the Chesapeake Bay. A watershed is named for the water that its land drains to.\nStep 3: So the answer is the Chesapeake Bay watershed.\nWhy: Land can be many miles from the bay and still be in its watershed. What matters is where the water flows."),
  mc('s5-0889', 'es', '4.8', VAR, "Water that falls on Virginia drains to one of three main places. Which list names all three?",
    ["the Chesapeake Bay, the North Carolina sounds and the Gulf of Mexico", "the Chesapeake Bay, the Great Lakes and the Pacific Ocean", "the Gulf of Mexico, the Great Lakes and the Arctic Ocean", "the North Carolina sounds, the Pacific Ocean and Hudson Bay"],
    "Step 1: Think about where the rivers of Virginia end up.\nStep 2: About half of Virginia drains into the Chesapeake Bay. Other rivers carry water to the sounds on the coast of North Carolina. Still others are part of a system that drains to the Gulf of Mexico.\nStep 3: So the answer is the Chesapeake Bay, the North Carolina sounds and the Gulf of Mexico.\nWhy: Virginia has three main watershed systems. Every stream in the state belongs to one of them."),
  mc('s5-0890', 'es', '4.8', VAR, "The table shows the area of three watersheds in Virginia. About how many times as large as the York watershed is the James watershed?",
    ["about 4 times", "about 2 times", "about 10 times", "about the same size"],
    "Step 1: Find the two areas. Round them, then divide the larger by the smaller.\nStep 2: The table shows 10,236 square miles for the James and 2,669 for the York. That is about 10,000 and about 2,500. 10,000 ÷ 2,500 = 4.\nStep 3: So the answer is about 4 times.\nWhy: Rounding makes it easy to compare large numbers. The James is the largest watershed in Virginia.",
    tbl(['Watershed', 'Area'], [['James', '10,236'], ['Rappahannock', '2,714'], ['York', '2,669']], 'Three Virginia watersheds (square miles)')),
  mc('s5-0891', 'es', '4.8', VAR, "Forests are one of Virginia's natural resources. Which is one way that forests protect Virginia's streams and rivers?",
    ["Tree roots hold soil in place, so less mud washes into the water.", "Trees soak up all of the rain, so streams never get any water.", "Leaves add salt to the streams, which keeps the water clean.", "Tree trunks stop fish from swimming up into the rivers."],
    "Step 1: Think about what rain does to bare soil on a hill, and what roots do.\nStep 2: Rain can wash loose soil downhill into a stream and make the water muddy. Roots grip the soil and hold it.\nStep 3: So the answer is that tree roots hold soil in place, so less mud washes into the water.\nWhy: Plants reduce erosion and help keep water clean. Forests also give people wood and give animals a place to live."),
  multi('s5-0892', 'es', '4.8', VAR, "Select the TWO ways that people use Virginia's forests, rocks and minerals.",
    ["Minerals are planted in the ground to grow new forests.", "Wood from forests is used for building and for fuel.", "Forests are used to take the salt out of ocean water.", "Rocks are burned in order to make rain fall.", "Rocks and minerals are used as building materials."], [1, 4],
    "Step 1: Think about what houses, roads and other buildings are made of.\nStep 2: Trees are cut into boards for building, and wood can be burned for heat. Stone and other materials from the ground are used in roads and buildings.\nStep 3: The answers are that wood from forests is used for building and for fuel, and that rocks and minerals are used as building materials.\nWhy: Natural resources are materials from nature that people use. Using them with care keeps them available for the future."),
  mc('s5-0893', 'es', '4.8', VAR, "A student colors a map of Virginia to show the land that drains into the Chesapeake Bay. About how much of the state should she color?",
    ["about half of the state", "almost none of the state", "about one tenth of the state", "every part of the state"],
    "Step 1: Recall that Virginia has three watershed systems, and one is much larger than the other two.\nStep 2: The Chesapeake Bay watershed is the largest. It covers about half of Virginia. The rest drains to the North Carolina sounds or the Gulf of Mexico.\nStep 3: So the answer is about half of the state.\nWhy: Because so much of Virginia drains to the bay, what people do on the land in much of the state affects the bay."),

  // 4.4b Common and extreme weather events affect ecosystems.
  mc('s5-0894', 'oe', '4.4b', WXE, "A hurricane is a huge storm that forms over warm ocean water. Its winds blow 74 miles per hour or faster. Which effect could a hurricane have on an ecosystem at the coast?",
    ["Flooding and strong winds destroy places where animals live.", "Dry weather lasts for months, and the ponds slowly dry up.", "Ice covers the trees for weeks, and the ocean freezes.", "Nothing changes, because storms do not affect wild animals."],
    "Step 1: Think about what a hurricane brings with it when it reaches land.\nStep 2: A hurricane brings very strong wind, heavy rain and high water. Trees are knocked down, and nests and burrows are flooded.\nStep 3: So the answer is that flooding and strong winds destroy places where animals live.\nWhy: Extreme weather can change an ecosystem in a single day. Plants and animals may need years to return."),
  mc('s5-0895', 'oe', '4.4b', WXE, "An ice storm coats the trees of a forest with heavy ice. Many branches break and fall. How can this event affect the forest ecosystem?",
    ["Animals lose shelter and food from the damaged trees.", "The trees grow faster because ice is full of nutrients.", "The forest fills with warm water from the ocean.", "The ecosystem does not change, because trees are not alive."],
    "Step 1: Ask what the animals of a forest get from its trees.\nStep 2: Birds and squirrels nest in branches and eat buds, nuts and seeds. When branches break, some of those homes and that food are lost.\nStep 3: So the answer is that animals lose shelter and food from the damaged trees.\nWhy: Living things in an ecosystem depend on one another. Harm to the plants becomes harm to the animals that use them."),
  drop('s5-0896', 'oe', '4.4b', WXE, "Complete the sentences about extreme weather.",
    'A {0} is a spinning column of air that usually forms from a thunderstorm. A {1} forms over warm ocean water and has winds of 74 miles per hour or more. A {2} is a long time with too little rain.',
    [[...STORM], [...STORM], [...STORM]], ['tornado', 'hurricane', 'drought'],
    "Step 1: Match each clue to a kind of weather: where it forms and what it is like.\nStep 2: Most tornadoes come from thunderstorms over land. Hurricanes grow over warm tropical water. A drought is not a storm at all: it is a long dry time.\nStep 3: The answers are tornado, hurricane, and drought.\nWhy: Each kind of extreme weather affects living things in its own way: by wind, by flooding or by a lack of water."),
  multi('s5-0897', 'oe', '4.4b', WXE, "Heavy rain from a storm floods a river valley. Select the TWO ways the flood can affect the plants and animals that live there.",
    ["The animals in the valley stop needing food.", "Nests and burrows near the river are washed away.", "The river dries up for many months.", "Plants are covered with mud and water and may die.", "The valley turns into a desert in one day."], [1, 3],
    "Step 1: Picture fast, muddy water spreading over the land beside a river.\nStep 2: Moving water carries away the homes of animals that live on or in the ground. It also buries plants under water and mud, where they cannot get light or air.\nStep 3: The answers are that nests and burrows near the river are washed away, and that plants are covered with mud and water and may die.\nWhy: A flood changes a habitat quickly. Some living things move away, and some do not survive."),

  // 4.6c Moon phases and tides.
  mc('s5-0898', 'es', '4.6', TID, "The table is a tide table for a beach on one day. A family wants to look for shells when the most beach is uncovered. About what time should they go?",
    ["12:20 p.m.", "6:10 a.m.", "6:35 p.m.", "9:00 p.m."],
    "Step 1: The most beach is uncovered when the water is lowest. Find the low tide.\nStep 2: The table shows a low tide of 0.4 feet at 12:20 p.m. The two high tides, at 6:10 a.m. and 6:35 p.m., are about 3 feet.\nStep 3: So the answer is 12:20 p.m.\nWhy: Tides rise and fall in a pattern each day. A tide table lets people plan ahead for high and low water.",
    tbl(['Tide', 'Time', 'Height'], [['High', '6:10 a.m.', '3.1 ft'], ['Low', '12:20 p.m.', '0.4 ft'], ['High', '6:35 p.m.', '2.9 ft']], 'Tides at a beach on one day')),
  mc('s5-0899', 'es', '4.6', TID, "The difference between high tide and low tide is largest at two phases of the Moon. Which two phases are they?",
    ["new moon and full moon", "first quarter and last quarter", "new moon and first quarter", "full moon and last quarter"],
    "Step 1: Tides are caused mostly by the pull of the Moon, with help from the Sun. Think about when the Sun, Earth and Moon are in a line.\nStep 2: At new moon and at full moon, the three are lined up, so the pulls of the Moon and the Sun work together. At the quarter phases they pull in different directions.\nStep 3: So the answer is new moon and full moon.\nWhy: When the pulls add, high tides are higher and low tides are lower. The smallest tides come at the first quarter and last quarter."),

  // 5.5c,d Sound travels through different media and has many uses.
  mc('s5-0900', 'fme', '5.5', SND, "The table shows how fast sound travels through three materials. Which conclusion does the table support?",
    ["Sound travels fastest in the solid and slowest in the gas.", "Sound travels fastest in the gas and slowest in the solid.", "Sound travels at the same speed in all three materials.", "Sound is not able to travel through a liquid."],
    "Step 1: Name the state of matter of each material. Then compare the speeds.\nStep 2: The table shows 331 meters per second in air, a gas. It shows 1,480 in water, a liquid, and 5,960 in steel, a solid.\nStep 3: So the answer is that sound travels fastest in the solid and slowest in the gas.\nWhy: Sound moves when particles bump into the particles next to them. In a solid such as steel, the particles are packed closely and pass the vibration along quickly.",
    tbl(['Material', 'Speed'], [['Air', '331'], ['Water', '1,480'], ['Steel', '5,960']], 'Speed of sound (meters per second)')),
  mc('s5-0901', 'fme', '5.5', SND, "Astronauts outside a spacecraft cannot hear each other by shouting through empty space. They talk by radio. Why can sound not travel through empty space?",
    ["Sound needs matter to vibrate, and empty space has almost none.", "Sound moves too fast in space for a person to hear it.", "Sound is blocked in space by the bright light of the Sun.", "Sound can travel only downward, toward the ground."],
    "Step 1: Think about what carries a sound from a bell to your ear on Earth.\nStep 2: The bell makes the air vibrate, and the vibrations pass through the air to your ear. Space has almost no air or other matter to pass vibrations along.\nStep 3: So the answer is that sound needs matter to vibrate, and empty space has almost none.\nWhy: Sound can move through solids, liquids and gases. Without any of them, there is nothing to carry it."),
  multi('s5-0902', 'fme', '5.5', SND, "Select the TWO examples of people using sound as a tool.",
    ["A flashlight lights up a dark room.", "A submarine uses echoes to find objects under water.", "A magnet picks up steel paper clips.", "A car sensor sends out sound and uses the echo to warn the driver of an object behind the car.", "A solar panel makes electricity from sunlight."], [1, 3],
    "Step 1: Look for the choices in which something sends out a sound or listens for one.\nStep 2: A flashlight and a solar panel work with light, and a magnet works with magnetic force. The submarine and the car sensor both send out sound and catch the echo that bounces back.\nStep 3: The answers are that a submarine uses echoes to find objects under water, and that a car sensor sends out sound and uses the echo to warn the driver of an object behind the car.\nWhy: The time an echo takes to return tells how far away an object is. Bats and dolphins find their way the same way.")
];
for (const it of NEW) B.items.push(it);
// Topic practice for every state, where a topic fits (the questions about Virginia's own land and water stay on Virginia's test).
const TP = window.OWL_TOPICS.S5, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('sky', ['4.6']); join('eco', ['4.7c']); join('energy', ['5.5']);
}
