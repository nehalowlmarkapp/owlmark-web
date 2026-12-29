/* Grade 3 science: topics from the shared pool (s3-pool.js), their lessons, and the weekly plan of each state that
   teaches its own list (2026-12-29). home: 'POOL' means that a topic is not on the national list. Each state's list is in
   state-sci.js (SCI_OWN), and app.js (topicsOf) reads it.
   Sources for the lists: Texas, 19 TAC 112.5 (science, grade 3, adopted 2021). */
{
window.OWL_TOPICS.S3.push(...[
  { id: 'sky', name: 'The Sun, the Moon and the planets', codes: ['OWL3.SKY'] },
  { id: 'soil', name: 'Rocks and soil', codes: ['OWL3.SOIL'] },
  { id: 'land', name: 'How the land changes', codes: ['OWL3.LAND'] },
  { id: 'res', name: 'Natural resources', codes: ['OWL3.RES'] },
  { id: 'food', name: 'Food chains', codes: ['OWL3.FOOD'] },
  { id: 'parts', name: 'Body parts that help', codes: ['OWL3.PARTS'] },
  { id: 'mix', name: 'Mixing things together', codes: ['OWL3.MIX'] },
  { id: 'year', name: 'Living things through the year', codes: ['OWL3.YEAR'] }
].map(t => ({ ...t, home: 'POOL' })));
const L = o => ({ ...o, txt: true });
Object.assign(window.OWL_LESSONS.S3, {
  sky: L({ emoji: '🪐', hook: 'You live on a big ball that spins in space. Let us find out where it goes!',
    pic: ['Earth spins: day and night, 24 hours', 'Earth goes around the Sun: one year, 365 days', 'the Moon goes around Earth: about a month', 'Mercury, Venus, Earth, Mars', 'Jupiter, Saturn, Uranus, Neptune'], cap: 'The Sun is in the middle. Eight planets go around it.',
    steps: ['Find out who goes around what. Planets go around the Sun. The Moon goes around Earth.', 'For day and night, think of Earth spinning.', 'For the order of the planets, use the last two lines of the card. Mercury is the closest.', 'If there is a table, check each clue one at a time.'],
    watch: [{ q: 'Which planet comes right after Earth when you go away from the Sun?', steps: ['Say the order: Mercury, Venus, Earth.', 'The next one on the card is Mars.'], a: 'Mars', careful: 'Do not start at the wrong end. Mercury is the closest to the Sun, and Neptune is the farthest.' }],
    ex: { q: 'It is day where you live. What is it like on the other side of Earth?', a: 'It is night there.', why: 'Your side of Earth faces the Sun.\nThe other side faces away from the Sun.\nWhy? The Sun can light only one side of Earth at a time.' }, wrong: ['It is day there too.', 'It is always winter there.', 'There is no other side.'],
    tip: 'Make up a silly sentence for the order of the planets: "My Very Eager Monkey Just Served Us Noodles."' }),
  soil: L({ emoji: '🌱', hook: 'Pick up a handful of soil. You are holding tiny rocks, old leaves and maybe a worm!',
    pic: ['sand: big bits, water runs through fast', 'clay: tiny bits, holds a lot of water', 'humus: rotted plants and animals, dark, feeds plants', 'loam: a mix of all three, good for gardens', 'layers: topsoil, lighter soil, solid rock'], cap: 'Soil is made of bits of rock and bits of things that were once alive.',
    steps: ['Look at the color and the size of the bits.', 'Match them to the card. Big bits are sand, tiny bits are clay, and dark bits are humus.', 'Ask what happens to water. Does it run through, or does it stay?', 'Think about what the plant needs, and choose the soil.'],
    watch: [{ q: 'Water stays on top of the soil for a long time after it rains. Is it sand or clay?', steps: ['Water runs through sand fast, because the gaps are big.', 'In clay, the bits are tiny and close together, so water moves slowly.'], a: 'It is most likely clay.', careful: 'Soil is not just dirt. It takes hundreds of years to make 1 inch of new soil.' }],
    ex: { q: 'Why do gardeners mix old leaves and food scraps into the soil?', a: 'They rot and become humus, which feeds plants.', why: 'Worms and other tiny living things break down the scraps.\nThis makes dark humus.\nWhy? Humus gives plants what they need and holds water.' }, wrong: ['They turn into sand.', 'They keep the sun away from the worms.', 'They make the soil lighter in color.'],
    tip: 'Shake some soil in a jar of water and wait for a day. The sand sinks first, and you will see layers.' }),
  land: L({ emoji: '🌋', hook: 'The ground under your feet looks like it never changes. But some days it changes in seconds!',
    pic: ['fast: earthquake, volcano, landslide, flood', 'slow: wind, rivers, waves, ice', 'earthquake: the ground shakes', 'volcano: melted rock, ash and gas come out', 'landslide: rock and soil slide down a hill'], cap: 'Some changes take seconds. Others take millions of years.',
    steps: ['Ask how long the change took. Was it minutes, or was it many years?', 'If it was fast, use the first line of the card.', 'If it was slow, look for wind, water, waves or ice.', 'Look for clues, such as cracks, mud, ash or a deep canyon.'],
    watch: [{ q: 'After a week of rain, mud and rocks cover the road at the bottom of a hill. What happened?', steps: ['It happened fast, so it was not wind or a river that took years.', 'The rain made the soil heavy and wet.', 'The soil and rocks came down the hill.'], a: 'It was a landslide.', careful: 'A flood and a landslide can both come after rain. In a landslide, the hill itself comes down.' }],
    ex: { q: 'A river has cut a canyon that is very deep. Is this a fast change or a slow change?', a: 'A slow change', why: 'The river takes away a little bit of rock each day.\nA deep canyon needs thousands or millions of years.\nWhy? Small changes add up over a long time.' }, wrong: ['A fast change', 'It is not a change.', 'It took one day.'],
    tip: 'Make a hill out of wet sand and tap the table. Then pour some water on it. Which one changes your hill more?' }),
  res: L({ emoji: '♻️', hook: 'Every single thing in your room began as something from nature. Yes, even your toys!',
    pic: ['natural resources: water, trees, soil, metal, oil, sunlight', 'can come back soon: trees, sunlight, wind', 'takes millions of years: oil, coal', 'reduce: use less', 'reuse: use again; recycle: make into new things'], cap: 'Reduce, reuse, recycle.',
    steps: ['Ask what the thing is made of. Then ask where that came from in nature.', 'Ask if the resource can come back soon. Look at the second and third lines of the card.', 'To save it, choose one of the three words: reduce, reuse or recycle.', 'If there is a table of trash, look for the biggest number first.'],
    watch: [{ q: 'You use an old T-shirt to clean your bike. Is this reduce, reuse or recycle?', steps: ['The shirt was not made into a new thing in a factory.', 'You use it again for a new job.'], a: 'It is reuse.', careful: 'Recycle means that the thing is broken down and made into something new.' }],
    ex: { q: 'Which natural resource is a window made from?', a: 'Sand', why: 'A window is made of glass.\nGlass is made when sand gets very, very hot and melts.\nWhy? Things that people make begin with something from nature.' }, wrong: ['Wood', 'Cotton', 'Oil'],
    tip: 'Pick one thing to save this week, such as water. Turn off the water while you brush your teeth.' }),
  food: L({ emoji: '🦊', hook: 'What did your lunch have for lunch? That question is a food chain!',
    pic: ['producer: a plant that makes its own food', 'consumer: an animal that eats plants or animals', 'predator: the hunter; prey: the hunted', 'the energy begins with the Sun', 'Sun, grass, rabbit, fox'], cap: 'Each living thing passes energy to the next one.',
    steps: ['Find the plant. The food chain starts with it.', 'Ask who eats the plant. Then ask who eats that animal.', 'If one animal goes away, ask two questions. Who loses its food? Who is not eaten any more?', 'Go back to the start to find the energy. It comes from the Sun.'],
    watch: [{ q: 'Corn, mouse, snake. People take away the snakes. What happens to the mice?', steps: ['The snakes ate the mice.', 'Now nothing in this food chain eats them.'], a: 'There will be more mice.', careful: 'Do not stop there. More mice eat more corn, so the corn changes too.' }],
    ex: { q: 'Grass, deer, mountain lion. Which one is the producer?', a: 'The grass', why: 'The grass makes its own food with sunlight.\nThe deer and the mountain lion must eat.\nWhy? A producer makes food, and a consumer eats it.' }, wrong: ['The deer', 'The mountain lion', 'None of them'],
    tip: 'Draw a food chain that ends with you. How many steps does it take to get back to the Sun?' }),
  parts: L({ emoji: '🦆', hook: 'A duck has paddles, a woodpecker has a drill, and a cactus has a water tank!',
    pic: ['feet: webbed for swimming, claws for climbing', 'beaks: long for nectar, thick for seeds, hooked for meat', 'fur and fat: keep heat in', 'plants: roots take in water, leaves catch light, spines protect', 'colors: help to hide'], cap: 'Each part has a job. The part fits the place where the living thing lives.',
    steps: ['Look at the part. What is its shape?', 'Think of a tool that has the same shape, such as a paddle, a hook or a straw.', 'Ask where the living thing lives, and what is hard there. Is it cold, dry or dark?', 'Tell how the part helps with that problem.'],
    watch: [{ q: 'An owl has very large eyes. How do they help it?', steps: ['Owls hunt at night, when there is little light.', 'Large eyes let in more light.'], a: 'They help it to see its prey in the dark.', careful: 'An animal does not choose its body parts. It is born with them.' }],
    ex: { q: 'A mole has short, wide front feet with strong claws. What are they good for?', a: 'Digging', why: 'The feet look like small shovels.\nA mole lives in tunnels under the ground.\nWhy? The shape of a body part fits its job.' }, wrong: ['Swimming fast', 'Catching light', 'Flying'],
    tip: 'Next time you see a bird, look at its beak first. It will tell you what the bird eats.' }),
  mix: L({ emoji: '🥣', hook: 'You make mixtures all the time. A salad, trail mix and lemonade are all mixtures!',
    pic: ['mixture: things put together that stay what they are', 'dissolve: break into bits too small to see', 'magnet: pulls out iron', 'strainer or filter: catches big bits', 'let the water dry up: the salt or sugar stays'], cap: 'Use what is different about the parts to take a mixture apart.',
    steps: ['Name the things in the mixture.', 'Ask how they are different. Does one stick to a magnet? Is one bigger? Does one dissolve?', 'Pick the way that uses the difference. The last three lines of the card can help you.', 'If something dissolves, remember that it is still there.'],
    watch: [{ q: 'How can you get small stones out of a cup of sugar?', steps: ['Stones are bigger than sugar.', 'A strainer lets the sugar fall through and keeps the stones.'], a: 'Use a strainer.', careful: 'A strainer does not work for sugar in water. Those bits are too small.' }],
    ex: { q: 'A cup of water is 200 grams. You stir in 15 grams of salt. How much does it weigh now?', a: '215 grams', why: 'The salt is still in the water, even if you cannot see it.\n200 + 15 = 215.\nWhy? Nothing left the cup.' }, wrong: ['200 grams', '185 grams', '15 grams'],
    tip: 'Put a drop of salt water on a dark plate and let it dry in the sun. You will see tiny salt crystals.' }),
  year: L({ emoji: '🍂', hook: 'You put on a coat when it gets cold. What does a bear do? What does a tree do?',
    pic: ['migrate: move to another place', 'hibernate: sleep deeply through the winter', 'store food: hide it in the fall', 'plants rest: drop leaves, wait for spring or rain', 'flood: too much water; drought: too little water'], cap: 'Living things have many ways to get through hard times.',
    steps: ['Ask what the problem is. Is it cold, is there little food, or is there too much or too little water?', 'Look at what the living thing does. Does it move, sleep, store or rest?', 'Match it to a word on the card.', 'Ask which animals cannot move away. They have the most trouble.'],
    watch: [{ q: 'A bear eats and eats in the fall. Then it sleeps in a den. How does eating so much help it?', steps: ['The bear gets fat in the fall.', 'It does not eat while it sleeps in the winter.', 'Its body uses the fat for energy.'], a: 'The fat gives it energy in the winter.', careful: 'Not all animals hibernate. Many birds fly away, and deer stay awake all winter.' }],
    ex: { q: 'Geese fly south in the fall and come back in the spring. What is this called?', a: 'Migration', why: 'The geese move to a warmer place.\nThey come back when it is warm in the north.\nWhy? To migrate is to move when the seasons change.' }, wrong: ['Hibernation', 'A drought', 'Storing food'],
    tip: 'Look outside each month. Which birds, insects and flowers do you see? Which ones are gone?' })
});
const P = window.OWL_PLANS;
if (P && P.build) P['S3~TX'] = P.build([
  ['Thinking like a scientist', ['inquiry'], 1], ['Measuring and comparing matter', ['matter'], 2], ['Water changes state', ['water'], 2], ['Mixing things together', ['mix'], 2], ['Pushes, pulls and motion', ['forces', 'motion'], 3],
  ['Magnets and gravity', ['magnets', 'gravity'], 2], ['Forms of energy', ['energy'], 2], ['The Sun, the Moon and the planets', ['sky'], 2], ['Weather', ['weather'], 2], ['Rocks and soil', ['soil'], 2], ['How the land changes', ['land'], 2],
  ['Natural resources', ['res'], 2], ['Food chains', ['food'], 2], ['Living things through the year', ['year'], 2], ['Fossils and life long ago', ['fossils'], 1], ['Body parts that help', ['parts'], 2], ['Life cycles', ['lifecycle'], 2]
]);
}
