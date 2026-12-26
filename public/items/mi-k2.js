/* Michigan K-2 writing questions (added 2026-12-26), for the Writing part of the Michigan Early Literacy and Mathematics
   Benchmark practice tests (items/state-tests2.js). The Michigan blueprint (MDE, updated April 2022) gives Writing 6 questions in
   kindergarten and grade 1 and 8 in grade 2. It does not name the question types, so these are Owlmark's own: choosing a
   sentence that fits a topic, putting steps in order, giving a reason for an opinion, and beginnings and endings (Common Core
   W.K-2.1 to W.K-2.3 and W.2.5, which Michigan's standards follow). The other parts of the test come from the K-2 reading banks.
   Pool keys MI-RK, MI-R1, MI-R2. Correct choice first (put() shuffles with a fixed seed). Every sentence is Owlmark's own. */
{
const { put } = window.OWL_STATE.lib, Q = s => `“${s}”`;
const set = g => {
  const items = [], K = g === 'K'; let n = 0;
  const mk = (kind, diff, cc, skill, stem, a, d, why) => items.push({ id: `mi${String(g).toLowerCase()}-write-${String(++n).padStart(2, '0')}`, cat: 'write', type: 'mc', own: true, wr: kind, diff, answer: 0, align: { CCSS: `W.${g}.${cc}` }, skill, stem, choices: [a, ...d], why });
  return { items,
    // A sentence that belongs with the topic. d are true sentences about something else.
    fit: (diff, who, topic, first, a, d, key) => mk('fit', diff, 2, 'Staying on the topic', `${who} is writing about ${topic}. ${who} writes: ${Q(first)} Which sentence belongs next?`, a, d,
      `Say the topic out loud: ${topic}.\nRead each choice and ask, “Does this tell about ${topic}?”\n${Q(a)} tells more about ${topic}, because it says ${key}.\nWhy not ${Q(d[0])}? It may be true, but it tells about something else.`),
    // Steps or events in order.
    next: (diff, who, topic, first, a, d, why) => mk('next', diff, 3, 'Putting ideas in order', `${who} is writing about ${topic}. ${who} writes: ${Q(first)} What should come next?`, a, d,
      `Close your eyes and picture each thing happening, one at a time.\nAsk, “What happens right after that?”\n${Q(a)} comes next.\nWhy? ${why}`),
    // A reason for an opinion.
    reason: (diff, who, op, a, d, why) => mk('reason', diff, 1, 'Giving a reason', `${who} writes: ${Q(op)} Which sentence gives a reason?`, a, d,
      `An opinion tells what someone thinks. A reason tells why they think it.\nTry the word “because” before each choice.\n${Q(a)} tells why ${who} thinks so.\nWhy not the others? ${why}`),
    // The sentence that tells what the writing is about.
    top: (diff, who, body, a, d, topic) => mk('top', diff, 2, 'Naming the topic', `${who} writes: ${Q(body)} Which sentence should go first, to tell what the writing is about?`, a, d,
      `Ask, “What do all of these sentences tell about?”\nThey all tell about ${topic}.\nThe first sentence should name that big idea: ${Q(a)}\nWhy not ${Q(d[0])}? The other sentences do not tell about that.`),
    // An ending that wraps up the whole piece.
    end: (diff, who, body, a, d, topic) => mk('end', diff, g === 2 ? 1 : 2, 'Writing an ending', `${who} writes: ${Q(body)} Which sentence is the best ending?`, a, d,
      `Ask, “What is all of this writing about?”\nIt is about ${topic}.\nA good ending says the big idea one more time in a new way: ${Q(a)}\nWhy not ${Q(d[0])}? It starts a new idea and does not finish this one.`),
    // The sentence that should come out.
    out: (diff, who, topic, ss, bad, why) => mk('out', diff, g === 2 ? 5 : 2, 'Taking out a sentence that does not belong', `${who} is writing about ${topic}. ${who} writes: ${Q(ss.join(' '))} Which sentence does not belong?`, ss[bad], ss.filter((_, i) => i !== bad),
      `Say the topic out loud: ${topic}.\nRead one sentence at a time and ask, “Does this tell about ${topic}?”\n${Q(ss[bad])} is the one to take out.\nWhy? ${why}`),
    // The best linking word.
    link: (diff, s, a, d, why) => mk('link', diff, 1, 'Joining ideas with a linking word', `Which word best joins the ideas? ${Q(s)}`, a, d,
      `Read the sentence with each word in the blank.\nAsk how the two ideas go together: a reason, a result, one more idea, or a different idea.\n${Q(s.replace('____', a))} makes sense.\nWhy? ${why}`) };
};

/* ---------- Kindergarten ---------- */
let s = set('K');
s.fit(1, 'Mia', 'her dog', 'My dog is Max.', 'Max likes to run.', ['The sky is blue.', 'I have a red hat.', 'We ate soup.'], 'what the dog likes to do');
s.fit(1, 'Ben', 'the farm', 'We went to the farm.', 'We saw a cow and a pig.', ['My shoes are new.', 'I can count to ten.', 'The bus is yellow.'], 'what he saw at the farm');
s.fit(1, 'Ana', 'rain', 'Today it is raining.', 'The rain makes big puddles.', ['My cat is asleep.', 'I like to paint.', 'Dad has a truck.'], 'what the rain does');
s.fit(1, 'Leo', 'his birthday', 'Today is my birthday.', 'We will eat cake.', ['Fish live in water.', 'My pencil is long.', 'The tree is tall.'], 'what will happen on his birthday');
s.fit(2, 'Zoe', 'apples', 'Apples are good to eat.', 'Some apples are red and some are green.', ['A bike has two wheels.', 'Birds can fly.', 'It is time for bed.'], 'what apples look like');
s.fit(2, 'Sam', 'the beach', 'I went to the beach.', 'I dug a hole in the sand.', ['I lost a tooth at school.', 'My mom has a phone.', 'Snow is cold.'], 'what he did at the beach');
s.fit(2, 'Ivy', 'birds', 'A bird has wings.', 'A bird has feathers, too.', ['A car has a horn.', 'A shirt has buttons.', 'A book has pages.'], 'one more thing a bird has');
s.fit(2, 'Omar', 'his new baby sister', 'I have a baby sister.', 'She sleeps a lot.', ['The park has a slide.', 'Milk comes from cows.', 'I have a blue backpack.'], 'what the baby does');
s.next(1, 'Kai', 'brushing his teeth', 'First, I put toothpaste on my brush.', 'Then I brush my teeth.', ['Then I put on my coat.', 'Then I feed the fish.', 'Then I ride my bike.'], 'Once the toothpaste is on the brush, you are ready to brush.');
s.next(1, 'Nia', 'making a sandwich', 'First, I get two slices of bread.', 'Then I put cheese on the bread.', ['Then I wash my hair.', 'Then I go to sleep.', 'Then I read a book.'], 'You need the bread before you can put the cheese on it.');
s.next(1, 'Max', 'planting a seed', 'First, I dig a little hole.', 'Then I drop the seed in the hole.', ['Then I pick the flower.', 'Then I put on my socks.', 'Then I eat lunch.'], 'The hole is where the seed goes. The flower grows much later.');
s.next(1, 'Rosa', 'a snowman', 'First, we rolled a big ball of snow.', 'Next, we put a small ball on top.', ['Next, the snowman melted in spring.', 'Next, we swam in the pool.', 'Next, we picked apples.'], 'A snowman is built from the bottom up, and it melts only at the very end.');
s.next(2, 'Jay', 'taking a bath', 'First, I fill the tub with water.', 'Next, I get in and wash.', ['Next, I dry off with a towel.', 'Next, I put on my pajamas.', 'Next, I climb a tree.'], 'You wash first. Drying off and putting on pajamas come after the bath.');
s.next(2, 'Lucy', 'mailing a card', 'First, I made a card for Grandma.', 'Next, I put the card in the mailbox.', ['Next, Grandma opened the card.', 'Next, Grandma called to thank me.', 'Next, I fed the ducks.'], 'The card has to be mailed before Grandma can open it.');
s.next(2, 'Eli', 'getting dressed', 'First, I put on my socks.', 'Next, I put on my shoes.', ['Next, I get out of bed.', 'Next, I eat a snowball.', 'Next, I draw a cat.'], 'Shoes go on over socks, and you were already out of bed.');
s.next(2, 'Ava', 'feeding her cat', 'My cat was hungry.', 'I put food in her bowl.', ['Her bowl was empty again.', 'She licked the last bit of food.', 'I lost my mitten.'], 'The cat can eat only after the food is in the bowl.');
s.reason(1, 'Ben', 'I like dogs best.', 'Dogs play with me.', ['I ate an egg.', 'It is Monday.', 'The door is open.'], 'They do not tell why Ben likes dogs.');
s.reason(1, 'Mia', 'I like summer best.', 'I can swim when it is hot.', ['My name is Mia.', 'A frog is green.', 'I have two hands.'], 'They do not tell why Mia likes summer.');
s.reason(1, 'Leo', 'Pizza is the best lunch.', 'The cheese is warm and yummy.', ['Lunch is at noon.', 'I sit by Sam.', 'My lunch box is blue.'], 'They tell about lunch or lunch time, but not why pizza is best.');
s.reason(2, 'Ana', 'The park is a fun place.', 'You can go fast on the slide.', ['The park is on Oak Street.', 'We walked home.', 'The park has a gate.'], 'They tell facts about the day or the park, but not why it is fun.');
s.reason(2, 'Sam', 'I like my red boots.', 'They keep my feet dry.', ['Boots come in a box.', 'My sister has a coat.', 'I have ten toes.'], 'They do not tell why Sam likes the boots.');
s.reason(2, 'Zoe', 'Books are the best gift.', 'You can read a book again and again.', ['I got a book on Friday.', 'The book is on my bed.', 'A gift can be in a bag.'], 'They tell about a book or a gift, but not why books are best.');
s.reason(2, 'Kai', 'We should have a class fish.', 'We can learn how to care for it.', ['A fish has fins.', 'Our class has a clock.', 'I saw a fish at the store.'], 'They do not tell why the class should have one.');
s.top(1, 'Nia', 'They say moo. They eat grass. They give us milk.', 'This is about cows.', ['This is about cars.', 'This is about snow.', 'This is about my bed.'], 'cows');
s.top(1, 'Omar', 'It is round. You can kick it. You can throw it.', 'I have a ball.', ['I have a hat.', 'I have a fish.', 'I have a book.'], 'a ball');
s.top(2, 'Ivy', 'We sang songs. We painted. We played outside.', 'We had fun at school.', ['We went to bed.', 'I have a pet fish.', 'It snowed all day.'], 'a day at school');
s.top(2, 'Max', 'Wear a coat. Wear a hat. Wear mittens.', 'Dress warm when it is cold.', ['Eat a good lunch.', 'The sun is hot.', 'Cats like milk.'], 'clothes for cold days');
s.top(2, 'Rosa', 'Some are big trucks. Some are small cars. Some are long buses.', 'I see many things on the road.', ['I see many birds in the tree.', 'I see many fish in the lake.', 'I see many stars at night.'], 'things that drive on a road');
s.end(2, 'Jay', 'I went to the zoo. I saw a lion. I saw a bear.', 'I had a great day at the zoo.', ['My shirt is green.', 'I can tie my shoe.', 'We have a new rug.'], 'a trip to the zoo');
s.end(2, 'Lucy', 'My grandpa is kind. He reads to me. He gives me hugs.', 'I love my grandpa.', ['I need a pencil.', 'The bus is late.', 'A duck can swim.'], 'a grandpa who is kind');
put('MI-RK', {}, s.items);

/* ---------- Grade 1 ---------- */
s = set(1);
s.fit(1, 'Maya', 'frogs', 'Frogs are good jumpers.', 'They have strong back legs.', ['My brother is seven.', 'Bread is made from flour.', 'We have art on Friday.'], 'why frogs jump so well');
s.fit(1, 'Luis', 'his school bus', 'I ride the bus to school.', 'The driver says good morning to us.', ['Bears sleep in the winter.', 'My soup is too hot.', 'I planted a bean.'], 'what happens on the bus');
s.fit(2, 'Grace', 'the library', 'You can borrow books at the library.', 'You take them back when you are done.', ['You can buy milk at the store.', 'You can fly a kite on a windy day.', 'You can see the moon at night.'], 'what to do with the books');
s.fit(2, 'Dev', 'bees', 'Bees are helpful insects.', 'They make honey in a hive.', ['Spiders have eight legs.', 'My tent is orange.', 'Birds build nests in trees.'], 'something bees do');
s.fit(2, 'Lila', 'keeping her room neat', 'I clean my room on Saturday.', 'I put my toys in the bin.', ['I eat oatmeal in the morning.', 'My friend has a pool.', 'The store is closed on Sunday.'], 'how she cleans the room');
s.fit(3, 'Theo', 'why plants need water', 'Plants need water to live.', 'A dry plant will droop.', ['Plants can be fun to draw.', 'Water can be cold or warm.', 'Fish live in water.'], 'what happens to a plant with no water');
s.next(1, 'Ana', 'washing her hands', 'First, I wet my hands and add soap.', 'Next, I rub my hands together.', ['Next, my hands get muddy.', 'Next, I put away the towel.', 'Next, I sit down on the bus.'], 'You rub in the soap before you rinse and dry.');
s.next(2, 'Ben', 'making toast', 'First, I put bread in the toaster. Next, I wait until it pops up.', 'Then I spread butter on the toast.', ['Then I buy the bread.', 'Then I take the last bite.', 'Then I plug in the toaster.'], 'The butter goes on warm toast, before you eat it.');
s.next(2, 'Zoe', 'a lost dog', 'Zoe saw a lost dog. It had a tag with a phone number.', 'Mom called the number on the tag.', ['The dog ran home with its owner.', 'The owner said thank you and drove away.', 'Zoe turned five years old.'], 'Someone has to call before the owner can come.');
s.next(2, 'Sam', 'losing a tooth', 'My tooth was loose all week. I bit into an apple.', 'My tooth fell out!', ['A new tooth had already grown in.', 'My tooth began to feel loose.', 'I picked the apple from a tree.'], 'The bite made the loose tooth come out. A new one grows in later.');
s.next(3, 'Mia', 'flying a kite', 'We let out the string. A strong wind lifted the kite. Then the wind stopped.', 'The kite came down to the ground.', ['The kite went even higher.', 'We tied the string to the kite.', 'We carried the kite to the hill.'], 'A kite needs wind to stay up, so it comes down when the wind stops.');
s.next(3, 'Omar', 'baking muffins', 'We mixed the batter. We poured it into the pan.', 'Dad put the pan in the oven.', ['We cracked the eggs into the bowl.', 'We ate the warm muffins.', 'The muffins cooled on a rack.'], 'The batter has to bake before the muffins can cool or be eaten.');
s.reason(1, 'Ivy', 'Cats are the best pets.', 'They sit on your lap and purr.', ['I saw a cat on Main Street.', 'My aunt has a car.', 'Some pets are fish.'], 'They do not tell why cats are the best.');
s.reason(2, 'Leo', 'Our class should go to the zoo.', 'We can see animals we have read about.', ['The zoo opens at nine.', 'Our class has twenty children.', 'I went to bed at eight.'], 'They are facts, but they do not tell why the class should go.');
s.reason(2, 'Nia', 'Winter is the best season.', 'I can go sledding with my cousins.', ['Winter comes after fall.', 'December is a month.', 'My coat has a zipper.'], 'They tell about winter, but not why Nia likes it best.');
s.reason(2, 'Kai', 'Everyone should wear a bike helmet.', 'A helmet keeps your head safe if you fall.', ['My helmet is purple.', 'My bike has a bell.', 'Helmets are sold at the store.'], 'They do not tell why a helmet is important.');
s.reason(3, 'Rosa', 'Recess should be longer.', 'Children learn better after they move around.', ['Recess is after lunch.', 'Our playground has two swings.', 'I play tag at recess.'], 'They tell about recess, but not why it should be longer.');
s.reason(3, 'Jay', 'My sister is a good helper.', 'She sets the table without being asked.', ['She is nine years old.', 'She has brown hair.', 'She sits next to me.'], 'They describe his sister, but they do not show that she helps.');
s.top(1, 'Ava', 'You can swing. You can climb. You can run on the grass.', 'There is a lot to do at the park.', ['There is a lot to eat for lunch.', 'I have a lot of socks.', 'It is dark at night.'], 'things to do at a park');
s.top(2, 'Luis', 'Firefighters put out fires. They help people get out. They teach us how to be safe.', 'Firefighters have an important job.', ['Fire trucks are red.', 'I want to be a baker.', 'Ladders can be tall.'], 'the work firefighters do');
s.top(2, 'Grace', 'Some fly south. Some grow thick fur. Some sleep until spring.', 'Animals get ready for winter in many ways.', ['Birds are my favorite animals.', 'Winter is a good time to sled.', 'Fur can be brown or white.'], 'how animals get through the winter');
s.top(3, 'Dev', 'Turn off the light when you leave. Shut the water off while you brush. Use both sides of the paper.', 'You can save things at home every day.', ['You should brush your teeth twice a day.', 'Paper comes in many colors.', 'The light in my room is bright.'], 'ways not to waste light, water and paper');
s.end(1, 'Lila', 'My mom is a nurse. She helps sick people. She works at night.', 'I am proud of my mom.', ['I have a loose tooth.', 'The moon is round.', 'We need more milk.'], 'a mom who is a nurse');
s.end(2, 'Theo', 'Carrots are crunchy. They are sweet. They are good for you.', 'That is why carrots are a great snack.', ['Rabbits have long ears.', 'I also have a sandwich.', 'Peas are green.'], 'why carrots are good to eat');
s.end(2, 'Maya', 'We woke up early. We drove to the lake. We swam and had a picnic.', 'It was the best day of our trip.', ['The lake has a name.', 'Next, we packed the car.', 'My cousin likes trains.'], 'a fun day at the lake');
s.end(3, 'Ben', 'First, fold the paper. Next, bend the wings. Then throw it.', 'Now you know how to make a paper plane.', ['Paper can tear.', 'A real plane has a pilot.', 'Next, fold the paper in half.'], 'how to make a paper plane');
s.out(1, 'Ana', 'her cat', ['My cat is Boots.', 'She has soft fur.', 'I like pizza.', 'She naps in the sun.'], 2, 'It tells about food. The other sentences tell about the cat.');
s.out(2, 'Sam', 'snow days', ['Snow days are fun.', 'We build a fort.', 'We drink hot cocoa.', 'My desk is by the door.'], 3, 'It tells about a desk, not about a snow day.');
s.out(2, 'Zoe', 'ducks', ['Ducks have webbed feet.', 'Their feet help them swim.', 'Horses run fast.', 'Ducks can fly, too.'], 2, 'It tells about horses. The other sentences tell about ducks.');
s.out(3, 'Omar', 'how to care for a bike', ['Keep your bike clean.', 'Put air in the tires.', 'Store it out of the rain.', 'My friend walks to school.'], 3, 'Walking to school does not help you take care of a bike.');
put('MI-R1', {}, s.items);

/* ---------- Grade 2 ---------- */
s = set(2);
s.fit(1, 'Ella', 'sea turtles', 'Sea turtles spend most of their lives in the ocean.', 'Mother turtles come to the beach to lay eggs.', ['Many people like to visit the beach.', 'A shark has sharp teeth.', 'My cousin has a pet hamster.'], 'when sea turtles leave the ocean');
s.fit(2, 'Noah', 'how to make lemonade', 'Lemonade is easy to make.', 'Squeeze the lemons into a pitcher first.', ['Lemons grow on trees.', 'Orange juice is good at breakfast.', 'My pitcher has a crack in it.'], 'the first step');
s.fit(2, 'Tia', 'the first day at her new school', 'I felt nervous when I walked into the room.', 'Then a girl named Kim smiled and saved me a seat.', ['My old school had a red door.', 'Kim is spelled with three letters.', 'A school year has many days.'], 'what happened next on that first day');
s.fit(3, 'Marco', 'why the town needs a dog park', 'Our town needs a dog park.', 'Dogs would have a safe place to run without a leash.', ['Some dogs have long ears.', 'Our town has a post office.', 'My neighbor walks to work.'], 'how the park would help');
s.fit(3, 'Ruby', 'how the moon looks', 'The moon seems to change its shape.', 'Some nights we see a full circle, and some nights only a thin slice.', ['Astronauts wear special suits.', 'The sun is a star.', 'I go to bed at eight o’clock.'], 'the shapes we see');
s.next(1, 'Owen', 'washing the dog', 'First, we filled the tub. Next, we rubbed soap into her fur.', 'Then we rinsed the soap away.', ['Then we filled the tub.', 'Then she rolled in the mud before her bath.', 'Then we bought a new leash.'], 'The soap has to be rinsed off before the bath is over.');
s.next(2, 'Ella', 'growing beans', 'I pushed a bean into the dirt and watered it. After a week, a green sprout came up.', 'Soon the sprout grew leaves.', ['I picked out a bean to plant.', 'I filled the cup with dirt.', 'The bean was hard and dry.'], 'Leaves grow after the sprout. The other choices happened before planting.');
s.next(2, 'Noah', 'a lost library book', 'I could not find my library book. I looked under my bed and in the car.', 'At last I found it behind the couch.', ['I checked out the book on Monday.', 'Libraries have many books.', 'I began to look for the book.'], '“At last” shows that the search is over, and it had already begun.');
s.next(3, 'Tia', 'a race', 'The whistle blew, and I ran as fast as I could. Halfway around, my shoe came off.', 'I kicked off the other shoe and kept running.', ['I lined up behind the white line.', 'I tied both of my shoes and waited.', 'Everyone was quiet before the whistle.'], 'The other choices tell about the time before the race began.');
s.next(3, 'Marco', 'how a letter travels', 'First, you drop your letter in a mailbox. Next, a mail carrier picks it up.', 'Then it goes to the post office to be sorted.', ['Then you write the address on it.', 'Then you put a stamp on it.', 'Then your friend writes back to you.'], 'The address and stamp come before mailing, and your friend can write back only after the letter comes.');
s.reason(1, 'Ruby', 'Reading before bed is a good idea.', 'It helps your body slow down and rest.', ['My bed has a blue blanket.', 'I have twelve books.', 'Bedtime is at eight.'], 'They tell facts about the bed, the books or the time, but not why it is a good idea.');
s.reason(2, 'Owen', 'Our school should have a garden.', 'Students could grow food for the lunchroom.', ['Our school has a flat roof.', 'Gardens have dirt.', 'We have lunch at noon.'], 'They do not tell why a garden would be good for the school.');
s.reason(2, 'Ella', 'Bikes are better than scooters.', 'Bikes can carry you farther with less work.', ['I got a scooter last year.', 'Both have wheels.', 'My bike is in the garage.'], 'They do not tell what makes bikes better.');
s.reason(2, 'Noah', 'Everyone should learn to swim.', 'Knowing how to swim keeps you safer near water.', ['The pool is on Pine Street.', 'Fish can swim.', 'I have a green towel.'], 'They tell about pools, fish or towels, but not why people should learn.');
s.reason(3, 'Tia', 'We should pick up litter at the park.', 'Animals can get hurt if they eat trash.', ['The park closes when it gets dark.', 'Litter is another word for trash.', 'Some litter is made of paper.'], 'They tell facts about the park or about litter, but not why we should pick it up.');
s.reason(3, 'Marco', 'Homework should be short.', 'Children need time to play outside and rest.', ['My homework is in my folder.', 'We get homework on Mondays.', 'Homework can be math or reading.'], 'They tell what homework is like, but not why it should be short.');
s.top(1, 'Ruby', 'You need a tent. You need a sleeping bag. You need a flashlight.', 'Pack the right things for a camping trip.', ['Tents come in many sizes.', 'My flashlight is broken.', 'It is fun to swim in a lake.'], 'what to bring when you go camping');
s.top(2, 'Owen', 'Some spiders spin webs to catch bugs. Some jump on their food. Others hide and wait.', 'Spiders catch their food in different ways.', ['Spiders have eight legs.', 'Many people are afraid of spiders.', 'Bugs can be a problem in the garden.'], 'how spiders get food');
s.top(2, 'Ella', 'She listens when I am sad. She shares her snacks. She always saves me a seat.', 'My friend Jo is a very good friend.', ['Snacks are my favorite part of the day.', 'My seat is near the window.', 'Jo has two brothers.'], 'the kind things a friend does');
s.top(3, 'Noah', 'Long ago, people wrote letters by hand. Later, they used the telephone. Today, many people send messages on a phone.', 'The way people share news has changed over time.', ['Phones can cost a lot of money.', 'Writing by hand is hard work.', 'My grandmother lives far away.'], 'how people have shared news, from long ago until today');
s.end(1, 'Tia', 'Our class play was a big hit. We learned our lines. We made our own costumes.', 'All of our hard work was worth it.', ['Costumes can be made of paper.', 'The play started at six.', 'I sit in the second row.'], 'a class that worked hard on a play');
s.end(2, 'Marco', 'Dogs are great pets for a family. They play with you. They help keep your home safe.', 'If you want a loyal friend, get a dog.', ['Another good thing about dogs is that they are soft.', 'Cats sleep a lot.', 'My uncle lives in Ohio.'], 'why a dog is a great pet');
s.end(2, 'Ruby', 'Ice melts when it gets warm. It turns into water. If the water gets very cold, it turns back into ice.', 'So ice and water can change back and forth.', ['Ice cream is a good treat.', 'First, get an ice cube.', 'I like to skate on ice.'], 'how ice and water change');
s.end(3, 'Owen', 'Last winter, I was afraid to ski. I fell many times. My dad helped me up every time, and by lunch I could ski down the small hill.', 'I learned that it pays to keep trying.', ['I put on my skis in the morning.', 'My dad drives a green van.', 'Skis are long and thin.'], 'learning to ski by not giving up');
s.out(1, 'Ella', 'making a card', ['Fold the paper in half.', 'Draw a picture on the front.', 'My sister plays the drums.', 'Write a note inside.'], 2, 'It is not a step for making a card.');
s.out(2, 'Noah', 'owls', ['Owls hunt at night.', 'Their big eyes help them see in the dark.', 'Their soft feathers help them fly quietly.', 'Some birds eat seeds.'], 3, 'It tells about other birds. Each of the other sentences tells about owls.');
s.out(3, 'Tia', 'why her town should fix the old bridge', ['The bridge has cracks in it.', 'Many cars use it each day.', 'A safe bridge would help everyone.', 'I once fished with my grandpa.'], 3, 'It is a nice memory, but it does not help show why the bridge should be fixed.');
s.out(3, 'Marco', 'how to stay safe in a storm', ['Go inside when you hear thunder.', 'Stay away from windows.', 'Rain helps flowers grow.', 'Do not stand under a tree.'], 2, 'It is true, but it does not tell how to stay safe.');
s.link(1, 'I wore my boots ____ it was raining.', 'because', ['but', 'or', 'so'], 'The rain is the reason for the boots, and “because” comes before a reason.');
s.link(2, 'Penguins are birds, ____ they cannot fly.', 'but', ['so', 'because', 'or'], 'Most birds fly, so the second idea is a surprise. “But” joins two ideas that do not match.');
s.link(2, 'The library was closed, ____ we went home.', 'so', ['because', 'but', 'or'], 'Going home is what happened as a result, and “so” comes before a result.');
s.link(3, 'Apples taste good. They are ____ good for you.', 'also', ['but', 'because', 'or'], 'The second sentence adds one more good thing, and “also” adds an idea.');
put('MI-R2', {}, s.items);
// The printed grade 2 phonics questions written for Alabama (items/al-r2.js) join the foundational skills part.
put('MI-R2', {}, (window.OWL_STATE.items['AL-R2'] || []).filter(it => it.cat === 'phon').map(it => ({ ...it, cat: 'found' })));
}
