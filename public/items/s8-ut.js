/* Utah RISE Science, grades 6 to 8: question clusters written for Utah's Science with Engineering Education
   (SEEd) strands that our middle school bank did not yet cover with a full cluster.

   Every question here is original. The Utah State Board of Education's blueprints and standards were read for
   coverage only (which ideas each strand asks for). No state or vendor question was copied.

   The questions carry the flag "ut" and reach a test only through the Utah profile (items/s-ut.js builds the
   per-grade lists, items/state-sci.js keeps them off every other state's test).

   Six of the questions (s8-0722 to s8-0727) extend three clusters first written for Oklahoma ("Shadows in Space",
   "The Ball on a String", "Before They Hatch") so that each has five questions for Utah. Their facts are the facts
   of those passages, which were checked when the passages were written (see items/s8-ok.js).

   Facts checked online before writing (only pages that were read are listed):
   - NASA Science, Temperatures Across Our Solar System (average temperatures: Mercury 167, Venus 464, Earth 15,
     Mars minus 65 degrees Celsius; the dense atmosphere of Venus traps heat; the thin atmosphere of Mars lets heat
     escape) https://science.nasa.gov/solar-system/temperatures-across-our-solar-system/
   - NASA Science, Venus Facts (atmosphere mostly carbon dioxide and very thick; second planet from the Sun)
     https://science.nasa.gov/venus/venus-facts/
   - NASA Science, Mars Facts (thin atmosphere, mostly carbon dioxide; about 228 million kilometers from the Sun)
     https://science.nasa.gov/mars/facts/
   - NASA, What Is the Greenhouse Effect? (sunlight warms the surface; greenhouse gases such as carbon dioxide and
     methane trap heat; without the effect Earth would be much colder; burning coal, oil and gasoline adds gases)
     https://science.nasa.gov/kids/earth/what-is-the-greenhouse-effect/
   - National Park Service, How Rocks Are Classified (igneous rock from cooled magma or lava, slow cooling gives
     large grains and fast cooling gives small grains; sedimentary rock from pieces of older rock that are compacted
     and cemented; metamorphic rock changed by heat and pressure, which can line up flat minerals)
     https://www.nps.gov/subjects/geology/how-rocks-are-classified.htm
   - OpenStax, Biology 2e, 1.2 Themes and Concepts of Biology (the cell is the smallest unit of life; all living
     things are made of one or more cells; a tissue is a group of similar cells with the same job, such as skin
     tissue; an organ is a collection of tissues, such as the stomach; the heart and the blood vessels are organs of
     the circulatory system, which moves blood through the body; the digestive system includes the stomach)
     https://openstax.org/books/biology-2e/pages/1-2-themes-and-concepts-of-biology
   - OpenStax, Concepts of Biology, 3.3 Eukaryotic Cells (jobs of the nucleus, mitochondria, chloroplasts, cell
     membrane and cell wall; chloroplasts and a cell wall are in plant cells, not animal cells)
     https://openstax.org/books/concepts-biology/pages/3-3-eukaryotic-cells
   - OpenStax, Anatomy and Physiology 2e, 24.2 Carbohydrate Metabolism (cells break down glucose; carbon dioxide is
     released; oxygen is used and water forms; the energy is captured for the cell to use)
     https://openstax.org/books/anatomy-and-physiology-2e/pages/24-2-carbohydrate-metabolism
   - NOAA, Carbon Cycle (photosynthesis takes carbon from the air; respiration, decomposition and burning return
     it; burning fossil fuels adds carbon dioxide to the air)
     https://www.noaa.gov/education/resource-collections/climate/carbon-cycle
   - NOAA Climate.gov, Climate Change: Atmospheric Carbon Dioxide (about 280 parts per million before the
     Industrial Revolution, about 315 in 1958, 402.9 in 2016; the rise comes mainly from burning fossil fuels)
     https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide
   - NOAA Climate.gov, Global Warming Frequently Asked Questions (no significant net change in the energy from the
     Sun since the late 1970s; people release about 135 times as much carbon dioxide each year as volcanoes)
     https://www.climate.gov/news-features/understanding-climate/global-warming-frequently-asked-questions
   - NASA Earth Observatory, World of Change: Global Temperatures (a little more than 1 degree Celsius of warming
     since 1880; two-thirds of it since 1975)
     https://science.nasa.gov/earth/earth-observatory/world-of-change/global-temperatures/
   - USGS, Can You Predict Earthquakes? (no one can predict the day and time of a large earthquake; scientists give
     probabilities and hazard maps; early warning comes after an earthquake has started)
     https://www.usgs.gov/faqs/can-you-predict-earthquakes
   - USGS Volcano Hazards Program, monitoring (rising magma causes small earthquakes, swelling ground and gas;
     records are compared with past eruptions to forecast) https://www.usgs.gov/natural-hazards/volcano-hazards/monitoring
   - USGS, Earthquake Early Warning: Overview (sensors detect an earthquake after it has started; data travel
     faster than the shaking, so an alert can arrive first; alerts can trigger actions such as slowing a train)
     https://www.usgs.gov/programs/earthquake-hazards/science/earthquake-early-warning-overview
   - EPA WaterSense, Microirrigation (drip lines deliver water slowly to the root zone and use about 20 to 50
     percent less water than conventional sprinklers, with less evaporation and runoff)
     https://www.epa.gov/watersense/microirrigation

   The volcano records, the seed experiment, the garden records and the microscope notes are made-up classroom
   data that follow the patterns the sources describe. */
{
const B = window.OWL_BANK.S8, P = 'ps', L = 'ls', E = 'es';
const base = (id, cat, code, psg, skill) => ({ id, cat, psg, nat: true, ut: true, pe: code, align: { 'FL-BEST': code, TEKS: code }, diff: 2, skill });
const mc = (id, cat, code, psg, skill, stem, choices, why) => ({ ...base(id, cat, code, psg, skill), type: 'mc', stem, choices, answer: 0, why });
const multi = (id, cat, code, psg, skill, stem, choices, answer, why) => ({ ...base(id, cat, code, psg, skill), type: 'multi', stem, choices, answer, why });
const drop = (id, cat, code, psg, skill, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg, skill), type: 'drop', stem, text, opts, answer, why });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const ECL = 'Eclipses', ORB = 'Gravity and orbits', EMB = 'Embryo evidence', GRN = 'The greenhouse effect', RCK = 'The rock cycle', CEL = 'Cells and living things',
  PRT = 'Cell parts and their jobs', LVL = 'From cells to body systems', RSP = 'Cellular respiration', CRB = 'The carbon cycle', TMP = 'Global temperature', HAZ = 'Forecasting natural hazards', WTR = 'Monitoring resource use';
const LV = ['a tissue', 'an organ', 'an organ system'];
const KIND = ['igneous', 'metamorphic', 'sedimentary'], PART = ['cell membrane', 'cell wall', 'nucleus'], GAS = ['carbon dioxide', 'oxygen', 'starch'];

