/* Grade 4 science: more topics from the shared pool (s4-pool2.js) and their lessons (2026-12-29). home: 'POOL' means that a topic
   is not on the national list. Each state's list is in state-sci.js (SCI_OWN). */
{
window.OWL_TOPICS.S4.push(...[
  { id: 'machines', name: 'Simple machines', codes: ['OWL4.MACHINE'] },
  { id: 'lightrays', name: 'How light bends and bounces', codes: ['OWL4.RAYS'] },
  { id: 'planets', name: 'The planets', codes: ['OWL4.PLANETS'] },
  { id: 'ocean', name: 'The ocean and tides', codes: ['OWL4.OCEAN'] },
  { id: 'body', name: 'Systems of the human body', codes: ['OWL4.BODY'] },
  { id: 'impact', name: 'People and nature', codes: ['OWL4.IMPACT'] },
  { id: 'spheres', name: 'Earth\'s systems', codes: ['OWL4.SYSTEMS'] }
].map(t => ({ ...t, home: 'POOL' })));
const L = o => ({ ...o, txt: true });
Object.assign(window.OWL_LESSONS.S4, {
  machines: L({ emoji: '⚙️', hook: 'People moved stones as heavy as trucks long before there were engines. What did they use?',
    pic: ['lever: a bar on a fulcrum (seesaw, crowbar)', 'inclined plane: a slope (ramp)', 'pulley: a wheel with a rope (flagpole)', 'wheel and axle: a wheel on a rod (doorknob)', 'wedge: splits (ax); screw: a slope around a post'], cap: 'Less force means a longer distance. That is the trade.',
    steps: ['Find the shape of the machine on the card.', 'Ask what it changes: the size of the force, the direction of the force, or both.', 'If the force gets smaller, the distance gets longer.', 'Look for a pattern in the numbers. Twice the distance often means half of the force.'],
    watch: [{ q: 'You need 80 newtons to lift a crate straight up 1 meter. With a ramp that is 4 meters long, how much force do you need if there is no friction?', steps: ['The ramp is 4 times as long as the height.', 'So the force is 4 times smaller: 80 ÷ 4 = 20.'], a: '20 newtons', careful: 'A real ramp has friction, so you would need a little more.' }],
    ex: { q: 'What does a single pulley at the top of a flagpole change?', a: 'The direction of the pull', why: 'You pull the rope down, and the flag goes up.\nThe flag still weighs the same.\nWhy? One fixed pulley turns the pull around but does not make it smaller.' }, wrong: ['The weight of the flag', 'The height of the pole', 'The color of the rope'],
    tip: 'Open a door with one finger near the hinges, and then far from the hinges. Which one is easier? A door is a lever.' }),
  lightrays: L({ emoji: '🌈', hook: 'Put a pencil into a glass of water and look from the side. Who broke your pencil?',
    pic: ['reflection: light bounces off (mirror)', 'refraction: light bends (water, lens, prism)', 'absorption: light is taken in and turns into heat', 'transparent: clear; translucent: blurry', 'opaque: no light gets through, so there is a shadow'], cap: 'Light goes straight until it hits something.',
    steps: ['Ask what the light hits.', 'Does it bounce off, bend, go through or get taken in? Use the first three lines of the card.', 'For a mirror, the light leaves at the same slant on the other side.', 'For color, ask which color bounces off and gets to your eye.'],
    watch: [{ q: 'Why does a green leaf look green?', steps: ['White light has many colors in it.', 'The leaf takes in most of the other colors.', 'Green light bounces off and gets to your eyes.'], a: 'It reflects green light.', careful: 'The leaf does not make light. In a dark room you cannot see any color.' }],
    ex: { q: 'Which word describes a window that is covered with frost?', a: 'Translucent', why: 'Some light gets through the frost.\nBut you cannot see clearly.\nWhy? Translucent things let light in and make everything look blurry.' }, wrong: ['Opaque', 'Transparent', 'Reflective'],
    tip: 'Stand with your back to the Sun and spray water from a hose. You can make your own rainbow.' }),
  planets: L({ emoji: '🪐', hook: 'On one planet, a day lasts only 10 hours. On another one, a day is longer than a year!',
    pic: ['rocky and small: Mercury, Venus, Earth, Mars', 'giants: Jupiter, Saturn, Uranus, Neptune', 'day: the time to spin around once', 'year: the time to go around the Sun once', 'farther from the Sun: longer year, less sunlight'], cap: 'The planets on the card are in order, starting at the Sun.',
    steps: ['Find the planet on the card. Is it small and rocky, or is it a giant?', 'Ask if the question is about a day (spin) or a year (path around the Sun).', 'Use the distance. Farther away means a longer year.', 'For the temperature, also ask if the planet has thick air that keeps the heat in.'],
    watch: [{ q: 'Mars is farther from the Sun than Earth. Is a year on Mars longer or shorter than a year on Earth?', steps: ['Mars is farther away, so its path is longer.', 'It also moves more slowly.', 'The last line of the card says that farther away means a longer year.'], a: 'Longer. It takes 687 days.', careful: 'Do not mix up a day and a year. A day on Mars is almost the same as a day on Earth.' }],
    ex: { q: 'Venus takes about 243 Earth days to spin once and about 225 Earth days to go around the Sun. What is special about it?', a: 'One spin takes longer than its year.', why: 'One spin takes 243 days.\nOne trip around the Sun takes 225 days.\nWhy? 243 is more than 225, so the spin takes longer.' }, wrong: ['Its year is longer than one spin.', 'It does not spin.', 'It does not go around the Sun.'],
    tip: 'Use this sentence for the order: "My Very Eager Monkey Just Served Us Noodles."' }),
  ocean: L({ emoji: '🌊', hook: 'You build a sand castle, go to lunch, and come back. The castle is under water! What happened?',
    pic: ['tides: the Moon\'s gravity; most coasts have 2 high and 2 low a day', 'waves: made mostly by wind', 'currents: water that flows like a river in the ocean', 'zones: sunlight, twilight, midnight', 'deeper: darker, colder, more pressure'], cap: 'Tides go up and down. Waves roll in. Currents travel far.',
    steps: ['Ask what kind of movement it is. Is it a tide, a wave or a current?', 'For tides, look for the pattern of high and low. It is a little more than 6 hours from high to low.', 'For living things, ask how deep it is and how much light there is.', 'For salt, remember that it stays when water evaporates.'],
    watch: [{ q: 'High tide is at 9:00 in the morning. When is the next low tide, more or less?', steps: ['It is a little more than 6 hours from high tide to low tide.', 'Count 6 hours from 9:00: it is 3:00 in the afternoon.'], a: 'A little after 3:00 in the afternoon', careful: 'Do not say that the wind makes the tides. Wind makes waves.' }],
    ex: { q: 'Why are there no plants on the floor of the deep ocean?', a: 'There is no sunlight.', why: 'Plants need light to make food.\nThe water above blocks all of the light.\nWhy? In the midnight zone it is always dark.' }, wrong: ['There is no water.', 'It is too windy.', 'There is too much air.'],
    tip: 'Look up a tide table for a beach that you know. Find the high tides and see how they change each day.' }),
  body: L({ emoji: '🫀', hook: 'You bite into an apple. Your teeth, stomach, blood, nerves and muscles are all at work at once.',
    pic: ['heart and blood: carry oxygen and nutrients', 'lungs: take in oxygen, let out carbon dioxide', 'stomach and intestines: break down food', 'brain and nerves: send and get messages', 'bones and muscles: hold you up and move you'], cap: 'A system is a team of parts with one job.',
    steps: ['Find the job in the question. Is it moving, breathing, carrying, digesting or thinking?', 'Match the job to a line on the card.', 'Ask which other system helps. Most jobs need two or more.', 'If there is data, compare the body at rest with the body at work.'],
    watch: [{ q: 'You run a race. Why does your heart beat faster AND why do you breathe faster?', steps: ['Your muscles need more oxygen.', 'Your lungs take in more air to get it.', 'Your heart pumps faster to carry it to your muscles.'], a: 'Both bring more oxygen to your muscles.', careful: 'The systems do not work alone. If the question asks why, name both parts of the team.' }],
    ex: { q: 'Which organ takes in most of the nutrients from your food?', a: 'The small intestine', why: 'The stomach mixes and breaks down the food.\nThen the food goes to the small intestine.\nWhy? Its walls pass the nutrients into the blood.' }, wrong: ['The stomach', 'The large intestine', 'The lungs'],
    tip: 'Chew a plain cracker for one minute. It gets sweet, because your saliva breaks down the starch.' }),
  impact: L({ emoji: '🏞️', hook: 'A river that was once too dirty for fish is now full of them. People did that!',
    pic: ['harm: pollution, waste, taking too much', 'invasive species: new to a place and does damage', 'help: plant, clean up, protect, repair', 'save resources: reduce, reuse, recycle', 'check the plan: measure before and after'], cap: 'People can harm nature, and people can help it.',
    steps: ['Find what people did.', 'Ask what it changed: air, water, soil, plants or animals.', 'For a solution, ask if it fits the cause of the problem.', 'Look for evidence, such as numbers from before and after.'],
    watch: [{ q: 'A stream is muddy after each rain, because soil washes in from a bare hill. Which solution fits the cause?', steps: ['The cause is the bare hill.', 'Plants hold soil with their roots.'], a: 'Plant grass and trees on the hill.', careful: 'A sign that says "Keep the stream clean" does not stop the soil. A solution has to fit the cause.' }],
    ex: { q: 'A town counted 12 turtles before it cleaned a pond and 30 turtles two years later. What do the numbers support?', a: 'The cleanup helped the turtles.', why: 'The number went up from 12 to 30.\nIt went up after the pond was cleaned.\nWhy? Data from before and after is evidence.' }, wrong: ['The cleanup harmed the turtles.', 'Turtles do not need water.', 'The pond has less water now.'],
    tip: 'Walk around your block with an adult and make two lists: "people harm" and "people help".' }),
  spheres: L({ emoji: '🌎', hook: 'A raindrop falls through the air, runs over a rock and is taken in by a root. It just visited four systems!',
    pic: ['geosphere: rock, sand, soil', 'hydrosphere: oceans, rivers, ice, groundwater', 'atmosphere: air, wind, clouds', 'biosphere: all living things', 'about 97 of 100 parts of water are ocean; most of the rest is ice'], cap: 'geo = Earth, hydro = water, atmos = air, bio = life',
    steps: ['Name each thing in the question.', 'Put each one into a system. The word parts under the card can help.', 'Find out which system starts the change.', 'Follow the change. Which system is next?'],
    watch: [{ q: 'Wind makes waves, and the waves wear away a beach. Which systems are at work, and in which order?', steps: ['Wind is moving air: atmosphere.', 'Waves are water: hydrosphere.', 'A beach is sand: geosphere.'], a: 'Atmosphere, hydrosphere, geosphere', careful: 'Read the order in the story. The wind comes first.' }],
    ex: { q: 'A beaver builds a dam, and a pond forms. Which system changed which?', a: 'The biosphere changed the hydrosphere.', why: 'A beaver is a living thing.\nA pond is water.\nWhy? The living thing caused the change in the water.' }, wrong: ['The atmosphere changed the geosphere.', 'The hydrosphere changed the atmosphere.', 'The geosphere changed the biosphere.'],
    tip: 'Look out of a window and find one thing from each system.' })
});
}
