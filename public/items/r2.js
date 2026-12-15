/* Owlmark Grade 2 reading: 34 original multiple-choice items in the style of FAST Star Reading
   (34 questions on test day: short vocabulary-in-context items first, then reading passages).
   Aligned to FLDOE B.E.S.T. ELA Grade 2 benchmarks (checked 2026-12-15). Every passage and item was written
   for Owlmark. Not copied or adapted from any released or secure item. Not affiliated with Renaissance or the
   Florida Department of Education. */
{
const { mc } = window.OWL_Q;
const V = 'voc', L = 'lit', I = 'inf';
window.OWL_BANK['R2'] = {
  short: 'Star Reading', test: 'FAST Star Reading practice', style: 'star', tts: false, minutes: 0, shuffle: true, ordered: true,
  about: 'Multiple-choice questions like FAST Star Reading, which second graders take three times a year (34 questions on test day). Your child reads on their own: the first questions are single sentences, then come short stories, a poem and articles.',
  cats: { voc: 'Vocabulary and word parts', lit: 'Reading stories and poems', inf: 'Reading informational text' },
  passages: {
    kite: { diff: 2, title: 'The Kite Contest', paras: [
      'Mia had built her kite all by herself. It was bright yellow with a long, swishy tail. On Saturday, she and Grandpa walked to Palmetto Park for the kite contest.',
      'The park was packed with people. Kites of every color floated over the field like a flock of giant butterflies.',
      'Mia held her kite high and ran as fast as she could. The kite rose for a moment. Then it wobbled and dove straight into the grass.',
      '"This wind is terrible!" Mia groaned. "It keeps knocking my kite down."',
      'Grandpa licked his finger and held it up. "This wind is just right," he said with a grin. "It is steady and strong. Your kite just needs a little help. Let\'s make the tail longer so it stops spinning."',
      'They tied two of Grandpa\'s old handkerchiefs to the end of the tail. Mia\'s arms felt tired, but she tried again. This time she let the string out slowly, bit by bit.',
      'Up, up went the kite. It climbed higher than the oak trees. It stopped wobbling and sailed smoothly, its tail swishing back and forth.',
      'Mia did not win a ribbon that day. A boy with a dragon kite took first prize. But Mia did not mind one bit. She watched her yellow kite dance in the sky until the sun went down.',
      '"Next year," she told Grandpa, "I\'m going to build a dragon."'] },
    rain: { diff: 1, title: 'Rain on the Roof', poem: true, paras: [
      'Tap, tap, tap on the roof up high,\nLittle gray drops from a little gray sky.\nThey drum on the window, they hop on the street,\nThey dance in the puddles like tiny wet feet.',
      'The flowers drink deeply, the grass turns bright green,\nThe sidewalk is shining, all slippery and clean.\nThen out comes the sun, and the clouds drift away,\nAnd I race to the door, for it\'s time to go play!'] },
    turtle: { diff: 2, title: 'Sea Turtle Nests', paras: [
      'Every summer, sea turtles visit the beaches of Florida. They do not come to play in the sand. They come to lay their eggs.',
      '## A Night on the Beach',
      'A mother sea turtle crawls out of the ocean at night. She uses her back flippers to dig a deep hole in the sand. Then she lays about one hundred eggs, each about the size of a ping-pong ball. She covers the eggs with sand and slowly returns to the sea.',
      '## Waiting in the Sand',
      'The warm sand keeps the eggs safe and cozy. After about two months, the babies are ready to hatch. A baby sea turtle is called a hatchling.',
      '## The Race to the Sea',
      'Hatchlings usually leave the nest at night. They crawl toward the brightest light they can see. On a dark beach, that light is the moon and stars shining on the water. The hatchlings scurry across the sand and into the waves.',
      '## How People Help',
      'Bright lights from houses and streets can confuse hatchlings, so they crawl the wrong way. That is why many beach towns ask people to turn off outdoor lights during nesting season. Volunteers also put up signs and tape around nests so no one steps on them.',
      '## Fact Box',
      'Sea turtles have lived on Earth for millions of years. Many mother sea turtles come back to nest on the same beach where they hatched.'] },
    garden: { diff: 1, title: 'Our School Needs a Garden', by: 'by Jayden, a second grader', paras: [
      'I think our school should plant a garden. A garden would help us learn, help us eat healthy food and make our school prettier.',
      'First, a garden would help us learn. We could measure how tall the plants grow each week. We could find out what plants need, like water and sunlight.',
      'Second, kids might eat more vegetables. My cousin\'s school has a garden. He says he never liked carrots until he grew his own.',
      'Third, our school yard is mostly gray. Flowers and green plants would make it a happier place to play.',
      'A garden takes work, but our class is ready to help. Please, let\'s plant a garden at our school!'] }
  },
  items: [
    mc('r2r-0001', V, 'ELA.2.V.1.3', 'Choose the word that best completes the sentence. The baby bird was too ___ to fly, so it stayed in the nest.', ['young', 'loud', 'tall', 'fast'], 'A bird that cannot fly yet and stays in the nest is young.', { diff: 1, sample: true }),
    mc('r2r-0002', V, 'ELA.2.V.1.3', 'Choose the word that best completes the sentence. Dad used a ___ to pound the nail into the board.', ['hammer', 'pillow', 'spoon', 'ribbon'], 'You pound a nail with a hammer.', { diff: 1 }),
    mc('r2r-0003', V, 'ELA.2.V.1.3', 'Choose the word that best completes the sentence. We had to ___ because the baby was asleep.', ['whisper', 'shout', 'cheer', 'sing'], 'The clue "the baby was asleep" tells us to be quiet, so whisper fits.', { diff: 1, sample: true }),
    mc('r2r-0004', V, 'ELA.2.V.1.3', 'Choose the word that best completes the sentence. The ice cream began to ___ in the hot sun.', ['melt', 'freeze', 'grow', 'bounce'], 'Heat turns ice cream to liquid, so it melts.', { diff: 1 }),
    mc('r2r-0005', V, 'ELA.2.V.1.2', 'What does the word unhappy mean?', ['not happy', 'very happy', 'happy again', 'happy before'], 'The prefix un- means "not," so unhappy means not happy.', { diff: 1, sample: true, traps: { 2: 'Happy again would be a word with re-, not un-.' } }),
    mc('r2r-0006', V, 'ELA.2.V.1.2', 'Which word means "to read again"?', ['reread', 'unread', 'reader', 'reading'], 'The prefix re- means "again," so reread means read again.', { diff: 2 }),
    mc('r2r-0007', V, 'ELA.2.V.1.2', 'A careful painter is a painter who', ['paints with care', 'paints without care', 'paints very fast', 'paints again'], 'The suffix -ful means "full of," so careful means full of care.', { diff: 2, traps: { 1: 'Without care would be careless. The suffix -less means without.' } }),
    mc('r2r-0008', V, 'ELA.2.V.1.3', 'The trail was so narrow that we had to walk in a single line. What does narrow mean?', ['not wide', 'very long', 'very muddy', 'very steep'], 'If people must walk one at a time in a single line, the trail is not wide.', { diff: 2 }),
    mc('r2r-0009', V, 'ELA.2.V.1.3', 'Kim swung the bat and hit the ball over the fence. In this sentence, what is a bat?', ['a stick used to hit a ball', 'an animal that flies at night', 'a kind of hat', 'a loud noise'], 'Bat has more than one meaning. The clues "swung" and "hit the ball" show it is the stick used in a game.', { diff: 2 }),
    mc('r2r-0010', V, 'ELA.2.V.1.3', 'Which word means the opposite of empty?', ['full', 'open', 'clean', 'small'], 'An empty cup has nothing in it, and a full cup has no room left. They are opposites.', { diff: 1 }),

    mc('r2r-0011', L, 'ELA.2.R.1.1', 'Read "The Kite Contest." Where does most of the story take place?', ['at a park', 'at a beach', 'at school', 'at a store'], 'Paragraph 1 says Mia and Grandpa walked to Palmetto Park, and the rest of the story happens there.', { diff: 1, psg: 'kite', sample: true }),
    mc('r2r-0012', L, 'ELA.2.R.1.1', 'What problem does Mia have at the beginning of the story?', ['Her kite keeps falling down.', 'She cannot find the park.', 'Her kite has no string.', 'Grandpa is too tired to help.'], 'In paragraph 3 the kite wobbles and dives into the grass, and Mia says the wind keeps knocking it down.', { diff: 1, psg: 'kite', sample: true }),
    mc('r2r-0013', L, 'ELA.2.R.1.3', 'How are Mia\'s and Grandpa\'s ideas about the wind different?', ['Mia thinks the wind is bad, but Grandpa thinks it is good for kites.', 'Mia thinks the wind is too weak, but Grandpa thinks it is too strong.', 'Both think the wind is terrible.', 'Grandpa thinks the wind is bad, but Mia thinks it is good.'], 'Mia says "This wind is terrible!" Grandpa says "This wind is just right." Two characters can see the same thing in different ways.', { diff: 2, psg: 'kite', sample: true }),
    mc('r2r-0014', L, 'ELA.2.R.1.1', 'What do Mia and Grandpa do to fix the kite?', ['They make the tail longer.', 'They buy a new kite.', 'They cut off the tail.', 'They wait for a new wind.'], 'Paragraph 6: they tie two handkerchiefs to the end of the tail to make it longer.', { diff: 1, psg: 'kite' }),
    mc('r2r-0015', L, 'ELA.2.R.3.1', 'Read this sentence from paragraph 2: "Kites of every color floated over the field like a flock of giant butterflies." What does this simile help the reader picture?', ['many bright kites moving gently in the sky', 'butterflies eating flowers', 'a storm blowing kites away', 'kites lying in the grass'], 'A simile compares two things using like or as. The kites are compared to colorful butterflies floating in the air.', { diff: 2, psg: 'kite' }),
    mc('r2r-0016', L, 'ELA.2.R.3.1', 'Which words from paragraph 7 are an example of alliteration?', ['sailed smoothly', 'Up, up', 'higher than', 'back and forth'], 'Alliteration is when words close together start with the same sound. Sailed smoothly both start with s.', { diff: 3, psg: 'kite' }),
    mc('r2r-0017', L, 'ELA.2.R.1.2', 'What is a theme of the story?', ['If something does not work, try again in a new way.', 'Only winners have fun at a contest.', 'Kites are hard to build.', 'Grandparents know everything.'], 'Mia\'s kite fails, she changes the tail and tries again slowly, and it flies. She is happy even without a ribbon.', { diff: 2, psg: 'kite', traps: { 1: 'Mia does not win but still has fun, so the story shows the opposite.' } }),
    mc('r2r-0018', L, 'ELA.2.R.3.2', 'Which is the best retelling of the story?', ['Mia\'s kite keeps falling. Grandpa helps her make the tail longer. The kite flies high, and Mia is happy even though she does not win.', 'A boy with a dragon kite wins first prize at the park.', 'Mia and Grandpa walk to the park on Saturday.', 'Mia wants to build a dragon kite next year.'], 'A good retelling tells the important events from beginning to end. The other choices tell only one part.', { diff: 2, psg: 'kite' }),
    mc('r2r-0019', L, 'ELA.2.R.1.4', 'Read the poem "Rain on the Roof." Which word rhymes with high?', ['sky', 'drops', 'street', 'roof'], 'High and sky end with the same sound, and they end lines 1 and 2.', { diff: 1, sample: true, psg: 'rain' }),
    mc('r2r-0020', L, 'ELA.2.R.1.4', 'Which sentence describes the rhyme pattern of the poem?', ['Every two lines in a row rhyme with each other.', 'None of the lines rhyme.', 'Only the first and last lines rhyme.', 'Every line rhymes with every other line.'], 'High/sky, street/feet, green/clean, away/play. Each pair of lines in a row rhymes.', { diff: 2, psg: 'rain' }),
    mc('r2r-0021', L, 'ELA.2.R.3.1', 'The poem says the drops "dance in the puddles like tiny wet feet." What does this simile describe?', ['raindrops splashing and bouncing in puddles', 'children wearing rain boots', 'a dance class', 'the sun coming out'], 'The raindrops are compared to tiny feet dancing, which helps you picture them splashing up and down.', { diff: 2, psg: 'rain' }),
    mc('r2r-0022', L, 'ELA.2.R.1.2', 'What is the poem mostly about?', ['a rainy day that ends in sunshine and play', 'a child who is afraid of storms', 'how to plant flowers', 'a roof that needs to be fixed'], 'The poem describes the rain, what it does, and then the sun coming out so the speaker can play.', { diff: 2, psg: 'rain' }),

    mc('r2r-0023', I, 'ELA.2.R.2.2', 'Read "Sea Turtle Nests." What is the central idea of the text?', ['Sea turtles lay eggs on Florida beaches, and the babies must reach the ocean.', 'Sea turtles like to play in the sand.', 'Ping-pong balls are the same size as eggs.', 'Beach towns have many lights.'], 'Each section tells part of the nesting story, from laying eggs to hatchlings reaching the sea.', { diff: 2, psg: 'turtle', sample: true }),
    mc('r2r-0024', I, 'ELA.2.R.2.2', 'How many eggs does a mother sea turtle lay in one nest?', ['about one hundred', 'about ten', 'about two', 'about one thousand'], 'The section "A Night on the Beach" says she lays about one hundred eggs.', { diff: 1, sample: true, psg: 'turtle' }),
    mc('r2r-0025', I, 'ELA.2.V.1.3', 'Read this sentence: "The hatchlings scurry across the sand and into the waves." What does scurry mean?', ['move quickly with small steps', 'sleep deeply', 'swim slowly', 'dig a hole'], 'They are racing to the sea, so scurry means to hurry with quick, small steps.', { diff: 2, psg: 'turtle' }),
    mc('r2r-0026', I, 'ELA.2.R.2.1', 'Which section would help you learn why beach towns turn off lights?', ['How People Help', 'A Night on the Beach', 'Waiting in the Sand', 'Fact Box'], 'Headings tell what each section is about. "How People Help" explains that lights confuse hatchlings.', { diff: 1, psg: 'turtle' }),
    mc('r2r-0027', I, 'ELA.2.R.2.1', 'Why did the author include the Fact Box?', ['to share extra interesting facts about sea turtles', 'to tell the reader how to build a nest', 'to show the steps of hatching in order', 'to give the author\'s opinion'], 'A fact box is a text feature that adds extra facts that do not fit in the main sections.', { diff: 2, psg: 'turtle' }),
    mc('r2r-0028', I, 'ELA.2.R.2.2', 'Why can bright lights be a problem for hatchlings?', ['They make hatchlings crawl the wrong way.', 'They make the sand too hot.', 'They wake up the mother turtle.', 'They help hatchlings find the water.'], 'Hatchlings crawl toward the brightest light. Lights from houses can lead them away from the ocean.', { diff: 2, psg: 'turtle' }),
    mc('r2r-0029', I, 'ELA.2.R.2.3', 'What is the author\'s main purpose for writing "Sea Turtle Nests"?', ['to explain how sea turtles nest and how people help', 'to tell a funny story about a turtle', 'to convince people to buy turtles', 'to describe a trip to the beach'], 'The text gives facts and explains a process, so the author\'s purpose is to explain or inform.', { diff: 2, psg: 'turtle' }),
    mc('r2r-0030', I, 'ELA.2.R.2.4', 'Read "Our School Needs a Garden." What is Jayden\'s opinion?', ['The school should plant a garden.', 'Carrots taste bad.', 'The school yard should be gray.', 'Gardens are too much work.'], 'Paragraph 1 says "I think our school should plant a garden." The words "I think" often signal an opinion.', { diff: 1, psg: 'garden', sample: true }),
    mc('r2r-0031', I, 'ELA.2.R.2.4', 'Which is NOT one of the reasons Jayden gives?', ['A garden would give kids a place to hide.', 'A garden would help kids learn.', 'A garden could help kids eat more vegetables.', 'A garden would make the school prettier.'], 'Jayden gives three reasons: learning, healthy food and a prettier school. Hiding is never mentioned.', { diff: 2, psg: 'garden' }),
    mc('r2r-0032', I, 'ELA.2.R.2.4', 'Jayden tells about his cousin who learned to like carrots. Which reason does this detail support?', ['Kids might eat more vegetables.', 'A garden would help kids learn to measure.', 'The school yard is gray.', 'The class is ready to help.'], 'The cousin story comes right after "kids might eat more vegetables" and gives an example of it.', { diff: 3, psg: 'garden' }),
    mc('r2r-0033', I, 'ELA.2.R.2.3', 'Why did Jayden most likely write this text?', ['to convince readers to plant a school garden', 'to teach readers how to grow carrots', 'to tell a story about his cousin', 'to describe what plants need'], 'Jayden gives an opinion, reasons and ends with "Please, let\'s plant a garden." He wants to convince readers.', { diff: 2, psg: 'garden' }),
    mc('r2r-0034', I, 'ELA.2.R.2.2', 'In paragraph 2, what are two things Jayden says plants need?', ['water and sunlight', 'tape and signs', 'sand and waves', 'carrots and flowers'], 'Paragraph 2 says plants need "water and sunlight."', { diff: 1, psg: 'garden' })
  ]
};
}