Object.assign(B.passages, {
  ut6green: { title: 'Three Planets and Their Blankets', paras: [
    'Sunlight passes through the air of a planet and warms the surface. The warm surface gives off heat. Gases such as carbon dioxide and methane trap some of that heat before it can escape to space. This is called the greenhouse effect. It works a little like a blanket.',
    'In order from the Sun, the four closest planets are Mercury, Venus, Earth and Mars. Mercury has almost no atmosphere. The atmosphere of Venus is very thick and is mostly carbon dioxide. The atmosphere of Mars is also mostly carbon dioxide, but it is very thin. The atmosphere of Earth is in between and has a small amount of greenhouse gases.',
    'The table shows the average surface temperature of each planet.'],
    fig: tbl(['Planet', 'Atmosphere', 'Average (°C)'], [['Mercury', 'almost none', '167'], ['Venus', 'very thick', '464'], ['Earth', 'medium', '15'], ['Mars', 'very thin', '-65']]) },
  ut7rock: { title: 'Four Rocks from One Canyon', paras: [
    'A hiker collects four rocks in a canyon and takes them to a geologist. The geologist looks at each rock with a hand lens and explains how it most likely formed.',
    'The geologist says that rock is always being made and changed. Heat from inside Earth melts rock and pushes rock upward. At the surface, energy from the Sun drives the wind, rain and rivers that break rock apart and carry the pieces away. This set of slow changes is called the rock cycle.',
    'The table shows the notes from the visit.'],
    fig: tbl(['Rock', 'What the lens shows', 'How it formed'], [['A', 'large crystals', 'melted rock cooled slowly, deep underground'], ['B', 'tiny crystals', 'melted rock cooled quickly at the surface'], ['C', 'sand grains in layers', 'pieces of older rock were buried, pressed and cemented'], ['D', 'flat minerals in bands', 'older rock was changed by heat and pressure without melting']]) },
  ut7cells: { title: 'Under the Microscope', paras: [
    'A class asks a question: are all living things made of cells? The students collect four samples and look at each one under a microscope at the same magnification.',
    'Their teacher explains two words. An organism that is made of one cell is called unicellular. An organism that is made of many cells is called multicellular.',
    'The table shows what the students saw.'],
    fig: tbl(['Sample', 'Came from', 'Cells seen'], [['Onion skin', 'a plant', 'many, packed side by side'], ['Cheek swab', 'a person', 'many, loosely spread'], ['Pond organism', 'pond water', 'one, which swims and takes in food'], ['Salt grain', 'a salt shaker', 'none']]) },
  ut7parts: { title: 'The Cell as a System', paras: [
    'A student builds two models, one of a plant cell and one of an animal cell. She wants the models to show that a cell is a system: each part has a job, and the parts depend on one another.',
    'The table lists five of the parts in her models.'],
    fig: tbl(['Part', 'Job', 'Found in'], [['Nucleus', 'holds the instructions that direct the cell', 'plant and animal cells'], ['Mitochondria', 'release energy from food', 'plant and animal cells'], ['Chloroplasts', 'use sunlight to make sugar', 'plant cells'], ['Cell membrane', 'controls what enters and leaves', 'plant and animal cells'], ['Cell wall', 'gives stiff support and protection', 'plant cells']]) },
  ut7levels: { title: 'Built in Levels', paras: [
    'The body of a person is built in levels. Each level is made of parts from the level below it, and each level can do things that the level below it cannot do alone.',
    'Two body systems show the pattern. The circulatory system moves blood through the whole body. The heart and the blood vessels are two of its organs. The digestive system breaks down food. The stomach is one of its organs.',
    'The table shows the levels from smallest to largest.'],
    fig: tbl(['Level', 'What it is', 'Example'], [['Cell', 'the smallest unit of life', 'one skin cell'], ['Tissue', 'a group of similar cells that do the same job', 'skin tissue'], ['Organ', 'several tissues that work together', 'the stomach'], ['Organ system', 'several organs that work together', 'the digestive system'], ['Organism', 'a whole living thing', 'a person']]) },
  ut8seeds: { title: 'Seeds in the Dark', paras: [
    'Bean seeds store food. When a seed takes in water and begins to sprout, its cells become very active. Students want to know what the cells do with the stored food.',
    'They put 50 grams of sprouting seeds in container A and 50 grams of dry seeds in container B. They seal both containers and keep them in a dark cupboard at the same temperature. A sensor in each container measures the carbon dioxide in the air.',
    'In cellular respiration, cells break down sugar from food by using oxygen. The atoms are rearranged into carbon dioxide and water, and energy is released for the cell to use.'],
    fig: tbl(['Time', 'A: sprouting', 'B: dry'], [['Start', '400', '400'], ['1 hour', '900', '410'], ['2 hours', '1,400', '420']], 'Carbon dioxide in the air (parts per million)') },
  ut8carbon: { title: 'Carbon in a Forest', paras: [
    'Carbon atoms move through a forest again and again. They are in the air as carbon dioxide, in the wood and leaves of trees, in the bodies of animals and in the soil.',
    'One summer a wildfire burns a large part of the forest. In the years that follow, young trees sprout and grow quickly on the burned land.',
    'The table shows five ways carbon moves.'],
    fig: tbl(['Process', 'Carbon moves from', 'To'], [['Photosynthesis', 'the air', 'plants'], ['Eating', 'plants', 'animals'], ['Respiration', 'living things', 'the air'], ['Decomposition', 'dead plants and animals', 'the air and the soil'], ['Burning', 'wood or fossil fuels', 'the air']]) },
  ut8temp: { title: 'A Warming Record', paras: [
    'Carbon dioxide is a greenhouse gas: it traps heat in the air. Scientists have measured the carbon dioxide in the air directly since 1958. Air trapped in old ice shows the amount before that. People add carbon dioxide to the air mainly by burning fossil fuels such as coal and oil.',
    'Scientists also check natural factors. The energy that reaches Earth from the Sun has shown no real net change since the late 1970s. Volcanoes add carbon dioxide too, but people add about 135 times as much each year.',
    'The average temperature of Earth has risen a little more than 1 degree Celsius since 1880. About two-thirds of that warming has happened since 1975.'],
    fig: tbl(['Year', 'Carbon dioxide'], [['About 1750', 'about 280'], ['1958', 'about 315'], ['2016', 'about 403']], 'Carbon dioxide (parts per million)') },
  ut8hazard: { title: 'Watching a Volcano', paras: [
    'Scientists watch a volcano with instruments. Some instruments count the small earthquakes under the volcano. Others measure whether the ground is swelling upward or measure the gases that leak out. When melted rock rises inside a volcano, it often causes more small earthquakes, swelling ground and more gas.',
    'Scientists compare new records with the records from past eruptions to forecast what may happen next. Large earthquakes along faults are different. Scientists can map where earthquakes are likely over many years, but no one can predict the day or the time of a large one. An earthquake early warning system sends its alert only after an earthquake has started.',
    'The table shows four weeks of records at one volcano.'],
    fig: tbl(['Week', 'Quakes', 'Rise (cm)'], [['1', '5', '0'], ['2', '12', '1'], ['3', '60', '4'], ['4', '240', '9']], 'Small earthquakes and ground rise') },
  ut8drip: { title: 'Watering the School Garden', paras: [
    'A school in a dry region grows vegetables in two garden beds of the same size. Fresh water is limited there, so the students design a test of two ways to water.',
    'A sprinkler waters the first bed. It sprays water into the air, and some of the water lands on the paths. Drip lines water the second bed. They release water slowly onto the soil next to the roots. A water meter on each pipe records the water used, and the students weigh the vegetables they harvest.',
    'The table shows the records after four weeks.'],
    fig: tbl(['Bed', 'Water used', 'Harvest'], [['Sprinkler', '900 liters', '12 kilograms'], ['Drip lines', '540 liters', '12 kilograms']]) }
});

