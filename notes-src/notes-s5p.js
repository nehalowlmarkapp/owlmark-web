/* ===== Owl Notes: grade 5 science, topics from the shared state pool (2026-12-29) =====
   Keys match the topics in public/items/s5-pool-topics.js. The sources for the facts are listed at the top of
   public/items/s5-pool.js. Also read on 2026-12-29: NASA Space Place, What are the Moon's phases (cycle of about 29.5 days);
   NOAA Ocean Service, Tides and water levels (high tides about 12 hours 25 minutes apart); USGS, How fast do tectonic plates move
   (about as fast as fingernails grow); Cool Cosmos, Caltech/IPAC (sound needs a medium); EPA, Nutrient pollution: agriculture
   (plant buffers along water). All examples and wording are Owlmark's own. Numbers in example tables are made up unless the
   note says otherwise. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S5;

N.sound = { name: 'Sound',
  big: 'Every sound starts with something that vibrates, which means that it moves back and forth very fast. The vibration passes from particle to particle through air, water or a solid until it gets to your ear. With no particles, there is no sound. That is why space is silent.',
  words: [['Vibration', 'A fast back-and-forth motion.'], ['Pitch', 'How high or low a sound is.'], ['Volume', 'How loud or soft a sound is.'], ['Medium', 'The material that a sound travels through.'], ['Echo', 'A sound that bounces off something and comes back.'], ['Absorb', 'To take in. Soft materials absorb sound.']],
  rules: ['More energy makes bigger vibrations and a louder sound.', 'Faster vibrations make a higher pitch.', 'Short, tight and thin strings vibrate faster than long, loose and thick ones.', 'Sound needs a medium. It cannot travel through empty space.', 'Sound moves faster in water than in air, and faster still in steel.', 'Hard walls bounce sound back. Soft things, such as foam and curtains, absorb it.'],
  pic: tbl(['Sound travels through', 'In 1 second it goes'], [['air', 'about 340 meters'], ['water', 'about 1,480 meters'], ['steel', 'about 5,960 meters']]), cap: 'These are real measurements. Light is much faster than all of them.',
  ex: { q: 'You see fireworks, and you hear the boom 3 seconds later. About how far away are they?', steps: ['Light gets to you almost at once, so the 3 seconds are the travel time of the sound.', 'In air, sound goes about 340 meters each second.', '340 × 3 = 1,020.'], a: 'About 1,020 meters' },
  ex2: { q: 'Test style. Two bottles are the same. One has a little water in it, and the other one is almost full. You tap both with a spoon. The full one makes the lower sound. What does this tell you about the vibrations?', steps: ['A lower sound means a lower pitch.', 'A lower pitch means slower vibrations.', 'The full bottle has more mass that has to move, so it vibrates more slowly.'], a: 'The full bottle vibrates more slowly than the other one.' },
  watch: 'Loud and high do not mean the same thing. Volume depends on energy. Pitch depends on how fast the vibration is.',
  tip: 'Hum with your hand on your throat. Make the sound louder, then higher. Feel what changes.',
  life: 'A guitar player turns the pegs to tighten the strings, and presses a string down to make it shorter. Both change the pitch.',
  test: 'For an echo question, cut the time in half first. The sound goes there and back.',
  links: ['kinetic', 'energy'],
  quick: [['What does every sound start with?', 'A vibration'], ['Which has a higher pitch: a string that vibrates 200 times or 500 times in a second?', '500 times'], ['Why can you not hear a bell in space?', 'There are no particles to carry the sound'], ['Which is better for a quiet room: tile or carpet?', 'Carpet'], ['Challenge: An echo comes back after 4 seconds in air. How far is the wall?', 'About 680 meters']] };

N.kinetic = { name: 'Energy of moving things',
  big: 'Everything that moves has energy of motion. It is also called kinetic energy. The faster an object goes, the more energy it has. When objects hit each other, energy goes from one to the other, and a part of it becomes sound and heat.',
  words: [['Kinetic energy', 'The energy of a moving object.'], ['Stored energy', 'Energy that waits to be used, such as the energy of a ball held up high.'], ['Collision', 'When two objects hit each other.'], ['Transfer', 'To move from one thing to another.'], ['Mass', 'How much matter is in an object.'], ['Friction', 'Rubbing that slows things down and makes heat.']],
  rules: ['Same mass: the faster object has more energy.', 'Same speed: the object with more mass has more energy.', 'When something falls, its stored energy changes into energy of motion.', 'In a collision, one object loses energy and the other one gains it.', 'Energy is never destroyed. If some seems to be missing, look for heat and sound.', 'A higher start gives an object more speed at the bottom of a ramp.'],
  pic: tbl(['Ramp height', 'Speed at the bottom', 'The box slid'], [['10 cm', 'slow', '9 cm'], ['20 cm', 'faster', '18 cm'], ['30 cm', 'fastest', '27 cm']]), cap: 'A ball rolls down a ramp and hits a box. From higher up, it brings more energy.',
  ex: { q: 'Use the table. How far would the box slide if the ramp were 40 centimeters high?', steps: ['Look at the change from row to row. For each 10 centimeters of height, the box slides 9 centimeters farther.', 'A height of 40 centimeters is one more step of 10.', 'Add 9 to the last number: 27 + 9 = 36.'], a: 'About 36 centimeters' },
  ex2: { q: 'Test style. A soccer ball rolls over grass. It gets slower and stops. Nothing hit it. Where did its energy go?', steps: ['The ball rubs on the grass. That is friction.', 'Friction makes the ball and the grass a tiny bit warmer, and there is a soft sound.', 'So the energy of motion changed into heat and sound.'], a: 'It changed into heat and a little sound because of friction.' },
  watch: 'An object at rest has no energy of motion, even if it is huge. A parked truck has less energy of motion than a rolling marble.',
  tip: 'Ask two questions each time: "How fast?" and "How much mass?"',
  life: 'Seat belts and bumpers give the energy of a crash more time and space to change form, so that less of it gets to you.',
  test: 'In a table, check that only one thing changes from row to row. That is the thing that explains the result.',
  links: ['energy', 'force', 'motion'],
  quick: [['Which has more kinetic energy: a bike at 5 miles an hour or the same bike at 15?', 'The bike at 15'], ['What happens to the first ball in a collision with a ball that stands still?', 'It loses energy and slows down'], ['A ball is held up high. What kind of energy does it have?', 'Stored energy'], ['What are two forms that the energy of a crash can become?', 'Sound and heat'], ['Challenge: A truck and a car go at the same speed. Which one needs more energy to stop?', 'The truck, because it has more mass']] };

N.motion = { name: 'Speed and motion graphs',
  big: 'Speed tells how far something goes in a certain time. A graph of distance and time shows the whole trip in one picture. If you can read the line, you know when the object was fast, when it was slow and when it stopped.',
  words: [['Speed', 'The distance that something goes in a certain time.'], ['Position', 'The place where something is.'], ['Distance-time graph', 'A graph with time across and distance going up.'], ['Constant speed', 'A speed that stays the same.'], ['Direction', 'The way in which something moves, such as north or left.'], ['Average speed', 'The whole distance divided by the whole time.']],
  rules: ['Speed = distance ÷ time.', 'A straight line that goes up means a constant speed.', 'The steeper the line, the faster the object.', 'A flat line means that the object is not moving.', 'A line that goes down means that the object is coming back.', 'A bigger force changes the motion more. More mass means that the same force changes it less.'],
  pic: tbl(['Time', 'Distance from home', 'What happens'], [['0 min', '0 m', 'start'], ['5 min', '400 m', 'walks'], ['10 min', '400 m', 'waits at the light'], ['15 min', '1,000 m', 'walks faster'], ['25 min', '0 m', 'rides back home']]), cap: 'Read it like a story, one row at a time.',
  ex: { q: 'Use the table. What was the speed between minute 10 and minute 15?', steps: ['The distance changed from 400 to 1,000 meters. That is 600 meters.', 'The time changed by 5 minutes.', '600 ÷ 5 = 120.'], a: '120 meters in 1 minute' },
  ex2: { q: 'Test style. On a graph, the lines of two runners cross at 8 seconds. What does this point mean?', steps: ['Where lines cross, both have the same time and the same distance.', 'So at 8 seconds, both runners are at the same place.', 'The runner with the steeper line is passing the other one.'], a: 'At 8 seconds, both runners are the same distance from the start.' },
  watch: 'A line that goes up is not a hill. It only tells you that the distance gets larger.',
  tip: 'Say "time goes across, distance goes up" before you read the line.',
  life: 'A map app uses your speed and the distance that is left to tell you when you will arrive.',
  test: 'Find the flat part first. It is the easiest part to read, and many questions ask about it.',
  links: ['force', 'kinetic'],
  quick: [['A dog runs 30 meters in 6 seconds. What is its speed?', '5 meters in 1 second'], ['What does a flat line show?', 'The object is not moving'], ['Which line shows the faster car: the steep one or the other one?', 'The steep one'], ['What two things do you need to tell where a car will be?', 'Its speed and its direction'], ['Challenge: How far does a bus go in half an hour at 40 miles an hour?', '20 miles']] };

N.change = { name: 'Chemical changes',
  big: 'In a chemical change, materials turn into new substances with new properties. Rust, ash and baked bread are all new substances. In a physical change, such as melting or cutting, the material looks different but it is still the same substance.',
  words: [['Substance', 'One kind of matter, such as water, salt or iron.'], ['Physical change', 'A change in shape, size or state. The substance stays the same.'], ['Chemical change', 'A change that makes a new substance.'], ['Property', 'Something you can observe or measure, such as color or smell.'], ['Evidence', 'Facts that support an idea.'], ['Rust', 'The new substance that forms when iron meets water and air.']],
  rules: ['Clues of a new substance: gas bubbles, a new solid, a new color, a new smell, heat or light.', 'One clue alone may trick you. Look for more than one.', 'Melting, freezing, boiling, cutting and dissolving are physical changes.', 'Burning, rusting, baking and rotting are chemical changes.', 'The total mass stays the same, before and after, if nothing gets in or out.', 'Boiling water makes bubbles too, but the bubbles are still water.'],
  pic: tbl(['What happens', 'New substance?', 'How you know'], [['ice melts', 'no', 'it is still water'], ['nail rusts', 'yes', 'orange, and it crumbles'], ['salt dissolves', 'no', 'the salt comes back when the water dries up'], ['wood burns', 'yes', 'ash, smoke, heat and light']]), cap: 'Ask "Is it still the same substance?" for each row.',
  ex: { q: 'Vinegar (50 grams) and baking soda (5 grams) are mixed in a closed bag. The bag blows up like a balloon. What is the total mass now?', steps: ['The bag is closed, so nothing gets in or out.', 'The gas that fills the bag came from the two materials.', '50 + 5 = 55.'], a: '55 grams' },
  ex2: { q: 'Test style. Two clear liquids are mixed. The mix is cloudy and feels warm, and a white powder sinks to the bottom. Is this a chemical change?', steps: ['Look for clues. A new solid formed.', 'The mix also got warm by itself.', 'That is two clues, and neither one comes from only mixing.'], a: 'Yes. A new solid and heat are strong evidence of a new substance.' },
  watch: 'Bubbles are not always a new gas. The bubbles in boiling water are water, and those in a glass of soda were already in it.',
  tip: 'Remember: Physical means still the same stuff. Chemical means new stuff.',
  life: 'A slice of bread that becomes toast has a new color, a new smell and a new taste. You cannot untoast it.',
  test: 'If the scale shows less at the end, check if the container was open. A gas may have left.',
  links: ['part', 'mix', 'states'],
  quick: [['Is tearing paper a chemical change?', 'No'], ['Name one clue of a new substance.', 'Sample: gas bubbles that were not there before'], ['Iron rusts. Is rust still iron?', 'No, it is a new substance'], ['10 grams and 20 grams react in a closed jar. What is the mass now?', '30 grams'], ['Challenge: Water boils in a pot. Why is this not a chemical change?', 'The steam is still water']] };

N.seasons = { name: 'Earth\'s tilt and the seasons',
  big: 'Earth is tilted. It leans the same way all year while it goes around the Sun. For a part of the year, the northern half leans toward the Sun and has summer. Half a year later, it leans away and has winter. The seasons do not come from the distance to the Sun.',
  words: [['Axis', 'The line through Earth around which it spins.'], ['Tilt', 'The lean of Earth\'s axis.'], ['Orbit', 'The path of Earth around the Sun. One trip takes a year.'], ['Hemisphere', 'One half of Earth, such as the northern half.'], ['Direct light', 'Light that hits the ground from high above.'], ['Equator', 'The line around the middle of Earth.']],
  rules: ['Leans toward the Sun: summer, long days, high Sun.', 'Leans away from the Sun: winter, short days, low Sun.', 'The two halves of Earth always have opposite seasons.', 'Direct light warms the ground more, because it is not spread out.', 'In March and September, day and night are each about 12 hours long.', 'Near the equator, it is warm all year.'],
  pic: tbl(['In the north', 'June', 'December'], [['season', 'summer starts', 'winter starts'], ['daylight', 'most hours', 'fewest hours'], ['Sun at noon', 'high', 'low'], ['shadow at noon', 'short', 'long']]), cap: 'For the southern half of Earth, switch the two columns.',
  ex: { q: 'A stick has a noon shadow of 20 centimeters in one month and 95 centimeters in another one. The town is in the north. Which month is December?', steps: ['In December, the Sun is low in the sky at noon.', 'A low Sun makes a long shadow.', '95 is longer than 20.'], a: 'The month with the shadow of 95 centimeters' },
  ex2: { q: 'Test style. Earth is about 91 million miles from the Sun in early January and about 94 million miles in early July. What does this show about the seasons in the north?', steps: ['The north has winter in January, when Earth is closer.', 'It has summer in July, when Earth is farther away.', 'If the distance caused the seasons, it would be the other way around.'], a: 'The distance does not cause the seasons.' },
  watch: 'Do not say "the north is closer to the Sun in summer." It leans toward the Sun, and that changes the angle of the light and the length of the day.',
  tip: 'Lean your head toward a lamp and then away from it. Your head is Earth, and the lamp is the Sun.',
  life: 'When you see farmers plant in spring, think of the other half of Earth. At that time, farmers in Argentina bring in the harvest, because it is fall there.',
  test: 'In a table of daylight, the month with the most hours tells you which half of Earth it is.',
  links: ['sky', 'moon', 'stars'],
  quick: [['What causes the seasons?', 'The tilt of Earth as it goes around the Sun'], ['It is winter in Canada. What season is it in Australia?', 'Summer'], ['When are shadows at noon the shortest in the north?', 'In June'], ['How many hours of daylight are there in late March?', 'About 12'], ['Challenge: What would happen to the seasons if Earth had no tilt?', 'There would be almost none']] };

N.moon = { name: 'Moon phases, eclipses and tides',
  big: 'The Moon makes no light. The Sun lights up one half of it, and we see more or less of that half as the Moon goes around Earth. The Moon can also cover the Sun, pass through Earth\'s shadow, and pull on the ocean.',
  words: [['Phase', 'The shape of the lit part that we see.'], ['Waxing', 'When the lit part grows.'], ['Waning', 'When the lit part gets smaller.'], ['Solar eclipse', 'The Moon covers the Sun.'], ['Lunar eclipse', 'Earth\'s shadow falls on the Moon.'], ['Tide', 'The regular rise and fall of the ocean.']],
  rules: ['New Moon, first quarter, full Moon, third quarter. Each step takes about one week.', 'The whole cycle takes about 29 and a half days.', 'A solar eclipse can happen only at a new Moon.', 'A lunar eclipse can happen only at a full Moon.', 'Most months have no eclipse, because the path of the Moon is tilted.', 'Most coasts have two high tides and two low tides in a bit more than a day.'],
  pic: tbl(['Phase', 'What we see', 'Day of the cycle'], [['New Moon', 'nothing', '0'], ['First quarter', 'a half circle', 'about 7'], ['Full Moon', 'the whole circle', 'about 15'], ['Third quarter', 'the other half', 'about 22'], ['New Moon', 'nothing', 'about 29 or 30']]), cap: 'A quarter Moon looks like a half circle. It is called a quarter because one fourth of the cycle is over.',
  ex: { q: 'There is a new Moon on May 2. About when is the full Moon?', steps: ['From new to full is half of the cycle.', 'That is about 15 days.', 'May 2 + 15 days = May 17.'], a: 'About May 17' },
  ex2: { q: 'Test style. High tide is at 6:00 in the morning. High tides are about 12 hours and 25 minutes apart. When is the next one?', steps: ['Start at 6:00 in the morning.', 'Add 12 hours: 6:00 in the evening.', 'Add 25 minutes: 6:25.'], a: 'About 6:25 in the evening' },
  watch: 'The phases do not come from Earth\'s shadow. The shadow touches the Moon only in a lunar eclipse, and that happens a few times a year at most.',
  tip: 'The word names what gets dark: SOLAR eclipse, the Sun. LUNAR eclipse, the Moon.',
  life: 'Before you walk on a beach for shells, look at a tide table. You will find the most sand and shells at low tide.',
  test: 'Draw three circles in a line for an eclipse question. Then ask which one is in the middle.',
  links: ['seasons', 'sky', 'stars'],
  quick: [['How long is one cycle of phases?', 'About 29 and a half days'], ['What comes one week after the first quarter?', 'The full Moon'], ['What is in the middle in a lunar eclipse?', 'Earth'], ['What is the main cause of tides?', 'The Moon\'s gravity'], ['Challenge: Can there be a solar eclipse one week after a lunar eclipse? Why?', 'No. It needs a new Moon, about two weeks after the full Moon']] };

N.plates = { name: 'Earthquakes, volcanoes and plates',
  big: 'The outer layer of Earth is broken into huge pieces called plates. They move about as fast as your fingernails grow. Where they meet, mountains rise, volcanoes erupt and earthquakes shake the ground. So these events make a pattern on the map.',
  words: [['Plate', 'A huge moving piece of Earth\'s outer layer.'], ['Fault', 'A crack in rock where the two sides can move.'], ['Earthquake', 'The shaking of the ground when rock slips.'], ['Volcano', 'An opening where melted rock comes out.'], ['Trench', 'A deep, long valley in the ocean floor.'], ['Tsunami', 'Huge waves that an earthquake under the sea can cause.']],
  rules: ['Plates that push together can make mountains, trenches and volcanoes.', 'Plates that pull apart leave a gap where new rock forms.', 'Plates that slide past each other cause earthquakes.', 'About 8 out of 10 of the largest earthquakes happen around the Pacific Ocean, in the Ring of Fire.', 'Earthquakes and eruptions are fast. Mountains take millions of years.', 'People cannot stop these events. They can plan, warn and build better.'],
  pic: tbl(['Plates', 'What can form', 'Example'], [['push together', 'mountains, volcanoes', 'the Andes'], ['pull apart', 'new rock, volcanoes', 'Iceland'], ['slide past', 'earthquakes', 'parts of California']]), cap: 'These are real places. Find them on a world map.',
  ex: { q: 'Two plates move apart by 2 centimeters each year. How far do they move in 50 years?', steps: ['Each year adds 2 centimeters.', '2 × 50 = 100.', '100 centimeters is the same as 1 meter.'], a: '100 centimeters, or 1 meter' },
  ex2: { q: 'Test style. A map shows many earthquakes in a narrow line across the middle of an ocean. No plates are drawn on it. What can you conclude?', steps: ['Earthquakes happen the most at the edges of plates.', 'A narrow line of them shows where an edge is.', 'So two plates meet along this line.'], a: 'There is most likely an edge between two plates along the line.' },
  watch: 'A quiet place can still have an earthquake. Few does not mean never.',
  tip: 'Push, pull, slide: use your two hands to show the three ways.',
  life: 'In schools near faults, students practice "Drop, cover and hold on."',
  test: 'For a design question, look at which building stood the longest in the test, not at which one is the tallest or the cheapest.',
  links: ['land', 'rocks', 'spheres'],
  quick: [['What are plates?', 'Huge moving pieces of Earth\'s outer layer'], ['What is the Ring of Fire?', 'The area around the Pacific Ocean with many earthquakes and volcanoes'], ['What forms when two plates with land push together?', 'High mountains'], ['Which is faster: an earthquake or the growth of a mountain?', 'An earthquake'], ['Challenge: Why do volcanoes often stand in a line?', 'They follow the edge of a plate']] };

N.fuels = { name: 'Energy resources',
  big: 'People use energy sources from nature to make electricity, to heat homes and to move cars. Renewable sources, such as wind and sunlight, come back in a short time. Nonrenewable sources, such as coal and oil, can run out.',
  words: [['Energy resource', 'Something in nature that we use for energy.'], ['Renewable', 'Nature makes more of it in a short time.'], ['Nonrenewable', 'It can run out, because it takes too long to form.'], ['Fossil fuel', 'Coal, oil or natural gas. It formed from living things.'], ['Hydropower', 'Energy from moving water.'], ['Geothermal', 'Energy from the heat inside Earth.']],
  rules: ['Renewable: wind, sunlight, moving water, heat inside Earth, wood and other plants.', 'Nonrenewable: coal, oil, natural gas and uranium.', 'Uranium is a metal in rock. It is not a fossil fuel.', 'The energy in fossil fuels first came from the Sun, through plants and tiny sea life.', 'Burning fuels puts gases into the air. Some of them trap heat.', 'Every source has good and bad effects. Saving energy helps with all of them.'],
  pic: tbl(['Source', 'Good', 'Not so good'], [['coal', 'works day and night', 'smoke, can run out'], ['wind', 'no smoke, does not run out', 'needs windy places'], ['sunlight', 'no smoke, does not run out', 'no energy at night'], ['moving water', 'no smoke, works at night', 'a dam blocks fish']]), cap: 'There is no perfect source. People choose what fits the place.',
  ex: { q: 'A gas field has 900 units of gas. A city uses 60 units each year. How long will it last?', steps: ['Ask how many times 60 goes into 900.', '900 ÷ 60 = 15.', 'After that, the gas is gone, because new gas takes millions of years to form.'], a: '15 years' },
  ex2: { q: 'Test style. An island has steady wind, a lot of clouds and no rivers. Which source should it use, and why?', steps: ['Cross out hydropower, because there are no rivers.', 'Clouds block a lot of sunlight, so solar panels would make less.', 'The wind is steady.'], a: 'Wind, because it is steady there and does not run out.' },
  watch: 'Renewable does not mean "no bad effects". A dam can harm fish, and cutting too many trees harms a forest.',
  tip: 'Ask "Can we get more of it soon?" If the answer is yes, it is renewable.',
  life: 'If you change an old bulb at home for an LED bulb, you get the same light and use much less energy.',
  test: 'When a question has a list of needs, check each place or source against every need, one by one.',
  links: ['protect', 'land', 'energy'],
  quick: [['Name two renewable sources.', 'Sample: wind and sunlight'], ['What did fossil fuels form from?', 'Living things that died long ago'], ['Is uranium a fossil fuel?', 'No'], ['What is hydropower?', 'Energy from moving water'], ['Challenge: Why does a town with solar panels also need batteries?', 'To have energy at night']] };

N.protect = { name: 'Protecting Earth\'s resources',
  big: 'People need water, soil, air, plants and animals. What we do can harm them, but people also find ways to protect them. The best solutions fix the cause of a problem, and tests and data show if they work.',
  words: [['Natural resource', 'Something from nature that people use.'], ['Pollution', 'Harmful things in the air, water or soil.'], ['Runoff', 'Rain that flows over the ground and does not sink in.'], ['Conserve', 'To use less, so that more is left.'], ['Recycle', 'To make something new from used material.'], ['Community', 'The people who live in one place.']],
  rules: ['Find the cause of the problem before you choose a solution.', 'Runoff carries oil, trash and fertilizer into rivers.', 'Plants along a river hold the soil and catch some of what runs off.', 'Take fish, trees or water no faster than nature can bring them back.', 'Reduce first, then reuse, then recycle.', 'Compare the data from before and after to see if the solution works.'],
  pic: tbl(['Problem', 'Cause', 'Solution'], [['muddy creek', 'bare soil on the bank', 'plant grass and trees'], ['fewer fish', 'too many are caught', 'set a limit'], ['too much trash', 'things are used once', 'reuse and recycle'], ['low water in a lake', 'a lot of watering', 'water plants with stored rain']]), cap: 'Each solution goes with the cause, not only with the mess.',
  ex: { q: 'A faucet drips 3 liters in a day. How much water is lost in 30 days?', steps: ['Each day, 3 liters are lost.', 'There are 30 days, so you multiply.', '3 × 30 = 90.'], a: '90 liters' },
  ex2: { q: 'Test style. A town had 48 trash bags in its creek each month. It put up nets, and then it had 12. It also held a clean-up day, and after one week the trash was back. Which idea worked better?', steps: ['With nets, the number went from 48 to 12, and it stayed low.', 'After the clean-up day, the trash came back in one week.', 'The nets stop new trash from getting in.'], a: 'The nets, because the trash stayed low.' },
  watch: 'A solution that costs the most is not always the best one. Look at the goal and at the data.',
  tip: 'Problem, cause, solution, test. Go through these four words for each question.',
  life: 'A rain barrel under a roof catches water that would run off. You can use it for a garden.',
  test: 'If a question gives a goal AND a limit, the right answer must fit both.',
  links: ['spheres', 'eco', 'design', 'fuels'],
  quick: [['What is runoff?', 'Rain that flows over the ground and does not sink in'], ['Which comes first: reduce or recycle?', 'Reduce'], ['A lake grows 200 new fish a year. How many can people take without making the number smaller?', 'No more than 200'], ['Why do plants along a river help?', 'They hold the soil and catch some of the runoff'], ['Challenge: A class cleaned up a beach once, but the trash came back. What did it not fix?', 'The cause of the trash']] };

N.past = { name: 'Fossils and changing places',
  big: 'Fossils are the remains or the marks of living things from long ago. They tell us what lived in a place and what the place was like. Places still change today, and living things move, survive or die out when that happens.',
  words: [['Fossil', 'What is left of a living thing from long ago, or a mark that it made.'], ['Body fossil', 'A part of the living thing, such as a bone or a shell.'], ['Trace fossil', 'A sign of what an animal did, such as a footprint.'], ['Extinct', 'No living ones are left anywhere.'], ['Environment', 'All the living and nonliving things around an animal or a plant.'], ['Trait', 'A feature of a living thing, such as fur color.']],
  rules: ['Ask where living things like the fossil live today. The place was once like that.', 'Lower layers of rock are usually older than higher ones.', 'Compare a fossil with living animals to find out how it moved or what it ate.', 'When a place changes, living things move, survive or die.', 'Some members of a group have traits that help. They live longer and have more young.', 'One animal cannot change its traits because it wants to.'],
  pic: tbl(['Fossil', 'What it tells us'], [['coral or seashell', 'the place was under the sea'], ['fern', 'the place was wet'], ['flat teeth', 'the animal ate plants'], ['footprints far apart', 'the animal was large or was running']]), cap: 'Each fossil is a clue. Several clues together tell a better story.',
  ex: { q: 'A cliff has three layers. Bottom: seashells. Middle: ferns. Top: cactus. How did the place change?', steps: ['Start at the bottom, because it is the oldest.', 'Ask where each living thing lives. Seashells mean sea. Ferns mean wet land. A cactus means a dry place.', 'Put the three places in order, from the bottom to the top.'], a: 'It was a sea, then wet land, then a dry place.' },
  ex2: { q: 'Test style. Mice in a field are light brown or dark brown. Dark lava covers the field. Owls hunt the mice. What will the mice look like after many years?', steps: ['Dark mice are hard to see on dark lava.', 'Owls catch more of the light mice.', 'More dark mice live and have young with dark fur.'], a: 'Most of the mice will be dark brown.' },
  watch: 'The mice did not turn dark. The dark ones had more young, so there are more of them now.',
  tip: 'For layers, read from the bottom up, like the floors of a building that was built long ago.',
  life: 'In parts of Texas, people hike on mountains that were once a reef in a warm sea. You can see fossils in the rock there.',
  test: 'If a question asks what would happen to a living thing, check two things: can it leave, and does it have a trait that helps?',
  links: ['adapt', 'traits', 'eco'],
  quick: [['Is a footprint a body fossil or a trace fossil?', 'A trace fossil'], ['Which layer is usually the oldest?', 'The bottom layer'], ['What does a fossil fish in a desert tell us?', 'There was water there long ago'], ['What are three things that can happen when a place changes?', 'Living things move, survive or die'], ['Challenge: A fossil has long, sharp teeth. What did it most likely eat, and why?', 'Meat, because sharp teeth cut and hold meat']] };

const G = window.OWL_NOTE_GROUPS.S5.groups, put = (name, ids) => { const g = G.find(x => x[0] === name); if (g) g[1].push(...ids); };
put('Matter and energy', ['change']);
put('Force, motion and energy', ['motion', 'kinetic', 'sound']);
put('Earth and space', ['seasons', 'moon', 'plates', 'fuels', 'protect']);
put('Organisms and environments', ['past']);
window.OWL_NOTE_FREE.S5.push('sound', 'seasons');
})();
