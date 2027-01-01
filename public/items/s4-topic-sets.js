/* Grade 4 science: one investigation set for ten topics of Florida's grade 4 list that had none (2026-12-29); other states whose lists
   use these topics get the sets, too. Same shape as s4-pool-sets.js, with the flag fl3 like the topics (s4-fl.js, s4-fl2.js).
   FACTS WERE CHECKED AGAINST (read 2026-12-29), with the lists in s4-fl.js and s4-fl2.js:
   - CDC, Life cycle of Aedes mosquitoes (eggs, larvae, pupae and adults; 7 to 10 days; larvae and pupae live in water in containers)
   - Space.com, Why the stars change with the seasons (stars come about 4 minutes earlier each day, because Earth moves around the Sun)
   - UC Irvine, Satellite-based beach monitoring (beach width from satellite pictures; storms and waves take sand, projects add it)
   - The Florida list of s4-fl2.js covers the aquifer, limestone and the rainy season
   Block masses follow from densities of about 0.6 (pine), 2.7 (aluminum) and 7.85 (steel) grams per cubic centimeter.
   The students and measurements are made up for practice and agree with the science above. */
{
const B = window.OWL_BANK.S4, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
let n = 0;
const set = (code, cat, key, title, paras, fig, qs) => { B.passages[key] = { title, paras, fig };
  for (const [type, diff, stem, ...a] of qs) { const it = { id: `s4v${String(++n).padStart(4, '0')}`, cat, psg: key, md: cat, align: { 'FL-BEST': code, TEKS: code }, fl3: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + n * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], k) => { const r = (n + k * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write three or four sentences.' }); else if (diff > 2) it.think = true;
    B.items.push(it); } };

// ===== Properties of matter =====
set('SC.4.P.8.1', 'ps', 'p4blocks', 'Painted Blocks', [
  'A teacher gives the class four blocks. All of them have the same size and shape, and all of them are painted blue. So nobody can see what they are made of.',
  'The class tests the blocks. One is made of pine wood, one of steel, one of aluminum and one of brass. Brass is a heavy metal that a magnet does not pull. The paint is so thin that it does not change the results.'],
  tbl(['Block', 'Mass', 'In water', 'Magnet'], [['1', '212 g', 'sinks', 'pulls it'], ['2', '16 g', 'floats', 'no pull'], ['3', '230 g', 'sinks', 'no pull'], ['4', '73 g', 'sinks', 'no pull']], 'Tests of the four blocks'), [
  ['drag', 3, 'Match each block to its material.', ['Block 1', 'Block 2', 'Block 3', 'Block 4'], ['Steel', 'Pine wood', 'Brass', 'Aluminum'], [0, 1, 2, 3],
    'Which block does a magnet pull? Which one floats? | A magnet pulls steel, so Block 1 is steel. Wood floats, so Block 2 is pine. | Blocks 3 and 4 are brass and aluminum. Brass is the heavy one, so it is Block 3.'],
  ['mc', 3, 'Which property is the SAME for all four blocks?', ['Their volume', 'Their mass', 'Their material', 'Their pull to a magnet'],
    'Read the first part of the text again. What is alike? | They have the same size and shape. | Volume is how much space something takes up. So all four have the same volume, but not the same mass.'],
  ['ebsr', 4, 'The class saws Block 2 in half. What will the smaller piece do in water?', ['It will float.', 'It will sink.', 'It will melt.', 'It will dissolve.'],
    ['Why?', ['It is still the same material as before.', 'It has a smaller mass than Block 1.', 'It has lost all of its blue paint.', 'It has the same mass as before.']],
    'What changes when you cut a block, and what stays the same? | The mass and the volume get smaller, but it is still pine wood. | Pine wood floats, no matter how big the piece is. So the half block floats, too.'],
  ['mc', 4, 'Another block has the same size. It weighs 73 g, it sinks, and a magnet does not pull it. What is the best conclusion?', ['It could be aluminum, because all of the results match Block 4.', 'It must be steel, because steel sinks and weighs 73 g as well.', 'It could be brass, because a magnet does not pull it either.', 'It must be wood, because it is a lot lighter than Block 1.'],
    'Compare the new block with each row of the table. | The mass, the water test and the magnet test all match Block 4. | So it could be aluminum. Brass blocks of this size weigh 230 g, and wood floats.'],
  ['write', 3, 'You get a fifth blue block of the same size. You may do only TWO tests. Which two tests would you choose to find out if it is one of these four materials? Explain your choice.',
    ['Which test gives a different result for every block?', 'Which test finds steel?', 'Why is one test not as sure as two?'],
    ['Chooses two tests that can tell the blocks apart, such as mass and magnet', 'Uses the table to explain what the results mean', 'Explains why two tests are better than one'],
    'One good answer: I would measure the mass first, because each of the four blocks has a different mass. Then I would use a magnet, because steel with 212 g and brass with 230 g are close to each other. A magnet pulls steel but not brass. With both results, I can be more sure.\n\nWhy: Each material has its own set of properties. The more of them match, the better the conclusion is.']]);

// ===== Magnets =====
set('SC.4.P.8.4', 'ps', 'p4pull', 'Is Bigger Stronger?', [
  'Nadia has three magnets. She thinks, "The biggest magnet must be the strongest one." She wants to test her idea.',
  'She pushes a paper clip slowly toward each magnet on a smooth table. She measures how far away it is when it jumps to the magnet. Then she finds out how many paper clips can hang from the magnet in one chain.'],
  tbl(['Magnet', 'Length', 'Clip jumps at', 'Clips in a chain'], [['Red', '10 cm', '1 cm', '3'], ['Black', '5 cm', '2 cm', '5'], ['Silver', '1 cm', '4 cm', '9']], 'Three magnets'), [
  ['mc', 2, 'What do Nadia\'s results show?', ['The smallest magnet is the strongest one.', 'The biggest magnet is the strongest one.', 'All three of the magnets are equally strong.', 'The black magnet is the weakest of the three.'],
    'Which magnet pulls the clip from the farthest away? Which one holds the most clips? | The silver magnet does both, with 4 cm and 9 clips. It is only 1 cm long. | So her idea was not right. What a magnet is made of matters more than its size.'],
  ['mc', 3, 'Why is it good that Nadia did TWO kinds of tests?', ['Both tests give the same order, so she can be more sure.', 'One test makes the magnets stronger for the other test.', 'The first test counts only when there is a second test.', 'Two tests show the color that is best for a magnet.'],
    'Put the magnets in order for each test. | Both times, it is silver first, then black, then red. | Two different tests that agree are better evidence than one.'],
  ['ebsr', 3, 'A clip lies 3 cm away from each magnet. Which magnet will make its clip jump?', ['Only the silver one', 'Only the red one', 'The red and the black one', 'All three magnets'],
    ['Which data support your answer?', ['4 cm is more than 3 cm.', '9 clips are more than 5.', '1 cm is the smallest length.', '10 cm is the biggest length.']],
    'How close must the clip be to each magnet before it jumps? | It must be at 1 cm for the red one, 2 cm for the black one and 4 cm for the silver one. | At 3 cm, only the silver magnet can pull it. A magnet can pull without touching.'],
  ['mc', 4, 'Nadia puts a thin sheet of paper between the silver magnet and the clip. What will most likely happen?', ['The clip will still jump, because the pull goes through paper.', 'The clip will not jump, because paper stops every magnet.', 'The clip will move away, because paper turns the pull around.', 'The clip will jump only if the paper is the same color.'],
    'Think of a magnet that holds a drawing on a refrigerator door. | The magnet pulls the steel door through the paper. | So the clip will still jump. It is only a little farther away from the magnet.'],
  ['write', 3, 'Nadia\'s friend says, "Your test was not fair, because the magnets are made of different materials." What did Nadia really find out, and what could she test next?',
    ['What was Nadia\'s idea?', 'Which things were different between the magnets?', 'How could she test size alone?'],
    ['Says that she showed that a bigger magnet is not always stronger', 'Agrees that size was not the only difference', 'Plans a test with magnets of the same material and different sizes'],
    'One good answer: Nadia found out that a bigger magnet is not always the stronger one, because the silver magnet is only 1 cm long and lifted 9 clips. But her friend is right that the magnets are different in two ways, size and material. To test only the size, she needs magnets of the same material in three sizes.\n\nWhy: To find the cause, only one thing may change at a time.']]);

// ===== Changes that make new materials =====
set('SC.4.P.9.1', 'ps', 'p4clues', 'Three Cups', [
  'Diego puts something different into each of three cups and stirs. He measures the temperature before and after. He watches for bubbles. Then he lets each cup dry out for a week and looks at what is left.',
  'He knows some clues that a NEW material was made: a gas forms that was not there before, the color changes in a way you did not expect, or the temperature changes on its own.'],
  tbl(['Cup', 'Bubbles?', 'Before, after', 'What was left'], [['1: salt, water', 'no', '20°C, 20°C', 'salt'], ['2: baking soda, vinegar', 'many', '20°C, 14°C', 'a white solid that is not baking soda'], ['3: sand, water', 'no', '20°C, 20°C', 'sand']], 'Diego\'s notes'), [
  ['mc', 2, 'In which cup was a NEW material made?', ['Only in Cup 2', 'Only in Cup 1', 'In Cups 1 and 3', 'In all three cups'],
    'Look for the clues in the table: gas, temperature and what is left. | Cup 2 has many bubbles, it got colder, and the solid that is left is not the one that he put in. | In Cups 1 and 3, he got back the same salt and the same sand.'],
  ['mc', 3, 'The salt in Cup 1 could not be seen after he stirred it. How do we know that it was still salt?', ['It was there again when the water was gone.', 'It made the water in the cup much colder.', 'It gave off many bubbles of a new gas.', 'It sank to the bottom right after he stirred.'],
    'What was left in Cup 1 after a week? | The water evaporated, and salt was left. | So the salt had only dissolved. It broke into bits too small to see, but it did not turn into something else.'],
  ['ebsr', 4, 'Diego weighs open Cup 2 before and after. It is 3 grams lighter after the bubbles stop. What is the best reason?', ['A gas went out of the cup into the air.', 'The cold made some of the matter vanish.', 'The baking soda became lighter as it got wet.', 'The vinegar soaked into the sides of the cup.'],
    ['How could he check this idea?', ['Do it again in a closed bag and weigh the bag before and after.', 'Do it again with warm water and leave the vinegar out.', 'Do it again and stir the cup for a longer time than before.', 'Do it again with a bigger spoon and with much more salt.']],
    'What did he see in Cup 2 that was not in the other cups? | He saw bubbles. Bubbles are gas, and gas can leave an open cup. | In a closed bag, the gas cannot get out. Then the mass should stay the same. Matter does not vanish.'],
  ['multi', 3, 'Select the TWO changes that also make a NEW material.', ['An iron gate rusts in the rain.', 'A piece of wood burns in a campfire.', 'An ice cube melts in a glass.', 'A piece of paper is cut into strips.', 'Sugar dissolves in a cup of tea.'], [0, 1],
    'Ask each time: Is it still the same material afterward? | Melted ice is still water, cut paper is still paper, and dissolved sugar is still sugar. | Rust is not iron anymore. Burned wood turns into ash, smoke and gases.'],
  ['write', 3, 'Diego\'s sister says, "Bubbles always mean that a new material was made. So boiling water makes a new material." Do you agree? Explain.',
    ['What is in the bubbles of boiling water?', 'What do you get when steam cools down?', 'Is one clue enough?'],
    ['Says no', 'Explains that the bubbles in boiling water are water as a gas', 'Says that more than one clue is needed, or compares it with Cup 2'],
    'One good answer: I do not agree. The bubbles in boiling water are water that has turned into a gas. When the steam cools, it turns back into liquid water, so it is the same material. In Cup 2, the bubbles were a new gas, and the solid that was left was new, too.\n\nWhy: One clue can fool you. Scientists look for several clues before they say that a new material was made.']]);

// ===== Forms of energy =====
set('SC.4.P.10.1', 'ps', 'p4solar', 'The Solar Car Race', [
  'A class builds a small car with a solar panel. The panel changes light into electrical energy, and a motor uses this energy to turn the wheels.',
  'The students time how long the car needs for a track of 10 meters. They do this in different kinds of light. They always use the same car and the same track.'],
  tbl(['Light', 'Time for 10 meters'], [['full sunshine', '5 seconds'], ['thin clouds', '10 seconds'], ['thick clouds', '20 seconds'], ['deep shade', 'does not move']], 'The same car in different light'), [
  ['mc', 2, 'What is the pattern?', ['More light makes the car faster.', 'More light makes the car slower.', 'More light makes the track shorter.', 'The light makes no difference at all.'],
    'A shorter time means a faster car. | In full sunshine it takes 5 seconds, under thin clouds 10, and under thick clouds 20. | So the more light the panel gets, the faster the car goes.'],
  ['drag', 3, 'Put the changes of energy in order.', ['Electrical energy in the wires', 'Light from the Sun', 'Motion of the wheels'], ['First', 'Second', 'Third'], [1, 0, 2],
    'What does the panel take in, and what does it give to the motor? | It takes in light and gives electrical energy to the motor. | The motor changes electrical energy into motion, and the wheels turn. It also makes a little sound and heat.'],
  ['ebsr', 4, 'In the thin clouds, how fast is the car compared with full sunshine?', ['Half as fast', 'Twice as fast', 'Equally fast', 'Four times as fast'],
    ['Which numbers show it?', ['10 seconds and 5 seconds for the same track', '20 seconds and 10 seconds for the same track', '10 meters for each kind of light', '20 seconds and 5 seconds for the same track']],
    'Compare the times for the same 10 meters. | Under thin clouds, the car takes 10 seconds. In full sunshine it takes 5. | It takes twice the time for the same distance, so it is half as fast.'],
  ['mc', 4, 'The car should also drive in deep shade. Which change would help the most?', ['Add a battery that the panel fills up while the Sun shines.', 'Paint the wheels yellow so that they look like the Sun.', 'Make the track shorter so that the car needs less time.', 'Take off the motor so that the car becomes a lot lighter.'],
    'What is missing in the shade? | The light is missing, so the motor gets no electrical energy. | A battery can store energy from sunny times and give it to the motor later. Without a motor, the car cannot drive at all.'],
  ['write', 3, 'A family wants to put solar panels on a roof. One side of the roof is in the shade of tall trees, and the other side is sunny all day. What should the family do? Use the car data.',
    ['What happened to the car in deep shade?', 'What happened in full sunshine?', 'Which side of the roof is like that?'],
    ['Chooses the sunny side', 'Uses data from the table', 'Explains that more light gives more electrical energy'],
    'One good answer: The family should put the panels on the sunny side. In full sunshine, the car went 10 meters in 5 seconds, but in deep shade it did not move at all. The panel needs light to make electrical energy. On the shady side, the panels would make very little.\n\nWhy: A solar panel does not make energy out of nothing. It changes light into electrical energy.']]);

// ===== Earth, the Moon and the stars =====
set('SC.4.E.5.1', 'es', 'p4orion', 'When Orion Is Highest', [
  'Orion is a group of bright stars that looks like a hunter. The pattern of its stars does not change from night to night. In one night, Orion seems to move across the sky from east to west.',
  'Ines wants to know if Orion is at the same place at the same TIME all winter. In the middle of each month, she finds the time when Orion is the highest in the sky.'],
  tbl(['Date', 'Orion is highest at about'], [['December 15', 'midnight'], ['January 15', '10 p.m.'], ['February 15', '8 p.m.'], ['March 15', '6 p.m.']], 'What Ines found'), [
  ['mc', 2, 'What is the pattern in the table?', ['Orion is highest about 2 hours earlier each month.', 'Orion is highest about 2 hours later each month.', 'Orion is highest at the same time in each month.', 'Orion is highest about 6 hours earlier each month.'],
    'Go from one row to the next. How does the time change? | It goes from midnight to 10 p.m., to 8 p.m., to 6 p.m. | Each month, it is about 2 hours earlier.'],
  ['mc', 4, 'When is Orion highest around APRIL 15, and can Ines see it then?', ['At about 4 p.m., so the bright Sun hides it', 'At about 4 p.m., so it is easy to see in the dark', 'At about 8 p.m., so it is easy to see in the dark', 'At about midnight, so she must stay up late'],
    'Follow the pattern for one more month. | 2 hours before 6 p.m. is 4 p.m. | At 4 p.m., the Sun is still up. The stars are there, but the bright sky hides them.'],
  ['ebsr', 4, 'Why does Orion move across the sky during ONE night?', ['Earth spins, and we turn with it.', 'The stars of Orion fly around Earth.', 'The Moon pulls the stars to the west.', 'Earth moves once around the Sun.'],
    ['Why does the time change from month to MONTH?', ['Earth moves around the Sun, so we look at other parts of space.', 'Earth spins faster in each month from December until March.', 'The stars of Orion move closer to each other in each month.', 'The Moon covers a bigger part of the sky in each month.']],
    'Earth moves in two ways. Which one takes a day, and which one takes a year? | Earth spins once in a day. So the stars and the Sun seem to cross the sky. | Earth also goes around the Sun once in a year. So the night side of Earth faces other stars in each season.'],
  ['mc', 3, 'Ines draws the pattern of Orion in December and again in February. How will the two drawings compare?', ['The stars make the same pattern in both drawings.', 'The stars are twice as far apart in February.', 'The pattern turns into a new shape in February.', 'The drawing in February has only half of the stars.'],
    'Read the first part of the text again. | The pattern of the stars does not change from night to night. | Only the place in the sky changes. That is why people can find the same star patterns each year.'],
  ['write', 4, 'A friend wants to see Orion on a summer evening in July. Use the pattern to explain why this will not work, and tell the friend a better time.',
    ['How many hours does the time move in each month?', 'Where is Orion in the summer?', 'Which months are best for the evening?'],
    ['Uses the pattern of 2 hours earlier each month', 'Says that in summer, Orion is in the sky in the daytime', 'Suggests a winter evening, such as in January or February'],
    'One good answer: It will not work in July. Orion is highest at midnight in December, and it is 2 hours earlier each month. By the middle of June, it is highest at about noon, so it is up in the daytime, and the Sun hides it. A better time is an evening in January or February, because Orion is highest at 10 p.m. or 8 p.m. then.\n\nWhy: Earth has moved to the other side of the Sun in summer. So at night, we look away from Orion.']]);

// ===== Space exploration and science tools =====
set('SC.4.E.6.5', 'es', 'p4sat', 'A Beach Seen from Space', [
  'Satellites move around Earth and take pictures of the same places again and again. Scientists use these pictures to measure how wide a beach in Florida is.',
  'They compare one beach for five years. In Year 3, there was a strong storm. In Year 4, workers pumped sand from the sea floor onto the beach.'],
  tbl(['Year', 'Width of the beach'], [['Year 1', '50 m'], ['Year 2', '48 m'], ['Year 3, after the storm', '30 m'], ['Year 4, after the new sand', '62 m'], ['Year 5', '57 m']], 'Measured in satellite pictures'), [
  ['mc', 2, 'How much of its width did the beach lose from Year 2 to Year 3?', ['18 meters', '20 meters', '30 meters', '78 meters'],
    'Which two numbers do you need? | You need Year 2 with 48 meters and Year 3 with 30 meters. | 48 − 30 = 18, so the beach lost 18 meters. Most of it was the work of the storm.'],
  ['mc', 3, 'Why is a satellite a good tool for this job?', ['It can take pictures of the same beach many times for years.', 'It can stop storms before they get to the beach in Florida.', 'It can put new sand on a beach without the help of workers.', 'It can show what the beach will look like in one hundred years.'],
    'What did the scientists need so that they could compare? | They needed pictures of the same place from different years. | A satellite passes over the same place again and again. It only takes pictures, and it cannot change the beach.'],
  ['ebsr', 4, 'Will the new sand stay on the beach forever?', ['Most likely not, because the beach is already getting narrower.', 'Most likely not, because the workers take the sand away again.', 'Most likely yes, because the beach is now wider than in Year 1.', 'Most likely yes, because no storm can move new sand anymore.'],
    ['Which data support your answer?', ['62 m in Year 4 and 57 m in Year 5', '30 m in Year 3 and 62 m in Year 4', '50 m in Year 1 and 48 m in Year 2', '48 m in Year 2 and 30 m in Year 3']],
    'What happened after the new sand was put on the beach? | The width went from 62 to 57 meters in one year. | Waves keep moving sand. So the beach will need new sand again after some years.'],
  ['mc', 4, 'On some days, a scientist cannot use the satellite pictures. What is the most likely reason?', ['Clouds cover the beach.', 'The satellite has landed.', 'The beach moved away.', 'The Moon is full that day.'],
    'What can come between a camera in space and the ground? | Clouds can. The camera sees only the tops of the clouds. | So scientists wait for a clear day, or they use other tools on the ground.'],
  ['write', 3, 'Tools that were made for space help people on Earth. Use the beach as an example. Who would want to know these data, and what could they decide with them?',
    ['Who lives or works near a beach?', 'What do the numbers tell them?', 'What could they do?'],
    ['Names a person or group, such as town leaders or people who live there', 'Uses data from the table', 'Names a decision that the data help with'],
    'One good answer: The leaders of the town would want to know the data. The beach was only 30 meters wide after the storm, so the waves came closer to the houses. The leaders could decide to add new sand, as in Year 4. They could also see that 5 meters are gone after one year, so they must save money for more sand.\n\nWhy: A satellite gives the same kind of data for many years. This helps people to plan.']]);

// ===== Inherited and learned =====
set('SC.4.L.16.2', 'ls', 'p4kits', 'Two Sister Cats', [
  'Two kittens, Pepper and Olive, have the same parents. When they were eight weeks old, they went to live with two different families.',
  'Pepper lives in a house with a garden. Her family feeds her from cans. Olive lives in an apartment. Her family gives her dry food and many snacks, and it has taught her to ring a small bell when she is hungry.'],
  tbl(['After two years', 'Pepper', 'Olive'], [['Fur', 'black', 'black and white'], ['Eyes', 'green', 'green'], ['Mass', '4 kg', '7 kg'], ['Runs to the kitchen when she hears', 'a can opener', 'a bag of snacks'], ['Rings a bell for food', 'no', 'yes']], 'The two cats today'), [
  ['drag', 2, 'Drag each fact to the right box.', ['Olive\'s green eyes', 'Olive rings a bell for food', 'Pepper\'s black fur', 'Pepper runs when she hears a can opener'], ['Inherited', 'Learned'], [0, 1, 0, 1],
    'Was the cat born with it, or did it learn it from what happened in its life? | Eye color and fur color come from the parents. | No kitten is born knowing what a bell or a can opener means. The cats learned that food comes next.'],
  ['mc', 3, 'Why is Olive so much HEAVIER than Pepper?', ['Mostly because of the food and snacks that she gets', 'Mostly because of the white patches in her fur', 'Mostly because she has other parents than Pepper', 'Mostly because the bell makes her muscles stronger'],
    'What is different in the lives of the two cats? | Olive gets many snacks and lives in an apartment, where she moves less. | A body can change through food and exercise. Fur color has nothing to do with it.'],
  ['ebsr', 4, 'Olive has kittens. Will the kittens ring a bell for food right after they are born?', ['No, because the bell is something that Olive has learned.', 'No, because only cats with white fur can ring a bell.', 'Yes, because kittens get everything from their mother.', 'Yes, because all kittens are born knowing about bells.'],
    ['Which fact supports your answer the most?', ['Pepper has the same parents, but she does not ring a bell.', 'Pepper and Olive both have green eyes, like many cats.', 'Olive has a mass of 7 kg, and Pepper has a mass of 4 kg.', 'Olive has black and white fur, and Pepper has black fur.']],
    'How did Olive get this behavior? | Her family taught her. Her sister, who has the same parents, does not do it. | Learned behavior is not passed on to the young. But the kittens could learn it, too.'],
  ['mc', 4, 'The sisters have the same parents. Why is their fur NOT the same?', ['Each kitten gets its own mix of traits from both parents.', 'Olive has learned to grow white fur in her apartment.', 'Pepper\'s fur turned black because of the food in the cans.', 'Kittens get their traits only from the place where they live.'],
    'Think of brothers and sisters that you know. Do they look exactly alike? | They do not. Each child gets some traits from the mother and some from the father, and the mix is different. | So sister cats can have different fur, even though the parents are the same.'],
  ['write', 3, 'Olive\'s family wants her to be healthy and lose some mass. Can this trait be changed? Can the family also change the color of her eyes? Explain the difference.',
    ['What has made Olive heavy?', 'Where does eye color come from?', 'What can the family do?'],
    ['Says that the mass can change with food and exercise', 'Says that the eye color cannot be changed, because it is inherited', 'Uses facts about the cats'],
    'One good answer: The family can change her mass. Olive gets many snacks, and her sister with other food weighs only 4 kg. If she gets fewer snacks and plays more, she can lose mass. The family should ask a vet for a plan. The green color of her eyes comes from her parents, so nobody can change it with food or training.\n\nWhy: Some traits come only from the parents. Others also depend on how an animal lives.']]);

// ===== Life cycles =====
set('SC.4.L.16.4', 'ls', 'p4tub', 'The Forgotten Bucket', [
  'After a rain, an old bucket in a Florida yard is full of water. A mosquito lays its eggs on the side of the bucket. A science club puts a fine net over the bucket, so that no mosquito can get out. Then the club counts what is inside.',
  'A mosquito goes through four stages: egg, larva, pupa and adult. Larvae and pupae live in the water. Only the adults can fly.'],
  tbl(['Day', 'Eggs', 'Larvae', 'Pupae', 'Adults'], [['1', '100', '0', '0', '0'], ['4', '5', '88', '0', '0'], ['7', '0', '30', '55', '0'], ['10', '0', '0', '8', '72']], 'What the club counts'), [
  ['mc', 2, 'Which stage comes right after the LARVA?', ['Pupa', 'Egg', 'Adult', 'Nymph'],
    'On Day 4, most are larvae. What are most of them on Day 7? | On Day 7, there are 55 pupae and only 30 larvae left. | So a larva turns into a pupa. Then the pupa turns into an adult.'],
  ['mc', 3, 'Why are there 100 eggs but only 72 adults, plus 8 pupae?', ['Some of them died before they became adults.', 'Some of the adults went back into the eggs.', 'Some of the adults flew away over the net.', 'Some of the eggs turned right into adults.'],
    'Add what is alive on each day. | It is 100, then 93, then 85, then 80. | The number goes down each time, and the net keeps them all inside. So some died on the way. This is why many animals lay a lot of eggs.'],
  ['ebsr', 4, 'The club wants NO adult mosquitoes to come out of any bucket. How often should people pour out the water?', ['Once a week', 'Once a month', 'Every two weeks', 'Once a year'],
    ['Which data support your answer?', ['On Day 7 there were no adults, but on Day 10 there were 72.', 'On Day 1 there were 100 eggs, and on Day 4 there were 5.', 'On Day 4 there were 88 larvae, and on Day 7 there were 30.', 'On Day 10 there were 8 pupae, and on Day 1 there were none.']],
    'When do the first ones begin to fly? Look at the last column. | It is after Day 7 and before Day 10. | If the water is poured out each week, the larvae and pupae die before they can fly. Scrub the bucket, too, because eggs stick to its sides.'],
  ['mc', 3, 'A grasshopper has only three stages: egg, nymph and adult. How is a NYMPH different from a mosquito larva?', ['A nymph looks like a small adult, but a larva looks very different.', 'A nymph looks very different from an adult, but a larva does not.', 'A nymph lives only in water, but a larva lives only in the grass.', 'A nymph can fly on the first day, but a larva flies in the third week.'],
    'Think of a young grasshopper. What does it look like? | It looks like its parents, only smaller and with no full wings. | A mosquito larva is like a tiny worm in the water. It must become a pupa first, and then its body changes completely.'],
  ['write', 3, 'Write a short tip for people in your street that tells how to have fewer mosquitoes. Use the life cycle to explain why your tip works.',
    ['Where do the larvae and pupae live?', 'How many days does it take?', 'What can people do at home?'],
    ['Gives a tip such as pouring out water once a week or covering buckets', 'Says that larvae and pupae need water', 'Uses the time in the table'],
    'One good answer: Pour out the water in buckets, flower pots and toys once a week. Mosquito larvae and pupae live in the water and cannot fly. In the bucket of the club, there were no adults on Day 7, but there were 72 on Day 10. If you pour out the water each week, they never become adults.\n\nWhy: If you stop one stage, the whole life cycle stops.']]);

// ===== Food chains and energy =====
set('SC.4.L.17.3', 'ls', 'p4marsh', 'Energy in the Marsh', [
  'In a Florida marsh, grasshoppers eat grass, frogs eat grasshoppers, and herons eat frogs. Every living thing uses most of its energy to live, grow and move. That energy leaves as heat. Only a small part is stored in its body and can be passed on.',
  'Scientists worked out how much energy is stored at each step of this food chain. They use units, and they start with 10,000 units in the grass.'],
  tbl(['Living thing', 'Energy stored', 'Role'], [['Grass', '10,000 units', 'producer'], ['Grasshoppers', '1,000 units', 'eats plants'], ['Frogs', '100 units', 'eats animals'], ['Herons', '10 units', 'eats animals']], 'Energy at each step'), [
  ['mc', 2, 'What is the pattern in the numbers?', ['Each step has one tenth of the energy of the step before.', 'Each step has one half of the energy of the step before.', 'Each step has ten times the energy of the step before.', 'Each step has the same energy as the step before.'],
    'How do you get from 10,000 to 1,000, and from 1,000 to 100? | You divide by 10 each time. | So only about one tenth of the energy goes on to the next step. Most of it is used up and leaves as heat.'],
  ['mc', 3, 'Why are there many more grasshoppers than herons in the marsh?', ['Much more energy is left for the grasshoppers than for the herons.', 'Herons are too slow to have as many young as grasshoppers have.', 'Grasshoppers eat herons, so the herons can never grow in number.', 'Herons get their energy right from the Sun and need only a little.'],
    'How much energy is stored in the food of each animal? | Grasshoppers eat grass, which has 10,000 units. Herons eat frogs, which have only 100. | With so little energy at the end of the chain, only a few herons can live there.'],
  ['ebsr', 4, 'Where did all of the energy in this food chain come from at the start?', ['From the Sun', 'From the soil', 'From the water', 'From the herons'],
    ['How did it get into the food chain?', ['The grass used sunlight to make its own food.', 'The grasshoppers warmed up in the sunshine.', 'The frogs drank the warm water of the marsh.', 'The herons brought it with them in the spring.']],
    'Which living thing in the chain makes its own food? | The grass does. It is the producer. | Plants use light from the Sun, air and water to make food. So the energy of all of the animals comes from the Sun first.'],
  ['mc', 4, 'A dry year cuts the grass to HALF. If the pattern stays the same, about how many units can the herons store?', ['5 units', '10 units', '50 units', '20 units'],
    'Start with the grass: half of 10,000 is 5,000. Then follow the pattern. | Grasshoppers have 500, and frogs have 50. | Herons have one tenth of that, which is 5 units. A change at the start reaches the end of the chain.'],
  ['write', 4, 'A student says, "Herons never eat grass, so they do not need it." Explain why this is wrong. Use the food chain and the numbers.',
    ['What do herons eat, and what do those animals eat?', 'What would happen to each step without grass?', 'Which numbers help you?'],
    ['Follows the chain from grass to herons', 'Says that without grass, no energy would get to the herons', 'Uses numbers from the table'],
    'One good answer: Herons eat frogs, frogs eat grasshoppers, and grasshoppers eat grass. Without grass, the grasshoppers would have no food, and then the frogs would have none. The 10 units in the herons come from the 10,000 units in the grass. So herons need the grass, even if they never eat it.\n\nWhy: Every animal gets its energy from plants, either by eating them or by eating animals that ate them.']]);

// ===== Natural resources of Florida =====
set('SC.4.E.6.6', 'es', 'p4well', 'Water Under Our Feet', [
  'Most of Florida\'s drinking water comes from under the ground. Rain sinks through sand and fills the spaces in the limestone rock below. Towns pump the water up from wells.',
  'A town in Florida measures how deep the water is in one test well. A bigger number means that the water is farther down, so there is less of it. In Florida, spring is often dry, and the rainy season begins around June.'],
  tbl(['Month', 'Rain', 'Water pumped', 'Water is down at'], [['March', '2 inches', '90 units', '14 feet'], ['April', '1 inch', '110 units', '17 feet'], ['May', '3 inches', '120 units', '19 feet'], ['June', '8 inches', '90 units', '16 feet'], ['July', '9 inches', '80 units', '12 feet']], 'One town, five months'), [
  ['mc', 2, 'In which month was there the LEAST water under the ground?', ['May', 'March', 'April', 'July'],
    'A bigger number of feet means that the water is farther down. | The biggest number is 19 feet, in May. | So the well had the least water in May, after a dry spring.'],
  ['ebsr', 4, 'Why did the water in the ground go down from March to May?', ['The town pumped out more water than the rain put back.', 'The rain put back more water than the town pumped out.', 'The limestone rock grew and pushed the water down.', 'The water in the ground dried up in the hot sunshine.'],
    ['Which data support your answer?', ['Little rain, only 1 to 3 inches, and more water pumped', 'A lot of rain, 8 to 9 inches, and less water pumped', 'The water was at 16 feet in June and at 12 feet in July', 'The town pumped 90 units in March and also in June']],
    'What puts water into the ground? What takes it out? | Rain puts it in, and pumps take it out. | In April and May, there was little rain, and the town pumped more. So more went out than came in.'],
  ['mc', 3, 'People in this town use more water in April and May. What is the most likely reason?', ['It rains little, so they water their lawns and gardens more.', 'It rains a lot, so they must pump the water out of the streets.', 'It is cold, so they need more water to heat up their homes.', 'It is dark, so they need more water to make their food grow.'],
    'What is the weather like in a Florida spring? | It is warm and often dry. | When it does not rain, lawns, gardens and fields need water from the wells. So people pump the most when the rain gives the least.'],
  ['mc', 4, 'The town covers a large field with streets and parking lots. How can this change the water in the ground?', ['Less water will sink in, because rain cannot go through pavement.', 'More water will sink in, because pavement is smooth and very hard.', 'Nothing will change, because the same amount of rain still falls.', 'The water will turn salty, because there is salt in all pavement.'],
    'Where does the rain go when it lands on sand? Where does it go on a street? | On sand, it sinks in. On a street, it runs off into drains and ditches. | So less water gets down to the limestone, and the wells fill up more slowly.'],
  ['write', 3, 'A neighbor says, "It rains so much in Florida that we never have to save water." Use the data to answer, and give one way to save water.',
    ['What happened in the well in spring?', 'When did the water come back up?', 'What can a family do in the dry months?'],
    ['Says that the water under the ground can go down, even in Florida', 'Uses data from the table', 'Gives a way to save water, such as watering the lawn less in spring'],
    'One good answer: It does rain a lot in summer, but not all year. In April there was only 1 inch of rain, and the town pumped 110 units. The water in the well went from 14 feet down to 19 feet by May. A family can save water by watering the lawn less often in spring or by choosing plants that need little water.\n\nWhy: Water is renewable, but only if we do not take it out faster than the rain puts it back.']]);
}