const NEW = [
  // Shadows in Space (Utah 6.1.1), two more questions
  mc('s8-0722', E, 'MS-ESS1-1', 'ok8eclipse', ECL, 'A student builds a model with a lamp for the Sun, a large ball for Earth and a small ball for the Moon. Where must she put the small ball to model a solar eclipse?',
    ['between the lamp and the large ball, in a straight line', 'behind the large ball, in a straight line with the lamp', 'beside the large ball, at the same distance from the lamp', 'above the lamp, much higher than the large ball'],
    'Step 1: Find the row for a solar eclipse in the table and read the order of the three objects.\nStep 2: The table shows the order Sun, Moon, Earth. The Moon is in the middle, so its shadow can fall on Earth.\nStep 3: In the model, the small ball must sit between the lamp and the large ball, in a straight line.\nWhy: A model is useful when its parts are arranged like the real system. Only this arrangement lets the shadow of the small ball land on the large ball.'),
  multi('s8-0723', E, 'MS-ESS1-1', 'ok8eclipse', ECL, 'Select the TWO statements that the passage and the table support.',
    ['During a solar eclipse, only part of Earth is in the shadow of the Moon.', 'The tilted path of the Moon keeps an eclipse from happening in most months.', 'During a lunar eclipse, the Moon moves between the Sun and Earth.', 'An eclipse happens when the Sun moves into the shadow of Earth.', 'The Moon makes its own light, and the light goes out in an eclipse.'], [0, 1],
    'Step 1: Check each statement against the table and the passage, one at a time.\nStep 2: The table shows that in a solar eclipse the shadow of the Moon falls on part of Earth. The passage says the path of the Moon is tilted, so in most months the Moon passes above or below the line from the Sun to Earth.\nStep 3: The other three statements do not match. In a lunar eclipse Earth is in the middle, the Sun never moves into a shadow, and the Moon is lit by the Sun. The answers are the statements about the part of Earth in the shadow and about the tilted path.\nWhy: An eclipse needs a nearly perfect straight line of three bodies, and the tilt of the path of the Moon makes that line rare.'),
  // The Ball on a String (Utah 6.1.2), two more questions
  mc('s8-0724', E, 'MS-ESS1-2', 'ok8string', ORB, 'Every model is different from the real thing in some way. Which statement describes a limit of this model?',
    ['The string touches the ball, but gravity pulls on a planet across empty space.', 'The ball moves in a curved path, but a planet moves in a straight line.', 'The hand is in the middle, but the Sun is at the edge of the solar system.', 'The string pulls inward, but gravity pushes a planet away from the Sun.'],
    'Step 1: Use the table to match each part of the model to the real thing, then ask what is NOT the same.\nStep 2: The table shows that the pull of the string stands for the pull of gravity. The string has to touch the ball to pull it. Gravity needs no contact.\nStep 3: So the limit is that the string touches the ball, but gravity pulls on a planet across empty space.\nWhy: Gravity is a force that acts at a distance. A model with a string shows the direction of the pull well, but not how the pull reaches the planet.'),
  multi('s8-0725', E, 'MS-ESS1-2', 'ok8string', ORB, 'Select the TWO things that work together to keep a planet in its orbit.',
    ['the pull of gravity toward the Sun', 'the forward motion of the planet, which would carry it in a straight line', 'the spin of the planet on its axis', 'the light that the Sun gives off', 'the pull of the moons of the planet'], [0, 1],
    'Step 1: Think about the two things the ball does in the model: it keeps moving, and it is pulled inward.\nStep 2: The passage says the ball flies off in a straight line when the string is let go. So a moving object keeps going straight unless something pulls it. The table shows that the pull of the string stands for the pull of gravity.\nStep 3: A planet stays in orbit because of its forward motion together with the pull of gravity toward the Sun. Those are the two answers.\nWhy: The tendency of a moving object to keep moving in a straight line is called inertia. Gravity bends that straight path into an orbit.'),
  // Before They Hatch (Utah 7.5.4), two more questions
  mc('s8-0726', L, 'MS-LS4-3', 'ok8embryo', EMB, 'A student says, "A chicken and a fish have nothing in common, because the adults look so different." Which evidence from the table best argues against this claim?',
    ['Early chicken and fish embryos both have gill slits and a tail.', 'Adult fish have gills, and adult chickens do not have gills.', 'Adult humans have no gills, and they also have no tail.', 'Early embryos are much smaller than the adult animals are.'],
    'Step 1: Look for a row or column in the table where the chicken and the fish are the SAME.\nStep 2: The table shows that the early embryo of the fish and the early embryo of the chicken both have gill slits and a tail.\nStep 3: That shared pattern argues against the claim. The answer is that early chicken and fish embryos both have gill slits and a tail.\nWhy: Embryos can show likenesses that the adult bodies hide. Shared features in early development are evidence that animals are related.'),
  drop('s8-0727', L, 'MS-LS4-3', 'ok8embryo', EMB, 'Complete the sentences about the table.',
    'The early embryos of all three animals have {0}. In the adult {1}, the gill slits have developed into gills. Embryos can show relationships that are {2} in the adult animals.',
    [['gill slits and a tail', 'gills and no tail', 'no gills and no tail'], ['chicken', 'fish', 'human'], ['easy to see', 'hard to see']], ['gill slits and a tail', 'fish', 'hard to see'],
    'Step 1: Read the column for the early embryo first, then the column for the adult.\nStep 2: The table shows "gill slits and a tail" for the early embryo of the fish, the chicken and the human. In the adult column, only the fish has gills.\nStep 3: The adults look very different, so the likeness is hard to see in them. The answers are gill slits and a tail, fish, and hard to see.\nWhy: Comparing embryos lets scientists find similarities that are no longer visible in fully grown animals.'),

  // Three Planets and Their Blankets (Utah 6.3.4)
  mc('s8-0728', E, 'MS-ESS3-5', 'ut6green', GRN, 'Mercury is closer to the Sun than Venus is. Which statement best explains why Venus is hotter than Mercury?',
    ['The thick atmosphere of Venus traps heat that escapes from Mercury.', 'Venus makes its own heat, and Mercury only gets heat from the Sun.', 'Venus travels a longer path around the Sun than Mercury travels.', 'The thick atmosphere of Venus blocks all sunlight from its surface.'],
    'Step 1: Compare the Atmosphere column for Mercury and Venus in the table.\nStep 2: The table shows that Mercury has almost no atmosphere and averages 167 degrees Celsius. Venus has a very thick atmosphere and averages 464 degrees Celsius. The passage says the atmosphere of Venus is mostly carbon dioxide, a gas that traps heat.\nStep 3: So the thick atmosphere of Venus traps heat that escapes from Mercury.\nWhy: Distance from the Sun is not the only thing that sets the temperature of a planet. A strong greenhouse effect can make a farther planet hotter.'),
  mc('s8-0729', E, 'MS-ESS3-5', 'ut6green', GRN, 'What would most likely happen to the average surface temperature of Earth if its air had no greenhouse gases at all?',
    ['It would drop, because more heat would escape to space.', 'It would rise, because more sunlight would reach the ground.', 'It would stay the same, because the Sun would not change.', 'It would rise, because the air would hold much more heat.'],
    'Step 1: Reread what greenhouse gases do to the heat that the warm surface gives off.\nStep 2: The passage says the gases trap some of that heat before it can escape to space. Without the gases, that heat would not be trapped. The table shows that Mars, with a very thin atmosphere, averages minus 65 degrees Celsius.\nStep 3: So the temperature would drop, because more heat would escape to space.\nWhy: The natural greenhouse effect keeps Earth much warmer than it would be otherwise. It is one reason Earth has liquid water.'),
  mc('s8-0730', E, 'MS-ESS3-5', 'ut6green', GRN, 'Which statement about the greenhouse effect do the passage and the table support?',
    ['A natural greenhouse effect helps keep Earth warm enough for life.', 'The greenhouse effect happens only on planets with living things.', 'A stronger greenhouse effect always makes a planet better for life.', 'The greenhouse effect cools a planet by blocking the sunlight.'],
    'Step 1: Test each statement against the rows for Venus, Earth and Mars in the table.\nStep 2: The table shows Venus at 464 degrees Celsius with a very thick atmosphere, far too hot for life, so stronger is not always better. Venus and Mars have no known life but still have atmospheres that trap heat. The passage says the effect traps heat, so it warms a planet.\nStep 3: The statement that fits is that a natural greenhouse effect helps keep Earth warm enough for life.\nWhy: Earth has a medium atmosphere and an average of 15 degrees Celsius. Too little trapped heat gives a frozen planet, and too much gives a planet like Venus.'),
  multi('s8-0731', E, 'MS-ESS3-5', 'ut6green', GRN, 'Select the TWO reasons that Mars is much colder than Earth.',
    ['Mars is farther from the Sun, so less sunlight reaches it.', 'The thin atmosphere of Mars lets most heat escape to space.', 'Mars has no solid surface for the sunlight to warm.', 'Mars is closer to the Sun than Earth is.', 'The thick atmosphere of Mars blocks the sunlight.'], [0, 1],
    'Step 1: Find Mars in the passage and in the table. Note its place in the order from the Sun and its atmosphere.\nStep 2: The passage lists Mars after Earth in order from the Sun, so less sunlight reaches it. The table shows that the atmosphere of Mars is very thin, so it traps little heat.\nStep 3: The two reasons are that Mars is farther from the Sun and that its thin atmosphere lets most heat escape to space.\nWhy: Two things work together to set the temperature of a planet: how much sunlight arrives and how much heat the atmosphere holds in.'),
  drop('s8-0732', E, 'MS-ESS3-5', 'ut6green', GRN, 'Complete the model of the greenhouse effect.',
    '{0} passes through the atmosphere and warms the surface. The warm surface gives off {1}. Greenhouse gases {2} some of it, so the planet stays warmer.',
    [['Carbon dioxide', 'Sunlight', 'Water'], ['heat', 'oxygen', 'starlight'], ['destroy', 'make', 'trap']], ['Sunlight', 'heat', 'trap'],
    'Step 1: Follow the energy in the first paragraph of the passage, from the Sun to the surface and back out.\nStep 2: The passage says sunlight passes through the air and warms the surface, the warm surface gives off heat, and gases such as carbon dioxide trap some of that heat.\nStep 3: The answers are Sunlight, heat and trap.\nWhy: The greenhouse effect is a flow of energy: light comes in easily, but heat has a harder time getting out.'),

  // Four Rocks from One Canyon (Utah 7.2.1)
  mc('s8-0733', E, 'MS-ESS2-1', 'ut7rock', RCK, 'Rock A has large crystals and rock B has tiny crystals. What does this difference show?',
    ['Rock A cooled slowly, and rock B cooled quickly.', 'Rock A formed from sand, and rock B formed from mud.', 'Rock A is far older than rock B in every canyon.', 'Rock A was squeezed much harder than rock B was.'],
    'Step 1: Read the last column of the table for rock A and for rock B.\nStep 2: The table shows that rock A formed when melted rock cooled slowly, deep underground. Rock B formed when melted rock cooled quickly at the surface. Slow cooling gives crystals time to grow large.\nStep 3: So the difference shows that rock A cooled slowly and rock B cooled quickly.\nWhy: Crystal size is a clue to how fast melted rock lost its heat. Both rocks are igneous, but they formed in different places.'),
  mc('s8-0734', E, 'MS-ESS2-1', 'ut7rock', RCK, 'Which source of energy drives the processes that broke older rock into the sand in rock C?',
    ['energy from the Sun, which drives wind, rain and rivers', 'heat from inside Earth, which melts rock into magma', 'energy from the Moon, which pulls on the solid rock', 'energy stored in the crystals of the older rock'],
    'Step 1: Find the sentence in the passage that tells what breaks rock apart at the surface.\nStep 2: The passage says that energy from the Sun drives the wind, rain and rivers that break rock apart and carry the pieces away. The table shows that rock C is made of sand grains, which are pieces of older rock.\nStep 3: So the source is energy from the Sun, which drives wind, rain and rivers.\nWhy: Two energy sources run the rock cycle. The Sun powers weathering and erosion at the surface, and heat from inside Earth powers melting and the slow changes deep underground.'),
  mc('s8-0735', E, 'MS-ESS2-1', 'ut7rock', RCK, 'Rock D formed without melting. Suppose rock D were pushed deeper, melted completely and then cooled. What kind of rock would form?',
    ['igneous rock, because it would form from cooled melted rock', 'sedimentary rock, because it would form from pressed layers', 'metamorphic rock, because heat would still be changing it', 'the same rock D, because melting does not change a rock'],
    'Step 1: Look in the table for the rocks that formed from melted rock.\nStep 2: The table shows that rocks A and B both formed when melted rock cooled. Rock made that way is called igneous rock. Once rock D melts completely, it is melted rock too.\nStep 3: When it cools, it becomes igneous rock, because it would form from cooled melted rock.\nWhy: In the rock cycle, any kind of rock can become any other kind. What a rock is called depends on the last process that formed it.'),
  multi('s8-0736', E, 'MS-ESS2-1', 'ut7rock', RCK, 'Select the TWO processes that must happen to turn rock A into a rock like rock C.',
    ['Weathering breaks rock A into small pieces.', 'The pieces are deposited, buried and cemented together.', 'Rock A melts and then cools slowly underground.', 'Heat and pressure change rock A without melting it.', 'Lava flows over rock A and cools very quickly.'], [0, 1],
    'Step 1: Read how rock C formed in the last column of the table.\nStep 2: The table shows that rock C formed when pieces of older rock were buried, pressed and cemented. So rock A must first be broken into pieces, and then the pieces must be laid down, buried and cemented.\nStep 3: The answers are weathering that breaks rock A into small pieces, and the pieces being deposited, buried and cemented together.\nWhy: Sedimentary rock is recycled rock. Matter is not lost in the rock cycle: the grains of the new rock are pieces of the old one.'),
  drop('s8-0737', E, 'MS-ESS2-1', 'ut7rock', RCK, 'Complete the model of the rock cycle.',
    'Melted rock that cools forms {0} rock. Pieces of rock that are pressed and cemented form {1} rock. Rock that is changed by heat and pressure without melting forms {2} rock.',
    [KIND, KIND, KIND], ['igneous', 'sedimentary', 'metamorphic'],
    'Step 1: Match each sentence to a row of the table by the way the rock formed.\nStep 2: The table shows that rocks A and B formed from cooled melted rock, rock C from pieces that were pressed and cemented, and rock D from rock changed by heat and pressure without melting.\nStep 3: Those three ways make igneous, sedimentary and metamorphic rock, in that order.\nWhy: The three kinds of rock are named for how they form, not for what they are made of.'),

  // Under the Microscope (Utah 7.3.1)
  mc('s8-0738', L, 'MS-LS1-1', 'ut7cells', CEL, 'Which conclusion do the observations in the table support?',
    ['Living things are made of one or more cells.', 'Only plants and animals are made of cells.', 'Everything that can be seen is made of cells.', 'A living thing with one cell is not really alive.'],
    'Step 1: Sort the four samples in the table into living things (or parts of them) and things that were never alive.\nStep 2: The table shows cells in the onion skin, the cheek swab and the pond organism. It shows no cells in the salt grain, which was never alive. The pond organism has just one cell and still swims and takes in food.\nStep 3: So the conclusion is that living things are made of one or more cells.\nWhy: The cell is the smallest unit of life. Finding cells in every living sample, and none in the sample that was never alive, is evidence for that idea.'),
  mc('s8-0739', L, 'MS-LS1-1', 'ut7cells', CEL, 'The pond organism has only one cell. How does it stay alive?',
    ['Its one cell carries out all the jobs needed for life.', 'It borrows extra cells from the plants in the pond.', 'It needs no food or energy because it is so small.', 'It is made of tiny organs in place of a single cell.'],
    'Step 1: Read what the students saw the pond organism doing in the table.\nStep 2: The table shows that its one cell swims and takes in food. Moving and feeding are jobs that a living thing must do.\nStep 3: So its one cell carries out all the jobs needed for life.\nWhy: A unicellular organism is a complete living thing. In a multicellular organism, different cells share the work.'),
  mc('s8-0740', L, 'MS-LS1-1', 'ut7cells', CEL, 'The class wants stronger evidence that ALL living things are made of cells. What should the students do next?',
    ['Observe samples from many more kinds of living things.', 'Observe the same piece of onion skin five more times.', 'Observe more grains of salt and grains of sugar.', 'Use a weaker microscope on the same four samples.'],
    'Step 1: Count how many different living things the class has tested so far.\nStep 2: The table shows only three: a plant, a person and a pond organism. A claim about ALL living things needs many more kinds, such as a mushroom, an insect and a leaf.\nStep 3: So the students should observe samples from many more kinds of living things.\nWhy: A broad claim needs broad evidence. Repeating one sample checks that observation, but it does not show the pattern holds for other living things.'),
  multi('s8-0741', L, 'MS-LS1-1', 'ut7cells', CEL, 'Select the TWO samples that came from multicellular organisms.',
    ['the onion skin', 'the cheek swab', 'the pond organism', 'the salt grain', 'the glass slide'], [0, 1],
    'Step 1: Use the meaning of multicellular from the passage: made of many cells.\nStep 2: The table shows many cells in the onion skin, which came from a plant, and many cells in the cheek swab, which came from a person. The pond organism is one cell, and the salt grain and the glass slide are not living.\nStep 3: The answers are the onion skin and the cheek swab.\nWhy: Plants and people are multicellular. A small sample from either one still shows many cells.'),
  drop('s8-0742', L, 'MS-LS1-1', 'ut7cells', CEL, 'Complete the sentences about cells.',
    '{0} is the smallest unit that can be called living. An organism made of one cell is {1}. An organism made of many cells is {2}.',
    [['A cell', 'A crystal', 'An organ'], ['multicellular', 'unicellular'], ['multicellular', 'unicellular']], ['A cell', 'unicellular', 'multicellular'],
    'Step 1: Find the two words the teacher explains in the passage.\nStep 2: The passage says an organism made of one cell is unicellular and an organism made of many cells is multicellular. The table shows that even the smallest living sample, the pond organism, is one whole cell.\nStep 3: The answers are A cell, unicellular and multicellular.\nWhy: "Uni" means one and "multi" means many. Both kinds of organisms are built from the same basic unit, the cell.'),

  // The Cell as a System (Utah 7.3.2)
  mc('s8-0743', L, 'MS-LS1-2', 'ut7parts', PRT, 'A plant cell is kept in the dark for a day, but it keeps releasing energy from its stored food. Which part of the cell does this job?',
    ['the mitochondria', 'the chloroplasts', 'the cell wall', 'the nucleus'],
    'Step 1: Find the part in the table whose job is to release energy from food.\nStep 2: The table shows that mitochondria release energy from food. Chloroplasts need sunlight to make sugar, so they cannot do their job in the dark.\nStep 3: The answer is the mitochondria.\nWhy: Making food and releasing energy from food are two different jobs, done by two different parts of a plant cell.'),
  mc('s8-0744', L, 'MS-LS1-2', 'ut7parts', PRT, 'A student sees a cell wall and chloroplasts in a cell under a microscope. What can the student conclude?',
    ['The cell is from a plant, because the table lists both parts in plant cells only.', 'The cell is from an animal, because animal cells need the most support.', 'The cell is not alive, because living cells never have stiff walls.', 'The cell has no nucleus, because the chloroplasts take its place.'],
    'Step 1: Read the "Found in" column for the cell wall and for chloroplasts.\nStep 2: The table shows that both parts are found in plant cells. The other three parts are found in plant and animal cells.\nStep 3: So the cell is from a plant, because the table lists both parts in plant cells only.\nWhy: The parts a cell has are clues to what the cell does. A cell that makes its own food needs chloroplasts.'),
  mc('s8-0745', L, 'MS-LS1-2', 'ut7parts', PRT, 'How do the chloroplasts and the mitochondria of a plant cell work together as parts of a system?',
    ['Chloroplasts make sugar, and mitochondria release energy from it.', 'Chloroplasts release energy, and mitochondria store the sunlight.', 'Both parts make sugar, so the cell has two supplies of food.', 'Both parts control what enters and leaves the plant cell.'],
    'Step 1: Read the Job column for chloroplasts and for mitochondria, and look for a link between them.\nStep 2: The table shows that chloroplasts use sunlight to make sugar and that mitochondria release energy from food. Sugar is food, so the output of one part is the input of the other.\nStep 3: So chloroplasts make sugar, and mitochondria release energy from it.\nWhy: In a system, the parts depend on one another. The cell can use the energy only after both parts have done their jobs.'),
  multi('s8-0746', L, 'MS-LS1-2', 'ut7parts', PRT, 'A poison damages the cell membrane of a cell. Select the TWO problems that would most likely follow.',
    ['Harmful substances could enter the cell more easily.', 'Needed materials could leak out of the cell.', 'The cell would begin to make sugar from sunlight.', 'The cell would grow a stiff wall like a plant cell.', 'The cell would release energy from food much faster.'], [0, 1],
    'Step 1: Find the job of the cell membrane in the table.\nStep 2: The table shows that the cell membrane controls what enters and leaves. If it is damaged, that control is lost in both directions.\nStep 3: The two problems are that harmful substances could enter more easily and that needed materials could leak out.\nWhy: When one part of a system fails, the whole system is affected. The other parts cannot work well if the wrong materials are inside the cell.'),
  drop('s8-0747', L, 'MS-LS1-2', 'ut7parts', PRT, 'Complete the model of the cell as a system.',
    'The {0} holds the instructions that direct the work of the cell. The {1} controls what enters and leaves. In a plant cell, the {2} gives stiff support.',
    [PART, PART, PART], ['nucleus', 'cell membrane', 'cell wall'],
    'Step 1: Match each job in the sentences to a row of the table.\nStep 2: The table shows that the nucleus holds the instructions, the cell membrane controls what enters and leaves, and the cell wall gives stiff support and protection.\nStep 3: The answers are nucleus, cell membrane and cell wall.\nWhy: The membrane and the wall are easy to mix up. The membrane is a gate found in every cell, and the wall is a stiff outer layer found in plant cells.'),

  // Built in Levels (Utah 7.3.3)
  mc('s8-0773', L, 'MS-LS1-3', 'ut7levels', LVL, 'Which list puts the levels in order from smallest to largest?',
    ['cell, tissue, organ, organ system, organism', 'tissue, cell, organ, organism, organ system', 'cell, organ, tissue, organ system, organism', 'organism, organ system, organ, tissue, cell'],
    'Step 1: Read the first column of the table from the top row to the bottom row.\nStep 2: The table shows the levels from smallest to largest: cell, tissue, organ, organ system and organism. Each one is made of parts from the row above it.\nStep 3: The answer is cell, tissue, organ, organ system, organism.\nWhy: Cells make up tissues, tissues make up organs, organs make up organ systems, and organ systems make up the whole organism.'),
  mc('s8-0774', L, 'MS-LS1-3', 'ut7levels', LVL, 'The heart is made of several kinds of tissue that work together to pump blood. Which level is the heart?',
    ['an organ', 'a cell', 'a tissue', 'an organ system'],
    'Step 1: Find the row of the table that describes several tissues working together.\nStep 2: The table shows that an organ is several tissues that work together. The passage also names the heart as one of the organs of the circulatory system.\nStep 3: The heart is an organ.\nWhy: One kind of tissue alone could not pump blood. An organ can do its job because different tissues work together.'),
  mc('s8-0775', L, 'MS-LS1-3', 'ut7levels', LVL, 'A disease damages the heart, and it pumps weakly. Why can this harm cells in every part of the body?',
    ['The circulatory system depends on the heart to move blood to the whole body.', 'The heart makes all of the new cells that the rest of the body needs.', 'The heart breaks down all of the food that the stomach takes in.', 'The cells of every part of the body are stored inside the heart.'],
    'Step 1: Find the body system that the heart belongs to and read what that system does.\nStep 2: The passage says the circulatory system moves blood through the whole body and that the heart is one of its organs. The table shows that an organ system is several organs that work together.\nStep 3: So the circulatory system depends on the heart to move blood to the whole body, and a weak heart affects every part.\nWhy: The levels depend on one another. When one organ fails, its organ system cannot do its job, and the cells that rely on that system are harmed.'),
  multi('s8-0776', L, 'MS-LS1-3', 'ut7levels', LVL, 'Select the TWO statements that describe a tissue.',
    ['It is made of similar cells.', 'Its cells do the same job together.', 'It is the smallest unit of life.', 'It is made of several organs.', 'It is a whole living thing.'], [0, 1],
    'Step 1: Find the row for tissue in the table and read the middle column.\nStep 2: The table shows that a tissue is a group of similar cells that do the same job. The smallest unit of life is a cell, several organs make an organ system, and a whole living thing is an organism.\nStep 3: The answers are that a tissue is made of similar cells and that its cells do the same job together.\nWhy: A tissue is the first level above the cell. Many cells working together can do more than any one cell can.'),
  drop('s8-0777', L, 'MS-LS1-3', 'ut7levels', LVL, 'Complete the sentences about the levels.',
    'The stomach is {0}. The stomach and the other organs that break down food form {1}. A group of similar cells that do the same job is {2}.',
    [LV, LV, LV], ['an organ', 'an organ system', 'a tissue'],
    'Step 1: Match each sentence to a row of the table.\nStep 2: The table shows the stomach as the example of an organ and the digestive system as the example of an organ system. It shows that a group of similar cells that do the same job is a tissue.\nStep 3: The answers are an organ, an organ system and a tissue.\nWhy: The name of a level tells how many kinds of parts are working together, from cells of one kind up to a whole body.'),

  // Seeds in the Dark (Utah 8.3.2)
  mc('s8-0748', L, 'MS-LS1-7', 'ut8seeds', RSP, 'Which statement best explains the change in container A?',
    ['The sprouting seeds broke down stored food and released carbon dioxide.', 'The sprouting seeds used light to make sugar and released oxygen.', 'The sprouting seeds soaked up carbon dioxide from the air around them.', 'The sensor in container A warmed up and gave readings that were too high.'],
    'Step 1: Read the column for container A in the table from the start to 2 hours.\nStep 2: The table shows carbon dioxide rising from 400 to 1,400 parts per million. The passage says cellular respiration breaks down sugar from food and rearranges the atoms into carbon dioxide and water.\nStep 3: So the sprouting seeds broke down stored food and released carbon dioxide.\nWhy: The containers were in the dark, so the seeds could not be making food. The carbon in the new carbon dioxide came from the food stored in the seeds.'),
  mc('s8-0749', L, 'MS-LS1-7', 'ut8seeds', RSP, 'What most likely happened to the amount of oxygen in container A during the two hours?',
    ['It went down, because the cells used oxygen to break down sugar.', 'It went up, because sprouting seeds give off oxygen in the dark.', 'It stayed the same, because seeds do not take in any gases.', 'It went up, because carbon dioxide turns into oxygen in the air.'],
    'Step 1: Reread the sentence in the passage that tells what cells use in cellular respiration.\nStep 2: The passage says cells break down sugar by using oxygen. The table shows that container A made a lot of carbon dioxide, so a lot of respiration took place in the sealed container.\nStep 3: So the oxygen went down, because the cells used oxygen to break down sugar.\nWhy: In cellular respiration, oxygen is used up as carbon dioxide is released. In a sealed container, one gas falls while the other rises.'),
  mc('s8-0750', L, 'MS-LS1-7', 'ut8seeds', RSP, 'Why did the students include container B in the investigation?',
    ['to compare sprouting seeds with seeds that are barely active', 'to give the sprouting seeds more room in which to grow', 'to make more carbon dioxide for the sensors to measure', 'to keep the temperature of container A from changing'],
    'Step 1: Find what is different between container A and container B, and what is the same.\nStep 2: The passage says both containers hold 50 grams of seeds in the dark at the same temperature. Only the kind of seed differs. The table shows that container B rose by only 20 parts per million.\nStep 3: So container B was included to compare sprouting seeds with seeds that are barely active.\nWhy: A comparison group shows that the large rise came from the active cells of the sprouting seeds and not from the container, the air or the sensor.'),
  multi('s8-0751', L, 'MS-LS1-7', 'ut8seeds', RSP, 'Select the TWO statements that describe what happens to matter and energy in cellular respiration.',
    ['Atoms from sugar and oxygen are rearranged into new molecules.', 'Energy is released that the cells can use to live and grow.', 'Atoms of carbon are destroyed as the stored food is used up.', 'Energy from light is stored in new molecules of sugar.', 'New atoms are made so that the seeds can grow larger.'], [0, 1],
    'Step 1: Reread the last paragraph of the passage and note what happens to the atoms and to the energy.\nStep 2: The passage says the atoms are rearranged into carbon dioxide and water, and energy is released for the cell to use. Atoms are never destroyed or made in a chemical reaction. Storing light energy in sugar is photosynthesis.\nStep 3: The answers are that atoms from sugar and oxygen are rearranged into new molecules, and that energy is released that the cells can use.\nWhy: Cellular respiration is a chemical reaction. The same atoms are present before and after, in different molecules.'),
  drop('s8-0752', L, 'MS-LS1-7', 'ut8seeds', RSP, 'Complete the model of cellular respiration.',
    'Cells take in sugar and {0}. The atoms are rearranged into {1} and water. The process releases {2}.',
    [GAS, GAS, ['energy', 'light', 'new atoms']], ['oxygen', 'carbon dioxide', 'energy'],
    'Step 1: Sort the substances in the passage into what goes in and what comes out.\nStep 2: The passage says cells break down sugar by using oxygen, and the atoms are rearranged into carbon dioxide and water while energy is released. The table shows the carbon dioxide building up in container A.\nStep 3: The answers are oxygen, carbon dioxide and energy.\nWhy: Food is fuel. Respiration is how the cells of plants, animals and other living things get usable energy from it.'),

  // Carbon in a Forest (Utah 8.3.3)
  mc('s8-0753', L, 'MS-LS2-3', 'ut8carbon', CRB, 'How does the wildfire change the movement of carbon in the forest right away?',
    ['Carbon stored in the wood moves quickly into the air.', 'Carbon in the air moves quickly into the burned wood.', 'Carbon in the wood is destroyed and leaves the cycle.', 'Carbon stops moving until the forest has grown back.'],
    'Step 1: Find the row for burning in the table.\nStep 2: The table shows that burning moves carbon from wood or fossil fuels to the air. A wildfire burns a great deal of wood in a short time.\nStep 3: So carbon stored in the wood moves quickly into the air.\nWhy: Fire does not destroy carbon atoms. It moves them from the trees into the air as carbon dioxide, much faster than decomposition would.'),
  mc('s8-0754', L, 'MS-LS2-3', 'ut8carbon', CRB, 'In the years after the fire, young trees grow quickly on the burned land. What happens to carbon as they grow?',
    ['The trees take carbon from the air and build it into wood and leaves.', 'The trees take carbon from sunlight and store it in their roots.', 'The trees give off more carbon than they take in while they grow.', 'The trees pull carbon out of rocks far below the forest floor.'],
    'Step 1: Find the process in the table that moves carbon into plants.\nStep 2: The table shows that photosynthesis moves carbon from the air to plants. A growing tree adds wood and leaves, which are made with that carbon.\nStep 3: So the trees take carbon from the air and build it into wood and leaves.\nWhy: Sunlight provides the energy for photosynthesis, but it has no carbon in it. The matter of a tree comes mostly from the air and from water.'),
  mc('s8-0755', L, 'MS-LS2-3', 'ut8carbon', CRB, 'A scientist wants to know whether the burned forest is taking in more carbon than it gives off. Which question would be most useful to ask?',
    ['How does the carbon the new trees take in compare with the carbon that decomposition releases?', 'How many kinds of birds lived in the forest in the summer before the wildfire began?', 'How tall was the tallest tree in the forest in the year before the wildfire burned it?', 'How many people visited the forest each summer in the years before the wildfire?'],
    'Step 1: Use the table to list the ways carbon enters the forest from the air and the ways it returns to the air.\nStep 2: The table shows that photosynthesis moves carbon from the air into plants, and that decomposition and respiration move carbon back to the air. After a fire, dead wood is left to decompose while new trees grow.\nStep 3: So the most useful question compares the carbon the new trees take in with the carbon that decomposition releases.\nWhy: To learn whether a forest gains or loses carbon, a scientist has to compare what comes in with what goes out.'),
  multi('s8-0756', L, 'MS-LS2-3', 'ut8carbon', CRB, 'Select the TWO processes by which living things and decomposers return carbon to the air.',
    ['respiration', 'decomposition', 'photosynthesis', 'eating', 'rainfall'], [0, 1],
    'Step 1: Look down the last column of the table for the rows that end at the air.\nStep 2: The table shows three rows that move carbon to the air: respiration, decomposition and burning. Living things carry out respiration, and decomposers carry out decomposition. Burning is not done by living things.\nStep 3: The answers are respiration and decomposition.\nWhy: Photosynthesis takes carbon out of the air, and respiration and decomposition put it back. Together they keep carbon cycling.'),
  drop('s8-0757', L, 'MS-LS2-3', 'ut8carbon', CRB, 'Complete the sentences about matter and energy in the forest.',
    'Energy enters the forest as {0}. When a deer eats plants, {1} atoms and stored energy pass to the deer. As carbon moves through the forest, its atoms are {2}.',
    [['heat from the soil', 'sunlight', 'wind'], ['carbon', 'light', 'wind'], ['destroyed', 'newly made', 'used again and again']], ['sunlight', 'carbon', 'used again and again'],
    'Step 1: Keep matter and energy apart as you read. Ask which blank is about energy and which blanks are about matter.\nStep 2: Plants use sunlight to make food. The table shows that eating moves carbon from plants to animals. The passage says carbon atoms move through a forest again and again.\nStep 3: The answers are sunlight, carbon, and used again and again.\nWhy: Matter cycles in an ecosystem, and energy flows through it. The same carbon atoms are reused, while new energy must keep arriving from the Sun.'),

  // A Warming Record (Utah 8.4.4)
  mc('s8-0758', E, 'MS-ESS3-5', 'ut8temp', TMP, 'Which pattern does the table show?',
    ['Carbon dioxide rose slowly at first and much faster after 1958.', 'Carbon dioxide rose quickly at first and then stopped rising.', 'Carbon dioxide fell from 1750 to 1958 and then rose again.', 'Carbon dioxide stayed the same for the whole record.'],
    'Step 1: Find the change in carbon dioxide between each pair of rows, and the number of years between them.\nStep 2: The table shows a rise of about 35 parts per million in the 208 years from about 1750 to 1958. It shows a rise of about 88 parts per million in the 58 years from 1958 to 2016.\nStep 3: So carbon dioxide rose slowly at first and much faster after 1958.\nWhy: A rate compares a change with the time it took. The later rise was larger and took far fewer years.'),
  mc('s8-0759', E, 'MS-ESS3-5', 'ut8temp', TMP, 'Which evidence best supports the claim that the Sun is NOT the main cause of the warming since 1975?',
    ['Energy from the Sun showed no real net change while Earth kept warming.', 'The Sun is the source of nearly all of the energy that reaches Earth.', 'Carbon dioxide in the air was about 280 parts per million around 1750.', 'Volcanoes add some carbon dioxide to the air of Earth every year.'],
    'Step 1: Find what the passage says about the Sun, and compare the dates with the dates of the warming.\nStep 2: The passage says the energy from the Sun has shown no real net change since the late 1970s. It also says about two-thirds of the warming has happened since 1975.\nStep 3: So the best evidence is that energy from the Sun showed no real net change while Earth kept warming.\nWhy: A factor that stays the same cannot explain a change. To cause the warming, the energy from the Sun would have had to rise.'),
  mc('s8-0760', E, 'MS-ESS3-5', 'ut8temp', TMP, 'According to the passage, which human activity is the main source of the added carbon dioxide?',
    ['burning fossil fuels such as coal and oil', 'planting new forests on empty land', 'using wind and sunlight to make electricity', 'pumping groundwater to water crops'],
    'Step 1: Find the sentence in the first paragraph that tells how people add carbon dioxide to the air.\nStep 2: The passage says people add carbon dioxide mainly by burning fossil fuels such as coal and oil. The table shows the amount in the air rising from about 280 to about 403 parts per million.\nStep 3: The answer is burning fossil fuels such as coal and oil.\nWhy: Fossil fuels hold carbon that was stored underground for millions of years. Burning them moves that carbon into the air in a short time.'),
  multi('s8-0761', E, 'MS-ESS3-5', 'ut8temp', TMP, 'Select the TWO statements that the passage and the table support.',
    ['Most of the warming since 1880 has happened since 1975.', 'People add far more carbon dioxide each year than volcanoes do.', 'Carbon dioxide in the air was higher in 1750 than in 1958.', 'The Sun has grown much brighter since the late 1970s.', 'Earth has cooled by about 1 degree Celsius since 1880.'], [0, 1],
    'Step 1: Check each statement against a number in the passage or the table.\nStep 2: The passage says about two-thirds of the warming has happened since 1975, and that people add about 135 times as much carbon dioxide as volcanoes each year. The table shows carbon dioxide lower in 1750 (about 280) than in 1958 (about 315).\nStep 3: The answers are that most of the warming has happened since 1975 and that people add far more carbon dioxide each year than volcanoes do.\nWhy: Scientists test natural and human factors against the same record. Only the factor that changed along with the temperature can explain the rise.'),
  drop('s8-0762', E, 'MS-ESS3-5', 'ut8temp', TMP, 'Complete the sentences about the record.',
    'From 1958 to 2016, carbon dioxide rose by about {0} parts per million. Over the same years, the average temperature of Earth {1}. More greenhouse gas in the air traps {2} heat.',
    [['35', '88', '123'], ['fell', 'rose', 'stayed the same'], ['less', 'more']], ['88', 'rose', 'more'],
    'Step 1: Subtract the value for 1958 from the value for 2016 in the table.\nStep 2: The table shows about 403 and about 315, and 403 minus 315 is 88. The passage says most of the warming has happened since 1975, so the temperature rose over those years. It also says carbon dioxide traps heat.\nStep 3: The answers are 88, rose and more.\nWhy: When two measurements rise together and scientists know how one affects the other, the data support a cause and effect explanation.'),

  // Watching a Volcano (Utah 8.4.5)
  mc('s8-0763', E, 'MS-ESS3-2', 'ut8hazard', HAZ, 'What do the records in the table suggest?',
    ['Melted rock may be rising, so an eruption is becoming more likely.', 'The volcano is cooling, so an eruption is becoming less likely.', 'The instruments are broken, because the numbers keep changing.', 'A large earthquake on a distant fault will strike in week 5.'],
    'Step 1: Read each column of the table from week 1 to week 4 and look for a trend.\nStep 2: The table shows small earthquakes rising from 5 to 240 a week and the ground rising from 0 to 9 centimeters. The passage says rising melted rock often causes more small earthquakes and swelling ground.\nStep 3: So melted rock may be rising, and an eruption is becoming more likely.\nWhy: A forecast is built from patterns in data. It tells what is likely, not exactly what will happen or when.'),
  mc('s8-0764', E, 'MS-ESS3-2', 'ut8hazard', HAZ, 'Why can scientists often warn people before a volcano erupts, but not before a large earthquake?',
    ['Volcanoes often give signs for days or weeks, but large earthquakes give no clear signs.', 'Volcanoes erupt on a fixed schedule, but earthquakes happen at random times of day.', 'Volcanoes are found in only one country, but earthquakes can happen in every country.', 'Earthquakes cannot be measured with tools, but eruptions can be measured with tools.'],
    'Step 1: Compare what the passage says scientists can measure before each kind of event.\nStep 2: The table shows four weeks of growing signs at the volcano. The passage says no one can predict the day or the time of a large earthquake, and that an early warning comes only after the earthquake has started.\nStep 3: So volcanoes often give signs for days or weeks, but large earthquakes give no clear signs.\nWhy: Some natural hazards can be forecast from signs that come first. Others strike with little or no warning, so people prepare for them in advance.'),
  mc('s8-0765', E, 'MS-ESS3-2', 'ut8hazard', HAZ, 'An earthquake early warning system sends an alert to phones a few seconds before strong shaking arrives in a city. How is this possible?',
    ['Sensors detect the earthquake after it starts, and the alert outruns the shaking.', 'Scientists predict the exact day of the earthquake a week ahead of time.', 'Animals near the fault send a signal before the earthquake has begun.', 'Satellites see the ground crack open before the earthquake has started.'],
    'Step 1: Find the sentence in the passage about earthquake early warning systems.\nStep 2: The passage says the system sends its alert only after an earthquake has started. Shaking takes time to travel from the fault to a distant city, and an electronic alert travels much faster.\nStep 3: So sensors detect the earthquake after it starts, and the alert outruns the shaking.\nWhy: Early warning is a technology that reduces harm without predicting anything. A few seconds can be enough to slow a train or take cover.'),
  multi('s8-0766', E, 'MS-ESS3-2', 'ut8hazard', HAZ, 'Select the TWO kinds of data that would best help scientists map where future earthquakes are likely.',
    ['maps of where past earthquakes have happened', 'maps of faults and the edges of plates', 'records of the rainfall during the last year', 'the phase of the Moon on each night', 'the heights of the tallest buildings'], [0, 1],
    'Step 1: Ask which data are about the places where earthquakes start.\nStep 2: The passage says scientists can map where earthquakes are likely over many years. Earthquakes happen along faults, and scientists use the record of past earthquakes to estimate where future ones are likely.\nStep 3: The answers are maps of where past earthquakes have happened and maps of faults and the edges of plates.\nWhy: Natural hazards follow patterns in place. Those patterns let people decide where stronger buildings are needed, even without knowing when shaking will come.'),
  drop('s8-0767', E, 'MS-ESS3-2', 'ut8hazard', HAZ, 'Complete the sentences about the records.',
    'From week 1 to week 4, the number of small earthquakes {0} and the ground {1}. These changes match signs seen before past eruptions, so officials should {2}.',
    [['decreased', 'increased', 'stayed the same'], ['rose', 'sank', 'stayed level'], ['ignore the records', 'prepare people to leave', 'stop measuring']], ['increased', 'rose', 'prepare people to leave'],
    'Step 1: Compare the first row and the last row of the table.\nStep 2: The table shows 5 small earthquakes in week 1 and 240 in week 4, and a ground rise of 0 centimeters in week 1 and 9 centimeters in week 4. The passage says scientists compare such records with past eruptions to forecast what may happen.\nStep 3: The answers are increased, rose and prepare people to leave.\nWhy: Monitoring data are useful only if people act on them. A forecast gives communities time to get ready.'),

  // Watering the School Garden (Utah 8.4.3)
  mc('s8-0768', E, 'MS-ESS3-3', 'ut8drip', WTR, 'How much less water did the bed with drip lines use than the bed with the sprinkler?',
    ['360 liters less, which is 40 percent less', '360 liters less, which is 60 percent less', '540 liters less, which is 40 percent less', '540 liters less, which is 60 percent less'],
    'Step 1: Subtract the water used by the drip lines from the water used by the sprinkler. Then compare the difference with the sprinkler amount.\nStep 2: The table shows 900 liters and 540 liters. 900 minus 540 is 360 liters. 360 out of 900 is 360 divided by 900, which is 0.40.\nStep 3: The drip lines used 360 liters less, which is 40 percent less.\nWhy: A percent compares the savings with the starting amount. The drip bed used 60 percent of the water, so it saved 40 percent.'),
  mc('s8-0769', E, 'MS-ESS3-3', 'ut8drip', WTR, 'Which statement best explains why the bed with drip lines used less water?',
    ['Less water was lost to the air and to the bare paths.', 'The plants in that bed were a kind that needs no water.', 'That bed received more rain than the other bed did.', 'The plants in that bed grew less and so needed less.'],
    'Step 1: Reread how each watering method delivers its water.\nStep 2: The passage says the sprinkler sprays water into the air and some lands on the paths, while drip lines release water slowly onto the soil next to the roots. The table shows the same harvest from both beds, so the plants did not grow less.\nStep 3: So less water was lost to the air and to the bare paths.\nWhy: Water that evaporates or lands where no roots are does not help the plants. Delivering water where it is needed cuts waste.'),
  mc('s8-0770', E, 'MS-ESS3-3', 'ut8drip', WTR, 'Why did the students measure the harvest as well as the water?',
    ['to check that saving water did not reduce the food grown', 'to find out which bed had the more fertile soil', 'to prove that a sprinkler always grows more food', 'to make the water meters give more exact readings'],
    'Step 1: Think about what a good solution to the water problem must still do.\nStep 2: The garden exists to grow vegetables. The table shows 12 kilograms from each bed, so the bed that used less water grew just as much food.\nStep 3: So the harvest was measured to check that saving water did not reduce the food grown.\nWhy: A design is judged against all of its goals. A method that saves water but grows little food would not solve the problem.'),
  multi('s8-0771', E, 'MS-ESS3-3', 'ut8drip', WTR, 'The school wants to keep monitoring its water use. Select the TWO tools that would give useful data.',
    ['a water meter on the pipe to each bed', 'a soil moisture sensor in each bed', 'a compass placed beside each bed', 'a telescope aimed at the garden', 'a scale for weighing the garden tools'], [0, 1],
    'Step 1: Ask what each tool measures and whether that measurement is about water.\nStep 2: The passage says a water meter on each pipe records the water used. A soil moisture sensor shows how much water is in the soil, so the students know when the plants really need more.\nStep 3: The answers are a water meter on the pipe to each bed and a soil moisture sensor in each bed.\nWhy: Monitoring means measuring the same thing over time. Data on water going in and water in the soil show where water is being wasted.'),
  drop('s8-0772', E, 'MS-ESS3-3', 'ut8drip', WTR, 'Complete the sentences about the test.',
    'In a dry region, fresh water is a {0} resource. The records are evidence that drip lines {1} the amount of water used. To be more sure, the students should {2}.',
    [['limited', 'limitless'], ['did not change', 'increased', 'reduced'], ['repeat the test in more beds', 'stop keeping records', 'water only one bed']], ['limited', 'reduced', 'repeat the test in more beds'],
    'Step 1: Compare the two rows of the table, then think about how many beds were tested.\nStep 2: The passage says fresh water is limited in the region. The table shows 540 liters for the drip lines and 900 liters for the sprinkler. Only one bed was tested with each method.\nStep 3: The answers are limited, reduced, and repeat the test in more beds.\nWhy: One test can be affected by chance, such as better soil in one bed. Repeating a test makes the evidence stronger.')
];
for (const it of NEW) B.items.push(it);
}
