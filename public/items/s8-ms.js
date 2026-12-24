/* Grade 8 science: two-point questions on the Mississippi objectives that the rest of the grade 8 bank covered thinly.
   Loaded after s8-co.js.

   WHAT MISSISSIPPI TESTS (read 2026-12-24): MDE "MAAP Science Blueprints" (August 2026): 40 questions that count, 45
   points, questions scored 0-1 or 0-2. Grade 8 objectives of the Mississippi College- and Career-Readiness Standards
   for Science: L.8.2A (genes, chromosomes and DNA; mitosis; meiosis; sexual and asexual reproduction), L.8.2B
   (heredity, Mendel, Punnett squares, artificial selection), L.8.2C (genes, proteins, mutations), L.8.4A (Darwin,
   natural selection), L.8.4B (traits in populations, new species, common ancestry), P.8.6 (waves, sound, light,
   resonance, wave technology), E.8.7 (Earth's history), E.8.9A (plate tectonics, soil, surface water and
   groundwater), E.8.9B (natural hazards), E.8.10 (resources and human impact). MDE's practice tests were used only to
   judge format (two-part, drag-and-drop, drop-down, matching).

   FACTS CHECKED (2026-12-24):
   - CDC, Genomics and Your Health, Genetics Basics (genes are sections of DNA; a chromosome is one long piece of DNA
     with many genes; children get one chromosome of each pair from each parent)
     https://www.cdc.gov/genomics-and-health/about/index.html
   - NHGRI Talking Glossary: Mitosis (two daughter cells with identical genomes) and Meiosis (two rounds of division
     give four cells with half the chromosomes, the egg and sperm cells)
     https://www.genome.gov/genetics-glossary/mitosis and https://genome.gov/genetics-glossary/Meiosis
   - OpenStax, Concepts of Biology, 8.1 Mendel's Experiments (violet and white pea flowers; all violet in the first
     generation; 705 violet and 224 white in the next) https://openstax.org/books/concepts-biology/pages/8-1-mendels-experiments
   - OpenStax, Concepts of Biology, 11.1 Discovering How Populations Change (Darwin on the Beagle, 1831 to 1836;
     Galapagos finches; the principles behind natural selection; the Grants' medium ground finches: 751 birds with
     an average beak depth of about 9.5 millimeters in 1976, 90 survivors at about 10 millimeters in 1978, after the
     1977 drought left mostly large, hard seeds) https://openstax.org/books/concepts-biology/pages/11-1-discovering-how-populations-change
   - OpenStax, Concepts of Biology, 11.4 Speciation (populations separated by a river or other barrier stop mixing,
     change separately, and in time can no longer interbreed) https://openstax.org/books/concepts-biology/pages/11-4-speciation
   - University of Nebraska-Lincoln, Plant and Soil Sciences eLibrary, Soil Weathering and Soil Formation (freezing
     and thawing, roots, wind and water break rock down; chemical processes make new compounds; organisms add
     organic matter) https://passel2.unl.edu/view/lesson/c62dc027ae56/1
   - USGS Water Science School, Rivers Contain Groundwater (groundwater seeps into a stream where the water table is
     higher than the stream and keeps it flowing in dry periods; a stream loses water where the water table is lower)
     https://www.usgs.gov/water-science-school/science/rivers-contain-groundwater
   - NOAA National Severe Storms Laboratory, Severe Weather 101, Tornado Detection (Doppler radar shows rotation
     inside a storm before a tornado touches the ground) https://nssl.noaa.gov/education/svrwx101/tornadoes/detection
   - OpenStax, College Physics 2e, 16.8 Forced Oscillations and Resonance (natural frequency; a piano string sings
     back a sung note; pushing a swing at its natural frequency) https://openstax.org/books/college-physics-2e/pages/16-8-forced-oscillations-and-resonance
   - NASA Goddard, "Electromagnetism: Communication" (Morse's telegraph, in use after 1844, sent short and long
     electrical pulses along a wire; Marconi's radio; lasers and fiber optics) https://pwg.gsfc.nasa.gov/Electric/-E28-Comm.htm
   - NASA Science, Anatomy of an Electromagnetic Wave (sound cannot travel in the vacuum of space because there is
     no medium; light and radio waves need no medium) https://science.nasa.gov/ems/02_anatomy/
   - EIA Energy Kids, Solar (no air pollutants or carbon dioxide while operating; available sunlight depends on time
     of day, season and weather; a large surface area is needed) https://www.eia.gov/kids/energy-sources/solar/
   - EIA, Energy Explained, Wave power (waves form as wind blows over open water; wave power devices spin turbines
     that generate electricity) https://www.eia.gov/energyexplained/hydropower/wave-power.php
   - Checked earlier for the grade 5 and grade 8 banks: instruments that watch volcanoes, ocean-floor tsunami
     stations, renewable and nonrenewable energy sources (EIA Energy Kids).
   Every question and every data table is Owlmark's own, except the finch and pea numbers, which are the published
   results named above. Codes are Mississippi's objective codes. nat keeps these off other state tests that go by
   code; they are worth 2 points each. */
{
const { drag, drop, two } = window.OWL_SCI;
const B = window.OWL_BANK.S8;
const L = 'ls', P = 'ps', E = 'es';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
const NEW = [
  // ===== Reproduction and heredity (L.8.2A, L.8.2B) =====
  drop('s8-0500', L, 'L.8.2A.1', 'Complete the sentences about how traits are passed from parents to offspring.',
    'A {0} is one long piece of {1} that is found in the nucleus of a cell. A short section of it that holds the instructions for making one protein is called a {2}. Offspring get one chromosome of each pair from {3}.',
    [['gene', 'chromosome', 'protein'], ['DNA', 'sugar', 'fat'], ['chromosome', 'nucleus', 'gene'], ['the mother only', 'each parent', 'the father only']], ['chromosome', 'DNA', 'gene', 'each parent'],
    'Step 1: Put the three words in order of size: DNA, gene and chromosome.\nStep 2: A chromosome is one long piece of DNA. A gene is a short section of that DNA with the instructions for one protein, so one chromosome holds many genes.\nStep 3: Chromosomes come in pairs. An offspring gets one chromosome of each pair from each parent, which is why it has traits from both.\nWhy: Genes are sections of DNA on chromosomes. Parents pass copies of their chromosomes, and so their genes, to their offspring.'),
  two('s8-0501', L, 'L.8.2A.2', ['A skin cell divides by mitosis. How many cells result, and how do they compare with the original cell?',
      ['Four cells, each with half of the genetic information of the original cell', 'Two cells, each with half of the genetic information of the original cell', 'Two cells, each with the same genetic information as the original cell', 'Four cells, each with new genetic information'], 2],
    ['A gardener cuts a piece of stem from a mint plant and stands it in water. Roots grow, and the cutting becomes a new plant. All of its new cells are made by mitosis. Which statement about the new plant is correct?', ['It has genetic information from two parents.', 'It has the same genetic information as the plant the stem was cut from.', 'It has half as many chromosomes as the plant the stem was cut from.', 'It has no genetic information until it flowers.'], 1],
    'Step 1: Recall what mitosis does to the genetic information before a cell splits.\nStep 2: In mitosis the cell copies its chromosomes and then divides once. The result is two cells, each with the same genetic information as the original cell.\nStep 3: The mint cutting grows only by mitosis, with one parent. So every cell of the new plant has the same genetic information as the plant the stem was cut from.\nWhy: Mitosis makes identical copies of cells. Reproduction that uses only mitosis is asexual, and the offspring match the single parent.'),
  drag('s8-0502', L, 'L.8.2A.3', 'Drag each description to the kind of cell division it matches.',
    ['Makes two cells', 'Makes four cells', 'The new cells have the full number of chromosomes', 'The new cells have half the number of chromosomes', 'Makes egg cells and sperm cells', 'Makes new body cells for growth and repair'],
    ['Mitosis', 'Meiosis'], [0, 1, 0, 1, 1, 0],
    'Step 1: Ask what each kind of division is for: more body cells, or cells for reproduction.\nStep 2: Mitosis is one division. It makes two cells with the full number of chromosomes, and the body uses it for growth and repair.\nStep 3: Meiosis is two divisions in a row. It makes four cells with half the number of chromosomes. These are the egg cells and sperm cells.\nWhy: When an egg and a sperm join, the two halves add up to the full number of chromosomes, with genetic information from both parents.'),
  two('s8-0503', L, 'L.8.2B.2', ['In the 1800s, Gregor Mendel crossed pea plants that always had violet flowers with pea plants that always had white flowers. Every plant in the first generation of offspring had violet flowers. He then let those offspring produce a second generation. It had 705 plants with violet flowers and 224 plants with white flowers. What do these results show about flower color in pea plants?',
      ['White is dominant, and violet is recessive.', 'The two colors blend to make a new color.', 'Flower color is not inherited.', 'Violet is dominant, and white is recessive.'], 3],
    ['Which evidence best supports the answer to Part A?', ['The white trait was hidden in the first generation and came back in about one of every four plants in the second.', 'Mendel worked in the 1800s.', 'Pea plants have flowers.', 'The second generation had more than 900 plants.'], 0],
    'Step 1: Look at which color was missing in the first generation and what happened to it later.\nStep 2: Every first-generation plant was violet, even though each one had a white parent. A trait that shows whenever it is present is dominant, so violet is dominant.\nStep 3: White was hidden, not lost. It came back in 224 of the 929 second-generation plants, about one of every four. A trait that can be hidden like this is recessive.\nWhy: Mendel showed that traits are passed on as separate units that do not blend. A recessive trait shows only when no dominant unit is present.'),
  // ===== Natural selection and common ancestry (L.8.4A, L.8.4B) =====
  two('s8-0504', L, 'L.8.4A.1', ['Charles Darwin sailed around the world on the ship Beagle from 1831 to 1836. On the Galápagos Islands he saw finches that were clearly related, but finches on different islands had beaks of different shapes. Which idea did Darwin later use to explain how such differences can arise?',
      ['Each bird changed its own beak during its life by using it, and passed the change on.', 'In each place, birds with beaks that worked well for the food there survived and left more offspring, so those beaks became more common.', 'The birds chose the beak shape they needed.', 'The finches on every island had always been exactly as they are now.'], 1],
    ['Which statement is one of the principles behind natural selection?', ['All offspring are identical to their parents.', 'Every offspring survives long enough to reproduce.', 'More offspring are produced than can survive.', 'Traits gained during life are always inherited.'], 2],
    'Step 1: Think about which birds on an island are most likely to live long enough to have young.\nStep 2: Offspring vary, and the variations are inherited. More offspring hatch than can survive. On each island, the finches whose beaks worked well for the food there survived and left more offspring.\nStep 3: Over many generations those beak shapes became more common on that island. That is Darwin\'s idea, and "More offspring are produced than can survive" is one of its principles.\nWhy: Natural selection acts on inherited differences among individuals. It changes populations over generations, not single animals during their lives.'),
  two('s8-0505', L, 'L.8.4B.1', ['Scientists measured the beaks of medium ground finches on one small Galápagos island. In 1977 a drought struck. Small, soft seeds ran out, and mostly large, hard seeds were left. The table shows the measurements before and after the drought. What happened to the finch population?',
      ['The population grew, and the average beak depth stayed the same.', 'The population shrank, and the average beak depth decreased.', 'The population grew, and the average beak depth decreased.', 'The population shrank, and the average beak depth increased.'], 3],
    ['Which statement best explains the change in average beak depth?', ['Birds with deeper beaks could crack the large, hard seeds, so more of them survived and passed the trait on.', 'Each bird grew a deeper beak during the drought by using its beak more.', 'The scientists measured a different kind of bird after the drought.', 'Deep beaks help birds find water.'], 0],
    'Step 1: In the table, compare the two rows: the number of birds, and the average beak depth.\nStep 2: The table shows 751 birds in 1976 and only 90 in 1978, so the population shrank. The average beak depth rose from about 9.5 millimeters to about 10 millimeters.\nStep 3: During the drought mostly large, hard seeds were left. Birds with deeper beaks could crack them, so more of those birds survived. The survivors passed deep beaks to their offspring.\nWhy: When the environment changes, a trait that helps individuals survive becomes more common in the population. The birds themselves did not change their beaks.',
    T(['Year', 'Birds measured', 'Average beak depth'], [['1976, before the drought', '751', 'About 9.5 mm'], ['1978, after the drought', '90', 'About 10 mm']])),
  drag('s8-0506', L, 'L.8.4B.3', 'Drag the events into order to show how one species of mouse could become two species.',
    ['The two groups can no longer mate and produce offspring with each other', 'A river changes its path and splits one population of mice into two groups', 'Over many generations, different traits become common in each group', 'The two groups live apart in different conditions and no longer mix'],
    ['First', 'Second', 'Third', 'Last'], [3, 0, 2, 1],
    'Step 1: Find the event that has to happen before the groups can start to differ.\nStep 2: First the river splits the population. Second, the two groups live apart in different conditions and no longer mix.\nStep 3: Third, over many generations natural selection makes different traits common in each group. Last, the groups have become so different that they can no longer mate and produce offspring with each other. They are now two species.\nWhy: When populations are separated and stay apart, each one changes on its own. Enough change over a long time can produce a new species.', { one: true, row: true }),
  // ===== Earth's systems, hazards and resources (E.8.9A, E.8.9B, E.8.10) =====
  drag('s8-0507', E, 'E.8.9A.6', 'Soil forms slowly from rock and from living things. Drag each process to what it does.',
    ['Water freezes in a crack and splits a rock', 'Tree roots grow into a crack and pry a rock apart', 'Minerals in a rock react with water and air and become new substances', 'Dead leaves and animals decay', 'Wind-blown sand scrapes the surface of a rock'],
    ['Breaks rock into smaller pieces', 'Changes rock into new substances', 'Adds material from living things'], [0, 0, 1, 2, 0],
    'Step 1: For each process, ask whether the rock is only broken, is changed into something new, or is not the source of the material at all.\nStep 2: Freezing water, growing roots and scraping sand only break rock into smaller pieces. That is physical weathering. When minerals react with water and air and become new substances, that is chemical weathering.\nStep 3: Decaying leaves and animals add dark organic matter, which comes from living things and not from rock.\nWhy: Soil is a mixture of weathered rock and organic matter. Physical and chemical weathering supply the rock part, and living things supply the rest.'),
  two('s8-0508', E, 'E.8.9A.7', ['During a long summer with no rain, a creek keeps flowing. A scientist measures the water table beside the creek and finds that it is higher than the surface of the creek. Why does the creek keep flowing?',
      ['Rain from earlier years is still running off the land.', 'Groundwater seeps into the creek through its bed and banks.', 'The creek makes new water as it flows.', 'Water flows uphill to the creek from the ocean.'], 1],
    ['A town drills many wells near the creek. It pumps so much groundwater that the water table drops below the bottom of the creek. What is the most likely result?', ['The creek rises, because pumping adds water to it.', 'Nothing changes, because groundwater and creeks are not connected.', 'Water seeps out of the creek into the ground, and the creek shrinks.', 'The creek becomes salty.'], 2],
    'Step 1: Water under the ground moves from where the water table is higher toward where it is lower. Compare the water table with the creek.\nStep 2: At first the water table is higher than the creek. Groundwater seeps into the creek through its bed and banks, so the creek flows even with no rain.\nStep 3: After the pumping, the water table is lower than the creek. Now water seeps the other way, out of the creek into the ground, and the creek shrinks.\nWhy: Surface water and groundwater are connected. A change in one, such as heavy pumping, changes the other.'),
  { id: 's8-0509', cat: E, type: 'match', grid: true, align: { 'FL-BEST': 'E.8.9B.2', TEKS: 'E.8.9B.2' }, stem: 'Scientists use different tools to warn people about natural hazards. Choose the tool that is best suited to each job.',
    rows: [['Finding rotation inside a thunderstorm before a tornado touches the ground'], ['Detecting a tsunami as it crosses the deep ocean'], ['Following a hurricane over the open ocean for several days'], ['Recording many small earthquakes under a volcano']],
    opts: ['Weather satellite', 'Seismometer', 'Doppler radar', 'Pressure sensor on the ocean floor'], answer: ['Doppler radar', 'Pressure sensor on the ocean floor', 'Weather satellite', 'Seismometer'],
    why: 'Step 1: For each hazard, ask what has to be measured: moving air, moving water, clouds seen from above, or shaking ground.\nStep 2: Doppler radar measures how air and rain move inside a storm, so it can show rotation before a tornado forms. A pressure sensor on the ocean floor feels the extra water of a tsunami passing overhead.\nStep 3: A weather satellite looks down on the whole ocean, so it can follow a hurricane for days. A seismometer records shaking, including the small earthquakes that often come before an eruption.\nWhy: Each hazard gives its own early signs. Matching the tool to the sign gives people more time to get to safety.' },
  two('s8-0510', E, 'E.8.10.3', ['A county gets most of its electricity from a coal power plant. It is debating whether to build a large solar farm. Which statement is an advantage of the solar farm that is supported by science?',
      ['Solar panels make the same amount of electricity at night as during the day.', 'A solar farm needs no land.', 'Sunlight is renewable, and solar panels make electricity without burning fuel.', 'Solar panels work best on cloudy days.'], 2],
    ['Which statement is a disadvantage that the county must plan for?', ['Sunlight will run out in a few years.', 'Solar panels make no electricity at night and less on cloudy days, so the county needs storage or another source for those times.', 'Solar panels give off more smoke than a coal plant.', 'Solar panels work only in winter.'], 1],
    'Step 1: Sort the statements into those that are true of solar panels and those that are not.\nStep 2: Sunlight keeps arriving, so it is renewable, and a solar panel changes light into electricity without burning anything. That is the advantage.\nStep 3: A panel needs light to work. It makes no electricity at night and less under clouds, so the county needs storage or another source for those times. That is the disadvantage.\nWhy: Every energy source has benefits and costs. Good decisions about energy weigh both, using evidence.'),
  // ===== Waves (P.8.6) =====
  drop('s8-0511', P, 'P.8.6.2', 'Engineers build a power station that uses ocean waves. Complete the sentences.',
    'Ocean waves get their energy from {0} blowing over the water. The station uses the moving water to spin a {1}, which turns a generator that produces {2}. Because new waves keep forming, wave power is a {3} source of energy.',
    [['earthquakes', 'wind', 'ships'], ['mirror', 'battery', 'turbine'], ['electricity', 'sunlight', 'fuel'], ['nonrenewable', 'renewable']], ['wind', 'turbine', 'electricity', 'renewable'],
    'Step 1: Follow the energy from its source to the wires that leave the station.\nStep 2: Wind blowing over open water makes waves, so the energy of a wave comes from the wind. The moving water spins a turbine.\nStep 3: The turbine turns a generator, and the generator produces electricity. Waves keep forming as long as the wind blows, so wave power is renewable.\nWhy: A wave carries energy from place to place. A wave power station changes some of that energy of motion into electrical energy.'),
  two('s8-0512', P, 'P.8.6.5', ['A student sings one loud, steady note beside a piano whose strings are free to vibrate. When she stops, one string of the piano keeps sounding the same note. Why did that string begin to vibrate?',
      ['The frequency of her voice matched the natural frequency of that string.', 'Her voice was louder than the piano.', 'That string was the closest one to her.', 'Sound waves can move only one string at a time.'], 0],
    ['A parent pushes a child on a swing. Which way of pushing uses the same idea to make the swing go highest?', ['Push at random times.', 'Push as fast as possible, many times during each swing.', 'Push once and then stop.', 'Push once each time the swing comes back, in step with its own back-and-forth timing.'], 3],
    'Step 1: Every object that can vibrate has its own natural frequency. Ask what happens when pushes arrive at that same frequency.\nStep 2: The sound waves from the voice pushed on all of the strings. Only the string whose natural frequency matched the frequency of the voice built up a large vibration. This is resonance.\nStep 3: A swing also has a natural frequency. Pushing once each time it comes back matches that frequency, so each push adds to the motion and the swing goes highest.\nWhy: In resonance, small pushes at the natural frequency of an object add up to a large vibration. Musical instruments are built to use it.'),
  drag('s8-0513', P, 'P.8.6.7', 'People have found new ways to send messages over long distances. Drag each technology to the way it carries the message.',
    ['Telegraph, in use after 1844', 'Radio broadcast', 'Fiber-optic cable', 'Cell phone talking to a tower'],
    ['Short and long electrical pulses in a wire', 'Radio waves through the air', 'Pulses of light in a thin glass thread'], [0, 1, 2, 1],
    'Step 1: For each technology, ask what travels from the sender to the receiver.\nStep 2: The telegraph sent short and long electrical pulses along a wire, a code of dots and dashes. Radio needs no wire: radio waves carry the signal through the air.\nStep 3: A fiber-optic cable carries pulses of light through thin threads of glass. A cell phone has no wire to its tower, so it uses radio waves.\nWhy: Each step in this history used a wave or signal that could carry more information, faster and farther, than the one before.'),
  two('s8-0514', P, 'P.8.6.8', ['A ringing bell is placed inside a glass jar, and a pump removes the air from the jar. The bell can still be seen ringing, but its sound fades until it cannot be heard. What does this show?',
      ['Light needs matter to travel through, but sound does not.', 'Sound needs matter to travel through, but light does not.', 'Neither sound nor light can travel through glass.', 'The bell stops moving when the air is removed.'], 1],
    ['Which observation is explained by the same idea?', ['Astronauts on a spacewalk can see the Sun, but they must use radios to talk to each other.', 'A drum sounds louder when it is hit harder.', 'A straw looks bent in a glass of water.', 'Thunder is heard after lightning is seen.'], 0],
    'Step 1: Compare what reaches you from the bell before and after the air is removed.\nStep 2: Light from the bell still crosses the empty jar, so the bell can be seen. The sound fades because sound is a vibration of matter, and almost no air is left to carry it.\nStep 3: Space is nearly empty too. Sunlight crosses it, so astronauts can see the Sun, but sound cannot, so they talk by radio. Radio waves, like light, need no matter to travel through.\nWhy: Sound waves need a medium such as air, water or a solid. Light and radio waves can travel through empty space.')
];
for (const it of NEW) { it.nat = true; it.ms = true; it.points = 2; it.diff = it.type === 'ebsr' || it.fig ? 3 : 2; B.items.push(it); }
// Topic practice: each Mississippi code joins the topic it belongs to.
const TP = window.OWL_TOPICS.S8, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('repro', ['L.8.2A.2', 'L.8.2A.3']); join('genes', ['L.8.2A.1']); join('heredity', ['L.8.2B.2']); join('natsel', ['L.8.4A.1', 'L.8.4B.1', 'L.8.4B.3']);
join('rocks', ['E.8.9A.6']); join('wcycle', ['E.8.9A.7']); join('plates', ['E.8.9B.2']); join('resources', ['E.8.10.3']);
join('waves', ['P.8.6.2', 'P.8.6.7']); join('sound', ['P.8.6.5', 'P.8.6.8']);
}
