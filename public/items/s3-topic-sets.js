/* Grade 3 science: one investigation set for each of the 25 topics that had none (2026-12-29): eight topics of Florida's own list (flag fl3)
   and the 17 shared topics (flag pool), see s3-fl.js, s3-pool.js and s3-pool2.js. A set is a short text, one small table, four questions
   and one written answer, in easy words. The facts follow the sources in the headers of those files. Also used:
   - NASA, Planetary Fact Sheet (gravity on the Moon about one sixth, on Mars about 0.38 of Earth's): a 30 cm jump becomes 180 and 80 cm
   - Air gets about 6.5 degrees C colder for each 1,000 meters up (U.S. Standard Atmosphere, as in s68-sets.js)
   - Bears eat all day in fall, eat nothing in the den and lose up to a third of their weight (National Park Service, Yosemite and Bears in Winter)
   - On a hot day a slide was 160 F in the sun and 111 F in the shade; skin burns from 118 F (NIST figures, FOX Weather)
   - With the nose shut, a jelly bean tastes only sweet (Scientific American, Bring Science Home)
   - Trees and winter: Penn State Extension, The Winter Life of Trees
   The children and all counts are made up for practice and agree with the science. New text here needs voice clips (K to grade 3). */
{
const B = window.OWL_BANK.S3, tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), title });
const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
let n = 0;
const set = (code, cat, key, title, paras, fig, qs) => { B.passages[key] = { title, paras, fig };
  for (const [type, diff, stem, ...a] of qs) { const it = { id: `s3u${String(++n).padStart(4, '0')}`, cat, psg: key, md: cat, align: { 'FL-BEST': code, TEKS: code }, [/^OWL/.test(code) ? 'pool' : 'fl3']: true, type, stem, diff };
    if (type === 'mc') Object.assign(it, { choices: a[0], answer: 0, why: lay(a[1]) });
    if (type === 'multi') { const l = a[0].map((t, x) => [t, a[1].includes(x), (x * 5 + n * 3 + stem.length) % 17]).sort((p, q) => p[2] - q[2]); // the app keeps this order, so the right ones are spread here
      Object.assign(it, { choices: l.map(v => v[0]), answer: l.map((v, x) => v[1] ? x : -1).filter(x => x >= 0), n: a[1].length, why: lay(a[2]) }); }
    if (type === 'drag') Object.assign(it, { tiles: a[0], bins: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'drop') Object.assign(it, { text: a[0], opts: a[1], answer: a[2], why: lay(a[3]) });
    if (type === 'ebsr') Object.assign(it, { stem: 'This question has two parts. Answer Part A, then Part B.', parts: [[stem, a[0]], a[1]].map(([s, c], k) => { const r = (n + k * 2 + 1) % 4; return { type: 'mc', stem: s, choices: [...c.slice(4 - r), ...c.slice(0, 4 - r)], answer: r }; }), why: lay(a[2]) }); // right one first in this file, then moved
    if (type === 'write') Object.assign(it, { scr: true, points: 3, plan: a[0], rubric: a[1], model: a[2], len: 'Write two or three sentences.' }); else if (diff > 2) it.think = true;
    B.items.push(it); } };

// ===== Forms of energy =====
set('SC.3.P.10.1', 'ps', 'p3band', 'The Rubber Band Car', [
  'Lily has a toy car that is started with a rubber band. She pulls the car back, and the rubber band gets longer. Then she lets go, and the car rolls across the floor.',
  'She pulls the car back three different ways. Each time, she measures how far it rolls.'],
  tbl(['Pulled back', 'Car rolls'], [['5 cm', '1 m'], ['10 cm', '2 m'], ['15 cm', '3 m']], 'How far the car goes'), [
  ['mc', 2, 'What is the pattern?', ['The farther she pulls back, the farther the car rolls.', 'The farther she pulls back, the less the car rolls.', 'The car rolls the same way, no matter how she pulls.', 'The car rolls only when the rubber band is not pulled.'],
    'Look at both columns from top to bottom. | The pull goes 5, 10, 15. The car goes 1, 2, 3 meters. | A long pull stores more energy in the rubber band, so the car gets more energy of motion.'],
  ['mc', 3, 'How far will the car most likely roll if Lily pulls it back 20 cm?', ['4 m', '2 m', '5 m', '20 m'],
    'What happens each time she pulls 5 cm more? | The car rolls 1 meter more. | 20 cm is 5 cm more than 15 cm, so the car rolls 3 + 1 = 4 meters.'],
  ['ebsr', 3, 'Where is the energy just BEFORE Lily lets go?', ['It is stored in the stretched rubber band.', 'It is in the sound that the wheels make.', 'It is in the light that comes from the car.', 'There is no energy, because the car is still.'],
    ['What happens to it when she lets go?', ['It changes into energy of motion.', 'It is gone and does not come back.', 'It changes into food for the car.', 'It goes back into the floor and stays.']],
    'Think of how a stretched rubber band feels in your fingers. It wants to snap back. | That is stored energy. When she lets go, the band pulls the car. | So the stored energy changes into motion.'],
  ['mc', 3, 'The car always stops after a while. Why?', ['It rubs on the floor, and its motion turns into a little heat.', 'It has used up all of the air that was in the whole room.', 'It gets too heavy, because it takes energy from the floor.', 'It stops when the rubber band tells it to come back again.'],
    'Rub your hands together fast. What do you feel? | They get warm. The wheels and the floor rub on each other, too. | So the energy of motion turns into a little heat, and the car gets slower and stops.'],
  ['write', 3, 'Lily wants her car to roll farther than 3 meters. Tell her one thing to do, and use her numbers to tell why it should work.',
    ['What did a longer pull do?', 'Which numbers show it?'],
    ['Tells her to pull the car back more than 15 cm', 'Uses numbers from the table', 'Says that more energy is stored'],
    'One good answer: Lily should pull the car back more than 15 cm. When she pulled 5 cm more, it rolled 1 meter farther each time. A longer pull stores more energy in the rubber band.\n\nWhy: More stored energy means more energy of motion.']]);

// ===== Energy sources =====
set('SC.4.E.6.3', 'es', 'p3lamp', 'The Garden Lamp', [
  'Grandpa has a garden lamp with a small solar panel on top. The panel takes in sunlight in the day and fills a battery. At night, the battery makes the lamp shine.',
  'Eli wants to know how much sunshine the lamp needs. He writes down how long it is in the sun and how long it shines at night.'],
  tbl(['Hours in the sun', 'Hours it shines'], [['2', '3'], ['4', '6'], ['6', '9']], 'Eli\'s test of the lamp'), [
  ['mc', 2, 'What does Eli find out?', ['More hours in the sun make the lamp shine longer.', 'More hours in the sun make the lamp shine for less time.', 'The lamp shines for the same time every night.', 'The lamp shines longest when it is in the shade.'],
    'Read the first column and then the second one. | 2 hours give 3, 4 hours give 6, and 6 hours give 9. | Both numbers go up. More sunlight fills the battery more.'],
  ['mc', 3, 'The night has 12 hours. How many hours of sun does the lamp need to shine all night?', ['8', '6', '10', '12'],
    'What happens each time the lamp gets 2 more hours of sun? | It shines 3 hours longer. | 6 hours give 9 hours. Two more hours of sun give 12 hours of light, so it needs 8 hours.'],
  ['mc', 3, 'Why is sunlight called a RENEWABLE energy source?', ['It comes back every day and does not run out.', 'It must be dug out of the ground each day.', 'It can be used one time, and then it is gone.', 'It is made by people in a very large factory.'],
    'What happens after we use sunlight today? | The Sun shines again tomorrow. | A renewable source comes back or does not run out. Coal and oil do run out.'],
  ['ebsr', 4, 'It is cloudy for three days. What will the lamp do at night?', ['It will shine for a shorter time.', 'It will shine for a longer time.', 'It will shine in the day, too.', 'It will shine in a new color.'],
    ['Why?', ['The panel gets less light, so the battery fills up less.', 'The clouds make extra light, so the battery fills up more.', 'The lamp is heavier on a day that has a lot of clouds.', 'The battery needs clouds so that it can work at night.']],
    'What fills the battery? | Sunlight does. Clouds block some of it. | So the panel makes less electricity, and the lamp goes dark sooner.'],
  ['write', 3, 'Grandpa put the lamp under a big tree. It shines for only one hour at night. What should he do, and why?',
    ['What does the panel need?', 'What does the tree do?'],
    ['Tells him to move the lamp to a sunny place', 'Explains that the panel needs sunlight', 'Uses a number from the table'],
    'One good answer: Grandpa should move the lamp to a sunny place. The tree makes shade, so the panel gets little light. With 6 hours of sun, the lamp shines for 9 hours.\n\nWhy: The solar panel can fill the battery only with the light that it gets.']]);

// ===== Gravity =====
set('SC.3.E.5.4', 'ps', 'p3jump', 'Jump on the Moon', [
  'When you jump, your legs push you up. Then gravity pulls you down again. The Moon and Mars have gravity, too, but it is weaker than on Earth.',
  'Mia can jump 30 centimeters high on Earth. She works out how high the same jump would be in other places.'],
  tbl(['Place', 'Height of the jump'], [['Earth', '30 cm'], ['Mars', '80 cm'], ['Moon', '180 cm']], 'The same jump in three places'), [
  ['mc', 2, 'Where is gravity the WEAKEST?', ['On the Moon', 'On Mars', 'On Earth', 'It is the same everywhere.'],
    'If gravity pulls less, what happens to a jump? | The jump goes higher. | The highest jump is on the Moon, 180 cm. So gravity is the weakest there.'],
  ['mc', 3, 'How many times as high is the jump on the Moon as on Earth?', ['6 times', '3 times', '10 times', '150 times'],
    'Count how many times 30 fits into 180. | 30, 60, 90, 120, 150, 180. That is 6 times. | So the same jump is 6 times as high on the Moon.'],
  ['ebsr', 3, 'What happens at the end of a jump on the Moon?', ['Mia comes back down.', 'Mia floats away for good.', 'Mia stays up in one place.', 'Mia falls faster than on Earth.'],
    ['Why?', ['The Moon has gravity, too.', 'The Moon has no gravity at all.', 'The Moon has strong wind.', 'The Moon is a big magnet.']],
    'Read the first part of the text again. Does the Moon have gravity? | Yes, but it is weaker than on Earth. | So it pulls Mia down again, but slowly.'],
  ['mc', 4, 'Mia wants to jump higher on EARTH. What can she do?', ['Push harder with her legs', 'Make Earth\'s gravity stop', 'Jump only at night', 'Wear a heavy backpack'],
    'Gravity pulls her down. What can push against it? | Her legs can. They push her up. | A harder push lifts her higher before gravity stops her. Nobody can turn gravity off.'],
  ['write', 3, 'A friend says, "There is no gravity on the Moon." Is that right? Use Mia\'s jump to explain.',
    ['What would happen to a jump with no gravity?', 'How high does Mia jump on the Moon?'],
    ['Says that this is not right', 'Says that she comes down again', 'Uses a height from the table'],
    'One good answer: That is not right. Mia jumps 180 cm high on the Moon, and then she comes down. Something must pull her down, and that is the gravity of the Moon. It is only weaker than on Earth.\n\nWhy: With no gravity at all, she would go up and never come back.']]);

// ===== Stars and telescopes =====
set('SC.3.E.5.5', 'es', 'p3tube', 'Counting Stars', [
  'Noah looks at the sky through a paper tube. He counts the stars that he can see in the tube. He does this in the city, where many street lamps are on, and at a dark lake far away from the city.',
  'At the lake, he looks at the same part of the sky again, this time with binoculars. Binoculars work like two small telescopes.'],
  tbl(['Where and how', 'Stars he counts'], [['City, with his eyes', '3'], ['Lake, with his eyes', '25'], ['Lake, with binoculars', '90']], 'Stars in the tube'), [
  ['mc', 2, 'How many MORE stars does Noah see with his eyes at the lake than in the city?', ['22', '25', '28', '65'],
    'Find the two rows with "his eyes." | They are 3 in the city and 25 at the lake. | 25 − 3 = 22, so he sees 22 more stars.'],
  ['mc', 3, 'Why does he see so few stars in the city?', ['The lights of the city make the sky too bright.', 'The stars stay away from places with many people.', 'The city is much closer to the stars than the lake.', 'The stars turn off when the street lamps turn on.'],
    'What does the city have that the lake does not have? | It has many street lamps. | Their light makes the sky bright, and it hides the stars that are not very bright. The stars are still there.'],
  ['ebsr', 4, 'Did the binoculars make NEW stars?', ['No, the stars were there the whole time.', 'No, the binoculars showed stars that are not real.', 'Yes, the glass makes one new star each time.', 'Yes, new stars came because it was late at night.'],
    ['What do binoculars and telescopes do?', ['They take in more light, so we can see dim stars.', 'They light up the sky, so that all stars get bright.', 'They bring the stars closer to Earth for one night.', 'They take light away, so that the sky gets darker.']],
    'Can a tool for looking make a star? | No. It only helps your eyes. | A telescope takes in more light than your eye can. So stars that are too dim for your eyes can be seen.'],
  ['mc', 3, 'Where would you build a big telescope?', ['On a dark mountain far from any city', 'On a roof in the middle of a big city', 'Next to a stadium with bright lights', 'In a room that has no windows at all'],
    'Look at where Noah saw the most stars. | He saw them at the dark lake, far away from the city lights. | So a dark place is best. On a mountain, there is also less air in the way.'],
  ['write', 3, 'Noah\'s class wants a star night. Where should it be, and what should the class bring? Use Noah\'s numbers.',
    ['Which place had more stars?', 'Which tool helped?'],
    ['Chooses a dark place far from city lights', 'Says to bring binoculars or a telescope', 'Uses numbers from the table'],
    'One good answer: The class should go to the lake, because Noah saw 25 stars there and only 3 in the city. The children should bring binoculars. With them, Noah counted 90 stars.\n\nWhy: A dark sky and a tool that takes in more light both help us to see dim stars.']]);

// ===== The Sun, our star =====
set('SC.3.E.6.1', 'es', 'p3slide', 'The Hot Slide', [
  'At the playground, there is a metal slide in the sun and another one in the shade of a tree. The slides are the same. One summer day, Ava\'s dad measures how warm they are.',
  'The Sun is a star. It sends light and heat to Earth.'],
  tbl(['Time', 'Slide in the sun', 'Slide in the shade'], [['9 in the morning', '75°F', '72°F'], ['1 in the afternoon', '125°F', '88°F'], ['9 at night', '80°F', '79°F']], 'How warm the slides are'), [
  ['mc', 2, 'When is it NOT safe to use the slide in the sun?', ['At 1 in the afternoon', 'At 9 in the morning', 'At 9 at night', 'It is safe all day.'],
    'Look for the hottest number in the column for the sun. | It is 125°F at 1 in the afternoon. | Metal that is so hot can burn your skin.'],
  ['ebsr', 3, 'What makes the two slides so different at 1 in the afternoon?', ['One gets sunlight, and the other is in the shade.', 'One is made of wood, and the other is made of metal.', 'One is used by more children than the other one is.', 'One is much bigger and higher than the other one.'],
    ['Which numbers show it?', ['125°F and 88°F', '75°F and 72°F', '80°F and 79°F', '75°F and 80°F']],
    'The slides are the same. Only the place is different. | At 1 in the afternoon, the slide in the sun is at 125°F, and the slide in the shade is at 88°F. | The tree blocks the sunlight, so less heat gets to that slide.'],
  ['mc', 3, 'Why are both slides almost the same at 9 at night?', ['The Sun does not shine on either of them.', 'The Moon warms both of the slides.', 'The tree gives its shade to both slides.', 'The slides make their own heat at night.'],
    'What warmed the slide in the day? | The Sun did. At night, it is not in the sky. | So the hot slide cools down. Both get close to the temperature of the air.'],
  ['mc', 4, 'The city wants the sunny slide to stay cooler. Which plan is best?', ['Put a roof over it to make shade', 'Paint it black so that it looks new', 'Put a mirror next to it to add light', 'Take away the tree by the other slide'],
    'What keeps the other slide cooler? | The shade of the tree does. | A roof makes shade, too. Black paint takes in more sunlight, so it would make the slide hotter.'],
  ['write', 3, 'What would Earth be like if the Sun stopped shining? Use the slides to help you explain.',
    ['What does the Sun send to us?', 'What happens to the slide with no sunlight?'],
    ['Says that Earth would get cold and dark', 'Uses the slides as an example', 'Says that plants or animals need the Sun'],
    'One good answer: Earth would get dark and very cold. The slide went from 125°F to 80°F when the Sun was gone at night. With no Sun at all, it would get colder and colder. Plants could not grow, and animals would have no food.\n\nWhy: The Sun gives Earth its light and most of its heat.']]);

// ===== Measuring and comparing matter =====
set('SC.3.P.8.3', 'ps', 'p3drop', 'Drop It In', [
  'How much space does a stone take up? You cannot measure it well with a ruler, because it has a funny shape. So Ben uses water.',
  'He fills a measuring cup with 50 milliliters of water. He puts one thing in and reads the new number. The water goes up, because the thing needs space. He also uses a balance to find the mass.'],
  tbl(['Thing', 'Water goes up to', 'Mass'], [['Stone', '60 mL', '27 g'], ['Glass marble', '55 mL', '13 g'], ['Clay ball', '60 mL', '18 g']], 'Ben\'s numbers'), [
  ['mc', 3, 'How much space does the STONE take up?', ['10 mL', '50 mL', '60 mL', '27 mL'],
    'The water was at 50 mL before. | With the stone, it is at 60 mL. | 60 − 50 = 10, so the stone takes up 10 mL of space. This is its volume.'],
  ['mc', 3, 'Which two things have the SAME volume?', ['The stone and the clay ball', 'The stone and the marble', 'The marble and the clay ball', 'All three have the same volume.'],
    'Volume is how much space something takes up. Look at the water. | The stone and the clay ball both make the water go up to 60 mL. | So both take up 10 mL.'],
  ['ebsr', 4, 'The stone and the clay ball take up the same space. Which one has more MASS?', ['The stone', 'The clay ball', 'They have the same mass.', 'Nobody can find out.'],
    ['Which numbers show it?', ['27 g and 18 g', '60 mL and 60 mL', '50 mL and 60 mL', '13 g and 18 g']],
    'Which tool tells you about mass? | The balance does. Look at the last column. | The stone has a mass of 27 grams, and the clay ball has a mass of 18 grams. So two things can have the same size but not the same mass.'],
  ['mc', 4, 'Ben rolls the clay ball into a long snake and puts all of it into the water. Where will the water be?', ['At 60 mL, because it is still the same amount of clay', 'At 70 mL, because a snake is longer than a ball is', 'At 50 mL, because a snake takes up no space at all', 'At 55 mL, because a snake is thinner than a ball is'],
    'Did Ben add any clay or take any away? | No. He only changed the shape. | The same clay takes up the same space, so the water goes up to 60 mL again.'],
  ['write', 3, 'You want to know which of two shells takes up more space. Tell how you can find out with water.',
    ['What do you fill the cup with?', 'What do you read before and after?'],
    ['Says to read the water before and after', 'Puts one shell in at a time', 'Says that the bigger change means more space'],
    'One good answer: I fill a measuring cup with 50 mL of water. I put the first shell in and read the number. Then I take it out and do the same with the other shell, starting at 50 mL again. The shell that makes the water go up more takes up more space.\n\nWhy: Water moves out of the way of the shell. The more space the shell needs, the higher the water goes.']]);

// ===== Sorting animals and plants =====
set('SC.3.L.15.1', 'ls', 'p3cards', 'Animal Cards', [
  'Ms. Lopez gives each table a set of animal cards. The names are covered. The children read the facts and find out which animal group each card belongs to.',
  'Here are four of the cards.'],
  tbl(['Card', 'Backbone', 'Skin', 'Young'], [['1', 'yes', 'feathers', 'eggs with a hard shell'], ['2', 'yes', 'hair', 'drink milk'], ['3', 'yes', 'smooth and wet', 'live in water at first'], ['4', 'no', 'hard, with six legs', 'tiny eggs']], 'Four animal cards'), [
  ['drag', 2, 'Match each card to its group.', ['Card 1', 'Card 2', 'Card 3', 'Card 4'], ['Bird', 'Mammal', 'Amphibian', 'Insect'], [0, 1, 2, 3],
    'Which group has feathers? Which group has hair and drinks milk? | Birds have feathers. Mammals have hair and drink milk. | Frogs and other amphibians have wet skin and grow up in water. Insects have six legs and no backbone.'],
  ['mc', 3, 'Which card is an INVERTEBRATE?', ['Card 4', 'Card 1', 'Card 2', 'Card 3'],
    'An invertebrate is an animal with no backbone. | Look at the column for the backbone. Only one card says "no." | It is Card 4, the insect.'],
  ['ebsr', 3, 'Which animal could be on Card 2?', ['A bat', 'A frog', 'A robin', 'A beetle'],
    ['Which fact helps you the most?', ['It has hair, and its young drink milk.', 'It has wings, and it can fly at night.', 'It has a backbone, as many animals do.', 'It has young, as all kinds of animals do.']],
    'Card 2 is a mammal. Which of the four animals is a mammal? | A bat has hair, and its babies drink milk. | A bat can fly, but it has no feathers. So it is a mammal and not a bird.'],
  ['mc', 4, 'A new card says: "Backbone: yes. Skin: dry scales. Young: eggs on land." Which group is it?', ['Reptile', 'Bird', 'Mammal', 'Insect'],
    'Which animals have dry scales? | Snakes, lizards and turtles do. | They are reptiles. Birds have feathers, mammals have hair, and insects have no backbone.'],
  ['write', 3, 'Tim says, "Card 3 lives in water, so it is a fish." Do you agree? Use the card to explain.',
    ['What does the skin of a fish look like?', 'When does the animal on Card 3 live in water?'],
    ['Says that it is an amphibian and not a fish', 'Uses the smooth, wet skin', 'Uses "at first" for the young'],
    'One good answer: I do not agree. The skin on Card 3 is smooth and wet, but most fish have scales. Only the young live in water at first. When they grow up, they can live on land. So it is an amphibian, like a frog.\n\nWhy: To find the group, look at all of the facts and not only at one.']]);

// ===== Living things and the seasons =====
set('SC.3.L.17.1', 'ls', 'p3bear', 'A Year with a Bear', [
  'Rangers follow a black bear in a cold forest in the north. The bear wears a small radio on its neck. Four times in the year, the rangers write down how heavy it is and what it does.',
  'In winter, the bear sleeps in its den. It does not eat for months. Its body uses the fat that it has stored.'],
  tbl(['Season', 'Mass', 'What it does'], [['Spring', '90 kg', 'looks for grass and bugs'], ['Summer', '100 kg', 'eats berries'], ['Fall', '130 kg', 'eats nuts all day'], ['Winter', '110 kg', 'sleeps in its den']], 'The bear in each season'), [
  ['mc', 2, 'When is the bear the HEAVIEST?', ['In fall', 'In winter', 'In spring', 'In summer'],
    'Find the biggest number of kilograms. | It is 130 kg. | That is in fall. The bear eats all day to get ready for winter.'],
  ['ebsr', 3, 'Why does the bear get lighter in winter?', ['It uses its stored fat, because it does not eat.', 'It runs all day long to stay warm in the snow.', 'It loses all of its fur when the first snow falls.', 'It eats only berries, and they are very small.'],
    ['Which numbers show it?', ['130 kg in fall and 110 kg in winter', '90 kg in spring and 100 kg in summer', '100 kg in summer and 130 kg in fall', '110 kg in winter and 100 kg in summer']],
    'What does the text tell about the bear in winter? | It sleeps and does not eat. Its body still needs energy. | It uses the fat, so it goes from 130 kg down to 110 kg and even lower by spring.'],
  ['mc', 3, 'Why does it help the bear to sleep in winter?', ['There is little food in the snow, and sleeping saves energy.', 'There is too much food in the snow, so it needs a break.', 'The days are too long and too hot for a bear with fur.', 'The other animals ask it to stay out of the way.'],
    'What would a bear find to eat in a snowy forest? | It would find no berries, few nuts and no fresh grass. | An animal that rests uses less energy, so its fat lasts until spring.'],
  ['mc', 4, 'In one year, there are very few nuts in fall. What could happen to the bear?', ['It could go to its den with too little fat.', 'It could stay asleep for the whole next year.', 'It could get heavier than in other years.', 'It could turn into an animal that eats snow.'],
    'What does the bear do with the nuts? | It eats them and stores the energy as fat for winter. | With fewer nuts, it stores less fat. Then the winter is dangerous for it.'],
  ['write', 3, 'Not all animals sleep in winter. Name one other way in which an animal gets through the winter, and tell how it helps.',
    ['Which animals fly away?', 'Which animals store food or grow thick fur?'],
    ['Names another way, such as moving to a warm place, storing food or growing thick fur', 'Gives an animal that does it', 'Tells how it helps'],
    'One good answer: Many geese fly south before winter. This helps them, because they find food where it is warm. In spring, they fly back.\n\nWhy: In winter, food is hard to find, and it is cold. Each kind of animal has its own way to live through it.']]);

// ===== The Sun, the Moon and the planets =====
set('OWL3.SKY', 'es', 'p3moon', 'Zara Draws the Moon', [
  'Zara draws the Moon in a notebook. The Moon does not make its own light. We see it because the Sun shines on it.',
  'She finds out that the shape we see changes a little each night. After about one month, it starts again.'],
  tbl(['Night', 'What Zara sees'], [['1', 'no Moon (new Moon)'], ['8', 'half of the circle is lit'], ['15', 'the whole circle is lit (full Moon)'], ['22', 'the other half is lit'], ['30', 'no Moon (new Moon)']], 'Zara\'s notebook'), [
  ['mc', 2, 'On which night will Zara see a FULL Moon again?', ['Night 44', 'Night 22', 'Night 31', 'Night 60'],
    'How long does it take from one new Moon to the next? Look at Nights 1 and 30. | It takes about 29 nights. | The full Moon was on Night 15. 15 + 29 = 44, so the next one is on about Night 44.'],
  ['mc', 3, 'What does the Moon look like on Night 11?', ['More than half is lit, but not all of it.', 'Less than half is lit, just a thin curve.', 'The whole circle is lit from side to side.', 'Nothing is lit, so she cannot see it at all.'],
    'Night 11 is between Night 8 and Night 15. | On Night 8, half is lit. On Night 15, all of it is lit. | So on Night 11, it is more than half but not yet the whole circle.'],
  ['ebsr', 4, 'Where is the light of the Moon from?', ['From the Sun', 'From the Moon itself', 'From Earth\'s street lamps', 'From other stars'],
    ['So what is the Moon most like?', ['A ball that a lamp shines on', 'A candle that burns at night', 'A light bulb that is turned on', 'A fire that is far, far away']],
    'Read the first part of the text again. | The Moon does not make its own light. The Sun shines on it. | A ball in the light of a lamp works in the same way. One half is lit, and the other half is dark.'],
  ['mc', 3, 'One night, Zara sees no Moon, but it is Night 15. What is the best reason?', ['Clouds are in the way.', 'The Moon broke apart.', 'The Moon flew away.', 'The Sun has burned out.'],
    'What should she see on Night 15? | She should see a full Moon. So the Moon is there. | Something must be in the way. Clouds can hide the Moon.'],
  ['write', 3, 'A friend asks, "Does the Moon really get smaller?" Answer your friend. Use the notebook.',
    ['What changes, the Moon or the part that we see lit?', 'What happens after a month?'],
    ['Says that the Moon stays the same', 'Says that we see a different part of the lit side', 'Uses the notebook, such as the full Moon that comes back'],
    'One good answer: No, the Moon stays the same size. The Sun always lights up one half of it, but we see a different part of that half each night. In the notebook, half is lit on Night 8 and all of it on Night 15. After about a month, it starts again.\n\nWhy: The Moon moves around Earth, so we look at its lit side from another place each night.']]);

// ===== Rocks and soil =====
set('OWL3.SOIL', 'es', 'p3shake', 'Shake the Jar', [
  'Two children put soil into two jars. One soil is from the garden, and the other is from the beach. They fill the jars with water, close them and shake them.',
  'Then they wait for one day. The big, heavy bits fall to the bottom first. The tiny bits fall last. Bits of dead leaves and roots float on top.'],
  tbl(['Layer', 'Garden', 'Beach'], [['Floats on top', '1 cm of leaf bits', 'nothing'], ['Upper layer, tiny clay bits', '3 cm', '0 cm'], ['Bottom layer, sand', '2 cm', '6 cm']], 'The jars after one day'), [
  ['mc', 2, 'Why is the SAND at the bottom?', ['Its bits are bigger and heavier, so they sink first.', 'Its bits are smaller and lighter, so they sink first.', 'Someone put the sand into the jar before the clay.', 'Sand is afraid of water, so it hides at the bottom.'],
    'The text tells which bits fall first. | The big, heavy bits do. | Sand has the biggest bits here, so it gets to the bottom before the clay does.'],
  ['ebsr', 3, 'Which soil is better for growing beans?', ['The garden soil', 'The beach soil', 'Both are the same.', 'Beans need no soil.'],
    ['Which fact is the best reason?', ['It has bits of dead leaves that feed plants.', 'It has more sand that lets water run away.', 'It is from a place that is close to the sea.', 'It was in a jar with water for one whole day.']],
    'What do plants need from soil? | They need nutrients and water. Dead leaves break down and give nutrients. | The garden soil has leaf bits, and its clay holds water. The beach soil is almost all sand.'],
  ['mc', 3, 'The children look at the garden jar right after they shake it. What will they see?', ['Brown, cloudy water with bits everywhere', 'Clear water with three neat layers', 'A jar that is full of sand and nothing else', 'Leaf bits at the bottom and sand on top'],
    'What does shaking do to the bits? | It mixes them all in the water. | The layers need time. The tiny clay bits take the longest to fall.'],
  ['mc', 4, 'A third jar has 5 cm of clay, 1 cm of sand and no leaf bits. What do you know about this soil?', ['It holds a lot of water but has little food for plants.', 'It lets water run through fast and has much plant food.', 'It is the same as the soil from the beach in the table.', 'It is the same as the soil from the garden in the table.'],
    'What is most of it? Clay. What is missing? Leaf bits. | Clay has tiny bits that hold water. With no leaf bits, there are few nutrients. | So the plants would get water but not much food.'],
  ['write', 3, 'A family by the sea has only sandy soil. The children want to grow tomatoes. What could they mix into the soil, and how does it help?',
    ['What does the garden soil have that the beach soil does not have?', 'What do plants need?'],
    ['Says to add old leaves, compost or garden soil', 'Says that it gives nutrients to the plants', 'Says that it helps the soil to hold water'],
    'One good answer: They could mix old leaves or compost into the sand. The garden soil has 1 cm of leaf bits, and the beach soil has none. The leaf bits give food to the plants. They also help the sand to hold water.\n\nWhy: Good soil is a mix. It holds water, lets in air and has nutrients.']]);

// ===== How the land changes =====
set('OWL3.LAND', 'es', 'p3hill', 'Rain on Three Hills', [
  'A class makes three small hills of soil in trays. Hill A is low and flat. Hill B is steep. Hill C is just as steep as Hill B, but it has grass on it.',
  'The children pour the same amount of water on each hill with a watering can. Then they dry the soil that has washed down and put it on a scale.'],
  tbl(['Hill', 'Soil that washed away'], [['A, flat, no grass', '10 g'], ['B, steep, no grass', '60 g'], ['C, steep, with grass', '15 g']], 'After the "rain"'), [
  ['mc', 2, 'Which hill lost the MOST soil?', ['Hill B', 'Hill A', 'Hill C', 'All lost the same.'],
    'Find the biggest number. | It is 60 g, for Hill B. | Water runs fast down a steep hill, and no roots hold the soil there.'],
  ['mc', 3, 'Which two hills show what GRASS does?', ['Hills B and C', 'Hills A and B', 'Hills A and C', 'Only Hill A'],
    'In a fair test, only one thing is different. | Hills B and C are both steep. One has grass, and the other has none. | With grass, only 15 g washed away and not 60 g.'],
  ['ebsr', 4, 'How does the grass keep the soil on the hill?', ['Its roots hold the soil, and its leaves slow the water.', 'It drinks up all of the soil and gives it back later.', 'It makes the hill flat, so the water cannot run down.', 'It stops the rain, so that no water falls on the hill.'],
    ['What is it called when water carries soil away?', ['Erosion', 'An earthquake', 'A volcano', 'Melting']],
    'What does a plant have under the ground? | It has roots. They hold on to the soil. | Water that carries soil or rock away is called erosion. Plants make it slower.'],
  ['mc', 3, 'A road is built on a steep hill, and all of the trees are cut. What may happen in a big rain?', ['Soil may slide down onto the road.', 'The hill may grow higher than before.', 'New trees may grow in one single night.', 'The road may stay dry and clean.'],
    'Which hill in the class test is like this one? | It is like Hill B: steep and with no plants. | A lot of soil washed off Hill B. So mud can come down onto the road.'],
  ['write', 3, 'The path to a school goes up a steep, bare hill. After each rain, there is mud on it. What should the school do? Use the test.',
    ['Which hill is like the school hill?', 'What helped on Hill C?'],
    ['Says to plant grass, bushes or trees', 'Uses numbers from the table', 'Tells why it works'],
    'One good answer: The school should plant grass and bushes on the hill. In the test, the steep hill with no grass lost 60 g of soil, but the hill with grass lost only 15 g. The roots hold the soil when it rains.\n\nWhy: Fast water carries soil away. Plants slow the water down and hold the soil.']]);

// ===== Natural resources =====
set('OWL3.RES', 'es', 'p3paper', 'The Paper Test', [
  'Paper is made from trees. The children in Room 5 want to use less of it. First they count how many sheets they use in one week.',
  'In the second week, they write on both sides. In the third week, they do that and also draw on the back of old paper.'],
  tbl(['Week', 'What they did', 'New sheets'], [['1', 'nothing special', '400'], ['2', 'wrote on both sides', '250'], ['3', 'both sides and old paper', '150']], 'Paper in Room 5'), [
  ['mc', 2, 'How many FEWER new sheets did they use in Week 3 than in Week 1?', ['250', '150', '100', '550'],
    'Take the number for Week 3 away from the number for Week 1. | 400 − 150 = 250. | They used 250 fewer sheets, and that saves trees.'],
  ['mc', 3, 'Trees can grow again. So why should we still save paper?', ['A new tree takes many years to grow big.', 'A new tree grows big in only one week.', 'Paper is made of sand and not of trees.', 'Trees do not help any animals or people.'],
    'How long does it take until a small tree is big enough to make paper? | It takes many years. | If we cut trees faster than new ones grow, there will be fewer trees.'],
  ['drag', 3, 'Match each action to its name.', ['The children use fewer new sheets.', 'They draw on the back of old paper.', 'A factory makes new paper from old paper.'], ['Reduce', 'Reuse', 'Recycle'], [0, 1, 2],
    'Reduce means to use less. Reuse means to use again. | Recycle means to make something new out of old things. | Drawing on old paper is using it again, so it is reuse.'],
  ['ebsr', 4, 'Which change saved the MOST new sheets?', ['Writing on both sides', 'Drawing on old paper', 'Both saved the same', 'Neither saved any'],
    ['How many sheets did this change save?', ['150', '100', '250', '400']],
    'Look at one step at a time. | From Week 1 to Week 2, they saved 400 − 250 = 150 sheets. From Week 2 to Week 3, they saved 250 − 150 = 100. | So writing on both sides saved more.'],
  ['write', 3, 'Your class wants to use less WATER, too. Write a plan with a test like the one in Room 5.',
    ['What will you count first?', 'What will you change?', 'How will you know if it worked?'],
    ['Measures the water before the change', 'Names a change, such as turning off the tap while washing hands with soap', 'Compares the numbers'],
    'One good answer: First we measure how much water we use at the sink in one week. Then we turn the tap off while we rub the soap on our hands. We measure again in the second week. If the number is smaller, our plan works.\n\nWhy: You need a number from before and a number from after to see if a change helps.']]);

// ===== Food chains =====
set('OWL3.FOOD', 'ls', 'p3owls', 'Mice and Owls', [
  'In a big field, mice eat grass seeds, and owls eat mice. A scientist counts the mice and the owls each summer.',
  'In the second summer, it rained a lot, and the grass made many more seeds than before.'],
  tbl(['Summer', 'Grass seeds', 'Mice', 'Owls'], [['1', 'some', '100', '4'], ['2', 'very many', '300', '5'], ['3', 'some', '180', '12']], 'Life in the field'), [
  ['drag', 2, 'Put the food chain in order.', ['Owl', 'Grass', 'Mouse'], ['First', 'Second', 'Third'], [2, 0, 1],
    'Which one makes its own food? | The grass does. It uses sunlight. | The mouse eats the seeds of the grass, and the owl eats the mouse.'],
  ['mc', 3, 'Why were there so many mice in Summer 2?', ['They had more seeds to eat.', 'They had more owls to eat.', 'They liked to be out in the rain.', 'They did not need any food.'],
    'What was different in Summer 2? | It rained, and the grass made very many seeds. | More food means that more mice can live and have babies.'],
  ['ebsr', 4, 'Why did the number of OWLS go up in Summer 3?', ['There had been many mice to eat, so more owls could live.', 'There had been few mice to eat, so more owls could live.', 'The owls began to eat grass seeds and not mice.', 'The owls got help from the scientist who counted.'],
    ['Which numbers help you to see it?', ['300 mice in Summer 2 and 12 owls in Summer 3', '100 mice in Summer 1 and 4 owls in Summer 1', '180 mice in Summer 3 and 5 owls in Summer 2', '4 owls in Summer 1 and 5 owls in Summer 2']],
    'What do owls eat? How much of it was there? | They eat mice, and there were 300 of them in Summer 2. | With so much food, the owls could raise more young. So there were more owls one summer later.'],
  ['mc', 4, 'What will most likely happen if a sickness kills most of the grass?', ['First the mice will go down, and then the owls.', 'First the owls will go up, and then the mice.', 'Only the grass will change, and nothing else.', 'The mice will go up, because they are not sick.'],
    'Who eats the seeds of the grass? Who eats the mice? | With no seeds, there will be fewer mice. | With fewer mice, the owls will not find enough food. So the owls go down, too.'],
  ['write', 3, 'A farmer does not like mice and also does not like owls. What would you tell the farmer about owls?',
    ['What do owls do to the number of mice?', 'Which numbers in the table show it?'],
    ['Says that owls eat mice', 'Uses numbers from the table', 'Says what would happen with no owls'],
    'One good answer: I would tell the farmer that owls are a help, because they eat mice. In Summer 3, there were 12 owls, and the mice went down from 300 to 180. If the farmer chases the owls away, there may be many more mice.\n\nWhy: The animals in a food chain need each other, and they keep each other in balance.']]);

// ===== Body parts that help =====
set('OWL3.PARTS', 'ls', 'p3beaks', 'The Beak Game', [
  'Birds have beaks with many shapes. A class plays a game to find out why. The tools are the "beaks," and small things are the "food."',
  'The children use one tool at a time. They count how much food they can pick up in one minute.'],
  tbl(['Tool', 'Nuts cracked', 'Worms pulled out', 'Juice sipped'], [['Pliers', '9', '2', 'none'], ['Long tweezers', '0', '12', 'none'], ['Straw', '0', '0', 'a full cup']], 'One minute with each beak'), [
  ['mc', 2, 'Which tool is best for WORMS?', ['The long tweezers', 'The pliers', 'The straw', 'All are the same.'],
    'Look at the column for worms. | The numbers are 2, 12 and 0. | 12 is the most, so the long tweezers are best. They can reach into a hole.'],
  ['drag', 3, 'Match each bird to the tool that its beak works like.', ['A hummingbird, with a long, thin beak, drinks from flowers', 'A sandpiper pokes its long beak into mud', 'A cardinal has a short, thick beak and eats hard seeds'], ['Straw', 'Long tweezers', 'Pliers'], [0, 1, 2],
    'What does each bird eat? | A hummingbird drinks, a sandpiper pulls small animals out of the mud, and a cardinal cracks seeds. | The shape of the beak fits the food, just as in the game.'],
  ['ebsr', 4, 'On an island, all of the small, soft food is gone. Only hard nuts are left. Which bird has the best chance?', ['A bird with a short, thick beak', 'A bird with a long, thin beak', 'A bird with a very tiny beak', 'A bird with a long, bent beak'],
    ['Which result from the game shows this?', ['The pliers cracked 9 nuts.', 'The tweezers pulled out 12 worms.', 'The straw sipped a full cup.', 'The pliers pulled out 2 worms.']],
    'Which tool could crack nuts? | Only the pliers could. They are short and strong. | A short, thick beak works like the pliers, so this bird can still eat.'],
  ['mc', 3, 'Why is it good if two kinds of birds in one forest have DIFFERENT beaks?', ['They eat different food, so there is more for each kind.', 'They eat the same food, so there is less for each kind.', 'They can trade their beaks when they are hungry.', 'They can each use both beaks at the same time.'],
    'What would happen if all birds ate only worms? | The worms would soon be gone. | With different beaks, the birds eat different things, so they do not take food from each other.'],
  ['write', 3, 'Draw a new bird in your mind that eats fish. What would its beak and its feet be like? Tell how they help.',
    ['How can a bird hold a slippery fish?', 'How does it get into the water or over it?'],
    ['Describes a beak that fits, such as long and sharp or with a hook', 'Describes feet that fit, such as webbed feet or long legs', 'Tells how the parts help'],
    'One good answer: My bird has a long, sharp beak to grab a slippery fish. It has webbed feet, so it can swim fast after the fish. Its feathers do not get wet easily.\n\nWhy: The parts of an animal fit the way that it lives and the food that it eats.']]);

// ===== Mixing things together =====
set('OWL3.MIX', 'ps', 'p3sugar', 'The Sugar Race', [
  'Omar and Lena put sugar into three cups of water. They want to see which sugar is gone first. "Gone" means that they cannot see it anymore.',
  'Each cup has the same amount of sugar and the same amount of water. The children stir all three cups in the same way.'],
  tbl(['Cup', 'Sugar', 'Water', 'Time'], [['1', 'one big cube', 'cold', '120 seconds'], ['2', 'one big cube', 'warm', '50 seconds'], ['3', 'loose sugar', 'warm', '15 seconds']], 'Who wins the race?'), [
  ['mc', 2, 'Which two cups show what WARM water does?', ['Cups 1 and 2', 'Cups 1 and 3', 'Cups 2 and 3', 'Only Cup 3'],
    'Only the water may be different. The sugar must be the same. | Cups 1 and 2 both have one big cube. One has cold water, and one has warm water. | The cube was gone after 50 seconds and not 120. So warm water works faster.'],
  ['mc', 3, 'Why was the LOOSE sugar faster than the cube?', ['The water can touch more of the sugar at once.', 'The loose sugar was in cold water and not warm.', 'There was much less sugar in the cup than before.', 'Loose sugar is a new kind of sugar with no taste.'],
    'Think of the cube. Which part of it touches the water? | Only the outside does. In loose sugar, water gets around each small grain. | So more sugar can dissolve at the same time.'],
  ['ebsr', 4, 'The sugar cannot be seen anymore. Is it still in the cup?', ['Yes, it is in bits too small to see.', 'Yes, it is hidden under the cup.', 'No, it has turned into plain water.', 'No, it has gone into the air.'],
    ['How can Omar show this without tasting?', ['Let the water dry up and look for sugar.', 'Put in more water and stir it again.', 'Hold the cup up and look at the bottom.', 'Put the cup into a dark box for one day.']],
    'What happens to salty water that dries up in a pan? | The salt is left in the pan. | Sugar works the same way. When the water dries up, the sugar is left. So it was there all the time.'],
  ['mc', 4, 'The children do a test with a big cube in HOT water. An adult helps them. Which time is the best guess?', ['30 seconds', '60 seconds', '100 seconds', '150 seconds'],
    'What did warm water do to the time of the cube? | It went from 120 down to 50 seconds. | Hot water should be even faster than warm water, so the time must be less than 50 seconds.'],
  ['write', 3, 'You want to make cold lemonade, but the sugar stays on the bottom. What can you do? Use the race to explain.',
    ['What makes sugar dissolve faster?', 'How can the lemonade still be cold at the end?'],
    ['Gives a way, such as using warm water first, loose sugar or more stirring', 'Uses the times from the table', 'Tells how to cool it, or why the way works'],
    'One good answer: I can stir loose sugar into a little warm water first. In the race, loose sugar in warm water was gone after 15 seconds, but the cube in cold water needed 120. Then I add the lemon, cold water and ice.\n\nWhy: Warm water and small bits of sugar make it dissolve faster.']]);

// ===== Living things through the year =====
set('OWL3.YEAR', 'ls', 'p3maple', 'The Maple Tree by the Window', [
  'A maple tree grows in front of Room 8. Once in each season, the children write down what they see. They also write how many hours the Sun is up on that day.',
  'They tie a red string around the same branch, so that they always look at the same one.'],
  tbl(['Month', 'Hours of sun', 'The branch'], [['April', '13', 'small new leaves'], ['July', '15', '60 green leaves'], ['October', '11', '40 red and yellow leaves'], ['January', '9', 'no leaves, only buds']], 'One year of the maple tree'), [
  ['mc', 2, 'What happens to the branch from July to January?', ['The leaves change color, and then they fall off.', 'The leaves get greener, and then they get bigger.', 'The leaves fall off, and then they turn red.', 'Nothing happens, because it is the same branch.'],
    'Read the rows for July, October and January in order. | First there are 60 green leaves, then 40 red and yellow ones, then none. | So they change color and then fall.'],
  ['mc', 3, 'What goes together in the table?', ['Short days and few leaves', 'Short days and many leaves', 'Long days and no leaves', 'Long days and red leaves'],
    'Look at the month with the fewest hours of sun. | January has 9 hours and no leaves. July has 15 hours and the most leaves. | The tree gets a signal from the short days that winter is coming.'],
  ['ebsr', 4, 'Is the tree DEAD in January?', ['No, it is resting.', 'Yes, it has no leaves.', 'Yes, it is too cold.', 'No, it is still green.'],
    ['Which fact shows it best?', ['It has buds, and new leaves will grow from them.', 'It has a red string, and the string is still there.', 'It has lost its leaves, and they are on the ground.', 'It is in front of the window of Room 8.']],
    'What is a bud? | It is a small, closed part from which new leaves or flowers grow. | A dead branch would not make new leaves in spring. So the tree is only resting.'],
  ['mc', 3, 'Why does it help the tree to have no leaves in winter?', ['It loses less water, and heavy snow breaks fewer branches.', 'It gets more food, because the bare branches make it.', 'It can move to a warm place more easily with no leaves.', 'It grows faster in winter than it does in the summer.'],
    'What goes out of leaves all the time? | Water does. In winter, the ground is frozen, and the roots get little water. | Bare branches also hold less snow. So dropping the leaves helps the tree to live.'],
  ['write', 3, 'What will the branch look like next April? How do you know?',
    ['What was it like last April?', 'What is on the branch in January?'],
    ['Says that it will have small new leaves', 'Uses the row for April or the buds in January', 'Says that the pattern repeats each year'],
    'One good answer: Next April, the branch will have small new leaves again. The table shows new leaves last April. In January, there are buds, and leaves grow out of them in spring.\n\nWhy: The seasons come back in the same order each year, so the tree changes in the same order, too.']]);

// ===== Sound =====
set('OWL3.SOUND', 'ps', 'p3phone', 'The Cup Phone', [
  'Finn and Rosa make a phone from two paper cups and a long string. Finn speaks softly into one cup. Rosa holds the other cup to her ear.',
  'When Finn speaks, his cup shakes a little. The shaking goes along the string to the other cup.'],
  tbl(['Test', 'The string', 'Can Rosa hear him?'], [['1', 'pulled tight', 'yes, very well'], ['2', 'hanging loose', 'no'], ['3', 'tight, but Max holds the middle', 'no'], ['4', 'no phone at all', 'no']], 'Tests of the cup phone'), [
  ['mc', 2, 'When does the phone work?', ['When the string is tight and nobody touches it', 'When the string is loose and nobody touches it', 'When the string is tight and Max holds the middle', 'When the children throw away the string'],
    'Find the row that says "yes." | It is Test 1. | The string is tight, and nobody touches it. So the shaking can go all the way along.'],
  ['ebsr', 4, 'Why does the phone stop working when Max holds the string?', ['His fingers stop the shaking of the string.', 'His fingers make the string much longer.', 'His fingers make the voice of Finn louder.', 'His fingers turn the string into a wire.'],
    ['What does this show about sound?', ['Sound needs something that can vibrate.', 'Sound can go only through the air.', 'Sound is the same thing as light.', 'Sound gets stronger when it is held.']],
    'Touch a guitar string that is making a sound. What happens? | The sound stops, because your finger stops the vibration. | Vibration means fast shaking. With no vibration in the string, no sound gets to Rosa.'],
  ['mc', 3, 'Why did the children do Test 4?', ['To be sure that Rosa hears him through the phone and not the air', 'To be sure that Rosa can hear him with her eyes closed', 'To find out if the cups are made of paper or of plastic', 'To give Max a chance to talk, too, and not only to hold the string'],
    'What if Rosa could hear Finn without the phone? | Then the test would not show that the phone works. | In Test 4, she could not hear him. So in Test 1, the sound really came along the string.'],
  ['mc', 3, 'What will most likely happen if Finn speaks LOUDER into the cup in Test 1?', ['The string will shake more, and Rosa will hear him better.', 'The string will shake less, and Rosa will not hear him.', 'The string will get shorter, and Rosa will come closer.', 'The string will not shake at all, because it is so tight.'],
    'What is different about a loud sound? | It has bigger vibrations. | Bigger shaking goes along the string, so the sound in the other cup is louder.'],
  ['write', 3, 'The phone of two other children does not work. What should they check? Use the tests to help them.',
    ['How must the string be?', 'What must not touch it?'],
    ['Says to pull the string tight', 'Says that nothing should touch the string', 'Uses at least one test'],
    'One good answer: They should check if the string is tight. In Test 2, the loose string did not work. They should also look if the string touches something, such as a chair. In Test 3, it stopped working when Max held it.\n\nWhy: The vibration must be able to go all the way from one cup to the other.']]);

// ===== How living things sense and respond =====
set('OWL3.SENSE', 'ls', 'p3nose', 'Can You Taste It?', [
  'Ten children try jelly beans in four flavors. They close their eyes, so that they cannot see the color. Then they say which flavor it is.',
  'First they hold their noses shut. Then they try again with their noses open.'],
  tbl(['Test', 'Children who are right'], [['Eyes closed, nose shut', '3 of 10'], ['Eyes closed, nose open', '8 of 10'], ['Eyes open, nose open', '10 of 10']], 'Who knows the flavor?'), [
  ['mc', 2, 'Which sense made the biggest difference?', ['Smell', 'Sight', 'Hearing', 'Touch'],
    'Compare the rows. What happens when the nose opens? | It goes from 3 to 8 children. That is 5 more. When the eyes open, it is only 2 more. | So the sense of smell made the biggest difference.'],
  ['ebsr', 3, 'What does the test show about how we taste food?', ['Our brain uses the nose and the tongue together.', 'Our brain uses only the tongue and nothing else.', 'Our nose works only when our eyes are closed.', 'Our tongue works only when it is dark outside.'],
    ['Which numbers show it best?', ['3 of 10 and 8 of 10', '8 of 10 and 10 of 10', '10 of 10 and 10 children', '4 flavors and 10 children']],
    'If the tongue did all the work, would the nose matter? | No. The numbers would be the same with the nose shut or open. | But only 3 were right with the nose shut, and 8 with it open. So smell helps us to taste.'],
  ['mc', 3, 'Why does food often taste like nothing when you have a bad cold?', ['Your nose is blocked, so you smell very little.', 'Your ears are cold, so you hear very little.', 'Your tongue goes to sleep until you are well.', 'Your food has lost its flavor on the plate.'],
    'What does a cold do to your nose? | It blocks it. | This is like the test with the nose shut. Without smell, you cannot tell the flavor well.'],
  ['mc', 4, 'Why did the children close their EYES in the first two tests?', ['So that the color could not help them to guess', 'So that the beans would taste much sweeter', 'So that they could hear the beans better', 'So that the test would take a longer time'],
    'What could you guess if you see a yellow jelly bean? | You could guess lemon, even before you taste it. | With closed eyes, only taste and smell can help. That makes the test fair.'],
  ['write', 3, 'A dog can smell much better than you can. How does this help a dog? Give two ways.',
    ['What does a dog look for?', 'What can a smell tell a dog?'],
    ['Gives one way, such as finding food', 'Gives a second way, such as knowing who has been there or finding a lost person', 'Tells how smell helps'],
    'One good answer: A dog can find food that is hidden under leaves, because it can smell it. A dog can also smell who has walked by, so it knows if it is a friend or a stranger. That helps the dog to stay safe.\n\nWhy: Senses give information to the brain. Then the animal can act in a way that helps it.']]);

// ===== The water cycle =====
set('OWL3.WCYCLE', 'es', 'p3bag', 'Water in a Bag', [
  'Sam puts a little water into three clear plastic bags and closes them tightly. He tapes one bag to a sunny window and one to a wall in the shade. He puts the third one into the refrigerator.',
  'After one day, he looks for drops on the inside of the bags, high above the water.'],
  tbl(['Bag', 'Place', 'Drops up high'], [['1', 'sunny window', 'very many'], ['2', 'wall in the shade', 'a few'], ['3', 'refrigerator', 'none']], 'After one day'), [
  ['mc', 2, 'How did the drops get up high in Bag 1?', ['Water turned into a gas, went up and turned back into drops.', 'Water jumped up in the bag when Sam closed it tightly.', 'Rain came in from outside through the plastic of the bag.', 'The plastic melted a little in the sun and made the drops.'],
    'The bag was closed, so the water must come from inside. | The Sun warmed the water. Some of it evaporated and became a gas in the air of the bag. | When it touched the cooler plastic, it turned back into drops. This is condensation.'],
  ['drag', 3, 'Match the bag to nature.', ['Water at the bottom of the bag', 'Drops high up in the bag', 'Drops that run down the side'], ['Lake or ocean', 'Cloud', 'Rain'], [0, 1, 2],
    'What is a cloud made of? | It is made of tiny drops of water, high up in the air. | Drops that fall or run down are like rain. The water at the bottom is like a lake.'],
  ['ebsr', 4, 'What makes the water cycle go faster?', ['Heat from the Sun', 'A dark, cold place', 'The color of the bag', 'The tape on the wall'],
    ['Which bags show this?', ['Bag 1 has very many drops, and Bag 3 has none.', 'Bag 2 has a few drops, and it is on a wall.', 'Bags 1 and 2 are both made of clear plastic.', 'All three of the bags are closed tightly.']],
    'Put the bags in order from warm to cold. | The sunny window is the warmest, then the wall, then the refrigerator. | The drops go in the same order: very many, a few, none. So heat makes more water evaporate.'],
  ['mc', 4, 'How much water is in Bag 1 after one day?', ['The same amount as at the start, because it is closed', 'Much less than at the start, because the Sun used it up', 'Much more than at the start, because the drops are new', 'None at all, because all of it has turned into plastic'],
    'Can water get out of a bag that is closed tightly? | No. It only moves around inside. | Some of it is at the bottom, some is in the drops, and some is gas. All of it together is the same amount.'],
  ['write', 3, 'Is the water that you drink today new water? Use Sam\'s bag to explain.',
    ['Did any new water get into the bag?', 'What did the water in the bag do again and again?'],
    ['Says that the water is not new', 'Uses the bag as an example', 'Tells about evaporating and raining'],
    'One good answer: No, it is very old water. In Sam\'s bag, no new water came in. The same water went up as a gas, made drops and ran down again. On Earth, water goes up from the ocean, makes clouds and falls as rain, again and again.\n\nWhy: Water moves around in a cycle. It changes its form, but it is not used up.']]);

// ===== Simple machines =====
set('OWL3.MACHINE', 'ps', 'p3seesaw', 'The Ruler Seesaw', [
  'Ivy puts a ruler on a pencil, so that it can tip like a seesaw. The pencil is right under the middle. She puts blocks on both sides. All of the blocks weigh the same.',
  'She moves the blocks until the ruler stays level. Then she writes down where they are.'],
  tbl(['Left side', 'Right side', 'Ruler'], [['1 block, 4 steps from the middle', '1 block, 4 steps', 'level'], ['1 block, 4 steps from the middle', '2 blocks, 2 steps', 'level'], ['1 block, 4 steps from the middle', '4 blocks, 1 step', 'level']], 'When the seesaw is level'), [
  ['mc', 2, 'What kind of simple machine is Ivy\'s ruler?', ['A lever', 'A wheel and axle', 'A screw', 'A wedge'],
    'It is a stiff bar that tips over one point. | A seesaw is the same kind of machine. | A bar that turns on a point is a lever.'],
  ['mc', 3, 'How can ONE block hold up FOUR blocks?', ['It is much farther from the middle.', 'It is much closer to the middle.', 'It is much heavier than the others.', 'It is stuck to the ruler with glue.'],
    'Look at the last row. How many steps away is each side? | The one block is 4 steps away. The four blocks are only 1 step away. | On a lever, a small weight can lift a big one if it is farther from the middle.'],
  ['mc', 4, 'Ivy puts 1 block at 6 steps on the left. Where must she put 2 blocks on the right to make the ruler level?', ['3 steps from the middle', '2 steps from the middle', '6 steps from the middle', '12 steps from the middle'],
    'Multiply the blocks by the steps on each side: 1 × 4 is the same as 2 × 2 and 4 × 1. | On the left, it is 1 × 6 = 6. | 2 × 3 = 6, so the two blocks must be at 3 steps.'],
  ['ebsr', 4, 'A dad and his little girl sit on a seesaw. How can they make it level?', ['Dad sits close to the middle, and the girl sits at the end.', 'Dad sits at the end, and the girl sits close to the middle.', 'Both sit at the ends, as far from the middle as they can.', 'Both sit close to the middle, on the same side of it.'],
    ['Which row of the table is most like this?', ['The row with 4 blocks at 1 step', 'The row with 1 block at 4 steps on both sides', 'The first row, with the same on both sides', 'None of the rows, because blocks are not people']],
    'Who is heavier? | Dad is. He is like the four blocks. | The four blocks must be close to the middle, and the one block far away. So Dad moves in, and the girl stays at the end.'],
  ['write', 3, 'You want to lift the lid of a paint can with a screwdriver. Tell how the screwdriver works as a lever.',
    ['Which point stays in its place?', 'Where do you push? What goes up?'],
    ['Says that the edge of the can is the point where it turns', 'Says that you push down on the long end', 'Says that the short end lifts the lid'],
    'One good answer: I put the tip of the screwdriver under the lid. The screwdriver sits on the edge of the can and turns there. I push the long end down, and the short end pushes the lid up. My small push makes a big push on the lid.\n\nWhy: My hand is far away from the turning point, and the lid is close to it. That makes the work easier.']]);

// ===== Circuits =====
set('OWL3.CIRCUIT', 'ps', 'p3bulbs', 'How Bright Is It?', [
  'Kim makes circuits with wires, batteries and small bulbs. In each circuit, everything is in one big loop.',
  'She changes the number of batteries and the number of bulbs. Then she looks at how bright the bulbs are.'],
  tbl(['Circuit', 'Batteries', 'Bulbs', 'Light'], [['1', '1', '1', 'bright'], ['2', '1', '2', 'dim'], ['3', '2', '1', 'very bright'], ['4', '2', '2', 'bright']], 'Kim\'s four circuits'), [
  ['mc', 2, 'What happens when Kim adds a BULB to Circuit 1?', ['The light gets dimmer.', 'The light gets brighter.', 'The light stays the same.', 'The light turns green.'],
    'Which circuit is like Circuit 1 but with one more bulb? | It is Circuit 2. It has 1 battery and 2 bulbs. | The light is dim there. The two bulbs must share the energy of one battery.'],
  ['mc', 3, 'Which two circuits show what one more BATTERY does?', ['Circuits 1 and 3', 'Circuits 1 and 2', 'Circuits 2 and 3', 'Circuits 3 and 4'],
    'Only the number of batteries may be different. | Circuits 1 and 3 both have 1 bulb. One has 1 battery, and the other has 2. | The light goes from bright to very bright.'],
  ['ebsr', 4, 'In Circuit 4, one of the two bulbs falls out. What happens to the other bulb?', ['It goes out.', 'It gets very bright.', 'It stays the same.', 'It blinks slowly.'],
    ['Why?', ['The loop has a gap, so electricity cannot flow.', 'The loop is shorter, so electricity flows faster.', 'The battery is empty, so there is no energy left.', 'The bulb is lonely, so it does not want to shine.']],
    'Everything is in ONE loop. What does a missing bulb leave in the loop? | It leaves a gap. | Electricity flows only if the loop is closed. So the other bulb goes out, too.'],
  ['mc', 4, 'Kim builds a circuit with 1 battery and 3 bulbs in one loop. How bright will the bulbs be?', ['Dimmer than in Circuit 2', 'Brighter than in Circuit 3', 'The same as in Circuit 1', 'The same as in Circuit 4'],
    'What happened when she went from 1 bulb to 2 bulbs with one battery? | The light got dimmer. | With a third bulb, the energy is shared by three. So the bulbs are even dimmer.'],
  ['write', 3, 'Kim wants to make a flashlight that is as bright as it can be. Which of her circuits should she use, and what else does she need so that she can turn it off?',
    ['Which circuit is the brightest?', 'Which part opens and closes a circuit?'],
    ['Chooses Circuit 3', 'Uses the table', 'Says that she needs a switch and what it does'],
    'One good answer: Kim should use Circuit 3. It has 2 batteries and 1 bulb, and it is very bright. She also needs a switch. The switch opens the loop, and then the light goes out.\n\nWhy: More batteries push more electricity through the bulb. A switch makes a gap in the loop.']]);

// ===== The human body =====
set('OWL3.BODY', 'ls', 'p3grip', 'Tired Fingers', [
  'Leo opens and closes a clothespin with two fingers as fast as he can. His sister counts how many times he can do it in 30 seconds.',
  'He does this three times in a row without a break. Then he rests for five minutes and tries one more time.'],
  tbl(['Try', 'Times in 30 seconds'], [['1', '42'], ['2', '33'], ['3', '25'], ['4, after a rest', '41']], 'Leo and the clothespin'), [
  ['mc', 2, 'What happened from Try 1 to Try 3?', ['His fingers got slower each time.', 'His fingers got faster each time.', 'His fingers did the same each time.', 'His fingers stopped after Try 1.'],
    'Read the first three numbers. | They are 42, 33 and 25. | They go down, so his fingers got slower. His muscles were tired.'],
  ['ebsr', 3, 'What did the REST do?', ['It helped his muscles to work well again.', 'It made his muscles more tired than before.', 'It made the clothespin easier to open.', 'It made no difference to his muscles.'],
    ['Which numbers show it?', ['25 before the rest and 41 after it', '42 at the start and 33 in Try 2', '33 in Try 2 and 25 in Try 3', '30 seconds in each of the tries']],
    'Compare the try before the rest with the try after it. | It was 25 before and 41 after. That is almost as good as the first try. | While he rests, blood brings fresh oxygen and energy to the muscles.'],
  ['drag', 3, 'Match each body part to its job when Leo opens the clothespin.', ['Brain', 'Muscles', 'Bones', 'Heart'], ['Tells the fingers to move', 'Pull on the bones', 'Give the fingers their shape', 'Pumps blood to the fingers'], [0, 1, 2, 3],
    'Which part is the boss? | The brain is. It sends messages to the muscles. | Muscles pull on bones, bones give shape, and the heart pumps blood that brings oxygen.'],
  ['mc', 4, 'Leo does this every day for a month. What will most likely change?', ['He will be able to do more in Try 3 than he can now.', 'He will be able to do less in Try 1 than he can now.', 'He will have more bones in his fingers than before.', 'He will not need any rest or sleep at all anymore.'],
    'What happens to muscles that are used often? | They get stronger, and they do not get tired so fast. | So Try 3 should get better. The number of bones does not change.'],
  ['write', 3, 'Your team has a soccer game and then another one right after it. What should the players do between the games? Use Leo\'s test.',
    ['What happened to tired muscles?', 'What helped Leo?'],
    ['Says that the players should rest and drink water', 'Uses numbers from the test', 'Tells how a rest helps the muscles'],
    'One good answer: The players should rest and drink water. Leo went down to 25 when he did not stop. After five minutes of rest, he was back at 41. The players\' legs need a rest, too, so that they can run fast again.\n\nWhy: Muscles need time to get new energy and oxygen from the blood.']]);

// ===== The tiny particles in matter =====
set('OWL3.PARTICLE', 'ps', 'p3ballo', 'The Balloon on the Bottle', [
  'A teacher pulls a balloon over the top of an empty bottle. The bottle is not really empty. It is full of air, and air is made of tiny particles that move all the time.',
  'She puts the bottle into warm water, and then into ice water. Nobody opens the bottle or the balloon.'],
  tbl(['Step', 'The bottle is in', 'The balloon'], [['1', 'the air of the room', 'hangs down'], ['2', 'warm water', 'stands up and gets round'], ['3', 'ice water', 'gets small and hangs down']], 'What the class sees'), [
  ['mc', 2, 'What made the balloon get round in Step 2?', ['The warm air inside needed more space.', 'The warm water went into the balloon.', 'The teacher blew air into the balloon.', 'The balloon was made of warm rubber.'],
    'Nobody opened the bottle, so nothing new came in. What changed? | The air in the bottle got warm. | Warm air spreads out, so some of it pushed into the balloon.'],
  ['ebsr', 4, 'What do the particles of air do when they get warmer?', ['They move faster and spread out.', 'They move slower and come closer.', 'They stop moving and stick together.', 'They grow and turn into water.'],
    ['Which step shows that the opposite happens when they get COLD?', ['Step 3, when the balloon gets small', 'Step 2, when the balloon gets round', 'Step 1, when the bottle is in the room', 'None of the steps in the table shows it']],
    'Think of children who run around. They need more space than children who stand still. | Warm particles move faster, so the air takes up more space. | In ice water, they slow down and come closer, so the balloon gets small.'],
  ['mc', 3, 'Is there more air in the bottle and the balloon in Step 2 than in Step 1?', ['No, it is the same air, but it takes up more space.', 'Yes, because new air came in through the glass.', 'Yes, because warm water always turns into air.', 'No, because the air went out through the rubber.'],
    'Could any air get in or out? | No. The balloon closes the bottle. | So the number of particles is the same. They only spread out.'],
  ['mc', 4, 'A basketball is left outside on a very cold night. In the morning, it feels soft. What is the best way to make it hard again without a pump?', ['Bring it into a warm room', 'Put it into the refrigerator', 'Leave it outside in the snow', 'Paint it with a warm color'],
    'What did the cold do to the air in the ball? | The particles slowed down and came closer, as in Step 3. | In a warm room, they move faster and push on the ball again. So it gets harder.'],
  ['write', 3, 'A label on a spray can says, "Keep away from heat." Use the balloon to explain why this is important.',
    ['What does air or gas do when it gets warm?', 'Can a metal can stretch like a balloon?'],
    ['Says that warm gas pushes out more', 'Says that a can does not stretch like a balloon', 'Says that the can could burst'],
    'One good answer: There is gas in the can. When gas gets warm, it needs more space, just as in Step 2, when the balloon got round. A metal can does not stretch like a balloon. If the gas pushes too hard, the can could burst, and that is dangerous.\n\nWhy: Warm particles move faster and push harder on the sides.']]);

// ===== Land, water, air and life on Earth =====
set('OWL3.SPHERE', 'es', 'p3climb', 'Up the Mountain', [
  'A family climbs a high mountain in summer. At each stop, they measure how warm the air is and write down what grows there.',
  'They start in a valley with a river. The top of the mountain is 3,000 meters higher.'],
  tbl(['Meters up', 'Air', 'What they see'], [['0', '25°C', 'a river and big leafy trees'], ['1,000', '19°C', 'tall pine trees'], ['2,000', '12°C', 'small, low bushes'], ['3,000', '5°C', 'bare rock and some snow']], 'Four stops on the way up'), [
  ['mc', 2, 'What happens to the AIR as the family climbs?', ['It gets colder.', 'It gets warmer.', 'It stays the same.', 'It turns into water.'],
    'Read the column for the air from top to bottom. | It is 25, 19, 12 and 5 degrees. | The numbers go down, so the air gets colder.'],
  ['mc', 3, 'About how much colder does it get for each 1,000 meters?', ['About 6 or 7 degrees', 'About 1 or 2 degrees', 'About 12 or 13 degrees', 'About 20 or 25 degrees'],
    'Take the numbers away from each other: 25 − 19, 19 − 12 and 12 − 5. | You get 6, 7 and 7. | So it is about 6 or 7 degrees for each 1,000 meters.'],
  ['ebsr', 4, 'Why are there no trees at the top?', ['It is too cold there, and there is almost no soil.', 'It is too warm there, and there is too much soil.', 'People have carried all of the trees down the hill.', 'Trees grow only next to a river and never on a hill.'],
    ['Which facts from the table help you?', ['5°C, bare rock and snow', '25°C, a river and big trees', '19°C and tall pine trees', '0 meters and a river']],
    'What do trees need to grow? | They need soil, water and warm months. | At the top, it is only 5°C in summer, and there is bare rock. So trees cannot grow there.'],
  ['drag', 3, 'Match each thing to its part of Earth.', ['The river', 'The bare rock', 'The cold wind', 'The pine trees'], ['Water', 'Land', 'Air', 'Living things'], [0, 1, 2, 3],
    'Earth has four big parts: land, water, air and living things. | A river is water. Rock is land. Wind is air that moves. | Pine trees grow, so they are living things.'],
  ['write', 3, 'The snow at the top melts on warm days. How can this help the plants and animals in the valley?',
    ['Where does the melted snow go?', 'What do plants and animals need?'],
    ['Says that the water runs down the mountain', 'Says that it feeds the river', 'Says that plants or animals use the water'],
    'One good answer: The snow melts and runs down the mountain. It flows into the river in the valley. The big trees take in the water with their roots, and animals drink it, even when it does not rain.\n\nWhy: Land, water, air and living things work together. What happens at the top changes life in the valley.']]);

// ===== People, pollution and nature =====
set('OWL3.IMPACT', 'es', 'p3trash', 'A Cleaner Park', [
  'There is a lot of trash in the park. A class wants to find out what helps the most. The children count the pieces of trash on the grass each Friday.',
  'In Week 2, the town puts up two trash cans. In Week 3, the children also hang up signs with pictures of the animals that live in the park.'],
  tbl(['Week', 'What was new', 'Trash on the grass'], [['1', 'nothing', '80 pieces'], ['2', '2 trash cans', '45 pieces'], ['3', '2 trash cans and signs', '20 pieces']], 'Friday counts'), [
  ['mc', 2, 'How much LESS trash was on the grass in Week 3 than in Week 1?', ['60 pieces', '20 pieces', '35 pieces', '100 pieces'],
    'Take the number for Week 3 away from the number for Week 1. | 80 − 20 = 60. | So there were 60 fewer pieces of trash.'],
  ['mc', 3, 'Why did the children count in Week 1, before anything was new?', ['To have a number that they could compare with', 'To make the park look clean on the first day', 'To find out how many trash cans they could buy', 'To show that nobody comes to the park at all'],
    'How would they know if the cans helped? | They need to know how much trash there was before. | Then they can see if the number goes down.'],
  ['ebsr', 4, 'Did the SIGNS help?', ['Yes, the trash went down again.', 'No, the trash went up again.', 'No, the trash stayed the same.', 'Yes, the trash was all gone.'],
    ['Which numbers show it?', ['45 in Week 2 and 20 in Week 3', '80 in Week 1 and 45 in Week 2', '2 trash cans in Week 2', '3 weeks and 3 counts']],
    'The cans were there in both weeks. What was new in Week 3? | The signs were new. | The trash went from 45 to 20 pieces. So the signs most likely helped, too.'],
  ['mc', 4, 'How can trash in a park hurt animals?', ['They may eat it or get stuck in it.', 'They may learn to read the signs.', 'They may use it to pay for food.', 'They may grow taller than trees.'],
    'What might a duck think a small piece of plastic is? | It might think that it is food. | Animals can get sick from eating trash, and they can get caught in strings or rings.'],
  ['write', 3, 'It rained on the Friday of Week 3, and few people were in the park. Does this change what you think about the signs? What should the class do next?',
    ['Could there be another reason for less trash?', 'How can the class be more sure?'],
    ['Says that the rain could also be a reason', 'Says to count again on other Fridays', 'Says what the result would show'],
    'One good answer: Yes, it does. Maybe there was less trash because few people came in the rain, and not because of the signs. The class should count again on two or three sunny Fridays. If the number stays low, the signs help.\n\nWhy: In a good test, only one thing changes. If two things change, you cannot be sure which one it was.']]);
}
