/* Middle school science: one investigation set for 8 topics that had none outside of Massachusetts tasks (2026-12-29): science practices,
   sound, lenses, static charge, heredity, engineering, structures, and growth. Seven live in grade 8, growth in grade 6;
   items/s68-share.js brings them to the other grades. Same shape as s68-sets.js; pool: true keeps them out of the state tests.
   FACTS WERE CHECKED AGAINST (read 2026-12-29), with the lists in the files of these topics:
   - Discovery of Sound in the Sea, Measure water depth (about 1,500 meters a second in sea water; the echo time gives the depth)
   - Carolina, Corn Mendelian genetics (purple kernels are dominant over yellow ones; about 3 to 1 in the second generation)
   - UMass Extension, Hydrangeas: color and fertilizing (blue below pH 5.5, pink above 6.5, aluminum; some white ones do not change)
   Lens numbers follow from 1/f = 1/object + 1/image with f = 10 cm, charge numbers from the inverse square rule, depths from 1,500 m/s.
   The students, designs and measurements are made up for practice and agree with the science above. */
{
const BK = window.OWL_BANK, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
const n = { 6: 0, 8: 0 };
const set = (g, code, cat, key, title, paras, fig, qs) => { const P = { title, paras, fig }; BK['S' + g].passages[key] = P; if (g !== 8) BK.S8.passages[key] = P;
  for (const [type, diff, stem, ...a] of qs) { const k = ++n[g], it = { id: `s${g}v${String(k).padStart(4, '0')}`, cat, psg: key, md: cat, align: { 'FL-BEST': code, TEKS: code }, pool: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + k * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], x) => { const r = (k + x * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write three or four sentences.' }); else if (diff > 2) it.think = true;
    BK['S' + g].items.push(it); if (g !== 8) BK.S8.items.push({ ...JSON.parse(JSON.stringify(it)), id: 's8-r' + it.id, rev: g }); } };

// ===== Science practices =====
set(8, 'SC.8.N.1.1', 'ps', 'p8salt', 'Salt and Seeds', [
  'Near the coast, salt water sometimes gets into farm fields. A class asks how salt changes the number of radish seeds that sprout. It uses four trays with 50 seeds each. All of the trays have the same soil, light and temperature, and each gets the same amount of water. Only the salt in the water is different.',
  'A class at another school does the same investigation with its own seeds and trays.'],
  tbl(['Salt in 1 liter', 'Class 1', 'Class 2'], [['0 g', '47', '46'], ['4 g', '41', '39'], ['8 g', '23', '25'], ['16 g', '4', '6']], 'Seeds that sprouted, out of 50'), [
  ['drag', 2, 'Match each part of the investigation to its name.', ['The amount of salt', 'The number of seeds that sprout', 'The soil and the light', 'The tray with 0 g of salt'], ['Independent (test) variable', 'Dependent (outcome) variable', 'Kept constant', 'Control group'], [0, 1, 2, 3],
    'What does the class change on purpose, and what does it count? | It changes the salt, so salt is the independent variable. It counts the sprouts, so they are the dependent variable. | The soil and light stay the same. The tray without salt shows what happens without the change, so it is the control group.'],
  ['mc', 3, 'Why does the work of CLASS 2 make the conclusion stronger?', ['A separate group followed the same steps and got a similar pattern.', 'A separate group used other steps and still got exactly the same numbers.', 'Class 2 got higher numbers in two trays, so its data are more correct.', 'Class 2 did the work later, so it could copy the best results of Class 1.'],
    'What is it called when other people repeat an investigation? | It is called replication. The numbers differ a little, but both go down in the same way. | If the result came from a mistake or from luck, a second group would most likely not see the same pattern.'],
  ['ebsr', 4, 'Which conclusion do the data support?', ['More salt in the water leads to fewer radish seeds that sprout.', 'Any amount of salt in the water keeps all radish seeds from sprouting.', 'More salt in the water leads to fewer seeds of every kind that sprout.', 'Salt makes radish plants grow taller after their seeds have sprouted.'],
    ['Which statement tells the best LIMIT of this conclusion?', ['Only radish seeds were tested, so other plants may react differently.', 'The two classes got different numbers, so nothing can be concluded.', 'The control group had no salt, so its data cannot be used at all.', 'Only four trays were used in a class, so the salt did not matter.']],
    'Look for a sentence that goes no further than what was tested. | The classes tested radish seeds, and they counted sprouts. They did not measure height or test other seeds. | So the conclusion is about radish seeds that sprout. Small differences between two groups are normal.'],
  ['mc', 4, 'About how many seeds out of 50 would you expect to sprout with 12 g of salt in 1 liter?', ['14', '24', '32', '3'],
    '12 g lies between 8 g and 16 g. | With 8 g, about 24 seeds sprouted, and with 16 g about 5. | A number near the middle, about 14, fits best. It is still a prediction, and only a test can show it.'],
  ['write', 4, 'A farmer reads the data and says, "So 4 grams of salt are safe for all of my fields." Write an answer to the farmer. Use the data and tell what the farmer should test.',
    ['What happened with 4 g of salt?', 'Which seeds did the classes test?', 'What does the farmer grow? What else counts, besides sprouting?'],
    ['Uses the data for 0 g and 4 g', 'Points out a limit (only radishes, or only sprouting)', 'Suggests a fair test with the farmer\'s own plants'],
    'One good answer: With 4 grams of salt, 41 and 39 of 50 seeds sprouted. Without salt, it was 47 and 46, so some seeds are lost even at 4 grams. The classes tested only radishes, and they did not check how well the plants grow later. The farmer should test the seeds that grow on the farm, with 0, 2 and 4 grams of salt, and keep everything else the same.\n\nWhy: A conclusion holds only for what was tested. New plants and new questions need new data.']]);

// ===== Sound waves =====
set(8, 'S8P4.e', 'ps', 'p8echo', 'Mapping the Sea Floor', [
  'A research ship maps the ocean floor with sound. It sends a short pulse straight down. The pulse bounces off the floor and comes back to the ship. In sea water, sound travels about 1,500 meters each second.',
  'The ship stops at five points along a straight line and writes down how long the pulse needs for the whole trip, down and back.'],
  tbl(['Point', 'Time, down and back', 'Strength of the echo'], [['1', '0.4 s', 'strong'], ['2', '0.6 s', 'strong'], ['3', '2.0 s', 'weak'], ['4', '0.8 s', 'strong'], ['5', '0.4 s', 'very weak']], 'Five stops of the ship'), [
  ['mc', 3, 'How deep is the water at Point 1?', ['300 meters', '600 meters', '375 meters', '1,500 meters'],
    'The pulse goes down AND back. How long does it need for one way? | One way takes half of 0.4 seconds, which is 0.2 seconds. | 1,500 × 0.2 = 300, so the water is 300 meters deep.'],
  ['mc', 3, 'What does the floor look like between Points 2 and 4?', ['There is a deep valley or trench at Point 3.', 'There is a tall underwater mountain at Point 3.', 'The floor is flat from Point 2 to Point 4.', 'The floor rises slowly from Point 2 to Point 4.'],
    'A longer time means a longer way. | Points 2 and 4 are 450 and 600 meters deep. At Point 3, the pulse needs 2.0 seconds, so the water is 1,500 meters deep there. | The floor drops down far and comes up again, so there is a valley or trench.'],
  ['ebsr', 4, 'Points 1 and 5 are equally deep, but the echo at Point 5 is much weaker. What is the best explanation?', ['The floor at Point 5 is soft mud that absorbs more of the sound.', 'The sound travels more slowly in the water above Point 5.', 'The floor at Point 5 is much farther away from the ship.', 'The pulse at Point 5 had a higher pitch when it came back.'],
    ['Which data rule out the idea that Point 5 is farther away?', ['Both points have a time of 0.4 seconds.', 'Point 5 has a very weak echo.', 'Point 1 has a strong echo.', 'Point 3 has a weak echo.']],
    'What changes the strength of an echo? Distance does, and so does the material. | The times are equal, so the distance is the same. | So the material must be different. Soft materials absorb more of a wave\'s energy, and hard ones reflect more.'],
  ['mc', 4, 'The ship sails to a place with fresh, cold water, where sound travels a little more SLOWLY. The computer still uses 1,500 meters per second. What will be wrong with the map?', ['The depths on the map will be too large.', 'The depths on the map will be too small.', 'The depths will be right, but the echo is missing.', 'Nothing, because only the time counts for the depth.'],
    'If the sound is slower, does it need more or less time for the same way? | It needs more time. The computer multiplies this longer time by a speed that is too high. | So the answer comes out too large, and the water looks deeper than it is.'],
  ['write', 4, 'Could a ship map the floor with a flash of LIGHT in the same way? Compare sound and light in deep water and explain which one is better for this job.',
    ['How far does sunlight reach into the ocean?', 'What does the pulse have to do to be useful?', 'What do the data show about sound?'],
    ['Says that water absorbs light within a few hundred meters or less', 'Says that sound travels far through water and comes back', 'Uses data from the table, such as an echo from 1,500 meters'],
    'One good answer: Sound is better. Sea water absorbs light, so the deep ocean is dark, and a flash would be gone before it got to a deep floor and back. Sound travels very far in water. At Point 3, the pulse went down 1,500 meters and came back, and the ship could still measure it.\n\nWhy: Waves lose energy when a material absorbs them. Water absorbs light much more than sound. In very clear and shallow water, people do use laser light from airplanes.']]);

// ===== Lenses =====
set(8, 'S8P4.g', 'ps', 'p8lens', 'One Lens, Four Pictures', [
  'Omar has a convex lens, a lamp shaped like an arrow and a white screen. The focal length of the lens is 10 centimeters. This means that rays that come in parallel meet 10 centimeters behind the lens.',
  'He puts the lamp at different distances from the lens. Then he moves the screen until the picture is sharp. For the last test, he finds no sharp picture on the screen at any distance. But when he looks through the lens, he sees the arrow.'],
  tbl(['Lamp to lens', 'Lens to screen', 'Picture', 'Size'], [['30 cm', '15 cm', 'upside down', 'half as big'], ['20 cm', '20 cm', 'upside down', 'the same size'], ['15 cm', '30 cm', 'upside down', 'twice as big'], ['5 cm', 'none', 'upright', 'twice as big']], 'What Omar found'), [
  ['mc', 3, 'What is the pattern while the lamp moves from 30 cm to 15 cm?', ['The picture gets bigger, and it forms farther from the lens.', 'The picture gets smaller, and it forms farther from the lens.', 'The picture gets bigger, and it forms closer to the lens.', 'The picture stays the same size, but it turns upright.'],
    'Read the first three rows from top to bottom. | The size goes from half to the same to twice as big. The screen goes from 15 to 20 to 30 cm. | So a closer lamp makes a bigger picture that is farther behind the lens.'],
  ['mc', 4, 'A camera has a convex lens that makes a small picture on a small sensor. Which row is the best model for a camera?', ['Lamp at 30 cm', 'Lamp at 20 cm', 'Lamp at 15 cm', 'Lamp at 5 cm'],
    'The things that you photograph are much bigger than the sensor. | So the lens has to make a picture that is SMALLER than the object. | Only the row with 30 cm shows a smaller picture. The object is far away compared with the focal length.'],
  ['ebsr', 4, 'What is Omar using the lens as in the LAST row?', ['A magnifying glass', 'A movie projector', 'A camera', 'A flat mirror'],
    ['Which facts support your answer?', ['The lamp is closer than the focal length, and the arrow looks upright and bigger.', 'The lamp is farther than the focal length, and the arrow is upside down and bigger.', 'The lamp is at twice the focal length, and the picture is the same size as the arrow.', 'The lamp is far away, and the picture on the screen is upside down and very small.']],
    'You look through the lens, and things look bigger and upright. Which tool does that? | A magnifying glass does. You hold it close to what you look at. | The lamp is at 5 cm, and the focal length is 10 cm. The rays spread out behind the lens, so no picture forms on a screen.'],
  ['mc', 3, 'Why does the lens change the direction of the light at all?', ['Light changes its speed when it goes from air into glass and out again.', 'Light bounces off the front of the glass, as it does from a mirror.', 'The glass gives off its own light, which mixes with the light of the lamp.', 'The glass absorbs the light and sends it out later in all directions.'],
    'What is it called when light bends as it enters another material? | It is called refraction. It happens because light is slower in glass than in air. | The curved surface makes each ray bend by a different amount, so the rays can meet in one point.'],
  ['write', 4, 'Your eye has a convex lens, too. The picture on the back of the eye is upside down and small. Use Omar\'s data to explain why, and tell why we do not see the world upside down.',
    ['How far away are most things, compared with the focal length of your eye?', 'Which row is like the eye?', 'What does the brain do?'],
    ['Connects the eye with the row for 30 cm (a far object)', 'Says that this makes a smaller, upside-down picture', 'Says that the brain interprets the signals'],
    'One good answer: The eye works like the first row. Most things are much farther away than the focal length of the eye. When the lamp was at 30 cm, three times the focal length, the picture was upside down and only half as big. So the picture on the back of the eye is small and upside down, too. We do not notice it, because the brain works out what is up and what is down.\n\nWhy: The eye sends signals to the brain, and the brain makes sense of them.']]);

// ===== Static electricity =====
set(8, 'S8P5.b', 'ps', 'p8charge', 'Charged Spheres', [
  'In a lab, two light spheres hang close to each other. The students charge them by touching them with rods. A plastic rod that was rubbed with wool has a negative charge. A glass rod that was rubbed with silk has a positive charge.',
  'A sensor measures how strong the force between the spheres is. The amount of charge on each sphere is the same in all of the tests.'],
  tbl(['Test', 'Charges', 'Distance', 'Force', 'They'], [['1', '− and −', '2 cm', '36', 'repel'], ['2', '− and −', '4 cm', '9', 'repel'], ['3', '− and −', '6 cm', '4', 'repel'], ['4', '− and +', '2 cm', '36', 'attract']], 'Force in sensor units'), [
  ['mc', 2, 'Which two tests show what the KIND of charge does?', ['Tests 1 and 4', 'Tests 1 and 2', 'Tests 2 and 3', 'Tests 3 and 4'],
    'Only the kind of charge may be different. Which tests have the same distance? | Tests 1 and 4 both have 2 cm. One has two negative spheres, and the other has one of each. | The force is equally strong, but it turns from a push into a pull.'],
  ['mc', 4, 'The distance DOUBLES from 2 cm to 4 cm. What happens to the force, and what will it be at 8 cm?', ['It drops to one fourth each time, so it will be about 2.25 units.', 'It drops to one half each time, so it will be about 4.5 units.', 'It drops by 27 units each time, so it will be about 0 units.', 'It stays the same, because the charges do not change at all.'],
    'Divide the force at 2 cm by the force at 4 cm. | 36 ÷ 9 = 4, so the force is one fourth when the distance doubles. | From 4 cm to 8 cm, the distance doubles again. 9 ÷ 4 = 2.25.'],
  ['ebsr', 4, 'A student touches a third sphere with an unknown rod. The sphere is pushed away by a negative sphere. What is its charge?', ['Negative', 'Positive', 'Neutral', 'It cannot be known.'],
    ['Which test supports your answer?', ['Test 1, because two negative spheres repel', 'Test 4, because opposite charges attract', 'Test 4, because the force is 36 units', 'Test 3, because the spheres are far apart']],
    'Which charges push each other away? | Like charges repel. Opposite charges attract, and a neutral sphere is pulled a little. | Only a negative sphere would be pushed away by a negative one, as in Tests 1, 2 and 3.'],
  ['mc', 3, 'How does the plastic rod get its NEGATIVE charge from the wool?', ['Electrons move from the wool to the plastic.', 'Protons move from the plastic to the wool.', 'Rubbing creates new electrons on the plastic.', 'The wool gives its atoms\' nuclei to the plastic.'],
    'Which particles in an atom are on the outside and can move to another material? | Electrons are. Protons are held tightly in the nucleus. | The plastic gets extra electrons, so it is negative. The wool has lost them, so it is positive. No charge is created.'],
  ['write', 4, 'On a dry winter day, clothes from the dryer stick together, but two socks of the same material often push each other away. Use the tests to explain both.',
    ['What happens when different materials rub on each other?', 'What charge do two socks of the same material get?', 'Which tests are like this?'],
    ['Explains that rubbing moves electrons from one material to another', 'Explains with Test 4 why different clothes attract', 'Explains with Tests 1 to 3 why the two socks repel'],
    'One good answer: In the dryer, clothes rub on each other, and electrons move from one material to another. One piece gets a negative charge, and the other gets a positive one. Opposite charges attract, as in Test 4, so they stick. Two socks of the same material often get the same kind of charge. Like charges repel, as in Test 1.\n\nWhy: The force depends on the kind of charge. In dry air, the charge stays on the clothes longer.']]);

// ===== Heredity =====
set(8, '8.MS-LS3-4(MA)', 'ls', 'p8corn', 'Counting Kernels', [
  'Each kernel on an ear of corn is a seed. It is one child of the two parent plants. In corn, the allele for purple kernels (P) is dominant over the allele for yellow kernels (p).',
  'A class counts the kernels on three ears of corn. Each ear comes from a different pair of parents. The class does not know which alleles the parents had.'],
  tbl(['Ear', 'Purple kernels', 'Yellow kernels'], [['1', '452', '0'], ['2', '381', '127'], ['3', '240', '244']], 'Kernels on three ears'), [
  ['mc', 3, 'Which parents fit EAR 2 best?', ['Pp and Pp', 'PP and Pp', 'Pp and pp', 'PP and pp'],
    'Find the ratio. How many times does 127 go into 381? | It goes in 3 times, so there are about 3 purple kernels for each yellow one. | A Punnett square for Pp and Pp gives PP, Pp, Pp and pp. That is 3 purple to 1 yellow.'],
  ['ebsr', 4, 'Which parents fit EAR 3 best?', ['Pp and pp', 'Pp and Pp', 'PP and pp', 'pp and pp'],
    ['What supports your answer?', ['About half of the kernels are yellow.', 'All of the kernels have the same color.', 'About one fourth of the kernels are yellow.', 'There are more yellow kernels than purple ones.']],
    'Compare 240 and 244. | They are almost equal, so the ratio is about 1 to 1. | Pp and pp give Pp, Pp, pp and pp, so half of the kernels are purple, and half are yellow.'],
  ['mc', 4, 'The class plants one YELLOW kernel from Ear 2. Can the plant pass on the allele for purple?', ['No, because a yellow kernel has only p alleles.', 'Yes, because both of its parents were purple.', 'Yes, because P is dominant, so it is always there.', 'No, because yellow kernels have no alleles at all.'],
    'Which alleles must a kernel have to be yellow? | It must be pp, because a single P would make it purple. | So it has no P to pass on, even though both of its parents carried one.'],
  ['mc', 4, 'A student says, "In Ear 1, both parents must be PP." What is the best answer?', ['Not for sure. PP with Pp or with pp would also give only purple kernels.', 'That is right. If one parent had a p, some of the kernels would be yellow.', 'Not for sure. Pp and Pp would also give only purple kernels on each ear.', 'That is right. Dominant alleles can come only from two parents with PP.'],
    'What does each kernel get if ONE parent is PP? | It always gets one P from this parent, so it is purple, no matter what comes from the other one. | So PP with PP, PP with Pp and PP with pp all fit Ear 1.'],
  ['write', 4, 'You have a purple kernel from Ear 2. You want to know if it is PP or Pp. Plan a cross that will tell you, and explain what each result would mean.',
    ['Which plant has alleles that you know for sure?', 'What would you count?', 'What do you expect for PP? For Pp?'],
    ['Crosses the plant with a yellow (pp) plant', 'Says that all purple kernels mean PP', 'Says that about half yellow kernels, or any yellow kernels, mean Pp'],
    'One good answer: I grow the purple kernel and cross the plant with a yellow plant, because a yellow plant is pp for sure. Then I count the kernels on the new ear. If all of them are purple, my plant was PP. If about half are yellow, as on Ear 3, my plant was Pp.\n\nWhy: The yellow parent can give only p. So the color of each kernel shows which allele came from my plant.']]);

// ===== Engineering =====
set(8, '7.MS-ETS1-2', 'ps', 'p8filter', 'Clearing Muddy Water', [
  'A team designs a filter that takes mud out of pond water for a school garden. The filter must meet three criteria. The water that comes out must have a cloudiness of 10 or less. One liter must run through in 5 minutes or less. The materials must cost $4 or less.',
  'The team builds four designs and tests each one three times. The table shows the averages. The water is for plants only. It is not safe to drink.'],
  tbl(['Design', 'Layers', 'Cloudi\u00ADness', 'Time for 1 L', 'Cost'], [['A', 'gravel', '45', '1 min', '$1'], ['B', 'sand', '12', '4 min', '$2'], ['C', 'sand, cotton', '6', '9 min', '$3'], ['D', 'gravel, sand', '9', '4 min', '$3']], 'Averages of three tests'), [
  ['mc', 2, 'Which design meets ALL three criteria?', ['Design D', 'Design A', 'Design B', 'Design C'],
    'Check each design against the three limits: cloudiness 10, time 5 minutes, cost $4. | A and B are too cloudy, with 45 and 12. C needs 9 minutes. | Design D has a cloudiness of 9, needs 4 minutes and costs $3. It meets all three.'],
  ['ebsr', 4, 'What does the COTTON layer do to a sand filter?', ['It makes the water clearer, but it slows the water down.', 'It makes the water clearer and also speeds the water up.', 'It makes the water cloudier, but it speeds the water up.', 'It changes the cost, but it does not change the water.'],
    ['Which two designs must you compare to see this?', ['Designs B and C', 'Designs A and C', 'Designs B and D', 'Designs C and D']],
    'Which two designs are alike in everything but the cotton? | B has only sand. C has sand and cotton. | The cloudiness goes from 12 to 6, which is better. The time goes from 4 to 9 minutes, which is worse. Engineers call this a trade-off.'],
  ['mc', 4, 'The team wants to make the water even clearer and stay within all of the limits. Which change should it test NEXT?', ['Add a very thin layer of cotton to Design D.', 'Take the sand out of Design D and use only gravel.', 'Add a thick layer of cotton to Design C.', 'Use Design A and pour the water through it once.'],
    'What made the water clearer in the table? What was the problem with it? | Cotton helped, but it slowed the water down too much. Design D has 1 minute and $1 left. | A thin layer uses the good part of Design C and may stay within the limits. Only a test can show if it does.'],
  ['mc', 3, 'Why did the team test each design THREE times?', ['To see if the results are reliable and not just chance', 'To make the filter work better each time it is used', 'To use up all of the muddy water that they had collected', 'To be sure that each design gets the same final result'],
    'What could be a little different each time that water is poured? | The amount of mud or the way of pouring could be different. | If three tests give similar numbers, the average is a fair measure of the design.'],
  ['write', 4, 'The garden club says, "We do not care how long it takes, but the water must be as clear as possible." Which design do you recommend now, and why did the best design change?',
    ['Which criterion has changed?', 'Which design has the clearest water?', 'Does it still meet the other limits?'],
    ['Recommends Design C', 'Uses data for the cloudiness and the cost', 'Explains that the best design depends on the criteria'],
    'One good answer: Now I recommend Design C. It has the clearest water, with a cloudiness of 6, and it costs $3, which is under the limit of $4. It needs 9 minutes for one liter, but the club does not mind. Design D was the best one before, because time was one of the criteria.\n\nWhy: No design is the best for everyone. The best one is the one that fits the criteria of the people who use it.']]);

// ===== Structures =====
set(8, '7.MS-ETS3-4(MA)', 'ps', 'p8span', 'Bridges from Craft Sticks', [
  'Four teams build model bridges from craft sticks and glue. Each bridge has to reach across a gap of 50 centimeters. The teams hang a bucket from the middle and add sand until the bridge breaks.',
  'When a bridge bends, its top is pushed together. This is called compression. Its bottom is pulled apart. This is called tension. A triangle keeps its shape under a load, but a square can be pushed out of shape.'],
  tbl(['Bridge', 'Design', 'Mass of the bridge', 'Load at breaking'], [['1', 'flat beam', '100 g', '2 kg'], ['2', 'beam, twice as thick', '200 g', '7 kg'], ['3', 'squares on both sides', '180 g', '5 kg'], ['4', 'triangles on both sides', '180 g', '18 kg']], 'Test of the four bridges'), [
  ['mc', 3, 'Which bridge holds the most for each gram of its OWN mass?', ['Bridge 4', 'Bridge 1', 'Bridge 2', 'Bridge 3'],
    'Divide the load by the mass of the bridge. Change the load to grams first. | Bridge 1: 2,000 ÷ 100 = 20. Bridge 2: 7,000 ÷ 200 = 35. Bridge 3: 5,000 ÷ 180 is about 28. Bridge 4: 18,000 ÷ 180 = 100. | Bridge 4 holds 100 times its own mass, so it uses its material the best.'],
  ['ebsr', 4, 'Why does Bridge 4 hold so much more than Bridge 3?', ['Triangles keep their shape under a load, but squares can lean over.', 'Bridge 4 uses many more sticks and much more glue than Bridge 3 does.', 'Squares are pulled apart by tension, but triangles have no forces in them.', 'Bridge 4 reaches across a much smaller gap than Bridge 3 has to.'],
    ['Which fact makes the comparison FAIR?', ['Both bridges have a mass of 180 grams.', 'Both bridges broke during the test.', 'Bridge 4 held a load of 18 kilograms.', 'Both bridges are models and not real.']],
    'What is the same for Bridges 3 and 4, and what is different? | The mass and the gap are the same. Only the shape is different. | So the shape is the reason. A square can be pushed into a slanted shape, but a triangle cannot unless a side breaks.'],
  ['drag', 3, 'Match each part of a loaded beam to the force in it.', ['The top of the beam', 'The bottom of the beam'], ['Compression (pushed together)', 'Tension (pulled apart)'], [0, 1],
    'Bend a sponge so that its middle goes down. What happens to the top? | The top gets shorter and is pushed together. The bottom gets longer. | So there is compression at the top and tension at the bottom. That is why beams often crack at the bottom first.'],
  ['mc', 4, 'A town needs a bridge that carries much more than Bridge 1 with as LITTLE extra material as possible. What do the data suggest?', ['Change the shape of the bridge and use triangles.', 'Keep the flat beam and make it twice as thick.', 'Keep the flat beam and make it twice as long.', 'Change the shape of the bridge and use squares.'],
    'How much did each change add in mass, and how much in load? | The thick beam added 100 g and 5 kg. The triangles added only 80 g and 16 kg. | So triangles give the most strength for the least material.'],
  ['write', 4, 'A model of craft sticks is not a real bridge. Name two things that engineers must think about for a real bridge that this test did not show, and explain why they matter.',
    ['How long does a real bridge have to last?', 'What moves on it? What does the weather do?', 'Do the engineers wait until it breaks?'],
    ['Names two things, such as moving cars, wind, rust, heat and cold, earthquakes, cost or safety', 'Explains why each one matters', 'Connects them to the test (one load, one time, indoors)'],
    'One good answer: The test used a load that hung still, but real cars and trucks move and make the bridge shake. Millions of them drive over it for many years, so small cracks can grow. The test was also indoors. A real bridge has wind, rain and salt that make steel rust. So engineers build it to hold much more than it will ever have to carry.\n\nWhy: A model is good for comparing shapes. It leaves out many parts of the real world.']]);

// ===== Growth: genes and environment =====
set(6, 'MS-LS1-5', 'ls', 'p6hydra', 'Blue or Pink?', [
  'A hydrangea is a garden shrub with large, round flower heads. Gardeners can grow new plants from cut-off branches. All plants that grow from the branches of one plant have the same genes.',
  'A garden club takes branches from two hydrangeas. Plant W has white flowers, and Plant C has colored ones. The club grows the branches in pots with acidic soil, pH 5, and in pots with soil of pH 7. In acidic soil, roots can take in more of the metal aluminum. All of the pots get the same light and water.'],
  tbl(['Branches from', 'Soil pH', 'Flower color', 'Average height'], [['Plant C', '5', 'blue', '92 cm'], ['Plant C', '7', 'pink', '90 cm'], ['Plant W', '5', 'white', '61 cm'], ['Plant W', '7', 'white', '60 cm']], 'After three years'), [
  ['mc', 3, 'Which rows show that the ENVIRONMENT can change the color of the flowers?', ['The two rows for Plant C', 'The two rows for Plant W', 'The two rows for pH 5', 'The two rows for pH 7'],
    'The genes must be the same, and the soil must be different. | Both rows for Plant C have the same genes. The flowers are blue at pH 5 and pink at pH 7. | So the soil made the difference, and soil is a part of the environment.'],
  ['ebsr', 4, 'What do the data show about the flowers of Plant W?', ['Its genes keep the flowers white in both kinds of soil.', 'Its flowers are white, because it gets less light and water.', 'Its flowers turn blue if the soil becomes acidic enough.', 'Its flowers have no genes that have to do with their color.'],
    ['Which data support your answer?', ['The flowers are white at pH 5 and at pH 7.', 'The plants are about 60 cm tall at both pH values.', 'The flowers of Plant C are blue in acidic soil.', 'Plant C grows taller than Plant W at pH 5.']],
    'What changed for Plant W, and what stayed the same? | The soil changed from pH 5 to pH 7, but the flowers stayed white. | So its genes do not let this soil change the color. The same environment can act differently on plants with other genes.'],
  ['mc', 3, 'What has the bigger effect on the HEIGHT of these plants?', ['The genes, because the height is different for Plants C and W', 'The soil, because the height is different for pH 5 and pH 7', 'The light, because the plants with more light grew taller', 'The color, because the plants with blue flowers grew taller'],
    'Compare the heights in two ways: the same plant in two soils, and two plants in the same soil. | The soil changes the height by only 1 or 2 cm. But Plant C is about 30 cm taller than Plant W. | The light was the same for all, so the genes explain most of the difference.'],
  ['mc', 4, 'A gardener cuts a branch from a PINK hydrangea of the Plant C kind and plants it in soil of pH 5. What color will its new flowers most likely have?', ['Blue', 'Pink', 'White', 'Half blue and half white'],
    'What does the branch bring along, and what is new? | It brings the genes of Plant C. The soil is new, with pH 5. | At pH 5, Plant C has blue flowers. The pink color came from the old soil, not from its genes alone.'],
  ['write', 4, 'A student says, "The way a plant looks comes only from its genes." Is this right? Use the data for the color and the height to explain.',
    ['Which rows have the same genes?', 'What was different in them?', 'What stayed almost the same?'],
    ['Says that the environment counts, too', 'Uses the color of Plant C as evidence for the environment', 'Uses the white flowers or the height as evidence for the genes'],
    'One good answer: This is only partly right. The two rows for Plant C have the same genes, but the flowers are blue at pH 5 and pink at pH 7. So the environment can change how a plant looks. The genes matter, too. Plant W stays white in both soils, and it is about 30 cm shorter than Plant C in both.\n\nWhy: Most traits come from genes and environment together. How much each one counts is different from trait to trait.']]);
}
