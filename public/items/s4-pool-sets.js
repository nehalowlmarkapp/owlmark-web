/* Grade 4 science: one investigation set for each of the 14 shared topics (2026-12-29). A set is a short passage, one data table, four
   questions and one written answer. Everything carries pool: true, like the topics themselves (s4-pool.js, s4-pool2.js, state-sci.js).
   FACTS WERE CHECKED AGAINST (read 2026-12-29), with the lists in s4-pool.js and s4-pool2.js:
   - NASA, Planetary Fact Sheet (distance from the Sun 36, 93, 142 and 484 million miles; year 88, 365, 687 and 4,331 days; gravity 0.38, 1,
     0.38 and 2.36 times Earth's for Mercury, Earth, Mars and Jupiter)
   - NOAA JetStream, The Sea Breeze (land warms and cools faster than the ocean; wind from the sea during the day and from the land at night)
   - NOAA, Currents tutorial, The global conveyor belt (salt stays behind when sea ice forms, so the cold water left gets saltier and sinks)
   - Persson et al. 2003, PNAS (more small fish in a lake, fewer tiny animals that eat algae, more algae)
   - University of Minnesota Extension, Riparian buffers (plants along a stream keep soil out of it)
   Shadow and daylight numbers are worked out for 40 degrees north from the height of the Sun; lever numbers from force x distance.
   The students, places and measurements are made up for practice and agree with the science above. */
{
const B = window.OWL_BANK.S4, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
let n = 0;
const set = (code, cat, key, title, paras, fig, qs) => { B.passages[key] = { title, paras, fig };
  for (const [type, diff, stem, ...a] of qs) { const it = { id: `s4u${String(++n).padStart(4, '0')}`, cat, psg: key, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code }, pool: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + n * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], k) => { const r = (n + k * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write three or four sentences.' }); else if (diff > 2) it.think = true;
    B.items.push(it); } };

// ===== The water cycle =====
set('OWL4.WATER', 'es', 'p4pans', 'Where Did the Water Go?', [
  'Rosa wants to know what makes water evaporate faster. She pours 200 milliliters of water into each of four containers. Pans A, B and D are wide and have the same shape. Container C is a tall, narrow jar.',
  'She puts clear plastic over Pan D and seals it. After two days, she measures the water. Drops hang on the inside of the plastic on Pan D.'],
  tbl(['Container', 'Place', 'Cover', 'Water left'], [['A, wide pan', 'sunny', 'none', '110 mL'], ['B, wide pan', 'shady', 'none', '160 mL'], ['C, narrow jar', 'sunny', 'none', '165 mL'], ['D, wide pan', 'sunny', 'plastic', '198 mL']], 'After two days'), [
  ['mc', 3, 'Rosa wants to find out if SUNSHINE makes a difference. Which two containers should she compare?', ['A and B', 'A and C', 'B and C', 'B and D'],
    'In a fair test, only one thing is different. Which two are alike in shape and cover? | A and B are both wide pans with no cover. One was in the sun, and the other was in the shade. | The place is the only difference between A and B, so they show what sunshine does.'],
  ['mc', 3, 'How much MORE water evaporated from Pan A than from Jar C?', ['55 mL', '35 mL', '90 mL', '275 mL'],
    'The table shows the water that is LEFT. How much is missing from each one? | A lost 200 − 110 = 90 mL, and C lost 200 − 165 = 35 mL. | 90 − 35 = 55, so 55 mL more evaporated from the wide pan. More of its water touches the air.'],
  ['drag', 2, 'Match what happened to the part of the water cycle.', ['The water in Pan A turned into a gas.', 'Drops formed under the plastic on Pan D.', 'Large drops fell back into Pan D.'], ['Evaporation', 'Condensation', 'Precipitation'], [0, 1, 2],
    'Look at how the water changed: into a gas, into a liquid, or only its place. | Liquid to gas is evaporation. Gas to liquid is condensation. | Drops that fall are like rain, so they are precipitation. Pan D is a small model of the water cycle.'],
  ['ebsr', 4, 'Why did Pan D keep almost all of its water?', ['The water vapor could not get out, and it turned back into drops.', 'The plastic kept the Sun\'s heat out, so no water could evaporate.', 'The plastic made new water when the sunshine heated it up.', 'The water in Pan D was colder than ice for both of the days.'],
    ['Which observation supports your answer the most?', ['Drops hung on the inside of the plastic.', 'Pan D and Pan A were both wide pans.', 'Rosa measured the water after two days.', 'Pan B was in the shade with no cover.']],
    'Look for a sign that some water in Pan D did turn into a gas. | Drops on the inside of the plastic can only come from water that evaporated and then touched the cooler plastic. | So the vapor was trapped, it turned back into drops, and the water stayed in the pan.'],
  ['write', 3, 'A hot, sunny town keeps its drinking water in a wide, open pond. Tell the town two ways to lose less water. Use Rosa\'s data.',
    ['Which container lost the most water?', 'Which containers lost less, and what was different?', 'How could the town do the same with a pond?'],
    ['Gives two ways that fit the data, such as a cover, shade, or a deep and narrow shape', 'Uses numbers from the table', 'Tells why less water evaporates'],
    'One good answer: The town could cover the pond. The covered pan still had 198 mL, but the open pan had only 110 mL. The town could also shade the water, because the pan in the shade kept 160 mL. With less heat, less water evaporates.\n\nWhy: Heat and a wide surface make water evaporate faster. A cover keeps the vapor in.']]);

// ===== Weather and climate =====
set('OWL4.WEATHER', 'es', 'p4camp', 'Storm Day at Camp Cedar', [
  'Every two hours, the children at Camp Cedar check their weather station. They read the temperature, the air pressure and the speed of the wind, and they look at the sky.',
  'One day in June, a storm came through. The table shows what the children wrote down.'],
  tbl(['Time', 'Temp.', 'Air pressure', 'Wind', 'Sky'], [['8 a.m.', '78°F', '30.0 in.', '5 mph', 'sunny'], ['10 a.m.', '82°F', '29.9 in.', '8 mph', 'some clouds'], ['Noon', '84°F', '29.6 in.', '18 mph', 'dark clouds'], ['2 p.m.', '66°F', '29.5 in.', '35 mph', 'heavy rain'], ['4 p.m.', '64°F', '29.8 in.', '10 mph', 'clearing']], 'June 12 at Camp Cedar'), [
  ['multi', 3, 'At noon, it was not raining yet. Select the TWO signs in the noon data that a storm was coming.', ['The air pressure had dropped since the morning.', 'The wind was more than twice as fast as at 10 a.m.', 'The temperature was the lowest of the whole day.', 'The sky was clear and blue from one side to the other.', 'The air pressure was the highest of the whole day.'], [0, 1],
    'Compare the noon row with the two rows above it. | The pressure went from 30.0 to 29.9 to 29.6. The wind went from 8 to 18 miles per hour. | Falling air pressure and a wind that gets stronger often come before a storm.'],
  ['ebsr', 4, 'What most likely happened between noon and 2 p.m.?', ['A mass of cold air moved in and pushed the warm air up.', 'A mass of warm air moved in and heated up the camp.', 'The Sun went down, so the air at the camp cooled off.', 'The air stopped moving, so all of the clouds went away.'],
    ['Which data support your answer the most?', ['The temperature fell from 84°F to 66°F.', 'The sky was sunny at 8 a.m.', 'The temperature rose from 78°F to 82°F.', 'The wind was 10 mph at 4 p.m.']],
    'Which number changed the most in those two hours? | The temperature fell 18 degrees in the middle of the day, while the Sun was still up. | Cold air came in. It pushed the warm, wet air up, and that made clouds and heavy rain.'],
  ['mc', 3, 'Ben says, "This table shows that Camp Cedar has a stormy climate." What is wrong with his idea?', ['One day shows weather. Climate is the pattern of many years.', 'Climate is about temperature only, and not about rain or wind.', 'A place has a climate only if it is near an ocean or a desert.', 'The table should show the weather for every minute of the day.'],
    'How long is the time in the table? How long a time does climate describe? | The table shows eight hours of one day. | Climate is the usual weather over many years, so one stormy day cannot show it.'],
  ['mc', 3, 'Which forecast for 6 p.m. fits the data best?', ['Dry, with light wind and cool air', 'Heavy rain, with wind over 40 mph', 'Hotter than it was at noon', 'Snow, because the air is so cold'],
    'What changed from 2 p.m. to 4 p.m.? | The pressure went back up, the wind slowed down to 10 mph, and the sky began to clear. | Rising pressure often brings better weather, so dry air and a light wind are the best guess.'],
  ['write', 3, 'The camp wants a rule that tells when children must come inside BEFORE a storm hits. Write a rule and use the data to explain it.',
    ['What did the tools show at noon, before the rain?', 'Which change is easy to see?', 'What should the leaders do then?'],
    ['Gives a clear rule with a sign that comes before the rain', 'Uses data from the table (for example, pressure from 30.0 to 29.6 or wind from 8 to 18 mph)', 'Explains why the sign is a warning'],
    'One good answer: Come inside when the air pressure drops fast and the wind gets stronger. On June 12, the pressure fell from 30.0 to 29.6 inches by noon, and the wind went from 8 to 18 miles per hour. The heavy rain was there by 2 p.m., so these signs came before the storm.\n\nWhy: Low pressure often brings clouds, wind and rain. A good rule uses signs that come early enough. Also go inside every time that you hear thunder.']]);

// ===== Circuits =====
set('OWL4.CIRCUIT', 'ps', 'p4gap', 'Close the Gap', [
  'Theo builds a circuit with a battery, a bulb and wires. He leaves a gap between two of the wires. Then he puts one object at a time into the gap and watches the bulb.',
  'The painted nail is made of steel, and it has a thick coat of paint all over.'],
  tbl(['Object in the gap', 'Made of', 'Bulb'], [['Wire', 'copper', 'bright'], ['Paper clip', 'steel', 'bright'], ['Comb', 'plastic', 'off'], ['Craft stick', 'wood', 'off'], ['Pencil core', 'graphite', 'dim'], ['Painted nail', 'steel and paint', 'off']], 'What Theo saw'), [
  ['mc', 3, 'Steel lit up the bulb in the paper clip, but the painted nail did not. What explains this best?', ['The paint is an insulator between the wires and the steel.', 'The nail is longer, and electricity cannot travel that far.', 'Steel conducts electricity only when it is bent like a clip.', 'The battery ran out of energy just before the nail was tested.'],
    'What do the wires touch when the nail is in the gap? | They touch the paint and not the steel. | Paint does not let the current through. So it keeps the current away from the steel.'],
  ['mc', 4, 'How could Theo best test the idea that the paint is the reason?', ['Scrape the paint off both ends and test the same nail again.', 'Put a second coat of paint on the nail and test it again.', 'Test a nail made of plastic that has the same shape and color.', 'Use two bulbs in the circuit instead of one bulb with the nail.'],
    'A fair test changes only the paint and nothing else. | If he scrapes the ends, the wires touch the steel. The nail, the bulb and the battery stay the same. | If the bulb now lights up, the paint was the reason.'],
  ['drag', 2, 'Drag each object to the right box.', ['Wire', 'Comb', 'Craft stick', 'Paper clip'], ['Conductor', 'Insulator'], [0, 1, 1, 0],
    'What does the bulb do when the current can go through an object? | It lights up. The wire and the paper clip lit it up. | The bulb stayed off with the comb and the craft stick, so plastic and wood are insulators.'],
  ['drop', 3, 'Finish the sentences about the pencil core and the comb.', 'With the pencil core, some current flows, but {0} than through copper. With the comb in the gap, the circuit is {1}.', [['less', 'more'], ['open', 'closed']], ['less', 'open'],
    'A dim bulb and a bulb that is off do not mean the same thing. | Dim means that a little current gets through. Off means that none does. | So less current flows through the pencil core, and the comb leaves the circuit open.'],
  ['write', 3, 'An electrician needs a safe screwdriver. Which part should be metal, and which part should be plastic? Use Theo\'s data to explain.',
    ['Which part turns the screw?', 'Which part does the hand touch?', 'What did the comb and the paper clip show?'],
    ['Chooses metal for the tip and plastic for the handle', 'Uses data (the comb kept the bulb off, and the steel paper clip made it bright)', 'Explains that an insulator keeps the current away from the hand'],
    'One good answer: The tip should be steel, because it has to be strong. But steel lets current through, and the paper clip made the bulb bright. So the handle should be plastic. The plastic comb kept the bulb off, so plastic keeps the current away from the hand.\n\nWhy: Metals are good conductors. Plastic is an insulator. Never touch a wall outlet or a broken wire, not even with a tool like this.']]);

// ===== Mixtures and solutions =====
set('OWL4.MIX', 'ps', 'p4bucket', 'Take It Apart', [
  'A class gets a cup with 100 grams of a dry mixture. It has sand, table salt and tiny bits of iron in it. The class has to separate the three parts.',
  'The table shows the steps. In Step 2, the class used 200 grams of warm water, and it dried the sand before it was weighed.'],
  tbl(['Step', 'What the class did', 'What it got'], [['1', 'Moved a magnet in a plastic bag through the mixture', '20 g of iron'], ['2', 'Added water, stirred, and poured it through a paper filter', '49 g of dry sand'], ['3', 'Let the water that came through evaporate', '30 g of salt']], 'Steps of the class'), [
  ['mc', 3, 'Why did the class add WATER in Step 2?', ['Salt dissolves in water and goes through the filter, but sand does not.', 'Sand dissolves in water and goes through the filter, but salt does not.', 'Water makes the salt magnetic, so that the magnet can pull it out later.', 'Water changes the sand into a new material that is easier to weigh.'],
    'What does each material do in water? | The salt dissolves. The sand stays in solid grains that are too big for the holes in the paper. | So the salt water runs through the filter, and the sand stays behind.'],
  ['mc', 4, 'How much did the salt water weigh that came through the filter, if none of it was spilled?', ['230 grams', '200 grams', '170 grams', '250 grams'],
    'Dissolved salt does not vanish. What is in the cup under the filter? | It holds 200 grams of water and 30 grams of salt. | 200 + 30 = 230. When salt dissolves, its mass is still there.'],
  ['ebsr', 4, 'The class began with 100 grams, but the three parts weigh only 99 grams. What is the best explanation?', ['A few grains of sand stuck to the filter paper.', 'One gram of the sand turned into nothing at all.', 'The magnet changed one gram of iron into energy.', 'Mixtures always lose some mass if they are stirred.'],
    ['How could the class check this?', ['Weigh the filter paper before Step 2 and after it is dry again.', 'Leave the salt out of the mixture and start with 70 grams.', 'Stir the water for a longer time before they pour it out.', 'Use a stronger magnet in Step 1 to pull all of the iron out.']],
    'Matter does not disappear. Where could one gram still be? | It could be on a tool that the sand touched, like the filter. | If the dry paper weighs one gram more than before, the missing sand is on it.'],
  ['multi', 3, 'Select the TWO facts that show that the cup held a MIXTURE and not one new material.', ['The iron could still be pulled out with a magnet.', 'The sand looked the same before and after.', 'The mixture had a mass of 100 grams.', 'The class used warm water in Step 2.', 'The class needed three steps to do it.'], [0, 1],
    'In a mixture, each part keeps its own properties. Which facts show that? | The iron was still magnetic, and the sand was still sand. | The mass, the water and the number of steps do not tell if the parts changed.'],
  ['write', 3, 'You have a mixture of sugar, small stones and steel paper clips. Write a plan to get all three parts back.',
    ['Which part can a magnet pull out?', 'Which part dissolves in water?', 'How do you get a dissolved solid back?'],
    ['Uses a magnet for the paper clips', 'Uses water and a filter or strainer to take out the stones', 'Lets the water evaporate to get the sugar back, and gives a reason for the steps'],
    'One good answer: First I pull the paper clips out with a magnet, because steel is magnetic and the other two are not. Then I add water and stir. The sugar dissolves, but the stones do not, so I can catch the stones in a strainer. Last, I let the water evaporate, and the sugar stays in the pan.\n\nWhy: Each step uses one property that only one of the parts has.']]);

// ===== Forces =====
set('OWL4.FORCE', 'ps', 'p4sled', 'Pull the Sled', [
  'Mia pulls a small wooden sled with a spring scale. The scale shows how hard she pulls, in newtons. She pulls harder and harder until the sled just begins to move, and then she reads the scale.',
  'She tests the sled on a smooth floor and on a carpet. She also puts books on the sled. All of the books weigh the same.'],
  tbl(['Books on the sled', 'Smooth floor', 'Carpet'], [['0', '1 N', '2 N'], ['2', '2 N', '4 N'], ['4', '3 N', '6 N']], 'Pull that starts the sled moving'), [
  ['mc', 3, 'The pattern goes on. What pull would start the sled with SIX books on the CARPET?', ['8 N', '4 N', '7 N', '12 N'],
    'Read down the carpet column. How much does it grow each time? | It goes 2, 4, 6. Two more books add 2 newtons each time. | 6 + 2 = 8, so the sled with six books needs a pull of 8 newtons.'],
  ['mc', 4, 'The sled is on the CARPET with four books. Mia pulls with 3 N, and the sled stays still. Why?', ['Friction pulls back with 3 N, so the forces are balanced.', 'No forces act on the sled, because the sled is not moving.', 'Gravity pulls the sled forward and cancels out her pull.', 'Her pull is a force only after the sled has begun to move.'],
    'If something stays still, what do we know about the forces on it? | They are balanced. Her pull goes forward, so another force must pull back just as hard. | That force is friction. It can grow up to 6 newtons here, and then the sled begins to move.'],
  ['drop', 2, 'Finish the sentences about friction.', 'More books press the sled harder against the floor, so friction gets {0}. Friction on the smooth floor is {1} than on the carpet.', [['greater', 'smaller'], ['less', 'more']], ['greater', 'less'],
    'Which way do the numbers go when books are added? | They go up on both floors. Then compare the two columns in one row. | Every number for the smooth floor is smaller, so it has less friction.'],
  ['multi', 3, 'Select the TWO things that Mia must keep the SAME to compare the two floors fairly.', ['The sled that she pulls', 'The number of books on the sled', 'The kind of floor under the sled', 'The number that the scale shows', 'The day of the week when she tests'], [0, 1],
    'She wants to compare floors, so the floor has to change. What else could change the friction? | A different sled or more books would change it, too. | So she uses the same sled and the same number of books. The scale shows the result, and the day does not matter.'],
  ['write', 3, 'You want to slide a heavy box of toys across a carpet. Give two ways to make it easier, and use Mia\'s data to explain.',
    ['What did the books do to the pull?', 'What did the smooth floor do?', 'How can you use that for the box?'],
    ['Gives two ways, such as taking toys out and putting something smooth under the box', 'Uses numbers from the table', 'Explains that there is less friction'],
    'One good answer: I can take some toys out. With four books the sled on the carpet needed 6 newtons, but with no books only 2. I can also put a smooth board under the box and across the carpet, because the smooth floor needed half the pull of the carpet. Both ways make less friction.\n\nWhy: Friction gets smaller when less weight presses down and when the surfaces are smoother.']]);

// ===== Seasons and daylight =====
set('OWL4.DAYLIGHT', 'es', 'p4stick', 'The Shadow Stick', [
  'A class in Ohio puts a stick into the ground in the schoolyard. The part above the ground is exactly 100 centimeters tall. Four times in one year, the children measure its shadow at the middle of the day, when the shadow is the shortest.',
  'They also write down how long the Sun is up on that day.'],
  tbl(['Date', 'Daylight', 'Shortest shadow'], [['March 20', 'about 12 hours', '84 cm'], ['June 21', 'about 15 hours', '30 cm'], ['September 22', 'about 12 hours', '84 cm'], ['December 21', 'about 9 hours', '200 cm']], 'One year with the shadow stick'), [
  ['mc', 2, 'Which pattern do the data show?', ['Days with more daylight have shorter shadows at midday.', 'Days with more daylight have longer shadows at midday.', 'The shadow gets longer each time that the class measures it.', 'The shadow has the same length on every day of the year.'],
    'Find the day with the most daylight. How long is its shadow? | June 21 has 15 hours and the shortest shadow, 30 cm. December 21 has 9 hours and the longest one. | So more daylight goes with a shorter shadow, because the Sun is higher in the sky.'],
  ['mc', 4, 'Which numbers would the class most likely find on JANUARY 21?', ['About 10 hours of daylight and a shadow of 170 cm', 'About 14 hours of daylight and a shadow of 40 cm', 'About 8 hours of daylight and a shadow of 250 cm', 'About 13 hours of daylight and a shadow of 170 cm'],
    'January 21 lies between December 21 and March 20. | So the daylight must be between 9 and 12 hours, and the shadow between 200 and 84 cm. | Only 10 hours and 170 cm fit both. One month after the shortest day, the days are a little longer.'],
  ['ebsr', 4, 'Why is the shadow in June so short?', ['The Sun is high in the sky at midday.', 'The Sun is low in the sky at midday.', 'The Sun gives off less light in June.', 'The stick sinks into the soft ground.'],
    ['What causes this?', ['Earth is tilted, and in June the north leans toward the Sun.', 'Earth is closer to the Sun in June than in any other month.', 'Earth spins more slowly in June than it does in December.', 'The Moon moves out of the way of the sunlight in summer.']],
    'Hold a lamp over a pencil, and then hold it far to the side. When is the shadow short? | It is short when the light comes from high above. | In June, the northern half of Earth leans toward the Sun. So the Sun climbs higher, and the days are longer.'],
  ['mc', 3, 'A pen pal lives as far SOUTH of the equator as this class lives north of it. How much daylight does the pen pal have on June 21?', ['About 9 hours', 'About 12 hours', 'About 15 hours', 'About 24 hours'],
    'When the north leans toward the Sun, which way does the south lean? | It leans away from the Sun, so it is winter there. | The pen pal\'s June 21 is like December 21 in Ohio, and that day has about 9 hours of daylight.'],
  ['write', 4, 'The class finds an old card that says "about 12 hours, 84 cm." The date is missing. What can the class tell about the date, and what can it NOT tell? How could it find out?',
    ['Which dates have these numbers?', 'Why is one card not enough?', 'What will the shadow do in the next weeks in spring? In fall?'],
    ['Says that the date could be near March 20 or near September 22', 'Says that this card alone does not show which one it is', 'Gives a way to find out, such as measuring again some weeks later to see if the shadow gets shorter or longer'],
    'One good answer: The card is from a day near March 20 or near September 22, because both have 12 hours and 84 cm. The card does not tell which one. If there is another card from two weeks later, the class can check it. A shorter shadow means spring, and a longer shadow means fall.\n\nWhy: In spring the Sun climbs higher each week, and in fall it stays lower each week.']]);

// ===== Food webs =====
set('OWL4.WEB', 'ls', 'p4green', 'The Lake That Turned Green', [
  'In Miller Lake, big bass eat small fish. The small fish eat water fleas, which are animals as small as a dot. The water fleas eat algae. Algae are tiny green living things that make their own food from sunlight.',
  'For three years, people caught nearly all of the bass. Each summer, scientists counted the animals. They also measured how far down they could see into the water. Many algae make water green and cloudy.'],
  tbl(['Summer', 'Bass', 'Small fish', 'Water fleas in one jar', 'You can see down'], [['Year 1', '40', '200', '90', '3 m'], ['Year 2', '12', '600', '40', '2 m'], ['Year 3', '1', '1,500', '10', '1 m']], 'Three summers at Miller Lake'), [
  ['drag', 2, 'Put the food chain in order. Begin with the living thing that makes its own food.', ['Small fish', 'Algae', 'Bass', 'Water fleas'], ['First', 'Second', 'Third', 'Fourth'], [2, 0, 3, 1],
    'Which living thing uses sunlight to make its food? | Algae do. Water fleas eat the algae, and small fish eat the water fleas. | Bass eat the small fish, so bass are at the end of the chain.'],
  ['mc', 3, 'Why did the number of small fish go UP?', ['Fewer bass were there to eat them.', 'More water fleas were there to eat.', 'The small fish began to eat algae.', 'The clear water helped them hide.'],
    'What changed first in the lake? | People caught the bass. The bass eat small fish. | With only a few bass left, many more small fish lived. There were fewer water fleas and not more.'],
  ['ebsr', 4, 'Why did the lake turn green and cloudy?', ['Few water fleas were left to eat the algae, so the algae grew.', 'The bass that were left began to make more algae than before.', 'The small fish turned green, because they ate the water fleas.', 'More sunlight reached the bottom of the lake in every summer.'],
    ['Which data support your answer the most?', ['The water fleas in one jar fell from 90 to 10.', 'The number of small fish was 200 in Year 1.', 'People caught bass in the lake for three years.', 'Scientists counted the animals each summer.']],
    'What eats algae in this lake? What happened to it? | Water fleas eat algae, and their number fell from 90 to 10. | With so few water fleas, the algae were not eaten. They grew and made the water green and cloudy.'],
  ['mc', 4, 'The town stops fishing and puts 40 bass back into the lake. What will most likely change FIRST?', ['The number of small fish will go down.', 'The number of algae will go down.', 'The number of water fleas will go down.', 'The water will get even greener than before.'],
    'What do the bass eat? Start there and follow the chain. | Bass eat small fish, so the small fish go down first. | After that, the water fleas can grow back, and then they eat more algae. The water gets clear last.'],
  ['write', 4, 'Bass do not eat algae. How can catching bass still change the algae in a lake? Explain it step by step with the data.',
    ['What did the bass eat?', 'What did those animals eat?', 'Who eats the algae?'],
    ['Tells that fewer bass led to more small fish', 'Tells that more small fish led to fewer water fleas, and that this left more algae', 'Uses numbers from the table'],
    'One good answer: The bass went from 40 to 1, so nothing ate the small fish, and they grew from 200 to 1,500. The small fish ate the water fleas, which fell from 90 to 10. Water fleas eat algae. With so few of them, the algae grew, and people could see only 1 meter down.\n\nWhy: In a food web, a change in one living thing can move through all of the others.']]);

// ===== Simple machines =====
set('OWL4.MACHINE', 'ps', 'p4lever', 'Move the Pivot', [
  'Jamal\'s class lifts a box with a lever. The lever is a strong board, 100 centimeters long. The box is at one end, and Jamal pushes down on the other end.',
  'The class moves the pivot closer to the box each time. It measures how hard Jamal pushes. It also measures how far his hand moves to lift the box 10 centimeters.'],
  tbl(['Pivot to box', 'Pivot to hand', 'Push', 'Hand moves'], [['50 cm', '50 cm', '60 N', '10 cm'], ['25 cm', '75 cm', '20 N', '30 cm'], ['20 cm', '80 cm', '15 N', '40 cm']], 'Lifting the same box 10 cm'), [
  ['mc', 2, 'What happens when the pivot is CLOSER to the box?', ['Jamal pushes less hard, but his hand moves farther.', 'Jamal pushes harder, and his hand moves farther too.', 'Jamal pushes less hard, and his hand moves less too.', 'Jamal pushes harder, but his hand moves much less.'],
    'Read down the last two columns. | The push goes from 60 to 20 to 15 newtons. The hand moves 10, then 30, then 40 centimeters. | So the push gets smaller, and the hand moves farther. A machine never gives both for free.'],
  ['mc', 4, 'Multiply the push by the distance that the hand moves, for each row. Then use the pattern. How far would the hand move with a push of only 10 N?', ['60 cm', '45 cm', '50 cm', '100 cm'],
    'Work out 60 × 10, then 20 × 30, then 15 × 40. What do you notice? | Every answer is 600. So the push times the distance stays 600. | 10 × 60 = 600, so the hand would move 60 centimeters.'],
  ['drag', 2, 'Match each part to its job in the lever.', ['The box', 'The push of Jamal\'s hand', 'The point where the board turns'], ['Load', 'Effort', 'Fulcrum (pivot)'], [0, 1, 2],
    'What is lifted? What does the lifting? What stays in its place? | The box is lifted, so it is the load. The push is the effort. | The board turns on the fulcrum, which is another word for the pivot.'],
  ['mc', 3, 'Jamal\'s little sister can push with only 25 N. Which setups let her lift the box?', ['The ones with the pivot at 25 cm and at 20 cm from the box', 'Only the one with the pivot at 50 cm from the box', 'Only the one with the pivot at 20 cm from the box', 'All three of the setups in the table, if she pushes slowly'],
    'Which pushes in the table are 25 newtons or less? | 20 N and 15 N are less than 25 N, but 60 N is more. | So she can use the two setups with the pivot at 25 cm and at 20 cm from the box.'],
  ['write', 3, 'Kim wants to lift a heavy rock with a long board and a small log. Where should Kim put the log, and what is the price for the easy push? Use the class data.',
    ['Which part of the lever is the log?', 'Which setup needed the smallest push?', 'What got bigger when the push got smaller?'],
    ['Puts the log close to the rock', 'Uses numbers from the table', 'Says that the hand has to move farther'],
    'One good answer: Kim should put the log close to the rock. When the pivot was 20 cm from the box, Jamal needed only 15 N, but at 50 cm he needed 60 N. The price is that Kim has to push the board much farther down. Jamal\'s hand moved 40 cm to lift the box only 10 cm.\n\nWhy: A lever trades force for distance.']]);

// ===== Light rays =====
set('OWL4.RAYS', 'ps', 'p4lamp', 'What Happens to the Light?', [
  'Students shine the same lamp at four materials. One light meter sits behind the material. It shows how much light goes through. A second meter sits in front. It shows how much light bounces back.',
  'The lamp sends out 100 units of light each time. Light that does not go through and does not bounce back is absorbed. That means that the material takes it in and gets a little warmer.'],
  tbl(['Material', 'Goes through', 'Bounces back'], [['Clear plastic', '90', '8'], ['White paper', '20', '70'], ['Black paper', '0', '5'], ['Shiny foil', '0', '88']], 'Units of light, out of 100'), [
  ['mc', 3, 'How much light does the BLACK paper absorb?', ['95 units', '0 units', '5 units', '100 units'],
    'Start with 100 units. What happened to the light that the meters did not find? | Nothing went through, and 5 units bounced back. | 100 − 0 − 5 = 95, so the black paper takes in 95 units.'],
  ['drag', 2, 'Drag each material to the right box.', ['Clear plastic', 'White paper', 'Shiny foil'], ['Transparent: nearly all light goes through', 'Translucent: some light goes through', 'Opaque: no light goes through'], [0, 1, 2],
    'Look at the column "Goes through." | It shows 90 for the plastic, 20 for the white paper and 0 for the foil. | So the plastic is transparent, the paper is translucent, and the foil is opaque.'],
  ['ebsr', 3, 'The students want to send the light around a corner. Which material should they put at the corner?', ['Shiny foil', 'Clear plastic', 'Black paper', 'White paper'],
    ['Which number from the table supports your choice?', ['88 units bounce back.', '90 units go through.', '5 units bounce back.', '20 units go through.']],
    'What must the light do at the corner to go a new way? | It must bounce off. Find the material that sends the most light back. | The foil sends 88 of 100 units back. It is smooth, too, so it works like a mirror.'],
  ['mc', 3, 'All four materials lie in the sun for one hour. Which one gets the warmest, and why?', ['Black paper, because it absorbs the most light', 'Shiny foil, because the most light bounces off it', 'Clear plastic, because the most light goes through it', 'White paper, because some light goes through it'],
    'Which light makes a material warmer? Read the text again. | Light that is absorbed makes it warmer. The plastic absorbs 2 units, the white paper 10, the foil 12 and the black paper 95. | So the black paper gets the warmest.'],
  ['write', 3, 'You want to wrap a bottle of cold water for a sunny day at the park. Which of the four materials would you choose, and why? Use the data.',
    ['Which light would warm the bottle?', 'Which material lets no light in and absorbs little?', 'Why are the others not as good?'],
    ['Chooses the shiny foil', 'Uses data (88 units bounce back, 0 go through)', 'Compares it with one other material'],
    'One good answer: I would choose shiny foil. No light goes through it, and 88 of 100 units bounce back, so only 12 units are absorbed. Black paper lets no light through either, but it absorbs 95 units and gets warm. Clear plastic lets 90 units through to the bottle.\n\nWhy: Light that is absorbed turns into heat. The best wrap sends most of the light away. A thick towel under the foil would also keep the heat of the air out.']]);

// ===== The planets =====
set('OWL4.PLANETS', 'es', 'p4worlds', 'A Trip to Four Planets', [
  'Lena plans a make-believe trip to other planets. She looks up some facts about them. A planet\'s year is the time that it takes for one trip around the Sun.',
  'The last column shows what a scale would say for a person who weighs 100 pounds on Earth. Jupiter is a giant ball of gas and has no solid ground. Lena\'s number for Jupiter is for the top of its clouds.'],
  tbl(['Planet', 'Distance from the Sun', 'Its year', 'A 100-pound person would weigh'], [['Mercury', '36 million miles', '88 Earth days', '38 pounds'], ['Earth', '93 million miles', '365 Earth days', '100 pounds'], ['Mars', '142 million miles', '687 Earth days', '38 pounds'], ['Jupiter', '484 million miles', '4,331 Earth days', '236 pounds']], 'Lena\'s facts'), [
  ['mc', 2, 'What is the pattern for the distance and the year?', ['Planets that are farther from the Sun have longer years.', 'Planets that are farther from the Sun have shorter years.', 'Bigger planets have shorter years than smaller planets do.', 'All of the planets have years that are about equally long.'],
    'The planets are in order of their distance. Read down the year column. | The years are 88, 365, 687 and 4,331 Earth days. They get longer each time. | Planets far from the Sun travel a longer path, and they move more slowly.'],
  ['mc', 4, 'Lena is 10 Earth years old. That is about 3,650 Earth days. About how many MARS years old is she?', ['About 5', 'About 2', 'About 10', 'About 19'],
    'One Mars year has 687 Earth days. Round it to 700. | How many times does 700 fit into 3,650? 5 × 700 = 3,500. | It fits about 5 times, so Lena is about 5 Mars years old. A Mars year is longer, so the number is smaller than 10.'],
  ['mc', 4, 'Mercury and Mars are not equally far from the Sun, but a person weighs the same on both. What does this show?', ['Weight does not depend on the distance from the Sun.', 'Weight gets smaller when a planet is closer to the Sun.', 'Mercury and Mars must have years that are equally long.', 'A person has less matter in the body on another planet.'],
    'Compare the two rows. What is the same, and what is different? | The distance is very different, but the weight is 38 pounds on both. | So distance from the Sun cannot be the reason. A planet\'s own gravity pulls the person down.'],
  ['multi', 3, 'Select the TWO sentences that Lena\'s facts support.', ['Mars is more than one and a half times as far from the Sun as Earth.', 'You would feel heavier at the clouds of Jupiter than you do on Earth.', 'Mercury is the hottest planet, because it is closest to the Sun.', 'Jupiter takes less time than Mars for a trip around the Sun.', 'You could stand on the solid ground of Jupiter and look around.'], [0, 1],
    'Check each sentence with a number or a sentence from Lena\'s facts. | One and a half times 93 is about 140, and Mars is at 142. On Jupiter the scale shows 236 pounds, more than 100. | The facts tell nothing about heat. Jupiter\'s year is longer, and Jupiter has no solid ground.'],
  ['write', 3, 'Lena has a robot with wheels. Should she send it to Mars or to Jupiter? Give two reasons from the facts.',
    ['What does a robot with wheels need?', 'What is Jupiter made of?', 'How heavy would the robot be on each planet?'],
    ['Chooses Mars', 'Says that Jupiter has no solid ground to drive on', 'Gives a second reason from the table, such as the weight or the distance'],
    'One good answer: Lena should send the robot to Mars. Jupiter is a ball of gas and has no solid ground, so the wheels could not roll. The robot would also weigh much less on Mars. Something that weighs 100 pounds on Earth weighs 38 pounds on Mars, but 236 pounds at Jupiter.\n\nWhy: The four planets closest to the Sun are rocky. That is why robots can drive on Mars.']]);

// ===== The ocean =====
set('OWL4.OCEAN', 'es', 'p4blue', 'Blue Water in a Tank', [
  'What makes ocean water sink? A class fills four clear tanks with fresh water at room temperature. Then the students make four cups of blue water. Each cup is different.',
  'They pour each cup very slowly into its own tank and watch where the blue water goes.'],
  tbl(['Tank', 'Blue water', 'Where the blue water went'], [['1', 'cold, no salt', 'sank slowly to the bottom'], ['2', 'warm, no salt', 'stayed on top'], ['3', 'room temperature, salty', 'sank fast to the bottom'], ['4', 'room temperature, no salt', 'spread out in the middle']], 'What the class saw'), [
  ['mc', 4, 'Why did the class need Tank 4?', ['To show that the blue color alone does not make water sink', 'To show that all water sinks when it is poured very slowly', 'To have one extra tank in case one of the others broke', 'To find out which color of water is the prettiest of all'],
    'How is the water in Tank 4 different from the water in the tank? | Only the color is different. It has the same temperature and no salt. | It did not sink, so the color is not the reason. Then cold and salt must be the reasons in Tanks 1 and 3.'],
  ['ebsr', 4, 'Near the poles, the ocean is cold. When ice forms there, the salt stays behind in the water. What does this water do?', ['It sinks and flows along the bottom.', 'It rises and stays on the surface.', 'It turns into fresh water and dries up.', 'It stops moving, because it is cold.'],
    ['Which tanks support your answer?', ['Tanks 1 and 3', 'Tanks 2 and 4', 'Tanks 2 and 3', 'Tanks 1 and 4']],
    'This water is cold AND salty. Which tanks tested cold water and salty water? | Tank 1 tested cold water, and Tank 3 tested salty water. Both sank. | So water that is cold and salty sinks. This is how deep ocean currents begin.'],
  ['drop', 2, 'Finish the sentences.', 'Cold water is {0} than warm water in the same cup, so it sinks. Adding salt makes water {1}.', [['heavier', 'lighter'], ['heavier', 'lighter']], ['heavier', 'heavier'],
    'Think of two cups of the same size. The one that sinks has more matter in it. | The cold water sank in Tank 1, and the salty water sank in Tank 3. | So a cup of cold water and a cup of salty water are both heavier than a cup of the water in the tank. Scientists call this denser.'],
  ['mc', 3, 'A river carries fresh water into the salty ocean. Both have the same temperature. Where is the river water at first?', ['On top of the salty water', 'Under the salty water', 'Only in the middle of it', 'Nowhere, because it dries up'],
    'Which one is heavier, a cup of fresh water or a cup of salty water? | Tank 3 shows that salty water sinks in fresh water, so salty water is heavier. | Then the lighter river water floats on top, until waves mix the two.'],
  ['write', 4, 'A student pours cold, salty, blue water and warm, fresh, red water into one tank at the same time. Predict what the tank will look like, and explain it with the data.',
    ['What did cold water do? What did salty water do?', 'What did warm water do?', 'Which color ends up where?'],
    ['Predicts blue at the bottom and red at the top', 'Uses Tanks 1 and 3 for the blue water and Tank 2 for the red water', 'Explains that cold and salt make water heavier'],
    'One good answer: The blue water will be at the bottom, and the red water will be on top. In Tank 1 the cold water sank, and in Tank 3 the salty water sank, so cold and salty water sinks for two reasons. In Tank 2 the warm water stayed on top. The cold, salty water is heavier than the same amount of warm, fresh water.\n\nWhy: Water in the ocean makes layers in the same way, and this helps to move the deep currents.']]);

// ===== The human body =====
set('OWL4.BODY', 'ls', 'p4ruler', 'Catch the Ruler', [
  'Ava holds a ruler above Sam\'s open fingers. She lets go without a warning, and Sam closes his fingers as fast as he can. The class reads how far the ruler fell before he caught it.',
  'Sam does three tests, with three tries in each one. In Test 2, he counts backward aloud from 50 while he waits. In Test 3, he is quiet again, after he has practiced for ten minutes.'],
  tbl(['Test', 'Try 1', 'Try 2', 'Try 3'], [['1. Quiet', '21 cm', '19 cm', '20 cm'], ['2. Counting backward', '29 cm', '27 cm', '28 cm'], ['3. Quiet, after practice', '18 cm', '16 cm', '17 cm']], 'How far the ruler fell'), [
  ['drag', 3, 'Put the steps in order for one try.', ['The brain tells the hand to close.', 'The eyes see that the ruler moves.', 'Muscles in the arm close the fingers.', 'Nerves carry the message to the brain.'], ['First', 'Second', 'Third', 'Fourth'], [2, 0, 3, 1],
    'Where does the information come into the body? | The eyes see the ruler. Nerves carry the message to the brain. | The brain decides and sends a new message through nerves to the muscles, and the fingers close.'],
  ['mc', 2, 'What does a SMALLER number in the table mean?', ['Sam closed his fingers sooner.', 'Sam closed his fingers later.', 'The ruler was much lighter.', 'Sam had stronger fingers.'],
    'The ruler keeps falling until Sam catches it. | If it falls only a short distance, only a little time has passed. | So a smaller number means that his body reacted faster.'],
  ['ebsr', 4, 'What did counting backward do to Sam?', ['It made him slower, because his brain had two jobs at once.', 'It made him faster, because his brain was already awake.', 'It made his eyes weaker, so he did not see the ruler at all.', 'It made no difference, because he uses his mouth to count.'],
    ['Which data support your answer?', ['28 cm in Test 2 and 20 cm in Test 1', '20 cm in Test 1 and 17 cm in Test 3', '21 cm and 19 cm in two tries of Test 1', '18 cm and 16 cm in two tries of Test 3']],
    'Compare the test with counting to the one that is the same without counting. | In Test 1 the ruler fell about 20 cm. In Test 2 it fell about 28 cm. | It fell farther, so Sam reacted later. His brain had to count and watch at the same time.'],
  ['mc', 3, 'Why did Sam do THREE tries in each test?', ['One try could be lucky or unlucky, so three show more.', 'The first two tries never count in a science test.', 'Three tries make the ruler fall at the same speed.', 'The body needs three tries before the nerves work.'],
    'Look at the three tries of Test 1. Are they all the same? | They are 21, 19 and 20 cm, so they change a little by chance. | If all three are close together, we can trust the result more than one single try.'],
  ['write', 3, 'A school wants a rule about phones for children who ride bikes. What rule would you make? Use Sam\'s data to explain it.',
    ['What happened when Sam did two things at once?', 'Why does it matter how fast a rider reacts?', 'What is your rule?'],
    ['Gives a clear rule, such as no phone while riding', 'Uses data from Test 1 and Test 2', 'Explains that a busy brain reacts later, and that this is dangerous on a bike'],
    'One good answer: Nobody should use a phone while riding a bike. When Sam counted backward, the ruler fell 28 cm, but it fell only 20 cm when he was quiet. A brain with two jobs reacts later. A rider with a phone would brake later if a car or a dog came into the way.\n\nWhy: The brain needs time for every message from the eyes. A second job makes it slower.']]);

// ===== People and nature =====
set('OWL4.IMPACT', 'es', 'p4creek', 'Three Creeks After the Rain', [
  'Three small creeks run through the same valley. One runs through a forest. One runs past a farm that left a wide strip of trees and grass next to the water. The third runs past a farm that plows right up to the water.',
  'The day after a heavy rain, a team lowers a white disk into each creek and writes down how deep it can still be seen. The team also counts how many KINDS of insects live in each creek.'],
  tbl(['Creek', 'Land next to it', 'Disk can be seen down to', 'Kinds of insects'], [['1', 'forest', '90 cm', '14'], ['2', 'farm with a strip of plants', '70 cm', '11'], ['3', 'farm, plowed to the water', '20 cm', '4']], 'The day after the rain'), [
  ['mc', 2, 'Why is the water in Creek 3 so cloudy?', ['Rain washed bare soil from the field into the water.', 'The insects in Creek 3 stirred up the mud with their legs.', 'The trees next to Creek 3 dropped their leaves into it.', 'More rain fell on Creek 3 than on the other two creeks.'],
    'What is between the field and Creek 3? | Nothing. The bare soil goes right up to the water. | Rain carries loose soil downhill, and the tiny bits make the water cloudy.'],
  ['mc', 3, 'Which two creeks show best what a STRIP OF PLANTS does next to a farm?', ['Creeks 2 and 3', 'Creeks 1 and 2', 'Creeks 1 and 3', 'Only Creek 1'],
    'Only one thing should be different. Which two creeks both run past a farm? | Creeks 2 and 3 do. One has a strip of plants, and the other has none. | So the difference between 70 cm and 20 cm can come from the strip.'],
  ['multi', 3, 'Select the TWO ways in which a strip of plants helps the creek.', ['Roots hold the soil in place when it rains.', 'Plants slow the water, so soil settles out.', 'Plants make the rain stop over the farm.', 'Plants add bits of soil to the creek.', 'Plants push all the insects out of the water.'], [0, 1],
    'What moves soil into a creek? What could stop it? | Running water moves it. Roots hold soil, and stems and grass slow the water down. | Slow water drops the soil before it gets to the creek. Plants cannot stop the rain.'],
  ['mc', 4, 'The farmer at Creek 3 plants a wide strip of trees and grass. Which result is most likely after a few years?', ['The disk can be seen down to about 70 cm, and more kinds of insects come back.', 'The disk can be seen down to about 10 cm, and more kinds of insects come back.', 'The disk can be seen down to about 70 cm, and all of the insects are gone for good.', 'Nothing changes, because the field next to the creek is still a farm field.'],
    'Which creek will Creek 3 be like after the change? | It will be like Creek 2, a farm with a strip of plants. | Creek 2 has clearer water, 70 cm, and 11 kinds of insects. So both numbers should go up.'],
  ['write', 3, 'The farmer says, "If I plant trees by the creek, I lose room for corn. Why should I do it?" Write an answer that uses the data and is fair to the farmer.',
    ['What does the farm lose in every heavy rain?', 'What do the data show about the creek?', 'What does the farmer give up?'],
    ['Agrees that the farmer gives up some land', 'Uses data to show how the strip helps the creek', 'Gives a reason that is good for the farmer, too, such as keeping the soil'],
    'One good answer: It is true that you lose a little room for corn. But each heavy rain washes your good soil into the creek, and you need that soil to grow corn. Next to the farm with a strip of plants, you can see 70 cm down and not only 20 cm. That creek has 11 kinds of insects, and yours has 4, so fish have more to eat, too.\n\nWhy: Many choices about nature have a cost and a benefit. Good answers look at both.']]);

// ===== Earth's systems =====
set('OWL4.SYSTEMS', 'es', 'p4beach', 'Sand, Water and Wind', [
  'At the beach, Nora notices that the wind comes from the ocean in the afternoon and from the land late at night. At home she builds a model. She puts a bowl of dry sand and a bowl of water under the same lamp.',
  'After ten minutes, she turns the lamp off. Warm air rises, and cooler air moves in to take its place. That is how wind begins.'],
  tbl(['Time', 'Sand', 'Water'], [['Start', '20°C', '20°C'], ['Lamp on for 10 minutes', '34°C', '23°C'], ['Lamp off for 10 minutes', '26°C', '22°C'], ['Lamp off for 40 minutes', '20°C', '21°C']], 'Nora\'s model'), [
  ['mc', 2, 'What do the data show about sand and water?', ['Sand heats up faster and cools down faster than water does.', 'Sand heats up faster and cools down more slowly than water does.', 'Water heats up faster and cools down faster than sand does.', 'Sand and water heat up and cool down in the very same way.'],
    'Look at the change with the lamp on, and then at the change with the lamp off. | With the lamp on, the sand went up 14 degrees and the water only 3. With the lamp off, the sand went down 14 degrees and the water 2. | So sand changes faster both ways.'],
  ['drag', 2, 'Match each part of Nora\'s beach to one of Earth\'s systems.', ['The sand', 'The ocean', 'The wind', 'The crabs'], ['Geosphere', 'Hydrosphere', 'Atmosphere', 'Biosphere'], [0, 1, 2, 3],
    'Think of the four systems: rock and soil, water, air, and living things. | Sand is made of bits of rock. The ocean is water. Wind is moving air. | Crabs are alive, so they belong to the biosphere.'],
  ['ebsr', 4, 'Why does the wind come from the OCEAN on a sunny afternoon?', ['Air over the hot sand rises, and cooler air from the ocean moves in.', 'Air over the cool ocean rises, and hot air from the sand moves in.', 'The waves push the air toward the beach each time that they break.', 'The sand pulls the ocean water up, and the water pulls on the air.'],
    ['Which part of the model supports your answer?', ['With the lamp on, the sand was at 34°C and the water at 23°C.', 'At the start, the sand and the water were both at 20°C.', 'With the lamp off for 40 minutes, the sand was cooler.', 'The bowls of sand and water were under the same lamp.']],
    'The lamp is a model of the Sun. Which bowl was hotter when it was on? | The sand was hotter, 34°C and not 23°C. So the air over the sand gets hotter and rises. | Cooler air from over the water moves in to take its place. That is a sea breeze.'],
  ['mc', 4, 'Which row of the table is a model for LATE AT NIGHT, when the wind comes from the land?', ['Lamp off for 40 minutes', 'Lamp off for 10 minutes', 'Lamp on for 10 minutes', 'Start'],
    'The wind blows from the cooler place to the warmer place. When is the sand cooler than the water? | Only in the last row: the sand is at 20°C, and the water is at 21°C. | Late at night, the air over the warmer water rises, and cooler air from the land moves out.'],
  ['write', 4, 'In summer, a town by the ocean is often cooler in the afternoon than a town 100 miles from the ocean. Use Nora\'s model to explain why.',
    ['What heats up faster, land or water?', 'Which way does the wind blow in the afternoon?', 'What does the wind bring to the town?'],
    ['Says that land heats up faster than water', 'Uses numbers from the model', 'Explains that cool air from the ocean blows into the town by the ocean'],
    'One good answer: The Sun heats land faster than water. In the model, the sand went up to 34°C, but the water only to 23°C. In the afternoon, the hot air over the land rises, and cooler air from over the ocean blows into the town by the ocean. The other town is too far away, so that cool wind does not get there.\n\nWhy: The geosphere, the hydrosphere and the atmosphere work together. Land and water change the air above them.']]);
}
