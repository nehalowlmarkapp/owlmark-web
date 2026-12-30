/* Word meanings, figurative language and summaries on the grade 3 passages (2026-12-30); see r5-words.js for the reason. All questions
   are our own, on our own passages, and the meanings come from the passages themselves. New read-aloud text: these need recordings.
   Loaded after the passages, before r-ccss.js. */
{
const { mc } = window.OWL_Q, X = 'voc', V = 'ELA.3.V.1.3', W = 'ELA.3.V.1.2', F = 'ELA.3.R.3.1', S = 'ELA.3.R.3.2';
const q = (n, psg, code, diff, stem, right, wrong, why, think) => mc('r3v-' + String(n).padStart(4, '0'), X, code, stem, [right, ...wrong], why, { diff, psg, ...(think ? { think: true } : {}) });
window.OWL_BANK.R3.items.push(
  // Lightning: Nature's Giant Spark
  q(1, 'l3light', F, 3, 'The article says, "When thunder roars, go indoors." Why does it say that thunder roars?', 'to show that thunder is loud, like a big animal', ['to show that thunder comes from lions in the sky', 'to show that thunder is quiet and far away', 'to show that thunder is a kind of bright light'],
    'What animal roars? What does its voice sound like?\nA lion\'s roar is very loud, and so is thunder. The word shows that thunder is loud, like a big animal.'),
  q(2, 'l3light', W, 2, 'The word indoors is made of two smaller words. What does it mean?', 'inside a building', ['next to a door', 'out in the yard', 'under a tall tree'],
    'Split the word: in + doors. Where are you after you walk in through a door?\nYou are inside a house or another building. Indoors means inside a building.'),
  // The Dog Who Rode the Mail Trains
  q(3, 'g3owney', V, 1, 'The text says that Owney was scruffy. What does scruffy mean?', 'messy and not clean', ['big and strong', 'quick and quiet', 'sad and very old'],
    'Nobody knew where this dog had come from. How does a dog look when no one takes care of it?\nNo one brushes it or washes it. Scruffy means messy and not clean.'),
  q(4, 'g3owney', V, 2, 'The text says that Owney\'s tags "weighed him down." What does this mean?', 'They were heavy for him to carry.', ['They told how much he weighed.', 'They fell off when he sat down.', 'They were too loud for him at night.'],
    'How many tags did Owney have? What did John Wanamaker give him to help?\nHe got a jacket so that the tags had more room. He needed it because the tags were heavy for him to carry.'),
  q(5, 'g3owney', S, 3, 'Which sentence is the best summary of the text?', 'Owney followed the mail trains, got many tags and is still remembered today.', ['Owney slept on the mailbags because he did not care for soft beds or laps.', 'Owney had one tag that was shaped like a doghouse and many that were plain.', 'Owney lived in a time when there were no airplanes or trucks to carry the mail.'],
    'A summary tells the most important parts of the whole text. Which choices tell only one small detail?\nThe text tells about his train rides, his tags and his stamp. The best summary says that Owney followed the mail trains, got many tags and is still remembered today.', true),
  // A Brand-New Island
  q(6, 'q3surtsey', F, 2, 'The text says, "Waves pull at its sides day and night." What does "day and night" mean here?', 'all the time', ['only when it is dark', 'two times each day', 'when the sun goes down'],
    'Do waves ever stop to rest?\nThe waves never stop, so "day and night" means all the time. That is why the island gets smaller.'),
  q(7, 'q3surtsey', V, 2, 'The birds\' droppings "made the soil rich." What does rich mean here?', 'good for growing plants', ['worth a lot of money', 'very sweet to eat', 'hard and full of rock'],
    'The word rich has more than one meaning. What happened to the ground around the nests?\nIt turned green, because plants grew there. So rich soil is good for growing plants.'),
  // The Cat Who Ran a Station
  q(8, 'y3tama', V, 1, 'Tama was the stationmaster. What is a stationmaster?', 'the person who runs a station', ['the person who drives a train', 'the person who buys a ticket', 'the person who cleans a hat'],
    'The author tells you what the word means. Read the next sentence.\nIt says, "That is the person who runs a station."'),
  q(9, 'y3tama', V, 2, 'The text says, "For her pay, she got cat food." What is pay?', 'what you get for doing a job', ['what you wear to go to work', 'what you say to a new friend', 'what you play with after school'],
    'What did the railway give Tama? What do people get when they work?\nPeople get money for their work, and Tama got cat food. Pay is what you get for doing a job.'),
  q(10, 'y3tama', S, 3, 'Which sentence is the best summary of the text?', 'A cat got a job at a small station, and more people began to ride the train.', ['A cat had a gold name tag and a hat that took more than six months to make.', 'A cat named Nitama got a job after another cat died at the age of 16.', 'A cat lived close to a station and liked to sit where the riders could pet her.'],
    'What was the trouble at the start? What did Tama change?\nFew people rode the train, and then many came to see Tama. The best summary has both parts: a cat got a job at a small station, and more people began to ride the train.', true),
  // The Bell at Number Nine
  q(11, 't3bell', V, 1, 'The story says, "The curtain moved." What is a curtain?', 'a cloth that hangs in a window', ['a rope that rings a bell', 'a wall around a garden', 'a kite that lost its string'],
    'Mrs. Voss came to the window. What do many windows have that a person can move to look out?\nA curtain is a cloth that hangs in a window.'),
  q(12, 't3bell', F, 3, 'The story says, "Mrs. Voss\'s whole face changed." What does this mean?', 'She began to look happy.', ['She put on a funny mask.', 'She washed her face quickly.', 'She turned into someone else.'],
    'What did June do with her hands just before this? What did Mrs. Voss bring to the door?\nMrs. Voss understood June at last. She came out with the kite and a plate, so her face changed because she began to look happy.', true),
  // The Birds That Never Forget a Face
  q(13, 't3crow', V, 2, 'The scientists wanted to "put bands on their legs." What are bands here?', 'small rings that go around a leg', ['groups of people who play music', 'long strings that tie birds together', 'little shoes that keep feet warm'],
    'The word has more than one meaning. What could a scientist put on a bird\'s leg to know it again?\nA little ring fits around the leg and stays there. So bands are small rings that go around a leg.'),
  // The Tree That Owns Itself
  q(14, 'x3tree', F, 3, 'The author calls the young tree the "son" of the old oak. Why?', 'It grew from a seed of the old tree.', ['It was planted by a man and his son.', 'It is a boy who likes to climb trees.', 'It is much older than the first tree.'],
    'What is an acorn? Where did the acorn for the young tree come from?\nAn acorn is the seed of an oak. The young tree is like a child, because it grew from a seed of the old tree.', true),
  q(15, 'x3tree', V, 1, 'The text says that a garden club helped to plant the young tree. What is a club?', 'a group of people who like the same thing', ['a tool that is used to dig a hole', 'a sandwich that has three pieces of bread', 'a law that tells people what to do'],
    'The word has more than one meaning. Who can help to plant a tree?\nPeople can. A garden club is a group of people who like gardens, so a club is a group of people who like the same thing.'),
  // The Loudest Frog
  q(16, 'g3loudfrog', V, 2, 'Bo "puffed himself up" before he sang. What did he do?', 'He filled himself with air to look bigger.', ['He jumped as high as he could in the air.', 'He hid under a leaf so that no one saw him.', 'He ate so much that he could not sing.'],
    'What does a frog need to sing loudly? What happens to a balloon when you puff air into it?\nIt gets bigger. Bo filled himself with air to look bigger and sing louder.'),
  q(17, 'g3loudfrog', F, 3, 'The story says, "Soon the whole pond rang." What does this mean?', 'The song of the frogs was heard all over the pond.', ['A bell was ringing on the other side of the pond.', 'Someone was calling the frogs on the phone.', 'The water in the pond was shaped like a ring.'],
    'Is there a bell in this story? What did Dot and the other frogs begin to do?\nThey all sang again. The pond "rang" because the song of the frogs was heard all over the pond.'),
  // Every Florida Kid Should Learn to Swim
  q(18, 'swim', F, 3, 'The author says that "swimming opens the door to fun." What does this mean?', 'Swimming lets you do many fun things.', ['Swimming is done in a room with a door.', 'Swimming is more fun than a birthday party.', 'Swimming makes it hard to open a door.'],
    'What can you do when a door is open? What can kids who swim do?\nYou can go in. Kids who swim can snorkel, join a team or play in the waves. So swimming lets you do many fun things.'),
  // Two Poems
  q(19, 'poems', F, 2, 'In "Summer Storm," the poet writes that "rain drums on the roof." What does this help you hear?', 'the sound of rain hitting the roof again and again', ['the sound of a band that plays on top of a house', 'the sound of the wind in the leaves of a palm tree', 'the sound of a person who walks across the roof'],
    'What sound does a drum make when you tap it fast?\nIt makes many little beats. The words help you hear the sound of rain hitting the roof again and again.'),
  // Four Steps
  q(20, 's3stairs', S, 3, 'The poem says, "Now the boxes fill the floor. Soon we\'ll use another door." What is happening?', 'The family is moving to a new home.', ['The family is painting the old steps.', 'The family is going to bed for the night.', 'The family is playing a game with boxes.'],
    'When do people put all of their things in boxes? Why would they use another door?\nThey are leaving this house for good. The family is moving to a new home.', true)
);
}
