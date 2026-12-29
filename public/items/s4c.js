/* Grade 4 science, part 3: two-point questions for every topic, soil, and maps of Earth's features.

   WHY: Alabama's Grade 4 ACAP Summative science test has 56 questions that count, 4 of them worth two points, in four
   categories: Energy; Waves and Their Applications in Technologies for Information Transfer; From Molecules to
   Organisms: Structures and Processes; and Earth's Systems (Alabama State Department of Education, 2024 Summative Test
   Blueprints, Science; Alabama Course of Study standards 4.PS.1 to 4.ES.17, read 2026-12-24 from the state's
   performance level descriptors). The grade 4 bank had no two-point questions, nothing on the properties of soil
   (standard 4.ES.13) and only two questions on map patterns. These questions are for every state's grade 4 practice.

   Every question and data table is Owlmark's own. Test data are made up for practice. No state or vendor question
   was copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-24, plus the sources listed in s4.js and s4b.js for energy, waves, light,
   codes, body structures, the senses, erosion and the Ring of Fire):
   - USDA Natural Resources Conservation Service, "Urban Soil Primer" (soil is made of air, water, living and dead
     organisms and mineral matter; rock breaks down into sand, and sand into silt and clay; sand is the largest
     particle and clay the smallest; water drains most freely through sand; clay holds more water; organic matter
     is the decomposed remains of living things and holds water and nutrients)
     https://www.nrcs.usda.gov/sites/default/files/2023-01/Urban-Soil-Primer-Homeowners-and-Renters.pdf
   - Next Generation Science Standards, grade 4 Earth's Systems, core idea ESS2.B (most earthquakes and volcanoes occur
     in bands, often along the boundaries between continents and oceans; major mountain chains form inside continents
     or near their edges) and 4-ESS3-2 (people cannot stop natural hazards but can reduce their effects) */
{
const { mc, multi, drag, drop, two } = window.OWL_SCI;
const P = 'ps', L = 'ls', E = 'es', P2 = { points: 2, diff: 3 }, B = window.OWL_BANK.S4;
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const SP = '4-PS3-1', ET = '4-PS3-2', DV = '4-PS3-4', WV = '4-PS4-1', LI = '4-PS4-2', CD = '4-PS4-3', ST = '4-LS1-1', SN = '4-LS1-2', ER = '4-ESS2-1', MP = '4-ESS2-2', HZ = '4-ESS3-2';
const NEW = [
  // ===== Energy =====
  two('s4-0111', P, SP,
    ['A student rolls the same ball into a block of clay at three speeds. The table shows how deep a dent the ball makes. What pattern do the data show?', ['The faster the ball moves, the deeper the dent.', 'The slower the ball moves, the deeper the dent.', 'The speed of the ball does not change the dent.', 'The dent is deepest at the medium speed.'], 0],
    ['What does the pattern show about the energy of the ball?', ['A slow ball has the most energy.', 'A ball has energy only when it stops.', 'The faster the ball moves, the more energy it has.', 'The ball has the same energy at every speed.'], 2],
    'Step 1: Read down the table. Compare the speed in each row with the depth of the dent.\nStep 2: Slow gives a 2 millimeter dent, medium gives 5 millimeters, and fast gives 9 millimeters. A faster ball makes a deeper dent.\nStep 3: Making a dent takes energy. A deeper dent means the ball had more energy to give to the clay.\nWhy: The faster an object moves, the more energy it has.',
    { ...P2, fig: tbl(['Speed of the ball', 'Depth of the dent'], [['Slow', '2 millimeters'], ['Medium', '5 millimeters'], ['Fast', '9 millimeters']], 'One ball, three speeds') }),
  drag('s4-0112', P, ET, 'Energy can move from place to place in different ways. Drag each example to the way the energy moves.',
    ['A doorbell is heard in the next room.', 'A wire carries energy from a battery to a motor.', 'A spoon left in hot soup becomes warm.', 'A solar calculator works under a lamp.'],
    ['Sound', 'Light', 'Heat', 'Electric current'], [0, 3, 2, 1],
    'Step 1: For each example, ask what carries the energy from one place to the other.\nStep 2: The doorbell is heard, so sound carries the energy. A wire from a battery carries an electric current.\nStep 3: The hot soup warms the spoon, so the energy moves as heat. The lamp shines on the calculator, so light carries the energy.\nWhy: Energy can be moved from place to place by sound, light, heat and electric currents.', P2),
  two('s4-0113', P, DV,
    ['A student builds a small fan. A solar panel is wired to a motor, and the motor turns the blades. Which list shows the changes in energy, in order?', ['Motion, then light, then electrical energy', 'Light, then electrical energy, then motion', 'Electrical energy, then light, then motion', 'Sound, then heat, then light'], 1],
    ['The fan spins slowly indoors. The student wants it to spin faster without changing the motor. Which change should she test first?', ['Paint the blades a new color.', 'Use longer wires.', 'Move the solar panel into brighter light.', 'Cover half of the solar panel with a card.'], 2],
    'Step 1: Follow the energy from where it starts to where it ends up.\nStep 2: Light shines on the solar panel. The panel changes the light into electrical energy, which travels through the wires. The motor changes it into motion.\nStep 3: To get more motion out, put more energy in. Brighter light on the panel gives more energy.\nWhy: A device can change energy from one form to another. To improve a device, test a change to the energy going in.', P2),
  // ===== Waves, light and codes =====
  two('s4-0114', P, WV,
    ['The table describes two waves in a pond. Which statement compares them correctly?', ['Wave B is taller, and its crests are farther apart.', 'Wave A is taller, and its crests are closer together.', 'Wave A is taller, and its crests are farther apart.', 'The two waves are the same.'], 2],
    ['A cork floats on the pond as wave A passes. What does the cork do?', ['It moves up and down and stays in about the same place.', 'It rides on the wave all the way to the shore of the pond.', 'It sinks to the bottom.', 'It does not move at all.'], 0],
    'Step 1: Read each row of the table. One column tells how tall the wave is, and the other tells how far apart the crests are.\nStep 2: Wave A is 6 centimeters tall and wave B is 2 centimeters tall, so A is taller. The crests of A are 40 centimeters apart and those of B are 15, so the crests of A are farther apart.\nStep 3: A wave moves energy across the water. The water itself, and a cork on it, only moves up and down.\nWhy: Waves differ in height (amplitude) and in the distance between crests (wavelength). A wave carries energy, not the water, from place to place.',
    { ...P2, fig: tbl(['Wave', 'Height of the wave', 'Distance from one crest to the next'], [['A', '6 centimeters', '40 centimeters'], ['B', '2 centimeters', '15 centimeters']], 'Two waves in a pond') }),
  drop('s4-0115', P, LI, 'Complete the sentences about how we see.', 'A lamp is on in a room. You can see a book because light from the lamp {0} the book and then {1} your eyes. If the lamp is turned off and the room is completely dark, you {2} see the book.',
    [['bounces off', 'stays inside'], ['enters', 'comes out of'], ['cannot', 'can still']], ['bounces off', 'enters', 'cannot'],
    'Step 1: Trace the path of the light, starting at the lamp.\nStep 2: Light from the lamp hits the book and bounces off it. Some of that light travels to your eyes and enters them.\nStep 3: With no light in the room, nothing bounces off the book, so no light from it reaches your eyes.\nWhy: We see an object when light that reflects from it enters our eyes. Eyes do not send out light.', P2),
  multi('s4-0116', P, CD, 'People can send information by using a pattern. Select the TWO examples in which a pattern carries a message.',
    ['A drummer beats long and short sounds that stand for letters.', 'A campfire gives off smoke all night.', 'A lighthouse lamp shines without changing.', 'A sailor turns a lamp on and off in a set order of long and short flashes.', 'Wind blows across a lake.'], [0, 3],
    'Step 1: A message needs a signal that changes in a way both people have agreed on. Look for a pattern with a meaning.\nStep 2: Long and short drum beats that stand for letters form a code. So do long and short flashes of a lamp.\nStep 3: Steady smoke, a steady light and the wind do not change in an agreed order, so they do not spell out a message.\nWhy: Information can be sent over a distance as a pattern, such as long and short sounds or flashes. The person who receives it turns the pattern back into the message.', P2),
  mc('s4-0117', P, CD, 'Two friends use a flashlight code. The table shows the code for four letters. One friend sends: short, short. Then long. Then short, long. Which word did she send?',
    ['EAT', 'TEA', 'ATE', 'TAN'],
    'Step 1: Break the signal into letters at each pause, and look up each group in the table.\nStep 2: Short, short is E. Long is A. Short, long is T.\nStep 3: Put the letters in the order they were sent: E, A, T.\nWhy: A code is a pattern that both people know. The receiver uses the same table to turn the pattern back into letters.',
    { fig: tbl(['Letter', 'Flashes'], [['A', 'long'], ['E', 'short, short'], ['N', 'long, long'], ['T', 'short, long']], 'Flashlight code') }),
  mc('s4-0118', P, CD, 'Two cabins are on opposite sides of a lake, 2 kilometers apart. The families want to send short messages to each other at night. They cannot run a wire across the lake. Which plan would work best?',
    ['Flash a bright lamp in a code of long and short flashes.', 'Shout the message across the lake as loudly as they can.', 'Hold up a written sign.', 'Tap a code on a cabin wall.'],
    'Step 1: List what the plan must do: work at night, reach 2 kilometers, and use no wire.\nStep 2: A voice and a tapping sound fade long before 2 kilometers. A written sign cannot be read in the dark from far away.\nStep 3: A bright lamp can be seen across a lake at night, and a code of long and short flashes can spell out words.\nWhy: To choose a way to send information, compare each plan with what it must do. Light travels far and can carry a pattern.'),
  mc('s4-0119', P, WV, 'A student holds one end of a rope and shakes it to make waves. She moves her hand up and down the same distance as before, but more times each second. How do the waves on the rope change?',
    ['The crests are closer together.', 'The waves are taller.', 'The crests are farther apart.', 'The waves stop moving.'],
    'Step 1: Decide which part of the wave her hand controls in each way: how far it moves, and how often.\nStep 2: How far her hand moves sets how tall the waves are. That did not change.\nStep 3: Moving her hand more often sends out more waves each second, so they are packed closer together.\nWhy: The height of a wave and the distance between its crests are two different things. Changing how often a wave is made changes the distance between crests.'),
  // ===== Structures and senses =====
  drag('s4-0120', L, ST, 'Drag each structure to the job it does.',
    ['Roots of a tree', 'Heart of a deer', 'Thorns of a rose', 'Lungs of a rabbit'],
    ['Moves blood through the body', 'Takes in water from the soil', 'Brings oxygen into the body', 'Protects against being eaten'], [1, 0, 3, 2],
    'Step 1: Think about where each structure is and what would go wrong without it.\nStep 2: Roots are in the soil and take in water. The heart is a pump that moves blood through the body.\nStep 3: Thorns are sharp, so they protect a plant from animals that would eat it. Lungs bring oxygen from the air into the body.\nWhy: Plants and animals have structures inside and outside their bodies. Each one does a job that helps the living thing survive and grow.', P2),
  two('s4-0121', L, SN,
    ['A girl sees a ball flying toward her and ducks. Which list shows what happens, in order?', ['Her muscles move first, then her brain decides what to do, and then her eyes take in light and send a signal to the ball.', 'Her eyes take in light, nerves carry a signal to her brain, her brain decides, and a signal goes to her muscles.', 'Her brain sends light to the ball, and the ball changes direction.', 'Her eyes send a signal straight to the ball.'], 1],
    ['The next day she hears someone shout "Heads up!" and ducks before she even sees a ball. What is the best explanation?', ['Her ears can see the ball.', 'Her muscles work without her brain when she is in a hurry or afraid.', 'Her brain used a memory of what the shout meant to guide what she did.', 'Sound cannot reach the brain.'], 2],
    'Step 1: Start with the sense organ that picks up the information, and follow the signal.\nStep 2: Light from the ball enters her eyes. Nerves carry a signal to her brain. Her brain works out what it means and sends a signal to her muscles, and she ducks.\nStep 3: The shout enters through her ears. Her brain remembers what that shout meant before, so she ducks right away.\nWhy: Animals get information through their senses, process it in the brain, and respond. The brain also uses memories to guide what the animal does.', P2),
  // ===== Soil (weathering makes the rock part of soil) =====
  mc('s4-0122', E, ER, 'Students pour 100 milliliters of water onto three kinds of soil in funnels and time how long the water takes to drain through. The table shows their data. Which soil has the largest grains?',
    ['Sandy soil', 'Clay soil', 'Garden soil', 'All three have grains of the same size.'],
    'Step 1: Find the soil that let the water through fastest.\nStep 2: Water drained through the sandy soil in 10 seconds. The garden soil took 60 seconds and the clay soil took 300 seconds.\nStep 3: Large grains leave large spaces between them, and water runs through large spaces quickly. So the sandy soil has the largest grains.\nWhy: Sand grains are the largest pieces in soil, and clay pieces are the smallest. Water drains fast through sand and very slowly through clay.',
    { fig: tbl(['Soil', 'Time for the water to drain through', 'Water that stayed in the soil'], [['Sandy soil', '10 seconds', '20 milliliters'], ['Garden soil', '60 seconds', '50 milliliters'], ['Clay soil', '300 seconds', '70 milliliters']], 'Water and three soils') }),
  mc('s4-0123', E, ER, 'A class wants to find out which of three soils holds the most water. What must the students keep the same for the test to be fair?',
    ['The amount of soil in each cup and the amount of water poured on it', 'The kind of soil in each cup', 'The color of each soil', 'The amount of water that drains out of each cup and the kind of soil in it'],
    'Step 1: Name the one thing the class is changing on purpose and the one thing it is measuring.\nStep 2: The class changes the kind of soil. It measures how much water each soil holds.\nStep 3: Everything else must be the same for every cup: the amount of soil, the amount of water, and the kind of cup.\nWhy: In a fair test, only one thing is changed. Then any difference in the result is caused by that one thing.'),
  two('s4-0124', E, ER,
    ['A student puts soil and water in a clear jar, shakes it and lets it stand for a day. The soil settles in layers. Sand is on the bottom, then silt, then clay on top. Why is the sand on the bottom?', ['Sand grains are the smallest, so they settle last.', 'Sand floats on water.', 'Sand dissolves in water.', 'Sand grains are the largest, so they settle first.'], 3],
    ['Dark bits float on top of the water in the jar. They are pieces of dead leaves and roots. What does this part of the soil do?', ['It holds water and nutrients that plants need.', 'It turns into sand.', 'It keeps water and air out of the soil in winter.', 'It makes the soil harder than rock.'], 0],
    'Step 1: Think about which pieces would drop through water fastest.\nStep 2: The largest, heaviest pieces settle first. Sand grains are the largest pieces in soil, so they end up on the bottom. Tiny clay pieces settle last.\nStep 3: The dark floating bits were once alive. As dead leaves and roots break down, they become part of the soil and hold water and nutrients.\nWhy: Soil is a mixture of small pieces of rock (sand, silt and clay), the remains of living things, water and air.', P2),
  mc('s4-0125', E, ER, 'Most of the sand, silt and clay in soil began as solid rock. What turned the rock into these small pieces?',
    ['Weathering broke the rock down over a very long time.', 'Plants made the pieces from sunlight.', 'The pieces fell with the rain.', 'Animals carried the pieces up from deep underground.'],
    'Step 1: Ask what can break solid rock into smaller and smaller pieces.\nStep 2: Water freezing in cracks, moving water, wind and plant roots all break rock a little at a time.\nStep 3: Over a very long time, rock becomes sand, and sand becomes the even smaller pieces called silt and clay.\nWhy: Weathering breaks rock into small pieces. Those pieces are the rock part of soil.'),
  // ===== Maps of Earth's features and natural hazards =====
  mc('s4-0126', E, MP, 'A world map shows every volcano as a red dot. Most of the red dots form long lines around the edges of the Pacific Ocean. What does this pattern show?',
    ['Volcanoes are found mostly in bands, often where oceans and continents meet.', 'Volcanoes are spread evenly over Earth.', 'Volcanoes are found only in the middle of continents, far away from any ocean.', 'Volcanoes are found only in cold places.'],
    'Step 1: Describe where the dots are and where they are not.\nStep 2: The dots are not spread evenly. They form lines, and many lines follow the edges of the Pacific Ocean.\nStep 3: So volcanoes occur in bands, and the bands often lie where an ocean meets a continent.\nWhy: Maps show that most volcanoes and earthquakes happen in bands, often along the boundaries between continents and oceans.'),
  mc('s4-0127', E, MP, 'The table shows how many earthquakes were recorded in four places in one year. A map shows that two of the places are on the coast beside a chain of volcanoes, and two are far inland. Which two places are most likely on the coast beside the volcanoes?',
    ['Places A and C', 'Places B and D', 'Places A and B', 'Places C and D'],
    'Step 1: Sort the four places into two groups by the number of earthquakes.\nStep 2: Places A and C had 140 and 95 earthquakes. Places B and D had 2 and 4.\nStep 3: Earthquakes and volcanoes tend to occur in the same bands. So the two places with many earthquakes are most likely the ones beside the chain of volcanoes.\nWhy: Earthquakes and volcanoes are found in many of the same places. Maps of both show the same bands.',
    { fig: tbl(['Place', 'Earthquakes recorded in one year'], [['A', '140'], ['B', '2'], ['C', '95'], ['D', '4']], 'Earthquakes in four places') }),
  mc('s4-0128', E, MP, 'A student studies a map that shows the height of the land on every continent. Which pattern will she most likely find for the highest mountains?',
    ['They form long chains, often near the edges of continents.', 'They stand alone, one at a time, far from other mountains.', 'They are found only on islands.', 'They are spread evenly across every continent.'],
    'Step 1: Think about the shape that mountains make on a map: single dots or long lines.\nStep 2: Mountains are usually found in groups that stretch for hundreds or thousands of kilometers. These are called mountain chains or ranges.\nStep 3: Many of the great chains run along or near the edge of a continent, and others cross the inside of a continent.\nWhy: Maps of Earth\'s features show patterns. Major mountain chains form inside continents or near their edges.'),
  two('s4-0129', E, HZ,
    ['A town is in a place that has strong earthquakes. People cannot stop an earthquake. Which plan would do the most to reduce the harm?', ['Build taller buildings with more glass.', 'Build buildings with strong frames that can bend a little without breaking.', 'Move all of the town\'s buildings closer together so that they touch each other.', 'Paint a warning on the streets.'], 1],
    ['Another town is beside a river that floods every few years. Which plan would do the most to reduce flood damage to new houses?', ['Build the houses on raised ground or on tall posts.', 'Build the houses with flat roofs.', 'Plant flowers in front of each house.', 'Build the houses as close to the river as possible.'], 0],
    'Step 1: For each hazard, name what does the damage. In an earthquake it is shaking. In a flood it is rising water.\nStep 2: A building with a strong frame that bends a little can ride out the shaking instead of cracking apart.\nStep 3: A house on raised ground or on posts sits above the water when the river rises.\nWhy: People cannot stop earthquakes or floods, but they can design buildings and towns that reduce the damage.', P2)
];
for (const it of NEW) { if (!it.diff) it.diff = 2; B.items.push(it); }
}
