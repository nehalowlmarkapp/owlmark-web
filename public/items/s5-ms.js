/* Grade 5 science: two-point questions on the Mississippi objectives that the rest of the grade 5 bank covered thinly.
   Loaded after s5-md4.js.

   WHAT MISSISSIPPI TESTS (read 2026-12-24): MDE "MAAP Science Blueprints" (August 2026): 40 questions that count, 45
   points, questions scored 0-1 or 0-2, so about five questions on a form are worth 2 points. Grade 5 objectives of the
   Mississippi College- and Career-Readiness Standards for Science: L.5.3A (photosynthesis), L.5.3B (ecosystems and
   food webs), P.5.5A (atoms, states, properties, density), P.5.5B (mixtures and solutions), P.5.5C (physical and
   chemical changes), P.5.6 (gravity, forces, motion, friction, energy), E.5.8A (solar system, Sun and stars,
   constellations, navigation), E.5.8B (Moon, eclipses, seasons, history of models), E.5.10 (resources, preparing for
   disasters). MDE's practice tests were used only to judge format (two-part, drag-and-drop, drop-down, matching).

   FACTS CHECKED (2026-12-24):
   - OpenStax, Chemistry: Atoms First, 1.2 Phases and Classification of Matter (an atom is the smallest particle of an
     element; a molecule is two or more atoms joined; a water molecule has two hydrogen atoms and one oxygen atom)
     https://openstax.org/books/chemistry-atoms-first/pages/1-2-phases-and-classification-of-matter
   - OpenStax, Chemistry 2e, 3.3 Molarity (solute, solvent, concentration, dilute, concentrated)
     https://openstax.org/books/chemistry-2e/pages/3-3-molarity
   - USGS Water Science School, Water Density (water is about 1 gram per milliliter; ice is about 90 percent as dense
     as water, so it floats) https://www.usgs.gov/water-science-school/science/water-density
   - EIA Energy Kids, Forms of energy (potential energy is stored energy and the energy of position; the higher and
     heavier the object, the more gravitational energy; riding down a hill changes it to motion energy)
     https://www.eia.gov/kids/what-is-energy/forms-of-energy.php
   - National Geographic Education, Photosynthesis (plants use sunlight, water and carbon dioxide to make oxygen and
     sugar) https://education.nationalgeographic.org/resource/photosynthesis/
   - NASA, Veggie fact sheet FS-2020-01-007-KSC (lettuce and other leafy greens grown on the space station under
     electric lights, with water wicked to the roots and fertilizer in the plant pillows)
     https://www.nasa.gov/wp-content/uploads/2019/04/veggie_fact_sheet_508.pdf
   - NASA Science, Planet Sizes and Locations in Our Solar System (Jupiter is about 11 times wider than Earth and about
     five times farther from the Sun; Neptune about 4 times wider; Mars about half the width of Earth)
     https://science.nasa.gov/solar-system/planet-sizes-and-locations-in-our-solar-system/
   - NASA Space Place, What Are Constellations? (the constellations seen at night depend on the time of year because
     Earth orbits the Sun; sailors used stars to find their location) https://spaceplace.nasa.gov/constellations/
   - NASA Science, Discovering the Universe Through the Constellation Orion (Orion is a winter constellation)
     https://science.nasa.gov/universe/stories/quick-reads/discovering-the-universe-through-the-constellation-orion/
   - NASA Night Sky Network, What Is the North Star and How Do You Find It? (Polaris traces a very small circle, so it
     marks north) https://science.nasa.gov/solar-system/skywatching/night-sky-network/what-is-the-north-star-and-how-do-you-find-it/
   - NASA Space Place, Lunar Eclipses and Solar Eclipses (the Moon blocks the Sun's light and casts its shadow on
     Earth; Earth blocks the Sun's light from the full moon; the Moon can look reddish) https://spaceplace.nasa.gov/eclipses
   - NASA Science, Galileo's Observations of the Moon, Jupiter, Venus and the Sun (moons in orbit of Jupiter; his
     findings supported the idea that the Sun, not Earth, is at the center)
     https://science.nasa.gov/solar-system/galileos-observations-of-the-moon-jupiter-venus-and-the-sun/
   - National Weather Service, Hurricane Safety one-pager (find out if you live in an evacuation area; storm
     shutters protect windows; leave when ordered) https://www.weather.gov/media/owlie/HurricaneSafety-OnePager-07-03-18.pdf
   - Checked earlier for s5.js: NASA Glenn on balanced and unbalanced forces; National Geographic Education on food webs.
   Every question and every data table is Owlmark's own; investigation data are made up for practice.
   Codes are Mississippi's objective codes. nat keeps these off the Texas test; they are worth 2 points each. */
{
const { multi, drag, drop, two } = window.OWL_SCI;
const B = window.OWL_BANK.S5;
const M = 'me', F = 'fme', E = 'es', O = 'oe';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
const NEW = [
  // ===== Matter (P.5.5A, P.5.5B) =====
  two('s5-0720', M, 'P.5.5A.1', ['A student reads this note in a science book: "A drop of water holds more water molecules than anyone could count. Each water molecule is made of two hydrogen atoms and one oxygen atom joined together." Which statement about atoms and molecules is correct?',
      ['An atom is made of two or more molecules joined together.', 'A molecule is made of two or more atoms joined together.', 'Atoms and molecules are large enough to see with a hand lens.', 'Only liquids are made of atoms and molecules.'], 1],
    ['Which sentence from the note is the best evidence for the answer to Part A?', ['A drop of water holds more molecules than anyone could count in a whole lifetime.', 'The note is in a science book.', 'Each water molecule is made of two hydrogen atoms and one oxygen atom joined together.', 'Water comes in drops.'], 2],
    'Step 1: Ask which is the smaller piece, an atom or a molecule.\nStep 2: The note says one water molecule is built from three atoms: two hydrogen atoms and one oxygen atom. So atoms join to make a molecule, not the other way around.\nStep 3: Part A is "A molecule is made of two or more atoms joined together." Part B is the sentence that tells what a water molecule is made of.\nWhy: All matter is made of atoms. Atoms can join to form molecules, and both are far too small to see.'),
  two('s5-0721', M, 'P.5.5A.4', ['A student measures the density of four objects. The table shows her results. The density of water is 1.0 gram per cubic centimeter. Which objects will float in water?',
      ['Only the wooden bead', 'The rubber stopper and the steel nut', 'The wooden bead and the ice cube', 'All four objects'], 2],
    ['The student then places the same four objects in a different liquid. The density of this liquid is 0.8 gram per cubic centimeter. Which prediction is correct?', ['Only the wooden bead will float.', 'The wooden bead and the ice cube will float.', 'Only the ice cube will float.', 'All four objects will sink.'], 0],
    'Step 1: In the table, compare the density of each object with the density of the liquid it is placed in.\nStep 2: Water is 1.0. The table shows the wooden bead at 0.6 and the ice cube at 0.9. Both are less than 1.0, so both float. The rubber stopper (1.2) and the steel nut (7.8) are greater than 1.0, so they sink.\nStep 3: The second liquid is 0.8. Only the wooden bead (0.6) is less than 0.8, so only the wooden bead floats. The ice cube (0.9) now sinks.\nWhy: An object floats when it is less dense than the liquid and sinks when it is more dense. Changing the liquid can change the result.',
    T(['Object', 'Density (grams per cubic centimeter)'], [['Wooden bead', '0.6'], ['Ice cube', '0.9'], ['Rubber stopper', '1.2'], ['Steel nut', '7.8']])),
  drop('s5-0722', M, 'P.5.5B.2', 'A student stirs a powdered drink mix into water in three pitchers until all of the powder dissolves. Use the table to complete the sentences.',
    'The drink mix is the {0}, and the water is the {1}. The drink in Pitcher {2} is the most concentrated. The drinks in Pitchers {3} have the same concentration.',
    [['solvent', 'solute', 'solution'], ['solvent', 'solute', 'solution'], ['1', '2', '3'], ['1 and 2', '2 and 3', '1 and 3']], ['solute', 'solvent', '2', '1 and 3'],
    'Step 1: For each pitcher in the table, find how many scoops of drink mix there are for each liter of water.\nStep 2: Pitcher 1 has 2 scoops in 1 liter. Pitcher 2 has 4 scoops in 1 liter. Pitcher 3 has 4 scoops in 2 liters, which is 2 scoops for each liter.\nStep 3: Pitcher 2 has the most drink mix for each liter, so it is the most concentrated. Pitchers 1 and 3 both have 2 scoops for each liter, so they have the same concentration. The drink mix dissolves, so it is the solute. The water does the dissolving, so it is the solvent.\nWhy: Concentration compares the amount of solute with the amount of solvent. More solute in the same amount of solvent makes a more concentrated solution.',
    T(['Pitcher', 'Scoops of drink mix', 'Water (liters)'], [['1', '2', '1'], ['2', '4', '1'], ['3', '4', '2']])),
  two('s5-0723', M, 'P.5.5B.3', ['A student times how long one sugar cube takes to dissolve in a cup of water. She runs four trials. The table shows the number of seconds each cube took to dissolve. Which two trials should she compare to learn how stirring alone changes the time?',
      ['Trials 1 and 4', 'Trials 2 and 3', 'Trials 1 and 3', 'Trials 1 and 2'], 3],
    ['Which conclusion do the data in the table support?', ['Stirring makes sugar dissolve more slowly.', 'Warmer water and stirring each make sugar dissolve faster.', 'The temperature of the water has no effect on dissolving.', 'Sugar dissolves only in warm water.'], 1],
    'Step 1: In a fair test, only one thing is different between the two trials you compare.\nStep 2: In the table, Trials 1 and 2 use the same water temperature, 10 degrees Celsius. Only the stirring is different, so they show what stirring alone does: 240 seconds without stirring and 110 seconds with stirring.\nStep 3: Compare Trials 1 and 3 to see what temperature does: 240 seconds in cold water and 90 seconds in warm water. So warmer water and stirring each make the sugar dissolve faster.\nWhy: Stirring and heating both make the particles of water and sugar meet more often, so the sugar dissolves faster.',
    T(['Trial', 'Water', 'Seconds'], [['1', '10 °C, not stirred', '240'], ['2', '10 °C, stirred', '110'], ['3', '50 °C, not stirred', '90'], ['4', '50 °C, stirred', '35']])),
  drag('s5-0724', M, 'P.5.5B.4', 'A jar holds a dry mixture of iron filings, sand and salt. Drag the steps into order to separate all three materials.',
    ['Pour the water through a paper filter to catch the sand', 'Pass a magnet over the dry mixture to pull out the iron filings', 'Let the water evaporate so that the salt is left behind', 'Stir the sand and salt into water so that the salt dissolves'],
    ['First', 'Second', 'Third', 'Last'], [2, 0, 3, 1],
    'Step 1: For each material, find a property that the other two do not have.\nStep 2: Only iron is pulled by a magnet, so the magnet goes first while the mixture is dry. Only salt dissolves in water, so stirring the sand and salt into water comes second.\nStep 3: Sand does not dissolve, so the filter catches it third. Last, the water evaporates and leaves the salt behind.\nWhy: The materials in a mixture keep their own properties, so a difference in properties can be used to separate them.', { one: true, row: true }),
  // ===== Forces, motion and energy (P.5.6) =====
  drag('s5-0725', F, 'P.5.6.3', 'Drag each example to the kind of force that causes the motion.',
    ['A magnet pulls a steel paper clip across a small gap', 'A foot kicks a soccer ball', 'An apple falls from a tree to the ground', 'A rope pulls a wagon', 'A hand pushes a door open'],
    ['Contact force', 'Non-contact force'], [1, 0, 1, 0, 0],
    'Step 1: For each example, ask whether the thing that pushes or pulls has to touch the object.\nStep 2: A foot touches the ball, a rope is tied to the wagon, and a hand touches the door. These are contact forces.\nStep 3: A magnet pulls the paper clip across a gap, and gravity pulls the apple down with nothing touching it. These are non-contact forces.\nWhy: Contact forces act only when objects touch. Magnetism and gravity can act across a distance.'),
  two('s5-0726', F, 'P.5.6.4', ['Two teams pull on a rope in a tug of war. Team A pulls to the left with a force of 300 newtons. Team B pulls to the right with a force of 300 newtons, and the rope does not move. Then one more student joins Team B, and Team B pulls with a force of 380 newtons. What happens to the rope?',
      ['It stays still.', 'It starts to move to the left.', 'It starts to move to the right.', 'It moves straight up.'], 2],
    ['Which statement explains the answer to Part A?', ['The forces on the rope are now unbalanced, and the larger force is to the right.', 'The forces on the rope are still balanced, but the rope is longer on the right side.', 'Team A has stopped pulling.', 'Gravity pulls the rope to the right.'], 0],
    'Step 1: Compare the size of the pull to the left with the size of the pull to the right.\nStep 2: At first both pulls are 300 newtons. Equal forces in opposite directions are balanced, so the rope stays still.\nStep 3: Now the pulls are 300 newtons to the left and 380 newtons to the right. The forces are unbalanced, so the rope starts to move to the right, toward the larger force.\nWhy: Balanced forces do not change the motion of an object. Unbalanced forces make it start moving, speed up, slow down or turn.'),
  drop('s5-0727', F, 'P.5.6.5', 'A student sits on a sled at the top of a snowy hill. The sled slides down the hill and then coasts onto flat ground covered with gravel, where it stops. Complete the sentences.',
    'At the top of the hill, the sled has the most {0} energy. As the sled slides down and speeds up, that energy changes into {1} energy. On the gravel, the force of {2} slows the sled. A sled that carries two students has {3} energy at the top of the same hill.',
    [['kinetic', 'potential'], ['kinetic', 'potential'], ['gravity', 'friction', 'magnetism'], ['less', 'the same', 'more']], ['potential', 'kinetic', 'friction', 'more'],
    'Step 1: Think about where the sled is highest and where it is moving fastest.\nStep 2: At the top the sled is high but not yet moving, so its energy is stored energy of position: potential energy. As it slides down and speeds up, that energy changes into energy of motion: kinetic energy.\nStep 3: Gravel rubs against the sled. That rubbing force is friction, and it slows the sled. Two students have more mass than one, so the sled has more energy at the top of the same hill.\nWhy: The higher and heavier an object is, the more potential energy it has. That energy changes into kinetic energy as the object moves down, and friction takes kinetic energy away.'),
  // ===== Photosynthesis, ecosystems and food webs (L.5.3A, L.5.3B) =====
  drag('s5-0728', O, 'L.5.3A.1', 'Drag each item to show its part in photosynthesis.',
    ['Carbon dioxide', 'Oxygen', 'Water', 'Sugar', 'Light energy'],
    ['The plant uses this', 'The plant makes this'], [0, 1, 0, 1, 0],
    'Step 1: Sort the items into what goes into the leaf and what comes out of the process.\nStep 2: A plant takes in carbon dioxide from the air and water from the soil, and it uses light energy.\nStep 3: With these, the plant makes sugar, which is its food, and oxygen, which it gives off into the air.\nWhy: In photosynthesis, a plant uses light energy to change carbon dioxide and water into sugar and oxygen. The sugar stores the energy the plant needs to live and grow.'),
  two('s5-0729', O, 'L.5.3A.2', ['Astronauts on the International Space Station grow lettuce in a small plant chamber. The chamber is indoors and gets no direct sunlight. Electric lights shine on the plants, and water and fertilizer are supplied to the roots. How can the lettuce carry out photosynthesis without direct sunlight?',
      ['The plants take their energy from the fertilizer instead of from light.', 'Plants in space do not need energy to grow.', 'The water gives the plants the energy they need.', 'The electric lights give the plants the light energy they need.'], 3],
    ['A student wants to test the idea in Part A at home with two bean plants of the same size. Which plan is the best test?', ['Give one plant water and a lamp, and give the other plant no water and no lamp.', 'Give both plants the same soil and water. Put one under a lamp and the other in a dark closet.', 'Put both plants under the same lamp and give them the same water.', 'Put one plant in a large pot and the other in a small pot in the same dark closet.'], 1],
    'Step 1: Ask what a plant must have for photosynthesis, and what in the chamber could supply it.\nStep 2: Photosynthesis needs light energy, but the light does not have to come straight from the Sun. The electric lights supply it. Fertilizer and water are materials the plant needs, not its source of energy.\nStep 3: A fair test changes only the light. Both bean plants get the same soil and water, one is under a lamp and one is in a dark closet.\nWhy: Plants use light energy to make their food. Where sunlight does not reach, artificial light can take its place.'),
  { id: 's5-0730', cat: O, type: 'match', grid: true, align: { 'FL-BEST': 'L.5.3B.1', TEKS: 'L.5.3B.1' }, stem: 'Choose the ecosystem where each living thing is best suited to live.',
    rows: [['A cactus that stores water in its thick stem'], ['A fox with thick fur that turns white in winter'], ['A fish that breathes with gills in slow, muddy water'], ['A tall tree with broad leaves that gets heavy rain almost every day']],
    opts: ['Tundra', 'Tropical rain forest', 'Desert', 'River'], answer: ['Desert', 'Tundra', 'River', 'Tropical rain forest'],
    why: 'Step 1: For each living thing, find the clue about what its home is like: dry, cold, under water, or wet and warm.\nStep 2: Storing water helps a cactus live where rain is rare, in a desert. Thick fur that turns white helps a fox stay warm and hidden in the snowy tundra.\nStep 3: Gills take oxygen from water, so the fish lives in a river. A tree with broad leaves and rain almost every day grows in a tropical rain forest.\nWhy: Each ecosystem has its own climate, and the living things there have features that fit it.' },
  two('s5-0731', O, 'L.5.3B.4', ['In a lake, algae are eaten by small fish. The small fish are eaten by bass. People catch the bass to eat. What is the position of people in this food web?',
      ['Producers that make their own food', 'Consumers that eat other consumers', 'Decomposers that break down dead material', 'Consumers that eat only producers'], 1],
    ['For many years, people catch far more bass from the lake than before. What is the most likely effect on the food web?', ['The algae disappear, because bass make the algae.', 'Nothing changes, because people are not part of the food web.', 'Fewer bass are left to eat the small fish, so the number of small fish rises.', 'The small fish start to eat the bass, so the number of bass falls even more.'], 2],
    'Step 1: Trace the path of food in the lake: what makes food, and what eats what.\nStep 2: Algae are producers. Small fish eat the algae, bass eat the small fish, and people eat the bass. People do not make their own food, and here they eat an animal, so they are consumers that eat other consumers.\nStep 3: If people remove many more bass, fewer bass are left to eat the small fish. More small fish survive, so their number rises.\nWhy: People are part of food webs. When people take many of one kind of living thing, the living things it eats and the ones that eat it are affected too.'),
  // ===== Earth and the universe (E.5.8A, E.5.8B) and preparing for disasters (E.5.10) =====
  two('s5-0732', E, 'E.5.8A.1', ['A class builds a scale model of the solar system. The table compares the width of some planets with the width of Earth. In the model, a ball 2 centimeters wide stands for Earth. About how wide should the ball for Jupiter be?',
      ['About 22 centimeters', 'About 11 centimeters', 'About 13 centimeters', 'About 2 centimeters'], 0],
    ['In the same model, Earth is placed 1 meter from the Sun. Jupiter is about 5 times farther from the Sun than Earth is. Where should the class place Jupiter?', ['About 1 meter from the Sun', 'Between the Sun and Earth', 'About 6 meters from Earth, on any side', 'About 5 meters from the Sun'], 3],
    'Step 1: In a scale model, every width is multiplied by the same number, and so is every distance.\nStep 2: The table shows that Jupiter is about 11 times as wide as Earth. The Earth ball is 2 centimeters wide, and 11 × 2 = 22, so the Jupiter ball should be about 22 centimeters wide.\nStep 3: Jupiter is about 5 times farther from the Sun than Earth. Earth is 1 meter from the Sun in the model, and 5 × 1 = 5, so Jupiter goes about 5 meters from the Sun.\nWhy: A scale model keeps the real sizes and distances in the same proportion, so it shows how the planets truly compare.',
    T(['Planet', 'Width compared with Earth'], [['Mars', 'About half as wide'], ['Earth', '1'], ['Neptune', 'About 4 times as wide'], ['Jupiter', 'About 11 times as wide']])),
  drop('s5-0733', E, 'E.5.8A.3', 'On clear nights, a student in Mississippi looks at the sky at 9 p.m. In January she sees the constellation Orion high in the sky. In July she cannot find Orion in the evening sky. Complete the sentences.',
    'In July, the stars of Orion {0}. Orion cannot be seen at night in July because Earth has moved along its {1} around the Sun, so the night side of Earth faces a {2} part of space. Next January, Orion will {3}.',
    [['have burned out', 'are still there', 'have moved to another galaxy'], ['shadow', 'orbit', 'axis'], ['different', 'darker'], ['still be hidden', 'have a new shape', 'be in the evening sky again']], ['are still there', 'orbit', 'different', 'be in the evening sky again'],
    'Step 1: Think about what changes between January and July: the stars, or the place where Earth is.\nStep 2: The stars of Orion are still there in July. Earth travels along its orbit around the Sun, and in half a year it moves to the other side of the Sun.\nStep 3: In July the night side of Earth faces a different part of space, and Orion is in the daytime sky. One year after January, Earth is back in the same place, so Orion will be in the evening sky again.\nWhy: The constellations we can see at night change with the seasons because Earth orbits the Sun once each year.'),
  two('s5-0734', E, 'E.5.8A.4', ['Long before compasses and satellites, sailors in the northern half of the world steered at night by the North Star. During the night, other stars appear to circle slowly around the sky, but the North Star stays in almost the same place. How did the North Star help sailors?',
      ['It lit the sea so that they could see other ships.', 'It showed them how deep the water was.', 'It showed them which direction is north.', 'It showed them when the Sun would rise.'], 2],
    ['Which fact from the passage explains why the North Star is useful for finding direction?', ['Other stars appear to circle slowly around the sky.', 'The North Star stays in almost the same place all night.', 'Sailors had no compasses.', 'Sailors steered at night.'], 1],
    'Step 1: Ask what makes a good signpost: something that moves, or something that stays put.\nStep 2: The North Star stays in almost the same place in the sky, above the north end of the world. A sailor who faces it is facing north.\nStep 3: So the North Star showed sailors which direction is north, and the reason is that it stays in almost the same place all night.\nWhy: Careful study of the stars gave people a way to find direction and explore far from home.'),
  drag('s5-0735', E, 'E.5.8B.2', 'Drag each description to the kind of eclipse it matches.',
    ['The Moon passes between the Sun and Earth', 'Earth passes between the Sun and the Moon', 'The shadow of the Moon falls on part of Earth', 'The shadow of Earth covers the full moon', 'The Moon can look reddish'],
    ['Solar eclipse', 'Lunar eclipse'], [0, 1, 0, 1, 1],
    'Step 1: Name the object that is hidden or darkened in each kind of eclipse.\nStep 2: In a solar eclipse the Sun is hidden. The Moon passes between the Sun and Earth, and the shadow of the Moon falls on part of Earth.\nStep 3: In a lunar eclipse the Moon is darkened. Earth passes between the Sun and the Moon, the shadow of Earth covers the full moon, and the Moon can look reddish.\nWhy: An eclipse happens when the Sun, Earth and the Moon line up, so that one of them blocks sunlight from reaching another.'),
  { id: 's5-0736', cat: E, type: 'match', grid: true, align: { 'FL-BEST': 'E.5.8B.4', TEKS: 'E.5.8B.4' }, stem: 'People have explained the motion of the Sun and the planets in different ways. Choose the model that each statement belongs to.',
    rows: [['Long ago, Aristotle taught that Earth stands still at the center.'], ['Ptolemy described the Sun and the planets circling Earth.'], ['Copernicus wrote that Earth and the other planets circle the Sun.'], ['Galileo saw through a telescope that moons circle Jupiter, so not everything circles Earth.']],
    opts: ['Earth-centered model', 'Sun-centered model'], answer: ['Earth-centered model', 'Earth-centered model', 'Sun-centered model', 'Sun-centered model'],
    why: 'Step 1: For each statement, find what is said to be at the center.\nStep 2: Aristotle and Ptolemy put Earth at the center, with the Sun and planets circling it. That is the Earth-centered model.\nStep 3: Copernicus put the Sun at the center, with Earth as one of the planets circling it. Galileo found evidence for this with his telescope: moons that circle Jupiter, not Earth. Those two belong to the Sun-centered model.\nWhy: Our understanding of the solar system changed over time as people gathered new evidence with new tools.' },
  multi('s5-0737', E, 'E.5.10.2', 'A town on the Mississippi coast is making a plan to get ready for hurricanes. Select the TWO actions that would best help the town withstand a hurricane.',
    ['Plant a flower garden in front of the town hall.', 'Mark evacuation routes and tell each family which evacuation zone it lives in.', 'Wait until a storm arrives to decide what to do.', 'Put storm shutters on the windows of the school that will be used as a shelter.', 'Build new houses closer to the beach.'], [1, 3],
    'Step 1: Think about the two main dangers of a hurricane: strong wind and rising water.\nStep 2: Marked evacuation routes and known zones let families leave quickly and safely before the water rises. Storm shutters protect the windows of the shelter from the wind.\nStep 3: A flower garden does not protect anyone. Waiting for the storm leaves no time to act, and houses closer to the beach are in more danger from rising water.\nWhy: A community can lower the harm from a natural disaster by planning and building for it before it happens.')
];
for (const it of NEW) { it.nat = true; it.ms = true; it.points = 2; it.diff = it.type === 'ebsr' || it.fig ? 3 : 2; B.items.push(it); }
// Topic practice: each Mississippi code joins the topic it belongs to.
const TP = window.OWL_TOPICS.S5, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('part', ['P.5.5A.1']); join('matter', ['P.5.5A.4']); join('mix', ['P.5.5B.2', 'P.5.5B.3', 'P.5.5B.4']); join('force', ['P.5.6.3', 'P.5.6.4', 'P.5.6.5']);
join('grow', ['L.5.3A.1', 'L.5.3A.2']); join('eco', ['L.5.3B.1', 'L.5.3B.4']); join('solar', ['E.5.8A.1', 'E.5.8B.4']); join('stars', ['E.5.8A.3', 'E.5.8A.4']);
join('sky', ['E.5.8B.2']); join('land', ['E.5.10.2']);
}
