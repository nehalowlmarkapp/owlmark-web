/* Richer formats for the listening and research sets (added 2026-12-22).
   Nick's captures of the California Smarter Balanced ELA practice tests show that only about half of the questions
   are plain one-answer multiple choice. Listening and research questions there are often "choose two" or two-part
   (answer, then the detail that proves it). Our listening and research sets were all plain multiple choice.
   Each question here is an ALTERNATE for one existing multiple-choice question (its "twin") in pools LR-R3..R8 and
   RX-R3..R8. A profile with alt: true (Smarter Balanced) gets the alternate and not its twin; every other state
   keeps the plain question, so those tests do not change (app.js setup). Loaded after listen-research.js,
   listen-68.js and research-x.js. Every question is Owlmark's own, written from our own clips and sources. */
{
const ST = window.OWL_STATE, { rng } = ST.lib;
// Mix choices (the right ones first in c, nOk of them) with a fixed seed.
function mix(id, c, nOk){
  const r = rng('owl-alt-' + id), order = c.map((_, j) => j);
  for (let i = order.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const ok = order.map((o, k) => o < nOk ? k : -1).filter(k => k >= 0);
  return { choices: order.map(o => c[o]), answer: nOk === 1 ? ok[0] : ok };
}
const defs = [];
// Choose two: M(twin id, question, [two right answers], [three wrong], hint, evidence line, why-not line)
const M = (swap, stem, right, wrong, hint, ev, not) => defs.push({ swap, build: id => ({ type: 'multi', n: 2, stem: stem + ' Choose <b>two</b> answers.', ...mix(id, [...right, ...wrong], 2),
  why: `${hint}\n${ev}\nSo the two answers are “${right[0]}” and “${right[1]}”\n${not}\nWhy two answers? Some questions have more than one correct detail, so check every choice before you move on.` }) });
// Two-part: E(twin id, [Part A question, right, wrong x3], [Part B question, right, wrong x3], hint, Part A line, Part B line)
const E = (swap, A, B, hint, evA, evB) => defs.push({ swap, build: id => ({ type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.',
  parts: [{ type: 'mc', stem: A[0], ...mix(id + 'a', A.slice(1), 1) }, { type: 'mc', stem: B[0], ...mix(id + 'b', B.slice(1), 1) }],
  why: `${hint}\nPart A: ${evA}\nPart B: ${evB}\nWhy two parts? A strong answer needs proof. Part B is the detail that proves Part A.` }) });
const LISTEN = 'You need two answers. Think back to the part of the recording that talks about this, and play it again if you need to.';
const TWO = 'Answer Part A first. Then look for the detail that proves your answer.';

/* ---------- Listening, grades 3-5 (pools LR-R3, LR-R4, LR-R5) ---------- */
M('lr-humm-2', 'Which facts from the talk show that a hummingbird uses a lot of energy?', ['It flaps its wings more than fifty times every second.', 'Its heart can beat more than one thousand times a minute while it flies.'],
  ['It weighs less than a penny.', 'It goes into a deep sleep at night.', 'It is the smallest bird in the world.'], LISTEN,
  'The speaker said “all that flapping takes a lot of energy,” and then told how fast the heart beats in flight.',
  'Why not the deep sleep? Sleeping deeply is how the bird saves energy. It does not use energy up.');
E('lr-humm-3', ['What does a hummingbird do at night to save energy?', 'It goes into a deep sleep called torpor.', 'It drinks nectar from night flowers.', 'It flaps its wings more slowly.', 'It flies to a warmer place.'],
  ['Which detail from the talk tells what happens to its body during that time?', 'Its body cools down and its heart slows.', 'Its wings look like a blur.', 'It visits hundreds of flowers.', 'It weighs less than a penny.'], TWO,
  'The speaker said that at night a hummingbird saves energy by going into a deep sleep called torpor.', 'Right after that, the speaker said, “Its body cools down and its heart slows until morning.”');
M('lr-kite-2', 'Which events happen <b>after</b> the kite gets stuck in the tree?', ['Mia’s eyes fill with tears.', 'Mia and her grandfather build a new kite.'],
  ['Mia runs across the park and lets the string out.', 'The kite climbs higher and higher.', 'Her grandfather climbs the tree to get the kite.'], LISTEN,
  'After the kite caught in the oak tree, Mia’s eyes filled with tears. The next Saturday, she and her grandfather built a new kite.',
  'Why not climbing the tree? The story says her grandfather did not climb the tree.');
E('lr-kite-3', ['How does Mia’s grandfather act when the kite is lost?', 'He stays calm and helps Mia see what she can learn.', 'He is upset that the kite is gone.', 'He blames the wind for the problem.', 'He tells Mia to stop flying kites.'],
  ['Which detail from the story best supports your answer to Part A?', 'He smiled and said, “Every kite maker loses a kite.”', 'The kite sailed over the pond.', 'A strong gust pulled the string out of her hands.', 'The kite was red with a long yellow tail.'], TWO,
  'The grandfather smiled and talked about building the next kite even better, so he was calm and helpful.', 'His own words, “Every kite maker loses a kite,” show that he sees the loss as a way to learn.');
M('lr-fair-2', 'When will the book fair be open?', ['before school, from 7:30 to 8:00', 'Thursday evening, from 5:00 to 7:00'], ['Saturday morning', 'during lunch every day', 'after school until 4:00'], LISTEN,
  'The speaker said the fair is open before school from 7:30 to 8:00 and during class library time, and on Thursday from 5:00 to 7:00 in the evening.',
  'Why not Saturday morning? The announcement never names Saturday.');
E('lr-fair-3', ['Why is the school holding the book fair?', 'to raise money for new classroom books', 'to give every student a free book', 'to collect old books for the library', 'to sell bookmarks to families'],
  ['Which sentence from the announcement supports your answer to Part A?', '“All the money the fair raises will buy new books for our classrooms.”', '“Books cost between three and ten dollars.”', '“Our book fair starts next Monday in the library.”', '“If you bring a book from home to donate, you will get a free bookmark.”'], TWO,
  'Near the end, the speaker tells what the money from the fair will be used for: new books for classrooms.', 'The sentence about “all the money the fair raises” is the one that tells the reason.');
M('lr-pen-2', 'What happens to the pencils at the very end of the process?', ['They are sanded and painted.', 'An eraser is added.'], ['The rods are baked in a hot oven.', 'Grooves are carved in the wood.', 'Graphite is mixed with clay and water.'], LISTEN,
  'The speaker said, “Finally, the sandwich is cut into separate pencils, which are sanded, painted and stamped. An eraser is added at the end.”',
  'Why not baking the rods? Baking is one of the first steps, before the wood is even cut.');
E('lr-pen-3', ['What is pencil “lead” really made of?', 'graphite mixed with clay', 'lead mixed with water', 'thin strips of burned wood', 'gray paint'],
  ['Which step turns that mixture into hard rods?', 'It is pressed into thin rods and baked in a very hot oven.', 'It is glued between two slats of wood.', 'It is sanded and painted.', 'It is carved with small grooves.'], TWO,
  'The speaker’s “surprise” was that pencil lead is graphite, a soft gray mineral, mixed with clay.', 'Workers press the mixture into thin rods and bake them in a very hot oven.');
M('lr-gard-2', 'What did the first gardener do to care for his plants?', ['He watered them every morning.', 'He pulled the weeds.'], ['He lay in his hammock.', 'He waited for the rain to water them.', 'He planted only beans.'], LISTEN,
  'The first gardener “watered his plants every morning, pulled the weeds and tied the tomato vines to sticks.”',
  'Why not the hammock? Resting in the hammock and waiting for rain is what the second gardener did.');
E('lr-gard-3', ['How does the second gardener change at the end of the fable?', 'He decides to work harder next year.', 'He decides to stop gardening.', 'He becomes angry at his neighbor.', 'He decides that rain is all a garden needs.'],
  ['Which words from the fable show this change?', '“I will spend less time in my hammock and more time in my garden.”', '“Rain will water them.”', '“Why work so hard?”', 'The second garden was a tangle of weeds.'], TWO,
  'After seeing his weedy garden, the second gardener sighs and makes a new plan for next year.', 'His last words, about less time in the hammock and more in the garden, show the change.');
M('lr-leaf-2', 'Which changes happen in the fall, according to the speaker?', ['The days get shorter and cooler.', 'The tree stops making chlorophyll.'], ['The leaves fill with more green.', 'The tree makes more food from sunlight.', 'The yellow and orange colors disappear.'], LISTEN,
  'The speaker said, “In the fall, the days get shorter and cooler. The tree stops making chlorophyll, and the green fades away.”',
  'Why not the yellow and orange disappearing? Those colors were hiding all summer, and in fall they can finally be seen.');
E('lr-leaf-3', ['What does chlorophyll do for a tree?', 'It helps the tree use sunlight to make food.', 'It makes the leaves fall off.', 'It turns the leaves red.', 'It keeps the tree warm in winter.'],
  ['What else does the speaker say about chlorophyll in the summer?', 'There is so much of it that it hides the other colors.', 'It fades away when the days are long.', 'It is found only in maple leaves.', 'It is yellow and orange.'], TWO,
  'The speaker said chlorophyll “helps the tree use sunlight to make food.”', 'The speaker also said there is so much green that it hides the other colors in the leaf.');

/* ---------- Research, grades 3-5 (pools LR-R3, LR-R4, LR-R5) ---------- */
const READ2 = 'You need two answers. Reread the sources and look for details that match the exact idea in the question.';
M('lr-peng-2', 'Which details could Jordan use to explain how a penguin’s <b>body</b> keeps it warm?', ['a thick layer of fat called blubber', 'four layers of tightly packed feathers'],
  ['thousands of penguins crowd into a huddle', 'penguin toys are on sale this week', 'penguins take turns in the center'], READ2,
  'Source 1 describes the penguin’s body: blubber under the skin and four layers of tightly packed feathers.',
  'Why not the huddle? Huddling is something penguins do together. It is not a part of the body.');
E('lr-peng-3', ['Which source explains how penguins work together to stay warm?', 'Source 2', 'Source 1', 'Source 3', 'None of the sources'],
  ['Which detail from that source supports your answer to Part A?', 'Penguins on the outside slowly move to the warm middle, then back out.', 'Oil on the feathers keeps out icy water.', 'Emperor penguins have a thick layer of fat.', 'Buy one, get one half off!'], TWO,
  'Source 2, “The Penguin Huddle,” is about thousands of penguins crowding together.', 'It says the penguins on the outside move to the warm middle and back out, so everyone takes a turn.');
M('lr-skate-2', 'Which facts could Ava use to support building the skate park?', ['Sixty percent of families said they would visit at least once a month.', 'The town has $300,000 set aside for new parks this year.'],
  ['Skateboarding is the coolest sport ever.', 'The writer’s favorite trick is the kickflip.', 'A skate park would take many years to build.'], READ2,
  'Source 1 shows that many families would use the park, and Source 2 shows that the town has the money for it.',
  'Why not “the coolest sport ever”? That is one person’s opinion, and it says nothing about this town.');
E('lr-skate-3', ['Which source should Ava <b>not</b> use as evidence?', 'Source 3', 'Source 1', 'Source 2', 'She should use all three.'],
  ['Which words from that source show why?', '“the coolest sport ever”', '“sixty percent of families”', '“about $250,000”', '“set aside for new parks”'], TWO,
  'Source 3 is a blog post with a personal opinion and a favorite trick. It has no facts about the town.', 'Words like “the coolest sport ever” state an opinion that cannot be checked.');
M('lr-bike-2', 'Which details from Source 1 describe bicycles from the 1800s?', ['The 1817 bicycle had no pedals.', 'The high-wheeler had a giant front wheel.'],
  ['A small motor helps you pedal up hills.', 'Benny rolled out of the garage.', 'Many people ride electric bikes.'], READ2,
  'Source 1 gives the dates: a bicycle with no pedals in 1817 and the high-wheeler with a giant front wheel in the 1870s.',
  'Why not the small motor? That detail is from Source 2 and is about bikes today.');
E('lr-bike-3', ['Which early bicycle was most like the bikes people ride today?', 'the safety bicycle', 'the 1817 bicycle', 'the high-wheeler', 'the bicycle in the story'],
  ['Which detail supports your answer to Part A?', 'It had two wheels of the same size and a chain.', 'Riders pushed it along with their feet.', 'It had a giant front wheel.', 'It rolled out of the garage.'], TWO,
  'Source 1 says the safety bicycle of the 1890s was “much like bikes today.”', 'It had two wheels of the same size and a chain, just as most bikes do now.');
M('lr-fish-2', 'Which details should Maya include in a section about keeping the water clean?', ['Change about one fourth of the water each week.', 'A filter keeps the water clean.'],
  ['Goldie swims in circles.', 'A goldfish is like a sunset in the room.', 'Feed the fish as much as it wants.'], READ2,
  'Source 1 says to change about one fourth of the water each week. Source 2 says a filter keeps the water clean.',
  'Why not “as much as it wants”? No source says that. Source 1 says uneaten food makes the water dirty.');
E('lr-fish-3', ['What kind of home does a goldfish need?', 'a tank of at least 20 gallons', 'a small bowl', 'a pond outside', 'any container that holds water'],
  ['Which source gives this information?', 'Source 2, Maya’s notes from the pet store', 'Source 1, the pet care guide', 'Source 3, the poem', 'None of the sources'], TWO,
  'The notes say a goldfish needs a tank of at least 20 gallons, not a small bowl.', 'That detail is in Source 2, Maya’s notes from the pet store.');

/* ---------- Listening, grades 6-8 (pools LR-R6, LR-R7, LR-R8) ---------- */
M('lr6-coral-2', 'According to the speaker, what do the algae do for the coral?', ['They make food and share it.', 'They give the coral its bright color.'],
  ['They build the hard limestone cups.', 'They cool the ocean water.', 'They keep fish away from the reef.'], LISTEN,
  'The speaker said the algae use sunlight to make food and share it with the coral, and that they also give the coral its bright color.',
  'Why not the limestone cups? Each coral polyp builds its own cup. The algae live inside the polyp.');
E('lr6-coral-3', ['What happens to coral when ocean water stays too warm for too long?', 'The coral pushes out its algae and may starve.', 'The coral grows faster than usual.', 'The coral slowly turns into rock.', 'The algae make extra food for the coral.'],
  ['Which detail from the talk best supports your answer to Part A?', '“A bleached coral is still alive, but it is starving.”', '“Each polyp is smaller than a pea.”', '“Reefs cover less than one percent of the ocean floor.”', '“The coral gives the algae a safe home.”'], TWO,
  'The speaker said stressed corals push the algae out, and the algae are the coral’s source of food.', 'The sentence about a bleached coral starving shows what the loss of the algae does.');
M('lr6-start-2', 'Which evidence does the speaker say comes from doctors who study sleep?', ['Students her age need eight to ten hours of sleep a night.', 'During the teen years, the body clock shifts later.'],
  ['Two out of three students sleep less than eight hours on school nights.', 'The nurse sees the most headaches during first period.', 'Other districts have traded bus routes.'], LISTEN,
  'In her first reason, the speaker reports what sleep doctors say: how much sleep students need, and that the body clock shifts later in the teen years.',
  'Why not the survey? The survey and the nurse’s report come from the speaker’s own school. They are her second reason.');
E('lr6-start-3', ['How does the speaker deal with the problems a later start could cause?', 'She admits they are real and describes how other districts solved them.', 'She says the problems are not important.', 'She leaves the problems out of her speech.', 'She asks the board to find a solution on its own.'],
  ['Which words from the speech support your answer to Part A?', '“Other districts have solved them by trading bus routes.”', '“We are not asking for less school.”', '“It just cuts our sleep short.”', '“Last month our student council surveyed 412 students.”'], TWO,
  'The speaker says, “Those are real problems,” and then explains what other districts did.', 'The words about trading bus routes are the solution she offers.');
M('lr6-relay-2', 'Which details show that Tobias is disappointed to run third?', ['He thinks of third as “the leg nobody remembers.”', 'He says, “It is fine,” but it was not fine.'],
  ['He ran the curve as if the track were on fire.', 'He reached Wren so fast that he nearly ran up her back.', 'He took the baton, and it was still warm.'], LISTEN,
  'At the start, Tobias calls third “the leg nobody remembers,” and the narrator adds that it “was not fine.”',
  'Why not running the curve? That detail shows how hard he tried in the race. It does not show disappointment.');
E('lr6-relay-3', ['What does Tobias’s choice during the race show about him?', 'He gives his best effort even when he thinks no one is watching.', 'He tries hard only when the crowd is cheering.', 'He wants to prove that the coach made a mistake.', 'He does not care how the team finishes.'],
  ['Which detail from the story best supports your answer to Part A?', 'He could have coasted, but he passed two runners.', 'The crowd mobbed Wren.', 'Coach Okafor read the relay order off her clipboard.', 'The first two legs went badly.'], TWO,
  'The narrator says, “Nobody watches third,” and yet Tobias runs as hard as he can.', 'He “could have coasted,” but instead he passed one runner on the bend and another on the straight.');
M('lr6-gps-2', 'According to the speaker, what do GPS satellites <b>not</b> do?', ['watch you', 'know that you exist'], ['carry a very exact clock', 'announce what time it is', 'circle Earth'], LISTEN,
  'At the end the speaker said, “They do not watch you, and they do not know you exist. They only announce the time.”',
  'Why not the clock? Each satellite does carry a very exact clock and sends out the time.');
E('lr6-gps-3', ['What is the smallest number of satellites a phone needs to find its location?', 'four', 'one', 'two', 'thirty'],
  ['Why does the phone need that many?', 'Only one spot on Earth matches all of those distances at the same moment.', 'Each satellite covers one quarter of Earth.', 'A single signal is too weak to reach the ground.', 'Each satellite carries a different kind of clock.'], TWO,
  'The speaker said the phone “needs at least four” satellites.', 'One satellite gives only a distance, not a direction. With several distances, there is only one spot that matches them all.');
M('lr6-maker-2', 'Which tools may a student use only after finishing the safety lesson?', ['the 3D printers', 'the soldering stations'], ['the sewing machine', 'the building bins', 'the library computers'], LISTEN,
  'Mr. Abara said that before using the 3D printers or the soldering stations, students must finish a ten-minute safety lesson.',
  'Why not the sewing machine? He said the sewing machine and the building bins do not need the lesson.');
E('lr6-maker-3', ['Why must students sign up before coming to the makerspace?', 'Only twelve students can use the space at one time.', 'Students must pay a fee to use it.', 'The room is open only on Wednesdays.', 'Each student needs a partner.'],
  ['What other limit does Mr. Abara give about signing up?', 'A student may sign up for two lunch periods a week.', 'A student may print for four hours.', 'A student must take the safety lesson every week.', 'A student may come only after school.'], TWO,
  'He said space is limited to twelve students at a time, so students sign up on the sheet outside the library door.', 'He added, “You may sign up for two lunch periods a week.”');
M('lr6-dust-2', 'Which causes of the Dust Bowl does the speaker describe?', ['Farmers plowed up the grasses that held the soil in place.', 'The rain stopped for years.'],
  ['Wheat prices fell too low to farm.', 'Farmers planted too many trees.', 'Heavy storms flooded the fields.'], LISTEN,
  'The speaker said farmers plowed up millions of acres of grassland, and then in 1931 the rain stopped, so nothing held the soil.',
  'Why not the trees? Planting rows of trees came afterward. It was part of the fix, not a cause.');
E('lr6-dust-3', ['How did farming change after the Dust Bowl?', 'Farmers learned ways to protect the soil from the wind.', 'Farmers stopped growing wheat for good.', 'Farmers moved their farms to rainy states.', 'Farmers plowed even more grassland.'],
  ['Which detail from the talk supports your answer to Part A?', 'They planted rows of trees and left some fields covered with grass.', 'A wall of dust turned the afternoon as dark as night.', 'New tractors made plowing fast.', 'Hundreds of thousands of people moved away.'], TWO,
  'The speaker said, “The disaster changed farming,” and described new ways of working the land.', 'Rows of trees slow the wind, and grass-covered fields hold the soil in place.');
M('lr6-bees-2', 'What does a waggle dance tell the other bees?', ['which direction to fly', 'how far away the flowers are'], ['how much honey is left in the hive', 'where the queen is', 'what color the flowers are'], LISTEN,
  'The beekeeper said the direction of the line shows which way to fly, and the length of the waggle shows how far.',
  'Why not the honey? The dance is about finding flowers. The beekeeper never says it reports on honey.');
E('lr6-bees-3', ['According to the beekeeper, what makes a hive “smart”?', 'The bees share what they know with one another.', 'The queen plans the work for the hive.', 'Each bee makes a large amount of honey.', 'The oldest bees give the orders.'],
  ['Which detail from the interview supports your answer to Part A?', 'A bee that finds flowers dances to show the others where they are.', 'A jar of honey is the life’s work of thousands of bees.', 'The beekeeper keeps twelve hives outside town.', 'Many crops need an insect to carry pollen.'], TWO,
  'The beekeeper said, “The hive is smart because the bees share what they know.”', 'The waggle dance is the example: one bee passes directions to the rest.');
M('lr6-bottle-2', 'Which pieces of evidence in the speech are numbers that could be checked?', ['1,140 bottles were counted in five days.', 'Each station costs about nine hundred dollars installed.'],
  ['The water from the old fountains tastes weird.', 'His cousin says everyone loves the stations.', 'Everybody knows the old fountains are bad.'], LISTEN,
  'The science club counted 1,140 bottles in five days, and the speaker gave the price of each station. Both can be checked.',
  'Why not the taste of the water? “Tastes weird” is an opinion, and “everybody knows” is not proof.');
E('lr6-bottle-3', ['Which reason in the speech is the weakest?', 'the fountain water tastes weird, and his cousin’s school loves its stations', 'the science club counted the bottles in the trash', 'a student spends about $270 a year on bottled water', 'the stations count every bottle they fill'],
  ['Why is that reason weak?', 'It rests on opinions, not on facts that can be checked.', 'It uses too many numbers.', 'It comes from the science club.', 'It is about the price of the stations.'], TWO,
  'Most of the speech uses counts and prices. One part uses only “everybody knows” and what a cousin says.', 'Opinions and one person’s report cannot be checked the way a count or a price can.');
M('lr6-summer-2', 'Which effects of the cold summer of 1816 does the speaker describe?', ['Crops failed and food prices soared.', 'Many New England families moved west.'],
  ['A volcano erupted in what is now Indonesia.', 'The world warmed by about one degree.', 'Ash covered the fields of New England.'], LISTEN,
  'The speaker said, “Crops failed, food prices soared, and many families in New England packed up and moved west.”',
  'Why not the eruption? The eruption was the cause of the cold summer. The question asks for its effects.');
E('lr6-summer-3', ['Why did the eruption affect the weather long after it ended?', 'Gas from the eruption formed a haze that stayed in the air for more than a year.', 'Ash kept falling for several years.', 'The volcano kept erupting through 1816.', 'The explosion changed the ocean tides.'],
  ['What did that haze do?', 'It reflected some sunlight back into space.', 'It trapped heat close to the ground.', 'It caused weeks of thunder.', 'It made the sun look larger.'], TWO,
  'The speaker said the ash fell back within weeks, but the gas formed a thin haze that stayed up for more than a year.', 'The haze “reflected some of the sunlight back into space before it could reach the ground.”');
M('lr6-radio-2', 'Which details show that the narrator worked patiently on the radio?', ['The narrator waited eleven days for a part.', 'The narrator burned a thumb twice and kept going.'],
  ['The narrator says, “I am not a patient person.”', 'The radio came wrapped in a towel.', 'The grandmother put down her dish towel.'], LISTEN,
  'The narrator watched videos, ordered a part and “waited eleven days for it,” and “burned my thumb twice.”',
  'Why not “I am not a patient person”? That is how the narrator was before. The other details show the change.');
E('lr6-radio-3', ['How does the grandmother feel when the radio plays again?', 'deeply moved and grateful', 'annoyed by the noise', 'confused about where the sound comes from', 'worried that the radio will break again'],
  ['Which detail from the story best shows this?', 'She pulled out two chairs, sat down in one, and patted the other.', 'She did not say thank you.', 'She looked at the narrator the way she looks at people who put ketchup on eggs.', 'The radio came wrapped in a towel.'], TWO,
  'The grandmother stops her work and makes room to listen together, just as she once did with the narrator’s grandfather.', 'Patting the second chair invites the narrator to sit with her. It is her way of saying thank you.');

/* ---------- Extra research sets (pools RX-R3..R5 and RX-R6..R8) ---------- */
M('rx-dogs-2', 'Which facts could Eli use to describe the rooms in a prairie dog tunnel?', ['One room is for sleeping.', 'A “listening room” near the top is used to check for danger.'],
  ['Prairie dogs eat seeds in the fall.', 'Prairie dogs are small rodents, like squirrels.', 'A prairie dog stands on its mound.'], READ2,
  'The part called “Life Underground” says one room is for sleeping, one is for babies, and one is a listening room near the top.',
  'Why not the seeds? That fact is about food. It comes from the chart, and it does not describe a room.');
E('rx-dogs-3', ['Why are these animals called prairie dogs?', 'because of the barking call they make', 'because they are a small kind of dog', 'because they chase hawks away', 'because they dig like dogs'],
  ['Under which heading is this information found?', 'Who Are Prairie Dogs?', 'Life Underground', 'What Do They Eat?', 'the picture caption'], TWO,
  'The article says they “got their name from the barking call they make to warn each other.”', 'That sentence is in the first part, under the heading “Who Are Prairie Dogs?”');
M('rx-garden-2', 'Which plants does Source 1 say are good first plants for students?', ['beans', 'radishes'], ['carrots', 'spinach', 'tomatoes'], READ2,
  'Source 1 says, “Beans, lettuce and radishes grow quickly, so they are good first plants for students.”',
  'Why not carrots and spinach? Those names appear only in the comic strip, which is not a source of facts.');
E('rx-garden-3', ['Which source has information Nia could get only by talking to someone at her school?', 'Source 2', 'Source 1', 'Source 3', 'None of the sources'],
  ['Which detail from that source would help the class choose a place for the garden?', 'The spot behind the gym gets sun all afternoon and has a water faucet.', 'Most vegetables need at least six hours of sunlight a day.', 'Radishes grow quickly.', 'Captain Carrot zoomed over the garden wall.'], TWO,
  'Source 2 is an interview with Mr. Diaz, the school custodian, who knows the school grounds.', 'He tells about one spot at the school: it gets sun all afternoon and has a faucet.');
M('rx-heat-2', 'Which features make Source 3 an unreliable source for Dev’s paper?', ['It is written by a company that wants to sell trees.', 'It makes claims without giving any evidence.'],
  ['It was published by a university.', 'It reports temperatures that were measured.', 'It records a vote by the city council.'], READ2,
  'Source 3 is the TreeMax Nursery website. It says “our trees are the best” and “everyone agrees,” but gives no facts or numbers.',
  'Why not the university? The university study is Source 1, and it is the most reliable source here.');
E('rx-heat-3', ['Which claim do Sources 1 and 2 together best support?', 'Planting trees could help cool Riverton’s east side.', 'Riverton already has too many trees.', 'Sidewalks should be rebuilt with new materials.', 'TreeMax sells the best trees.'],
  ['Which pair of details supports that claim?', 'Streets with many trees were 7°F cooler, and the east side has the fewest trees.', 'Sidewalks reached 130°F, and TreeMax offers free delivery.', 'The study was done in 2023, and the council met in May 2024.', 'The council will plant 2,000 trees, and everyone agrees that trees are better.'], TWO,
  'Source 1 shows that streets with trees are cooler. Source 2 shows where Riverton lacks trees and feels the heat.', 'Put together, a 7°F difference and an east side with the fewest trees point to planting trees there.');
M('rx-dust-2', 'Which details from Source 2 explain <b>why</b> the dust storms happened?', ['Years of plowing had removed the deep-rooted grasses.', 'Long droughts and strong winds hit the southern Great Plains.'],
  ['Thousands of families left their farms.', 'Mother hung wet sheets over the windows.', 'Farmers today plant rows of trees as windbreaks.'], READ2,
  'Source 2 gives the causes: drought, strong winds, and plowing that removed the grasses that held the soil.',
  'Why not families leaving? That was a result of the storms. It was not a cause.');
E('rx-dust-3', ['Which source would best help Rosa describe what a dust storm felt like to a child?', 'Source 1', 'Source 2', 'Source 3', 'Source 4'],
  ['Which detail from that source best supports your answer to Part A?', '“We still tasted grit at supper.”', '“Thousands of families left their farms.”', '“We left the house with the dishes still in the cupboard.”', '“Many Plains farmers plant rows of trees as windbreaks.”'], TWO,
  'Source 1 is a diary entry written by a farm girl on the day of a storm.', 'Tasting grit at supper is a detail only someone who was there could give.');
M('rx-sleep-2', 'Which are good reasons to doubt Source 2?', ['The company surveyed only its own customers.', 'The company is trying to sell a product.'],
  ['The study followed 9,000 students.', 'The report comes from a school district.', 'The source gives the cost of new buses.'], READ2,
  'Source 2 is from a mattress company. It asked only teens who bought its mattress, and it ends with a discount code.',
  'Why not the 9,000 students? That describes Source 1, the study by the Center for Teen Sleep.');
E('rx-sleep-3', ['Which source describes a cost of starting school later?', 'Source 3', 'Source 1', 'Source 2', 'None of the sources'],
  ['Which detail states that cost?', 'The district would need four more buses, costing about $360,000 a year.', 'Students slept about 40 more minutes a night.', 'Fewer students were late to first period.', 'Ninety percent of teens said they feel more rested.'], TWO,
  'Source 3 is a transportation report about what a later start would mean for buses.', 'It estimates four more buses at about $360,000 a year. Kai should answer this point in the argument.');
M('rx-plastic-3', 'According to Source 1, where do most microplastics in rivers come from?', ['plastic bags and bottles', 'fibers that wash off clothes in the laundry'],
  ['sand from the river bottom', 'paint from boats', 'posts on social media'], READ2,
  'Source 1 says, “Most pieces came from plastic bags, bottles, and fibers that wash off clothes in the laundry.”',
  'Why not sand or paint? Neither one is named in any of the sources.');
E('rx-plastic-1', ['Which source should Mara leave out because it is out of date and gives no evidence?', 'Source 2', 'Source 1', 'Source 3', 'None of the sources'],
  ['Which finding from Source 1 shows that this source is wrong?', 'Scientists found microplastics in 115 of the 120 rivers they tested.', 'Microplastics are smaller than a pencil eraser.', 'The report was written in 2024.', 'The agency studies water across the nation.'], TWO,
  'Source 2 is a personal web page last updated in 2005. It says plastic is not a problem in rivers and gives no proof.', 'The 2024 report found microplastics in 115 of 120 rivers, so plastic clearly is a problem in rivers.');
M('rx-mon-1', 'Which statements are supported by the data table in Source 1?', ['Monarchs covered fewer acres in 2020 than in 2000.', 'The area shrank in every five-year period shown.'],
  ['The area grew between 2005 and 2010.', 'Monarchs covered 18 acres in 2020.', 'The table shows how much milkweed was lost.'], READ2,
  'Read the table in order: 18, 15, 10, 7, then 5 acres. Each number is smaller than the one before it.',
  'Why not the milkweed? The table counts acres of forest covered by monarchs. Milkweed is discussed in Source 2.');
E('rx-mon-2', ['According to Source 2, why are fewer monarch caterpillars surviving?', 'Milkweed, their only food, is disappearing.', 'Winters are getting colder.', 'Birds are eating more caterpillars.', 'People are catching too many butterflies.'],
  ['Which detail from Source 2 supports your answer to Part A?', '“Monarch caterpillars eat only milkweed.”', '“We saw clouds of orange butterflies every fall.”', '“2020 – 5 acres”', '“I almost never see them now.”'], TWO,
  'Source 2 says that as fields and roadsides are cleared, milkweed disappears and fewer caterpillars survive.', 'Because the caterpillars eat only milkweed, losing it leaves them with no food.');
M('rx-wind-3', 'Which benefits of the plan does Source 1 describe?', ['Farmers would be paid $8,000 per turbine each year.', 'The project would create about 30 lasting jobs.'],
  ['The turbines would be silent.', 'Crop prices would rise.', 'Neighbors would hear less noise.'], READ2,
  'The planning report lists payments of $8,000 per turbine each year and about 30 lasting jobs.',
  'Why not silent turbines? That claim comes from the WindCo advertisement, not from the planning report.');
E('rx-wind-2', ['Which claim in Source 3 is challenged by another source?', 'that the turbines are silent', 'that WindCo is building the turbines', 'that the plan uses farmland', 'that farmers will be paid'],
  ['Which detail challenges that claim?', '“Some neighbors worry about the noise.”', '“Leasing land for two turbines would help my family keep the farm.”', '“The county expects the project to create about 30 lasting jobs.”', '“Farmers would be paid $8,000 per turbine each year.”'], TWO,
  'The advertisement says the turbines are “silent, perfect, and loved by everyone.”', 'In Source 2, Mr. Vega says some neighbors worry about the noise, which does not fit “silent.”');
M('rx-games-3', 'Which features make Source 3 weak evidence?', ['It promises results without giving any evidence.', 'It comes from a company that sells the games.'],
  ['It reviews the results of 40 studies.', 'It tested only 20 students.', 'It was written by education researchers.'], READ2,
  'Source 3 is a news release from GameZoom. It says its game “will raise grades for sure” and offers no study or numbers.',
  'Why not the 20 students? That is the limit of Source 2, the single school study.');
E('rx-games-2', ['What does Source 1 conclude about games and learning?', 'Games designed for learning may help a little.', 'All video games raise test scores a lot.', 'Video games never help students learn.', 'Only games made for fun help students learn.'],
  ['Which words from Source 1 show that the effect was small?', '“scored slightly higher”', '“across 40 studies”', '“games built only for fun”', '“education researchers”'], TWO,
  'Source 1 found higher scores for students who used games designed for learning, but not for games built only for fun.', 'The word “slightly” shows that the difference was small.');

// Attach each alternate to every pool that holds its twin.
for (const key of ['LR-R3', 'LR-R4', 'LR-R5', 'LR-R6', 'LR-R7', 'LR-R8', 'RX-R3', 'RX-R4', 'RX-R5', 'RX-R6', 'RX-R7', 'RX-R8']){
  const list = ST.items[key]; if (!list) continue;
  for (const d of defs){
    const twin = list.find(it => it.id === d.swap); if (!twin) continue;
    twin.twin = true; // profiles with alt: true use the alternate below in place of this question
    list.push({ id: d.swap + 'x', cat: twin.cat, psg: twin.psg, align: twin.align, diff: Math.max(2, twin.diff || 2), alt: true, ...d.build(d.swap + 'x') });
  }
}
}
