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
]
};
for (const k in NEW) for (const q of NEW[k]) add(k, q);
}
}
