/* Owlmark Grade 2 reading, bank expansion (10 more original passages, 62 items).
   Adds to window.OWL_BANK['R2'] from r2.js. Codes checked against the FLDOE B.E.S.T. ELA Grade 2 benchmarks.
   Every passage and item was written for Owlmark and is not copied or adapted from any released or secure item.
   Facts checked 2026-12-15 against FWC (burrowing owls), NFPA (smoke alarms) and NASA (Moon phases).
   Not affiliated with Renaissance or the Florida Department of Education. */
{
const { mc } = window.OWL_Q;
const V = 'voc', L = 'lit', I = 'inf';
const B = window.OWL_BANK['R2'];
Object.assign(B.passages, {
  tooth: { diff: 1, title: `The Wiggly Tooth`, paras: [
    `Leo had a wiggly tooth. It wiggled when he ate. It wiggled when he talked. It even wiggled when he laughed.`,
    `"Pull it out!" said his sister, Maya.`,
    `"No way," said Leo. He was scared it would hurt.`,
    `At lunch, Leo bit into a crunchy red apple. Crunch! He felt something hard in his mouth. He spit it into his hand. It was his tooth!`,
    `"It didn't even hurt," Leo said with a big, gappy grin.`,
    `That night, he put the tooth in a small box by his bed. He fell asleep smiling.`] },
  bakery: { diff: 2, title: `Waiting for Bread`, paras: [
    `Sam's family owns a bakery on Main Street. On Saturdays, Sam gets to help.`,
    `This Saturday, Mom showed him how to make bread. They mixed flour, water, salt and yeast in a big bowl. Sam squished the dough with his hands. It was sticky and soft.`,
    `"Now we wait," Mom said. She covered the bowl with a towel.`,
    `"Wait? For how long?" Sam asked.`,
    `"One hour. The dough needs time to rise."`,
    `Sam sighed. An hour felt like forever. He peeked under the towel. Nothing. He peeked again. Still nothing.`,
    `So Sam helped Mom frost cupcakes. He swept the floor. He stacked the boxes. When he finally peeked again, the dough had puffed up like a pillow!`,
    `Later, Sam pulled a golden loaf out of the oven with Mom. The whole bakery smelled warm and sweet. "Waiting was hard," Sam said. "But it was worth it."`] },
  snail: { diff: 1, title: `Rabbit and Snail`, paras: [
    `Rabbit was the fastest animal in the meadow. Every day, he zoomed past Snail. "You are so slow!" he laughed. "You never get anywhere."`,
    `One morning, Rabbit raced through a thorny bush. His fur got caught on the thorns. He pulled and twisted, but he could not get free.`,
    `"Help!" he cried. The other fast animals rushed past. They were going too fast to hear him.`,
    `But Snail was moving slowly, and she heard every sound. She slid up the branch and carefully pulled the thorns from Rabbit's fur, one by one.`,
    `At last, Rabbit was free. He hung his head. "I'm sorry I laughed at you," he said. "Being slow helped you notice me."`,
    `From then on, Rabbit hopped beside Snail sometimes, just to see what she saw.`] },
  biscuit: { diff: 2, title: `My Dog Biscuit`, poem: true, paras: [
    `My dog Biscuit is big and brown,\nThe bounciest dog in the whole wide town.\nHe barks at birds, he digs up dirt,\nHe chews my brother's favorite shirt.`,
    `My dog Biscuit is brave and true,\nHe sits by the door till my school day's through.\nAnd when I'm sad, he knows just what to do:\nHe curls up close, like a fuzzy shoe.`] },
  newkid: { diff: 2, title: `The New Girl`, paras: [
    `On Monday, a new girl came to Ms. Lee's class. Her name was Ana, and she had just moved from Puerto Rico.`,
    `Ana sat very still. She did not raise her hand. At recess, she stood by the fence alone.`,
    `Jake thought Ana did not want to play. "Maybe she doesn't like us," he said.`,
    `But Lucy shook her head. "I think she's nervous," Lucy said. "I was nervous on my first day too."`,
    `Lucy walked over to Ana. "Do you want to jump rope?" she asked.`,
    `Ana smiled shyly. "Sí. Yes," she said.`,
    `Ana was the best jumper on the playground! Soon, a crowd was cheering for her. Even Jake joined in. "I was wrong," he told Lucy. "She just needed a friend."`] },
  owls2: { diff: 1, title: `Burrowing Owls`, paras: [
    `Most owls live in trees. But burrowing owls live in holes in the ground!`,
    `## Where They Live`,
    `Burrowing owls live in open, sandy places in Florida, like fields and even some yards. They dig their own burrows or use holes left by other animals.`,
    `## What They Look Like`,
    `Burrowing owls are small. They are only about nine inches tall. They have long legs, brown feathers with white spots and bright yellow eyes.`,
    `## How They Live`,
    `Unlike many owls, burrowing owls are often awake during the day. They stand at the edge of their burrows and watch for danger. They eat insects, mice and lizards.`,
    `Burrowing owls are protected in Florida. If you see one, watch it from far away and do not bother its home.`] },
  seeds2: { diff: 2, title: `How Seeds Travel`, paras: [
    `Plants cannot walk. So how do their seeds get to new places to grow? Seeds have clever ways to travel.`,
    `## By Wind`,
    `Some seeds are very light. A dandelion seed has a fluffy top like a tiny umbrella. When the wind blows, it floats far away.`,
    `## By Animals`,
    `Some seeds have tiny hooks. They stick to an animal's fur, or to your socks! Later, they fall off in a new place. Other seeds are inside fruit. When an animal eats the fruit, the seeds come out in its droppings far from the plant.`,
    `## By Water`,
    `Some seeds can float. A coconut can float across the ocean and grow on a beach far away.`,
    `By wind, by animals and by water, seeds find new homes.`] },
  smoke: { diff: 2, title: `A Visit From Firefighters`, paras: [
    `Last week, two firefighters visited our class. They brought their gear and taught us how to stay safe from fire.`,
    `## Smoke Alarms Save Lives`,
    `A smoke alarm makes a loud beeping sound when it senses smoke. The firefighters said every home should have smoke alarms. Grown-ups should test them every month by pressing the test button.`,
    `## Get Low and Go`,
    `Smoke rises, so the cleanest air is near the floor. If there is smoke, get down low and crawl to the nearest way out.`,
    `## Stop, Drop and Roll`,
    `If your clothes ever catch on fire, do not run. Running makes the fire bigger. Stop where you are, drop to the ground, cover your face and roll back and forth until the fire is out.`,
    `## Make a Plan`,
    `Every family should have a meeting place outside, like a mailbox or a tree. That way, everyone knows where to go.`] },
  card: { diff: 2, title: `Every Kid Should Have a Library Card`, intro: `A second grader wrote this for the class newsletter.`, paras: [
    `I think every kid should have a library card.`,
    `First, a library card is free. You can borrow books without spending any money. My family can't buy every book I want, but with my card, I can read as many as I like.`,
    `Second, the library has more than books. You can borrow movies and audiobooks. Some libraries even lend games and puzzles.`,
    `Third, reading helps you learn. When I read about sharks, I learned that they never run out of teeth. Now I want to be a scientist!`,
    `Ask a grown-up to take you to the library this week. Getting a card is easy, and it opens a whole world of stories.`] },
  moon2: { diff: 3, title: `Why Does the Moon Change Shape?`, paras: [
    `Some nights, the Moon is a big, bright circle. Other nights, it is a thin curve. Sometimes you cannot see it at all. Does the Moon really change shape? No!`,
    `## Light From the Sun`,
    `The Moon does not make its own light. It shines because sunlight bounces off it. The Sun always lights up half of the Moon, the half that faces the Sun.`,
    `## The Moon Moves`,
    `The Moon travels around Earth. As it moves, we see different amounts of its sunny side. When we see the whole sunny side, it is a full moon. When we see none of it, it is a new moon. In between, we see a crescent or a half moon.`,
    `## A Monthly Pattern`,
    `It takes about 29 and a half days for the Moon to go through all of its shapes. These shapes are called phases. Then the pattern starts again. Look at the Moon each night for a month, and you can see the phases yourself.`] }
});

B.items.push(
  // The Wiggly Tooth
  mc('r2r-0035', L, 'ELA.2.R.1.1', `Read "The Wiggly Tooth." What problem does Leo have at the beginning?`, [`He has a wiggly tooth and is scared to pull it out.`, `He lost his apple.`, `His sister is sick.`, `He cannot find his box.`], `Leo's tooth wiggles, and "He was scared it would hurt."`, { psg: 'tooth', diff: 1 }),
  mc('r2r-0036', L, 'ELA.2.R.1.1', `How does Leo's tooth come out?`, [`He bites into a crunchy apple.`, `Maya pulls it out.`, `He falls down at recess.`, `The dentist pulls it.`], `"At lunch, Leo bit into a crunchy red apple. Crunch!" and the tooth came out.`, { psg: 'tooth', diff: 1 }),
  mc('r2r-0037', L, 'ELA.2.R.1.3', `How are Maya's and Leo's ideas about the tooth different?`, [`Maya wants him to pull it out, but Leo is scared to.`, `Maya is scared, but Leo wants to pull it.`, `They both want to pull it out.`, `They both want to keep it in forever.`], `Maya says "Pull it out!" and Leo says "No way."`, { psg: 'tooth', diff: 1 }),
  mc('r2r-0038', L, 'ELA.2.R.1.1', `How does Leo feel at the end of the story?`, [`happy`, `scared`, `angry`, `bored`], `He has "a big, gappy grin" and falls asleep smiling.`, { psg: 'tooth', diff: 1 }),
  mc('r2r-0039', L, 'ELA.2.R.3.2', `Which is the best retelling of the story?`, [`Leo has a wiggly tooth but is scared to pull it. At lunch, it comes out when he bites an apple. It doesn't hurt, and he is happy.`, `Leo has a sister named Maya.`, `Leo puts his tooth in a box.`, `Leo likes red apples.`], `A good retelling tells the beginning, middle and end.`, { psg: 'tooth', diff: 2 }),

  // Waiting for Bread
  mc('r2r-0040', L, 'ELA.2.R.1.1', `Read "Waiting for Bread." Where does the story take place?`, [`in the family's bakery`, `at school`, `at a park`, `at the grocery store`], `The story says Sam helps at the bakery on Main Street.`, { psg: 'bakery', diff: 1 }),
  mc('r2r-0041', L, 'ELA.2.R.1.1', `Why does Sam have to wait?`, [`The dough needs an hour to rise.`, `The oven is broken.`, `Mom is busy with customers.`, `They are out of flour.`], `Mom says, "The dough needs time to rise."`, { psg: 'bakery', diff: 1 }),
  mc('r2r-0042', L, 'ELA.2.R.1.1', `What does Sam do to make the waiting easier?`, [`He helps with other jobs in the bakery.`, `He takes a nap.`, `He eats all the cupcakes.`, `He goes home.`], `He frosts cupcakes, sweeps and stacks boxes.`, { psg: 'bakery', diff: 2 }),
  mc('r2r-0043', L, 'ELA.2.R.1.2', `What lesson does Sam learn?`, [`Some good things are worth waiting for.`, `Baking is too hard.`, `Cupcakes are better than bread.`, `You should never help in a bakery.`], `Sam says, "Waiting was hard. But it was worth it."`, { psg: 'bakery', diff: 2 }),
  mc('r2r-0044', L, 'ELA.2.R.3.1', `The dough "puffed up like a pillow." What does this simile mean?`, [`The dough got big and soft.`, `The dough was used for sleeping.`, `The dough got flat.`, `The dough turned white.`], `A pillow is big and soft, so the dough grew big and puffy.`, { psg: 'bakery', diff: 2 }),
  mc('r2r-0045', V, 'ELA.2.V.1.3', `"An hour felt like forever." What does this tell you about Sam?`, [`He felt that the wait was very long.`, `He did not know how to tell time.`, `He wanted to stay all day.`, `He fell asleep.`], `Sam is not really waiting forever. He means the hour felt very long.`, { psg: 'bakery', diff: 3 }),

  // Rabbit and Snail
  mc('r2r-0046', L, 'ELA.2.R.1.1', `Read "Rabbit and Snail." What happens to Rabbit?`, [`His fur gets caught on a thorny bush.`, `He loses a race.`, `He falls into a pond.`, `He gets lost in the woods.`], `"His fur got caught on the thorns."`, { psg: 'snail', diff: 1 }),
  mc('r2r-0047', L, 'ELA.2.R.1.1', `Why does Snail hear Rabbit when the others don't?`, [`She is moving slowly, so she hears every sound.`, `She has very big ears.`, `She was looking for Rabbit.`, `She was asleep nearby.`], `The other animals were "going too fast to hear him," but Snail was slow and "heard every sound."`, { psg: 'snail', diff: 2 }),
  mc('r2r-0048', L, 'ELA.2.R.1.3', `How does Rabbit's view of Snail change?`, [`At first he laughs at her, but later he sees that being slow helped.`, `At first he likes her, but later he is mean.`, `He always thinks she is fast.`, `He never notices her.`], `He laughed, "You are so slow!" Later he says, "Being slow helped you notice me."`, { psg: 'snail', diff: 2 }),
  mc('r2r-0049', L, 'ELA.2.R.1.2', `What is the lesson of the story?`, [`Everyone has strengths, even if they are different from yours.`, `Fast animals are the best.`, `Never go near bushes.`, `Snails should hurry.`], `Snail's slowness, which Rabbit made fun of, is what saves him.`, { psg: 'snail', diff: 2 }),
  mc('r2r-0050', V, 'ELA.2.V.1.3', `Rabbit "zoomed past Snail." What does zoomed mean?`, [`moved very fast`, `moved very slowly`, `stopped`, `jumped high`], `Rabbit is "the fastest animal," so zoomed means moved fast.`, { psg: 'snail', diff: 1 }),

  // My Dog Biscuit
  mc('r2r-0051', L, 'ELA.2.R.1.4', `Read "My Dog Biscuit." Which word rhymes with brown?`, [`town`, `dog`, `big`, `birds`], `Brown and town end with the same sound, "own."`, { psg: 'biscuit', diff: 1 }),
  mc('r2r-0052', L, 'ELA.2.R.1.4', `Which line from the poem uses alliteration?`, [`"He barks at birds, he digs up dirt,"`, `"He sits by the door till my school day's through."`, `"And when I'm sad, he knows just what to do:"`, `"He curls up close, like a fuzzy shoe."`], `Barks, birds and digs, dirt repeat the same beginning sounds.`, { psg: 'biscuit', diff: 2 }),
  mc('r2r-0053', L, 'ELA.2.R.1.4', `What words does the poet repeat at the start of each stanza?`, [`"My dog Biscuit"`, `"He barks"`, `"And when"`, `"The bounciest"`], `Both stanzas begin with "My dog Biscuit."`, { psg: 'biscuit', diff: 1 }),
  mc('r2r-0054', L, 'ELA.2.R.1.2', `How does the speaker feel about Biscuit?`, [`The speaker loves Biscuit even though he is messy.`, `The speaker is angry at Biscuit.`, `The speaker is afraid of Biscuit.`, `The speaker wants a different dog.`], `The first stanza tells funny trouble Biscuit causes; the second shows he is "brave and true" and comforts the speaker.`, { psg: 'biscuit', diff: 2 }),
  mc('r2r-0055', L, 'ELA.2.R.3.1', `Biscuit curls up "like a fuzzy shoe." What does this simile help you picture?`, [`a soft, small, cozy dog curled up`, `a dog wearing shoes`, `a dog running fast`, `a dog that is wet`], `A fuzzy slipper is soft and cozy, like the dog curled up close.`, { psg: 'biscuit', diff: 2 }),

  // The New Girl
  mc('r2r-0056', L, 'ELA.2.R.1.3', `Read "The New Girl." How are Jake's and Lucy's ideas about Ana different?`, [`Jake thinks Ana doesn't like them, but Lucy thinks Ana is nervous.`, `Jake thinks Ana is nervous, but Lucy thinks Ana is mean.`, `They both think Ana is shy.`, `They both think Ana is bored.`], `Jake says "Maybe she doesn't like us." Lucy says "I think she's nervous."`, { psg: 'newkid', diff: 2 }),
  mc('r2r-0057', L, 'ELA.2.R.1.3', `Why does Lucy understand how Ana feels?`, [`Lucy was nervous on her own first day.`, `Lucy is from Puerto Rico too.`, `Lucy is Ana's cousin.`, `Ms. Lee told her.`], `Lucy says, "I was nervous on my first day too."`, { psg: 'newkid', diff: 2 }),
  mc('r2r-0058', L, 'ELA.2.R.1.1', `What happens after Lucy asks Ana to jump rope?`, [`Ana jumps so well that a crowd cheers for her.`, `Ana goes back inside.`, `Jake takes the jump rope.`, `Ana says no.`], `Ana "was the best jumper on the playground! Soon, a crowd was cheering for her."`, { psg: 'newkid', diff: 1 }),
  mc('r2r-0059', L, 'ELA.2.R.1.2', `What is the theme of the story?`, [`A small act of kindness can help someone feel welcome.`, `Jumping rope is the best game.`, `New students should stay alone.`, `Recess is too short.`], `Lucy's invitation helps Ana join in, and Jake says, "She just needed a friend."`, { psg: 'newkid', diff: 2 }),
  mc('r2r-0060', V, 'ELA.2.V.1.3', `Ana "smiled shyly." What does shyly mean?`, [`in a quiet, nervous way`, `in a loud way`, `in an angry way`, `in a sleepy way`], `Ana had been quiet and alone, so she smiled in a quiet, nervous way.`, { psg: 'newkid', diff: 2 }),

  // Burrowing Owls
  mc('r2r-0061', I, 'ELA.2.R.2.2', `Read "Burrowing Owls." What is the text mostly about?`, [`small owls that live in holes in the ground`, `owls that live in tall trees`, `how to build a birdhouse`, `animals that live in the ocean`], `The text explains where burrowing owls live, how they look and how they live.`, { psg: 'owls2', diff: 1 }),
  mc('r2r-0062', I, 'ELA.2.R.2.1', `Which heading would help you find out what burrowing owls eat?`, [`How They Live`, `Where They Live`, `What They Look Like`, `Burrowing Owls`], `The "How They Live" section says they eat insects, mice and lizards.`, { psg: 'owls2', diff: 1 }),
  mc('r2r-0063', I, 'ELA.2.R.2.2', `How are burrowing owls different from many other owls?`, [`They live in the ground and are often awake during the day.`, `They live in trees and sleep all day.`, `They are very large.`, `They only eat fish.`], `The text says most owls live in trees, but these live in holes and are often awake in the day.`, { psg: 'owls2', diff: 2 }),
  mc('r2r-0064', I, 'ELA.2.R.2.3', `Why did the author write the last paragraph?`, [`to tell readers how to protect burrowing owls`, `to make readers laugh`, `to tell a story about an owl`, `to explain how owls fly`], `It says the owls are protected and tells readers to watch from far away.`, { psg: 'owls2', diff: 2 }),
  mc('r2r-0065', V, 'ELA.2.V.1.3', `Burrowing owls "watch for danger." What does danger mean?`, [`something that could cause harm`, `something to eat`, `a place to sleep`, `a friend`], `The owls stand guard to stay safe, so danger means something that could hurt them.`, { psg: 'owls2', diff: 1 }),

  // How Seeds Travel
  mc('r2r-0066', I, 'ELA.2.R.2.2', `Read "How Seeds Travel." What is the central idea?`, [`Seeds travel to new places by wind, animals and water.`, `Dandelions are yellow.`, `Coconuts are a kind of fruit.`, `Plants cannot walk.`], `The last sentence sums it up: "By wind, by animals and by water, seeds find new homes."`, { psg: 'seeds2', diff: 1 }),
  mc('r2r-0067', I, 'ELA.2.R.2.1', `How do the headings help the reader?`, [`They show the three ways seeds travel.`, `They tell the names of plants.`, `They tell a story in order.`, `They list animals.`], `The headings "By Wind," "By Animals" and "By Water" name each way.`, { psg: 'seeds2', diff: 1 }),
  mc('r2r-0068', I, 'ELA.2.R.2.2', `How do seeds with tiny hooks travel?`, [`They stick to an animal's fur and fall off somewhere new.`, `They float on the ocean.`, `The wind blows them away.`, `They roll down hills.`], `The "By Animals" section explains that hooked seeds stick to fur and later fall off.`, { psg: 'seeds2', diff: 2 }),
  mc('r2r-0069', I, 'ELA.2.R.3.1', `A dandelion seed has a fluffy top "like a tiny umbrella." Why does the author use this comparison?`, [`to help readers picture the shape of the seed`, `to show the seed keeps rain off`, `to show the seed is heavy`, `to show that seeds are toys`], `Comparing the seed to an umbrella helps readers picture its shape.`, { psg: 'seeds2', diff: 2 }),
  mc('r2r-0070', I, 'ELA.2.R.2.3', `Why did the author write this text?`, [`to explain how seeds get to new places`, `to tell a funny story about a plant`, `to get readers to buy seeds`, `to describe the author's garden`], `The text gives facts about the ways seeds travel.`, { psg: 'seeds2', diff: 2 }),
  mc('r2r-0071', V, 'ELA.2.V.1.3', `The author says seeds have "clever ways to travel." What does clever mean?`, [`smart`, `slow`, `noisy`, `heavy`], `The seeds have smart tricks to get around, so clever means smart.`, { psg: 'seeds2', diff: 2 }),

  // A Visit From Firefighters
  mc('r2r-0072', I, 'ELA.2.R.2.2', `Read "A Visit From Firefighters." What is the text mostly about?`, [`ways to stay safe from fire`, `how fire trucks work`, `how to become a firefighter`, `a fire at a school`], `Each section gives a fire safety tip.`, { psg: 'smoke', diff: 1 }),
  mc('r2r-0073', I, 'ELA.2.R.2.1', `Which section tells what to do if your clothes catch on fire?`, [`Stop, Drop and Roll`, `Smoke Alarms Save Lives`, `Get Low and Go`, `Make a Plan`], `"Stop, Drop and Roll" explains what to do if your clothes catch on fire.`, { psg: 'smoke', diff: 1 }),
  mc('r2r-0074', I, 'ELA.2.R.2.2', `Why should you crawl low if there is smoke?`, [`The cleanest air is near the floor because smoke rises.`, `Crawling is faster than walking.`, `The floor is cooler.`, `Firefighters crawl too.`], `"Smoke rises, so the cleanest air is near the floor."`, { psg: 'smoke', diff: 2 }),
  mc('r2r-0075', I, 'ELA.2.R.2.2', `How often should grown-ups test smoke alarms?`, [`every month`, `every day`, `once a year`, `never`], `The text says to "test them every month by pressing the test button."`, { psg: 'smoke', diff: 1 }),
  mc('r2r-0076', I, 'ELA.2.R.2.3', `Why did the author write this text?`, [`to teach readers how to stay safe from fire`, `to describe what firefighters eat`, `to tell a scary story`, `to compare two schools`], `It shares tips the firefighters taught the class.`, { psg: 'smoke', diff: 2 }),
  mc('r2r-0077', V, 'ELA.2.V.1.3', `A smoke alarm beeps when it "senses smoke." What does senses mean?`, [`notices or detects`, `makes`, `cleans`, `hides`], `The alarm beeps when it notices smoke, so senses means detects.`, { psg: 'smoke', diff: 2 }),

  // Every Kid Should Have a Library Card
  mc('r2r-0078', I, 'ELA.2.R.2.4', `Read "Every Kid Should Have a Library Card." What is the author's opinion?`, [`Every kid should have a library card.`, `Libraries should sell books.`, `Kids should read about sharks.`, `Games are better than books.`], `The first sentence states it: "I think every kid should have a library card."`, { psg: 'card', diff: 1 }),
  mc('r2r-0079', I, 'ELA.2.R.2.4', `Which is one reason the author gives?`, [`A library card is free.`, `Libraries are open all night.`, `Library books are new.`, `The library is next to school.`], `"First, a library card is free."`, { psg: 'card', diff: 1 }),
  mc('r2r-0080', I, 'ELA.2.R.2.4', `The author tells about learning that sharks never run out of teeth. Which reason does this detail support?`, [`Reading helps you learn.`, `A library card is free.`, `The library has movies.`, `Getting a card is easy.`], `This example is in the paragraph that begins "Third, reading helps you learn."`, { psg: 'card', diff: 2 }),
  mc('r2r-0081', I, 'ELA.2.R.2.3', `What does the author want readers to do?`, [`get a library card this week`, `buy more books`, `become scientists`, `watch more movies`], `The last paragraph says, "Ask a grown-up to take you to the library this week."`, { psg: 'card', diff: 2 }),
  mc('r2r-0082', V, 'ELA.2.V.1.3', `The author says you can "borrow books." What does borrow mean?`, [`take something and bring it back later`, `keep something forever`, `buy something`, `throw something away`], `At a library, you take books home and return them.`, { psg: 'card', diff: 1 }),

  // Why Does the Moon Change Shape?
  mc('r2r-0083', I, 'ELA.2.R.2.2', `Read "Why Does the Moon Change Shape?" What is the central idea?`, [`The Moon looks different because we see different amounts of its sunny side as it moves.`, `The Moon makes its own light.`, `The Moon is always a full circle.`, `The Moon goes around the Sun every night.`], `The text explains that the Moon only seems to change shape as it moves around Earth.`, { psg: 'moon2', diff: 3 }),
  mc('r2r-0084', I, 'ELA.2.R.2.2', `Why does the Moon shine?`, [`Sunlight bounces off it.`, `It is on fire.`, `It makes its own light.`, `Stars light it up.`], `"It shines because sunlight bounces off it."`, { psg: 'moon2', diff: 2 }),
  mc('r2r-0085', I, 'ELA.2.R.2.1', `Which section explains how long the Moon takes to go through all its shapes?`, [`A Monthly Pattern`, `Light From the Sun`, `The Moon Moves`, `Why Does the Moon Change Shape?`], `"A Monthly Pattern" says it takes about 29 and a half days.`, { psg: 'moon2', diff: 2 }),
  mc('r2r-0086', I, 'ELA.2.R.2.3', `Why does the author start with a question and answer it with "No!"?`, [`to get readers interested and show the answer may surprise them`, `to tell readers to stop reading`, `to show that the author is unsure`, `to tell a joke`], `Starting with a question draws readers in, and "No!" signals a surprising answer the text will explain.`, { psg: 'moon2', diff: 3 }),
  mc('r2r-0087', V, 'ELA.2.V.1.3', `The text says the shapes "are called phases." What are phases?`, [`the different shapes the Moon seems to have`, `the stars near the Moon`, `the days of the week`, `the colors of the Moon`], `The text defines phases as the Moon's shapes.`, { psg: 'moon2', diff: 2 }),
  mc('r2r-0088', I, 'ELA.2.R.3.3', `Read "Burrowing Owls" and "Why Does the Moon Change Shape?" How are the two texts alike?`, [`Both use headings to sort facts into sections.`, `Both tell a story with characters.`, `Both are poems.`, `Both are about animals.`], `Both informational texts use headings, like "Where They Live" and "Light From the Sun."`, { psg: ['owls2', 'moon2'], diff: 3 })
);
}
