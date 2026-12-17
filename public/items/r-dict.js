/* Dictionary-entry questions (STAAR reading TEKS 3.3(A), 4.3(A), 5.3(A), 6.2(A), 7.2(A), 8.2(A): use print or
   digital resources to determine meaning). Like the released 2026 STAAR Grade 3 test: read a dictionary entry,
   then pick the definition that matches how a word is used. Entries, sentences and definitions are Owlmark's own.
   Added to the Texas writing/reading pools only (W-R3..W-R8, category voc so Texas counts them as Reading). */
{
const { put } = window.OWL_STATE.lib, ROM = 'Definition ';
const TEKS = { 3: '3.3(A)', 4: '4.3(A)', 5: '5.3(A)', 6: '6.2(A)', 7: '7.2(A)', 8: '8.2(A)' };
const D = (g, id, word, syl, pos, defs, sent, ans, diff, why) => ({
  id: `d${g}-${id}`, cat: 'voc', type: 'mc', fixed: true, diff, align: { TEKS: TEKS[g], CCSS: `L.${g}.4c` },
  stem: `Read the dictionary entry. Which definition best matches the way the word "${word}" is used in the sentence?`,
  fig: { k: 'dict', word, syl, pos, defs, sent },
  choices: defs.map((_, k) => ROM + (k + 1)), answer: ans,
  why: `Read the sentence and find "${word}".\nAsk what "${word}" means in that sentence. ${why}\nTry each definition in place of the word. Definition ${ans + 1} fits: "${defs[ans]}".\nThe other definitions are real meanings of the word, but they do not make sense in this sentence.\nWhy? Many words have more than one meaning, so the sentence decides which one is right.`
});
const items = {
  3: [
    D(3, 'bark', 'bark', 'bark', 'noun', ['the hard outer covering of a tree', 'the short, loud sound a dog makes', 'a short, sharp shout', 'a kind of sailing ship with three or more masts'], 'Mia rubbed her hand over the rough bark of the old oak tree.', 0, 1, 'The sentence is about touching part of an oak tree.'),
    D(3, 'fair', 'fair', 'fair', 'adjective', ['treating everyone in the same way', 'light in color', 'clear and sunny, not stormy', 'not very good and not very bad'], 'The weather report says tomorrow will be fair, so we can go to the beach.', 2, 2, 'The sentence is about the weather for a beach day.'),
    D(3, 'train', 'trains', 'train', 'verb', ['to teach a person or animal how to do something', 'to practice to get ready for a sport or contest', 'to point something at a target', 'to make a plant grow in a certain direction'], 'Rosa trains every morning for the big race.', 1, 2, 'Rosa is getting ready for a race.'),
    D(3, 'light', 'light', 'light', 'adjective', ['not heavy', 'bright, not dark', 'pale in color', 'small in amount'], 'The box of feathers was so light that Ben carried it with one finger.', 0, 1, 'Ben can carry the box with one finger.')
  ],
  4: [
    D(4, 'present', 'present', 'pre•sent', 'verb', ['to give something to someone in a formal way', 'to show or perform something for an audience', 'to bring up a problem or question', 'to introduce one person to another in a formal way'], 'Each team will present its science project to the class on Friday.', 1, 2, 'The teams are showing their projects to the class.'),
    D(4, 'spring', 'spring', 'spring', 'noun', ['the season between winter and summer', 'a coil of metal that goes back to its shape after it is pressed', 'a place where water comes up from the ground', 'a quick jump'], 'The hikers filled their bottles with cold water from a spring near the trail.', 2, 2, 'The hikers get water from it.'),
    D(4, 'scale', 'scale', 'scale', 'noun', ['a tool for weighing things', 'one of the small, thin plates that cover a fish or snake', 'a series of musical notes going up or down', 'the size of a map or model compared with the real thing'], 'The map\'s scale shows that one inch equals ten miles.', 3, 3, 'It tells how map inches compare with real miles.'),
    D(4, 'settle', 'settled', 'set•tle', 'verb', ['to decide or agree on something', 'to move to a new place and make a home there', 'to sink slowly to the bottom', 'to become calm'], 'Many families settled in the valley after the railroad was built.', 1, 2, 'Families came to live in the valley.')
  ],
  5: [
    D(5, 'conduct', 'conducts', 'con•duct', 'verb', ['to lead a group of musicians', 'to carry out or do', 'to let heat or electricity pass through', 'to behave in a certain way'], 'Copper wire is used in houses because it conducts electricity well.', 2, 2, 'The sentence is about electricity moving through wire.'),
    D(5, 'draft', 'draft', 'draft', 'noun', ['an early version of a piece of writing', 'a flow of cool air in a room', 'a drawing or plan', 'the act of choosing players for a team'], 'Cold air came through the cracked window, and Leo felt a draft on his neck.', 1, 2, 'Leo feels cold air on his neck.'),
    D(5, 'frame', 'frame', 'frame', 'noun', ['the border that holds a picture or mirror', 'the basic structure that holds up a building', 'a single picture in a film or comic strip', 'the size and shape of a person\'s body'], 'Workers built the wooden frame of the house before adding the walls.', 1, 3, 'It is built first and holds up the house.'),
    D(5, 'issue', 'issue', 'is•sue', 'noun', ['a topic or problem people talk about', 'one copy of a magazine printed at a certain time', 'the act of giving something out', 'the result of something'], 'The newest issue of the science magazine has an article about bats.', 1, 2, 'The sentence is about a magazine.')
  ],
  6: [
    D(6, 'yield', 'yields', 'yield', 'verb', ['to produce something, such as a crop', 'to let others go first, as in traffic', 'to stop arguing and give in', 'to bend or break under force'], 'This field yields more corn than any other farm in the county.', 0, 2, 'The field and the corn tell you it is about a crop.'),
    D(6, 'subject', 'subjects', 'sub•ject', 'noun', ['a person or thing being discussed or described', 'an area of study at school', 'a person who lives under the rule of a king or queen', 'the part of a sentence that tells who or what does the action'], 'In the 1700s, the colonists were subjects of the British king.', 2, 3, 'The colonists were ruled by a king.'),
    D(6, 'current', 'current', 'cur•rent', 'noun', ['a flow of water or air in one direction', 'a flow of electricity', 'the general direction of events or opinions', 'a steady movement of people or things in one direction'], 'The swimmers stayed near the shore because the river\'s current was strong near the bridge.', 0, 2, 'The sentence is about swimmers and a river.'),
    D(6, 'compose', 'compose', 'com•pose', 'verb', ['to write music or a poem', 'to make up the parts of something', 'to make yourself calm', 'to arrange the parts of a picture or photograph'], 'Before her speech, Ana took a deep breath to compose herself.', 2, 3, 'Ana takes a deep breath before a speech.')
  ],
  7: [
    D(7, 'resolve', 'resolved', 're•solve', 'verb', ['to find an answer to a problem', 'to decide firmly to do something', 'to separate into parts', 'to make a picture clear and sharp'], 'After the argument, the two friends talked until they resolved their disagreement.', 0, 2, 'The friends talked until their disagreement ended.'),
    D(7, 'bear', 'bear', 'bear', 'verb', ['to carry or hold up the weight of something', 'to put up with something unpleasant', 'to produce, such as fruit', 'to have or show, such as a mark or a name'], 'The old bridge could no longer bear the weight of heavy trucks.', 0, 2, 'The sentence is about a bridge and the weight of trucks.'),
    D(7, 'observe', 'observes', 'ob•serve', 'verb', ['to watch carefully', 'to notice', 'to follow a rule or custom, such as a holiday', 'to say something as a comment'], 'Our family observes the holiday by sharing a meal with neighbors.', 2, 3, 'The family celebrates a holiday in a certain way.'),
    D(7, 'medium', 'medium', 'me•di•um', 'noun', ['something in the middle between two extremes', 'a way of sending information, such as television', 'the material an artist uses, such as paint or clay', 'a substance something lives or grows in'], 'The sculptor\'s favorite medium is clay, but she also works with stone.', 2, 3, 'The sculptor works with clay and stone.')
  ],
  8: [
    D(8, 'assume', 'assumed', 'as•sume', 'verb', ['to believe something is true without proof', 'to take on a job or duty', 'to pretend to have', 'to take control or power'], 'When the mayor resigned, her deputy assumed her duties until the election.', 1, 3, 'The deputy takes on the mayor\'s duties.'),
    D(8, 'check', 'check', 'check', 'verb', ['to look at something to make sure it is correct', 'to stop or slow the growth of something', 'to leave something to be kept for a short time', 'to mark with a ✓'], 'Firefighters dug a trench to check the spread of the wildfire.', 1, 3, 'The trench is meant to keep the fire from spreading.'),
    D(8, 'sound', 'sound', 'sound', 'adjective', ['healthy; not hurt or sick', 'based on good reasons; sensible', 'deep and not disturbed, as in sleep', 'solid and strong; not damaged'], 'The scientist\'s argument was sound because it was supported by careful experiments.', 1, 3, 'It describes an argument backed by experiments.'),
    D(8, 'temper', 'temper', 'tem•per', 'noun', ['a habit of becoming angry quickly', 'a calm state of mind', 'the hardness of a metal', 'a short period of anger'], 'Even when the crowd booed, the coach kept her temper and spoke calmly.', 1, 3, 'The coach stays calm.')
  ]
};
for (const g in items) put('W-R' + g, {}, items[g]);
}
