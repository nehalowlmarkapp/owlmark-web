/* Click-the-sentence (hot text) questions for the long Grade 3-5 passage sets in r35-long.js, all original.
   Loaded right after r-types2.js and uses its builders (BANK._typeQ). Hot-text sentences are checked word for
   word against the passage (BANK._readingTypes.bad must stay []). Paragraph numbers skip "## " headings. */
{
const BANK = window.OWL_BANK, T = BANK && BANK._typeQ;
if (T){
const { H, add } = T;
const NEW = {
R3: [
  H('r3t-0201', 'l3storm', 'ELA.3.R.1.1', 'Click the sentence in paragraph 9 that shows why Priya decides to go to Mr. Hollis\'s house.', 'From paragraph 9:',
    ['Priya did not want to go over there.', 'Her stomach felt like it was full of bees.', 'But she wanted Biscuit back more than she wanted to stay away from Mr. Hollis.', 'She pulled her hood over her head, ran across the wet grass and knocked on his door.'], [2],
    'The first two sentences show that she is nervous. The last sentence tells what she does.\nWhy this sentence? It gives her reason: wanting Biscuit back matters more to her than her worry.'),
  H('r3t-0202', 'l3fair', 'ELA.3.R.1.1', 'Click the sentence in paragraph 12 where June offers a way to save the project.', 'From paragraph 12:',
    ['June didn\'t laugh.', 'Instead, she picked up a measuring cup and filled it with exactly fifty milliliters of vinegar.', '"We could still make it an experiment," she said.', 'Then we\'d have something to measure.'], [2],
    'Look for the sentence where June says what they could do now.\nWhy this sentence? Turning the volcano into an experiment is her plan to save the project. The last sentence only explains why her plan would work.'),
  H('r3t-0203', 'l3shell2', 'ELA.3.R.1.1', 'Click the sentence in paragraph 7 that tells Tortoise\'s problem.', 'From paragraph 7:',
    ['Rabbit was safe in her burrow.', 'Wren was dry in her nest.', 'Beaver was snug in his lodge.', 'But Tortoise had nowhere to go.'], [3],
    'The first three sentences tell how the other animals are doing.\nWhy this sentence? The word But shows a change: unlike the others, Tortoise has no shelter from the storm.'),
  H('r3t-0204', 'l3jar+l3tide', 'ELA.3.R.1.1', 'Click the TWO sentences in paragraph 6 of Text 1 that show how Lucy makes sure she does not take a living animal.', 'From paragraph 6 of Text 1:',
    ['After that, Lucy did not race.', 'She walked beside Grandpa and looked closely before she picked anything up.', 'She checked each shell to make sure it was empty.', 'She found a white one shaped like a fan, and a brown one with tiny bumps like a cat\'s tongue.'], [1, 2],
    'Look for what Lucy does before she takes a shell.\nWhy these two? Looking closely and checking that each shell is empty keep her from taking a living animal. The other sentences tell that she slowed down and what she found.'),
  H('r3t-0205', 'l3light', 'ELA.3.R.2.2', 'Click the sentence in paragraph 8 that explains why a tree is not a safe place in a storm.', 'From paragraph 8:',
    ['The safest places to be during a storm are inside a building with walls and a roof or inside a car with a hard metal top.', 'A tree is not a safe place to hide.', 'Lightning often strikes tall objects, and standing under a tree puts you right next to one.', 'Open fields, beaches and swimming pools are not safe places either.'], [2],
    'The question asks WHY, so look for a reason, not just a rule.\nWhy this sentence? It explains that lightning often strikes tall things, like trees.'),
  H('r3t-0206', 'l3bread', 'ELA.3.R.2.2', 'Click the sentence in paragraph 4 that tells the jobs a combine does.', 'From paragraph 4:',
    ['When the kernels are dry and hard, it is time to harvest.', 'Farmers drive a huge machine called a combine through the fields.', 'It cuts the stalks, separates the kernels from the rest of the plant and stores the kernels in a big tank.', 'Before machines like this were invented, all of this work was done by hand, and it took many workers many days.'], [2],
    'The sentence just before says a combine "does several jobs at once." The next sentence lists them.\nWhy this sentence? Cutting, separating and storing are the jobs.'),
  H('r3t-0207', 'l3dogpark', 'ELA.3.R.2.4', 'Click the sentence in paragraph 3 that states the author\'s second reason.', 'From paragraph 3:',
    ['My second reason is that a dog park would keep our other parks safer.', 'Right now, some people let their dogs off the leash at Lakeview Park because there is nowhere else for them to run.', 'Last month, a dog chased my little brother\'s soccer ball right across the field during his game.'], [0],
    'A reason is the big idea. Evidence is the example that backs it up.\nWhy this sentence? It names the reason. The other two sentences are evidence for it.'),
  H('r3t-0208', 'l3bat1+l3bat2', 'ELA.3.R.2.2', 'Click the sentence in paragraph 4 of Text 2 that explains why a bat house should be near water.', 'From paragraph 4 of Text 2:',
    ['We learned that a bat house should hang high up, at least ten feet off the ground, on a pole or the side of a building.', 'It should get several hours of sunshine each day.', 'It should also be near water, because the insects that bats eat often live near ponds and streams.', 'We picked a spot on a pole beside the school garden, near the pond.'], [2],
    'Look for the word because, which signals a reason.\nWhy this sentence? Bats eat insects, and those insects live near water.')
],
R4: [
  H('r4t-0201', 'l4map', 'ELA.4.R.1.1', 'Click the sentence in paragraph 11 that tells the moment Inés and Abuela find the treasure.', 'From paragraph 11:',
    ['They dug for most of the afternoon.', 'Inés\'s arms ached, and twice she wanted to quit.', 'The first time, Abuela handed her a cold glass of lemonade.', 'The second time, the shovel hit something hard.'], [3],
    'The paragraph builds up to the find. Look for the sentence where the digging stops being empty.\nWhy this sentence? The shovel hitting "something hard" is the lunchbox, which the next paragraph describes.'),
  H('r4t-0202', 'l4keeper', 'ELA.4.R.3.1', 'Click the TWO sentences in paragraph 3 that use figurative language to show how frozen the narrator is.', 'From paragraph 3:',
    ['For the rest of the first half, I was a statue.', 'Every time the other team came close, my legs felt like they were stuck in wet cement.', 'I didn\'t come out to grab the ball.', 'I didn\'t yell to my defenders the way Coach Ramos had taught me.', 'I just stood on the goal line and hoped nothing would come my way.'], [0, 1],
    'Figurative language compares things in a way that is not literally true.\nWhy these two? He is not really a statue, and his legs are not really in cement. The metaphor and the simile both show he cannot move. The other sentences tell plainly what he did not do.'),
  H('r4t-0203', 'l4fox', 'ELA.4.R.1.1', 'Click the sentence in paragraph 14 that shows Fox beginning to undo the harm he caused.', 'From paragraph 14:',
    ['Fox came out from behind his rock.', 'He was ashamed, but he was also very tired of being alone.', 'He picked up a branch in his teeth and dragged it away from the path.', 'Then he picked up another.'], [2],
    'In paragraph 3, Fox dragged branches ACROSS the path to keep animals away.\nWhy this sentence? Dragging a branch AWAY from the path is the first action that reverses what he did.'),
  H('r4t-0204', 'l4quiet+l4dock', 'ELA.4.R.1.1', 'Click the sentence in paragraph 8 of Text 1 that shows the narrator starting to notice the world around the lake.', 'From paragraph 8 of Text 1:',
    ['I almost argued.', 'But I was too tired to argue, so I listened.', 'At first, I heard only the mosquito.', 'Then, slowly, other sounds came in, as if someone were turning up the volume.'], [3],
    'The narrator decides to listen, but at first hears only the mosquito.\nWhy this sentence? "Other sounds came in" is the moment the narrator begins to notice the frogs, water and owl.'),
  H('r4t-0205', 'l4wheel', 'ELA.4.R.2.1', 'Paragraph 5 tells a problem and a solution. Click the sentence that tells how Ferris solved the problem.', 'From paragraph 5:',
    ['At first, the fair\'s leaders said no.', 'They thought a wheel that big would be too dangerous.', 'Ferris did not give up.', 'He showed them his careful drawings and math, and he found investors who were willing to pay for the wheel.'], [3],
    'The problem is that the leaders said no because of safety. A solution is an action that fixes it.\nWhy this sentence? Showing drawings and math answered the safety worry, and investors paid for the wheel. "Ferris did not give up" tells how he felt, not what he did.'),
  H('r4t-0206', 'l4seed', 'ELA.4.R.2.2', 'Click the sentence in paragraph 9 that explains why the scientists needed their seeds back.', 'From paragraph 9:',
    ['For years, no one needed to.', 'Then, in 2015, a group of scientists asked for some of their seeds back for the first time.', 'Their seed bank in Syria had been damaged during a war, and they could no longer use it.', 'With the backup copies from Svalbard, they were able to plant new crops in other countries and rebuild their collection.'], [2],
    'The question asks WHY. Look for the cause, not what happened next.\nWhy this sentence? Their own seed bank was damaged, so they needed the backup copies.'),
  H('r4t-0207', 'l4pet', 'ELA.4.R.2.4', 'Click the sentence in paragraph 5 that tells what people on the other side of the argument say.', 'From paragraph 5:',
    ['Some people say class pets are too much work for teachers.', 'It is true that a pet needs care every day.', 'But students can do most of the work, and that is the point.', 'Choosing an easy pet, like a fish, also helps.'], [0],
    'An author who argues well names the other side, then answers it.\nWhy this sentence? "Some people say" introduces the opposing view. The other sentences are the author\'s answer.'),
  H('r4t-0208', 'l4duck1+l4duck2', 'ELA.4.R.3.3', 'Click the sentence in paragraph 6 of Text 2 that shows the writer took part in the scientist\'s study.', 'From paragraph 6 of Text 2:',
    ['The article says a scientist in Seattle wants to hear from anyone who finds one.', 'He is studying ocean currents.', 'I wrote him a letter this afternoon telling him the exact place and day I found the turtle.', 'It feels strange to think that my Monday walk might help a scientist understand the ocean.'], [2],
    'Taking part means doing something, not just reading about it.\nWhy this sentence? Writing to the scientist with the place and day is the writer\'s own action. Text 1 says reports like this helped trace the toys.')
],
R5: [
  H('r5t-0201', 'l5bridge', 'ELA.5.R.1.1', 'Click the TWO sentences in paragraph 5 that give examples of Kai\'s fear of heights in everyday life.', 'From paragraph 5:',
    ['Kai had been afraid of heights for as long as he could remember.', 'On the second floor of the mall, he stayed far from the railing.', 'At his cousin\'s apartment, he refused to go out on the balcony.', 'He knew it didn\'t make sense, exactly.', 'He knew railings and balconies were built to be safe.'], [1, 2],
    'An example is a specific time or place, not a general statement.\nWhy these two? The mall railing and the balcony are specific moments that show his fear. The first sentence states the fear in general, and the last two tell what he knows in his head.'),
  H('r5t-0202', 'l5violin', 'ELA.5.R.1.1', 'Click the sentence in paragraph 4 that explains why playing Grandpa\'s violin made Mira feel worse.', 'From paragraph 4:',
    ['Holding Grandpa\'s violin made it worse.', 'Every time I played a wrong note on it, I felt like I was letting him down.', 'After two weeks, I put it back in its case and went back to my rental violin.', 'After a month, I stopped practicing almost completely.'], [1],
    'The first sentence says it made things worse. Look for the sentence that tells why.\nWhy this sentence? Each wrong note felt like letting Grandpa down. The last two sentences tell what she did because of that feeling.'),
  H('r5t-0203', 'l5station', 'ELA.5.R.1.1', 'Click the sentence in paragraph 9 that gives Ana the clue that leads to the solution.', 'From paragraph 9:',
    ['Ana barely heard the rest.', 'She was thinking about the tomatoes.', 'She had checked them that morning.', 'The new bean plants three tubs away had been covered in white fuzz, but the old tomatoes had been green and healthy.'], [3],
    'A clue is something Ana noticed that does not fit the pattern.\nWhy this sentence? Every other plant had mold, but the tomatoes did not. That difference leads the scientists to the answer.'),
  H('r5t-0204', 'l5kites+l5wind', 'ELA.5.R.1.1', 'Click the sentence in paragraph 7 of Text 1 that shows Lena\'s first, unkind reaction.', 'From paragraph 7 of Text 1:',
    ['Lena looked up at her blue diamond, bobbing happily against the clouds.', 'Then she looked at her sister.', 'For a moment, a small, mean part of her wanted to say I told you so.', 'They always did it together, and now look.'], [2],
    'Look for a feeling Lena has that she later chooses not to act on.\nWhy this sentence? Wanting to say "I told you so" is the unkind reaction. In paragraph 8, June\'s face stops her.'),
  H('r5t-0205', 'l5octo', 'ELA.5.R.2.2', 'Click the sentence in "A Body Without Bones" that best explains how Inky could fit into a narrow drainpipe.', 'From "A Body Without Bones":',
    ['Octopuses belong to a group of animals called mollusks, which also includes snails and clams.', 'But unlike a snail or a clam, an octopus has no shell to protect it.', 'Because the rest of its body is soft, an octopus can squeeze through any opening that is bigger than its beak.', 'A large octopus can slip through a hole about the size of a quarter.'], [2],
    'The question asks HOW, so look for a sentence that gives a reason.\nWhy this sentence? A soft body with no bones lets an octopus squeeze through any opening bigger than its beak. The quarter-sized hole is an example, not the reason.'),
  H('r5t-0206', 'l5pony', 'ELA.5.R.2.1', 'Click the sentence in "The End of the Line" that tells the effect the telegraph had on sending messages.', 'From "The End of the Line":',
    ['The Pony Express was fast, but it was not fast enough to beat electricity.', 'On October 24, 1861, the telegraph line from coast to coast was finished.', 'Now a message could cross the country in minutes instead of days.', 'Two days later, the Pony Express announced that it would stop carrying mail.'], [2],
    'The finished telegraph is the cause. Look for what changed because of it.\nWhy this sentence? Messages crossing in minutes is the effect on sending messages. The Pony Express stopping is a later result of that effect.'),
  H('r5t-0207', 'l5library', 'ELA.5.R.2.4', 'Click the sentence in paragraph 6 where the author agrees that the other side has a good point.', 'From paragraph 6:',
    ['Some people argue that libraries should stick to books.', 'They worry that lending other things will take money and space away from reading.', 'This is an important concern, because books are the heart of a library.', 'But a library of things does not have to be large.'], [2],
    'Strong arguments admit what is true about the other side before answering it.\nWhy this sentence? Calling it "an important concern" agrees with the worry. The first two sentences state the other side, and "But" begins the author\'s answer.'),
  H('r5t-0208', 'l5dark1+l5dark2', 'ELA.5.R.3.3', 'Click the sentence in paragraph 6 of Text 2 that shows something the writer could only learn by being there.', 'From paragraph 6 of Text 2:',
    ['But here is the thing I will remember most.', 'When I looked up, the sky was full of stars.', 'I have lived in the city my whole life, and I never knew they were there.', 'Mom pointed out a hazy, cloudy-looking stripe and said it was the Milky Way.'], [2],
    'A first-hand account includes what the writer personally saw, felt or realized.\nWhy this sentence? Discovering that the stars were there all along is the writer\'s own realization, which Text 1 does not include.')
]
};
for (const k in NEW) for (const q of NEW[k]) add(k, q);
}
}
