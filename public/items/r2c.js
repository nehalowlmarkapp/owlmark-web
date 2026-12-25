/* Owlmark Grade 2 reading, second expansion (added 2026-12-25): 12 more original passages (6 stories and poems, 6 articles)
   and 79 questions, so a second grader can take five or more full practice tests without meeting a passage twice.
   Adds to window.OWL_BANK['R2'] from r2.js and r2b.js. Loaded before r-ccss.js and r-teach.js, which add the Common Core code
   and the step-by-step explanation. Correct choice first (the app shuffles).
   Every passage and question was written for Owlmark. Nothing is copied or adapted from a released or secure item.
   Facts checked 2026-12-25: Owney (Smithsonian National Postal Museum; USPS Postal Facts), beavers (National Park Service, Rocky
   Mountain; Smithsonian National Zoo), sea otters (U.S. Department of the Interior), leaf color (National Park Service),
   rain gauge steps (Met Office weather station page). */
{
const { mc } = window.OWL_Q;
const L = 'lit', I = 'inf', B = window.OWL_BANK['R2'];
Object.assign(B.passages, {
  boats: { diff: 2, title: `The Paper Boat Race`, paras: [
    `Every spring, the second graders at Hill Street School raced paper boats in the creek behind the playground. This year, Tomas had a plan.`,
    `"Mine will be the biggest boat of all," he told his friend June. He used three sheets of thick paper and a whole roll of tape. The boat was as long as his arm.`,
    `June folded one small sheet of paper. Then she did something odd. She rubbed a white candle over every part of her boat.`,
    `"Why are you doing that?" asked Tomas.`,
    `"You'll see," said June.`,
    `On race day, Tomas's boat zoomed ahead. Then the paper began to turn dark and soggy. It leaned to one side. It sank before it reached the big rock.`,
    `June's little boat bobbed along behind it. Drops of water rolled right off its sides. It floated past the big rock, past the log and over the finish line.`,
    `"The wax!" said Tomas. "It kept the water out!"`,
    `June nodded. "My first three boats sank in the bathtub," she said. "So I kept trying new things."`,
    `Tomas looked at his soggy boat and grinned. "Can I borrow that candle?" he asked. "I have an idea for next year."`] },
  soup: { diff: 2, title: `Nana's Red Soup`, paras: [
    `The smell reached Vera before she opened the kitchen door. Nana was making borscht, a soup made from beets. It was as red as a fire truck.`,
    `Vera's friend Cole was coming to dinner. Her stomach did a flip. What if Cole thought the soup was strange? At his house, they ate spaghetti.`,
    `"Nana," Vera said softly, "could we have noodles tonight?"`,
    `Nana stopped stirring. She looked at Vera for a long moment. "When I was small," she said, "my mother made this soup on the coldest days. The whole street came to our door. We did not have much, but we had soup to share."`,
    `Vera looked down at her shoes. She had never heard that story before.`,
    `When Cole sat down at the table, his eyes grew wide. "It's so red!" he said. Vera held her breath.`,
    `Cole took one spoonful. Then he took another. "This is great," he said. "It tastes a little sweet. What is it called?"`,
    `Vera sat up tall. "It's borscht," she said. "My great-grandmother made it for her whole street. Do you want to hear about it?"`,
    `Nana smiled and filled Cole's bowl again.`] },
  bear: { diff: 2, title: `The Bear Who Borrowed`, paras: [
    `Bear liked to borrow things. He borrowed Fox's shovel. He borrowed Owl's lantern. He borrowed Squirrel's blue blanket. But Bear never brought anything back.`,
    `"I will return it tomorrow," he always said. Then he forgot.`,
    `One cold night, a storm blew the roof off Bear's den. Rain poured in. Bear ran to Fox. "May I borrow a shovel?" he asked.`,
    `"You already have mine," said Fox.`,
    `Bear ran to Owl. "May I borrow a lantern?"`,
    `"You already have mine," said Owl.`,
    `Bear ran to Squirrel. "May I borrow a blanket?" Squirrel only shook her head.`,
    `Bear went back to his wet den. There, in a messy pile, sat the shovel, the lantern and the blanket. His ears drooped. All this time, his friends had been digging with sticks, walking in the dark and shivering at night.`,
    `Bear worked until the sun came up. He cleaned the shovel. He polished the lantern. He washed the blanket. Then he took each thing home to its owner, along with a jar of his best honey.`,
    `That afternoon, Bear heard footsteps. Fox, Owl and Squirrel had come. They had brought the shovel, the lantern and the blanket.`,
    `"Now," said Fox, "let's fix that roof."`] },
  train: { diff: 2, title: `Night Train`, poem: true, paras: [
    `I lie in my bed with the light turned low,\nAnd I hear the night train, far and slow.\nClickety-clack on the silver track,\nIt hums a song and the hills hum back.`,
    `Who is awake on the train tonight?\nA baker, a drummer, a girl with a kite?\nTheir windows are beads on a long gold string,\nAnd over the river the rails all sing.`,
    `The whistle calls like a big gray owl,\nA sleepy hoot and a soft, low howl.\nIt slips past the barn and the old stone mill,\nThen the song grows small, and the night is still.`,
    `Good night, night train, wherever you go.\nPast cornfields and cities and mountains with snow.\nI'll ride along till the morning gleams,\nFor I bought my ticket inside my dreams.`] },
  window: { diff: 3, title: `The Window Seat`, paras: [
    `Amir and his big sister, Leila, were flying to see their cousins. There was one window seat and one middle seat.`,
    `"I should get the window," said Amir. "I have never been on a plane before. I want to see the clouds from on top!"`,
    `"I should get the window," said Leila. "I get a sick feeling when I can't look outside. Last time, I had a stomachache for three hours."`,
    `They both looked at Dad.`,
    `"You both have good reasons," said Dad. "I think you two can work this out."`,
    `Amir folded his arms. Leila stared at her shoes. Nobody said a word while the line moved forward.`,
    `Then Amir had a thought. He had been thinking only about the clouds. He had not known that Leila felt sick last time. "When does your stomach hurt the most?" he asked.`,
    `"When the plane goes up and when it comes down," said Leila.`,
    `"Then you sit there for those parts," said Amir. "In the middle of the trip, we can trade. That's when the clouds are the best anyway."`,
    `Leila's face changed. "Really?" she said. She pulled a pack of gum from her pocket and handed him a piece. "Chew this when we take off. It helps your ears."`,
    `High above the clouds, they traded seats. Amir pressed his nose to the window. "It looks like a giant snowy field!" he whispered.`] },
  drum: { diff: 2, title: `How Turtle Woke the Village`, paras: [
    `Long ago, in a village by a wide green river, the animals chose a helper to watch the water each night.`,
    `Lion wanted the job. "My roar is the loudest," he said. Monkey wanted it too. "I can climb the highest tree," he said. Turtle said, "I would like to try." The others laughed. "You are too quiet and too slow," said Lion.`,
    `So Lion watched the first night. He roared at every sound, and no one could sleep. Monkey watched the second night. He got bored and swung off to look for figs.`,
    `On the third night, the animals let Turtle have a turn. Turtle sat by the river with only a hollow log beside him. He did not roar. He did not swing away. He watched the water touch one stone, then two, then three.`,
    `The river was rising!`,
    `Turtle knew he could not run fast enough to wake each house. So he picked up a stick and hit the hollow log. BOOM! BOOM! BOOM! The sound rolled through the village like thunder.`,
    `The animals jumped out of bed and hurried up the hill. They were safe when the water came.`,
    `In the morning, Lion bowed his big head. "You did not need to be loud," he told Turtle. "You needed to pay attention." From then on, the hollow log was called a drum, and Turtle was the one who kept it.`] },
  owney: { diff: 2, title: `Owney, the Mail Dog`, paras: [
    `In 1888, a scruffy dog wandered into the post office in Albany, New York. He curled up on a pile of mailbags and fell asleep. The workers let him stay. They named him Owney.`,
    `## A Dog Who Loved Mail`,
    `Owney seemed to love mailbags. Where the bags went, Owney went too. First, he rode on the mail wagon. Then he followed the bags onto a train.`,
    `In those days, letters traveled across the country in special train cars. Workers called clerks sorted the mail while the train rolled along. Owney rode with them. He became the clerks' mascot, an animal that brings a group together.`,
    `## Tags from Everywhere`,
    `The clerks in Albany got Owney a collar with his name on it. When he visited a new place, workers there often added a metal tag. The tags jingled when he walked. Soon Owney had so many tags that they weighed him down! A leader of the post office gave him a little jacket to hold them.`,
    `## Around the World`,
    `In 1895, Owney set off on his longest trip. He traveled with mailbags by ship as well as by train. He even visited Japan and China.`,
    `## Remembering Owney`,
    `Today, people can still see Owney and his tags at the National Postal Museum in Washington, D.C. In 2011, he was even on a postage stamp. That is a fine honor for a dog who loved the mail.`] },
  beaver: { diff: 2, title: `Beavers at Work`, paras: [
    `Splash! A furry brown animal slides into a pond. It is a beaver, and it has a job to do. Beavers are some of the best builders in the animal world.`,
    `## Built-In Tools`,
    `A beaver's front teeth are orange and very strong. They never stop growing. Chewing on wood every day keeps the teeth short and sharp. A beaver can cut down a whole tree with its teeth!`,
    `## Building a Dam`,
    `Beavers use sticks, mud and rocks to build a wall across a stream. The wall is called a dam. The dam slows the water, and a quiet pond forms behind it.`,
    `## A Safe Home`,
    `In the pond, beavers build a home called a lodge. It looks like a pile of sticks shaped like a dome. The doors are under the water, so many enemies cannot get in. Inside, the floor is above the water, so the family stays dry.`,
    `If danger is near, a beaver slaps its flat tail on the water. SMACK! The loud sound warns the other beavers.`,
    `## Helping Others`,
    `Beavers build ponds for themselves, but many other living things use them too. Fish, birds and plants all make their homes there. When beavers work, the whole neighborhood gets something good.`] },
  leaves: { diff: 2, title: `Why Leaves Change Color`, paras: [
    `In summer, most trees are green. In fall, some of them turn gold and orange. Where do the new colors come from? Here is a surprise: some of those colors were there all along!`,
    `## Green in Summer`,
    `Leaves are green because of something inside them called chlorophyll (KLOR-uh-fil). Chlorophyll uses sunlight to help the tree make food. In summer, there is so much of it that the green covers up the other colors in the leaf.`,
    `## A Signal in Fall`,
    `In fall, the days get shorter and cooler. This is a signal to the tree. It is time to save energy for winter. The tree breaks down the chlorophyll in its leaves, and the green fades away.`,
    `## Hidden Colors`,
    `Now the hidden colors can show. The orange in some leaves comes from the same thing that makes carrots orange!`,
    `## Time to Drop`,
    `Before a leaf falls, the tree pulls the last bits of food out of the leaf. It stores them in its branches and trunk. Then the leaf drops to the ground. The tree will rest until spring, when new green leaves will grow.`] },
  gauge: { diff: 2, title: `Make a Rain Gauge`, paras: [
    `How much rain fell last night? You can find out with a rain gauge (GAYJ), a tool that measures rain. Weather scientists use rain gauges, and you can make one at home.`,
    `## What You Need`,
    `• a clear plastic jar with straight sides and a flat bottom\n• a ruler\n• a notebook and a pencil\n• a few heavy rocks`,
    `## What to Do`,
    `1. Take the lid off the jar.`,
    `2. Find an open spot outside. Stay away from trees and roofs. They can block the rain or drip extra water into the jar.`,
    `3. Set the jar on flat ground. Put the rocks around it so the wind cannot knock it over.`,
    `4. Check the jar at the same time every day. Hold the ruler next to the jar, with the zero at the bottom of the water. See how high the water goes.`,
    `5. Write the date and the number in your notebook. Then pour out the water so the jar is empty for the next day.`,
    `## Be a Rain Detective`,
    `After two weeks, look back at your notebook. Which day had the most rain? How many days had no rain at all? Share what you found with your family.`] },
  dinner: { diff: 2, title: `Kids Should Help Make Dinner`, by: `by Rosa, a second grader`, paras: [
    `At many houses, grown-ups make dinner while kids play or watch TV. I think kids should help make dinner at least one night a week.`,
    `First, cooking teaches you things. When I help my uncle make rice, I measure the water. That is math! I read the steps in the recipe, too. Now I know that two half cups make one whole cup.`,
    `Second, kids try more foods when they help. I used to say no to green beans. Then I got to snap the ends off a whole bowl of them. I wanted to know how my beans tasted. Now I eat them every week.`,
    `Third, it helps the grown-ups. My mom comes home tired. When I wash the lettuce and set the table, dinner is ready sooner. Then we all have time to play a game.`,
    `Some people say the kitchen is not safe for kids. It is true that stoves are hot and knives are sharp. But a grown-up can do those jobs. Kids can wash, stir, measure and pour.`,
    `So tonight, ask, "How can I help?" You may learn something, and you may even like the green beans.`] },
  otter: { diff: 3, title: `How Sea Otters Stay Warm`, paras: [
    `The ocean where sea otters live is very cold. Whales and seals have a thick layer of fat called blubber to keep them warm. Sea otters do not. So how do they stay warm?`,
    `## The Thickest Fur`,
    `Sea otters have the thickest fur of any animal. The fur traps air next to the otter's skin, like a puffy coat. The cold water cannot get through.`,
    `The fur works only when it is clean. That is why otters spend a lot of time rubbing, combing and licking it.`,
    `## Lots of Food`,
    `Eating keeps otters warm, too. A sea otter dives down to find clams, crabs and other animals with hard shells. Then it floats on its back and uses its belly like a table. It may hit a shell with a rock to crack it open. An otter can even keep a favorite rock in a loose pocket of skin under its arm!`,
    `## Resting Together`,
    `When otters rest, they float in a group called a raft. They wrap themselves in long seaweed so they do not drift away.`,
    `A baby otter, or pup, cannot dive yet. While its mother looks for food, the pup floats on top of the water and waits for her to come back.`] }
});
const q = (n, c, code, psg, diff, stem, choices, why, x) => mc(`r2r-${String(n).padStart(4, '0')}`, c, 'ELA.2.' + code, stem, choices, why, { psg, diff, ...x });
let n = 200; const add = (c, psg, rows) => rows.forEach(([code, diff, stem, choices, why, x]) => B.items.push(q(++n, c, code, psg, diff, stem, choices, why, x)));

add(L, 'boats', [
  ['R.1.1', 1, `Read "The Paper Boat Race." Where does the race take place?`, [`in a creek behind the playground`, `in the bathtub at June's house`, `at a big lake far from the school`, `in a swimming pool at the park`], `Paragraph 1 says the second graders raced boats "in the creek behind the playground." The bathtub is where June tested her boats at home.`],
  ['R.1.1', 2, `Why does Tomas's boat sink?`, [`The paper gets wet and soggy.`, `It crashes into the big rock.`, `June's boat bumps into it.`, `It has too many people watching.`], `Paragraph 6 says the paper "began to turn dark and soggy." Wet paper gets weak, so the boat leaned and sank before it reached the rock.`],
  ['R.1.1', 2, `Why does June rub a candle on her boat?`, [`The wax keeps water out of the paper.`, `The wax makes the boat look bright.`, `The wax makes the boat heavier.`, `The wax makes the boat smell nice.`], `Water rolled off the sides of June's boat, and Tomas says the wax "kept the water out!"`],
  ['R.1.2', 3, `What lesson does June's boat teach?`, [`Testing and trying again can lead to a good idea.`, `The biggest and fastest boat is always the winner.`, `It is better to keep your ideas a secret from friends.`, `A race is only fun when you finish in first place.`], `June's first three boats sank, but she "kept trying new things." That is how she found an idea that worked.`],
  ['R.1.1', 2, `What does Tomas do at the end that shows he is a good sport?`, [`He grins and asks to borrow the candle.`, `He says the race was not fair.`, `He takes June's boat home.`, `He says he will never race again.`], `Tomas lost, but he smiled and wanted to learn from June. A good sport is kind when someone else wins.`],
  ['R.3.2', 3, `Which is the best retelling of the story?`, [`Tomas builds a big boat and June puts wax on a small one. His boat gets soggy and sinks, but hers floats to the finish.`, `Tomas and June are friends at Hill Street School. They are both in second grade, and they like to be near the creek.`, `June has a white candle. She rubs it on every part of her paper boat, and she will not tell Tomas why she is doing it.`, `Tomas builds the biggest boat of all. It zooms ahead of June's boat, floats past the big rock and wins the race.`], `A good retelling tells the beginning, middle and end. The first choice tells how the boats were made, what went wrong and who finished.`]
]);
add(L, 'soup', [
  ['R.1.1', 1, `Read "Nana's Red Soup." Who is coming to dinner?`, [`Vera's friend Cole`, `Vera's great-grandmother`, `the whole street`, `Nana's mother`], `Paragraph 2 says, "Vera's friend Cole was coming to dinner."`],
  ['R.1.1', 2, `Why does Vera ask for noodles?`, [`She is worried that Cole will think the soup is strange.`, `She thinks that Nana does not have enough beets.`, `She knows that Cole does not like to eat red foods.`, `She wants to learn how to make spaghetti with Nana.`], `Vera wonders, "What if Cole thought the soup was strange?" She knows his family eats spaghetti, so noodles feel safer to her.`],
  ['R.3.1', 2, `The story says the soup was "as red as a fire truck." What does this tell the reader?`, [`The soup is very bright red.`, `The soup is very hot.`, `The soup is in a big truck.`, `The soup is loud.`], `The words "as red as" compare the soup to a fire truck. Fire trucks are bright red, so the soup is too.`],
  ['R.1.1', 3, `How does Nana's story change Vera?`, [`It helps her feel proud of the soup.`, `It makes her want noodles even more.`, `It makes her afraid of cold days.`, `It makes her ask Cole to go home.`], `At first Vera is worried. After she learns the soup was shared with a whole street, she sits up tall and tells Cole about it.`],
  ['V.1.3', 2, `Read this sentence: "Vera held her breath." What does it show about how Vera feels?`, [`She is nervous about what Cole will say.`, `She is tired from running up the stairs.`, `She does not like the smell of the soup.`, `She is angry that Cole came to dinner.`], `Cole has just said, "It's so red!" Vera waits without moving because she is nervous about what comes next.`],
  ['R.1.2', 2, `What is the lesson of this story?`, [`Sharing your family's ways can bring people together.`, `It is best to eat the same food as your friends.`, `Soup is only good on cold days.`, `You should always ask for what you want.`], `Vera almost hid the soup. When she shared it, Cole liked it and wanted to know more.`],
  ['R.1.3', 3, `How do Vera and Nana feel differently about the soup at the start of the story?`, [`Vera is unsure about serving it, but Nana thinks it is special.`, `Vera thinks it is special, but Nana does not like it.`, `Both of them want to make noodles.`, `Both of them are afraid Cole will not come.`], `Vera asks for noodles because she is worried. Nana remembers how her family shared the soup, so it means a lot to her.`]
]);
add(L, 'bear', [
  ['R.1.1', 1, `Read "The Bear Who Borrowed." What is Bear's problem at the beginning?`, [`He does not give back what he borrows.`, `He does not have a den to sleep in.`, `He cannot find the honey that he saved.`, `His friends have borrowed all of his things.`], `Paragraph 1 says, "But Bear never brought anything back."`],
  ['R.1.1', 2, `Why can't Fox lend Bear a shovel?`, [`Bear still has Fox's shovel.`, `Fox's shovel is broken.`, `Fox gave the shovel to Owl.`, `Fox is digging with it.`], `Fox says, "You already have mine." Bear borrowed the shovel and never returned it.`],
  ['R.1.1', 3, `What does Bear understand when he sees the messy pile?`, [`His friends had to live without their things.`, `His friends had taken these things from him.`, `He needs a bigger den for all of his things.`, `The storm had blown these things into his den.`], `Bear thinks of his friends "digging with sticks, walking in the dark and shivering at night" because he had their things.`],
  ['V.1.3', 2, `The story says Bear's "ears drooped." What does drooped mean?`, [`hung down`, `stood up`, `turned red`, `got cold`], `Bear feels sad and sorry. When an animal is sad, its ears may hang down, so drooped means hung down.`],
  ['R.1.2', 2, `What is the moral of this fable?`, [`Take care of what you borrow and give it back.`, `Never let your friends come into your home.`, `Get ready for a storm before the storm comes.`, `Always give honey to a friend who feels sad.`], `Bear loses his friends' trust by keeping their things. When he returns them, his friends come to help.`],
  ['R.1.1', 2, `How do Fox, Owl and Squirrel act at the end?`, [`They forgive Bear and come to help him.`, `They take Bear's honey and leave.`, `They laugh at Bear's wet den.`, `They ask Bear to move away.`], `They come back with the shovel, lantern and blanket, and Fox says, "let's fix that roof."`],
  ['R.3.2', 3, `Which event happens last?`, [`The friends come to help Bear fix his roof.`, `Bear cleans the shovel and washes the blanket.`, `A storm blows the roof off Bear's den.`, `Bear asks Owl for a lantern.`], `The order is: the storm, asking for help, cleaning and returning the things, and then the friends come to fix the roof.`]
]);
add(L, 'train', [
  ['R.1.3', 1, `Read "Night Train." Where is the speaker of the poem?`, [`in bed at home`, `on the train`, `at the train station`, `by the river`], `The first line says, "I lie in my bed with the light turned low."`],
  ['R.1.4', 1, `Which two words rhyme in the first stanza?`, [`low and slow`, `bed and train`, `track and hills`, `song and light`], `Low and slow are at the ends of the first two lines, and they end with the same long o sound.`],
  ['R.3.1', 2, `The poem says, "The whistle calls like a big gray owl." What two things does the poet compare?`, [`a train whistle and an owl`, `a train track and a river`, `an owl and a barn`, `a window and a bead`], `The word "like" shows a comparison. The train's whistle sounds like an owl's hoot.`],
  ['R.3.1', 3, `The poem says the windows "are beads on a long gold string." What does this help you picture?`, [`a row of small, bright lights moving in the dark`, `a girl on the train who is wearing a necklace`, `a train that is made of gold from front to back`, `a string of beads that fell down on the track`], `At night, each lit window looks small and shiny from far away. All in a row, they look like beads on a string.`],
  ['R.1.4', 2, `Which words from the poem sound like the noise a train makes?`, [`clickety-clack`, `silver track`, `morning gleams`, `old stone mill`], `Clickety-clack sounds like wheels rolling over the track. Poets use sound words to help you hear the poem.`],
  ['R.1.1', 3, `What does the speaker mean by "I bought my ticket inside my dreams"?`, [`The speaker will imagine riding the train while asleep.`, `The speaker lost a real ticket in bed.`, `The speaker works on the train at night.`, `The speaker will ride a real train in the morning.`], `You cannot buy a real ticket in a dream. The speaker is falling asleep and will dream about riding the train.`]
]);
add(L, 'window', [
  ['R.1.1', 1, `Read "The Window Seat." What problem do Amir and Leila have?`, [`They both want the same seat.`, `They missed their plane.`, `They lost their cousins.`, `They are both sick.`], `There is only one window seat, and both of them say, "I should get the window."`],
  ['R.1.3', 2, `Why does Leila want to sit by the window?`, [`Looking outside helps her not feel sick.`, `She has never been on a plane.`, `She wants to see her cousins first.`, `She does not want to sit by Dad.`], `Leila says, "I get a sick feeling when I can't look outside." Amir is the one who has never been on a plane.`],
  ['R.1.3', 3, `How are Amir's and Leila's reasons different?`, [`Amir wants to see something new, and Leila wants to feel well.`, `Amir wants to feel well, and Leila wants to see something new.`, `Amir wants to sleep, and Leila wants to read.`, `Amir wants to sit by Dad, and Leila does not.`], `Amir wants to see the clouds for the first time. Leila wants to keep her stomach from hurting.`],
  ['R.1.1', 2, `What helps Amir solve the problem?`, [`He asks Leila a question about how she feels.`, `He asks Dad to choose who gets the window.`, `He tells Leila that he has never been on a plane.`, `He gives Leila a piece of gum for her ears.`], `Amir asks, "When does your stomach hurt the most?" Her answer gives him the idea to trade seats.`],
  ['V.1.3', 2, `In the story, Dad says, "I think you two can work this out." What does "work this out" mean?`, [`find an answer to the problem`, `get some exercise before the trip`, `carry the bags out to the plane`, `do a job to pay for the tickets`], `Amir and Leila have a problem about the seat. Dad thinks they can find a fair answer by themselves.`],
  ['R.1.2', 3, `What is the lesson of the story?`, [`Listening to each other can help you find a fair answer.`, `The oldest child should always be the one who chooses.`, `The best way to end a fight is to stop talking.`, `Grown-ups should be the ones who fix every problem.`], `Once Amir listened to Leila, he thought of a plan that gave each of them what they needed.`],
  ['R.3.1', 2, `Amir says the clouds look "like a giant snowy field." Why does he say this?`, [`The clouds look white and wide, like snow on the ground.`, `The plane has landed in a field that is full of snow.`, `The air outside the plane is cold enough for snow.`, `The clouds are moving fast, like snow in a storm.`], `The word "like" shows he is comparing. From above, clouds look white, soft and wide, the way a snowy field does.`]
]);
add(L, 'drum', [
  ['R.1.1', 1, `Read "How Turtle Woke the Village." What job do the animals need done?`, [`watching the river at night`, `cooking food for the village`, `building a boat`, `picking figs from the trees`], `Paragraph 1 says the animals chose a helper "to watch the water each night."`],
  ['R.1.1', 2, `Why is Lion not a good helper on the first night?`, [`He roars at every sound, so no one can sleep.`, `He gets bored and leaves to look for figs.`, `He falls asleep and does not see the river.`, `He is so quiet that no one can hear him.`], `Paragraph 3 says Lion "roared at every sound, and no one could sleep." Monkey is the one who left to look for figs.`],
  ['R.1.1', 2, `How does Turtle know the river is rising?`, [`He sees the water touch more and more stones.`, `He hears Lion roar from the top of the hill.`, `He feels the water move under his hollow log.`, `He hears Monkey call to him from a tall tree.`], `Turtle "watched the water touch one stone, then two, then three." Each new stone meant the water was higher.`],
  ['R.3.1', 2, `The sound of the log "rolled through the village like thunder." What does this tell you about the sound?`, [`It was loud and deep.`, `It was soft and sweet.`, `It was too far away to hear.`, `It came from the clouds.`], `Thunder is a loud, deep sound. The writer compares the log to thunder to show that everyone could hear it.`],
  ['R.1.2', 3, `What does Lion learn from Turtle?`, [`Paying attention can matter more than being loud.`, `Moving slowly is always better than moving fast.`, `A loud voice is the best way to keep others safe.`, `It is best to do an important job with a friend.`], `Lion tells Turtle, "You did not need to be loud." Then he adds, "You needed to pay attention."`],
  ['R.1.1', 3, `Why does Turtle hit the log and not go to each house?`, [`He knows he is too slow to reach every house in time.`, `He is afraid that Lion will wake up and roar at him.`, `He wants to play a song to make the river stop rising.`, `He is still angry that the other animals laughed at him.`], `Turtle "knew he could not run fast enough to wake each house." The loud log let him warn everyone at once.`],
  ['R.1.3', 3, `How does Lion's opinion of Turtle change?`, [`First he thinks Turtle is not right for the job, and later he respects him.`, `First he thinks Turtle is right for the job, and later he laughs at him.`, `He thinks Turtle is the best helper from the first night to the last.`, `He thinks Turtle is too slow for the job from the first night to the last.`], `At the start Lion says, "You are too quiet and too slow." At the end he bows his head to Turtle.`]
]);

add(I, 'owney', [
  ['R.2.2', 1, `Read "Owney, the Mail Dog." What is this article mostly about?`, [`a dog who traveled with the mail`, `how letters are sorted on a train`, `a dog who worked on a big ship`, `why people like to collect tags`], `Each part tells about Owney and his trips with the mailbags.`],
  ['R.2.2', 2, `Why did workers give Owney a jacket?`, [`His tags were too heavy for his collar.`, `The mail trains were cold in the winter.`, `He had lost the collar with his name on it.`, `He needed a pocket for carrying letters.`], `The article says the tags "weighed him down," so he got a little jacket "to hold them."`],
  ['R.2.1', 2, `Under which heading would you look to learn about Owney's longest trip?`, [`Around the World`, `Tags from Everywhere`, `A Dog Who Loved Mail`, `Remembering Owney`], `The section "Around the World" begins, "In 1895, Owney set off on his longest trip."`],
  ['V.1.3', 2, `What does the word clerks mean in this article?`, [`workers who sorted the mail`, `dogs that ride on trains`, `bags that hold letters`, `tags made of metal`], `The article gives the meaning: "Workers called clerks sorted the mail while the train rolled along."`],
  ['R.2.3', 2, `Why did the author write this article?`, [`to tell readers about a real dog from long ago`, `to get readers to adopt a dog that needs a home`, `to explain how mail is sorted on a train today`, `to tell a make-believe story about a talking dog`], `The article gives dates, places and facts about Owney, who was a real dog.`],
  ['R.2.2', 3, `Which detail best shows that people cared about Owney?`, [`Workers in many places gave him tags.`, `He curled up on a pile of mailbags.`, `Letters traveled in train cars.`, `He rode on a mail wagon.`], `Giving someone a gift is a way to show you care. Workers in many places gave Owney tags, and he even got a jacket.`]
]);
add(I, 'beaver', [
  ['R.2.2', 1, `Read "Beavers at Work." What do beavers use to build a dam?`, [`sticks, mud and rocks`, `leaves and grass`, `shells and sand`, `bricks and wood boards`], `The section "Building a Dam" says beavers use "sticks, mud and rocks."`],
  ['R.2.2', 2, `Why do beavers chew on wood every day?`, [`It keeps their teeth short and sharp.`, `It makes their teeth turn orange.`, `It warns other beavers of danger.`, `It makes their teeth stop growing.`], `A beaver's front teeth never stop growing. The article says chewing "keeps the teeth short and sharp."`],
  ['R.2.2', 2, `How does a lodge keep beavers safe?`, [`Its doors are under the water.`, `It is painted green.`, `It is high up in a tree.`, `It has a loud bell.`], `"The doors are under the water, so many enemies cannot get in."`],
  ['V.1.3', 2, `What is a dam?`, [`a wall across a stream`, `a home made of sticks`, `a kind of tree`, `a beaver's tail`], `The article says beavers "build a wall across a stream. The wall is called a dam." The home is called a lodge.`],
  ['R.2.1', 2, `What is the main job of the headings in this article?`, [`to tell what each part is about`, `to give the meaning of a hard word`, `to tell which part is most important`, `to show where the author got the facts`], `A heading names the topic of its section. "Building a Dam" tells you that part is about dams.`],
  ['R.2.4', 3, `The author says that beavers help other living things. Which sentence supports this idea?`, [`Fish, birds and plants all make their homes there.`, `The doors are under the water.`, `They never stop growing.`, `It looks like a pile of sticks shaped like a dome.`], `The sentence shows that other living things use the ponds beavers make, so the beavers help them.`]
]);
add(I, 'leaves', [
  ['R.2.2', 2, `Read "Why Leaves Change Color." What is the main idea?`, [`When the green in a leaf fades, other colors can show.`, `Trees need both sunlight and water to make their food.`, `Leaves get new colors when the rain and wind touch them.`, `Trees are green in summer and have no leaves in spring.`], `The article explains that chlorophyll makes leaves green, and when it breaks down in fall, hidden colors can be seen.`],
  ['R.2.2', 2, `What does chlorophyll do for a tree?`, [`It uses sunlight to help the tree make food.`, `It gives the leaves their orange color in fall.`, `It pulls food out of the leaf before it drops.`, `It tells the tree that winter is on the way.`], `The section "Green in Summer" says, "Chlorophyll uses sunlight to help the tree make food."`],
  ['R.2.2', 1, `What is the signal that tells a tree to save energy?`, [`The days get shorter and cooler.`, `The leaves turn gold and orange.`, `The leaves fall down to the ground.`, `The sun shines for more hours.`], `"In fall, the days get shorter and cooler. This is a signal to the tree."`],
  ['R.2.1', 2, `Why did the author put "KLOR-uh-fil" next to the word chlorophyll?`, [`to show how to say the word`, `to show what the word means`, `to give another color`, `to name a kind of tree`], `Chlorophyll is hard to read. The letters in parentheses show each part of the word the way it sounds.`],
  ['V.1.3', 2, `The article says "the green fades away." What does fades mean here?`, [`slowly goes away`, `gets brighter`, `falls down fast`, `turns to food`], `The tree breaks down the chlorophyll, so there is less and less green. Fades means it slowly goes away.`],
  ['R.2.2', 3, `What happens just before a leaf falls?`, [`The tree pulls the last bits of food out of the leaf.`, `The leaf makes more chlorophyll to use in the winter.`, `The leaf turns green again for one or two days.`, `The tree grows a new green leaf in the same place.`], `"Before a leaf falls, the tree pulls the last bits of food out of the leaf." The tree stores that food for winter.`]
]);
add(I, 'gauge', [
  ['R.2.2', 1, `Read "Make a Rain Gauge." What does a rain gauge do?`, [`It measures how much rain falls.`, `It tells when the rain will start.`, `It keeps the rain off your plants.`, `It measures how hot the air is.`], `Paragraph 1 says a rain gauge is "a tool that measures rain."`],
  ['R.2.2', 2, `Why should you keep the jar away from trees?`, [`Trees can block the rain or drip extra water.`, `Trees use up the rain before it hits the ground.`, `Birds in the trees may drink the water in the jar.`, `The wind is always stronger next to a tall tree.`], `Step 2 says trees and roofs "can block the rain or drip extra water into the jar." Then your number would be wrong.`],
  ['R.2.1', 1, `Which part tells you what to gather before you start?`, [`What You Need`, `What to Do`, `Be a Rain Detective`, `Make a Rain Gauge`], `The heading "What You Need" comes before a list of things to gather.`],
  ['R.2.1', 2, `Why are the steps numbered?`, [`to show the order to do them in`, `to show how many inches it rained`, `to show which step is the best`, `to show how old you should be`], `Directions need to be done in order. The numbers tell you what to do first, next and last.`],
  ['R.2.2', 3, `What would happen if you did not pour out the water each day?`, [`The next number would include the old rain.`, `The jar would be too heavy to stand up.`, `The next number would be smaller than it should be.`, `The rain would not be able to get into the jar.`], `Step 5 says to pour out the water "so the jar is empty for the next day." Old water would make the next day's rain look like more than it was.`],
  ['R.2.3', 2, `What is the author's purpose?`, [`to teach readers how to make and use a tool`, `to tell a story about a child in a rainstorm`, `to get readers to become weather scientists`, `to explain where rain comes from and why it falls`], `The text lists what you need and gives steps, so it teaches you how to do something.`]
]);
add(I, 'dinner', [
  ['R.2.4', 1, `Read "Kids Should Help Make Dinner." What is Rosa's opinion?`, [`Kids should help make dinner at least once a week.`, `Kids should cook dinner every night by themselves.`, `Families should play a game together after dinner.`, `Grown-ups should let kids choose what is for dinner.`], `Rosa writes, "I think kids should help make dinner at least one night a week."`],
  ['R.2.4', 2, `Which reason does Rosa give?`, [`Cooking teaches you math and reading.`, `Cooking is a way to earn money.`, `Kids cook better than grown-ups.`, `Watching TV is bad for your eyes.`], `In paragraph 2, Rosa says she measures water, "That is math!" and reads the recipe.`],
  ['R.2.4', 3, `How does Rosa answer people who say the kitchen is not safe?`, [`She says grown-ups can do the jobs with hot stoves and sharp knives.`, `She says most kids already know how to use stoves and sharp knives.`, `She says kids should help with dinner only when they are much older.`, `She says families should make cold dinners that do not need a stove.`], `Rosa agrees that stoves are hot and knives are sharp. Then she says a grown-up can do those jobs while kids wash, stir, measure and pour.`],
  ['R.2.2', 2, `Why did Rosa start to eat green beans?`, [`She helped get them ready and wanted to know how they tasted.`, `Her mom told her she had to eat them before she could play.`, `Her uncle mixed them into the rice, and she did not see them.`, `She read in a recipe that green beans are good for you.`], `She snapped the ends off a whole bowl and "wanted to know how my beans tasted."`],
  ['R.2.3', 2, `Why did Rosa write this?`, [`to get readers to agree with her idea`, `to teach readers how to cook green beans`, `to tell a make-believe story about a kitchen`, `to tell readers all about her uncle's job`], `Rosa gives her opinion and three reasons. She wants readers to agree and start helping.`],
  ['R.3.2', 3, `Which is the best summary of Rosa's writing?`, [`Kids should help with dinner because they learn, try new foods and help their families.`, `Rosa helps her uncle make rice, and she learns that two half cups make one whole cup.`, `The kitchen has hot stoves and sharp knives, so a grown-up should do every job there.`, `Rosa's mom comes home tired, so Rosa sets the table and then they all play a game.`], `A summary tells the main idea and the most important reasons. The other choices are only one small part.`]
]);
add(I, 'otter', [
  ['R.2.2', 1, `Read "How Sea Otters Stay Warm." What do whales and seals have that sea otters do not?`, [`blubber`, `fur`, `pups`, `teeth`], `Paragraph 1 says whales and seals have "a thick layer of fat called blubber." Then it says, "Sea otters do not."`],
  ['R.3.1', 2, `The author says the fur traps air "like a puffy coat." Why does the author compare fur to a coat?`, [`to show how the fur keeps the otter warm`, `to show that otters wear clothes`, `to show that the fur is heavy`, `to show what color the fur is`], `A puffy coat holds warm air next to your body. The otter's fur works the same way.`],
  ['R.2.2', 2, `Why do sea otters spend so much time cleaning their fur?`, [`Clean fur keeps them warm.`, `Clean fur helps them find clams.`, `They want to look nice.`, `It teaches the pups to dive.`], `"The fur works only when it is clean." Otters need it to work so they stay warm.`],
  ['V.1.3', 2, `What is a raft in this article?`, [`a group of otters floating together`, `a flat boat made of wood or logs`, `a long piece of seaweed in the water`, `a loose pocket of skin for a rock`], `The word can mean a flat boat, but the article says otters "float in a group called a raft."`],
  ['R.2.2', 3, `Why does an otter keep a rock under its arm?`, [`to use again for cracking shells`, `to help it sink`, `to scare away seals`, `to give to its pup as a toy`], `Otters may hit shells with a rock to open them. Keeping a favorite rock means it is ready the next time.`],
  ['R.2.2', 2, `Why does the pup wait on top of the water?`, [`It cannot dive yet.`, `It is too warm.`, `It is looking for a rock.`, `It is hiding from its mother.`], `The article says a pup "cannot dive yet," so it floats and waits while its mother finds food.`],
  ['R.2.1', 2, `Which question does this whole article answer?`, [`How do sea otters stay warm in cold water?`, `How do sea otters teach their pups to dive?`, `Why do whales and seals have blubber?`, `What do sea otters like to eat the most?`], `The question at the end of paragraph 1 is "So how do they stay warm?" Each section gives part of the answer.`]
]);
B.items.push(
  q(++n, I, 'R.3.3', ['beaver', 'otter'], 3, `Read "Beavers at Work" and "How Sea Otters Stay Warm." How are beavers and sea otters alike?`, [`Both spend time in the water and use things they find there or nearby.`, `Both cut down trees with their teeth to build a wall across a stream.`, `Both live in the cold ocean and dive down to find clams and crabs.`, `Both have a thick layer of fat called blubber to keep them warm.`], `Beavers use sticks, mud and rocks. Sea otters use rocks and seaweed. Only the beaver article tells about dams and orange teeth, and only the otter article tells about the ocean.`),
  q(++n, I, 'R.3.3', ['beaver', 'otter'], 3, `How do the two articles tell about staying safe in different ways?`, [`Beavers have a home with doors under water, and otters rest in groups wrapped in seaweed.`, `Beavers rest in groups wrapped in seaweed, and otters have a home with doors under water.`, `Beavers float on their backs, and otters slap their tails.`, `Beavers wear blubber, and otters wear a coat.`], `"Beavers at Work" tells about the lodge with doors under the water. "How Sea Otters Stay Warm" tells how otters float in a raft and wrap up in seaweed.`)
);
}
