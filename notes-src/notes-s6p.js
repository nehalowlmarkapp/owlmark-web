/* ===== Owl Notes: middle school science, topics from the shared state pool (2026-12-29) =====
   Keys match the topics in public/items/s68-pool-topics.js. They sit in the grade 6 set, and lessons in grades 7 and 8 link to them
   (t.ng in items/s68-share.js). The sources for the facts are listed at the top of public/items/s68-pool.js. All examples and
   wording are Owlmark's own. Numbers in example tables are made up to agree with the science unless the note says otherwise. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S6;

N.soil = { name: 'Soil and minerals',
  big: 'Soil is a mix of broken rock, dead plants and animals, water and air. It forms very slowly in layers, and each layer looks different. The rock in it is made of minerals. You can tell minerals apart by testing them, and color is the test that fools people most.',
  words: [['Soil profile', 'All of the soil layers from the surface down to the rock.'], ['Humus', 'Dark, decayed plant and animal material that feeds plants.'], ['Bedrock', 'The solid rock under the soil.'], ['Weathering', 'The breaking of rock into smaller pieces.'], ['Streak', 'The color of a mineral when it is a powder.'], ['Hardness', 'How well a mineral resists being scratched, from 1 (talc) to 10 (diamond).']],
  rules: ['Five things shape a soil: the rock it came from, climate, living things, the slope of the land, and time.', 'Topsoil is dark with humus. Subsoil holds clay and minerals that water carried down.', 'Sand drains fast, clay holds water, and loam is a mix that does some of both.', 'A mineral can scratch anything that is softer than itself.', 'Test streak, hardness, luster, density and how the mineral breaks. Do not trust color alone.'],
  pic: tbl(['Mineral', 'Hardness', 'Clue'], [['talc', '1', 'feels soapy'], ['calcite', '3', 'bubbles in weak acid'], ['quartz', '7', 'scratches glass'], ['pyrite', '6 to 6.5', 'gold color, dark streak']]), cap: 'These are real values. A fingernail is about 2.5, and glass is about 5.5.',
  ex: { q: 'A clear mineral is scratched by glass, but not by a fingernail. It bubbles in weak acid. Which mineral in the table is it?', steps: ['It is harder than a fingernail (2.5) and softer than glass (5.5).', 'Talc is too soft. Quartz and pyrite are too hard.', 'Calcite has a hardness of 3, and it bubbles in acid.'], a: 'Calcite' },
  ex2: { q: 'Test style. One field is on a steep hill and one is in a flat valley. Both have the same rock and the same rain. Which one has deeper soil, and why?', steps: ['The rock and the rain are the same, so look at the slope.', 'On the steep hill, water washes loose soil down before it can build up.', 'In the flat valley, soil stays, and more arrives from the hill.'], a: 'The valley, because soil builds up on flat land and washes off steep land.' },
  watch: 'Two samples with the same color can be different minerals. Gold and pyrite both look gold, but gold leaves a yellow streak, and pyrite leaves a greenish black one.',
  tip: 'For soil and water, picture the spaces between the pieces. Large spaces drain fast.',
  life: 'If your plants drown in a pot, the soil may hold too much water. Gardeners mix in sand or small stones to help it drain.',
  test: 'When a question gives you a table of tests, cross out the minerals that fail one test at a time.',
  links: ['sheds', 'biomes'],
  quick: [['Which soil layer has the most humus?', 'The topsoil'], ['Which drains faster: sand or clay?', 'Sand'], ['Can quartz (7) scratch glass (5.5)?', 'Yes'], ['Why is streak better than color?', 'A mineral keeps the same streak'], ['Challenge: A sample has a mass of 50 g and a volume of 10 cm³. What is its density?', '5 g/cm³']] };

N.ocean = { name: 'The ocean',
  big: 'The ocean covers about 71 percent of Earth, and it is always moving. Wind pushes the water at the surface. Deep down, cold and salty water sinks and spreads along the floor. When currents move water, they carry heat with them, and that changes the climate where you live.',
  words: [['Salinity', 'How much salt is dissolved in water.'], ['Current', 'A stream of water that moves through the ocean.'], ['Density', 'How much mass fits into a certain volume.'], ['Thermocline', 'The layer where the temperature falls quickly with depth.'], ['Continental shelf', 'The shallow edge of a continent under the sea.'], ['Trench', 'A long, narrow and very deep part of the ocean floor.']],
  rules: ['Average sea water has about 35 grams of salt in each 1,000 grams of water.', 'Evaporation and freezing raise the salinity. Rain, rivers and melting ice lower it.', 'Cold water is denser than warm water, and salty water is denser than fresh water.', 'Steady winds push surface currents. Differences in density drive deep currents.', 'Warm currents make coasts milder, and cold currents make them cooler.'],
  pic: tbl(['Depth', 'Temperature', 'Light'], [['0 m', '22°C', 'bright'], ['200 m', '20°C', 'almost none'], ['600 m', '8°C', 'dark'], ['1,000 m', '5°C', 'dark']]), cap: 'An example from warm water. The big drop from 200 m to 600 m is the thermocline.',
  ex: { q: 'A sample of 200 g of sea water leaves 7 g of salt when it dries. What is its salinity in grams per 1,000 g?', steps: ['Ask how many samples of 200 g make 1,000 g: 1,000 ÷ 200 = 5.', 'Multiply the salt by 5.', '7 × 5 = 35.'], a: '35 grams per 1,000 grams' },
  ex2: { q: 'Test style. Water A is 2°C with a salinity of 35. Water B is 18°C with a salinity of 35. They meet in the ocean. What happens?', steps: ['The salinity is the same, so compare the temperature.', 'Water A is colder, so it is denser.', 'The denser water moves below the other water.'], a: 'Water A sinks below water B.' },
  watch: 'When sea water evaporates, the salt does not go up with it. That is why rain is fresh water.',
  tip: 'Remember "cold and salty sinks."',
  life: 'If you have been in a lake and felt cold water at your feet, you felt layers of different density.',
  test: 'If a question asks why one coast is warmer at the same latitude, look for a warm current.',
  links: ['wcycle', 'climate', 'atmos'],
  quick: [['What two things make water denser?', 'Cold and salt'], ['What pushes surface currents?', 'Wind'], ['Does melting ice raise or lower salinity?', 'It lowers it'], ['Why do algae live near the surface?', 'They need sunlight'], ['Challenge: Sea ice forms and leaves its salt behind. What does the water below do?', 'It gets saltier and denser, and it sinks']] };

N.atmos = { name: 'Layers of the atmosphere',
  big: 'The air around Earth has layers. The layers are not walls. You can tell where a new one begins because the temperature stops falling and starts to rise, or the other way around. You live at the bottom of the lowest layer, where almost all weather happens.',
  words: [['Troposphere', 'The lowest layer, where weather happens.'], ['Stratosphere', 'The second layer, which holds the ozone layer.'], ['Mesosphere', 'The third layer, where most meteors burn up.'], ['Thermosphere', 'The high, thin layer where aurora glows.'], ['Ozone', 'A gas that absorbs ultraviolet light from the Sun.'], ['Air pressure', 'The push of the air because of its weight.']],
  rules: ['Going up, the temperature falls, rises, falls, and rises again.', 'Air pressure falls all the way up, because there is less air above you.', 'Dry air is about 78 percent nitrogen and 21 percent oxygen.', 'Ozone warms the stratosphere when it absorbs ultraviolet light.', 'Gravity holds the air, and most of it is near the ground.'],
  pic: tbl(['Layer', 'Height', 'Going up', 'Known for'], [['thermosphere', 'above 85 km', 'warmer', 'aurora'], ['mesosphere', '50 to 85 km', 'colder', 'meteors'], ['stratosphere', '10 to 50 km', 'warmer', 'ozone'], ['troposphere', '0 to 10 km', 'colder', 'weather']]), cap: 'The heights are averages. The troposphere is thicker near the equator than near the poles.',
  ex: { q: 'The air is 20°C at the ground and gets about 6.5°C colder for each kilometer. How cold is it at 4 km?', steps: ['Find the total change: 6.5 × 4 = 26.', 'The temperature falls, so subtract: 20 − 26.', '20 − 26 = −6.'], a: 'About −6°C' },
  ex2: { q: 'Test style. A balloon rises and measures −55°C at 11 km, −55°C at 15 km and −48°C at 26 km. Which layer is it in at the end? What is the evidence?', steps: ['Look at the change. The temperature stops falling, and then it rises.', 'In the troposphere, it would keep on falling.', 'The layer above the troposphere gets warmer with height.'], a: 'The stratosphere, because the temperature rises with height.' },
  watch: 'Being closer to the Sun does not make a mountain top warm. The ground warms the lower air, and a mountain is far above most of that warm air.',
  tip: 'Use the first letters from the ground up: T, S, M, T.',
  life: 'Your ears pop in a plane or on a mountain road because the air pressure around you changes faster than the pressure inside your ears.',
  test: 'In a table of heights and temperatures, circle the place where the change turns around. That is where a layer ends.',
  links: ['airmass', 'climate'],
  quick: [['Where does weather happen?', 'In the troposphere'], ['Which gas is most of the air?', 'Nitrogen'], ['What warms the stratosphere?', 'Ozone that absorbs ultraviolet light'], ['Where do most meteors burn up?', 'In the mesosphere'], ['Challenge: Why does a sealed bag of chips puff up on a mountain?', 'The air outside pushes less']] };

N.sheds = { name: 'Watersheds and groundwater',
  big: 'Wherever you stand, you are in a watershed. It is all of the land that drains to the same stream, lake or bay. Some rain runs over the land, and some soaks in and becomes groundwater. Whatever is on the land can end up in the water.',
  words: [['Watershed', 'The land that drains to one place.'], ['Divide', 'High land that separates two watersheds.'], ['Runoff', 'Water that flows over the land.'], ['Infiltration', 'Water that soaks into the ground.'], ['Aquifer', 'Rock, sand or gravel below the ground that stores water and lets it flow.'], ['Water table', 'The top of the part of the ground that is full of water.']],
  rules: ['Water runs downhill, away from the divide.', 'Plants, soft soil and flat land mean more water soaks in.', 'Pavement, roofs, steep slopes and soaked soil mean more runoff.', 'Pollution shows up downstream of its source.', 'The water table falls when wells take out more water than rain puts back.'],
  pic: tbl(['Land', 'Rain that runs off'], [['forest', '10 percent'], ['lawn', '30 percent'], ['parking lot', '90 percent']]), cap: 'An example. The real amounts depend on the storm, the soil and the slope.',
  ex: { q: 'A storm drops 200,000 liters of rain on a parking lot. Use the table. How much runs off?', steps: ['The table says that 90 percent runs off.', '90 percent is 0.9.', '200,000 × 0.9 = 180,000.'], a: '180,000 liters' },
  ex2: { q: 'Test style. A river is tested at three points. Nitrate is 1 at point A, 1 at point B and 9 at point C, which is farthest downstream. Where should the town look for the source?', steps: ['Water flows from A to B to C.', 'A and B are low, so nothing entered above B.', 'The number jumps between B and C.'], a: 'Along the river between B and C' },
  watch: 'Groundwater is not usually an underground lake. It fills the small spaces between grains and the cracks in rock.',
  tip: 'On a map, find the highest land first. Then draw arrows that go downhill.',
  life: 'A storm drain on your street often leads straight to a stream. What you leave on the street can end up there after a rain.',
  test: 'For questions about pollution, compare the points in the order in which the water flows.',
  links: ['wcycle', 'impact', 'soil'],
  quick: [['What is a divide?', 'High land between two watersheds'], ['Which has more runoff: a forest or a street?', 'A street'], ['Which is a better aquifer: gravel or clay?', 'Gravel'], ['What is infiltration?', 'Water that soaks into the ground'], ['Challenge: Rain is 60 units. 20 evaporate and 25 soak in. How many run off?', '15']] };

N.machines = { name: 'Work and simple machines',
  big: 'In science, you do work when a force moves something. A simple machine does not make the work smaller. It lets you use a smaller force over a longer distance, or it changes the direction of your push. You pay for an easy push with a longer one.',
  words: [['Work', 'Force times distance. The unit is the joule (J).'], ['Simple machine', 'A tool that changes the size or the direction of a force.'], ['Fulcrum', 'The point on which a lever turns.'], ['Load', 'The object that you want to move.'], ['Mechanical advantage', 'How many times a machine multiplies your force.'], ['Efficiency', 'The part of your work that gets to the load.']],
  rules: ['Work = force × distance in the direction of the force.', 'If nothing moves, no work is done on the object.', 'Less force always means more distance.', 'Ramp: mechanical advantage = length ÷ height. Lever: your arm ÷ the arm of the load.', 'Friction turns some work into heat, so a real machine is always below 100 percent.'],
  pic: tbl(['Ramp to a 1 m high stage', 'Force for a 120 N cart', 'Work'], [['no ramp', '120 N', '120 J'], ['2 m', '60 N', '120 J'], ['3 m', '40 N', '120 J'], ['4 m', '30 N', '120 J']]), cap: 'This table leaves out friction. The work never changes.',
  ex: { q: 'Use the table. How much force would a 6 m ramp need?', steps: ['The work stays the same: 120 J.', 'Force = work ÷ distance.', '120 ÷ 6 = 20.'], a: '20 N' },
  ex2: { q: 'Test style. A lever has a fulcrum 1 m from a 600 N rock. You push down 3 m from the fulcrum on the other side. How much force balances the rock?', steps: ['On the side of the rock: 600 N × 1 m = 600.', 'Your side must also be 600: force × 3 m = 600.', '600 ÷ 3 = 200.'], a: '200 N' },
  watch: 'Holding a heavy box makes you tired, but it is not work on the box in the scientific meaning, because the box does not move.',
  tip: 'Ask two questions: "What happened to the force?" and "What happened to the distance?"',
  life: 'When you open a paint can with a screwdriver, you use a lever. The rim of the can is the fulcrum.',
  test: 'If an answer says that a machine reduces the work or makes energy, cross it out.',
  links: ['kinetic', 'thermal'],
  quick: [['You push a wall that does not move. How much work do you do on it?', 'None'], ['What does one fixed pulley change?', 'The direction of the force'], ['You lift 50 N by 2 m. How much work is that?', '100 J'], ['Where does the lost work go?', 'Friction turns it into heat'], ['Challenge: 80 J in and 60 J out. What is the efficiency?', '75 percent']] };

N.circuits = { name: 'Electric circuits',
  big: 'Electric charge flows only around a closed loop. The battery gives the push, the wires carry the charge, and a bulb or a motor changes the electrical energy into light, heat or motion. If you open the loop anywhere, the flow in that loop stops.',
  words: [['Current', 'The flow of electric charge. The unit is the ampere.'], ['Voltage', 'The push that moves the charge. The unit is the volt.'], ['Resistance', 'How hard it is for charge to flow. The unit is the ohm.'], ['Series circuit', 'A circuit with only one path.'], ['Parallel circuit', 'A circuit with two or more paths.'], ['Insulator', 'A material that does not let charge flow easily, such as plastic.']],
  rules: ['A current needs a closed path and an energy source.', 'In series, one gap stops everything. In parallel, the other paths still work.', 'More bulbs in series mean more resistance and less current.', 'Voltage = current × resistance.', 'Metals conduct. Plastic, rubber, glass and dry wood insulate.'],
  pic: tbl(['Circuit', 'Take out one bulb', 'Add one more bulb'], [['series', 'all go out', 'all get dimmer'], ['parallel', 'the others stay lit', 'the others stay as bright']]), cap: 'This is true for the same kind of bulbs and a fresh battery.',
  ex: { q: 'A 6-volt battery pushes a current of 2 amperes through a bulb. What is the resistance of the bulb?', steps: ['Write the rule: voltage = current × resistance.', 'Put in the numbers: 6 = 2 × resistance.', '6 ÷ 2 = 3.'], a: '3 ohms' },
  ex2: { q: 'Test style. A circuit has a battery, a switch and two bulbs. When you open the switch, only one of the bulbs goes out. How are the bulbs connected?', steps: ['An open switch makes a gap.', 'If there were one path, both bulbs would go out.', 'One bulb stays lit, so it has a closed path of its own.'], a: 'In parallel, with the switch in the branch of one bulb' },
  watch: 'A battery does not send out charge that gets used up in the bulb. The same current comes back to the battery. The bulb changes the energy, not the charge.',
  tip: 'Trace the loop with your finger. If you must lift it, the circuit is open.',
  life: 'Your home is wired in parallel. That is why you can turn off a lamp while the refrigerator keeps on running.',
  test: 'For each bulb, ask: "Is there still a closed path through this one?"',
  links: ['kinetic', 'thermal'],
  quick: [['What does a switch do?', 'It opens and closes the path'], ['How many paths does a series circuit have?', 'One'], ['Is a copper wire a conductor or an insulator?', 'A conductor'], ['12 volts and 4 ohms: what is the current?', '3 amperes'], ['Challenge: Three bulbs are in series, and one burns out. How many stay lit?', 'None']] };

N.mixsol = { name: 'Mixtures and solutions',
  big: 'Most things around you are mixtures. The parts of a mixture are not joined by bonds, so you can take them apart with physical methods. A solution is a special mixture. It is so even that every drop is like every other drop.',
  words: [['Element', 'Matter with only one kind of atom.'], ['Compound', 'Two or more elements joined in a fixed ratio.'], ['Mixture', 'Two or more materials together that are not joined by bonds.'], ['Solution', 'A mixture that is the same all through.'], ['Solute and solvent', 'The solute dissolves. The solvent does the dissolving.'], ['Concentration', 'How much solute is in a certain amount of solution.']],
  rules: ['The parts of a mixture can be in any amounts. A compound always has the same formula.', 'You can separate a mixture with a magnet, a filter, evaporation or distillation.', 'The mass of a solution is the mass of the solute plus the mass of the solvent.', 'Warm water, stirring and small pieces make a solid dissolve faster.', 'At each temperature, there is a limit to how much solid can dissolve.'],
  pic: tbl(['Mixture', 'How to separate it', 'Property you use'], [['iron and sand', 'magnet', 'magnetism'], ['sand and water', 'filter', 'size of the pieces'], ['salt and water', 'evaporate', 'boiling point']]), cap: 'Each method works because one property is different.',
  ex: { q: 'Drink A has 12 g of sugar in 150 g of water. Drink B has 18 g in 300 g of water. Which one is more concentrated?', steps: ['Compare equal amounts of water, such as 300 g.', 'Drink A doubled is 24 g of sugar in 300 g of water.', '24 is more than 18.'], a: 'Drink A' },
  ex2: { q: 'Test style. You stir 40 g of a solid into 100 g of water, and 4 g stays at the bottom. What is the mass of the solution above the solid?', steps: ['Find how much dissolved: 40 − 4 = 36.', 'Add the water: 36 + 100.', '36 + 100 = 136.'], a: '136 g' },
  watch: 'When sugar dissolves, it does not melt and it does not disappear. Its particles spread out between the water particles.',
  tip: 'Ask "Can I get the parts back without making a new substance?" If you can, it is a mixture.',
  life: 'When you make lemonade from powder, you make a solution. If it is too strong, you add water, and the concentration goes down.',
  test: 'In a question about separating, name the property that is different for each part before you choose the method.',
  links: ['thermal', 'ocean'],
  quick: [['Is air an element, a compound or a mixture?', 'A mixture'], ['Can a filter take salt out of salt water?', 'No'], ['5 g of salt and 95 g of water make how much solution?', '100 g'], ['Which is a compound: water or salt water?', 'Water'], ['Challenge: How would you separate iron, salt and sand?', 'Magnet, then water and a filter, then evaporate the water']] };

N.biomes = { name: 'Biomes',
  big: 'A biome is a large region with a certain climate and the plants and animals that fit it. If you know the temperature and the rainfall of a place, you can make a good guess about what grows there. Places far apart can have the same biome, although their species are different.',
  words: [['Biome', 'A large region with a similar climate and similar kinds of life.'], ['Climate', 'The usual weather of a place over many years.'], ['Permafrost', 'Ground that stays frozen all year.'], ['Deciduous', 'Describes trees that drop their leaves each year.'], ['Coniferous', 'Describes trees with cones, most of which have needles.'], ['Estuary', 'A place where a river meets the sea, and fresh and salt water mix.']],
  rules: ['Temperature and rainfall decide which plants grow. The plants help to decide which animals live there.', 'You need both facts. A tundra and a desert can have the same rainfall.', 'Forests need more water than grasslands, and grasslands need more than deserts.', 'Going up a mountain is like traveling toward a pole.', 'Water biomes depend on salt, light, depth and movement.'],
  pic: tbl(['Biome', 'Temperature', 'Rain in a year'], [['tundra', 'very cold winter', '15 to 25 cm'], ['taiga', 'long cold winter', '40 to 100 cm'], ['temperate forest', 'four seasons', '75 to 150 cm'], ['grassland', 'hot and cold', '25 to 90 cm'], ['desert', 'often hot', 'under 30 cm'], ['rainforest', 'warm all year', '125 to 660 cm']]), cap: 'These are real ranges, and rain includes melted snow. They overlap a little.',
  ex: { q: 'A place has cold winters, warm summers and 110 cm of rain that is spread over the year. Which biome is it?', steps: ['There are cold winters and warm summers, so it is not tropical.', '110 cm is too much for a grassland, a desert or the tundra.', 'The summers are warm, not short and cool, so it is not the taiga.'], a: 'Temperate forest' },
  ex2: { q: 'Test style. A desert fox has very large ears. An Arctic fox has very small ones. How do both help?', steps: ['Ears lose body heat to the air.', 'Large ears lose a lot of heat, and that helps in a hot place.', 'Small ears keep the heat in, and that helps in a cold place.'], a: 'Large ears cool the desert fox, and small ears keep the Arctic fox warm.' },
  watch: 'A desert is not always hot. What makes a desert is that it is dry. Some deserts have freezing winters.',
  tip: 'Read the temperature first and then the rainfall. Cross out biomes after each step.',
  life: 'Look out of your window. Even in a city, the wild plants that grow without help tell you which biome you live in.',
  test: 'If a feature of a plant or an animal is given, name the problem that it solves: heat, cold, thirst or enemies.',
  links: ['climate', 'soil'],
  quick: [['Which two facts tell you the most about a biome?', 'Temperature and rainfall'], ['Which biome has permafrost?', 'The tundra'], ['Which biome has the most rain?', 'Tropical rainforest'], ['Why do many trees drop leaves in the fall?', 'To save water in the winter'], ['Challenge: Two places both get 20 cm of rain. Must they be the same biome?', 'No, their temperatures may differ']] };

N.mitosis = { name: 'Cell division: mitosis and meiosis',
  big: 'Your body makes new cells all the time. Mitosis copies body cells, so that you can grow and heal. Meiosis makes egg and sperm cells with half of the chromosomes. When an egg and a sperm join, the child gets the full number again, half from each parent.',
  words: [['Chromosome', 'A tightly packed piece of DNA that carries genes.'], ['Mitosis', 'Cell division that makes two cells just like the first one.'], ['Meiosis', 'Cell division that makes four cells with half of the chromosomes.'], ['Gamete', 'An egg or a sperm cell.'], ['Fertilization', 'The joining of an egg and a sperm.'], ['Body cell', 'Any cell that is not an egg or a sperm, such as skin or bone.']],
  rules: ['The DNA is copied one time before either kind of division starts.', 'Mitosis: 1 division, 2 cells, the full number of chromosomes, the same DNA.', 'Meiosis: 2 divisions, 4 cells, half of the number, all different.', 'In meiosis, chromosomes of a pair can trade pieces, and chance decides which one each cell gets.', 'Egg + sperm = the full number again.'],
  pic: tbl(['', 'Mitosis', 'Meiosis'], [['divisions', '1', '2'], ['new cells', '2', '4'], ['chromosomes', 'all', 'half'], ['in humans', '46', '23'], ['used for', 'growth, healing', 'eggs and sperm']]), cap: 'A quick way to compare the two. In females, usually only one of the four cells becomes an egg.',
  ex: { q: 'A horse has 64 chromosomes in its body cells. How many are in a new bone cell and in an egg cell?', steps: ['Bone cells are body cells, so they are made by mitosis. They keep all 64.', 'Egg cells are made by meiosis, so they get half.', '64 ÷ 2 = 32.'], a: '64 in the bone cell and 32 in the egg cell' },
  ex2: { q: 'Test style. A cell with 10 chromosomes divides. The result is four cells with 5 chromosomes each. Which process is this, and what are the cells used for?', steps: ['Four new cells mean two divisions.', '5 is half of 10.', 'Two divisions and half of the number fit only meiosis.'], a: 'Meiosis. The cells are used for reproduction.' },
  watch: 'Growing does not mean that your cells get huge. You grow mostly because you get more cells.',
  tip: 'Meiosis Makes Mixes. Mitosis Makes a Match.',
  life: 'When you lose a baby tooth or cut your knee, mitosis makes the new cells that repair your body.',
  test: 'Look for two numbers: how many cells, and how many chromosomes in each. They tell you which process it is.',
  links: ['cells', 'repro', 'growth'],
  quick: [['How many cells does mitosis make from one cell?', 'Two'], ['How many chromosomes are in a human sperm cell?', '23'], ['Which process heals a cut?', 'Mitosis'], ['Why do brothers and sisters differ?', 'Each egg and sperm carries a different mix'], ['Challenge: A cell divides 6 times by mitosis, and so do its new cells. How many cells are there?', '64']] };

const G = window.OWL_NOTE_GROUPS.S6.groups, put = (name, ids) => { const g = G.find(x => x[0] === name); if (g) g[1].push(...ids); };
put('Life science', ['mitosis', 'biomes']);
put('Earth and space science', ['atmos', 'ocean', 'sheds', 'soil']);
put('Physical science', ['mixsol', 'machines', 'circuits']);
window.OWL_NOTE_FREE.S6.push('ocean', 'machines');
})();
