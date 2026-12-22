/* Short written answers for the Texas writing section (2026-12-22). TEA's spring 2026 released STAAR RLA forms have,
   in every grade 3-8, one 1-point "short constructed response" in the writing part: the student types a new sentence
   that combines ideas or fixes a sentence from a draft (TEA item type list in the released student-expectations files,
   Nick's TX STAAR folder). These are Owlmark's own sentences and tasks. Not scored by the app: the report shows the
   child's sentence with a checklist and a sample answer. Items are flagged scr: true and go in their own pools WS-R3..WS-R8,
   which only the Texas reading profile lists (readTX takes one per test), so no other state sees them. */
{
const ST = window.OWL_STATE; if (ST && ST.items){
const TEKS = { 3: '3.11(C)', 4: '4.11(C)', 5: '5.11(C)', 6: '6.10(C)', 7: '7.10(C)', 8: '8.10(C)' };
const add = (g, list) => { const pool = ST.items['WS-R' + g] = ST.items['WS-R' + g] || []; list.forEach(([kind, text, model, tip], i) => pool.push({
  id: `w${g}-scr-${String(i + 1).padStart(2, '0')}`, cat: 'write', type: 'write', scr: true, diff: 2, align: { TEKS: TEKS[g], CCSS: `L.${g}.1` },
  stem: kind === 'c' ? `A student wrote these sentences in a draft: "${text}" Combine the ideas into one clear and correct sentence. Type your new sentence.`
    : `A student wrote this in a draft: "${text}" It is not written correctly. Rewrite it as one clear and correct sentence. Type your new sentence.`,
  plan: kind === 'c' ? ['Find the words or ideas the sentences share.', 'Read your new sentence aloud. Does it keep every idea?'] : ['Find what is wrong first.', 'Read your new sentence aloud. Does it sound complete and clear?'], // the tip is kept for the report, so the test gives no answer away
  rubric: ['It is one complete sentence', 'It keeps all of the ideas from the draft', 'It starts with a capital letter and ends with the right end mark', 'Commas and joining words are used correctly'],
  model: `One good answer: ${model}\n\nWhy: ${tip}`, len: 'Write one sentence.' })); };
const c = 'c', r = 'r';
add(3, [
  [c, 'Mia fed the cat. Mia fed the dog.', 'Mia fed the cat and the dog.', 'Say the repeated words only once and join the two animals with "and".'],
  [c, 'The puppy was tired. It fell asleep on the rug.', 'The puppy was tired, so it fell asleep on the rug.', 'Use a comma and a joining word such as "so" to show what happened next.'],
  [r, 'Ran all the way to the bus stop.', 'Leo ran all the way to the bus stop.', 'Ask "Who ran?" and add that person to the start.'],
  [c, 'We wanted to swim. The pool was closed.', 'We wanted to swim, but the pool was closed.', 'The second idea is a surprise, so join them with a comma and "but".'],
  [r, 'My sister she likes to paint birds.', 'My sister likes to paint birds.', 'A sentence needs its subject only once.'],
  [c, 'Dad baked bread. Dad baked muffins. Dad baked a pie.', 'Dad baked bread, muffins, and a pie.', 'Make a list of three things with commas and "and".'],
  [r, 'The rain stopped we went outside to play.', 'When the rain stopped, we went outside to play.', 'Two sentences are stuck together. Add a joining word and a comma.'],
  [c, 'The kite is red. The kite is flying high.', 'The red kite is flying high.', 'Move the describing word in front of the thing it describes.']
]);
add(4, [
  [c, 'The fox crept past the barn. The fox was quiet.', 'The fox crept quietly past the barn.', 'Turn the describing word into a word that tells how the fox crept.'],
  [c, 'Nora finished her homework. Then she rode her bike to the park.', 'After Nora finished her homework, she rode her bike to the park.', 'Start with a time word such as "After" and put a comma after the first idea.'],
  [r, 'Because the river flooded the road.', 'The bridge was closed because the river flooded the road.', 'This is only part of a sentence. Add what happened because of the flood.'],
  [c, 'The museum has a dinosaur skeleton. The skeleton is forty feet long.', 'The museum has a dinosaur skeleton that is forty feet long.', 'Use "that" to add the detail about the skeleton.'],
  [r, 'Me and Carlos builded a fort in the yard.', 'Carlos and I built a fort in the yard.', 'Check the words that name the people and the past form of "build".'],
  [c, 'Snow covered the trail. The hikers kept going.', 'Although snow covered the trail, the hikers kept going.', 'Use "although" to show that the second idea is a surprise.'],
  [r, 'The band played loud the crowd cheered, everyone danced.', 'The band played loudly, the crowd cheered, and everyone danced.', 'List the three actions with commas and put "and" before the last one.'],
  [c, 'Owls hunt at night. They have large eyes. Their eyes help them see in the dark.', 'Owls, which hunt at night, have large eyes that help them see in the dark.', 'Keep "Owls have large eyes" as the main idea and tuck the other details around it.']
]);
add(5, [
  [c, 'The storm knocked down a tree. The tree blocked the only road into town.', 'The storm knocked down a tree, which blocked the only road into town.', 'Use a comma and "which" to add what the tree did.'],
  [c, 'Amara practiced her speech every night. She still felt nervous on the day of the contest.', 'Even though Amara practiced her speech every night, she still felt nervous on the day of the contest.', 'Begin with "Even though" and put a comma after the first idea.'],
  [r, 'Walking to school, the backpack felt heavier than usual.', 'As Jalen walked to school, his backpack felt heavier than usual.', 'A backpack cannot walk. Say who was walking.'],
  [c, 'Dr. Reyes is a marine biologist. She studies sea turtles. She works on the Texas coast.', 'Dr. Reyes, a marine biologist, studies sea turtles on the Texas coast.', 'Put her job between commas right after her name.'],
  [r, 'The team have won there third game in a row.', 'The team has won its third game in a row.', 'A team is one group. Check the verb and the word that shows ownership.'],
  [c, 'The trail was steep. The trail was rocky. We reached the top before noon.', 'The trail was steep and rocky, but we reached the top before noon.', 'Join the two describing words with "and", then use "but" for the surprise.'],
  [r, 'Neither the coach or the players was ready for the rain.', 'Neither the coach nor the players were ready for the rain.', '"Neither" goes with "nor", and the verb matches the nearer subject.'],
  [c, 'The library closes at six. You should return the book before then.', 'You should return the book before the library closes at six.', 'Use "before" to join the two ideas so that "then" is not needed.']
]);
add(6, [
  [c, 'The volunteers planted two hundred trees. The trees will shade the playground someday.', 'The volunteers planted two hundred trees that will someday shade the playground.', 'Use "that" to connect what the trees will do.'],
  [c, 'Marcus had never sailed before. He learned to steer the boat in one afternoon.', 'Although Marcus had never sailed before, he learned to steer the boat in one afternoon.', 'Use a word such as "although" to show the contrast, with a comma after the first part.'],
  [r, 'Covered in mud, Mom told the dog to stay on the porch.', 'Mom told the dog, which was covered in mud, to stay on the porch.', 'The opening words describe the dog, not Mom. Put them next to the dog.'],
  [c, 'The Rio Grande forms part of the Texas border. It is nearly 1,900 miles long.', 'The Rio Grande, which is nearly 1,900 miles long, forms part of the Texas border.', 'Set the extra fact off with commas and "which".'],
  [r, 'The reason the game was canceled is because the field flooded.', 'The game was canceled because the field flooded.', '"The reason is because" says the same thing twice. Cut the extra words.'],
  [c, 'Lena read the directions. Lena gathered the tools. Lena began to build the shelf.', 'After reading the directions and gathering the tools, Lena began to build the shelf.', 'Turn the first two actions into an opening phrase that begins with "After".'],
  [r, 'Each of the students have their own locker, however some share.', 'Each of the students has a locker; however, some share.', 'Check the verb that goes with "each", and punctuate "however" with a semicolon and a comma.'],
  [c, 'Some people think bats are blind. Bats can actually see quite well.', 'Although some people think bats are blind, they can actually see quite well.', 'Begin with "Although" and replace the second "bats" with a pronoun.']
]);
add(7, [
  [c, 'The city built a new bridge. The old bridge could no longer carry heavy trucks.', 'The city built a new bridge because the old one could no longer carry heavy trucks.', 'Show the reason with "because", and replace the repeated noun.'],
  [c, 'Sofia was exhausted after the race. She stayed to cheer for her teammates.', 'Exhausted after the race, Sofia still stayed to cheer for her teammates.', 'Open with the describing phrase and follow it with a comma and the person it describes.'],
  [r, 'Hiking along the ridge, a storm appeared in the distance.', 'While we were hiking along the ridge, a storm appeared in the distance.', 'A storm cannot hike. Add the people who were hiking.'],
  [c, 'The inventor tested forty designs. Only one of the designs worked. That design changed the industry.', 'The inventor tested forty designs, but the only one that worked changed the industry.', 'Use "but" for the contrast and "that" to connect the last idea.'],
  [r, 'The committee gave their report it was longer than anyone expected.', 'The committee gave its report, which was longer than anyone expected.', 'Fix the run-on with a comma and "which", and match the pronoun to "committee".'],
  [c, 'Wind turbines produce no smoke. They can be noisy. Some neighbors object to them.', 'Although wind turbines produce no smoke, some neighbors object to them because they can be noisy.', 'Use "although" for the contrast and "because" for the reason.'],
  [r, 'Not only did she win the science fair but also the spelling bee.', 'She won not only the science fair but also the spelling bee.', 'The words after "not only" and "but also" should be the same kind of phrase.'],
  [c, 'The author grew up on a ranch near Marfa. Her novels often describe the desert.', 'The author, who grew up on a ranch near Marfa, often describes the desert in her novels.', 'Set off the fact about her childhood with commas and "who".']
]);
add(8, [
  [c, 'The council approved the plan. Several members had doubts about its cost.', 'The council approved the plan even though several members had doubts about its cost.', 'Use "even though" to show that the doubts did not stop the vote.'],
  [c, 'The telescope was launched in December. It sent back its first images in July. The images amazed scientists.', 'The telescope, launched in December, sent back its first images in July, amazing scientists.', 'Keep "the telescope sent back its first images" as the main idea and turn the others into phrases.'],
  [r, 'Having studied all night, the test seemed easy to Priya.', 'Having studied all night, Priya found the test easy.', 'The opening phrase must describe the person who studied.'],
  [c, 'A new law was passed by the legislature. Schools were required by the law to add recess.', 'The legislature passed a new law that required schools to add recess.', 'Use the active voice: say who passed the law and what the law required.'],
  [r, 'The museum offers tours, hosting lectures, and it has a cafe.', 'The museum offers tours, hosts lectures, and has a cafe.', 'Items in a list should have the same form.'],
  [c, 'Many students wanted a later start time. The principal agreed to try it for one semester. She remained unsure about bus schedules.', 'Because many students wanted a later start time, the principal agreed to try it for one semester, although she remained unsure about bus schedules.', 'Use "because" for the reason and "although" for her doubt.'],
  [r, 'The effects of the drought was felt by farmers, they lost most of there crops.', 'Farmers felt the effects of the drought; they lost most of their crops.', 'Fix the verb, the comma splice and the word that shows ownership.'],
  [c, 'Rosalind Franklin took a famous X-ray photograph. The photograph helped reveal the structure of DNA.', 'Rosalind Franklin took a famous X-ray photograph that helped reveal the structure of DNA.', 'Use "that" so the photograph is named only once.']
]);
}
}
