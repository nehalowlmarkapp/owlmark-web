/* Grade 8 science, Oklahoma clusters: eight clusters of three questions on Oklahoma standards that had no cluster or
   only one.

   WHY: Oklahoma's Grade 8 Science test is made of 15 clusters. A cluster is a short stimulus with three questions:
   three multiple-choice questions, or two multiple-choice questions and one technology-enhanced question. Each cluster
   is written to ONE standard (OSDE Test Blueprint, Science Grade 8, revised 23-24). The blueprint asks for 21 to 27% Earth
   and space sciences, which is 4 clusters, and the bank had only two sets on those standards. These clusters add:
     ok8eclipse  Shadows in Space             8.ESS1.1  eclipses of the Sun and Moon
     ok8season   A Year of Sunlight           8.ESS1.1  seasons
     ok8string   The Ball on a String         8.ESS1.2  gravity in the solar system and the galaxy
     ok8rover    One Rover, Three Worlds      8.PS2.4   gravity depends on the masses of objects
     ok8clip     The Floating Paper Clip      8.PS2.5   fields exist between objects that are not touching
     ok8bud      A Bud and an Egg             8.LS3.2   asexual and sexual reproduction
     ok8embryo   Before They Hatch            8.LS4.3   patterns in embryos
     ok8sunflower Tall and Short Sunflowers   8.LS1.5   genes and environment in growth
   Every passage, table and question is Owlmark's own. The investigations and their measurements are made up for
   practice. Facts about real objects were checked as listed below.

   The flags nat and ok keep these clusters on Oklahoma's test. The code is the matching NGSS code. This file loads
   after OWL_SCI.finish('S8') has run, so answer positions are set here (a multiple-choice answer of 0 is shuffled
   when the question is shown).

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - NASA Space Place, Lunar Eclipses and Solar Eclipses (in a solar eclipse the Moon gets in the way of the Sun's light
     and casts its shadow on Earth; in a lunar eclipse Earth gets in the way of the Sun's light hitting the Moon, and a
     full Moon fades as Earth's shadow covers it; the Moon's path around Earth is tilted compared with Earth's orbit, so
     eclipses do not happen every month) https://spaceplace.nasa.gov/eclipses/en/
   - NASA Space Place, What Causes the Seasons? (Earth's tilted axis causes the seasons; the north end tilts toward the
     Sun around June) https://spaceplace.nasa.gov/seasons/en/ The hours of daylight and the height of the noon Sun in
     "A Year of Sunlight" are rounded values calculated for a place 36 degrees north of the equator.
   - NASA Science, Sun Facts (the Sun has 99.8% of the mass of the solar system; its gravity holds the solar system
     together; one trip around the Milky Way takes about 230 million years) https://science.nasa.gov/sun/facts/
   - NASA Space Place, What Is Gravity? (gravity draws objects toward the center of a planet; objects with more mass
     have more gravity; gravity gets weaker with distance; gravity keeps the planets in orbit around the Sun)
     https://spaceplace.nasa.gov/what-is-gravity/en/
   - NASA, Planetary Fact Sheet (mass in 10^24 kilograms: Moon 0.073, Mars 0.642, Earth 5.97; surface gravity in meters
     per second squared: Moon 1.6, Mars 3.7, Earth 9.8) https://nssdc.gsfc.nasa.gov/planetary/factsheet/
   - OpenStax, Physics, 20.1 Magnetic Fields, Field Lines, and Force (a magnet creates a magnetic field around it; the
     force acts without contact) https://openstax.org/books/physics/pages/20-1-magnetic-fields-field-lines-and-force
   - OpenStax, Concepts of Biology, 18.1 How Animals Reproduce (budding in hydras; asexual offspring are genetically
     identical to the parent; sexual reproduction combines the genetic material of two individuals)
     https://openstax.org/books/concepts-biology/pages/18-1-how-animals-reproduce
   - OpenStax, Concepts of Biology, 11.3 Evidence of Evolution (all vertebrate embryos, humans included, have gill
     slits at some point in early development; they disappear in the adults of land-living groups; a tail forms in
     the embryo and is lost before birth in great apes)
     https://openstax.org/books/concepts-biology/pages/11-3-evidence-of-evolution */
{
const B = window.OWL_BANK.S8, P = 'ps', L = 'ls', E = 'es';
const base = (id, cat, code, psg) => ({ id, cat, psg, nat: true, ok: true, pe: code, align: { 'FL-BEST': code, TEKS: code }, diff: 2 });
const mc = (id, cat, code, psg, stem, choices, why) => ({ ...base(id, cat, code, psg), type: 'mc', stem, choices, answer: 0, why });
const multi = (id, cat, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, code, psg), type: 'multi', stem, choices, answer, why });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg), type: 'drop', stem, text, opts, answer, why });
const tbl = (h, rows) => ({ k: 'tbl', h, rows });
const ESM = 'MS-ESS1-1', GRV = 'MS-ESS1-2', G4 = 'MS-PS2-4', FLD = 'MS-PS2-5', REP = 'MS-LS3-2', EMB = 'MS-LS4-3', GRO = 'MS-LS1-5';
const BODY = ['Earth', 'Moon', 'Sun'];

