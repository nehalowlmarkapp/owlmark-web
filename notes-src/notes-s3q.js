/* ===== Owl Notes: grade 3 science, topics from the shared state pool, part 2 (2026-12-29) =====
   Keys match the topics in public/items/s3-pool2-topics.js. The sources for the facts are listed at the top of
   public/items/s3-pool2.js (USGS, EPA, EIA, NIAMS, Nemours KidsHealth, Science Trek and others). All examples and wording are
   Owlmark's own. Numbers in example tables are made up. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S3;

N.sound = { name: 'Sound',
  big: 'Every sound begins with something that shakes back and forth very fast. This shaking is called a vibration. The vibration moves through the air, or through water or a solid, until it gets to your ear. Then you hear the sound.',
  words: [['Vibration', 'Fast shaking, back and forth.'], ['Pitch', 'How high or low a sound is.'], ['Volume', 'How loud or soft a sound is.'], ['Echo', 'A sound that bounces back to you.'], ['Energy', 'What makes things move, shine, heat up or make a sound.']],
  rules: ['If nothing vibrates, there is no sound.', 'Fast vibrations make a high pitch. Slow vibrations make a low pitch.', 'More energy makes a louder sound. A harder hit on a drum is louder.', 'Short, thin and tight strings make higher sounds than long, thick and loose ones.', 'Sound can go through solids, liquids and gases. It cannot go through empty space.', 'A big, hard wall can send a sound back to you as an echo.'],
  pic: tbl(['Sound', 'How it vibrates', 'Pitch'], [['whistle', 'very fast', 'high'], ['small bell', 'fast', 'high'], ['big drum', 'slowly', 'low'], ['truck engine', 'slowly', 'low']]), cap: 'Pitch depends on how fast the thing vibrates.',
  ex: { q: 'You pluck a guitar string softly, and then you pluck the same string hard. What changes, and what stays the same?', steps: ['A hard pluck gives the string more energy, so the sound is louder.', 'The string has the same length and is just as tight.', 'So it vibrates just as fast, and the pitch stays the same.'], a: 'The volume changes, and the pitch stays the same.' },
  ex2: { q: 'Test style. String A vibrates 300 times in one second, and String B vibrates 150 times. Which one sounds higher, and how do you know?', steps: ['Compare the numbers: 300 is more than 150.', 'Faster vibrations make a higher pitch.'], a: 'String A sounds higher, because it vibrates faster.' },
  watch: 'High and loud do not mean the same thing. A mouse makes a high sound that is very soft.',
  tip: 'For pitch, ask "How fast?" For volume, ask "How hard?"',
  life: 'When you speak, two small folds in your throat vibrate. Put your fingers on your neck and hum to feel them.',
  test: 'If a question says "high" or "low", look for how fast it vibrates. If it says "loud" or "soft", look for the energy.',
  links: ['energy', 'senses'],
  quick: [['What makes every sound?', 'Something that vibrates'], ['A faster vibration makes what kind of pitch?', 'A high pitch'], ['Can sound go through water?', 'Yes'], ['What is an echo?', 'A sound that bounces back'], ['Challenge: Why is it silent on the Moon?', 'There is no air there to carry the sound']] };

N.senses = { name: 'How living things sense and respond',
  big: 'You notice what happens around you all day long. Your eyes, ears, nose, tongue and skin tell your brain about it. Then you do something. Animals do this too, and even plants respond, although they are much slower.',
  words: [['Sense', 'To notice something, such as light, sound or heat.'], ['Respond', 'To do something because of what you sensed.'], ['Response', 'The thing that you do.'], ['Brain', 'The part of your body that gets messages and decides what to do.'], ['Survive', 'To stay alive.']],
  rules: ['First something happens. Then a living thing senses it. Then it responds.', 'Your five senses are sight, hearing, smell, taste and touch.', 'In animals, the brain gets the message and tells the body what to do.', 'Most responses help a living thing to find food, stay safe or stay warm or cool.', 'Plants have no brain, but they grow toward light, and their roots grow toward water.', 'Some animals have a sense that is much better than yours. Dogs smell far more than you do.'],
  pic: tbl(['What happens', 'Who senses it', 'Response'], [['a loud noise', 'a rabbit', 'it runs into its hole'], ['light from one side', 'a bean plant', 'it bends to the light'], ['cold wind', 'you', 'you put on a coat'], ['the smell of food', 'a dog', 'it runs to its bowl']]), cap: 'Read each row from left to right.',
  ex: { q: 'A snail feels a dry leaf touch it. It pulls into its shell. What did it sense, what is the response, and how does it help?', steps: ['The snail sensed a touch.', 'The response is what it did: it pulled into its shell.', 'The shell is hard, so the snail is safe inside.'], a: 'It sensed a touch and pulled into its shell to stay safe.' },
  ex2: { q: 'Test style. Eight worms are in the middle of a box. One side is dark, and one side is light. After ten minutes, 7 worms are on the dark side. What can you say?', steps: ['Only 1 of the 8 worms is on the light side.', 'So most of the worms moved to the dark.', 'That is a response to light.'], a: 'Worms sense light and move away from it.' },
  watch: 'What an animal looks like is not a response. "The cat has long hair" does not tell you what the cat did.',
  tip: 'Say it as one sentence: "Because of ___, it ___."',
  life: 'When the sun is very bright, you close your eyes a little before you even think about it. That is a fast response.',
  test: 'Find the thing that happened FIRST. The response always comes after it.',
  links: ['parts', 'survive'],
  quick: [['Which sense do you use to hear?', 'Hearing, with your ears'], ['A plant bends to a window. What is it responding to?', 'Light'], ['What gets the messages from your eyes?', 'Your brain'], ['Why does a deer run when it smells a wolf?', 'To stay safe'], ['Challenge: How do bats find insects in the dark?', 'They make sounds and listen for the echo']] };

N.wcycle = { name: 'The water cycle',
  big: 'The water that you drink today is very old. It has been in the sea, in clouds and in rivers many times. The Sun warms the water, and some of it goes up into the air. Then it cools, falls down again and flows back.',
  words: [['Evaporate', 'To change from a liquid to a gas.'], ['Water vapor', 'Water as a gas. You cannot see it.'], ['Condense', 'To change from a gas to a liquid.'], ['Precipitation', 'Rain, snow, sleet or hail.'], ['Cycle', 'Something that goes around and starts again.']],
  rules: ['The Sun gives the heat that makes water evaporate.', 'High in the sky it is cold, so water vapor condenses into tiny drops. Many drops make a cloud.', 'When the drops get big and heavy, they fall as rain. If it is cold, they fall as snow.', 'Water flows down to streams, rivers, lakes and the sea. Some of it sinks into the ground.', 'Dirt and salt stay behind when water evaporates.', 'No new water is made. The same water goes around again.'],
  pic: tbl(['Step', 'What happens', 'You can see it when'], [['1', 'water evaporates', 'a puddle dries up'], ['2', 'vapor condenses', 'a cloud forms'], ['3', 'water falls', 'it rains or snows'], ['4', 'water flows away', 'a stream runs down a hill']]), cap: 'After step 4, it all starts again with step 1.',
  ex: { q: 'You leave a glass with 100 mL of water on a sunny window sill. Two days later there are 70 mL. Nobody drank from it. What happened?', steps: ['Find how much is gone: 100 − 70 = 30 mL.', 'The Sun warmed the water.', 'Some of the water turned into a gas and went into the air.'], a: '30 mL of the water evaporated.' },
  ex2: { q: 'Test style. In the morning there is dew on the grass, but it did not rain in the night. Where did the water come from?', steps: ['The air has water vapor in it.', 'At night the grass gets cool.', 'The vapor touches the cool grass and condenses into drops.'], a: 'It came from water vapor in the air.' },
  watch: 'The white cloud over a hot soup is not vapor. It is tiny drops of water. You cannot see vapor.',
  tip: 'Warm goes up. Cold comes down.',
  life: 'You help the water cycle when you hang up a wet towel. The water in it goes into the air.',
  test: 'If a question asks for the next step, find where the water is now. Then move one row down in the table.',
  links: ['water', 'weather'],
  quick: [['What makes a puddle dry up?', 'Heat from the Sun'], ['What is a cloud made of?', 'Tiny drops of water or bits of ice'], ['Name two kinds of precipitation.', 'Sample: rain and snow'], ['Where does a river take the water?', 'To a lake or to the sea'], ['Challenge: The sea is salty. Why is rain not salty?', 'Only the water evaporates, and the salt stays in the sea']] };

N.machines = { name: 'Simple machines',
  big: 'You do not need an engine to do heavy work. For a very long time, people have used simple machines. There are six of them. Each one makes a job easier, because you need less force or can push and pull in a better way.',
  words: [['Force', 'A push or a pull.'], ['Lever', 'A bar that turns on a point.'], ['Ramp', 'A flat surface with one high end.'], ['Pulley', 'A wheel with a rope.'], ['Wedge', 'A thing with a thin edge that splits other things.'], ['Screw', 'A ramp that goes around a post.']],
  rules: ['The six simple machines are the lever, the ramp, the wheel and axle, the pulley, the wedge and the screw.', 'A longer ramp needs less force, but you have to push over a longer distance.', 'On a lever, push far from the point where it turns. That is easier.', 'One pulley changes the direction. You pull down, and the load goes up.', 'Many tools have two or more simple machines in them.', 'A simple machine does not need a battery. You give it the energy.'],
  pic: tbl(['Simple machine', 'At home', 'At a playground or outside'], [['lever', 'bottle opener', 'seesaw'], ['ramp', 'ramp for a pet', 'slide'], ['wheel and axle', 'doorknob', 'wagon'], ['pulley', 'window blind', 'flagpole'], ['wedge', 'knife', 'ax'], ['screw', 'jar lid', 'screw in a bench']]), cap: 'Can you find one more example for each row?',
  ex: { q: 'Two ramps go up to the same porch. Ramp A is 2 meters long, and Ramp B is 5 meters long. Which one is easier for a wagon, and what is the price?', steps: ['Both ramps go up to the same height.', 'Ramp B is longer, so it is not as steep. You need less force.', 'But you have to pull the wagon 5 meters and not 2.'], a: 'Ramp B is easier, but the way is longer.' },
  ex2: { q: 'Test style. A child cannot lift a rock. The child puts a board over a log, slides one end under the rock and pushes down on the other end. Which simple machine is this, and where is the point on which it turns?', steps: ['A board is a bar.', 'It turns where it lies on the log.', 'A bar that turns on a point is a lever.'], a: 'It is a lever, and it turns on the log.' },
  watch: 'A simple machine does not do the work for you. You still push or pull, but it is easier.',
  tip: 'Think of the shape: bar, slope, wheel, rope, thin edge, spiral.',
  life: 'Your front teeth are wedges. They split an apple when you bite it.',
  test: 'If you see a picture of a tool, ask how a person uses it. A hammer that pulls out a nail works as a lever.',
  links: ['forces', 'motion'],
  quick: [['Which simple machine is a slide?', 'A ramp'], ['What does an ax do?', 'It splits wood, because it is a wedge'], ['Which simple machine lifts a flag?', 'A pulley'], ['Does a lever need a battery?', 'No'], ['Challenge: Name two simple machines in a wheelbarrow.', 'A lever and a wheel and axle']] };

N.circuits = { name: 'Circuits',
  big: 'Electricity can turn on a light, a fan or a toy, but only if it has a path. The path must go from the battery to the light and all the way back. This closed path is called a circuit. If you open the path, everything stops.',
  words: [['Electricity', 'A kind of energy that can move through wires.'], ['Circuit', 'A closed path for electricity.'], ['Battery', 'A part that gives electrical energy.'], ['Switch', 'A part that opens and closes the path.'], ['Conductor', 'A thing that lets electricity through, such as metal.'], ['Insulator', 'A thing that does not let it through, such as plastic.']],
  rules: ['A circuit needs a battery, wires and something to turn on.', 'The path must be closed. A gap stops the electricity.', 'A switch makes a gap when it is off and closes the gap when it is on.', 'Metals are conductors. Plastic, rubber and wood are insulators.', 'A lamp changes electrical energy into light and heat. A fan changes it into motion.', 'Stay safe: keep water away from plugs, and never put anything into a wall outlet.'],
  pic: tbl(['Circuit', 'Is there a gap?', 'Bulb'], [['all parts touch', 'no', 'shines'], ['one wire is cut', 'yes', 'dark'], ['switch is off', 'yes', 'dark'], ['a steel key in the gap', 'no', 'shines'], ['a straw in the gap', 'yes, plastic stops it', 'dark']]), cap: 'An insulator in the path works like a gap.',
  ex: { q: 'A toy robot does not move. The battery is new. What else could be wrong?', steps: ['The robot needs a closed path.', 'Look for a gap. Is the switch off? Does the battery touch both ends?', 'Look for a wire that is cut or loose.'], a: 'There may be a gap: the switch is off, a wire is loose, or the battery does not touch.' },
  ex2: { q: 'Test style. With one battery, a bulb is dim. With two batteries, it is brighter. What will most likely happen with three batteries?', steps: ['Find the pattern: more batteries give more energy.', 'More energy makes the bulb brighter.'], a: 'The bulb will be brighter still.' },
  watch: 'One wire from the battery to the bulb is not enough. The electricity also has to get back.',
  tip: 'A circuit is like a circle. If the circle has a hole, nothing goes around.',
  life: 'When you press a doorbell, you close a circuit. When you let go, you open it, and the bell stops.',
  test: 'In a picture, put your finger on the battery and go around the path. If you must lift your finger, there is a gap.',
  links: ['energy', 'magnets'],
  quick: [['What does a battery give?', 'Electrical energy'], ['Is a penny a conductor?', 'Yes, it is made of metal'], ['What does a switch do when it is off?', 'It makes a gap'], ['Why is there plastic on a wire?', 'To keep people safe'], ['Challenge: How can you use a circuit to test a spoon?', 'Put it into the gap. If the bulb shines, the spoon is a conductor']] };

N.body = { name: 'The human body',
  big: 'Your body has many parts, and each one has a job. Bones hold you up. Muscles move you. Your skin covers and protects you. Your heart and lungs work all day and all night, even when you sleep.',
  words: [['Skeleton', 'All of the bones in your body.'], ['Joint', 'A place where bones meet, such as your knee.'], ['Muscle', 'A part that gets shorter and pulls on a bone.'], ['Organ', 'A part of the body with a special job.'], ['Skin', 'The largest organ. It covers your whole body.']],
  rules: ['A grown-up has 206 bones. They give the body its shape.', 'Some bones protect soft parts. The skull protects the brain, and the ribs protect the heart and lungs.', 'You can bend only at a joint.', 'Muscles can pull, but they cannot push. That is why they work in pairs.', 'Your skin keeps germs out, lets you feel things and cools you with sweat.', 'Your heart is a muscle. It pumps blood to every part of you.'],
  pic: tbl(['Part', 'Its job', 'Try this'], [['bones', 'hold you up', 'stand up tall'], ['joints', 'let you bend', 'walk without bending your knees'], ['muscles', 'move your bones', 'make a fist and feel your arm'], ['skin', 'protects and feels', 'touch ice, then touch wool'], ['heart', 'pumps blood', 'count your heartbeats']]), cap: 'Each part does one job, and all of them work together.',
  ex: { q: 'Ben sits and counts 80 heartbeats in one minute. After he jumps for one minute, he counts 130. How many more is that, and why did it change?', steps: ['Subtract: 130 − 80 = 50.', 'His muscles worked hard when he jumped.', 'They needed more oxygen, and the blood brings it. So his heart beat faster.'], a: 'It is 50 more, because his muscles needed more oxygen.' },
  ex2: { q: 'Test style. A model arm has two sticks, a hinge and two strings. Which parts of the body do they stand for?', steps: ['Sticks are hard and long, like bones.', 'A hinge bends, like a joint.', 'Strings pull, like muscles.'], a: 'The sticks are bones, the hinge is a joint, and the strings are muscles.' },
  watch: 'Bones are not dead like stones. They are alive, and they grow with you.',
  tip: 'Remember the team: bones hold, joints bend, muscles pull.',
  life: 'Milk, yogurt, beans and green vegetables help your bones. So do running and jumping.',
  test: 'If a question asks how two parts work together, name the job of each part. Then say how one helps the other.',
  links: ['parts', 'senses'],
  quick: [['What protects your brain?', 'Your skull'], ['Where can your arm bend?', 'At the elbow, the wrist and the shoulder'], ['Can a muscle push?', 'No, it can only pull'], ['How does sweat help you?', 'It cools you'], ['Challenge: Why do you need two muscles to bend your arm and make it straight?', 'Each one can only pull in one direction']] };

N.particles = { name: 'The tiny particles in matter',
  big: 'Everything around you is made of tiny bits that are called particles. They are so small that you cannot see them, not even with a magnifying glass. They are always moving. How they move tells you if something is a solid, a liquid or a gas.',
  words: [['Matter', 'Anything that takes up space and has mass.'], ['Particle', 'A tiny bit of matter, too small to see.'], ['Solid', 'Matter that keeps its shape.'], ['Liquid', 'Matter that flows and takes the shape of its cup.'], ['Gas', 'Matter that spreads out and fills its space.']],
  rules: ['In a solid, the particles are close together and stay in place. They only shake a little.', 'In a liquid, the particles are close together, but they slide past each other.', 'In a gas, the particles are far apart and fly around.', 'Heat makes particles move faster. Cold makes them move slower.', 'When a solid melts, its particles start to slide. When a liquid freezes, they stop sliding.', 'A gas can be squeezed, because there is a lot of space between its particles.'],
  pic: tbl(['State', 'How close?', 'How do they move?', 'Example'], [['solid', 'very close', 'shake in place', 'ice'], ['liquid', 'close', 'slide past each other', 'water'], ['gas', 'far apart', 'fly around', 'water vapor']]), cap: 'Ice, water and water vapor have the same particles. Only the way they move is different.',
  ex: { q: 'You smell popcorn in your room, but the popcorn is in the kitchen. How did the smell get to you?', steps: ['Tiny particles left the hot popcorn.', 'They are a gas, so they fly around and spread out.', 'Some of them got to your nose.'], a: 'Particles from the popcorn moved through the air to your nose.' },
  ex2: { q: 'Test style. Which picture shows a liquid: dots in neat rows, dots close together but not in rows, or dots far apart?', steps: ['Neat rows that stay in place are a solid.', 'Dots far apart are a gas.', 'A liquid has particles that are close but can slide.'], a: 'The dots that are close together but not in rows' },
  watch: 'The particles of ice are not cold little ice cubes. They are the same particles as in water.',
  tip: 'Act it out: stand still in a row (solid), walk close to your friends (liquid), run around the gym (gas).',
  life: 'A bike pump works because air can be squeezed. You push many particles of air into a small tire.',
  test: 'Look for the words "close", "slide" and "far apart". They tell you the state.',
  links: ['matter', 'water'],
  quick: [['Can you see one particle?', 'No, it is too small'], ['In which state are particles far apart?', 'In a gas'], ['What does heat do to particles?', 'It makes them move faster'], ['Why does a stone keep its shape?', 'Its particles stay in place'], ['Challenge: Why does food color spread faster in hot water?', 'The particles in hot water move faster']] };

N.spheres = { name: 'Land, water, air and life on Earth',
  big: 'Earth has four big parts: the land, the water, the air and all living things. They touch each other everywhere. Rain falls from the air to the land, plants drink it, and animals eat the plants. When one part changes, the others may change too.',
  words: [['Atmosphere', 'All of the air around Earth.'], ['Fresh water', 'Water without much salt, such as in rivers and most lakes.'], ['Salt water', 'Water with a lot of salt, as in the ocean.'], ['Valley', 'Low land between hills or mountains.'], ['Plain', 'A large, flat area of land.'], ['Glacier', 'A huge, slow river of ice.']],
  rules: ['Water covers more than two thirds of Earth.', 'Almost all of that water is salt water in the ocean. You cannot drink it.', 'Most of the fresh water is ice, far away in very cold places.', 'Rivers flow from high land to low land.', 'Living things need the land, the water and the air to stay alive.', 'Ask which part changed first, and then follow the change to the next part.'],
  pic: tbl(['Part of Earth', 'What is in it', 'Example of how it helps you'], [['land', 'rock, sand, soil', 'food grows in soil'], ['water', 'oceans, rivers, ice', 'you drink fresh water'], ['air', 'the gases around Earth', 'you breathe it'], ['living things', 'plants, animals, people', 'you eat plants and animals']]), cap: 'You use all four parts each day.',
  ex: { q: 'A strong wind blows sand from a beach onto a road. Which parts of Earth work on each other here?', steps: ['Wind is air that moves.', 'Sand is a part of the land.', 'The air moved the land.'], a: 'Air and land' },
  ex2: { q: 'Test style. If you had 100 glasses for all the water on Earth, about 97 would be ocean water. How many glasses would be fresh water? Can you use all of it?', steps: ['Subtract: 100 − 97 = 3 glasses.', 'Most of the fresh water is ice, about 2 of the 3 glasses.', 'So only about 1 glass is left for rivers, lakes and water under the ground.'], a: 'About 3 glasses are fresh water, but most of that is ice.' },
  watch: 'On many maps, blue lines are rivers and blue shapes are lakes or oceans. A blue line is not a road.',
  tip: 'Touch the ground, drink some water, take a breath, and look at your hand. You just met all four parts.',
  life: 'When it has not rained for a long time, people may ask you to use less water. Fresh water is a small part of all water.',
  test: 'If a question asks which parts work together, underline each thing. Then write land, water, air or life above it.',
  links: ['land', 'soil'],
  quick: [['What do we call the air around Earth?', 'The atmosphere'], ['Is ocean water fresh or salty?', 'Salty'], ['Where is most of the fresh water?', 'In ice'], ['What is a valley?', 'Low land between hills or mountains'], ['Challenge: How can a volcano change the air?', 'It sends ash and gas up into the air']] };

N.impact = { name: 'People, pollution and nature',
  big: 'You live on Earth together with millions of kinds of plants and animals. What people do can harm the places where they live. But people can also clean up, plant trees and use less. Even small steps count when many people take them.',
  words: [['Pollution', 'Harmful things in the air, water or land.'], ['Litter', 'Trash on the ground or in the water.'], ['Conserve', 'To use with care and not waste.'], ['Habitat', 'The place where a plant or an animal lives.'], ['Recycle', 'To make old things into new things.']],
  rules: ['Smoke from cars, trucks and fires can make the air dirty.', 'Litter, oil and paint can wash from a street into a stream and then into a river.', 'When a habitat gets dirty or gets smaller, plants and animals can die or have to leave.', 'Reduce first, then reuse, then recycle.', 'Trees help in many ways. They hold soil, give shade and are homes for animals.', 'To see if an idea works, count or measure before and after.'],
  pic: tbl(['Problem', 'Who is harmed', 'What people can do'], [['trash on a beach', 'sea turtles, birds', 'bring bottles you can fill again'], ['smoke from cars', 'people, plants', 'walk, bike or ride a bus'], ['oil on the ground', 'fish, frogs', 'take old oil to a shop'], ['water that drips', 'everyone who needs water', 'fix the tap']]), cap: 'A good idea fits the problem.',
  ex: { q: 'A tap drips 3 cups of water each hour. How many cups are lost in 10 hours, and what should you do?', steps: ['Each hour 3 cups are lost.', 'In 10 hours it is 10 × 3 = 30 cups.', 'Tell an adult, so that the tap can be fixed.'], a: '30 cups are lost. The tap should be fixed.' },
  ex2: { q: 'Test style. A class picks up trash by a pond each month. They count 50, 38, 21 and 12 pieces. Is the pond getting cleaner? How do you know?', steps: ['Look at the numbers from the first month to the last.', 'They go down each time.', 'Less trash means that the pond is cleaner.'], a: 'Yes, because there is less trash each month.' },
  watch: 'A drain in the street does not lead to a trash can. In many towns it leads to a stream.',
  tip: 'Ask three questions: What is the problem? Who is harmed? What fits?',
  life: 'You can help today. Turn off the water while you brush your teeth, and use both sides of a sheet of paper.',
  test: 'When you choose the best plan, look for the one that takes away the cause and not only the mess.',
  links: ['res', 'survive'],
  quick: [['Name one cause of air pollution.', 'Sample: smoke from cars'], ['What does conserve mean?', 'To use with care and not waste'], ['Which comes first: recycle or reduce?', 'Reduce'], ['How do roots help a hill?', 'They hold the soil'], ['Challenge: How can litter on a street hurt a fish?', 'Rain washes it into a stream, and the stream takes it to the fish']] };

const G = window.OWL_NOTE_GROUPS.S3.groups, put = (name, ids) => { const g = G.find(x => x[0] === name); if (g) g[1].push(...ids); };
put('Physical science', ['particles', 'sound', 'circuits', 'machines']);
put('Life science', ['senses', 'body']);
put('Earth and space science', ['wcycle', 'spheres', 'impact']);
window.OWL_NOTE_FREE.S3.push('sound', 'body');
})();
