/* Listening and research questions for grades 3-5 (shared band), for state tests that score them, such as
   Smarter Balanced ELA Claim 3 (Listening: the child hears a short clip, then answers) and Claim 4 (Research:
   choosing useful sources, finding supporting details, paraphrasing). Pools 'LR-R3', 'LR-R4', 'LR-R5'.
   Every clip, source and question is Owlmark's own. Correct choice first (shuffled with a fixed seed). */
{
const { put } = window.OWL_STATE.lib;
const L = (id, psg, cc, diff, stem, choices, why) => ({ id: 'lr-' + id, cat: 'listen', type: 'mc', diff, align: { CCSS: cc }, psg, stem, choices, answer: 0, why });
const RS = (id, psg, cc, diff, stem, choices, why) => ({ id: 'lr-' + id, cat: 'research', type: 'mc', diff, align: { CCSS: cc }, psg, stem, choices, answer: 0, why });
const clip = (title, intro, paras, diff = 2) => ({ title, intro, paras, diff, listen: true });

const passages = {
  'lr-humm': clip('Tiny Wings, Fast Hearts', 'You will listen to a short talk about hummingbirds.', [
    'Hummingbirds are the smallest birds in the world. Some weigh less than a penny.',
    'They get their name from the humming sound their wings make. A hummingbird can flap its wings more than fifty times every second. That is so fast that the wings look like a blur.',
    'All that flapping takes a lot of energy. A hummingbird\'s heart can beat more than one thousand times a minute while it flies. To get enough energy, it drinks sweet nectar from hundreds of flowers every day.',
    'At night, a hummingbird saves energy by going into a deep sleep called torpor. Its body cools down and its heart slows until morning.']),
  'lr-kite': clip('The Kite in the Oak Tree', 'You will listen to a story.', [
    'Mia had built her kite with her grandfather. It was red with a long yellow tail.',
    'On the first windy day, she ran across the park and let the string out. The kite climbed higher and higher. Then a strong gust pulled the string right out of her hands.',
    'The kite sailed over the pond and caught in the top branches of a tall oak tree. Mia\'s eyes filled with tears.',
    'Her grandfather did not climb the tree. Instead, he smiled and said, "Every kite maker loses a kite. Now you know how to build the next one even better." The next Saturday, Mia and her grandfather built a new kite with a stronger string.']),
  'lr-fair': clip('Book Fair Announcement', 'You will listen to a morning announcement at a school.', [
    'Good morning, Pine Hill students! Our book fair starts next Monday in the library.',
    'The fair will be open before school, from 7:30 to 8:00, and during your class library time. On Thursday, it will also be open from 5:00 to 7:00 in the evening so families can come together.',
    'Books cost between three and ten dollars. If you bring a book from home to donate, you will get a free bookmark.',
    'All the money the fair raises will buy new books for our classrooms. Happy reading!']),
  'lr-pencil': clip('How a Pencil Is Made', 'You will listen to a short talk about how pencils are made.', [
    'Have you ever wondered how the "lead" gets inside a pencil? First, here is a surprise: pencil lead is not lead at all. It is made of graphite, a soft gray mineral, mixed with clay.',
    'Workers mix the graphite and clay with water, press the mixture into thin rods and bake them in a very hot oven.',
    'Next, a machine cuts a block of wood into thin slats and carves small grooves in them. The baked rods are laid in the grooves, and a second slat is glued on top like a sandwich.',
    'Finally, the sandwich is cut into separate pencils, which are sanded, painted and stamped. An eraser is added at the end.']),
  'lr-gardeners': clip('The Two Gardeners', 'You will listen to a fable.', [
    'Two neighbors each planted a garden in the spring. The first gardener watered his plants every morning, pulled the weeds and tied the tomato vines to sticks.',
    'The second gardener planted his seeds and then lay in his hammock. "Rain will water them," he said. "Why work so hard?"',
    'By midsummer, the first garden was full of red tomatoes and green beans. The second garden was a tangle of weeds with only a few small, dry beans.',
    'The second gardener sighed. "Next year," he said, "I will spend less time in my hammock and more time in my garden."']),
  'lr-leaves': clip('Why Leaves Change Color', 'You will listen to a talk about leaves.', [
    'In the fall, many trees change from green to yellow, orange and red. Why does this happen?',
    'All summer, leaves are filled with a green material called chlorophyll. Chlorophyll helps the tree use sunlight to make food. There is so much green that it hides the other colors in the leaf.',
    'In the fall, the days get shorter and cooler. The tree stops making chlorophyll, and the green fades away. Now the yellow and orange colors that were hiding all along can be seen.',
    'Some leaves, like maple leaves, also make new red colors in the fall. Soon the leaves drop, and the tree rests until spring.'])
};

const items = [
  L('humm-1', 'lr-humm', 'SL.4.2', 1, 'What is the talk mostly about?', ['How hummingbirds\' tiny bodies use and save energy', 'How to build a bird feeder', 'Why hummingbirds sing songs', 'Where hummingbirds go when the winter gets too cold'],
    'Think about what every part of the talk was about.\nIt told about their size, fast wings, fast heart, drinking nectar and sleeping deeply.\nAll of these are about how hummingbirds use or save energy.\nThe talk never mentioned feeders, songs or winter trips.\nWhy? The main idea connects all the details you heard.'),
  L('humm-2', 'lr-humm', 'SL.4.2', 2, 'According to the speaker, why does a hummingbird drink nectar from hundreds of flowers each day?', ['To get enough energy for its fast wings and heart', 'To make honey for its nest', 'To clean its feathers', 'To carry food back to the other birds in its nest'],
    'The speaker said flapping takes a lot of energy.\nThen the speaker said that to get enough energy, the bird drinks nectar from hundreds of flowers.\nSo nectar gives it energy.\nWhy? Listening for words like "to get" helps you find a reason.'),
  L('humm-3', 'lr-humm', 'SL.4.2, L.4.4', 2, 'What does the word "torpor" mean in the talk?', ['A deep sleep that saves energy', 'A kind of flower', 'A very fast flight from one flower to the next', 'A hummingbird\'s nest'],
    'The speaker said a hummingbird saves energy by going into a deep sleep called torpor.\nThe words right before "torpor" tell what it is: a deep sleep.\nThe speaker also said its body cools and its heart slows.\nWhy? Speakers often explain a new word right next to it.'),
  L('kite-1', 'lr-kite', 'SL.3.2, RL.3.2', 2, 'What lesson does Mia\'s grandfather want her to learn?', ['Mistakes and losses can help you do better next time.', 'Kites should never be flown in the wind.', 'Climbing trees is dangerous, even to get a kite back.', 'Red is the best color for a kite.'],
    'The grandfather said every kite maker loses a kite and now she can build the next one better.\nThen they built a new kite with a stronger string.\nSo losing the kite helped them improve.\nWhy? A character\'s words at the end of a story often show the lesson.'),
  L('kite-2', 'lr-kite', 'SL.3.2', 1, 'What happened right after a strong gust of wind blew?', ['The string was pulled out of Mia\'s hands.', 'Mia built a new kite with a longer tail.', 'Her grandfather climbed the tree.', 'Mia painted the kite red.'],
    'The story said that a strong gust pulled the string right out of her hands.\nAfter that, the kite flew over the pond into the tree.\nBuilding a new kite happened the next Saturday, much later.\nWhy? Listening for the order of events helps you retell a story.'),
  L('kite-3', 'lr-kite', 'SL.3.2', 2, 'How does Mia feel when the kite gets stuck in the tree?', ['Sad', 'Proud', 'Bored', 'Angry at her grandfather'],
    'The speaker said Mia\'s eyes filled with tears.\nTears show she is sad.\nNothing in the story shows pride, boredom or anger at her grandfather.\nWhy? You can figure out feelings from what a character does.'),
  L('fair-1', 'lr-fair', 'SL.3.3', 1, 'What is the main purpose of the announcement?', ['To give students information about the book fair', 'To tell a story about a library that lost its books', 'To teach students how to read', 'To ask students to clean the library'],
    'The speaker told when the fair starts, when it is open, how much books cost and where the money goes.\nAll of that is information about the book fair.\nWhy? An announcement usually gives listeners information they need.'),
  L('fair-2', 'lr-fair', 'SL.3.3', 2, 'When can families come to the book fair together?', ['Thursday from 5:00 to 7:00 in the evening', 'Monday from 7:30 to 8:00 in the morning, before class', 'Only during class library time', 'Saturday morning'],
    'The speaker said that on Thursday the fair is also open from 5:00 to 7:00 so families can come together.\nThe morning time is before school, and library time is during class.\nWhy? Listening for key words like "families" helps you find the right detail.'),
  L('fair-3', 'lr-fair', 'SL.3.3', 2, 'How can a student get a free bookmark?', ['By bringing a book from home to donate', 'By buying three books', 'By coming on Thursday', 'By reading a whole book in the library'],
    'The speaker said that if you bring a book from home to donate, you get a free bookmark.\nThe other choices were not said.\nWhy? Listen closely to "if... then" sentences; they tell how to get something.'),
  L('pen-1', 'lr-pencil', 'SL.5.2', 2, 'What surprising fact does the speaker share at the beginning?', ['Pencil "lead" is really graphite mixed with clay.', 'Pencils are made of plastic.', 'Erasers are made of the same wood as the pencils.', 'Pencils are baked in the sun.'],
    'The speaker said "here is a surprise" and then said pencil lead is not lead at all.\nIt is graphite, a soft gray mineral, mixed with clay.\nWhy? Speakers often signal an important fact with words like "here is a surprise."'),
  L('pen-2', 'lr-pencil', 'SL.5.2', 2, 'Which step happens right after the rods are laid in the grooves of the wood?', ['A second slat is glued on top.', 'The rods are baked in an oven.', 'The pencils are painted.', 'The graphite is mixed with clay.'],
    'The steps in order were: mix and bake the rods, cut and groove the wood, lay the rods in the grooves, glue a second slat on top, then cut, sand, paint and stamp.\nRight after the rods are laid in, a second slat is glued on top.\nWhy? Words like first, next and finally help listeners follow steps.'),
  L('pen-3', 'lr-pencil', 'SL.5.2', 3, 'Why does the speaker compare the wood and rods to a sandwich?', ['To help listeners picture the rods between two slats of wood', 'To show that pencils were first made by people who baked bread', 'To explain why pencils are yellow', 'To tell how erasers are made'],
    'A sandwich has a filling between two pieces of bread.\nIn a pencil, the graphite rods are between two slats of wood.\nThe comparison helps you picture the layers.\nWhy? Comparing something new to something familiar makes it easier to understand.'),
  L('gard-1', 'lr-gardeners', 'SL.4.2, RL.4.2', 1, 'What is the lesson of the fable?', ['Hard work leads to good results.', 'Rain is better than watering.', 'Hammocks are comfortable.', 'Tomatoes grow faster than beans.'],
    'The gardener who worked every day had a full garden.\nThe one who rested had weeds and a few dry beans.\nAt the end, the lazy gardener decided to work more.\nWhy? Fables teach a lesson by comparing characters\' choices.'),
  L('gard-2', 'lr-gardeners', 'SL.4.2', 2, 'Why didn\'t the second gardener water his plants?', ['He thought the rain would do it for him.', 'He wanted to see which plants were strongest.', 'He was on a trip.', 'His plants did not need water.'],
    'The second gardener said, "Rain will water them. Why work so hard?"\nSo he expected the rain to water his plants.\nWhy? A character\'s words tell you why they act the way they do.'),
  L('gard-3', 'lr-gardeners', 'SL.4.2', 2, 'How are the two gardens different by midsummer?', ['One is full of vegetables and the other is full of weeds.', 'Both are full of tomatoes, but one has a taller fence.', 'Both are full of weeds.', 'One has flowers and the other has trees.'],
    'The speaker said the first garden was full of red tomatoes and green beans.\nThe second was a tangle of weeds with only a few small, dry beans.\nWhy? Comparing details helps you see the lesson.'),
  L('leaf-1', 'lr-leaves', 'SL.5.2', 2, 'According to the speaker, why can\'t we see yellow and orange in leaves during the summer?', ['The green chlorophyll hides the other colors.', 'The leaves have no other colors in summer.', 'The summer sun is so bright that they fade.', 'The leaves are too small.'],
    'The speaker said there is so much green that it hides the other colors.\nThe yellow and orange were "hiding all along."\nWhy? Listen for cause words like "so much... that."'),
  L('leaf-2', 'lr-leaves', 'SL.5.2', 2, 'What causes trees to stop making chlorophyll in the fall?', ['The days get shorter and cooler.', 'The leaves turn red.', 'The roots get too much rain in the fall.', 'Animals eat the leaves.'],
    'The speaker said that in the fall, the days get shorter and cooler, and the tree stops making chlorophyll.\nThe leaves turning colors happens after that.\nWhy? A cause comes before its effect.'),
  L('leaf-3', 'lr-leaves', 'SL.5.2', 3, 'How do maple leaves differ from other leaves, according to the speaker?', ['They also make new red colors in the fall.', 'They stay green all winter.', 'They have no chlorophyll.', 'They fall off in the summer, before the cold.'],
    'The speaker said some leaves, like maple leaves, also make new red colors in the fall.\nOther leaves show colors that were hiding.\nWhy? Words like "also" signal an extra detail about one example.')
];

// Research sets: a student is researching a topic and has some sources. Questions ask which source and which detail help.
const src = (title, intro, paras, diff = 2) => ({ title, intro, paras, diff });
Object.assign(passages, {
  'lr-r-penguin': src('Research: How Do Penguins Stay Warm?', 'Jordan is writing a report about how emperor penguins stay warm. Read the sources Jordan found.', [
    '## Source 1: "Built for the Cold" (science magazine)', 'Emperor penguins have a thick layer of fat under their skin called blubber. They also have four layers of tightly packed feathers. Oil on the feathers keeps out icy water.',
    '## Source 2: "The Penguin Huddle" (nature website)', 'In the coldest storms, thousands of penguins crowd together in a huddle. Penguins on the outside slowly move to the warm middle, then back out, so everyone takes a turn in the center.',
    '## Source 3: "Penguin Plush Sale!" (toy store ad)', 'Our soft penguin toys are on sale this week only. Buy one, get one half off!']),
  'lr-r-skate': src('Research: Should Our Town Build a Skate Park?', 'Ava is writing an opinion article for the town newspaper. Read her notes from three sources.', [
    '## Source 1: Town survey of 400 families', 'Sixty percent of families said they would visit a skate park at least once a month. The most common reason was "a safe place for kids to skate."',
    '## Source 2: Town Council budget report', 'A small skate park would cost about $250,000. The town has $300,000 set aside for new parks this year.',
    '## Source 3: A post on a skateboarding blog', 'Skateboarding is the coolest sport ever. My favorite trick is the kickflip!']),
  'lr-r-bike': src('Research: The History of the Bicycle', 'Leo is writing a report about how bicycles changed over time. Read the sources.', [
    '## Source 1: Encyclopedia entry', 'One of the first bicycles, built in 1817, had no pedals. Riders pushed it along with their feet. In the 1870s, the "high-wheeler" had a giant front wheel. By the 1890s, the "safety bicycle" had two wheels of the same size and a chain, much like bikes today.',
    '## Source 2: Interview with a bike shop owner', '"Today, many people ride electric bikes," said Ms. Ortiz. "A small motor helps you pedal up hills."',
    '## Source 3: A story called "Benny the Talking Bike"', 'Benny the bike rolled out of the garage and said, "Let\'s go on an adventure!"']),
  'lr-r-fish': src('Research: Caring for a Goldfish', 'Maya is writing a how-to guide about keeping a goldfish healthy. Read her sources.', [
    '## Source 1: Pet care guide from an animal hospital', 'Goldfish need clean water. Change about one fourth of the water each week. Feed them a small pinch of fish food once or twice a day; uneaten food makes water dirty.',
    '## Source 2: Maya\'s notes from the pet store', 'A goldfish needs a tank of at least 20 gallons, not a small bowl. A filter keeps the water clean.',
    '## Source 3: A poem called "Goldie"', 'Goldie swims in circles, a sunset in my room.'])
});
items.push(
  RS('peng-1', 'lr-r-penguin', 'W.4.8', 1, 'Which source would be LEAST useful for Jordan\'s report?', ['Source 3', 'Source 1', 'Source 2', 'All of them are equally useful'],
    'Jordan\'s report is about how penguins stay warm.\nSources 1 and 2 give facts about blubber, feathers and huddling.\nSource 3 is an ad for toys and has no facts about real penguins.\nSo Source 3 is least useful.\nWhy? Good researchers choose sources that give facts about the topic.'),
  RS('peng-2', 'lr-r-penguin', 'W.4.8', 2, 'Which detail from Source 1 best supports the idea that penguins\' bodies are made for icy water?', ['Oil on the feathers keeps out icy water.', 'Thousands of penguins crowd together.', 'Our soft penguin toys are on sale.', 'Penguins take turns in the center of the group.'],
    'The idea is about penguins\' bodies and icy water.\nSource 1 says oil on the feathers keeps out icy water.\nThe huddle details are from Source 2, and the toy sale is from Source 3.\nWhy? Evidence must match the exact idea you are supporting.'),
  RS('peng-3', 'lr-r-penguin', 'W.4.8', 3, 'Which sentence best paraphrases Source 2?', ['Penguins keep warm by crowding together and taking turns in the warm middle.', 'Penguins have blubber and four layers of feathers, so they do not need other penguins.', 'Penguins like storms.', '"Penguins on the outside slowly move to the warm middle."'],
    'To paraphrase means to say the same idea in your own words.\nSource 2 says penguins huddle and take turns in the warm center.\nThe correct choice says that in new words.\nOne choice is from Source 1, one is wrong, and one copies the exact words with quotation marks.\nWhy? Paraphrasing shows you understood the source and keeps you from copying.'),
  RS('peng-4', 'lr-r-penguin', 'W.4.7', 2, 'Jordan wants to find more information online. Which search would work best?', ['emperor penguin blubber feathers cold', 'penguin toys', 'cold', 'how to draw a penguin step by step for kids'],
    'Jordan needs facts about how penguins stay warm.\nThe best search uses specific key words: emperor penguin, blubber, feathers, cold.\n"Cold" alone is too broad, and toys or drawing are off topic.\nWhy? Specific key words find more useful results.'),
  RS('skate-1', 'lr-r-skate', 'W.5.8', 2, 'Which source gives the strongest evidence that many families want a skate park?', ['Source 1', 'Source 2', 'Source 3', 'None of the sources'],
    'Evidence that families want it should come from asking families.\nSource 1 is a survey of 400 families, and 60% said they would visit.\nSource 2 is about money, and Source 3 is one person\'s opinion about tricks.\nWhy? Surveys of many people are strong evidence of what people want.'),
  RS('skate-2', 'lr-r-skate', 'W.5.8', 2, 'Which fact from Source 2 could Ava use to argue that the town can afford a skate park?', ['The town has $300,000 set aside for parks, and the skate park would cost about $250,000.', 'Sixty percent of the families in the town said that they would visit a new skate park.', 'A kickflip is a popular trick that skaters can learn faster if they have a safe place.', 'Many kids now skate in parking lots and streets, where there are cars and it is not safe.'],
    'Affording something means having enough money for it.\nSource 2 says the park costs about $250,000 and the town has $300,000 set aside.\n$300,000 is more than $250,000, so the town can afford it.\nWhy? Numbers from an official budget are strong evidence about cost.'),
  RS('skate-3', 'lr-r-skate', 'W.5.8', 3, 'Why is Source 3 not a good source for Ava\'s article?', ['It gives a personal opinion about tricks, not facts about the town\'s park.', 'It was written by an expert, so it may be too difficult for most readers.', 'It has so many numbers that readers may not understand what they mean.', 'It comes from the Town Council, which has not made up its mind on the park.'],
    'Ava needs facts about whether the town should build a park.\nSource 3 only says skateboarding is cool and names a favorite trick.\nThat is a personal opinion with no facts about the town.\nWhy? Researchers check whether a source is reliable and on topic.'),
  RS('skate-4', 'lr-r-skate', 'W.5.7', 2, 'What question could Ava research next to make her argument stronger?', ['Where in town could a skate park safely be built?', 'What is the oldest skateboard?', 'What color are most of the skateboards sold in stores?', 'Who invented the kickflip?'],
    'Ava is arguing the town should build a skate park.\nKnowing a safe place to build it would help answer a question readers will have.\nThe other questions are about skateboard history or colors.\nWhy? Good research questions help answer what readers will want to know.'),
  RS('bike-1', 'lr-r-bike', 'W.4.8', 1, 'Which source would be LEAST helpful for Leo\'s report?', ['Source 3', 'Source 1', 'Source 2', 'Source 1 and Source 2'],
    'Leo\'s report is about real changes in bicycles over time.\nSource 1 gives history, and Source 2 gives facts about bikes today.\nSource 3 is a made-up story about a talking bike.\nWhy? Fiction is not a good source of facts for a report.'),
  RS('bike-2', 'lr-r-bike', 'W.4.8', 2, 'Which detail shows how early bicycles were different from bikes today?', ['The 1817 bicycle had no pedals, so riders pushed it with their feet.', 'Many people now ride electric bikes, which have a motor and a battery.', 'Bikes became popular because they were a cheap and quick way to travel.', 'Benny pushed his new bike out of the garage and rode it down the street.'],
    'Leo wants to show how bikes changed.\nA bike with no pedals is very different from bikes today.\nThe electric bike is about today, and Benny is fiction.\nWhy? Choose details that directly show the idea you want to prove.'),
  RS('bike-3', 'lr-r-bike', 'W.4.8', 3, 'Leo wants to organize his report in time order. Which list puts the bikes in the right order?', ['bike with no pedals → high-wheeler → safety bicycle → electric bike', 'safety bicycle → high-wheeler → bike with no pedals → electric bike', 'electric bike → safety bicycle → high-wheeler → bike with no pedals', 'high-wheeler → bike with no pedals → electric bike → safety bicycle'],
    'Use the dates in Source 1: 1817 (no pedals), 1870s (high-wheeler), 1890s (safety bicycle).\nSource 2 says electric bikes are used today, which is the newest.\nSo the order is no pedals, high-wheeler, safety bicycle, electric bike.\nWhy? Time order helps readers follow history.'),
  RS('bike-4', 'lr-r-bike', 'W.4.8', 2, 'How should Leo give credit for the quote from the bike shop owner?', ['Name Ms. Ortiz and say she was interviewed.', 'Use her words without saying who said them.', 'Change her words and say they are his own.', 'Leave the quote out of the list of sources.'],
    'When you use someone else\'s words, you must say who said them.\nLeo should name Ms. Ortiz and say the words came from an interview.\nUsing them without credit, or calling them his own, is not honest.\nWhy? Giving credit to sources is part of honest research.'),
  RS('fish-1', 'lr-r-fish', 'W.3.8', 1, 'Which source is the most trustworthy for Maya\'s how-to guide?', ['Source 1, because it comes from an animal hospital', 'None, because all sources are the same', 'Source 3, because a poem is easy to remember', 'Source 3, because it is short'],
    'Maya needs facts about keeping a goldfish healthy.\nAn animal hospital has experts who care for pets.\nA poem is creative writing, not a fact source.\nWhy? Trustworthy sources come from people who know the topic well.'),
  RS('fish-2', 'lr-r-fish', 'W.3.8', 2, 'Which detail should Maya include in a step about feeding?', ['Feed a small pinch once or twice a day, because uneaten food makes water dirty.', 'Goldie swims in circles when she sees me come, because she knows I have her food.', 'A goldfish needs a 20-gallon tank, because it can grow much bigger than you think.', 'Change about one fourth of the water each week, so that the tank stays clean.'],
    'The step is about feeding.\nSource 1 tells how much and how often to feed, and why.\nThe tank and water details belong in other steps, and the poem is not a fact.\nWhy? Each step of a how-to should use details about that step.'),
  RS('fish-3', 'lr-r-fish', 'W.3.8', 2, 'Which two sources both give information about keeping the water clean?', ['Source 1 and Source 2', 'Source 2 and Source 3', 'Source 1 and Source 3', 'Only Source 3'],
    'Source 1 says to change part of the water and not leave food in it.\nSource 2 says a filter keeps the water clean.\nSource 3 is a poem about Goldie swimming.\nWhy? Comparing sources helps you find information that agrees.'),
  RS('fish-4', 'lr-r-fish', 'W.3.7', 3, 'Maya wonders how long goldfish live. What is the best way to find out?', ['Look it up in a pet care guide from experts', 'Read the poem again', 'Guess a number', 'Ask a friend who likes fish but has never had one'],
    'Maya has a new research question.\nThe best answer will come from a reliable source with facts, like an expert pet care guide.\nThe poem has no facts, and guessing or asking someone without knowledge is not reliable.\nWhy? Research means finding answers from trustworthy sources.')
);

for (const g of ['R3', 'R4', 'R5']) put('LR-' + g, g === 'R3' ? passages : {}, items.map(it => ({ ...it, choices: it.choices.slice() })));
}