Object.assign(B.passages, {
  ok8eclipse: { title: 'Shadows in Space', paras: [
    'The Sun lights one half of Earth and one half of the Moon at all times. Behind each of them, a long shadow points away from the Sun. An eclipse happens when one of them moves into the shadow of the other.',
    'The Moon travels around Earth about once a month. Its path is tilted a little compared with the path of Earth around the Sun. In most months, the Moon passes a little above or a little below the straight line from the Sun to Earth.',
    'The table compares the two kinds of eclipses.'],
    fig: tbl(['Eclipse', 'Order in a straight line', 'What happens'], [['Solar', 'Sun, Moon, Earth', 'The shadow of the Moon falls on part of Earth.'], ['Lunar', 'Sun, Earth, Moon', 'The shadow of Earth covers the Moon.']]) },
  ok8season: { title: 'A Year of Sunlight', paras: [
    'A class in Oklahoma keeps a record of the Sun for a year. On three dates the students write down how many hours the Sun is above the horizon. They also measure how high the Sun is at noon. A noon Sun that is straight overhead would be 90 degrees above the horizon.',
    'The students know that Earth is tilted. The north end of its axis leans toward the Sun around June and away from the Sun around December. They also learn that Earth is a little closer to the Sun in January than in July.',
    'The table shows their records.'],
    fig: tbl(['Date', 'Hours of daylight', 'Height of the noon Sun'], [['About March 20', 'about 12', 'about 54 degrees'], ['About June 21', 'about 14 and a half', 'about 77 degrees'], ['About December 21', 'a little under 10', 'about 30 degrees']]) },
  ok8string: { title: 'The Ball on a String', paras: [
    'A student models an orbit in an open field. She ties a soft ball to a string and swings it in a circle around her hand. The string pulls the ball toward her hand the whole time. When she lets go of the string, the ball flies off in a straight line.',
    'She compares her model with the solar system. The Sun has 99.8 percent of all the mass in the solar system. The whole solar system is also moving: it travels around the center of the Milky Way galaxy, and one trip takes about 230 million years.',
    'The table shows what each part of her model stands for.'],
    fig: tbl(['Part of the model', 'What it stands for'], [['Her hand', 'the Sun'], ['The ball', 'a planet'], ['The pull of the string', 'the pull of gravity']]) },
  ok8rover: { title: 'One Rover, Three Worlds', paras: [
    'Engineers plan to send copies of the same small rover to the Moon and to Mars. Each rover has a mass of 10 kilograms. Before launch, they test one copy on Earth.',
    'The weight of an object is the force of gravity on it. Weight is measured in newtons. The engineers calculate what the rover weighs on the surface of each world. The table also compares the mass of each world, on a scale where the mass of Earth is 100.'],
    fig: tbl(['World', 'Mass of the world (Earth = 100)', 'Weight of the rover'], [['Moon', 'about 1', '16 newtons'], ['Mars', 'about 11', '37 newtons'], ['Earth', '100', '98 newtons']]) },
  ok8clip: { title: 'The Floating Paper Clip', paras: [
    'A student ties a steel paper clip to a thread and tapes the other end of the thread to a table. She holds a magnet above the clip without touching it. The clip rises, pulls the thread tight and stays in the air with a gap between it and the magnet.',
    'She slides a sheet of paper through the gap. The clip stays up. Then she uses a longer thread each time, so that she can raise the magnet and make the gap larger. The table shows her results.'],
    fig: tbl(['Gap between magnet and clip', 'What the clip did'], [['1 centimeter', 'stayed up, thread very tight'], ['3 centimeters', 'stayed up, thread barely tight'], ['6 centimeters', 'fell to the table']]) },
  ok8bud: { title: 'A Bud and an Egg', paras: [
    'A hydra is a tiny animal that lives in ponds. A hydra can reproduce by budding. A small bump, called a bud, grows on the side of its body. The bud develops a mouth and arms and then breaks off as a new hydra.',
    'Minnows are small fish that live in the same ponds. Minnows reproduce sexually. An egg cell from one parent joins with a sperm cell from the other parent, and the fertilized egg grows into a new minnow.',
    'The table compares the two ways of reproducing.'],
    fig: tbl(['Animal', 'Parents', 'Genetic information of the offspring'], [['Hydra (budding)', '1', 'identical to the parent'], ['Minnow', '2', 'a mix from both parents']]) },
  ok8embryo: { title: 'Before They Hatch', paras: [
    'An embryo is an animal at an early stage of its development, before it hatches or is born. Scientists compare pictures of the embryos of different animals with backbones. Early embryos often look much more alike than the adults do.',
    'The table lists two features that scientists see in such pictures. Gill slits are a row of folds on the sides of the neck region. In fish they develop into gills.'],
    fig: tbl(['Animal', 'Early embryo', 'Adult'], [['Fish', 'gill slits and a tail', 'gills and a tail'], ['Chicken', 'gill slits and a tail', 'no gills'], ['Human', 'gill slits and a tail', 'no gills and no tail']]) },
  ok8sunflower: { title: 'Tall and Short Sunflowers', paras: [
    'A garden club grows two varieties of sunflower. The seed packet for the Giant variety says that the plants can grow very tall. The packet for the Dwarf variety says that the plants stay short enough for a flowerpot.',
    'The club plants 20 seeds of each variety. Half of each group grows in rich soil and gets plenty of water. The other half grows in poor soil and gets little water. All of the plants get the same sunlight. The table shows the average height of each group after 10 weeks.'],
    fig: tbl(['Variety', 'Rich soil, plenty of water', 'Poor soil, little water'], [['Giant', '300 centimeters', '180 centimeters'], ['Dwarf', '60 centimeters', '40 centimeters']]) }
});

