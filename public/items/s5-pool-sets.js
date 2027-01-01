/* Grade 5 science: one investigation set for eight of the shared topics (2026-12-29): sound, energy of moving things, motion, seasons,
   the Moon, plates, energy resources, and fossils and changing places. A set is a short passage, one data table, four questions and one
   written answer. Everything carries pool: true, like the topics themselves (s5-pool.js, state-sci.js).
   FACTS WERE CHECKED AGAINST (read 2026-12-29), with the lists in s5-pool.js:
   - NASA, Moon phases (first quarter rises around midday, full Moon around sunset, third quarter around the middle of the night; 29.5 days)
   - USGS, This Dynamic Earth, Hotspots (Pacific plate moves over a hot spot; oldest island rocks on Kauai about 5.5 million years and worn
     down, on the Big Island less than 0.7 million years)
   - USGS Fact Sheet 59-99, Elk Lake, Minnesota (spruce just over 10,000 years ago, then pine as it got warmer, then prairie grass,
     sagebrush and oak about 8,500 to 4,000 years ago, when it was drier)
   Hours of daylight are worked out from the height of the Sun for 61 and 26 degrees north, the equator and 35 degrees south. Pipe numbers
   follow from a speed of sound of 340 meters a second in open pipes; sliding distances grow with speed times speed.
   The students, islands and measurements are made up for practice and agree with the science above. */
{
const B = window.OWL_BANK.S5, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
let n = 0;
const set = (code, cat, key, title, paras, fig, qs) => { B.passages[key] = { title, paras, fig };
  for (const [type, diff, stem, ...a] of qs) { const it = { id: `s5u${String(++n).padStart(4, '0')}`, cat, psg: key, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code }, pool: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + n * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], k) => { const r = (n + k * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write three or four sentences.' }); else if (diff > 2) it.think = true;
    B.items.push(it); } };

// ===== Sound =====
set('OWL5.SOUND', 'fme', 'p5pipes', 'The Pipe Band', [
  'A class makes music with plastic pipes that are open at both ends. When a student taps a pipe on one end, the air inside vibrates. An app counts the vibrations in one second and measures how loud the sound is.',
  'All of the pipes are equally wide. Only the length and the strength of the tap change.'],
  tbl(['Test', 'Length', 'Tap', 'Vibrations a second', 'Sound'], [['1', '34 cm', 'gentle', '500', '60 dB'], ['2', '34 cm', 'hard', '500', '75 dB'], ['3', '68 cm', 'gentle', '250', '60 dB'], ['4', '17 cm', 'gentle', '1,000', '60 dB']], 'Sounds of the pipes'), [
  ['mc', 3, 'Which two tests show what a HARDER tap does to the sound?', ['Tests 1 and 2', 'Tests 1 and 3', 'Tests 2 and 4', 'Tests 3 and 4'],
    'Find two tests in which the length is the same and only the tap is different. | Tests 1 and 2 both use the pipe of 34 cm. One tap is gentle, and the other is hard. | The vibrations stay at 500, but the loudness goes from 60 to 75. So a harder tap makes a louder sound, not a higher one.'],
  ['mc', 4, 'A student taps a pipe that is 136 cm long. How many vibrations in one second should the app count?', ['125', '250', '500', '100'],
    'Put the lengths in order: 17, 34, 68. What happens to the vibrations each time that the length doubles? | They go 1,000, 500, 250. They are cut in half each time. | 136 is twice as long as 68, so the count is half of 250. That is 125.'],
  ['drop', 2, 'Finish the sentences about the pipes.', 'The shortest pipe has the {0} pitch, because the air inside vibrates {1}.', [['highest', 'lowest'], ['the fastest', 'the slowest']], ['highest', 'the fastest'],
    'Pitch is how high or low a sound is. What does the app show for the shortest pipe? | It shows 1,000 vibrations in one second, more than for any other pipe. | More vibrations in one second make a higher pitch.'],
  ['ebsr', 4, 'Test 1 and Test 3 have the same loudness. What is different about the two sounds?', ['The sound in Test 3 is lower.', 'The sound in Test 3 is higher.', 'The sound in Test 3 is louder.', 'The two sounds are the same.'],
    ['Which data support your answer?', ['250 and 500 vibrations a second', '60 dB in Test 1 and 60 dB in Test 3', 'A gentle tap in Test 1 and in Test 3', '60 dB in Test 1 and 75 dB in Test 2']],
    'Loudness is one part of a sound. What is the other number in the table? | The pipe in Test 3 is longer and has only 250 vibrations in one second. Test 1 has 500. | Fewer vibrations in one second make a lower pitch. So the sound in Test 3 is lower.'],
  ['write', 3, 'The class needs a pipe that sounds LOWER than all of the others, but very loud. Tell the class how to make this sound, and use the data to explain.',
    ['What changes the pitch?', 'What changes the loudness?', 'Which numbers show it?'],
    ['Says to use a pipe longer than 68 cm', 'Says to tap it hard', 'Uses data for the pitch and for the loudness'],
    'One good answer: The class should use a pipe that is longer than 68 cm and tap it hard. The longer the pipe, the fewer vibrations it makes: 1,000 for 17 cm, 500 for 34 cm and 250 for 68 cm. Fewer vibrations sound lower. The hard tap made the sound louder, 75 dB and not 60, and it did not change the pitch.\n\nWhy: The length sets how fast the air vibrates. The energy of the tap sets how big the vibrations are.']]);

// ===== Energy of moving things =====
set('OWL5.MOVE', 'fme', 'p5slide', 'How Far Does It Slide?', [
  'Engineers test how a runaway cart stops in a box of deep sand. A cart rolls into the sand at a measured speed. Then they measure how far it goes before it stops.',
  'They use an empty cart and the same cart with a load. The cart with the load has twice as much mass.'],
  tbl(['Speed', 'Empty cart', 'Cart with a load'], [['1 meter per second', '10 cm', '20 cm'], ['2 meters per second', '40 cm', '80 cm'], ['3 meters per second', '90 cm', '180 cm']], 'How far the cart goes into the sand'), [
  ['mc', 3, 'The speed of the empty cart DOUBLES from 1 to 2 meters per second. What happens to the distance?', ['It is 4 times as long.', 'It is 2 times as long.', 'It is 3 times as long.', 'It stays about the same.'],
    'Find the empty cart at 1 and at 2 meters per second. | The distance goes from 10 cm to 40 cm, and 40 ÷ 10 = 4. | So twice the speed gives four times the distance. A fast cart has much more energy to lose.'],
  ['mc', 4, 'The pattern goes on. How far will the EMPTY cart go at 4 meters per second?', ['160 cm', '120 cm', '140 cm', '360 cm'],
    'Compare each distance with the speed: 10 = 10 × 1 × 1, and 40 = 10 × 2 × 2. | 90 = 10 × 3 × 3, so the pattern is 10 times the speed times the speed. | 10 × 4 × 4 = 160, so the cart will go 160 cm.'],
  ['ebsr', 3, 'What does the LOAD do to the energy of the moving cart?', ['With twice the mass, the cart has twice the energy at the same speed.', 'With twice the mass, the cart has half the energy at the same speed.', 'With twice the mass, the cart has four times the energy at the same speed.', 'The load has no effect, because the speed of both carts is the same.'],
    ['Which data support your answer?', ['40 cm and 80 cm at 2 meters per second', '10 cm and 40 cm for the empty cart', '20 cm and 180 cm for the cart with a load', '10 cm at 1 and 90 cm at 3 meters per second']],
    'Stay in one row, so the speed is the same. Then compare the two carts. | In each row, the cart with the load goes twice as far: 20 and 10, 80 and 40, 180 and 90. | It takes twice the sand to stop it, so it had twice the energy.'],
  ['mc', 2, 'Where does the energy of the moving cart go while the cart stops?', ['It moves the sand and warms it a little.', 'It turns into nothing when the cart stops.', 'It goes back up into the ramp as motion.', 'It makes the cart heavier than it was.'],
    'Energy does not disappear. What does the cart push while it slows down? | It pushes grains of sand out of the way, and they rub on each other. | So the energy goes to the sand. Some of it is motion, and the rest becomes heat.'],
  ['write', 4, 'Mountain roads often have a ramp full of loose gravel for trucks with broken brakes. Should that ramp be longer for fast, heavy trucks? Use the data to explain.',
    ['What happened when the speed doubled?', 'What happened when the mass doubled?', 'What does this mean for a truck?'],
    ['Says yes, the ramp must be longer', 'Uses data for speed', 'Uses data for mass'],
    'One good answer: Yes, the ramp must be much longer. When the speed doubled from 1 to 2 meters per second, the empty cart went 40 cm and not 10 cm. When the mass doubled, the distance doubled, too, from 40 cm to 80 cm. A fast, heavy truck has a lot of energy, so it needs a lot of gravel to stop.\n\nWhy: Energy of motion grows with mass, and it grows even faster with speed.']]);

// ===== Speed and motion graphs =====
set('OWL5.GRAPH', 'fme', 'p5rover', 'Two Rovers', [
  'Two student teams build small rovers and test them on a straight track that is 40 meters long. Every ten seconds, the teams write down how far each rover is from the start.',
  'One of the rovers has a camera. It has to stop for a while to take a picture of a rock.'],
  tbl(['Time', 'Rover A', 'Rover B'], [['0 seconds', '0 m', '0 m'], ['10 seconds', '5 m', '10 m'], ['20 seconds', '10 m', '20 m'], ['30 seconds', '15 m', '20 m'], ['40 seconds', '20 m', '20 m'], ['50 seconds', '25 m', '30 m']], 'Distance from the start'), [
  ['mc', 2, 'When did Rover B stop to take its picture?', ['From 20 to 40 seconds', 'From 0 to 20 seconds', 'From 10 to 30 seconds', 'From 40 to 50 seconds'],
    'If a rover stands still, its distance from the start does not change. | Rover B is at 20 meters at 20, at 30 and at 40 seconds. | So it stood still from 20 to 40 seconds. On a graph, this part would be a flat line.'],
  ['mc', 3, 'What is the speed of Rover A?', ['Half a meter each second', 'Two meters each second', 'Five meters each second', 'Ten meters each second'],
    'Rover A goes 5 meters in every 10 seconds. | Speed is the distance divided by the time: 5 ÷ 10. | 5 ÷ 10 is one half, so the rover goes half a meter each second. Its speed never changes.'],
  ['ebsr', 4, 'A team puts both rovers on one graph. Time goes across, and distance goes up. What happens at 40 seconds?', ['The two lines meet.', 'The line for A turns flat.', 'The two lines go down to 0.', 'The line for B is higher.'],
    ['Which data support your answer?', ['Both rovers are at 20 meters.', 'Rover A was at 15 meters before.', 'Rover B is at 30 meters later.', 'Both rovers began at 0 meters.']],
    'Find the row for 40 seconds and read both distances. | Rover A is at 20 meters, and Rover B is at 20 meters. | Both have the same point on the graph, so the lines meet. Rover A has caught up with Rover B.'],
  ['mc', 4, 'After 50 seconds, both rovers go on in the same way as in the last ten seconds. Which one gets to the end of the track, 40 meters, FIRST?', ['Rover B, at 60 seconds', 'Rover A, at 60 seconds', 'Rover B, at 80 seconds', 'Both, at 80 seconds'],
    'How far does each rover go in ten seconds at the end of the table? | Rover B goes 10 meters, from 20 to 30. Rover A goes 5 meters, from 20 to 25. | Rover B needs 10 more meters, so it gets there at 60 seconds. Rover A needs 15 more, which takes 30 seconds, so it gets there at 80.'],
  ['write', 3, 'A student says, "Rover B is always faster than Rover A." Is this right? Explain with numbers from the table.',
    ['How far does each rover go from 0 to 20 seconds?', 'What does Rover B do from 20 to 40 seconds?', 'Which word in the sentence is the problem?'],
    ['Says that the sentence is not right, because of the word "always"', 'Uses data that show Rover B moving faster', 'Uses data that show Rover B standing still'],
    'One good answer: The student is not right. From 0 to 20 seconds, Rover B went 20 meters and Rover A only 10, so B was faster then. But from 20 to 40 seconds, Rover B stayed at 20 meters, so its speed was 0. In that time, Rover A went from 10 to 20 meters and was faster.\n\nWhy: Speed can change during a trip. You have to look at each part of the time.']]);

// ===== Seasons =====
set('OWL5.SEASON', 'es', 'p5cities', 'Four Cities, Two Days', [
  'Ella compares how long the Sun is up in four cities. She looks up one day in June and one day in December.',
  'Two of the cities are in the northern half of Earth. Quito is almost on the equator. Buenos Aires is in the southern half of Earth.'],
  tbl(['City', 'Where it is', 'June 21', 'December 21'], [['Anchorage', 'far north', '19.4 hours', '5.5 hours'], ['Miami', 'north, closer to the equator', '13.8 hours', '10.5 hours'], ['Quito', 'at the equator', '12.1 hours', '12.1 hours'], ['Buenos Aires', 'south', '9.8 hours', '14.5 hours']], 'Hours of daylight'), [
  ['mc', 2, 'In which city is it SUMMER on December 21?', ['Buenos Aires', 'Anchorage', 'Miami', 'Quito'],
    'In summer, the days are longer than in winter. Which city has its long day in December? | Buenos Aires has 14.5 hours in December and only 9.8 in June. | In December, the southern half of Earth leans toward the Sun, so it is summer there.'],
  ['mc', 3, 'What is the pattern when you go from the equator toward the far north?', ['The difference between June and December gets bigger.', 'The difference between June and December gets smaller.', 'The days get longer in June and in December, too.', 'The days get shorter in June and in December, too.'],
    'For each city, take the smaller number away from the bigger one. | Quito has 0 hours, Miami 3.3 hours, and Anchorage 13.9 hours. | So the difference grows. The farther a place is from the equator, the more the tilt changes its days.'],
  ['ebsr', 4, 'Some people say, "We have summer when all of Earth is closer to the Sun." Do Ella\'s data fit this idea?', ['No, because north and south have summer at different times.', 'No, because Earth is always equally far from the Sun.', 'Yes, because all of the four cities have their long days in June.', 'Yes, because Quito has the same daylight on both days.'],
    ['Which two cities show this best?', ['Miami and Buenos Aires', 'Miami and Anchorage', 'Anchorage and Quito', 'Miami and Quito']],
    'If the distance were the reason, when would summer come in the north and in the south? | It would come at the same time everywhere. But Miami has long days in June, and Buenos Aires has them in December. | So distance cannot be the reason. The tilt of Earth can be, because it leans one half toward the Sun at a time.'],
  ['mc', 4, 'How many hours of daylight would you expect in Anchorage around MARCH 20, halfway between the two days?', ['About 12 hours', 'About 5 hours', 'About 9 hours', 'About 19 hours'],
    'In March, Earth\'s tilt points neither toward the Sun nor away from it. | So no half of Earth gets more light than the other. The number should lie in the middle of 5.5 and 19.4. | The middle is about 12.4, so it is about 12 hours. Day and night are nearly equal everywhere on Earth then.'],
  ['write', 4, 'Imagine that Earth had NO tilt. What would Ella\'s table look like, and what would happen to the seasons? Explain.',
    ['Which city in the table hardly feels the tilt?', 'What would the numbers be for the other cities?', 'Why do we have seasons?'],
    ['Says that all of the cities would have about 12 hours on both days', 'Says that there would be no seasons like ours', 'Gives the reason: no half of Earth would lean toward the Sun'],
    'One good answer: All four cities would have about 12 hours of daylight in June and in December, just like Quito has now. No half of Earth would ever lean toward the Sun. So the Sun would climb equally high every day, and there would be no summer or winter. It would still be colder in Anchorage than in Quito.\n\nWhy: The tilt changes how high the Sun climbs and how long it is up. Without it, each place would have about the same sunlight all year.']]);

// ===== The Moon =====
set('OWL5.MOON', 'es', 'p5diary', 'The Moon Diary', [
  'Leo keeps a diary of the Moon. He writes down its shape and the time when it rises. On some days, clouds are in the way, so he has four good entries.',
  'From one new Moon to the next, the Moon takes about 29 and a half days.'],
  tbl(['Date', 'Shape', 'The Moon rises at about'], [['May 1', 'new Moon (not seen)', '6 a.m.'], ['May 8', 'first quarter (right half lit)', 'noon'], ['May 15', 'full Moon', '6 p.m.'], ['May 23', 'last quarter (left half lit)', 'midnight']], 'Leo\'s diary'), [
  ['mc', 2, 'On which date will Leo most likely see the next NEW Moon?', ['May 30', 'May 26', 'June 8', 'June 15'],
    'How long is it from one new Moon to the next? | It is about 29 and a half days, and the last one was on May 1. | 1 + 29 = 30, so the next new Moon is on about May 30.'],
  ['mc', 4, 'It is 9 p.m. on May 8. Where can Leo look for the Moon?', ['In the sky, because it rose at noon', 'Nowhere, because it rises at midnight', 'Just rising, because it rises at 9 p.m.', 'Nowhere, because the Moon is new'],
    'When did the Moon rise on that day? About how long does it stay up? | It rose at noon, and it stays up for about 12 hours, so it sets around midnight. | At 9 p.m., it is still up and on its way down in the west.'],
  ['mc', 3, 'Leo\'s sister says, "I saw half of the Moon in the sky this morning at 8." Around which date did she most likely see it?', ['May 23', 'May 1', 'May 8', 'May 15'],
    'Which half Moon is up in the morning? Look at the two rows with a half that is lit. | The first quarter rises at noon, so it is not up at 8 a.m. The last quarter rises at midnight and is up until about noon. | So she saw the last quarter, around May 23. We can see the Moon in the daytime, too.'],
  ['ebsr', 4, 'Why does the shape that we see change during the month?', ['The Moon moves around Earth, and we see different parts of its lit half.', 'Earth\'s shadow covers a different part of the Moon each night.', 'The Moon makes more of its own light in some weeks than in others.', 'The Sun lights up a bigger part of the Moon in the middle of the month.'],
    ['Which fact from the diary fits a Moon that MOVES around Earth?', ['It rises later and later as the month goes on.', 'Leo could not see it on some cloudy days.', 'It was full on the fifteenth day of May.', 'It has the same name on each of the dates.']],
    'The Sun always lights one half of the Moon. What changes is where the Moon stands. | As it moves around Earth, we see all, some or none of the lit half. | It also comes over the horizon later each day, because it has moved on. Earth\'s shadow touches the Moon only in a lunar eclipse.'],
  ['write', 3, 'Leo plans a night hike and wants bright moonlight from the evening until the morning. Which date from the diary should he pick, and why are the other dates not as good?',
    ['Which Moon is the brightest?', 'When does it rise, and when does it set?', 'When do the half Moons rise and set?'],
    ['Picks May 15, the full Moon', 'Says that it rises at about 6 p.m. and is up all night', 'Explains why at least one other date is not as good'],
    'One good answer: Leo should pick May 15. The full Moon rises at about 6 p.m. and is up until about 6 a.m., so he has light all night. On May 8, the half Moon sets around midnight. On May 23, it does not rise before midnight. On May 1, he cannot see the Moon at all.\n\nWhy: A full Moon is on the other side of Earth from the Sun. So it rises when the Sun sets.']]);

// ===== Earthquakes, volcanoes and plates =====
set('OWL5.PLATES', 'es', 'p5chain', 'Islands in a Row', [
  'Four volcanic islands lie in a row in the ocean. Scientists find out how old the oldest rocks are on each one. They also measure how far each island is from Island A.',
  'Under the ocean floor, there is a very hot place that stays where it is. The plate with the islands moves slowly over it. Melted rock from this hot place has built the volcanoes. Island A is above it now.'],
  tbl(['Island', 'Km from A', 'Rock age', 'Volcano', 'Height'], [['A', '0', 'under 0.5', 'erupts', '4,000 m'], ['B', '100', '1', 'quiet', '3,000 m'], ['C', '300', '3', 'quiet', '1,500 m'], ['D', '500', '5', 'quiet', '900 m']], 'Rock age is in millions of years'), [
  ['mc', 2, 'What is the pattern of the ages?', ['The farther an island is from A, the older its rocks are.', 'The farther an island is from A, the younger its rocks are.', 'The higher an island is, the older its oldest rocks are.', 'All four of the islands were made at about the same time.'],
    'Go down the table and read the distance and the age. | The distances are 0, 100, 300 and 500 km. The ages go up from less than 0.5 to 5 million years. | So islands that are farther away are older. The plate carried them away from the hot place.'],
  ['mc', 4, 'A mountain under the sea belongs to the same row. It is 800 km from Island A. How old is it most likely?', ['About 8 million years', 'About 4 million years', 'About 5 million years', 'About 80 million years'],
    'How far does the plate move in 1 million years? Look at Islands B, C and D. | Each 100 km goes with 1 million years. | 800 ÷ 100 = 8, so the mountain is about 8 million years old.'],
  ['ebsr', 4, 'Why has the volcano on Island C stopped erupting?', ['The plate has carried it away from the hot place.', 'The hot place cooled down and does not exist now.', 'The ocean water has put out the fire inside of it.', 'The island has become too heavy to erupt again.'],
    ['Which fact supports your answer the most?', ['Island A erupts, and C is 300 km away from it.', 'Island C is 1,500 meters high.', 'There are four islands, and all are in a row.', 'Island C is older than Island B.']],
    'Where does the melted rock come from? Is that place still hot? | It is still hot, because Island A is above it and erupts today. | Island C is now 300 km away from it. Without new melted rock, its volcano is quiet.'],
  ['mc', 3, 'Why is Island D so much LOWER than Island A?', ['Rain, wind and waves have worn it down for a long time.', 'It was built by a smaller plate than Island A was.', 'It is still growing, and Island A has stopped growing.', 'The rocks on Island D are younger and much softer.'],
    'What happens to rock that stands in the rain and waves for millions of years? | It weathers and erodes. No new lava builds the old island up again. | Island D is 5 million years old, so it has lost the most rock. The ocean floor under old islands sinks a little, too.'],
  ['write', 4, 'What will the row of islands look like millions of years from now? Predict two things and explain them with the data.',
    ['Where will Island A be?', 'What will be above the hot place?', 'What happens to the height of old islands?'],
    ['Says that Island A will move away and stop erupting', 'Says that a new island can form above the hot place, or that the old islands will get lower', 'Uses data from the table to explain'],
    'One good answer: In 1 million years, Island A will be about 100 km away from the hot place, and it will be quiet like Island B. A new volcano can grow out of the sea above the hot place. Island D will be even lower than 900 meters, or under the water, because the older islands are lower.\n\nWhy: The plate keeps moving a few centimeters each year. The islands of Hawaii formed in a row like this.']]);

// ===== Energy resources =====
set('OWL5.FUEL', 'es', 'p5solar', 'A Day of Sunshine Power', [
  'The village of Sunny Hill has a field of solar panels. A gas power plant helps out when the panels do not make enough. The gas plant burns a fossil fuel.',
  'On one clear day, the village wrote down how much electricity the panels made in one hour and how much the people used in the same hour.'],
  tbl(['Hour that begins at', 'Made by the panels', 'Used by the village'], [['8 a.m.', '15 units', '25 units'], ['Noon', '60 units', '30 units'], ['4 p.m.', '30 units', '35 units'], ['8 p.m.', '0 units', '45 units'], ['Midnight', '0 units', '15 units']], 'One clear day'), [
  ['mc', 2, 'In which hour did the panels make MORE than the village used?', ['The hour from noon', 'The hour from 8 a.m.', 'The hour from 4 p.m.', 'The hour from 8 p.m.'],
    'Compare the two numbers in each row. | At noon, the panels made 60 units, and the village used 30. | In all of the other rows, the village used more than the panels made.'],
  ['mc', 3, 'How much electricity did the gas plant have to make in the hour from 8 a.m.?', ['10 units', '15 units', '25 units', '40 units'],
    'The panels made some of it. How much was missing? | The village used 25 units, and the panels made 15. | 25 − 15 = 10, so the gas plant had to make 10 units.'],
  ['ebsr', 4, 'The village wants to burn LESS gas in the evening. Which plan fits the data best?', ['Store extra electricity from noon in a battery', 'Turn the panels toward the Moon after 8 p.m.', 'Use more electricity in the hour from 8 p.m.', 'Build a second gas plant next to the first one'],
    ['Which data support this plan?', ['At noon, 30 units are left over.', 'At midnight, the village uses 15 units.', 'At 8 a.m., the panels make 15 units.', 'At 4 p.m., 5 units are missing.']],
    'When is there too much, and when is there too little? | At noon, 60 − 30 = 30 units are left over. At 8 p.m., the panels make nothing, and the village needs 45. | A battery can keep the extra units until the evening, so the gas plant has less to do.'],
  ['multi', 3, 'Select the TWO sentences that are true for solar energy and NOT for natural gas.', ['It will not run out, because the Sun shines each day.', 'It makes no smoke while it makes electricity.', 'It can make electricity in the middle of the night.', 'It formed from living things millions of years ago.', 'It must be burned to give off its energy.'], [0, 1],
    'Think of what each one needs. Gas is burned, and it comes from under the ground. | Sunlight comes back every day, and panels burn nothing. | The other three sentences fit natural gas. It formed long ago, it is burned, and it works at night, too.'],
  ['write', 4, 'Should Sunny Hill close its gas plant right away? Give one reason FOR it and one reason AGAINST it, and then decide. Use the data.',
    ['What is good about solar panels?', 'What happens at 8 p.m. and at midnight?', 'What would the village need first?'],
    ['Gives a reason for closing the gas plant, such as less smoke or a fuel that runs out', 'Gives a reason against it with data, such as 0 units at 8 p.m. when the village needs 45', 'Makes a clear decision that fits the reasons'],
    'One good answer: Closing the gas plant would be good, because burning gas pollutes the air, and gas is not renewable. But at 8 p.m. the panels make 0 units, and the village needs 45, so the lights would go out. I would keep the gas plant for now. First the village should buy batteries and more panels, and then it can close the plant.\n\nWhy: Every energy source has good and bad sides. A good plan has to work at each hour of the day.']]);

// ===== Fossils and changing places =====
set('OWL5.PAST', 'oe', 'p5mud', 'What the Mud Remembers', [
  'Plants make pollen, a fine powder that the wind carries. Some of it falls into lakes, sinks and gets covered with mud. Each kind of plant has pollen with its own shape. Pollen in mud can last for thousands of years.',
  'Scientists push a long tube into the bottom of a lake in Minnesota and pull out a column of mud. Under a microscope, they count 100 grains of pollen from four depths. Spruce trees grow in cold places. Prairie plants, such as grass and sagebrush, grow in places that are too dry for thick forests.'],
  tbl(['Age', 'Spruce', 'Pine', 'Prairie', 'Other'], [['1,000', '2', '55', '8', '35'], ['6,000', '1', '20', '50', '29'], ['9,500', '6', '68', '8', '18'], ['10,500', '62', '10', '10', '18']], 'Grains of pollen, out of 100. The age is in years. The oldest mud was the deepest.'), [
  ['mc', 2, 'Why is the OLDEST pollen at the bottom?', ['New mud settles on top of the mud that is already there.', 'Old pollen is heavier and sinks down through the mud.', 'The scientists pushed the old pollen down with the tube.', 'Spruce trees grow at the bottom of the lake, under the mud.'],
    'Think of a pile of papers. Which one was put down first? | The one at the bottom was. Mud settles in a lake year after year in the same way. | So deeper mud is older, just like deeper layers of rock.'],
  ['mc', 3, 'What grew around the lake about 6,000 years ago?', ['Mostly prairie, with some trees', 'Mostly a thick spruce forest', 'Mostly a thick pine forest', 'Nothing, because of the ice'],
    'Find the row for 6,000 years. Which number is the biggest? | Half of the grains, 50 of 100, came from prairie plants. Only 20 came from pine. | So the land was mostly prairie, with some trees.'],
  ['ebsr', 4, 'How did the climate change between 10,500 and 9,500 years ago?', ['It got warmer.', 'It got colder.', 'It stayed the same.', 'It got much windier.'],
    ['Which data support your answer the most?', ['Spruce pollen fell from 62 grains to 6.', 'The pollen of other plants stayed at 18 grains.', 'The older mud lies deeper.', 'Prairie pollen was at 8 to 10 grains.']],
    'What does the text say about where spruce trees grow? | They grow in cold places. Around this lake, their pollen fell from 62 grains to 6. | Most of the spruce trees were gone, so the cold had gone, too. Pine trees took their place.'],
  ['mc', 4, 'A scientist wants to check the idea that the lake was in a DRY prairie 6,000 years ago. Which finding from the same depth would support it?', ['Signs that the lake was much lower then', 'Bones of fish that live in deep, cold water', 'More spruce pollen in the mud of a lake nearby', 'A thick layer of mud with no pollen in it at all'],
    'What happens to a lake when there is little rain for many years? | The water gets lower, because less water comes in and more evaporates. | So signs of a low lake would fit a dry time. Two kinds of evidence are stronger than one.'],
  ['write', 4, 'Use the pollen to tell the story of this place, from the oldest mud to the youngest. Tell how the plants changed and what this says about the climate.',
    ['Which plant had the most pollen at each age?', 'Which plants like it cold? Which grow where it is dry?', 'What happened after the dry time?'],
    ['Puts the times in the right order, from spruce to pine to prairie to pine', 'Uses numbers from the table', 'Connects the plants to a climate that is cold, warmer or dry'],
    'One good answer: About 10,500 years ago, a cold spruce forest grew here, because 62 of 100 grains were spruce. Then it got warmer, and pine took over with 68 grains. By 6,000 years ago, it was so dry that prairie grew here, and 50 grains came from prairie plants. Later it got wetter again, and 1,000 years ago pine was back with 55 grains.\n\nWhy: Plants can live only where the climate fits them. So old pollen tells us about old climates.']]);
}
