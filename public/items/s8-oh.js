/* Grade 8 science, Ohio supplement: six questions on Earth's interior and seismic waves (Ohio content statement 8.ESS.1)
   and ten more two-part questions worth 2 points on Ohio's other grade 8 Earth and life science statements.

   WHY: Ohio's Grade 8 Science test follows Ohio's Learning Standards for Science (2018), grade 8 only. Statement 8.ESS.1
   says "The composition and properties of Earth's interior are identified by the behavior of seismic waves." The bank
   had questions on plate motion, landforms and the rock record (8.ESS.2 to 8.ESS.4) but none on how seismic waves show
   what is inside Earth. Four questions are worth 1 point, and two two-part questions are worth 2 points, the form Ohio's
   practice test uses often (read for question types only). Every question and table is Owlmark's own, and the station
   times are made up for practice.

   The code is Ohio's content statement code. The flags nat and oh keep these questions on Ohio's test and in topic
   practice. This file loads after OWL_SCI.finish('S8') has run, so the answer positions below are final.

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - U.S. Geological Survey, The Interior of the Earth (the crust is the thinnest layer, about 5 kilometers thick under
     the ocean and 25 to 60 kilometers under continents, about 1% of Earth's volume; the mantle is solid and about 84%
     of Earth's volume; the outer core is liquid and mostly iron; the inner core is solid and mostly iron; knowledge of
     the interior comes mainly from the paths and speeds of earthquake waves; P waves pass through the mantle and core
     and slow sharply in the outer core; S waves do not travel through the outer core; the deepest hole drilled is
     about 12 kilometers) https://pubs.usgs.gov/gip/interior/
   - U.S. Geological Survey, Seismographs: Keeping Track of Earthquakes (P waves are faster and arrive first; S waves
     travel at a bit more than half their speed; the time between the P and S arrivals gives the distance to the
     earthquake; records from several stations locate it)
     https://www.usgs.gov/programs/earthquake-hazards/seismographs-keeping-track-earthquakes
   - U.S. Geological Survey, This Dynamic Earth, Understanding plate motions (plates move apart at the Mid-Atlantic Ridge
     at about 2.5 centimeters a year, or 25 kilometers in a million years, and new crust forms there; off Peru and Chile
     the Nazca Plate sinks under the South American Plate, which lifts the Andes, and strong earthquakes are common;
     trenches are made by subduction; plates slide past each other at the San Andreas fault)
     https://pubs.usgs.gov/gip/dynamic/understanding.html
   - OpenStax, Concepts of Biology, 18.1 How Animals Reproduce (asexual offspring are genetically identical to the
     parent; one individual can make many offspring quickly; budding; sexual reproduction mixes the genes of two
     individuals, and the variety may help offspring survive in a changing environment)
     https://openstax.org/books/concepts-biology/pages/18-1-how-animals-reproduce
   - OpenStax, Concepts of Biology, 8.1 Mendel's Experiments (violet is dominant over white in pea flowers; the first
     generation was all violet; the second generation had 705 violet and 224 white plants, about 3 to 1)
     https://openstax.org/books/concepts-biology/pages/8-1-mendels-experiments
   - OpenStax, Concepts of Biology, 11.3 Evidence of Evolution (the limbs of humans, whales and birds share one layout
     of bones, called homologous structures; pelvic traces in whales are vestigial structures)
     https://openstax.org/books/concepts-biology/pages/11-3-evidence-of-evolution
   The island areas, rock layers and population counts in the tables are made up for practice. */
{
const { two } = window.OWL_SCI;
const B = window.OWL_BANK.S8, E = 'es', L = 'ls', C = '8.ESS.1';
const base = id => ({ id, cat: E, align: { 'FL-BEST': C, TEKS: C } });
const tbl = (h, rows, title) => ({ fig: { k: 'tbl', h, rows, ...(title ? { title } : {}) } });
const NEW = [
  { ...base('s8-0598'), type: 'mc', diff: 2, answer: 0,
    stem: 'The deepest hole people have drilled goes down about 12 kilometers, but Earth\'s center is thousands of kilometers down. What is the main evidence scientists use to describe the layers deep inside Earth?',
    choices: ['The paths and speeds of earthquake waves that travel through Earth', 'Samples of rock that were collected from the center of Earth', 'Photographs of the inside of Earth taken from satellites', 'Lava from volcanoes, which rises straight from the inner core'],
    why: 'Step 1: Rule out anything that would need people or machines to reach the deep layers.\nStep 2: No drill has gone deeper than about 12 kilometers, so nobody has samples or pictures from the deep interior.\nStep 3: Earthquake waves do travel all the way through Earth. They change speed and direction when the material changes. So the main evidence is the paths and speeds of earthquake waves that travel through Earth.\nWhy: Seismic waves act like a scan of the planet. Where they speed up, slow down, bend or stop tells scientists what each layer is like.' },
  { ...base('s8-0599'), type: 'mc', diff: 2, answer: 0, ...tbl(['Layer', 'P waves', 'S waves'], [['Mantle', 'pass through', 'pass through'], ['Outer core', 'pass through, but slow down sharply', 'do not pass through']], 'Seismic waves in two layers'),
    stem: 'The table shows how two kinds of seismic waves behave in two of Earth\'s layers. What do the data show about the outer core?',
    choices: ['It is liquid, because S waves do not pass through it.', 'It is solid, because P waves pass through it.', 'It is empty space, because no waves pass through it.', 'It is the same as the mantle, because both carry P waves.'],
    why: 'Step 1: Find the row of the table for the outer core. Compare it with the row for the mantle.\nStep 2: The table shows that both kinds of waves pass through the mantle. In the outer core, P waves slow down sharply and S waves do not pass through at all.\nStep 3: S waves travel through solids but not through liquids. They stop at the outer core. So the answer is that it is liquid, because S waves do not pass through it.\nWhy: Different materials carry seismic waves differently. That is how scientists found a liquid layer that no one has ever seen.' },
  { ...base('s8-0600'), type: 'drop', diff: 2,
    stem: 'Complete the description of Earth\'s layers.',
    text: 'The outer layer of Earth, the {0}, is the thinnest layer. The {1} makes up most of the volume of Earth. The outer core is {2}, and the inner core is {3}.',
    opts: [['crust', 'inner core', 'mantle'], ['crust', 'inner core', 'mantle'], ['liquid', 'solid'], ['liquid', 'solid']], answer: ['crust', 'mantle', 'liquid', 'solid'],
    why: 'Step 1: Picture Earth cut in half. Name the layers from the outside to the center.\nStep 2: The crust is the thin outer layer, only about 5 to 60 kilometers thick. Below it is the mantle, which makes up about 84 percent of the volume of Earth.\nStep 3: The core is mostly iron. Its outer part is liquid and its inner part is solid. So the answers are crust, mantle, liquid and solid.\nWhy: Earth has layers that differ in what they are made of and in whether they are solid or liquid. Seismic waves are the evidence for each one.' },
  { ...base('s8-0601'), type: 'multi', diff: 2, answer: [0, 2],
    stem: 'Select the TWO statements about seismic waves that are correct.',
    choices: ['P waves travel faster than S waves and reach a station first.', 'S waves travel easily through the liquid outer core.', 'The time between the P waves and the S waves tells how far away an earthquake was.', 'Seismic waves travel only along the surface of Earth.', 'P waves cannot travel through solid rock.'],
    why: 'Step 1: Recall the two kinds of waves that travel through the inside of Earth and how they differ.\nStep 2: P waves travel faster than S waves and reach a station first. S waves move at a bit more than half that speed.\nStep 3: Because the two kinds start together and move at different speeds, the time between the P waves and the S waves tells how far away an earthquake was. The other statements are wrong: S waves do not pass through the liquid outer core, seismic waves travel through the inside of Earth, and P waves do travel through solid rock.\nWhy: Seismic waves carry information about both the earthquake and the material they pass through.' },
  two('s8-0602', E, C,
    ['Three stations record the same earthquake. The table shows the time between the arrival of the P waves and the arrival of the S waves at each station. Which station is farthest from the earthquake?',
      ['Station A', 'Station B', 'Station C', 'All three are the same distance away.'], 2],
    ['Which statement explains the answer to Part A?',
      ['S waves are stronger than P waves, so they last longer far away.', 'P waves travel faster than S waves, so the P waves get farther ahead as the distance grows.', 'P waves slow down and stop before they reach the farthest station.', 'S waves travel faster than P waves, so they arrive first at near stations.'], 1],
    'Step 1: Think of two runners who start together, one faster than the other. The longer the race, the bigger the gap between them at the finish.\nStep 2: P waves and S waves leave the earthquake at the same moment, and the P waves are faster. The table shows the biggest gap, 70 seconds, at Station C. So the answer to Part A is Station C.\nStep 3: The answer to Part B is that P waves travel faster than S waves, so the P waves get farther ahead as the distance grows.\nWhy: Scientists turn the gap between the two arrivals into a distance. With the distances from several stations, they can find where the earthquake happened.',
    { points: 2, diff: 3, ...tbl(['Station', 'Time between P waves and S waves'], [['A', '20 seconds'], ['B', '45 seconds'], ['C', '70 seconds']], 'One earthquake, three stations') }),
  two('s8-0603', E, C,
    ['The table describes the four main layers of Earth. A station on the far side of Earth from an earthquake records P waves but no S waves. Which layer stopped the S waves?',
      ['Crust', 'Mantle', 'Outer core', 'Inner core'], 2],
    ['Which property of that layer explains why the S waves stopped?',
      ['It is the thinnest of the four layers.', 'It is liquid, and S waves do not travel through liquids.', 'It is made of the lightest rock in Earth.', 'It is the layer that is closest to the surface.'], 1],
    'Step 1: S waves can travel through solids only. Read the table and look for a layer that is not solid.\nStep 2: The table shows that the crust, the mantle and the inner core are solid. The outer core is liquid. Waves going to the far side of Earth have to cross the core. So the answer to Part A is the outer core.\nStep 3: The answer to Part B is that it is liquid, and S waves do not travel through liquids. P waves can cross a liquid, which is why the station still records them.\nWhy: The places on Earth where S waves never arrive after a big earthquake are the evidence that the outer core is liquid.',
    { points: 2, diff: 3, ...tbl(['Layer', 'What it is like'], [['Crust', 'solid rock, 5 to 60 kilometers thick'], ['Mantle', 'solid rock, about 84% of Earth\'s volume'], ['Outer core', 'liquid, mostly iron'], ['Inner core', 'solid, mostly iron']], 'Layers of Earth') }),
  two('s8-0604', E, '8.ESS.2',
    ['The table lists three places where tectonic plates meet. At which place is new crust forming?',
      ['The Andes', 'The San Andreas Fault', 'The Mid-Atlantic Ridge', 'New crust forms at all three places.'], 2],
    ['The plates at the Mid-Atlantic Ridge move apart about 2.5 centimeters each year. At that rate, about how much wider does the ocean floor there become in 1 million years?',
      ['About 25 kilometers', 'About 2.5 kilometers', 'About 250 meters', 'About 2,500 kilometers'], 0],
    'Step 1: New crust can form only where there is a gap for melted rock to rise into. Look in the table for plates that move apart.\nStep 2: The table shows that plates move apart at the Mid-Atlantic Ridge. Melted rock rises there and hardens into new crust. So the answer to Part A is the Mid-Atlantic Ridge.\nStep 3: Multiply the rate by the time: 2.5 centimeters each year × 1,000,000 years = 2,500,000 centimeters. That is 25,000 meters, or about 25 kilometers, which is the answer to Part B.\nWhy: Plates move only a few centimeters a year, about as fast as fingernails grow. Over millions of years that slow motion opens oceans and builds mountain ranges.',
    { points: 2, diff: 3, ...tbl(['Place', 'How the plates move'], [['Mid-Atlantic Ridge', 'apart'], ['The Andes', 'toward each other'], ['San Andreas Fault', 'sideways past each other']], 'Three plate boundaries') }),
  two('s8-0605', E, '8.ESS.2',
    ['The table describes the west coast of South America. Which plate motion best explains all three features?',
      ['Two plates slide sideways past each other.', 'Two plates move apart, and new crust forms between them.', 'One plate stays still while the ocean wears the coast away.', 'An ocean plate sinks beneath a continental plate.'], 3],
    ['Which feature in the table is evidence that this motion is still happening today?',
      ['The trench is very deep.', 'Strong earthquakes are common there.', 'The mountains are very high.', 'The coast is next to an ocean.'], 1],
    'Step 1: Think about each kind of plate boundary. Which one makes a deep trench in the sea floor and mountains on land next to it?\nStep 2: The table shows a deep ocean trench just off the coast and a high mountain range along it. A trench forms where one plate bends and sinks under another, and the edge of the upper plate is pushed up into mountains. So the answer to Part A is that an ocean plate sinks beneath a continental plate.\nStep 3: A trench and mountains take millions of years to form, so they show what happened in the past. Earthquakes happen when plates move now. The answer to Part B is that strong earthquakes are common there.\nWhy: Trenches, mountain ranges, earthquakes and volcanoes are not spread evenly over Earth. They line up along the edges of plates, which is strong evidence for plate tectonics.',
    { points: 2, diff: 3, ...tbl(['Where', 'What is found there'], [['Sea floor off the coast', 'a deep ocean trench'], ['Land along the coast', 'the Andes, a high mountain range'], ['The whole region', 'strong earthquakes']], 'West coast of South America') }),
  two('s8-0606', E, '8.ESS.3',
    ['A volcano on the sea floor erupted until its top rose above the water as a new island. Then the eruptions stopped. The table shows the area of the island after that. Which kind of process made the island?',
      ['A destructive process, because eruptions wear land away', 'A constructive process, because waves carried sand to the island', 'A constructive process, because lava built up new land', 'A destructive process, because the sea floor sank'], 2],
    ['Which statement best explains the data in the table?',
      ['Waves and rain are wearing the island away, which is a destructive process.', 'New eruptions are adding lava, which is a constructive process.', 'The island is growing as the sea level falls.', 'The island is being lifted by plates that push together.'], 0],
    'Step 1: A constructive process builds land up. A destructive process wears land down. Decide which one an eruption is.\nStep 2: Lava from the volcano cooled into rock and piled up until it rose above the sea. So the answer to Part A is a constructive process, because lava built up new land.\nStep 3: The table shows the area falling from 3.0 to 2.6 to 2.3 square kilometers after the eruptions stopped. Nothing is adding rock, and the island is getting smaller. So the answer to Part B is that waves and rain are wearing the island away, which is a destructive process.\nWhy: Earth\'s surface is always being built up and worn down at the same time. The shape of the land we see depends on which kind of process is winning.',
    { points: 2, diff: 3, ...tbl(['Years after the eruptions stopped', 'Area of the island'], [['0', '3.0 square kilometers'], ['10', '2.6 square kilometers'], ['20', '2.3 square kilometers']], 'A new volcanic island') }),
  two('s8-0607', E, '8.ESS.4',
    ['The table shows three rock layers in a cliff. The layers have not been folded or turned over. Which layer is the oldest?',
      ['Layer 1', 'Layer 2', 'Layer 3', 'All three layers are the same age.'], 2],
    ['What do the fossils show about how this place changed over time?',
      ['It was dry land first and was later covered by a sea.', 'It was covered by a sea first and later became land.', 'It has always been covered by a sea.', 'It has always been dry land.'], 1],
    'Step 1: Think about how layers of sediment pile up. Which layer has to be laid down first?\nStep 2: Each new layer settles on top of the ones already there. In layers that have not been disturbed, the bottom layer is the oldest. The table shows that Layer 3 is at the bottom. So the answer to Part A is Layer 3.\nStep 3: Read the fossils from the bottom of the table to the top. The table shows corals and shells in Layer 3, fish in Layer 2 and leaves of land plants in Layer 1. Corals and fish live in water. So the answer to Part B is that it was covered by a sea first and later became land.\nWhy: Rock layers are like pages of a history book that start at the bottom. The order of the layers gives the order of events, and the fossils show what lived there at each time.',
    { points: 2, diff: 3, ...tbl(['Layer', 'Rock', 'Fossils'], [['1 (top)', 'sandstone', 'leaves of land plants'], ['2', 'shale', 'fish'], ['3 (bottom)', 'limestone', 'corals and shells']], 'Rock layers in a cliff') }),
  two('s8-0608', L, '8.LS.2',
    ['The table compares two populations of small pond animals. Which statement about the offspring is correct?',
      ['The offspring in Population 1 are genetically identical to their parent.', 'The offspring in Population 2 are genetically identical to one parent.', 'The offspring in both populations have a mix of genes from two parents.', 'The offspring in Population 1 have more genetic variation than those in Population 2.'], 0],
    ['A new disease enters the pond. Which population is more likely to have some individuals that survive, and why?',
      ['Population 1, because its individuals are all the same', 'Population 1, because it has only one parent', 'Population 2, because its offspring are produced more slowly', 'Population 2, because its individuals differ from one another'], 3],
    'Step 1: Count the parents in each row of the table. An offspring can get genes only from its parents.\nStep 2: The table shows that Population 1 reproduces by budding, with one parent. All of the genes come from that one parent. So the answer to Part A is that the offspring in Population 1 are genetically identical to their parent.\nStep 3: If every individual is the same, a disease that can kill one can kill them all. In Population 2, the genes of two parents are mixed, so the individuals are different. The answer to Part B is Population 2, because its individuals differ from one another.\nWhy: Sexual reproduction makes offspring with genetic variation. Variation gives a population a better chance that some members survive when the environment changes.',
    { points: 2, diff: 3, ...tbl(['Population', 'How it reproduces'], [['1', 'budding: asexual, one parent'], ['2', 'eggs and sperm: sexual, two parents']], 'Two populations in a pond') }),
  two('s8-0609', L, '8.LS.2',
    ['Two populations of small animals each start with 10 individuals in tanks with plenty of food. Population A reproduces asexually. Population B reproduces sexually. The table shows the counts. Which population grew faster?',
      ['Population B', 'Population A', 'Both grew at the same rate.', 'Neither population grew.'], 1],
    ['Which statement best explains the difference?',
      ['In Population A, the offspring have more genetic variation.', 'In Population B, each individual can produce offspring without a mate.', 'In Population A, every individual can produce offspring, and no mate is needed.', 'In Population B, the offspring are identical to their parents.'], 2],
    'Step 1: Both populations start with 10. Compare the counts in the last row of the table.\nStep 2: The table shows that after 4 weeks Population A has 160 individuals and Population B has 40. So the answer to Part A is Population A.\nStep 3: In asexual reproduction, one individual makes offspring by itself. In sexual reproduction, two parents are needed. The answer to Part B is that in Population A, every individual can produce offspring, and no mate is needed.\nWhy: Each way of reproducing has an advantage. Asexual reproduction can make many offspring quickly. Sexual reproduction is slower, but it makes offspring that differ from one another.',
    { points: 2, diff: 3, ...tbl(['Week', 'A', 'B'], [['0', '10', '10'], ['2', '40', '20'], ['4', '160', '40']], 'Individuals in Population A and Population B') }),
  two('s8-0610', L, '8.LS.3',
    ['In pea plants, the allele for violet flowers (V) is dominant, and the allele for white flowers (v) is recessive. The Punnett square shows a cross between two violet-flowered plants that are both Vv. What fraction of the offspring is expected to have white flowers?',
      ['0 out of 4', '1 out of 4', '2 out of 4', '3 out of 4'], 1],
    ['How can two violet-flowered parents have an offspring with white flowers?',
      ['White flowers appear when a plant gets too little sunlight.', 'The offspring made a new allele that neither parent had.', 'One parent passed on two alleles, and the other parent passed on none.', 'Each parent carries a hidden v allele, and the offspring received a v from both.'], 3],
    'Step 1: A plant has white flowers only when it has no dominant V allele. Look in the Punnett square for the box with two small letters.\nStep 2: The Punnett square shows four boxes: VV, Vv, Vv and vv. Only vv has white flowers. So the answer to Part A is 1 out of 4.\nStep 3: Both parents are Vv. They look violet because V is dominant, but each one also carries a v. The answer to Part B is that each parent carries a hidden v allele, and the offspring received a v from both.\nWhy: An offspring gets one allele for each gene from each parent. A recessive trait can stay hidden for a generation and show up again when two recessive alleles come together.',
    { points: 2, diff: 3, ...tbl(['', 'V', 'v'], [['V', 'VV', 'Vv'], ['v', 'Vv', 'vv']], 'Punnett square: Vv × Vv') }),
  two('s8-0611', L, '8.LS.3',
    ['Gregor Mendel crossed pea plants that always had violet flowers with pea plants that always had white flowers. The table shows his results for the next two generations. Which trait is dominant?',
      ['White, because it shows up again in the second generation', 'Both, because each trait shows up in some plants', 'Violet, because every plant in the first generation had violet flowers', 'Neither, because the two colors blended'], 2],
    ['About what fraction of the second generation had white flowers?',
      ['About one fourth', 'About one half', 'About three fourths', 'About one tenth'], 0],
    'Step 1: Every plant in the first generation had one violet parent and one white parent. Look at which color they showed.\nStep 2: The table shows that all of the first generation had violet flowers. The violet allele hid the white one. So the answer to Part A is violet, because every plant in the first generation had violet flowers.\nStep 3: The table shows 705 violet and 224 white in the second generation, which is 929 plants in all. 224 ÷ 929 is about 0.24. So the answer to Part B is about one fourth.\nWhy: The white trait did not vanish. It was carried, hidden, by the first generation and showed up again in about 1 of every 4 of their offspring. That 3 to 1 pattern is the mark of a dominant and a recessive allele.',
    { points: 2, diff: 3, ...tbl(['Generation', 'Violet flowers', 'White flowers'], [['First', 'all plants', 'none'], ['Second', '705 plants', '224 plants']], 'Mendel\'s pea plants') }),
  two('s8-0612', L, '8.LS.1',
    ['The table describes the bones in the front limbs of three animals. The limbs are used in very different ways: an arm for lifting, a flipper for swimming and a wing for flying. What do the data show?',
      ['Limbs that do different jobs have completely different bones.', 'The three limbs have the same pattern of bones even though they do different jobs.', 'Only animals that live on land have bones in their limbs.', 'The flipper has more kinds of bones than the arm or the wing.'], 1],
    ['Which statement is the best scientific explanation for this pattern?',
      ['The three animals live in the same environment.', 'The three animals eat the same kinds of food.', 'Each animal grew the bones it needed during its own lifetime.', 'The three animals descended from a common ancestor that had this pattern of bones.'], 3],
    'Step 1: Read the second column of the table for all three limbs. Are the patterns different or the same?\nStep 2: The table shows one upper bone, then two lower bones, then many small bones in every limb. So the answer to Part A is that the three limbs have the same pattern of bones even though they do different jobs.\nStep 3: A flipper and a wing could be built in many ways. Sharing one pattern makes sense if it was inherited. The answer to Part B is that the three animals descended from a common ancestor that had this pattern of bones.\nWhy: Body parts with the same basic structure but different uses are called homologous structures. They are evidence that species that look very different are related.',
    { points: 2, diff: 3, ...tbl(['Limb', 'Bones, from the shoulder out'], [['Human arm', 'one bone, then two, then many small bones'], ['Whale flipper', 'one bone, then two, then many small bones'], ['Bird wing', 'one bone, then two, then many small bones']], 'Front limbs of three animals') }),
  two('s8-0613', L, '8.LS.1',
    ['Whales have no back legs. But inside the body of a whale there are small hip bones that are not attached to any legs. Which statement is the best scientific explanation?',
      ['Whales are slowly growing back legs so that they can walk.', 'The bones were formed by the pressure of deep water.', 'Ancestors of whales had back legs, and the hip bones are what remains.', 'Every animal with a backbone has hip bones of the same size.'], 2],
    ['Which discovery would best support the answer to Part A?',
      ['Fossils of ancient whale relatives that have small back legs', 'Fossils of fish that have no hip bones', 'Living whales that swim faster than others', 'Living whales that eat different kinds of food'], 0],
    'Step 1: Ask what hip bones are for in other animals with backbones, such as dogs or horses.\nStep 2: Hip bones connect back legs to the body. A whale has the bones but not the legs, so the bones are left over from an earlier body plan. The answer to Part A is that ancestors of whales had back legs, and the hip bones are what remains.\nStep 3: If that is true, older relatives of whales should show the legs. So the answer to Part B is fossils of ancient whale relatives that have small back legs.\nWhy: A structure that has lost its use is called a vestigial structure. Together with fossils, such structures show that species change over many generations.',
    { points: 2, diff: 3 }),
  // ----- Four two-part questions with a simulation (items/sci-sim.js; sources in that file's header). Ohio's practice test has
  // simulation items; these are Owlmark's own, and the data are the simulations' own.
  two('s8-0904', 'ps', '8.PS.2',
    ['A student pushes carts along a smooth, level track with a steady net force for 1 second. Each cart starts at rest, and she measures its speed at the end of the push. Use the data table. How does the speed a cart gains depend on the net force and on the mass of the cart?',
      ['The speed doubles when the force doubles, and it is cut in half when the mass doubles.', 'The speed doubles when either the force or the mass doubles.', 'The speed depends only on the force, not on the mass.', 'The speed is cut in half when the force doubles.'], 0],
    ['Next, a 4-kilogram cart is pushed forward with 8 newtons while friction pushes back on it with 4 newtons. Which trial has the same net force and mass, and what speed does this cart reach after 1 second?',
      ['8 newtons on 4 kilograms: 2 meters per second', '4 newtons on 1 kilogram: 4 meters per second', '4 newtons on 4 kilograms: 1 meter per second', '8 newtons on 2 kilograms: 4 meters per second'], 2],
    'Step 1: In the data table, compare trials that changed only one thing. Trials 1, 2 and 3 changed only the force. Trials 2, 4 and 5 changed only the mass.\nStep 2: On the 1-kilogram cart, 2, 4 and 8 newtons gave 2, 4 and 8 meters per second, so doubling the force doubles the speed. With 4 newtons, carts of 1, 2 and 4 kilograms reached 4, 2 and 1 meters per second, so doubling the mass cuts the speed in half. That is the answer to Part A.\nStep 3: Forces in opposite directions are subtracted. 8 newtons forward and 4 newtons backward leave a net force of 4 newtons forward. In the data table, Trial 5 has 4 newtons on 4 kilograms and a speed of 1 meter per second. So the answer to Part B is 4 newtons on 4 kilograms: 1 meter per second.\nWhy: The change in an object\'s motion depends on the net force, which is the sum of all the forces on it, and on its mass. Friction opposes motion, so it takes away from a push.',
    { fig: { k: 'sim', id: 'push' }, points: 2, diff: 3 }),
  two('s8-0905', 'ps', '8.PS.1',
    ['A student holds a bar magnet above a pile of steel paper clips and counts the clips that jump up to it. She changes the height of the magnet. Then she slides sheets of cardboard between the magnet and the clips. Use the data table. Which conclusion do the data support?',
      ['The magnetic force is the same at every distance.', 'The magnetic force acts only when the magnet touches the clips.', 'The cardboard blocks the magnetic force.', 'The magnetic force gets weaker as the distance grows, and it acts through the cardboard.'], 3],
    ['What is the best explanation for these results?',
      ['The air between the magnet and the clips pushes the clips upward.', 'A magnetic field surrounds the magnet, and the field is stronger close to the magnet.', 'Gravity pulls less on steel when a magnet is nearby.', 'The cardboard becomes a magnet when a magnet is held near it.'], 1],
    'Step 1: In the data table, read Tests 1 to 4 to see what distance does. Then compare Tests 1, 5 and 6 to see what the cardboard does.\nStep 2: At 1, 2, 4 and 6 centimeters, 9, 5, 1 and 0 clips jumped up, so the pull got weaker with distance. At 1 centimeter, 9 clips jumped up with no cardboard, with 1 sheet and with 3 sheets, so the cardboard changed nothing. The answer to Part A is that the magnetic force gets weaker as the distance grows, and it acts through the cardboard.\nStep 3: The clips moved before anything touched them, so the magnet acts on the space around it. That region is its magnetic field. The answer to Part B is that a magnetic field surrounds the magnet, and the field is stronger close to the magnet.\nWhy: Magnetic, electric and gravitational forces can act at a distance through fields. The strength of a magnetic force depends on how far apart the objects are.',
    { fig: { k: 'sim', id: 'magnet' }, points: 2, diff: 3 }),
  two('s8-0906', L, '8.LS.3',
    ['In pea plants, the allele for a tall stem (T) is dominant over the allele for a dwarf stem (t). A student crosses pairs of parent plants and grows 200 offspring from each cross. Use the data table. In the cross Tt × Tt, about what fraction of the offspring are dwarf?',
      ['About one fourth', 'About one half', 'About three fourths', 'None of them'], 0],
    ['In every cross in the data table, at least one parent carries a dwarf allele (t). Which cross gives offspring that are all tall, and why?',
      ['Tt × tt, because the tall allele is dominant in half of the offspring.', 'Tt × Tt, because both parents are tall.', 'TT × tt, because every offspring gets a T allele from the TT parent.', 'TT × tt, because the dwarf allele is destroyed in the cross.'], 2],
    'Step 1: In the data table, find the cross Tt × Tt. Compare the number of dwarf offspring with the total of 200.\nStep 2: 48 of the 200 offspring are dwarf. One fourth of 200 is 50, and 48 is close to 50. So the answer to Part A is about one fourth. Only offspring that get a t allele from both parents (tt) are dwarf.\nStep 3: In the cross TT × tt, all 200 offspring are tall. Each one gets T from the TT parent and t from the tt parent, so each is Tt, and the dominant T allele gives a tall stem. The t allele is still there and can be passed on. The answer to Part B is TT × tt, because every offspring gets a T allele from the TT parent.\nWhy: Each parent passes on one of its two alleles for a trait. A dominant allele shows whenever it is present. A recessive trait shows only when both alleles are recessive.',
    { fig: { k: 'sim', id: 'peas' }, points: 2, diff: 3 }),
  two('s8-0907', E, '8.ESS.3',
    ['Students fill three trays with the same soil and tilt them at the same gentle angle. One tray has bare soil, one is covered with dead leaves and one has grass growing in it. They pour 1 liter of water over each tray and measure the soil that washes off. Use the data table. Which surface lost the least soil?',
      ['Bare soil', 'Soil covered with leaves', 'Soil with grass', 'All three lost the same amount'], 2],
    ['The students tilt the bare-soil tray more steeply and pour the water again. Which result should they expect, and why?',
      ['Less soil washes off, because the water has less time to soak in.', 'More soil washes off, because the water runs faster and carries more soil with it.', 'The same amount washes off, because the amount of water is the same.', 'No soil washes off, because a steep slope sheds water.'], 1],
    'Step 1: In the data table, read the soil washed off for the three trays at the gentle tilt.\nStep 2: The bare tray lost 120 grams, the tray with leaves lost 35 grams and the tray with grass lost 10 grams. So the answer to Part A is soil with grass. Roots hold the soil, and the plants slow the water so that more of it soaks in.\nStep 3: On a steeper slope, water runs downhill faster and less of it soaks in, so it can pick up and carry more soil. In the simulation, the steep bare tray loses 192 grams, more than the 120 grams at the gentle tilt. The answer to Part B is that more soil washes off, because the water runs faster and carries more soil with it.\nWhy: Erosion by running water is a destructive process that wears land away. Where the water slows down, it drops the soil, and that deposition is a constructive process that builds new land.',
    { fig: { k: 'sim', id: 'gully' }, points: 2, diff: 3 }),
  two('s8-0908', 'ps', '8.PS.1',
    ['A student holds a bar magnet above a pile of steel paper clips and counts the clips that jump up to it. She tests four heights, then slides sheets of cardboard between the magnet and the clips. Use the data table. She plans one more test with the magnet 3 centimeters above the clips and no cardboard. Which prediction is best?',
      ['More than 9 clips', 'Between 5 and 9 clips', 'Between 1 and 5 clips', 'Exactly 0 clips'], 2],
    ['Another student claims, "Cardboard weakens the pull of a magnet." Which tests show that this claim is not supported?',
      ['Tests 1, 2 and 3, because the number of clips went down', 'Tests 1, 5 and 6, because 9 clips jumped up with no cardboard, 1 sheet and 3 sheets', 'Tests 3 and 4, because almost no clips jumped up', 'Tests 4 and 6, because one had cardboard and one did not'], 1],
    'Step 1: In the data table, find the tests just below and just above 3 centimeters. Then find the tests that changed only the cardboard.\nStep 2: At 2 centimeters, 5 clips jumped up. At 4 centimeters, 1 clip jumped up. The pull gets weaker with distance, so at 3 centimeters the number should fall between those. The answer to Part A is between 1 and 5 clips.\nStep 3: Tests 1, 5 and 6 all had the magnet at 1 centimeter. With no cardboard, 1 sheet and 3 sheets, 9 clips jumped up each time. So the cardboard did not weaken the pull. The answer to Part B is Tests 1, 5 and 6.\nWhy: A magnetic field passes through materials that are not magnetic, such as cardboard. Its strength at a place depends on the distance from the magnet.',
    { fig: { k: 'sim', id: 'magnet' }, points: 2, diff: 3 }),
  two('s8-0909', L, '8.LS.3',
    ['In pea plants, the allele for a tall stem (T) is dominant over the allele for a dwarf stem (t). A student crosses pairs of parent plants and grows 200 offspring from each cross. Use the data table. In the cross Tt × tt, about what fraction of the offspring are dwarf?',
      ['About one fourth', 'About three fourths', 'All of them', 'About one half'], 3],
    ['A tall pea plant with unknown alleles is crossed with a dwarf plant (tt). Of the 200 offspring, 99 are tall and 101 are dwarf. What are the alleles of the tall parent, and what is the evidence?',
      ['TT, because the parent is tall', 'Tt, because about half of the offspring are dwarf, as in the cross Tt × tt', 'tt, because some offspring are dwarf', 'TT, because about half of the offspring are tall'], 1],
    'Step 1: In the data table, find the cross Tt × tt and compare the number of dwarf offspring with the total of 200.\nStep 2: 103 of the 200 offspring are dwarf, and half of 200 is 100. So the answer to Part A is about one half. The tt parent always passes on t. The Tt parent passes on T half of the time and t half of the time.\nStep 3: A tall parent is either TT or Tt. In the data table, TT × tt gives all tall offspring, and Tt × tt gives about half tall and half dwarf. The unknown cross gave 99 tall and 101 dwarf, so the tall parent must carry a hidden t allele. The answer to Part B is Tt, because about half of the offspring are dwarf, as in the cross Tt × tt.\nWhy: A plant that shows a dominant trait can still carry a recessive allele. Crossing it with a plant that shows the recessive trait reveals the hidden allele in the offspring.',
    { fig: { k: 'sim', id: 'peas' }, points: 2, diff: 3 }),
  two('s8-0910', 'ps', '8.PS.2',
    ['A student pushes carts along a smooth, level track with a steady net force for 1 second. Each cart starts at rest, and she measures its speed at the end of the push. Use the data table. Which two trials used carts of different mass that reached the same speed?',
      ['Trials 1 and 2', 'Trials 2 and 4', 'Trials 3 and 5', 'Trials 1 and 4'], 3],
    ['What do those two trials have in common?',
      ['The net force was the same in both.', 'The mass was the same in both.', 'In both, the net force was 2 newtons for each kilogram of mass.', 'In both, the cart was pushed for a longer time.'], 2],
    'Step 1: In the data table, look for a speed that appears twice. Then read the force and the mass for those trials.\nStep 2: Trial 1 (2 newtons on 1 kilogram) and Trial 4 (4 newtons on 2 kilograms) both reached 2 meters per second. So the answer to Part A is Trials 1 and 4.\nStep 3: 2 newtons for 1 kilogram and 4 newtons for 2 kilograms are both 2 newtons for each kilogram. Twice the mass needed twice the force for the same change in motion. The answer to Part B is that in both, the net force was 2 newtons for each kilogram of mass.\nWhy: The change in motion of an object depends on the net force divided by its mass. A more massive object needs a larger net force to gain the same speed in the same time.',
    { fig: { k: 'sim', id: 'push' }, points: 2, diff: 3 }),
  two('s8-0911', E, '8.ESS.3',
    ['Students fill three trays with the same soil and tilt them at the same gentle angle. One tray has bare soil, one is covered with dead leaves and one has grass growing in it. They pour 1 liter (1,000 milliliters) of water over each tray and measure the water that runs off the end. Use the data table. How much less water ran off the grass tray than the bare tray?',
      ['300 milliliters', '500 milliliters', '700 milliliters', '800 milliliters'], 1],
    ['What happened to that water, and what did it mean for the soil?',
      ['It soaked into the soil, so less running water was left to carry soil away.', 'It evaporated at once, so the soil dried out and blew away.', 'It ran off the sides, so more soil was lost from the grass tray.', 'It turned into soil, so the tray gained mass.'], 0],
    'Step 1: In the data table, find the water that ran off the bare tray and the grass tray. Subtract.\nStep 2: 800 milliliters ran off the bare tray and 300 milliliters ran off the grass tray. 800 - 300 = 500. So the answer to Part A is 500 milliliters.\nStep 3: Water that did not run off stayed in the tray. The grass slowed the water, and more of it soaked in. With less water running over the surface, less soil was carried off: 10 grams from the grass tray and 120 grams from the bare tray. The answer to Part B is that it soaked into the soil, so less running water was left to carry soil away.\nWhy: Running water erodes land, which is a destructive process. Plants slow runoff and hold soil in place, so land with plant cover erodes more slowly.',
    { fig: { k: 'sim', id: 'gully' }, points: 2, diff: 3 })
];
for (const it of NEW) { it.nat = true; it.oh = true; B.items.push(it); }
// Topic practice: each Ohio code joins the topic it belongs to.
const TP = window.OWL_TOPICS.S8, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('plates', [C, '8.ESS.2']); join('rocks', ['8.ESS.3']); join('strata', ['8.ESS.4']); join('repro', ['8.LS.2']); join('heredity', ['8.LS.3']); join('evid', ['8.LS.1']); join('forces', ['8.PS.2']); join('fields', ['8.PS.1']);
}