const NEW = [
  // Shadows in Space (8.ESS1.1)
  mc('s8-0614', E, ESM, 'ok8eclipse', 'One night a bright full Moon slowly turns dark for about an hour. Which arrangement explains this?',
    ['Earth is between the Sun and the Moon, and the shadow of Earth covers the Moon.', 'The Moon is between the Sun and Earth, and the shadow of the Moon covers Earth.', 'The Sun is between Earth and the Moon, and the Sun blocks the view of the Moon.', 'Clouds on the Moon are between the surface of the Moon and Earth.'],
    'Step 1: The Moon shines only because sunlight hits it. Ask what could stop sunlight from reaching a full Moon.\nStep 2: The table shows that in a lunar eclipse the order is Sun, Earth, Moon, and the shadow of Earth covers the Moon. A full Moon is on the far side of Earth from the Sun, which is where the shadow of Earth points.\nStep 3: So the answer is that Earth is between the Sun and the Moon, and the shadow of Earth covers the Moon.\nWhy: An eclipse is a shadow event. The object in the middle blocks sunlight from reaching the object behind it.'),
  mc('s8-0615', E, ESM, 'ok8eclipse', 'The Moon passes between the Sun and Earth about once a month. Why is there NOT a solar eclipse every month?',
    ['The path of the Moon is tilted, so its shadow usually passes above or below Earth.', 'The Moon is too small to make a shadow in most months of the year.', 'The Sun stops shining on the Moon for a part of every month.', 'Earth moves out of its orbit for a part of every month, so the shadow misses it.'],
    'Step 1: A solar eclipse needs the Sun, the Moon and Earth in a straight line. Look in the passage for what keeps them from lining up.\nStep 2: The passage says the path of the Moon is tilted a little, so in most months the Moon passes a little above or below the straight line from the Sun to Earth. Then its shadow misses Earth.\nStep 3: So the answer is that the path of the Moon is tilted, so its shadow usually passes above or below Earth.\nWhy: Eclipses follow a pattern that can be predicted, because the motions of Earth and the Moon repeat. They are rare because an exact line-up is rare.'),
  drop('s8-0616', E, ESM, 'ok8eclipse', 'Complete the model of the two kinds of eclipses.',
    'In a solar eclipse, the {0} is in the middle, and its shadow falls on {1}. In a lunar eclipse, {2} is in the middle.',
    [BODY, BODY, BODY], ['Moon', 'Earth', 'Earth'],
    'Step 1: Read the middle column of the table. The object named second in each line is the one in the middle.\nStep 2: The table shows the order Sun, Moon, Earth for a solar eclipse. The Moon is in the middle, and the table says its shadow falls on part of Earth.\nStep 3: The table shows the order Sun, Earth, Moon for a lunar eclipse, so Earth is in the middle. The answers are Moon, Earth and Earth.\nWhy: A model of the Earth, Sun and Moon system explains both kinds of eclipses with one idea: whichever body is in the middle casts the shadow.'),
  // A Year of Sunlight (8.ESS1.1)
  mc('s8-0617', E, ESM, 'ok8season', 'Which pattern do the records show?',
    ['When the noon Sun is higher in the sky, there are more hours of daylight.', 'When the noon Sun is higher in the sky, there are fewer hours of daylight.', 'The noon Sun is at the same height on all three dates.', 'The hours of daylight are the same on all three dates.'],
    'Step 1: Put the three rows of the table in order from the lowest noon Sun to the highest. Then look at the hours.\nStep 2: The table shows about 30 degrees with a little under 10 hours, about 54 degrees with about 12 hours, and about 77 degrees with about 14 and a half hours.\nStep 3: Both numbers rise together. So the answer is that when the noon Sun is higher in the sky, there are more hours of daylight.\nWhy: Both changes have the same cause, which is the tilt of Earth. They repeat in the same order every year.'),
  mc('s8-0618', E, ESM, 'ok8season', 'Which statement best explains why June is warmer than December in Oklahoma?',
    ['In June the north end of Earth\'s axis leans toward the Sun, so Oklahoma gets more direct sunlight for more hours.', 'In June Earth is much closer to the Sun than in December, so more heat reaches every part of Earth.', 'In June the Sun gives off more energy than it does in December, so every place on Earth warms up.', 'In June Earth spins more slowly than in December, so the ground has more time to warm up each day.'],
    'Step 1: Use the second paragraph of the passage to rule out distance. Then look at what the table shows for June.\nStep 2: The passage says Earth is a little closer to the Sun in January than in July, so distance cannot be the reason for a warm June. The table shows the highest noon Sun and the most hours of daylight around June 21.\nStep 3: So the answer is that in June the north end of Earth\'s axis leans toward the Sun, so Oklahoma gets more direct sunlight for more hours.\nWhy: Seasons are caused by the tilt of Earth, not by its distance from the Sun. When the north has summer, the south has winter.'),
  multi('s8-0619', E, ESM, 'ok8season', 'Select the TWO statements that are supported by the records and the passage.',
    ['Around December 21, sunlight strikes the ground in Oklahoma at a lower angle than around June 21.', 'Around December 21, Earth is at its farthest point from the Sun.', 'The hours of daylight stay the same all year in Oklahoma.', 'Around June 21, the Sun is above the horizon for more hours than around December 21.', 'The noon Sun is straight overhead in Oklahoma around June 21.'], [0, 3],
    'Step 1: Check each statement against the numbers in the table and the second paragraph of the passage.\nStep 2: The table shows the noon Sun about 30 degrees high around December 21 and about 77 degrees high around June 21. So around December 21, sunlight strikes the ground in Oklahoma at a lower angle than around June 21.\nStep 3: The table shows about 14 and a half hours of daylight in June and a little under 10 in December. So around June 21, the Sun is above the horizon for more hours than around December 21. The others are wrong: Earth is closer to the Sun in January, the hours change, and 77 degrees is not straight overhead.\nWhy: Low-angle sunlight is spread over more ground, and short days give less time for warming. Together they make winter cold.'),
  // The Ball on a String (8.ESS1.2)
  mc('s8-0620', E, GRV, 'ok8string', 'When the student lets go of the string, the ball flies off in a straight line. What does this part of the model show about a planet?',
    ['Without the pull of the Sun\'s gravity, a planet would move away in a straight line instead of staying in orbit.', 'Without the pull of the Sun\'s gravity, a planet would slow down, stop moving and stay in one place in space.', 'A planet stays in orbit because it is tied to the Sun by a very long string.', 'A planet moves in a circle because space pushes it toward the Sun.'],
    'Step 1: Use the table to turn each part of the model into the real thing it stands for.\nStep 2: The table shows that the ball stands for a planet and the pull of the string stands for the pull of gravity. Letting go of the string is like turning gravity off. The ball did not stop. It kept moving, but in a straight line.\nStep 3: So the answer is that without the pull of the Sun\'s gravity, a planet would move away in a straight line instead of staying in orbit.\nWhy: A planet is always moving forward and always being pulled toward the Sun. The two together bend its path into an orbit.'),
  mc('s8-0621', E, GRV, 'ok8string', 'Jupiter is the largest planet. Why do the planets orbit the Sun and not Jupiter?',
    ['The Sun has almost all of the mass in the solar system, so its pull of gravity is by far the strongest.', 'The Sun is the hottest object in the solar system, and heat pulls the planets toward it.', 'Jupiter is too far from the other planets to have any gravity of its own.', 'The Sun is the only object in the solar system that has gravity.'],
    'Step 1: Gravity depends on mass. Look in the passage for how the mass of the solar system is shared out.\nStep 2: The passage says the Sun has 99.8 percent of all the mass in the solar system. All the planets together, Jupiter included, have only a tiny part of the rest.\nStep 3: So the answer is that the Sun has almost all of the mass in the solar system, so its pull of gravity is by far the strongest.\nWhy: Every object with mass has gravity, and more mass means a stronger pull. Jupiter does pull on things: its many moons orbit it. But the Sun controls the motion of the whole system.'),
  drop('s8-0622', E, GRV, 'ok8string', 'Complete the sentences about gravity on a larger scale.',
    'The solar system travels around the {0} of the Milky Way galaxy. The force that keeps it on this path is {1}. One trip takes about {2} years.',
    [['center', 'edge', 'outside'], ['gravity', 'magnetism', 'sunlight'], ['230', '230 million', '230 thousand']], ['center', 'gravity', '230 million'],
    'Step 1: Reread the second paragraph of the passage. It describes a motion much larger than the orbit of a planet.\nStep 2: The passage says the whole solar system travels around the center of the Milky Way galaxy and that one trip takes about 230 million years.\nStep 3: The model shows that an object stays on a curved path only when something pulls it toward the middle. In space that pull is gravity. The answers are center, gravity and 230 million.\nWhy: The same force works at every scale. Gravity holds moons around planets, planets around stars, and stars around the center of a galaxy.'),
  // One Rover, Three Worlds (8.PS2.4)
  mc('s8-0623', P, G4, 'ok8rover', 'Which statement about the rover is correct?',
    ['Its mass is the same on all three worlds, but its weight is different on each one.', 'Its weight is the same on all three worlds, but its mass is different on each one.', 'Both its mass and its weight are the same on all three worlds.', 'It has no mass and no weight when it is on the Moon.'],
    'Step 1: Find the mass of the rover in the passage and its weight in the table. Which one changes?\nStep 2: The passage says each rover has a mass of 10 kilograms. Mass is the amount of matter, and it does not depend on where the rover is. The table shows weights of 16, 37 and 98 newtons.\nStep 3: So the answer is that its mass is the same on all three worlds, but its weight is different on each one.\nWhy: Weight is the force of gravity on an object. It depends on the object and also on the world that is pulling on it.'),
  mc('s8-0624', P, G4, 'ok8rover', 'Which claim do the data in the table support?',
    ['A world with more mass pulls on the rover with a stronger force of gravity.', 'A world with more mass pulls on the rover with a weaker force of gravity.', 'Every world pulls on the rover with the same force of gravity.', 'A world pulls on the rover only if the world has air.'],
    'Step 1: Read the table from the Moon to Mars to Earth. Compare the mass of each world with the weight of the rover there.\nStep 2: The table shows the mass of the world going from about 1 to about 11 to 100. The weight of the rover goes from 16 to 37 to 98 newtons.\nStep 3: Both go up together. So the answer is that a world with more mass pulls on the rover with a stronger force of gravity.\nWhy: The force of gravity between two objects depends on their masses. It also depends on how far apart their centers are, which is why the weight does not rise as fast as the mass in this table.'),
  drop('s8-0625', P, G4, 'ok8rover', 'Complete the statements about gravity.',
    'The force of gravity between two objects is always {0}. It is stronger when the objects have {1} mass. On Mars the rover weighs {2} as much as it weighs on the Moon.',
    [['a pull', 'a push'], ['less', 'more'], ['about half', 'about twice', 'exactly']], ['a pull', 'more', 'about twice'],
    'Step 1: Think about what gravity does to a dropped object anywhere. Then compare two rows of the table.\nStep 2: Gravity draws objects toward each other. It never pushes them apart, so it is always a pull. The table shows that the worlds with more mass give the rover more weight, so the force is stronger with more mass.\nStep 3: The table shows 37 newtons on Mars and 16 newtons on the Moon. 37 ÷ 16 is a little more than 2. The answers are a pull, more and about twice.\nWhy: Gravity is an attractive force between any two objects that have mass. The more mass they have, the stronger the attraction.'),
  // The Floating Paper Clip (8.PS2.5)
  mc('s8-0626', P, FLD, 'ok8clip', 'Which observation is the best evidence that a magnetic field exists in the space around the magnet?',
    ['The clip was pulled upward even though the magnet did not touch it.', 'The thread was taped to the top of the table.', 'The clip fell when the thread was cut with scissors.', 'The clip was made of steel and was tied to a thread on the table.'],
    'Step 1: A field is a region where an object feels a force without being touched. Look for an observation of a force with no contact.\nStep 2: The passage says the clip rose and stayed in the air with a gap between it and the magnet. It even stayed up with a sheet of paper in the gap.\nStep 3: So the answer is that the clip was pulled upward even though the magnet did not touch it.\nWhy: A magnet creates a magnetic field in the space around it. The field is how the magnet exerts a force on an object some distance away.'),
  mc('s8-0627', P, FLD, 'ok8clip', 'What do the results in the table show about the magnetic field?',
    ['The field is weaker farther from the magnet.', 'The field is stronger farther from the magnet.', 'The field has the same strength at every distance.', 'The field reaches only 1 centimeter from the magnet.'],
    'Step 1: Read down the table. As the gap gets larger, what happens to the clip and the thread?\nStep 2: The table shows the thread very tight at 1 centimeter, barely tight at 3 centimeters and the clip falling at 6 centimeters. A looser thread means a smaller upward force on the clip.\nStep 3: So the answer is that the field is weaker farther from the magnet. At 6 centimeters the magnetic force was smaller than the weight of the clip.\nWhy: The strength of a field depends on the distance from the object that makes it. Gravity and electric forces weaken with distance too.'),
  multi('s8-0628', P, FLD, 'ok8clip', 'The student wants to be sure that only the size of the gap caused the different results. Select the TWO things she must keep the same in every trial.',
    ['The magnet', 'The size of the gap', 'The paper clip', 'The length of the thread', 'The result'], [0, 2],
    'Step 1: In a fair test, only one thing is changed on purpose. Name the thing she changes, and then look for other things that could change the force.\nStep 2: She changes the size of the gap, and she must change the length of the thread to do that. The table shows the result, which is what she observes.\nStep 3: A stronger magnet or a heavier clip would change the result too. So the answers are the magnet and the paper clip.\nWhy: Keeping everything else the same is what makes the evidence trustworthy. Then any difference in the result can be explained by the gap alone.'),
  // A Bud and an Egg (8.LS3.2)
  mc('s8-0629', L, REP, 'ok8bud', 'Why is a young hydra that formed from a bud genetically identical to its parent?',
    ['All of its genetic information was copied from one parent.', 'It lives in the same pond and eats the same food as its parent.', 'It received half of its genetic information from each of two parents.', 'Its genetic information changed to match the parent after it broke off.'],
    'Step 1: Find the row for the hydra in the table and count the parents.\nStep 2: The table shows 1 parent for a hydra that forms by budding. The passage says the bud grows from the side of the parent\'s body, so every cell in it comes from that parent.\nStep 3: So the answer is that all of its genetic information was copied from one parent.\nWhy: In asexual reproduction there is only one source of genetic information. The offspring carry the same information as the parent.'),
  mc('s8-0630', L, REP, 'ok8bud', 'Two young minnows have the same two parents, but one is a little longer and darker than the other. Which statement best explains this?',
    ['Each minnow received a different mix of genetic information from the two parents.', 'Each minnow received all of its genetic information from the same single parent.', 'Minnows that hatch in the same pond always have identical genetic information.', 'One minnow grew from a bud, and the other minnow grew from an egg.'],
    'Step 1: Find the row for the minnow in the table. Read what it says about the genetic information of the offspring.\nStep 2: The table shows 2 parents and says the offspring get a mix from both parents. Each egg cell and each sperm cell carries a different part of a parent\'s genetic information.\nStep 3: So the answer is that each minnow received a different mix of genetic information from the two parents.\nWhy: Sexual reproduction makes offspring with genetic variation. That is why brothers and sisters are alike in some ways and different in others.'),
  drop('s8-0631', L, REP, 'ok8bud', 'Complete the model of the two ways of reproducing.',
    'In asexual reproduction, an offspring gets {0} of its genetic information from one parent. In sexual reproduction, an offspring gets about {1} of its genetic information from each of {2} parents.',
    [['all', 'half', 'none'], ['all', 'half', 'none'], ['three', 'two']], ['all', 'half', 'two'],
    'Step 1: Use the "Parents" column of the table for each way of reproducing.\nStep 2: The table shows 1 parent for budding, and the offspring are identical to the parent. So an offspring gets all of its genetic information from that one parent.\nStep 3: The table shows 2 parents for the minnow and a mix from both parents. An egg cell and a sperm cell each bring about half. The answers are all, half and two.\nWhy: This model explains the pattern: one parent gives identical offspring, and two parents give offspring with variation.'),
  // Before They Hatch (8.LS4.3)
  mc('s8-0632', L, EMB, 'ok8embryo', 'What pattern do the early embryos of the three animals show?',
    ['All three have gill slits and a tail, even though the adults are very different.', 'Only the fish embryo has gill slits and a tail, just as the adult fish does.', 'The three embryos share no features, just as the three adults share none.', 'The embryos of the chicken and the human have gills that work in water.'],
    'Step 1: Read down the "Early embryo" column of the table. Then read down the "Adult" column.\nStep 2: The table shows gill slits and a tail for the early embryo of the fish, the chicken and the human. The adults differ: only the fish has gills, and the human has no tail.\nStep 3: So the answer is that all three have gill slits and a tail, even though the adults are very different.\nWhy: Features can appear in an embryo and then change or disappear. Comparing embryos shows similarities that the adult bodies hide.'),
  mc('s8-0633', L, EMB, 'ok8embryo', 'Which statement is the best scientific explanation for the pattern?',
    ['Fish, chickens and humans descended from a common ancestor a very long time ago.', 'Chickens and humans live in water for a part of their adult lives.', 'All embryos look alike because they are all the same size.', 'Fish, chickens and humans all eat the same kinds of food while they are embryos.'],
    'Step 1: Ask why a human embryo would form gill slits and a tail that the adult will not have.\nStep 2: The table shows the same two features in the early embryos of all three animals. A shared pattern of development is best explained by inheritance from the same source.\nStep 3: So the answer is that fish, chickens and humans descended from a common ancestor a very long time ago.\nWhy: Similar patterns in embryos are evidence of relationships among species. They can reveal relationships that are not evident in the fully formed animals.'),
  multi('s8-0634', L, EMB, 'ok8embryo', 'Select the TWO statements that the table supports.',
    ['Humans develop from the eggs of fish.', 'Embryos can show relationships that are hard to see in adult animals.', 'Adult chickens breathe with gills.', 'Animals that look different as adults cannot be related.', 'Some features appear in an embryo and are gone in the adult.'], [1, 4],
    'Step 1: Compare the "Early embryo" column of the table with the "Adult" column for each animal.\nStep 2: The table shows that a human embryo has gill slits and a tail, and an adult human has neither. So some features appear in an embryo and are gone in the adult.\nStep 3: The adults look very different, but the table shows that their early embryos share features. So embryos can show relationships that are hard to see in adult animals.\nWhy: Scientists use many kinds of evidence together, such as fossils, body structures and embryos, to work out how living things are related.'),
  // Tall and Short Sunflowers (8.LS1.5)
  mc('s8-0635', L, GRO, 'ok8sunflower', 'Which comparison is the best evidence that the ENVIRONMENT affects how tall a sunflower grows?',
    ['Giant plants in rich soil (300 centimeters) and Giant plants in poor soil (180 centimeters)', 'Giant plants in rich soil (300 centimeters) and Dwarf plants in rich soil (60 centimeters)', 'Giant plants in poor soil (180 centimeters) and Dwarf plants in rich soil (60 centimeters)', 'Giant plants in poor soil (180 centimeters) and Dwarf plants in poor soil (40 centimeters)'],
    'Step 1: To test the environment, the plants must be the same variety, and only the growing conditions may differ.\nStep 2: The table shows two groups of Giant plants. They have the same kind of genetic information. In rich soil with plenty of water they reached 300 centimeters, and in poor soil with little water they reached 180 centimeters.\nStep 3: So the answer is Giant plants in rich soil (300 centimeters) and Giant plants in poor soil (180 centimeters).\nWhy: Soil, water and light are environmental factors. Plants with the same genes can grow very differently when these factors differ.'),
  mc('s8-0636', L, GRO, 'ok8sunflower', 'Which comparison is the best evidence that GENETIC factors affect how tall a sunflower grows?',
    ['Giant plants and Dwarf plants that both grew in rich soil with plenty of water', 'Giant plants in rich soil and Giant plants that grew in poor soil', 'Dwarf plants in rich soil and Dwarf plants that grew in poor soil', 'Giant plants in poor soil and all of the plants in the garden'],
    'Step 1: To test genetic factors, the growing conditions must be the same, and only the variety may differ.\nStep 2: The table shows that in rich soil with plenty of water the Giant plants reached 300 centimeters and the Dwarf plants reached 60 centimeters. The environment was the same, so the difference comes from the varieties.\nStep 3: So the answer is Giant plants and Dwarf plants that both grew in rich soil with plenty of water.\nWhy: A variety is a group of plants that share inherited traits. Genes passed from parent plants to seeds help set how an organism can grow.'),
  drop('s8-0637', L, GRO, 'ok8sunflower', 'Complete the explanation.',
    'The height of a sunflower depends on {0}. Even in rich soil, the Dwarf plants stayed shorter than the Giant plants in poor soil. This shows that {1} set limits on growth.',
    [['both its genes and its environment', 'only its environment', 'only its genes'], ['genes', 'soil and water']], ['both its genes and its environment', 'genes'],
    'Step 1: Look across each row of the table, and then look down each column. Does height change in both directions?\nStep 2: The table shows that height changes across a row, where the environment changes, and down a column, where the variety changes. So height depends on both its genes and its environment.\nStep 3: The table shows 60 centimeters for Dwarf plants in rich soil and 180 centimeters for Giant plants in poor soil. Good conditions could not make a Dwarf plant tall, so genes set limits on growth. The answers are both its genes and its environment, and genes.\nWhy: The growth of an organism is shaped by genetic factors and environmental factors working together.')
];
for (const it of NEW) B.items.push(it);
}
