/* Grade 5 science: item sets in the design of the Maryland Integrated Science Assessment (MISA). Loaded after s5-ma.js.

   WHAT MARYLAND TESTS (read 2026-12-23): MSDE "MCAP Science Blueprint Grade 5" (October 2024): four sessions of 40
   minutes, two item sets in each session (8 item sets); Earth and Space Science, Life Science and Physical Science
   30-35% each; the test draws on every grade 3, 4 and 5 performance expectation of the Next Generation Science
   Standards. MSDE's grade 5 practice test and answer key (format only): each item set gives information about one
   phenomenon in several short parts, then 6 questions: multiple choice, select two, tables to complete, and one written
   answer scored with the MISA holistic rubric (MSDE "MISA Holistic Rubrics": 0 to 3 points for understanding,
   use of evidence and reasoning).

   Each set below follows that shape: 5 machine-scored questions and 1 written answer. Every storyline, table and
   question is Owlmark's own, and the investigation data are made up for practice.
   FACTS CHECKED ONLINE (2026-12-23 unless noted):
   - USGS Water Science School, "Where is Earth's water?" (oceans about 96.5% of all water; fresh water about 2.5%;
     of fresh water: glaciers and ice caps 68.7%, groundwater 30.1%, surface and other fresh water about 1.2%)
   - National Park Service, Saguaro National Park, "The Saguaro Cactus" (pleats expand like an accordion to take in
     water; roots spread out several inches under the ground; flowers open at night and are pollinated by bats, birds
     and insects; woodpeckers dig nest holes that other birds use; ripe fruit gives animals moisture in summer)
   - Brookhaven National Laboratory, "Marvelous Magnets" (two poles; opposite poles attract and like poles repel;
     magnets attract materials that contain iron, nickel or cobalt; steel is made with iron; not all metals are magnetic)
   - NGSS 3-PS2-3 (magnetic forces act between objects that are not touching; distance changes the strength)
   - Checked earlier for s5.js and s5-fl.js: EIA Energy Kids (circuits, conductors), National Park Service (weathering,
     erosion, deposition; life cycles), National Geographic Education (food webs, decomposers), NASA (Earth's rotation,
     day and night), Smithsonian Science Education Center (photosynthesis).
   Flags: md = Maryland domain (es, ls, ps); nat keeps these off the Texas test. */
{
const B = window.OWL_BANK.S5;
const TOPIC = { '4-ESS2-1': '5.10C', '5-ESS2-2': '5-ESS2-2', '5-ESS3-1': '5-ESS3-1', '5-ESS1-2': '5-ESS1-2', '5-LS2-1': '5-LS2-1', '5-LS1-1': '5-LS1-1', '3-LS1-1': 'SC.4.L.16.4', '4-LS1-1': '5.13A', '3-LS4-3': '5.12A',
  '5-PS3-1': '5-PS3-1', '4-PS3-2': '5.8B', '4-PS3-4': '5.8B', '3-5-ETS1-2': '3.3-5-ETS1-2', '3-PS2-3': '3.7A', '3-PS2-4': '3.7A' }; // skill codes the app's topics already use; pe keeps the NGSS code
const base = (id, cat, md, code, psg) => ({ id, cat, md, psg, nat: true, pe: code, align: { 'FL-BEST': TOPIC[code], TEKS: TOPIC[code] } });
const mc = (id, cat, md, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'mc', stem, choices, answer, why, diff: 2, ...(/^(Week 1|8:00 a\.m\.)$/.test(choices[0]) ? { fixed: true } : {}) });
const multi = (id, cat, md, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, md, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, md, code, psg, stem, tiles, bins, answer, why) => ({ ...base(id, cat, md, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2 });
const write = (id, cat, md, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, md, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const F = 'fme', M = 'me', E = 'es', O = 'oe';

Object.assign(B.passages, {
  mdrocks: { title: 'The Rounded Rocks', paras: [
    'On a field trip, a class visits a river. Near the top of the hill, where the river begins, the rocks beside the water are large and have sharp edges. Far downstream, where the river is wide and slow, the rocks are small, smooth and round, and the bank is covered with sand.',
    'The students wonder how the same river can have such different rocks. Back at school they build a model. They put 100 grams of jagged chalk pieces and 2 cups of water into each of three jars with tight lids. They shake Jar 1 for 1 minute, Jar 2 for 3 minutes and Jar 3 for 5 minutes.',
    'Then they pour each jar through a screen. They dry the pieces left on the screen and measure their mass. They also look at the bottom of each jar. The data table for the three jars is with the questions that use it.'] },
  mdwater: { title: 'Every Drop Counts', paras: [
    'A class makes a poster about Earth\'s water. Students are surprised by what they learn: nearly all of the water on Earth is salt water in the ocean. Only a small part is fresh water, and most of that fresh water is frozen or under the ground.',
    'The first two tables show where Earth\'s water is found.',
    'The school garden is watered with fresh water from the city. To use less of it, the class sets a rain barrel under a roof gutter. For four weeks, students record how much rain the barrel collects and how much water the garden needs. The third table shows their data.'],
    fig: [{ k: 'tbl', title: 'All of Earth\'s water', h: ['Where the water is', 'Share of all water'], rows: [['Ocean (salt water)', 'about 96.5%'], ['Fresh water', 'about 2.5%'], ['Other salty water', 'about 1%']] },
      { k: 'tbl', title: 'Earth\'s fresh water only', h: ['Where the fresh water is', 'Share of fresh water'], rows: [['Glaciers and ice caps', 'about 68.7%'], ['Groundwater', 'about 30.1%'], ['Lakes, rivers and other surface water', 'about 1.2%']] },
      { k: 'tbl', title: 'The rain barrel', h: ['Week', 'Rain collected', 'Water the garden used'], rows: [['1', '30 gallons', '20 gallons'], ['2', '0 gallons', '20 gallons'], ['3', '45 gallons', '20 gallons'], ['4', '10 gallons', '20 gallons']] }] },
  mdshadow: { title: 'The Flagpole Shadow', paras: [
    'On a sunny day in Maryland, a class notices that the shadow of the school flagpole is not where it was in the morning. The students decide to track it. Every hour or two they mark the tip of the shadow with chalk, measure its length and write down the direction it points.',
    'The data table for one day in October is with the questions that use it.',
    'A student says, "The Sun moved across the sky, so the shadow moved." The teacher asks the class to explain what is really moving. She also asks them to compare the stars they can see on an October evening with the stars they saw on an evening in April.'] },
  mdlog: { title: 'The Fallen Log', paras: [
    'A storm knocks down an oak tree at the edge of the schoolyard. The principal leaves the log where it fell so that classes can study it. Each fall for four years, a fifth-grade class visits the log and records what it sees.',
    'In the first year the wood is hard and the bark is whole. Later classes find mushrooms growing from the log, and beetles and earthworms under it. The wood turns soft and crumbly. Small plants begin to grow in the dark soil beside the log. A robin is seen pulling an earthworm from that soil.',
    'The table shows part of the record.'],
    fig: { k: 'tbl', h: ['Year', 'Wood', 'Living things seen on or under the log', 'Plants beside the log'], rows: [['1', 'Hard, bark whole', 'A few ants', 'None'], ['2', 'Bark loose', 'Mushrooms, beetles', 'Moss'], ['3', 'Soft in places', 'Mushrooms, beetles, earthworms', 'Moss, 2 fern plants'], ['4', 'Soft and crumbly, log smaller', 'Many mushrooms, beetles, earthworms', 'Moss, 6 fern plants, 1 oak seedling']] } },
  mdfrog: { title: 'The Spring Pond', paras: [
    'Each spring, rain fills a low spot in the woods behind a school and makes a small pond. By late summer the pond dries up. In March, students find clumps of frog eggs in the water. They visit every two weeks and count what they can see in one marked corner of the pond.',
    'The young frogs change as they grow. At first, tadpoles have a tail and gills and live only in the water. Later they grow legs, their lungs develop and their tails shrink. Then they can leave the water.',
    'On milkweed plants beside the pond, the students also find monarch butterfly eggs. They watch caterpillars hatch, eat leaves, form a chrysalis and come out as butterflies. The table shows the pond counts. That year the pond dried up in the first week of July.'],
    fig: { k: 'tbl', h: ['Date', 'Eggs', 'Tadpoles without legs', 'Tadpoles with legs', 'Young frogs on land'], rows: [['March 15', '400', '0', '0', '0'], ['April 1', '0', '310', '0', '0'], ['May 1', '0', '150', '40', '0'], ['June 1', '0', '10', '90', '12'], ['June 15', '0', '0', '25', '48']] } },
  mdcactus: { title: 'The Saguaro', paras: [
    'A class reads about the saguaro, a giant cactus of the Sonoran Desert, where months can pass with no rain. The trunk of a saguaro is folded into pleats. After a heavy rain the pleats spread apart like an accordion as the cactus fills with water. In dry months the cactus uses the stored water and the pleats close up again. Its roots spread out wide, only a few inches under the ground.',
    'Like other green plants, the saguaro uses the energy of sunlight to make its own food. Its white flowers open at night and are visited by bats, birds and insects. In summer its red fruit ripens. Birds and other desert animals eat the fruit, which is one of the few sources of moisture at that time of year. Woodpeckers dig nest holes in the trunk, and owls later use the old holes.',
    'The table shows measurements a park ranger shared with the class.'],
    fig: { k: 'tbl', h: ['When measured', 'Distance around the trunk', 'Pleats'], rows: [['End of a dry spring', '120 centimeters', 'Deep and close together'], ['One week after heavy summer rain', '148 centimeters', 'Shallow and spread apart'], ['After three dry months', '131 centimeters', 'Deeper again']] } },
  mdalarm: { title: 'The Lunchbox Alarm', paras: [
    'A student wants to know when someone opens her lunchbox. Her group decides to build an alarm from a battery, wires and a buzzer. When the lid opens, the buzzer should sound.',
    'First the group builds a test circuit with a gap in it. They place different objects across the gap to see which ones let the buzzer sound. The first table shows the results.',
    'Then they build the alarm. Two pieces of foil are taped inside the box, one on the lid and one on the rim, with a wire from each. In Design 1 the foil pieces touch when the lid is closed. In Design 2 a spring pushes the foil pieces together only when the lid is open. The second table shows what happened.'],
    fig: [{ k: 'tbl', h: ['Object placed in the gap', 'Result'], rows: [['Steel paper clip', 'Buzzer sounds'], ['Strip of aluminum foil', 'Buzzer sounds'], ['Copper wire', 'Buzzer sounds'], ['Plastic straw', 'Silent'], ['Rubber band', 'Silent'], ['Wooden craft stick', 'Silent']] },
      { k: 'tbl', h: ['Alarm', 'Lid closed', 'Lid open'], rows: [['Design 1', 'Buzzer sounds', 'Silent'], ['Design 2', 'Silent', 'Buzzer sounds']] }] },
  mdmagnet: { title: 'The Cabinet Latch', paras: [
    'The door of a classroom cabinet keeps swinging open. The class decides to design a magnetic latch: a magnet on the cabinet frame and a small metal plate on the door.',
    'First the students test what a bar magnet attracts. Then they test how distance changes the pull. They hold the magnet above a pile of steel paper clips at different heights and count how many clips jump up to it. Last, they slide sheets of cardboard between the magnet and the clips.',
    'The table shows what the bar magnet attracted. The data table for the distance and cardboard tests is with the questions that use it.'],
    fig: [{ k: 'tbl', h: ['Object', 'Attracted to the magnet?'], rows: [['Steel paper clip', 'Yes'], ['Iron nail', 'Yes'], ['Aluminum can', 'No'], ['Copper wire', 'No'], ['Plastic button', 'No']] }] },
});

const NEW = [
  // ===== Set 1: The Rounded Rocks (Earth and Space) =====
  mc('s5-0340', E, 'es', '4-ESS2-1', 'mdrocks', 'In the model, what does shaking the jar represent?',
    ['Rain falling on the hill', 'The moving water of the river tumbling rocks against one another', 'The Sun heating the rocks on the river bank until they crack', 'Sand settling on the river bank'], 1,
    'Step 1: Match the parts of the model to the river: chalk pieces are rocks, and the water in the jar is river water.\nStep 2: Shaking makes the water and the pieces move and bump together.\nStep 3: That is what a flowing river does to its rocks.\nWhy: Each part of a model stands for a part of the real system.'),
  mc('s5-0341', E, 'es', '4-ESS2-1', 'mdrocks', 'Which statement is supported by the data table?',
    ['The longer the pieces were shaken, the more mass they lost.', 'The pieces gained mass as they were shaken.', 'Shaking time did not change the pieces.', 'The pieces lost the most mass in the first minute.'], 0,
    'Step 1: In the data table, read the mass of the pieces left in Jars 1, 2 and 3: 96 grams, 88 grams, 79 grams.\nStep 2: Each started at 100 grams, so the losses are 4, 12 and 21 grams.\nStep 3: More shaking time, more mass lost.\nWhy: The more rocks are tumbled by moving water, the more they are worn down.'),
  multi('s5-0342', E, 'es', '4-ESS2-1', 'mdrocks', 'Select the TWO observations from the river that the model helps to explain.',
    ['Rocks far downstream are smooth and round.', 'The river begins near the top of a hill.', 'The bank downstream is covered with sand.', 'The river is cold.', 'The students went on a field trip.'], [0, 2],
    'Step 1: Look at Jar 3 in the data table: the pieces became smooth and round, and powder collected at the bottom.\nStep 2: Round pieces match the smooth, round rocks downstream.\nStep 3: The powder matches the sand on the bank.\nWhy: Rocks that travel far in a river are worn smooth, and the small bits broken off become sand.'),
  drag('s5-0343', E, 'es', '4-ESS2-1', 'mdrocks', 'Drag each event to the process it shows.', ['Rocks bump together and small bits break off', 'The river carries the small bits downstream', 'Sand settles on the bank where the river slows down'],
    ['Deposition', 'Weathering', 'Erosion'], [1, 2, 0],
    'Step 1: Breaking rock into smaller pieces is weathering.\nStep 2: Moving the pieces to a new place is erosion.\nStep 3: Dropping the pieces in a new place is deposition.\nWhy: Weathering breaks, erosion moves, deposition drops.'),
  mc('s5-0344', E, 'es', '4-ESS2-1', 'mdrocks', 'A student wants to find out whether faster water wears rocks down more quickly. Which change to the investigation would test this?',
    ['Shake two jars for the same time, one gently and one hard, and compare the mass left.', 'Use more water in every jar.', 'Use a bigger screen.', 'Shake one jar for 1 minute and another for 10 minutes at the same speed.'], 0,
    'Step 1: The new question is about the speed of the water.\nStep 2: So speed must be the only thing that changes: gentle shaking and hard shaking.\nStep 3: The shaking time, the chalk and the water stay the same.\nWhy: To test one variable, change only that variable and keep the others the same.'),
  write('s5-0345', E, 'es', '4-ESS2-1', 'mdrocks', 'Explain why the rocks far downstream are small, smooth and round while the rocks near the start of the river are large and sharp. Use evidence from the investigation in your answer.',
    ['What happened to the pieces in Jar 3?', 'Which rocks in the river have been tumbled the longest?', 'Where did the bits that broke off go?'],
    ['Says that moving water tumbles rocks against each other and wears them down (weathering)', 'Uses evidence from the data table, such as 79 grams left and rounded pieces after 5 minutes compared with 96 grams and sharp edges after 1 minute', 'Connects the model to the river: rocks downstream have traveled farther or longer, so they are smaller and rounder (the bits become sand)'],
    'One good answer: The river tumbles rocks against each other, and bits break off. In our model, pieces shaken for 5 minutes were smooth and had only 79 grams left, but pieces shaken for 1 minute still had sharp edges and 96 grams. Rocks far downstream have been carried and tumbled much longer than rocks near the start, so they are smaller and rounder, and the bits that broke off became the sand on the bank.\n\nWhy: Water breaks rock into smaller pieces and carries the pieces away.'),
  // ===== Set 2: Every Drop Counts (Earth and Space) =====
  mc('s5-0346', E, 'es', '5-ESS2-2', 'mdwater', 'According to the tables, where is most of Earth\'s water found?',
    ['In glaciers and ice caps', 'In the ocean', 'In lakes and rivers', 'Under the ground'], 1,
    'Step 1: Read the part of the table for all of Earth\'s water.\nStep 2: Ocean: about 96.5%. Fresh water: about 2.5%.\nStep 3: 96.5% is nearly all of it.\nWhy: Nearly all of the water on Earth is salt water in the ocean.'),
  mc('s5-0347', E, 'es', '5-ESS2-2', 'mdwater', 'Where is most of Earth\'s fresh water found?',
    ['In lakes and rivers', 'In the ocean', 'In glaciers and ice caps', 'In clouds'], 2,
    'Step 1: Read the part of the table for fresh water only.\nStep 2: Glaciers and ice caps: about 68.7%. Groundwater: about 30.1%. Surface water: about 1.2%.\nStep 3: The largest share is frozen in glaciers and ice caps.\nWhy: Most fresh water is frozen or underground, so only a small part is easy for people to reach.'),
  multi('s5-0348', E, 'es', '5-ESS2-2', 'mdwater', 'Select the TWO statements that the tables support.',
    ['Only a small part of Earth\'s water is fresh water.', 'Most fresh water is in lakes and rivers.', 'There is more fresh water under the ground than in lakes and rivers.', 'The ocean holds about half of Earth\'s water.', 'Glaciers are made of salt water.'], [0, 2],
    'Step 1: Check each statement against the numbers.\nStep 2: Fresh water is about 2.5% of all water: a small part.\nStep 3: Groundwater is about 30.1% of fresh water, and surface water is about 1.2%. So there is far more under the ground.\nWhy: A statement is supported only when the data match it.'),
  mc('s5-0349', E, 'es', '5-ESS3-1', 'mdwater', 'In which week did the rain barrel collect less water than the garden used, but still collect some?',
    ['Week 1', 'Week 2', 'Week 3', 'Week 4'], 3,
    'Step 1: The garden used 20 gallons each week.\nStep 2: Collected: 30, 0, 45 and 10 gallons.\nStep 3: Week 4 collected 10 gallons, which is some but less than 20.\nWhy: Reading data carefully means checking every part of the question.'),
  mc('s5-0350', E, 'es', '5-ESS3-1', 'mdwater', 'Over the four weeks, the barrel collected 85 gallons and the garden used 80 gallons. Yet in Week 2 the class had to use city water. What change would best solve this problem?',
    ['Use a larger barrel or a second barrel so extra rain from wet weeks is saved for dry weeks.', 'Water the garden twice as much.', 'Move the barrel away from the gutter.', 'Empty the barrel at the end of every week, so that there is always room for the next rain.'], 0,
    'Step 1: There was enough rain in total: 85 gallons is more than 80.\nStep 2: The trouble is timing. The rain did not come every week.\nStep 3: Storing the extra from wet weeks covers the dry weeks.\nWhy: Communities protect fresh water by collecting and saving it for the times it is needed.'),
  write('s5-0351', E, 'es', '5-ESS3-1', 'mdwater', 'A student says, "Earth is covered with water, so we will never run short of water to drink." Use data from the tables to explain why people still need to protect fresh water. Then describe one way a school or family can use less of it.',
    ['How much of Earth\'s water is fresh?', 'Where is most of that fresh water?', 'What is one way to use less?'],
    ['Uses the data: only about 2.5% of Earth\'s water is fresh (about 96.5% is salt water in the ocean)', 'Adds that most fresh water is frozen in glaciers and ice caps or is under the ground, so little is easy to reach', 'Gives a reasonable way to use less, such as collecting rain for gardens, fixing leaks or turning off the tap'],
    'One good answer: Most of Earth\'s water is salt water. Only about 2.5% is fresh, and most of that is frozen in glaciers and ice caps or is under the ground. Only about 1.2% of the fresh water is in lakes and rivers. So fresh water is limited. A school can collect rain in a barrel and use it to water the garden instead of using city water.\n\nWhy: Fresh water is a limited resource, so communities use science to protect it.'),
  // ===== Set 3: The Flagpole Shadow (Earth and Space) =====
  mc('s5-0352', E, 'es', '5-ESS1-2', 'mdshadow', 'At which time was the shadow of the flagpole the shortest?',
    ['8:00 a.m.', '10:00 a.m.', '1:00 p.m.', '5:00 p.m.'], 2,
    'Step 1: In the data table, read the lengths of the shadow: 14, 8, 6, 9 and 16 meters.\nStep 2: The smallest number is 6 meters.\nStep 3: That was at 1:00 p.m.\nWhy: Shadows are shortest near the middle of the day, when the Sun is highest in the sky.'),
  mc('s5-0353', E, 'es', '5-ESS1-2', 'mdshadow', 'What pattern do the data show?',
    ['The shadow gets shorter until about midday and then gets longer.', 'The shadow gets longer all day.', 'The shadow stays the same length from the morning to the evening.', 'The shadow gets shorter all day.'], 0,
    'Step 1: In the data table, follow the lengths in order of time: 14, 8, 6, 9, 16.\nStep 2: They go down until 1:00 p.m. and then up.\nStep 3: So the shadow shortens toward midday and lengthens afterward.\nWhy: As the Sun appears higher in the sky, shadows get shorter. As it appears lower, they get longer.'),
  mc('s5-0354', E, 'es', '5-ESS1-2', 'mdshadow', 'At 8:00 a.m. the shadow pointed toward the west. In which part of the sky was the Sun?',
    ['The west', 'The east', 'The north', 'Straight overhead'], 1,
    'Step 1: A shadow falls on the side of an object away from the light.\nStep 2: The shadow pointed west.\nStep 3: So the Sun was on the opposite side: the east.\nWhy: The Sun appears in the east in the morning, so morning shadows point west.'),
  drop('s5-0355', E, 'es', '5-ESS1-2', 'mdshadow', 'Complete the explanation the teacher is looking for.', 'The Sun appears to move across the sky because Earth {0}. Earth makes one full turn about every {1}.',
    [['orbits the Moon', 'rotates on its axis'], ['24 hours', '365 days']], ['rotates on its axis', '24 hours'],
    'Step 1: The Sun does not circle Earth each day.\nStep 2: Earth spins, or rotates, on its axis.\nStep 3: One rotation takes about 24 hours, which makes one day and night.\nWhy: The daily motion of the Sun across the sky is caused by Earth\'s rotation.'),
  multi('s5-0356', E, 'es', '5-ESS1-2', 'mdshadow', 'Select the TWO predictions that fit the patterns described.',
    ['Tomorrow at 1:00 p.m. the shadow will again be close to its shortest length.', 'Tomorrow morning the shadow will point east.', 'At 6:00 p.m. the shadow will be shorter than at 1:00 p.m.', 'Some stars seen on October evenings will be different from the stars seen on April evenings.', 'The shadow will stop moving on cloudy days because Earth stops turning.'], [0, 3],
    'Step 1: Daily patterns repeat, so tomorrow\'s midday shadow will be short again.\nStep 2: Morning shadows point west, not east, and late shadows are long.\nStep 3: As Earth orbits the Sun during the year, the night side faces different stars, so the evening stars change with the seasons.\nWhy: Shadows change in a daily pattern, and the stars seen at night change in a yearly pattern.'),
  write('s5-0357', E, 'es', '5-ESS1-2', 'mdshadow', 'The student said, "The Sun moved across the sky, so the shadow moved." Explain what is really happening. Use data from the data table to describe how the shadow changed during the day.',
    ['What is actually moving?', 'How did the direction of the shadow change?', 'How did its length change?'],
    ['Explains that Earth rotates on its axis, so the Sun only appears to move across the sky', 'Uses direction data: the shadow pointed west in the morning, north near midday and east in the late afternoon', 'Uses length data: the shadow was long in the morning (14 m), shortest at 1:00 p.m. (6 m) and long again at 5:00 p.m. (16 m)'],
    'One good answer: The Sun only appears to move. Earth rotates on its axis, so our view of the Sun changes during the day. In the morning the Sun was in the east and the shadow was 14 meters long and pointed west. At 1:00 p.m. the Sun was highest, so the shadow was only 6 meters long and pointed north. By 5:00 p.m. the shadow was 16 meters long and pointed east.\n\nWhy: Earth\'s rotation causes the daily pattern in the length and direction of shadows.'),
  // ===== Set 4: The Fallen Log (Life) =====
  mc('s5-0358', O, 'ls', '5-LS2-1', 'mdlog', 'Which organisms in the record are decomposers that break down the dead wood?',
    ['The fern plants', 'The mushrooms', 'The robin', 'The oak seedling'], 1,
    'Step 1: Decomposers get what they need by breaking down dead plants and animals.\nStep 2: Mushrooms are fungi growing out of the dead log.\nStep 3: Ferns and the oak seedling are producers, and the robin is a consumer.\nWhy: Fungi and bacteria are decomposers. They break down dead material.'),
  mc('s5-0359', O, 'ls', '5-LS2-1', 'mdlog', 'By Year 4 the log was smaller, soft and crumbly. What happened to the matter that used to be in the log?',
    ['It was destroyed.', 'Much of it was broken down and returned to the soil and the air.', 'It turned into sunlight.', 'It moved back into the living oak tree through its roots.'], 1,
    'Step 1: Matter does not disappear.\nStep 2: Decomposers broke the wood down into simpler materials.\nStep 3: Those materials went into the soil and the air.\nWhy: Decomposition returns matter from dead organisms to the environment.'),
  multi('s5-0360', O, 'ls', '5-LS2-1', 'mdlog', 'Select the TWO pieces of evidence that decomposition made the soil beside the log better for plants over time.',
    ['The number of fern plants went from 0 to 2 to 6.', 'The storm knocked the tree down.', 'An oak seedling was growing by Year 4.', 'The bark was whole in Year 1.', 'A few ants were seen in Year 1.'], [0, 2],
    'Step 1: Look for changes in the plants beside the log.\nStep 2: Ferns increased each year after the log began to break down.\nStep 3: A new oak seedling appeared in Year 4.\nWhy: Nutrients returned to the soil by decomposers help new plants grow.'),
  drag('s5-0361', O, 'ls', '5-LS2-1', 'mdlog', 'Drag each organism to its role in this ecosystem.', ['Fern', 'Mushroom', 'Robin', 'Oak seedling'],
    ['Producer', 'Consumer', 'Decomposer'], [0, 2, 1, 0],
    'Step 1: Producers make their own food using sunlight: the fern and the oak seedling.\nStep 2: Consumers eat other living things: the robin eats an earthworm.\nStep 3: Decomposers break down dead material: the mushroom.\nWhy: Every organism in an ecosystem has a role in moving matter.'),
  mc('s5-0362', O, 'ls', '5-LS1-1', 'mdlog', 'The oak seedling will grow into a large tree with a great deal of wood. Where will most of the matter in that wood come from?',
    ['From the soil the seedling eats', 'From air and water', 'From the old log directly', 'From the earthworms'], 1,
    'Step 1: Plants do not eat soil.\nStep 2: A plant takes in air and water and uses the energy of sunlight to make its food.\nStep 3: The food becomes the material of the plant. Soil supplies small amounts of nutrients.\nWhy: Plants get the materials they need for growth chiefly from air and water.'),
  write('s5-0363', O, 'ls', '5-LS2-1', 'mdlog', 'Use evidence from the record to describe how matter moved from the fallen log to other living things. Include the roles of at least two kinds of organisms.',
    ['What broke the log down?', 'Where did the matter go next?', 'Which living things used it then?'],
    ['Says decomposers (mushrooms or other fungi and bacteria, helped by beetles and earthworms) broke down the dead wood', 'Says matter from the log was returned to the soil (nutrients), with evidence such as the log becoming smaller and crumbly', 'Follows the matter onward: plants such as ferns or the oak seedling took in nutrients from the soil, or the robin ate an earthworm that fed on the rotting material'],
    'One good answer: Mushrooms are decomposers. They broke down the dead wood, so by Year 4 the log was smaller and crumbly. Matter from the log went back into the soil. Plants used nutrients from that soil, which is why the ferns went from 0 to 6 and an oak seedling grew. Earthworms fed on the rotting material, and a robin ate an earthworm, so matter also moved to consumers.\n\nWhy: Matter cycles among producers, consumers, decomposers and the environment.'),
  // ===== Set 5: The Spring Pond (Life) =====
  mc('s5-0364', O, 'ls', '3-LS1-1', 'mdfrog', 'Which list shows the life cycle of the frog in the correct order?',
    ['Egg, tadpole without legs, tadpole with legs, young frog, adult frog', 'Tadpole, egg, young frog, adult frog', 'Egg, young frog, tadpole, adult frog', 'Adult frog, tadpole with legs, egg, tadpole without legs, young frog'], 0,
    'Step 1: Use the dates in the table. Eggs were seen first, on March 15.\nStep 2: Tadpoles without legs came next, then tadpoles with legs.\nStep 3: Young frogs on land came last. They grow into adults that lay eggs.\nWhy: A life cycle is the pattern of birth, growth, reproduction and death that repeats in each generation.'),
  mc('s5-0365', O, 'ls', '4-LS1-1', 'mdfrog', 'Why can a young frog live on land when a tadpole without legs cannot?',
    ['The young frog has lungs and legs, and the tadpole has gills and a tail.', 'The young frog is older.', 'The tadpole does not like land.', 'The young frog has gills that work in air, and the tadpole has lungs.'], 0,
    'Step 1: Read the second paragraph. Early tadpoles have gills and a tail.\nStep 2: Gills take oxygen from water, and a tail is for swimming.\nStep 3: Later the lungs develop and legs grow, so the animal can breathe air and move on land.\nWhy: The structures of an animal fit where and how it lives.'),
  mc('s5-0366', O, 'ls', '3-LS4-3', 'mdfrog', 'The pond dried up in the first week of July. On June 15 there were still 25 tadpoles with legs in the marked corner. What most likely happened to tadpoles that had not finished changing when the pond dried?',
    ['They did not survive, because they still needed water.', 'They turned back into eggs.', 'They grew faster because of the heat and became frogs.', 'They became butterflies.'], 0,
    'Step 1: Tadpoles that are still changing live in water.\nStep 2: When the pond dried, the water was gone.\nStep 3: Animals that could not yet live on land could not survive there.\nWhy: When a habitat changes, some organisms survive well, some survive less well, and some cannot survive at all.'),
  multi('s5-0367', O, 'ls', '3-LS1-1', 'mdfrog', 'Select the TWO ways the life cycles of the frog and the monarch butterfly are alike.',
    ['Both begin as an egg.', 'Both have gills when they are young.', 'Both change body form as they grow into adults.', 'Both form a chrysalis.', 'Both live in water for their whole lives.'], [0, 2],
    'Step 1: Frog: egg, tadpole, young frog, adult. Butterfly: egg, caterpillar, chrysalis, adult.\nStep 2: Both start as an egg.\nStep 3: Both change form: a tadpole becomes a frog, and a caterpillar becomes a butterfly.\nWhy: Life cycles differ from one kind of organism to another, but all include birth, growth, reproduction and death.'),
  mc('s5-0368', O, 'ls', '3-LS4-3', 'mdfrog', 'Of 400 eggs counted on March 15, 310 tadpoles were counted on April 1. Which is the most reasonable explanation for the difference?',
    ['Some eggs did not hatch or were eaten.', 'Each tadpole came from two eggs.', 'The students counted in a different pond.', 'Tadpoles turn into eggs.'], 0,
    'Step 1: 400 − 310 = 90 fewer.\nStep 2: Eggs and young animals are food for other animals, and some eggs never hatch.\nStep 3: So fewer tadpoles than eggs is expected.\nWhy: Many organisms produce many young because only some of them survive.'),
  write('s5-0369', O, 'ls', '3-LS4-3', 'mdfrog', 'Next year the weather service predicts a dry spring, and the pond may dry up in early June instead of July. Use the data in the table to predict how this would affect the frogs. Explain your reasoning.',
    ['What stage were most young frogs in on June 1?', 'Which of them need water?', 'So what would happen?'],
    ['Predicts that far fewer young frogs would survive', 'Uses data from June 1: only 12 young frogs were on land, while 90 tadpoles with legs and 10 without legs were still in the water', 'Explains that tadpoles still need water (gills, not ready for land), so those still in the pond when it dries would not survive'],
    'One good answer: Far fewer frogs would survive. On June 1 only 12 young frogs had left the water. There were still 90 tadpoles with legs and 10 without legs in the pond. Tadpoles need water until their lungs and legs are ready, so if the pond dried in early June, most of them would die before they could live on land.\n\nWhy: Whether an organism survives depends on whether its environment gives it what it needs at each stage of its life.'),
  // ===== Set 6: The Saguaro (Life and Physical) =====
  mc('s5-0370', O, 'ls', '4-LS1-1', 'mdcactus', 'Which structure helps the saguaro store water after it rains?',
    ['The pleated trunk, which spreads apart as it fills with water', 'The white flowers, which open at night', 'The red fruit, which ripens in summer', 'The nest holes, which woodpeckers dig into the trunk'], 0,
    'Step 1: Find the part of the passage about rain.\nStep 2: After heavy rain the pleats spread apart like an accordion as the cactus fills with water.\nStep 3: So the pleated trunk is the storage structure.\nWhy: Plants have structures that help them survive in their environment.'),
  mc('s5-0371', O, 'ls', '4-LS1-1', 'mdcactus', 'Which data from the table are evidence that the saguaro takes in and stores water?',
    ['The distance around the trunk went from 120 centimeters to 148 centimeters after heavy rain.', 'The pleats were deep in the dry spring.', 'The trunk was measured three times.', 'A park ranger shared the measurements of the trunk and the notes about it with the class.'], 0,
    'Step 1: If the cactus stores water, it should get bigger after rain.\nStep 2: Dry spring: 120 centimeters. After rain: 148 centimeters.\nStep 3: The trunk grew 28 centimeters around in one week.\nWhy: A measurement that changes the way a claim predicts is evidence for the claim.'),
  mc('s5-0372', O, 'ls', '4-LS1-1', 'mdcactus', 'Desert rain often wets only the top layer of the ground before it dries. How do the roots of the saguaro fit this environment?',
    ['They spread wide just under the surface, where they can take in rain quickly.', 'They grow straight down for many meters until they reach deep underground rivers.', 'They grow above the ground to catch rain.', 'They store food for the bats.'], 0,
    'Step 1: The passage says the roots spread out wide, only a few inches under the ground.\nStep 2: That is where the rain water is right after a storm.\nStep 3: Wide, shallow roots can gather that water before it is gone.\nWhy: The structure of a plant part matches its function.'),
  mc('s5-0373', F, 'ps', '5-PS3-1', 'mdcactus', 'A bird eats saguaro fruit and uses the energy to fly. Where did that energy first come from?',
    ['The Sun', 'The desert soil', 'The rain', 'The nest hole'], 0,
    'Step 1: The bird got the energy from the fruit.\nStep 2: The saguaro made the fruit from food it produced.\nStep 3: The saguaro made that food using the energy of sunlight.\nWhy: The energy in the food of animals was once energy from the Sun.'),
  drop('s5-0374', F, 'ps', '5-PS3-1', 'mdcactus', 'Complete the sentences about energy.', 'The saguaro captures energy from {0} to make food. An animal that eats the fruit uses that energy for {1}.',
    [['sunlight', 'water'], ['making its own sunlight', 'moving, growing and keeping warm']], ['sunlight', 'moving, growing and keeping warm'],
    'Step 1: Plants use the energy of sunlight to make food.\nStep 2: The food holds that energy.\nStep 3: Animals that eat the food use the energy for body repair, growth, motion and keeping warm.\nWhy: Energy flows from the Sun to plants and then to the animals that eat them.'),
  write('s5-0375', F, 'ps', '5-PS3-1', 'mdcactus', 'An owl that lives in an old woodpecker hole in a saguaro catches a mouse that had eaten saguaro fruit. Explain how the energy the owl gets from the mouse can be traced back to the Sun. Then describe one other way the saguaro helps animals survive.',
    ['Where did the mouse get its energy?', 'Where did the fruit get its energy?', 'What else does the saguaro give animals?'],
    ['Traces the energy from the owl to the mouse to the saguaro fruit', 'Says the saguaro made its food using energy from the Sun (sunlight)', 'Gives another way from the passage: nest holes for woodpeckers and owls, or moisture from the fruit in summer, or flowers that feed bats, birds and insects'],
    'One good answer: The owl gets energy by eating the mouse. The mouse got its energy from saguaro fruit. The saguaro made that fruit from food it produced using the energy of sunlight, so the owl\'s energy first came from the Sun. The saguaro also gives animals a place to live, because woodpeckers dig nest holes in it and owls use the old holes.\n\nWhy: Energy in an animal\'s food can always be traced back to the Sun.'),
  // ===== Set 7: The Lunchbox Alarm (Physical) =====
  mc('s5-0376', F, 'ps', '4-PS3-2', 'mdalarm', 'Which objects let the buzzer sound when they were placed in the gap?',
    ['The steel paper clip, the aluminum foil and the copper wire', 'The plastic straw, the rubber band and the other soft objects', 'Only the copper wire', 'All six objects'], 0,
    'Step 1: Read the first table.\nStep 2: "Buzzer sounds" is beside the paper clip, the foil and the copper wire.\nStep 3: The straw, the rubber band and the craft stick were silent.\nWhy: Electric current flows only when the path is complete and made of materials that conduct electricity.'),
  drag('s5-0377', F, 'ps', '4-PS3-2', 'mdalarm', 'Drag each material to the correct group, based on the test.', ['Steel', 'Plastic', 'Aluminum', 'Rubber', 'Copper', 'Wood'],
    ['Conductor of electricity', 'Insulator'], [0, 1, 0, 1, 0, 1],
    'Step 1: A conductor lets electric current pass, so the buzzer sounds.\nStep 2: Steel, aluminum and copper made the buzzer sound.\nStep 3: Plastic, rubber and wood kept it silent, so they are insulators.\nWhy: Metals are good conductors of electricity. Plastic, rubber and wood are insulators.'),
  mc('s5-0378', F, 'ps', '4-PS3-4', 'mdalarm', 'Which energy change happens when the alarm goes off?',
    ['Electrical energy is changed to sound energy.', 'Sound energy is changed to electrical energy.', 'Light energy is changed to electrical energy.', 'Heat energy is changed to motion.'], 0,
    'Step 1: The battery sends electric current through the wires.\nStep 2: The current reaches the buzzer.\nStep 3: The buzzer turns electrical energy into sound.\nWhy: Electric current can carry energy from place to place, and devices change it into sound, light, heat or motion.'),
  mc('s5-0379', F, 'ps', '3-5-ETS1-2', 'mdalarm', 'Which design meets the goal of the group, and why?',
    ['Design 2, because the buzzer sounds only when the lid is open', 'Design 1, because the buzzer sounds when the lid is closed', 'Both designs, because both have a buzzer', 'Neither design, because foil does not conduct electricity'], 0,
    'Step 1: The goal: the buzzer should sound when the lid opens.\nStep 2: Design 1 sounds when the lid is closed and is silent when it opens.\nStep 3: Design 2 is silent when closed and sounds when open.\nWhy: A design solution is judged by whether it meets the criteria of the problem.'),
  multi('s5-0380', F, 'ps', '4-PS3-2', 'mdalarm', 'In Design 2, the buzzer is silent while the lid is closed. Select the TWO statements that explain why.',
    ['The foil pieces are apart, so there is a gap in the circuit.', 'The battery has no energy while the lid is closed.', 'Electric current cannot flow around a circuit that is not complete.', 'The foil becomes an insulator when the lid is closed.', 'The buzzer only works in the light.'], [0, 2],
    'Step 1: In Design 2 the spring pushes the foil pieces together only when the lid is open.\nStep 2: With the lid closed, the pieces are apart. That is a gap.\nStep 3: With a gap, the circuit is open and no current flows.\nWhy: A circuit must be a complete loop for current to flow. The two foil pieces work as a switch.'),
  write('s5-0381', F, 'ps', '4-PS3-4', 'mdalarm', 'The student also wants a small light to turn on when the lunchbox opens, because the cafeteria is noisy. Describe how the group could change the alarm, and explain how energy would move through the new device from the battery.',
    ['What part needs to be added?', 'Where does it go in the circuit?', 'What energy changes happen?'],
    ['Says to add a bulb (or small light) connected in the circuit with the battery, wires and foil switch', 'Explains that the circuit must be complete (foil pieces touching when the lid opens) for current to flow', 'Describes the energy: electric current carries energy from the battery through the wires, and the bulb changes it to light (and the buzzer to sound)'],
    'One good answer: The group can add a small bulb to the circuit with wires, so the current passes through the bulb as well as the buzzer. When the lid opens, the foil pieces touch and the circuit is complete. Electric current carries energy from the battery through the wires. The bulb changes the electrical energy to light, and the buzzer changes it to sound.\n\nWhy: Energy can be moved from place to place by electric current and then changed into the form that is needed.'),
  // ===== Set 8: The Cabinet Latch (Physical) =====
  mc('s5-0382', F, 'ps', '3-PS2-3', 'mdmagnet', 'Based on the first test, which statement is true?',
    ['The magnet attracts all metals, such as copper, aluminum and steel.', 'The magnet attracts some metals, such as steel and iron, but not others.', 'The magnet attracts plastic.', 'The magnet attracts only paper clips.'], 1,
    'Step 1: List the metals tested: steel, iron, aluminum and copper.\nStep 2: Steel and iron were attracted. Aluminum and copper were not.\nStep 3: So the magnet attracts only some metals.\nWhy: Magnets attract materials that contain iron, nickel or cobalt. Steel is made with iron.'),
  mc('s5-0383', F, 'ps', '3-PS2-3', 'mdmagnet', 'What happened to the pull of the magnet as it was held farther from the paper clips?',
    ['The pull became weaker.', 'The pull became stronger.', 'The pull stayed the same.', 'The pull changed direction.'], 0,
    'Step 1: In the data table, read Tests 1 to 4: 9 clips at 1 centimeter, 5 at 2, 1 at 4 and 0 at 6.\nStep 2: Fewer clips jumped up as the distance grew.\nStep 3: So the pull was weaker farther away.\nWhy: The force of a magnet gets weaker as the distance from the magnet increases.'),
  multi('s5-0384', F, 'ps', '3-PS2-3', 'mdmagnet', 'Select the TWO results that show a magnet can pull on an object without touching it.',
    ['Clips jumped up to the magnet from 2 centimeters away.', 'The plastic button was not attracted.', 'The magnet lifted 9 clips with 3 sheets of cardboard in between.', 'The aluminum can was not attracted.', 'No clips jumped up from 6 centimeters away.'], [0, 2],
    'Step 1: In the data table, look for results where there was space or something else between the magnet and the clips.\nStep 2: At 2 centimeters the clips crossed an air gap.\nStep 3: With cardboard in between, the magnet still lifted 9 clips.\nWhy: Magnetic force acts at a distance. The objects do not need to touch.'),
  mc('s5-0385', F, 'ps', '3-PS2-4', 'mdmagnet', 'For the latch, the class must choose a plate to put on the cabinet door. Which plate should they choose?',
    ['A steel plate', 'An aluminum plate', 'A copper plate', 'A plastic plate'], 0,
    'Step 1: The plate must be attracted by the magnet on the frame.\nStep 2: In the test, steel was attracted. Aluminum, copper and plastic were not.\nStep 3: So the plate should be steel.\nWhy: A design problem can be solved by applying what is known about magnets.'),
  mc('s5-0386', F, 'ps', '3-PS2-3', 'mdmagnet', 'A student suggests putting a second magnet on the door instead of a plate. When the door is closed, the door pushes back open. What is the most likely cause?',
    ['The two magnets have like poles facing each other, so they repel.', 'The two magnets have opposite poles facing each other, so they attract.', 'Magnets do not work on doors.', 'The second magnet is made of plastic.'], 0,
    'Step 1: A push between two magnets means they are repelling.\nStep 2: Magnets repel when like poles face each other: north to north or south to south.\nStep 3: Turning one magnet around puts opposite poles together, and they attract.\nWhy: Opposite poles attract and like poles repel.'),
  write('s5-0387', F, 'ps', '3-PS2-4', 'mdmagnet', 'The class installs the latch, but the door still swings open. The students measure a gap of 4 centimeters between the magnet and the steel plate when the door is closed. Use data from the data table to explain why the latch does not hold, and describe a change that would fix it.',
    ['How strong was the pull at 4 cm?', 'How strong was it at 1 cm?', 'What should change?'],
    ['Uses the data: at 4 centimeters the magnet lifted only 1 clip (compared with 9 clips at 1 centimeter)', 'Explains that the force of a magnet gets weaker with distance, so the pull across a 4-centimeter gap is too weak to hold the door', 'Gives a fix that reduces the distance (move the magnet or plate so they are 1 centimeter apart or touching) or uses a stronger magnet'],
    'One good answer: The latch does not hold because the magnet is too far from the plate. In the test, the magnet lifted 9 clips at 1 centimeter but only 1 clip at 4 centimeters, so its pull is weak across a 4-centimeter gap. The class should move the magnet or the plate so that they are 1 centimeter apart or touching when the door is closed.\n\nWhy: Magnetic force is stronger when the objects are closer together.')
];
// Simulations (items/sci-sim.js): these questions show the set's data as a simulation the child runs. On a state test
// without simulations the same figure is a finished data table. Sources are in the header of sci-sim.js.
const SIMQ = { 's5-0341': 'rocks', 's5-0342': 'rocks', 's5-0345': 'rocks',
  's5-0383': 'magnet', 's5-0384': 'magnet', 's5-0387': 'magnet', 's5-0352': 'shadow', 's5-0353': 'shadow', 's5-0357': 'shadow' };
for (const it of NEW) if (SIMQ[it.id] && !it.fig) it.fig = { k: 'sim', id: SIMQ[it.id] };
for (const it of NEW) B.items.push(it);
}
