/* Grade 5 science, Ohio supplement: 22 two-part questions worth 2 points, written to Ohio's grade 5 content statements.

   WHY: Ohio's Grade 5 Science test follows Ohio's Learning Standards for Science (2018), grade 5 only: 5.ESS.1 the solar
   system, 5.ESS.2 the Sun is one of many stars, 5.ESS.3 cycles and patterns of Earth and Sun, 5.LS.1 roles of organisms
   in an ecosystem, 5.LS.2 energy in organisms, 5.PS.1 mass, force and motion, 5.PS.2 light and sound. Ohio's practice
   test (read for question types only, from Nick's OH OST folder) uses many two-part questions, and the bank had only five
   two-point questions on these statements. No Ohio question was copied: every question, table and number set here is
   Owlmark's own, and the shadow, plant, cart, car and ruler data are made up for practice.

   Codes are Ohio's content statement codes. The flags nat and oh keep these questions on Ohio's test and in topic
   practice. The answer positions below are final (this file loads after OWL_SCI.finish('S5') has run).

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - NASA Space Place, How Long is a Year on Other Planets? (Mercury 88 Earth days, Venus 225, Earth 365, Mars 687,
     Jupiter 4,333; a closer planet has a shorter path and moves faster because the Sun's gravity pulls on it harder)
     https://spaceplace.nasa.gov/years-on-other-planets/en/
   - NASA Space Place, What Is a Light-Year? (sunlight takes about 8.3 minutes to reach Earth; the next closest star,
     Proxima Centauri, is about 4.3 light-years away; Polaris is about 320 light-years away)
     https://spaceplace.nasa.gov/light-year/en/
   - NOAA SciJinks, Why does Earth have Seasons? (Earth's axis is tilted about 23.5 degrees; the hemisphere tilted toward
     the Sun gets more direct rays and has summer; Earth is closest to the Sun around January and farthest around July,
     so distance does not cause the seasons) https://nesdis.noaa.gov/about/k-12-education/scijinks/why-does-earth-have-seasons
   - OpenStax, Concepts of Biology, 20.1 Energy Flow through Ecosystems (producers capture sunlight; consumers eat
     producers or other consumers; decomposers such as fungi and soil bacteria break down dead organisms and recycle
     their material; arrows in a food web show the direction energy moves)
     https://openstax.org/books/concepts-biology/pages/20-1-energy-flow-through-ecosystems
   - OpenStax, Concepts of Biology, 19.4 Community Ecology (predation; symbiosis: mutualism helps both species, a
     parasite benefits while its host is harmed) https://openstax.org/books/concepts-biology/pages/19-4-community-ecology
   - OpenStax, Physics, 2.2 Speed and Velocity (average speed = distance divided by time)
     https://openstax.org/books/physics/pages/2-2-speed-and-velocity
   - OpenStax, Physics, 16.2 Refraction (light changes direction when it passes from one material into another; a pencil
     in a glass of water looks bent) https://openstax.org/books/physics/pages/16-2-refraction
   - OpenStax, Physics, 14.1 Speed of Sound, Frequency, and Wavelength (a vibrating object makes sound; a higher
     frequency is heard as a higher pitch; shortening the vibrating part of a meter stick raises the pitch)
     https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength
   - NASA Science, Comets (comets are frozen gases, rock and dust that orbit the Sun; near the Sun a comet heats up and
     releases dust and gas, which form a tail that stretches away from the Sun) https://science.nasa.gov/solar-system/comets/
   - NASA Space Place, What Causes the Seasons? (Earth spins, making one complete turn each day, and that is why we have
     day and night) https://spaceplace.nasa.gov/seasons/en/
   - OpenStax, Physics, 14.2 Sound Intensity and Sound Level (the loudness of a sound is related to how energetically
     its source is vibrating; the energy of a sound wave grows with its amplitude)
     https://openstax.org/books/physics/pages/14-2-sound-intensity-and-sound-level
   - OpenStax, Concepts of Biology, 20.1 as above for decomposers and for energy that enters food webs from the Sun. Counts, masses and distances in the tables are made up for practice. */
{
const { two } = window.OWL_SCI;
const B = window.OWL_BANK.S5, F = 'fme', O = 'oe', E = 'es';
const T = (h, rows, title) => ({ fig: { k: 'tbl', h, rows, ...(title ? { title } : {}) } });
const NEW = [
  two('s5-0773', E, '5.ESS.1',
    ['The table shows four planets in order from the Sun. Which pattern does the table show?',
      ['Planets closer to the Sun take more days to orbit it.', 'Every planet takes the same number of days to orbit the Sun.', 'Planets farther from the Sun take more days to orbit it.', 'The number of days does not follow any pattern.'], 2],
    ['Jupiter is the fifth planet from the Sun. Based on the pattern, which is the best prediction for Jupiter?',
      ['It takes fewer than 88 days to orbit the Sun.', 'It takes more than 687 days to orbit the Sun.', 'It takes exactly 365 days to orbit the Sun.', 'It takes between 225 and 365 days to orbit the Sun.'], 1],
    'Step 1: Read down the table. As the planets get farther from the Sun, what happens to the number of days?\nStep 2: The table shows 88, 225, 365 and 687 days. The numbers get larger each time. So the answer to Part A is that planets farther from the Sun take more days to orbit it.\nStep 3: Jupiter is farther from the Sun than Mars, so it should take longer than the 687 days in the last row of the table. The answer to Part B is that it takes more than 687 days. Jupiter really takes about 4,333 Earth days, which is almost 12 years.\nWhy: A planet that is farther from the Sun has a longer path to travel. It also moves more slowly, because the pull of the Sun\'s gravity on it is weaker.',
    T(['Planet', 'Order from the Sun', 'Days for one orbit'], [['Mercury', '1st', '88'], ['Venus', '2nd', '225'], ['Earth', '3rd', '365'], ['Mars', '4th', '687']], 'Four planets')),
  two('s5-0774', E, '5.ESS.2',
    ['The table shows how long light from three stars takes to reach Earth. Why does the Sun look so much bigger and brighter than the other stars in the table?',
      ['The Sun is the only star that gives off its own light.', 'The Sun is the largest star in the universe.', 'The other stars shine only at night.', 'The Sun is much closer to Earth than the other stars are.'], 3],
    ['Which information from the table best supports the answer to Part A?',
      ['The table lists three different stars.', 'Light from the Sun reaches Earth in minutes, but light from the other stars takes years.', 'Light from Polaris takes longer to reach Earth than light from Proxima Centauri.', 'All three stars give off light that reaches Earth.'], 1],
    'Step 1: Compare the times in the table. Light that takes longer to arrive has come from farther away.\nStep 2: The table shows that light from the Sun takes about 8 minutes. Light from Proxima Centauri takes more than 4 years, and light from Polaris takes about 320 years. So the Sun is far closer than the other stars. The answer to Part A is that the Sun is much closer to Earth than the other stars are.\nStep 3: The evidence is the difference in the table between minutes and years. The answer to Part B is that light from the Sun reaches Earth in minutes, but light from the other stars takes years.\nWhy: The Sun is a star, one of many in the universe. Other stars look like tiny points of light only because they are so far away.',
    T(['Star', 'Time for its light to reach Earth'], [['The Sun', 'about 8 minutes'], ['Proxima Centauri', 'more than 4 years'], ['Polaris (the North Star)', 'about 320 years']], 'Light from three stars')),
  two('s5-0775', E, '5.ESS.3',
    ['On a sunny day, a student measures the shadow of a stick that is 1 meter tall. The table shows her data. At which time in the table was the Sun highest in the sky?',
      ['9 a.m.', '11 a.m.', '1 p.m.', '5 p.m.'], 2],
    ['What causes the length of the shadow to change during the day?',
      ['Earth spins on its axis, so the Sun appears to move across the sky.', 'The Sun travels around Earth once each day.', 'The stick grows and shrinks as the air warms and cools.', 'Earth moves much closer to the Sun in the middle of the day.'], 0],
    'Step 1: Think about a flashlight shining on a pencil. When the light is high above the pencil, is the shadow long or short?\nStep 2: A high light makes a short shadow. The shortest shadow in the table is 60 centimeters, at 1 p.m. So the answer to Part A is 1 p.m.\nStep 3: The Sun only appears to move across the sky. Earth is the one that is turning. The answer to Part B is that Earth spins on its axis, so the Sun appears to move across the sky.\nWhy: Earth turns once on its axis about every 24 hours. That turning causes day and night and makes shadows change length and direction in a pattern that repeats every day.',
    T(['Time', 'Length of the shadow'], [['9 a.m.', '150 centimeters'], ['11 a.m.', '80 centimeters'], ['1 p.m.', '60 centimeters'], ['3 p.m.', '110 centimeters'], ['5 p.m.', '230 centimeters']], 'Shadow of a 1-meter stick')),
  two('s5-0776', E, '5.ESS.3',
    ['The table compares Earth in June and in December. Which statement explains why Ohio has summer in June?',
      ['Earth is much closer to the Sun in June than in December, so more heat reaches Ohio.', 'The north end of Earth\'s axis is tilted toward the Sun, so sunlight hits Ohio more directly.', 'The Sun gives off more light and heat in June than it does in December.', 'Earth spins more slowly on its axis in June, so each day has more time to warm up.'], 1],
    ['Which fact from the table shows that the distance from the Sun does NOT cause summer in Ohio?',
      ['Earth\'s axis is tilted in both June and December.', 'June and December are six months apart.', 'Earth is a little farther from the Sun in June than in December.', 'The north end of the axis is tilted away from the Sun in December.'], 2],
    'Step 1: Read both rows of the table. One row is about the tilt of Earth\'s axis, and one is about distance. Ask which one matches summer in Ohio.\nStep 2: The table shows that in June the north end of the axis is tilted toward the Sun. Ohio is in the northern half of Earth, so sunlight hits it more directly. The answer to Part A is that the north end of Earth\'s axis is tilted toward the Sun, so sunlight hits Ohio more directly.\nStep 3: If distance caused summer, Earth would have to be closest to the Sun in June. The table shows the opposite. The answer to Part B is that Earth is a little farther from the Sun in June than in December.\nWhy: Seasons come from the tilt of Earth\'s axis as Earth orbits the Sun. The half of Earth that is tilted toward the Sun gets more direct sunlight and has summer.',
    T(['', 'June', 'December'], [['North end of Earth\'s axis', 'tilted toward the Sun', 'tilted away from the Sun'], ['Earth\'s distance from the Sun', 'a little farther', 'a little closer']], 'Earth in June and December')),
  two('s5-0777', O, '5.LS.1',
    ['The table shows how four living things in a pond get their energy. Which living thing in the table is a decomposer?',
      ['Algae', 'Tadpole', 'Heron', 'Bacteria in the mud'], 3],
    ['What would most likely happen in the pond if the decomposers were gone?',
      ['Dead plants and animals would pile up, and their nutrients would not return to the pond.', 'The algae would no longer need sunlight to make food, so they would grow in deep water.', 'The herons would begin to make their own food and would stop hunting in the pond.', 'The tadpoles would stop eating algae right away and would eat mud instead.'], 0],
    'Step 1: Read the second column of the table. Look for the living thing that gets energy from things that have died.\nStep 2: The table says the bacteria in the mud break down dead plants and animals. That is the job of a decomposer. The algae are producers, and the tadpole and the heron are consumers. The answer to Part A is the bacteria in the mud.\nStep 3: Without decomposers, nothing would break down dead material. The answer to Part B is that dead plants and animals would pile up, and their nutrients would not return to the pond.\nWhy: Every organism has a role in its ecosystem. Producers make food, consumers eat other living things, and decomposers recycle the matter in dead organisms so that producers can use it again.',
    T(['Living thing', 'How it gets energy'], [['Algae', 'make their own food using sunlight'], ['Tadpole', 'eats algae'], ['Heron', 'eats frogs and fish'], ['Bacteria in the mud', 'break down dead plants and animals']], 'Life in a pond')),
  two('s5-0778', O, '5.LS.1',
    ['The table describes three pairs of living things. In which pair do both living things benefit?',
      ['Bee and apple blossom', 'Tick and deer', 'Hawk and mouse', 'None of the pairs'], 0],
    ['Which word describes the tick in the tick and deer pair?',
      ['Producer', 'Decomposer', 'Parasite', 'Prey'], 2],
    'Step 1: For each row of the table, ask two questions: does the first living thing gain something, and does the second one gain something or get hurt?\nStep 2: The table says the bee gets nectar and the blossom gets pollen from another flower, which it needs to make seeds. Both gain. The answer to Part A is the bee and apple blossom.\nStep 3: The table says the tick drinks the deer\'s blood and the deer may get sick. A living thing that lives on another one and feeds on it, harming it, is a parasite. The answer to Part B is parasite.\nWhy: Living things in an ecosystem affect each other in different ways. Some relationships help both, some help one and harm the other, and in some one living thing eats the other, as the hawk eats the mouse.',
    T(['Pair', 'What happens'], [['Bee and apple blossom', 'The bee gets nectar. The blossom gets pollen from another flower.'], ['Tick and deer', 'The tick drinks the deer\'s blood. The deer loses blood and may get sick.'], ['Hawk and mouse', 'The hawk catches and eats the mouse.']], 'Three pairs of living things')),
  two('s5-0779', O, '5.LS.2',
    ['In a meadow, grass makes its own food using sunlight. Grasshoppers eat the grass, frogs eat the grasshoppers, and hawks eat the frogs. Where does the energy in the hawk\'s food first come from?',
      ['The frog', 'The soil', 'The Sun', 'The grasshopper'], 2],
    ['Which statement best explains the answer to Part A?',
      ['Hawks rest in sunny places to take in the energy of sunlight through their feathers, and frogs do the same through their skin.', 'Grass uses the energy of sunlight to make food, and that energy is passed along each time one living thing eats another.', 'Frogs make their own food in the water, and that food is passed to the hawks that eat them.', 'Energy starts in the soil, moves up into the roots of the grass and is passed along to the animals.'], 1],
    'Step 1: Trace the food chain backward from the hawk. Keep asking, "Where did this living thing get its energy?"\nStep 2: The hawk gets energy from the frog, the frog from the grasshopper, and the grasshopper from the grass. The grass makes its food using sunlight. So the answer to Part A is the Sun.\nStep 3: The energy moves from one living thing to the next when it is eaten. The answer to Part B is that grass uses the energy of sunlight to make food, and that energy is passed along each time one living thing eats another.\nWhy: Almost every food chain starts with a producer that captures the energy of sunlight. All of the processes inside living things need energy, and that energy can be traced back to the Sun.'),
  two('s5-0780', O, '5.LS.2',
    ['Students grow three groups of the same kind of bean plant. Each group gets the same soil and the same amount of water. Only the hours of light are different. The table shows the results. Which conclusion do the data support?',
      ['The plants grew more when they got more light.', 'The plants grew best in the dark.', 'Light did not affect how the plants grew.', 'The plants needed soil more than they needed light.'], 0],
    ['Which statement explains the result?',
      ['Plants take in food from the lamp through their roots.', 'Light warms the soil, and warm soil is the food that plants eat.', 'Plants in the dark use up their water faster.', 'Plants use the energy of light to make their own food.'], 3],
    'Step 1: Find the one thing that is different for the three groups in the table. Then see how the growth changes with it.\nStep 2: The table shows 8 centimeters of growth with 10 hours of light, 4 centimeters with 5 hours, and only 1 centimeter with no light. More light went with more growth. The answer to Part A is that the plants grew more when they got more light.\nStep 3: Plants are producers. They need light as their source of energy. The answer to Part B is that plants use the energy of light to make their own food.\nWhy: Growing takes energy. A plant gets that energy from the food it makes with light, so a plant kept in the dark soon runs low on food and grows pale and weak.',
    T(['Group', 'Light each day', 'Growth in 2 weeks'], [['A', '10 hours', '8 centimeters'], ['B', '5 hours', '4 centimeters'], ['C', '0 hours', '1 centimeter, pale and weak']], 'Bean plants and light')),
  two('s5-0781', F, '5.PS.1',
    ['Students give three carts the same push on a smooth floor. The carts have different masses. The table shows how far each cart moved in 2 seconds. Which pattern do the data show?',
      ['With the same push, a cart with more mass moves farther.', 'With the same push, a cart with more mass moves a shorter distance.', 'The mass of a cart does not change how it moves.', 'A cart moves only when its mass is less than 2 kilograms.'], 1],
    ['The students want the 4-kilogram cart to move as far in 2 seconds as the 1-kilogram cart did. What should they do?',
      ['Push the 4-kilogram cart with more force.', 'Push the 4-kilogram cart with less force.', 'Add more mass to the 4-kilogram cart.', 'Give the same push on a rougher floor.'], 0],
    'Step 1: Read down the table. As the mass goes up, what happens to the distance?\nStep 2: The table shows 4 meters for the 1-kilogram cart, 2 meters for the 2-kilogram cart and 1 meter for the 4-kilogram cart. The answer to Part A is that with the same push, a cart with more mass moves a shorter distance.\nStep 3: To change the motion of an object with more mass by the same amount, you need a bigger force. The answer to Part B is to push the 4-kilogram cart with more force.\nWhy: How much the motion of an object changes depends on two things: the mass of the object and the amount of force on it. More mass means less change, and more force means more change.',
    T(['Cart', 'Mass', 'Distance in 2 seconds'], [['1', '1 kilogram', '4 meters'], ['2', '2 kilograms', '2 meters'], ['3', '4 kilograms', '1 meter']], 'Three carts, same push')),
  two('s5-0782', F, '5.PS.1',
    ['Three toy cars roll along a straight track. The table shows how far each car went and how long it took. Which car had the greatest speed?',
      ['The red car', 'The blue car', 'The green car', 'The red car and the blue car tied'], 2],
    ['Which calculation shows the speed of the red car?',
      ['12 × 4 = 48 meters each second', '12 − 4 = 8 meters each second', '4 ÷ 12 = about 0.3 meter each second', '12 ÷ 4 = 3 meters each second'], 3],
    'Step 1: Speed tells how far something goes in each second. Which two numbers in the table do you need, and what do you do with them?\nStep 2: Divide the distance by the time for each row of the table. Red: 12 ÷ 4 = 3 meters each second. Blue: 12 ÷ 6 = 2 meters each second. Green: 10 ÷ 2 = 5 meters each second. The answer to Part A is the green car.\nStep 3: For the red car, the distance is 12 meters and the time is 4 seconds. The answer to Part B is 12 ÷ 4 = 3 meters each second.\nWhy: Speed is distance divided by time. The green car went the shortest distance, but it took so little time that it was the fastest.',
    T(['Toy car', 'Distance', 'Time'], [['Red', '12 meters', '4 seconds'], ['Blue', '12 meters', '6 seconds'], ['Green', '10 meters', '2 seconds']], 'Three toy cars')),
  two('s5-0783', F, '5.PS.2',
    ['A student shines a flashlight at three objects in a dark room. The table shows what she sees. Which object reflects most of the light that hits it?',
      ['The flat mirror', 'The black cloth', 'The glass of water', 'None of the objects'], 0],
    ['Why does the pencil look bent?',
      ['The water bends the wood of the pencil.', 'Light changes direction when it passes between water and air.', 'The glass absorbs all of the light from the flashlight.', 'The part of the pencil under the water gives off no light.'], 1],
    'Step 1: Light can bounce off an object, be taken in by it, or pass through it and bend. Match each row of the table to one of these.\nStep 2: The table says the beam bounces off the mirror and makes a bright spot on the wall. Bouncing off is reflection. The answer to Part A is the flat mirror. The black cloth takes in the light, which is why there is no bright spot and the cloth gets warm.\nStep 3: The pencil itself is straight. Light from the part under the water changes direction as it leaves the water, so that part seems to be in a different place. The answer to Part B is that light changes direction when it passes between water and air.\nWhy: Light is a form of energy that behaves in ways we can predict. It can be reflected, absorbed, or bent (refracted) when it passes from one clear material into another.',
    T(['Object', 'What the student sees'], [['Flat mirror', 'The beam bounces off and makes a bright spot on the wall.'], ['Black cloth', 'No bright spot on the wall. The cloth gets warm.'], ['Glass of water with a pencil in it', 'The pencil looks bent at the top of the water.']], 'A flashlight and three objects')),
  two('s5-0784', F, '5.PS.2',
    ['A student holds a plastic ruler flat on a desk so that part of it sticks out over the edge. He flicks the free end and listens. Then he changes how much of the ruler sticks out. The table shows what he hears. Which pattern do the data show?',
      ['A longer vibrating part makes a higher pitch.', 'The length of the vibrating part does not change the pitch.', 'A shorter vibrating part makes a higher pitch.', 'A shorter vibrating part makes no sound at all.'], 2],
    ['What explains the pattern?',
      ['The shorter part vibrates faster, and faster vibrations make a higher pitch.', 'The shorter part vibrates more slowly, and slower vibrations make a higher pitch.', 'The shorter part is heavier, so its sound is louder.', 'The sound does not come from the ruler vibrating.'], 0],
    'Step 1: Read down the table. As the part of the ruler over the edge gets shorter, what happens to the pitch?\nStep 2: The table shows the lowest pitch at 25 centimeters and the highest pitch at 5 centimeters. The answer to Part A is that a shorter vibrating part makes a higher pitch.\nStep 3: Sound is made by vibrations. A short piece of ruler moves back and forth more times each second than a long piece. The answer to Part B is that the shorter part vibrates faster, and faster vibrations make a higher pitch.\nWhy: Sound is a form of energy made by vibrating objects. The pitch of a sound depends on how fast the object vibrates: fast vibrations make high sounds and slow vibrations make low sounds.',
    T(['Ruler over the edge', 'Pitch of the sound'], [['25 centimeters', 'lowest'], ['15 centimeters', 'in between'], ['5 centimeters', 'highest']], 'Sounds from a ruler')),
  two('s5-0785', E, '5.ESS.1',
    ['A comet is a ball of frozen gases, rock and dust that orbits the Sun. The table shows what a comet looked like at three places on its orbit. Which pattern does the table show?',
      ['The tail grows longer as the comet gets closer to the Sun.', 'The tail grows longer as the comet gets farther from the Sun.', 'The tail stays the same length along the whole orbit.', 'The comet has a tail only when it is farthest from the Sun.'], 0],
    ['Which statement best explains the pattern?',
      ['The comet picks up more dust from space as it moves away from the Sun.', 'The comet spins faster and faster when it is far away from the Sun.', 'Heat from the Sun turns some of the ice to gas, and gas and dust stream off the comet.', 'The Sun pulls a piece of itself onto the comet as the comet passes by.'], 2],
    'Step 1: Read the table from the top row to the bottom row. What happens to the tail as the distance gets smaller?\nStep 2: The table shows no tail far from the Sun, a short tail when the comet is closer and a long tail when it is closest. So the answer to Part A is that the tail grows longer as the comet gets closer to the Sun.\nStep 3: A comet is made of frozen gases, rock and dust. Near the Sun it warms up. The answer to Part B is that heat from the Sun turns some of the ice to gas, and gas and dust stream off the comet.\nWhy: Comets are part of the solar system, just like planets and moons. They orbit the Sun, and the Sun\'s energy changes how they look.',
    T(['Place on the orbit', 'Tail'], [['Far from the Sun', 'no tail'], ['Closer to the Sun', 'short tail'], ['Closest to the Sun', 'long tail']], 'One comet at three places')),
  two('s5-0786', E, '5.ESS.2',
    ['A student sets up two flashlights that are exactly alike and looks at them from the same spot. The table shows the results. What do the results show?',
      ['A light looks brighter when it is farther away.', 'A light looks the same from any distance.', 'The far flashlight gives off less light than the near one.', 'A light looks dimmer when it is farther away.'], 3],
    ['The Sun is a star. How do the results help explain why the Sun looks so much brighter than the other stars?',
      ['The Sun is the only star that gives off its own light.', 'The Sun is much closer to Earth than any other star.', 'The other stars shine only at night.', 'The Sun is the largest star in space.'], 1],
    'Step 1: The two flashlights are exactly alike, so they give off the same light. Find the one thing in the table that is different.\nStep 2: The table shows that the flashlight 2 meters away looks bright and the one 20 meters away looks dim. So the answer to Part A is that a light looks dimmer when it is farther away.\nStep 3: Stars work the same way. The answer to Part B is that the Sun is much closer to Earth than any other star. Its light reaches Earth in about 8 minutes. Light from the next nearest star takes more than 4 years.\nWhy: The Sun is one of many stars. Many stars give off as much light as the Sun or more. They look like tiny points only because they are so far away.',
    T(['Flashlight', 'Distance', 'How it looks'], [['1', '2 meters', 'bright'], ['2', '20 meters', 'dim']], 'Two flashlights that are alike')),
  two('s5-0787', E, '5.ESS.3',
    ['A student models day and night with a lamp and a globe. The lamp stands for the Sun. A sticker marks Ohio. At the start, the sticker faces the lamp. Which statement describes the model at the start?',
      ['It is night in Ohio because the sticker is in the light.', 'It is day everywhere on the globe.', 'It is day in Ohio because the sticker is on the lit half of the globe.', 'It is summer in Ohio because the sticker is near the lamp.'], 2],
    ['The student turns the globe halfway around. What does this show?',
      ['About 12 hours have passed, and it is now night in Ohio.', 'About 6 months have passed, and it is now winter in Ohio.', 'About 1 year has passed, and it is day in Ohio again.', 'About 1 hour has passed, and it is still noon in Ohio.'], 0],
    'Step 1: A lamp can light only the half of a ball that faces it. Decide which half the sticker is on at the start.\nStep 2: The sticker faces the lamp, so it is on the lit half. The answer to Part A is that it is day in Ohio because the sticker is on the lit half of the globe.\nStep 3: Earth makes one full turn in one day, which is about 24 hours. Half a turn is about 12 hours, and it carries the sticker to the dark half. So the answer to Part B is that about 12 hours have passed, and it is now night in Ohio.\nWhy: Earth spins like a top. Each place turns toward the Sun and then away from it once every day. That is why day and night repeat in a pattern we can predict.'),
  two('s5-0788', E, '5.ESS.3',
    ['A class in Ohio recorded where the Sun appeared in the sky at three times on one school day. Which statement describes the pattern in the table?',
      ['The Sun appeared to stay in one place all day.', 'The Sun appeared to move across the sky from east to west.', 'The Sun appeared to move across the sky from west to east.', 'The Sun appeared highest in the sky early in the morning.'], 1],
    ['What causes this pattern?',
      ['The Sun travels around Earth once each day.', 'Earth moves closer to the Sun in the morning and farther away in the afternoon.', 'Clouds push the Sun across the sky during the day.', 'Earth spins, so the place where the class stands turns past the Sun.'], 3],
    'Step 1: Read the table in time order. Follow the direction words: east, south, west.\nStep 2: The table shows the Sun low in the east in the morning, high in the south at midday and low in the west in the late afternoon. So the answer to Part A is that the Sun appeared to move across the sky from east to west.\nStep 3: The Sun is not really moving around Earth. The answer to Part B is that Earth spins, so the place where the class stands turns past the Sun.\nWhy: Earth makes one complete turn each day. From the ground it looks as if the Sun moves, but it is the ground that is turning. The same pattern happens every day.',
    T(['Time', 'Where the Sun appeared'], [['8:00 in the morning', 'low in the east'], ['12:30 in the afternoon', 'high in the south'], ['5:00 in the afternoon', 'low in the west']], 'The Sun on one school day')),
  two('s5-0789', O, '5.LS.1',
    ['In a field, grasshoppers eat grass and frogs eat grasshoppers. A disease killed most of the frogs between Year 1 and Year 2. The table shows counts in one part of the field. What happened to the grasshoppers?',
      ['Their number stayed the same.', 'Their number went down a little.', 'Their number went up a lot.', 'They all disappeared from the field.'], 2],
    ['Which statement best explains the change, and what is likely to happen next?',
      ['Fewer frogs ate grasshoppers, so more grasshoppers lived. The grass is likely to be eaten faster.', 'The grasshoppers caught the same disease as the frogs. The grass is likely to grow taller.', 'The frogs started eating grass. The grasshoppers are likely to eat frogs.', 'More frogs ate grasshoppers. The grass is likely to be eaten more slowly.'], 0],
    'Step 1: Compare the two rows of the table. Look at the frogs first and then the grasshoppers.\nStep 2: The table shows that frogs fell from 40 to 5 and grasshoppers rose from 200 to 900. So the answer to Part A is that their number went up a lot.\nStep 3: Frogs are the animals that eat grasshoppers here. The answer to Part B is that fewer frogs ate grasshoppers, so more grasshoppers lived, and the grass is likely to be eaten faster.\nWhy: Every living thing has a role in its ecosystem. When one population changes, the populations that it eats, and the ones that eat it, change too.',
    T(['Year', 'Frogs', 'Grasshoppers'], [['1', '40', '200'], ['2', '5', '900']], 'Counts in one part of a field')),
  two('s5-0790', O, '5.LS.1',
    ['A student filled two bags with 100 grams of dead leaves each. Bag 1 also got a spoonful of damp soil from the forest floor. Bag 2 got a spoonful of the same soil after it had been baked in a hot oven, which kills living things. The table shows the results. What do the results show?',
      ['Leaves break down faster when tiny living things from the soil are present.', 'Leaves break down faster when the soil has been baked in an oven.', 'Leaves do not change at all when they are kept inside a bag.', 'Baking the soil made the leaves in the bag heavier over time.'], 0],
    ['What role do these tiny living things have in a forest?',
      ['They are producers that make their own food from sunlight.', 'They are consumers that hunt and eat other small animals.', 'They are decomposers that return materials from dead things to the soil.', 'They are producers that take the place of the trees.'], 2],
    'Step 1: Find the one thing that was different between the two bags. Then compare how much the leaves changed.\nStep 2: The table shows that the leaves in Bag 1 went from 100 grams to 60 grams. The leaves in Bag 2 went from 100 grams to 98 grams. Only Bag 1 had living soil. So the answer to Part A is that leaves break down faster when tiny living things from the soil are present.\nStep 3: Living things that break down dead plants and animals are called decomposers. The answer to Part B is that they are decomposers that return materials from dead things to the soil.\nWhy: Bacteria and fungi are decomposers. Without them, dead leaves would pile up and the materials in them would not get back to the soil for plants to use again.',
    T(['Bag', 'Leaves at the start', 'Leaves after 8 weeks'], [['1: living soil', '100 grams', '60 grams'], ['2: baked soil', '100 grams', '98 grams']], 'Dead leaves in two bags')),
  two('s5-0791', O, '5.LS.2',
    ['A student eats a slice of bread. Bread is made from the seeds of wheat plants. Where did the energy stored in the bread first come from?',
      ['From the soil that the wheat plants grew in', 'From the heat of the oven that baked the bread', 'From the water that the wheat plants took in', 'From sunlight that the wheat plants used to make food'], 3],
    ['The student also eats a slice of cheese, which is made from the milk of a cow. Which statement shows that the energy in the cheese also traces back to the Sun?',
      ['Cows stand in the sunlight and take in energy through their skin.', 'Cows eat grass, and grass makes its food using energy from sunlight.', 'Milk is warmed by the Sun before it is made into cheese.', 'Cheese is stored in a bright place before it is eaten.'], 1],
    'Step 1: Think about what a plant needs to make its own food. Which of those things gives it energy?\nStep 2: Plants use energy from sunlight to make food out of air and water. Some of that food is stored in seeds. So the answer to Part A is that the energy came from sunlight that the wheat plants used to make food.\nStep 3: A cow cannot make its own food. It gets energy by eating plants. The answer to Part B is that cows eat grass, and grass makes its food using energy from sunlight.\nWhy: The energy in almost all food can be traced back to the Sun. Plants capture it first, and it passes to animals when they eat plants or eat other animals.'),
  two('s5-0792', F, '5.PS.1',
    ['A student launches the same toy cart with stretched rubber bands. More rubber bands give a stronger push. The table shows how far the cart moved in the first 2 seconds. Which pattern does the table show?',
      ['A stronger push makes the cart move a shorter distance.', 'The strength of the push does not change how the cart moves.', 'A stronger push makes the cart move a greater distance in the same time.', 'The cart moves 20 centimeters no matter how many rubber bands are used.'], 2],
    ['Next the student tapes two heavy blocks onto the cart and launches it with 3 rubber bands. Which result is most likely?',
      ['The cart moves less than 60 centimeters in 2 seconds.', 'The cart moves exactly 60 centimeters in 2 seconds.', 'The cart moves more than 60 centimeters in 2 seconds.', 'The cart moves 120 centimeters in 2 seconds.'], 0],
    'Step 1: Read down the table. As the number of rubber bands goes up, what happens to the distance?\nStep 2: The table shows 20, 40 and 60 centimeters for 1, 2 and 3 rubber bands. So the answer to Part A is that a stronger push makes the cart move a greater distance in the same time.\nStep 3: The blocks add mass, but the push from 3 rubber bands stays the same. The same push changes the motion of a heavier cart less. So the answer to Part B is that the cart moves less than 60 centimeters in 2 seconds.\nWhy: How much the motion of an object changes depends on two things: how strong the force is and how much mass the object has. More force means more change. More mass means less change.',
    T(['Rubber bands', 'Distance in 2 seconds'], [['1', '20 centimeters'], ['2', '40 centimeters'], ['3', '60 centimeters']], 'One cart, three launches')),
  two('s5-0793', F, '5.PS.2',
    ['A student shines a flashlight at a white wall and holds three materials, one at a time, between the flashlight and the wall. The table shows the results. Which material makes the darkest shadow on the wall?',
      ['Clear plastic wrap', 'Wax paper', 'Cardboard', 'All three make the same shadow.'], 2],
    ['Which statement explains why?',
      ['It lets all of the light pass through to the wall.', 'It blocks the light, so no light passes through to the wall.', 'It bends the light so that it shines brighter on the wall.', 'It makes its own light, which mixes with the light of the flashlight.'], 1],
    'Step 1: A shadow is a place that light does not reach. Look in the table for the material that lets the least light through.\nStep 2: The table shows that almost all of the light passes through the plastic wrap, some passes through the wax paper and none passes through the cardboard. So the answer to Part A is cardboard.\nStep 3: The answer to Part B is that it blocks the light, so no light passes through to the wall. The light that hits the cardboard is absorbed or bounces off.\nWhy: Light travels in straight lines until it hits something. Then it can pass through, bounce off or be absorbed. What happens depends on the material.',
    T(['Material', 'Light that reached the wall'], [['Clear plastic wrap', 'almost all'], ['Wax paper', 'some'], ['Cardboard', 'none']], 'Three materials and a flashlight')),
  two('s5-0794', F, '5.PS.2',
    ['A student puts grains of rice on top of a drum and hits the drum two times. The table shows the results. What makes the rice jump?',
      ['Wind from the moving drumstick blows the grains of rice into the air.', 'The top of the drum moves quickly up and down, or vibrates, when it is hit.', 'The rice is pulled up by the drumstick.', 'The sound of the drum makes the rice lighter.'], 1],
    ['What do the results show about loud and quiet sounds?',
      ['A louder sound comes from smaller vibrations.', 'Loud and quiet sounds come from vibrations of the same size.', 'A quiet sound is made without any vibrations.', 'A louder sound comes from bigger vibrations, which carry more energy.'], 3],
    'Step 1: Sound always starts with something moving back and forth very quickly. Look for the thing that moves when the drum is hit.\nStep 2: The top of the drum is a tight skin. A hit makes it shake up and down, and that tosses the rice. So the answer to Part A is that the top of the drum moves quickly up and down, or vibrates, when it is hit.\nStep 3: The table shows that the hard hit made the rice jump high and made a loud sound. The soft tap made the rice jump only a little and made a quiet sound. So the answer to Part B is that a louder sound comes from bigger vibrations, which carry more energy.\nWhy: Sound is energy that comes from vibrating objects. The harder an object vibrates, the louder the sound it makes.',
    T(['Hit', 'How high the rice jumped', 'Sound'], [['Soft tap', 'a little', 'quiet'], ['Hard hit', 'high', 'loud']], 'Rice on a drum'))
];
for (const it of NEW) { it.nat = true; it.oh = true; it.points = 2; it.diff = 3; B.items.push(it); }
// Topic practice: each Ohio code joins the topic it belongs to.
const TP = window.OWL_TOPICS.S5, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('solar', ['5.ESS.1']); join('stars', ['5.ESS.2']); join('sky', ['5.ESS.3']); join('eco', ['5.LS.1']); join('grow', ['5.LS.2']); join('force', ['5.PS.1']); join('light', ['5.PS.2']);
}
