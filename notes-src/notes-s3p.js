/* ===== Owl Notes: grade 3 science, topics from the shared state pool (2026-12-29) =====
   Keys match the topics in public/items/s3-pool-topics.js. The sources for every fact are listed at the top of public/items/s3-pool.js
   (NASA, USDA, National Park Service, EPA, EIA, USGS and others). All examples and wording are Owlmark's own. Numbers in example
   tables are made up unless a source is named there. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S3;

N.sky = { name: 'The Sun, the Moon and the planets',
  big: 'You live on Earth, and Earth is always moving. It spins around like a top, and it travels around the Sun at the same time. Seven other planets go around the Sun too. The Moon is different, because it goes around Earth.',
  words: [['Orbit', 'The path of one thing around another in space.'], ['Planet', 'A large ball in space that goes around a star, such as Earth.'], ['Solar system', 'The Sun and everything that goes around it.'], ['Spin', 'To turn around in one place, like a top.'], ['Day', 'The time Earth takes to spin once: 24 hours.'], ['Year', 'The time Earth takes to go around the Sun once: about 365 days.']],
  rules: ['The Sun is a star, and it is in the middle of the solar system.', 'Earth spins, and this makes day and night. The side that faces the Sun has day.', 'Earth goes around the Sun once a year, and the Moon goes around Earth in about a month.', 'The order of the planets is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', 'The first four planets are small and rocky. The last four are giants.', 'Planets that are farther from the Sun take longer to go around it.'],
  pic: tbl(['Place from the Sun', 'Planet', 'Size'], [['1', 'Mercury', 'smallest'], ['2', 'Venus', 'almost as big as Earth'], ['3', 'Earth', 'our home'], ['4', 'Mars', 'about half as wide as Earth'], ['5', 'Jupiter', 'largest'], ['6', 'Saturn', 'second largest, with bright rings'], ['7', 'Uranus', 'about 4 Earths wide'], ['8', 'Neptune', 'about 4 Earths wide']]), cap: 'Read the planets out loud from the Sun outward.',
  ex: { q: 'A planet is larger than Earth, and it is closer to the Sun than Saturn is. Which one is it?', steps: ['The planets that are larger than Earth are Jupiter, Saturn, Uranus and Neptune.', 'Closer than Saturn means number 5 or less.', 'Only Jupiter fits both clues.'], a: 'Jupiter' },
  ex2: { q: 'Test style. It is 12 noon where you live. Is it day or night on the other side of Earth? How do you know?', steps: ['At noon, your side of Earth faces the Sun.', 'The other side faces away from the Sun.', 'No sunlight gets there, so it is dark.'], a: 'It is night there, because that side faces away from the Sun.' },
  watch: 'The Sun does not go around Earth. It only looks that way, because Earth spins and you spin with it.',
  tip: 'Remember "My Very Eager Monkey Just Served Us Noodles." The first letters give you the order of the planets.',
  life: 'When you eat breakfast, children on the other side of the world may be getting ready for bed.',
  test: 'If a question has two clues, cross out the planets that do not fit the first one. Then use the second clue.',
  links: ['sun', 'stars'],
  quick: [['Which planet is third from the Sun?', 'Earth'], ['How long does Earth take to spin once?', '24 hours'], ['What does the Moon go around?', 'Earth'], ['Which planet is the largest?', 'Jupiter'], ['Challenge: Which has a longer year, Mars or Saturn?', 'Saturn, because it is farther from the Sun']] };

N.soil = { name: 'Rocks and soil',
  big: 'Soil looks simple, but it is a mix of many things. It has tiny bits of rock, and it has bits of plants and animals that have rotted. There is also air and water in it. Different soils feel different, hold different amounts of water, and are good for different plants.',
  words: [['Soil', 'The loose top layer of the ground in which plants grow.'], ['Humus', 'Dark bits of rotted plants and animals.'], ['Sand', 'The biggest bits in soil. It feels rough.'], ['Clay', 'The tiniest bits in soil. It feels sticky when it is wet.'], ['Loam', 'A mix of sand, clay and humus.'], ['Topsoil', 'The dark top layer, in which most roots grow.']],
  rules: ['Big rocks break into small bits when water, ice, wind and roots work on them for a long time.', 'Bits of rock mix with rotted leaves and animals, and this makes soil.', 'Water runs through sand fast. Clay holds the most water.', 'Humus feeds plants, and it holds water like a sponge.', 'You can tell rocks apart by color, texture and hardness, and by how they shine.', 'It can take more than 500 years to make 1 inch of topsoil, so we must take care of it.'],
  pic: tbl(['Soil', 'How it feels', 'What water does'], [['sand', 'rough, loose', 'runs through fast'], ['clay', 'smooth, sticky', 'stays for a long time'], ['humus', 'soft, dark', 'soaks in'], ['loam', 'soft and crumbly', 'some stays, some runs through']]), cap: 'Rub a little wet soil between your fingers to find out what it is.',
  ex: { q: 'You pour 50 mL of water into a cup of soil. 35 mL comes out at the bottom. How much water did the soil hold? Is it more like sand or like clay?', steps: ['Take away what came out: 50 − 35 = 15 mL.', 'So the soil held only 15 mL, and most of the water ran through.', 'Water runs through sand fast.'], a: 'It held 15 mL. It is more like sand.' },
  ex2: { q: 'Test style. Two plants of the same kind get the same water and light. The one in dark soil grows taller than the one in pale sand. Why?', steps: ['The water and the light are the same, so the soil made the difference.', 'Dark soil has a lot of humus.', 'Humus feeds plants and holds water.'], a: 'The dark soil has more humus, which feeds the plant and holds water.' },
  watch: 'Soil and rock are not two different worlds. Most of the soil under you used to be rock.',
  tip: 'Think of three words for soil: sand runs, clay holds, humus feeds.',
  life: 'Gardeners put old leaves and apple cores in a pile. After some months, the pile turns into dark humus for the garden.',
  test: 'Read the table carefully. The water that came out and the water that stayed in are not the same number.',
  links: ['land', 'plants'],
  quick: [['Which soil lets water run through the fastest?', 'Sandy soil'], ['What makes topsoil dark?', 'Humus'], ['What is loam?', 'A mix of sand, clay and humus'], ['Name one thing that breaks rocks into bits.', 'Water, ice, wind or roots'], ['Challenge: Why is it bad when topsoil washes away?', 'It takes hundreds of years to make new topsoil']] };

N.land = { name: 'How the land changes',
  big: 'The land is always changing. Sometimes it changes so slowly that no one can see it. A river may need a million years to cut a canyon. At other times it changes very fast, when the ground shakes, a volcano erupts or a hill slides down.',
  words: [['Earthquake', 'A sudden shaking of the ground.'], ['Volcano', 'A place where melted rock, ash and gas come out of the ground.'], ['Lava', 'Melted rock that has come out of a volcano.'], ['Landslide', 'Rock and soil that slide down a hill.'], ['Landform', 'A shape of the land, such as a mountain, a valley or a plain.']],
  rules: ['Fast changes are earthquakes, volcanoes, landslides and floods. They take seconds, hours or days.', 'Slow changes are made by wind, rivers, waves and ice. They take many, many years.', 'Heavy rain, or shaking from an earthquake, can start a landslide on a steep hill.', 'Volcanoes can harm places, but lava also cools and makes new land.', 'Plants hold the soil with their roots, so hills with plants slide less often.', 'People cannot stop an earthquake or a volcano, but they can get ready for one.'],
  pic: tbl(['What happens', 'Fast or slow?', 'A clue you can see'], [['landslide', 'fast', 'mud and broken trees at the bottom of a hill'], ['earthquake', 'fast', 'cracks in the ground'], ['volcano', 'fast', 'black rock and ash'], ['river cuts a canyon', 'slow', 'deep, steep walls of rock'], ['wind wears away rock', 'slow', 'smooth, strange shapes']]), cap: 'The clue tells you what happened, even if you were not there.',
  ex: { q: 'A photo from last week shows a hill with trees. A photo from today shows mud and broken trees at the bottom. What happened, and was it fast or slow?', steps: ['Only one week has gone by, so the change was fast.', 'The mud and the trees came from the top of the hill.', 'Rock and soil that slide down a hill are called a landslide.'], a: 'It was a landslide, and it was a fast change.' },
  ex2: { q: 'Test style. An island in the sea is made of black rock. Each year the waves make its beach a little wider. Which change was fast, and which one is slow?', steps: ['Black rock comes from lava, so a volcano made the island.', 'A volcano can make new land in days or months.', 'The waves change the beach a little each year.'], a: 'The volcano was fast. The waves are slow.' },
  watch: 'A slow change can be a big one. The deepest canyons were made a tiny bit at a time.',
  tip: 'Ask "Could I watch it happen today?" If you could, it is a fast change.',
  life: 'In some places, schools practice what to do in an earthquake: drop, cover and hold on.',
  test: 'Look for time words, such as "in one night" or "over thousands of years." They tell you if the change is fast or slow.',
  links: ['soil', 'fossils'],
  quick: [['Is a landslide fast or slow?', 'Fast'], ['What is lava?', 'Melted rock that has come out of a volcano'], ['What cuts a canyon?', 'A river, over a very long time'], ['How do roots help a hill?', 'They hold the soil in place'], ['Challenge: How can a volcano build something new?', 'Lava cools and makes new land']] };

N.res = { name: 'Natural resources',
  big: 'Everything you use comes from nature in some way. The things that people take from nature are called natural resources. Water, trees, soil, metal and oil are some of them. If you use them with care, there will be enough for people who live after you.',
  words: [['Natural resource', 'Something from nature that people use.'], ['Conserve', 'To use with care, so that it lasts.'], ['Reduce', 'To use less of something.'], ['Reuse', 'To use something again.'], ['Recycle', 'To make old things into new things.'], ['Pollution', 'Things that make air, water or land dirty and unsafe.']],
  rules: ['Sunlight, wind, water and trees can come back in a short time, if we do not use them too fast.', 'Oil, coal and metal from the ground do not come back in a human lifetime.', 'People use oil and coal for energy, and these make smoke and gases when they burn.', 'Reduce comes first. The best trash is the trash that you never make.', 'Reuse is next. A jar can hold pencils, and an old shirt can be a rag.', 'Recycle what is left, such as cans, paper and glass.'],
  pic: tbl(['Thing', 'What it is made from', 'Where that comes from'], [['chair', 'wood', 'trees'], ['window', 'glass', 'sand'], ['can', 'metal', 'rock from a mine'], ['T-shirt', 'cotton', 'plants'], ['plastic bottle', 'plastic', 'oil']]), cap: 'Follow each thing back to nature.',
  ex: { q: 'A class uses 30 paper cups each day. The children bring their own cups instead. How many paper cups do they save in 5 days?', steps: ['Each day they save 30 cups.', 'There are 5 days: 5 × 30 = 150.', 'The cups were not made at all, so this is an example of reduce.'], a: 'They save 150 paper cups.' },
  ex2: { q: 'Test style. Which is better for the trees: to recycle one sheet of paper, or to write on both sides of it first and then recycle it?', steps: ['If you write on both sides, you need fewer sheets.', 'That is reduce, because you use less.', 'Then you can still recycle the sheet.'], a: 'Write on both sides first and then recycle it.' },
  watch: 'Water comes back as rain, but clean water can still run short when many people use a lot of it.',
  tip: 'Say the three words in order: reduce, reuse, recycle. The first one helps the most.',
  life: 'If you turn off the water while you brush your teeth, you save several cups of clean water each time.',
  test: 'If a question asks which plan saves the most, look for the plan that uses less from the start.',
  links: ['sources', 'soil'],
  quick: [['What is glass made from?', 'Sand'], ['You wash a jar and keep buttons in it. Reduce, reuse or recycle?', 'Reuse'], ['Name a resource that can come back soon.', 'Sample: trees, wind or sunlight'], ['Where does plastic come from?', 'Oil'], ['Challenge: Why is fixing a toy better than recycling it?', 'Nothing new has to be made']] };

N.food = { name: 'Food chains',
  big: 'All living things need energy. Plants get it from the Sun, and animals get it when they eat. A food chain shows who eats whom, one step at a time. If you change one part of the chain, the other parts change too.',
  words: [['Food chain', 'A line that shows how energy goes from one living thing to the next.'], ['Producer', 'A living thing that makes its own food, such as a plant.'], ['Consumer', 'A living thing that eats other living things.'], ['Predator', 'An animal that hunts other animals.'], ['Prey', 'An animal that is hunted.'], ['Decomposer', 'A living thing that breaks down dead things, such as a mushroom.']],
  rules: ['Each food chain on land starts with a plant, and the plant gets its energy from the Sun.', 'The arrow means "is food for." It points to the one that eats.', 'An animal can be a predator and prey at the same time.', 'If prey goes away, the predators have less to eat.', 'If predators go away, there will be more prey, and the prey will eat more plants.', 'Mushrooms, worms and tiny living things turn dead leaves and animals into good soil.'],
  pic: tbl(['Step', 'Prairie', 'Pond'], [['producer', 'grass', 'algae'], ['eats the producer', 'grasshopper', 'tadpole'], ['eats that animal', 'lizard', 'fish'], ['top predator', 'hawk', 'heron']]), cap: 'Read down. Each one is food for the next one.',
  ex: { q: 'Clover, rabbit, fox. A sickness kills most of the rabbits. What happens to the clover and to the foxes?', steps: ['Rabbits eat clover. With fewer rabbits, less clover is eaten.', 'Foxes eat rabbits. With fewer rabbits, the foxes have less food.', 'So one change goes both ways.'], a: 'There is more clover, and the foxes have less to eat.' },
  ex2: { q: 'Test style. A lizard eats beetles. A hawk eats the lizard. Is the lizard a predator or prey?', steps: ['It hunts beetles, so it is a predator.', 'The hawk hunts it, so it is prey.', 'Both words are right.'], a: 'It is both.' },
  watch: 'Big animals are not always at the top. A cow is big, but it eats only plants.',
  tip: 'Put your finger on the plant and say "is food for" each time you move to the next one.',
  life: 'You are part of many food chains. Milk goes back to a cow, then to grass, and then to the Sun.',
  test: 'When something is taken away, look at the step before it and at the step after it.',
  links: ['parts', 'plants'],
  quick: [['What does a food chain start with?', 'A producer, such as a plant'], ['What is an animal that hunts called?', 'A predator'], ['Name a decomposer.', 'Sample: a mushroom'], ['Where does the energy come from at the start?', 'The Sun'], ['Challenge: All the hawks leave. What happens to the mice?', 'There will be more of them']] };

N.parts = { name: 'Body parts that help',
  big: 'Plants and animals have parts that help them to live. A part may help to get food, to move, to stay safe or to stay warm. The shape of the part tells you a lot. It fits the job, and it fits the place where the living thing lives.',
  words: [['Structure', 'A part of a plant or an animal.'], ['Function', 'The job that a part does.'], ['Camouflage', 'Colors or shapes that make something hard to see.'], ['Blubber', 'A thick layer of fat that keeps an animal warm.'], ['Gills', 'Parts that take oxygen out of water.']],
  rules: ['Ask what the part looks like. Webbed feet look like paddles, and they push water.', 'Look at the beak to find out what a bird eats. Thick is for seeds, hooked is for meat, and long and thin is for nectar.', 'Fur, feathers and fat keep heat in. Big, thin ears let heat out.', 'Roots take in water, stems hold up the leaves, leaves catch light, and flowers make seeds.', 'Spines, shells and bad smells keep enemies away.', 'Parts work together. A cactus has a stem that holds water and spines that guard it.'],
  pic: tbl(['Part', 'Looks like', 'Good for'], [['duck foot', 'a paddle', 'swimming'], ['mole claw', 'a shovel', 'digging'], ['hawk beak', 'a hook', 'tearing meat'], ['turtle shell', 'a helmet', 'staying safe'], ['cactus stem', 'a water tank', 'dry places']]), cap: 'Think of a tool that has the same shape.',
  ex: { q: 'A bird has long legs, a long neck and a beak like a spear. Where does it live, and what does it eat?', steps: ['Long legs let it stand in water and stay dry.', 'A beak like a spear is good for catching something quick.', 'Quick things in the water are fish and frogs.'], a: 'It lives by the water and eats fish and frogs.' },
  ex2: { q: 'Test style. A fox in the snowy north has small ears. A fox in the desert has very big ears. Why?', steps: ['Heat leaves the body through thin ears.', 'In the cold, small ears let out less heat.', 'In the desert, big ears let out more heat, so the fox can cool down.'], a: 'Small ears save heat in the cold, and big ears let heat out in the desert.' },
  watch: 'Animals do not grow a part because they want it. They are born with it.',
  tip: 'Finish this sentence: "This part is like a ___, so it is good for ___."',
  life: 'People copy good ideas from nature. Swim fins work like the feet of a duck.',
  test: 'The best answer tells the part AND how it helps in that place.',
  links: ['survive', 'food'],
  quick: [['What are webbed feet good for?', 'Swimming'], ['What do leaves do?', 'They catch light and make food'], ['How does blubber help a whale?', 'It keeps the whale warm'], ['What does a thick, short beak tell you?', 'The bird eats seeds'], ['Challenge: Why do many desert animals come out at night?', 'It is cooler then']] };

N.mix = { name: 'Mixing things together',
  big: 'When you put two things together and each one stays what it is, you have a mixture. You can take a mixture apart again. To do that, find out how the parts are different. Then use a magnet, a strainer, some water or the Sun.',
  words: [['Mixture', 'Two or more things that are together but stay what they are.'], ['Dissolve', 'To break into bits too small to see in a liquid.'], ['Property', 'Something you can see, feel or measure, such as size or color.'], ['Filter', 'Paper or cloth with tiny holes that catches bits.'], ['Evaporate', 'To turn from a liquid into a gas and go into the air.']],
  rules: ['In a mixture, each thing keeps its own properties. Salt in water still tastes salty.', 'When something dissolves, you cannot see it, but it is still there.', 'Sugar and salt dissolve faster in hot water, and when you stir.', 'The mass of a mixture is the mass of all its parts together.', 'Pick the way to take it apart that uses the biggest difference: size, a magnet or dissolving.', 'You can also put things together to make something better. Sand, stones and cement make strong concrete.'],
  pic: tbl(['Mixture', 'What is different', 'How to take it apart'], [['iron and sand', 'a magnet pulls iron', 'use a magnet'], ['peas and water', 'peas are big', 'use a strainer'], ['sand and water', 'sand does not dissolve', 'use a filter'], ['salt and water', 'water evaporates', 'let it dry up']]), cap: 'First find the difference. Then choose the tool.',
  ex: { q: 'You have a mix of sand and sugar. How can you get the sand back?', steps: ['Both have small bits, so a strainer does not help.', 'Sugar dissolves in water, and sand does not.', 'Add water and stir. Then pour it through a filter.'], a: 'Add water, stir, and use a filter. The sand stays in the filter.' },
  ex2: { q: 'Test style. A bowl has 90 grams of beans and 60 grams of rice. What is the mass of the mixture, and is it still beans and rice?', steps: ['Add the two parts: 90 + 60 = 150 grams.', 'You can still see the beans and the rice.', 'You could pick them apart, so nothing new was made.'], a: 'It is 150 grams, and it is still beans and rice.' },
  watch: 'Dissolve and melt are not the same. Sugar dissolves in water. Ice melts when it gets warm.',
  tip: 'Ask "How are they different?" before you ask "How do I take them apart?"',
  life: 'In the kitchen, a strainer takes water out of noodles, and a filter keeps bits of coffee out of the cup.',
  test: 'If you need more than one step, take out the easiest part first, while everything is dry.',
  links: ['matter', 'water'],
  quick: [['Is a fruit salad a mixture?', 'Yes'], ['Which tool pulls iron out of sand?', 'A magnet'], ['Does sand dissolve in water?', 'No'], ['You mix 40 grams of nuts and 25 grams of raisins. What is the mass?', '65 grams'], ['Challenge: How do people get salt from sea water?', 'They let the water evaporate']] };

N.year = { name: 'Living things through the year',
  big: 'Seasons bring changes. It may get cold, hot, wet or dry, and food may be hard to find. Living things have different ways to get through these times. Some move away, some sleep, some store food, and many plants rest.',
  words: [['Migrate', 'To move to another place when the seasons change.'], ['Hibernate', 'To sleep deeply through the winter.'], ['Dormant', 'Resting and not growing. Many plants do this in the winter.'], ['Drought', 'A long time with very little rain.'], ['Flood', 'Water that covers land that is usually dry.']],
  rules: ['Birds, butterflies, bats and whales are animals that may migrate. They go where there is food.', 'Animals that hibernate eat a lot in the fall. Then they live on their fat.', 'Some animals stay awake. They grow thicker fur or eat food that they have stored.', 'Trees that drop their leaves save water in the cold months.', 'Desert plants can rest until it rains.', 'Floods and droughts are hard for living things that cannot move away, such as plants and fish.'],
  pic: tbl(['Living thing', 'What it does', 'How it helps'], [['goose', 'flies south', 'finds food and open water'], ['woodchuck', 'sleeps in a den', 'uses little energy'], ['squirrel', 'hides nuts', 'has food in the winter'], ['deer', 'grows a thick coat', 'stays warm'], ['maple tree', 'drops its leaves', 'saves water']]), cap: 'There are many answers to the same hard winter.',
  ex: { q: 'In a drought, a pond gets smaller each week. Which animal is in more danger, a turtle or a fish?', steps: ['A turtle can walk to other water.', 'A fish can live only in water.', 'If the pond dries up, the fish has nowhere to go.'], a: 'The fish is in more danger.' },
  ex2: { q: 'Test style. In a park, people count 300 butterflies in October and none in January. In April the butterflies are back. What did they do?', steps: ['They were gone in the cold months.', 'They came back when it was warm.', 'Moving away and coming back with the seasons is migration.'], a: 'They migrated to a warmer place for the winter.' },
  watch: 'Not all animals leave or sleep. Rabbits and deer are awake all winter.',
  tip: 'Four words help you: move, sleep, store, rest.',
  life: 'You get ready for winter too. You take out your coat, and your family may cook more soup.',
  test: 'Look for the reason. The best answer tells what the animal does and why it helps.',
  links: ['parts', 'weather'],
  quick: [['What does migrate mean?', 'To move when the seasons change'], ['Why does a bear eat so much in the fall?', 'To get fat for the winter'], ['What is a drought?', 'A long time with very little rain'], ['Which cannot move away from a flood: a tree or a bird?', 'A tree'], ['Challenge: Why do few birds that eat insects stay in the snowy north?', 'There are almost no insects in the winter']] };

const G = window.OWL_NOTE_GROUPS.S3.groups, put = (name, ids) => { const g = G.find(x => x[0] === name); if (g) g[1].push(...ids); };
put('Physical science', ['mix']);
put('Life science', ['food', 'parts', 'year']);
put('Earth and space science', ['sky', 'soil', 'land', 'res']);
window.OWL_NOTE_FREE.S3.push('sky', 'food');
})();
