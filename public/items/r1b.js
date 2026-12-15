/* Owlmark Grade 1 reading, comprehension expansion: 10 more original texts, 40 items.
   Adds to window.OWL_BANK['R1'] from r1.js. Codes checked against the FLDOE B.E.S.T. ELA Grade 1 benchmarks.
   Every text and item was written for Owlmark. Not copied or adapted from any released or secure item.
   Not affiliated with Renaissance or the Florida Department of Education. */
{
const { mc } = window.OWL_Q;
const C = 'comp';
const B = window.OWL_BANK['R1'];
Object.assign(B.passages, {
  kite1: { diff: 1, title: `Jen's Kite`, paras: [`Jen got a new kite. It was green with a long tail.`, `She ran fast, but the kite fell down.`, `Her brother, Sam, said, "Wait for the wind."`, `Jen waited. Then a big gust came. Up went the kite!`, `"Thanks, Sam!" said Jen.`] },
  ants: { diff: 1, title: `Busy Ants`, paras: [`Ants live in big groups called colonies.`, `Each ant has a job.`, `Some ants find food. Some ants care for the eggs.`, `Ants can carry things much bigger than they are.`, `Ants work together to keep the colony strong.`] },
  pond: { diff: 2, title: `The Duck Who Could Not Swim`, paras: [`Little Duck did not want to swim. The pond looked too deep.`, `Her brothers splashed and played. "Come in!" they quacked.`, `Little Duck put one foot in. The water was cool. She put in the other foot.`, `Soon she was paddling around the pond. "This is fun!" she said.`, `"I was scared for nothing," said Little Duck.`] },
  garden1: { diff: 2, title: `Grandpa's Garden`, paras: [`I help Grandpa in his garden every Saturday.`, `We pull weeds. We water the beans and the tomatoes.`, `Grandpa shows me how to find the ripe tomatoes. They are red and soft.`, `At lunch, we eat the tomatoes we picked. They taste better than the ones from the store.`, `I love my Saturdays with Grandpa.`] },
  stars1: { diff: 2, title: `The Sun Is a Star`, paras: [`## A Very Big Star`, `Did you know the Sun is a star? It is the star closest to Earth.`, `## Why It Looks So Big`, `Other stars look small because they are very far away. The Sun looks big because it is closer.`, `## Why We Need It`, `The Sun gives us light and heat. Plants need sunlight to grow.`] },
  race: { diff: 2, title: `The Big Race`, paras: [`Today was the school race. Omar wanted to win.`, `On your mark, get set, go! Omar ran fast.`, `Then he saw his friend Lily fall. Her knee was scraped.`, `Omar stopped. He helped Lily get up. They walked to the finish line together.`, `Omar did not win the race. But the class cheered for him the loudest.`] },
  bike1: { diff: 1, title: `Bike Safety`, paras: [`Riding a bike is fun. Stay safe with these tips.`, `Always wear a helmet. It protects your head.`, `Ride with a grown-up.`, `Look both ways before you cross the street.`, `Use your bell to let people know you are coming.`] },
  moon1: { diff: 3, title: `I Am the Moon`, poem: true, paras: [`I am the Moon, so round and bright,\nI shine for you all through the night.`, `Sometimes I'm big, sometimes I'm thin,\nI wink at you, then grin and grin.`] },
  dentist: { diff: 2, title: `My Visit to the Dentist`, paras: [`Today I went to the dentist. I felt a little scared.`, `The dentist was kind. She showed me her tools. One was a tiny mirror.`, `She counted my teeth. She said I had no cavities!`, `She gave me a new toothbrush and a sticker.`, `Now I am not scared of the dentist anymore.`] },
  whales: { diff: 3, title: `Whales`, paras: [`Whales live in the ocean, but they are not fish.`, `Whales breathe air, just like you. They come up to the top of the water to breathe.`, `They breathe through a hole on top of their heads called a blowhole.`, `Baby whales drink milk from their mothers.`, `Some whales are the biggest animals on Earth.`] }
});
B.items.push(
  mc('r1r-0028', C, 'ELA.1.R.1.1', `Read "Jen's Kite." What problem does Jen have?`, [`Her kite keeps falling down.`, `Her kite is broken.`, `She has no kite.`], `"She ran fast, but the kite fell down."`, { psg: 'kite1', diff: 1 }),
  mc('r1r-0029', C, 'ELA.1.R.1.1', `How does Sam help Jen?`, [`He tells her to wait for the wind.`, `He fixes the tail.`, `He flies the kite for her.`], `Sam says, "Wait for the wind."`, { psg: 'kite1', diff: 1 }),
  mc('r1r-0030', C, 'ELA.1.R.3.2', `What happens at the end?`, [`A big gust lifts the kite, and Jen thanks Sam.`, `The kite gets stuck in a tree.`, `Jen goes home sad.`], `"Up went the kite!" and Jen says, "Thanks, Sam!"`, { psg: 'kite1', diff: 2 }),
  mc('r1r-0031', C, 'ELA.1.V.1.3', `"A big gust came." What is a gust?`, [`a quick, strong wind`, `a big bird`, `a loud noise`], `The kite goes up after the gust, so a gust is a strong push of wind.`, { psg: 'kite1', diff: 2 }),

  mc('r1r-0032', C, 'ELA.1.R.2.2', `Read "Busy Ants." What is the main topic?`, [`how ants live and work together`, `how to get rid of ants`, `what ants eat for lunch`], `Each sentence tells how ants live and work in colonies.`, { psg: 'ants', diff: 1 }),
  mc('r1r-0033', C, 'ELA.1.R.2.2', `What is a group of ants called?`, [`a colony`, `a hive`, `a herd`], `"Ants live in big groups called colonies."`, { psg: 'ants', diff: 1 }),
  mc('r1r-0034', C, 'ELA.1.R.2.2', `Which detail tells that ants are strong?`, [`Ants can carry things much bigger than they are.`, `Each ant has a job.`, `Ants live in big groups.`], `Carrying big things shows they are strong.`, { psg: 'ants', diff: 2 }),
  mc('r1r-0035', C, 'ELA.1.R.2.3', `Why did the author write this text?`, [`to teach facts about ants`, `to tell a funny story about an ant`, `to ask readers to buy ants`], `The text gives facts about how ants live.`, { psg: 'ants', diff: 2 }),

  mc('r1r-0036', C, 'ELA.1.R.1.1', `Read "The Duck Who Could Not Swim." Why doesn't Little Duck want to swim?`, [`The pond looks too deep.`, `The water is too hot.`, `She is hungry.`], `"The pond looked too deep."`, { psg: 'pond', diff: 1 }),
  mc('r1r-0037', C, 'ELA.1.R.1.1', `How does Little Duck feel at the end?`, [`happy that she tried`, `still scared`, `angry at her brothers`], `She says, "This is fun!" and "I was scared for nothing."`, { psg: 'pond', diff: 2 }),
  mc('r1r-0038', C, 'ELA.1.R.1.2', `What lesson does the story teach?`, [`Trying new things can be fun, even if you feel scared.`, `Ponds are dangerous.`, `Ducks do not like water.`], `Little Duck was scared but tried, and she had fun.`, { psg: 'pond', diff: 2 }),
  mc('r1r-0039', C, 'ELA.1.R.3.2', `Which is the best retelling of the story?`, [`Little Duck is scared to swim. She puts in one foot, then the other. Soon she is swimming and having fun.`, `Little Duck has brothers.`, `The water is cool.`], `A retelling tells the beginning, middle and end.`, { psg: 'pond', diff: 2 }),

  mc('r1r-0040', C, 'ELA.1.R.1.3', `Read "Grandpa's Garden." Who is telling the story?`, [`a child who helps Grandpa`, `Grandpa`, `a tomato`], `The words "I help Grandpa" show the child is telling the story.`, { psg: 'garden1', diff: 1 }),
  mc('r1r-0041', C, 'ELA.1.R.1.1', `What do they do in the garden?`, [`pull weeds and water plants`, `plant trees`, `build a fence`], `"We pull weeds. We water the beans and the tomatoes."`, { psg: 'garden1', diff: 1 }),
  mc('r1r-0042', C, 'ELA.1.V.1.3', `Grandpa finds the "ripe" tomatoes. What does ripe mean?`, [`ready to eat`, `green and hard`, `very small`], `The ripe tomatoes are red and soft, so they are ready to eat.`, { psg: 'garden1', diff: 2 }),
  mc('r1r-0043', C, 'ELA.1.R.1.1', `How does the narrator feel about Saturdays?`, [`The narrator loves them.`, `The narrator thinks they are boring.`, `The narrator wishes they were shorter.`], `"I love my Saturdays with Grandpa."`, { psg: 'garden1', diff: 1 }),

  mc('r1r-0044', C, 'ELA.1.R.2.2', `Read "The Sun Is a Star." What is the main topic?`, [`the Sun`, `the Moon`, `plants`], `Each part tells about the Sun.`, { psg: 'stars1', diff: 1 }),
  mc('r1r-0045', C, 'ELA.1.R.2.1', `Which heading tells you why the Sun looks big?`, [`Why It Looks So Big`, `A Very Big Star`, `Why We Need It`], `That heading names the part that explains why the Sun looks big.`, { psg: 'stars1', diff: 2 }),
  mc('r1r-0046', C, 'ELA.1.R.2.2', `Why do other stars look small?`, [`They are very far away.`, `They are tiny.`, `They only shine in the day.`], `"Other stars look small because they are very far away."`, { psg: 'stars1', diff: 2 }),
  mc('r1r-0047', C, 'ELA.1.R.2.2', `What does the Sun give us?`, [`light and heat`, `rain and snow`, `wind and clouds`], `"The Sun gives us light and heat."`, { psg: 'stars1', diff: 1 }),

  mc('r1r-0048', C, 'ELA.1.R.1.1', `Read "The Big Race." What does Omar want at the start?`, [`to win the race`, `to help Lily`, `to go home`], `"Omar wanted to win."`, { psg: 'race', diff: 1 }),
  mc('r1r-0049', C, 'ELA.1.R.1.1', `Why does Omar stop running?`, [`His friend Lily falls down.`, `He is tired.`, `His shoe comes off.`], `"Then he saw his friend Lily fall." Omar stopped to help.`, { psg: 'race', diff: 1 }),
  mc('r1r-0050', C, 'ELA.1.R.1.2', `What lesson does the story teach?`, [`Being kind can matter more than winning.`, `You should always run fast.`, `Races are not fun.`], `Omar did not win, but the class cheered for him the loudest for helping.`, { psg: 'race', diff: 2 }),
  mc('r1r-0051', C, 'ELA.1.R.1.1', `Why does the class cheer the loudest for Omar?`, [`He helped his friend.`, `He won the race.`, `He ran the fastest.`], `He stopped to help Lily, which the class saw.`, { psg: 'race', diff: 3 }),

  mc('r1r-0052', C, 'ELA.1.R.2.2', `Read "Bike Safety." What is this text mostly about?`, [`ways to stay safe on a bike`, `how to build a bike`, `where to buy a bike`], `The text gives tips for staying safe while riding.`, { psg: 'bike1', diff: 1 }),
  mc('r1r-0053', C, 'ELA.1.R.2.2', `Why should you wear a helmet?`, [`It protects your head.`, `It keeps you warm.`, `It makes you go fast.`], `"Always wear a helmet. It protects your head."`, { psg: 'bike1', diff: 1 }),
  mc('r1r-0054', C, 'ELA.1.R.2.2', `What should you do before you cross the street?`, [`look both ways`, `ring your bell`, `ride faster`], `"Look both ways before you cross the street."`, { psg: 'bike1', diff: 1 }),
  mc('r1r-0055', C, 'ELA.1.R.2.3', `Why did the author write this text?`, [`to teach how to stay safe on a bike`, `to tell a story about a bike race`, `to make readers laugh`], `The text gives safety tips.`, { psg: 'bike1', diff: 2 }),

  mc('r1r-0056', C, 'ELA.1.R.1.3', `Read "I Am the Moon." Who is talking in the poem?`, [`the Moon`, `a child`, `the Sun`], `The poem says "I am the Moon."`, { psg: 'moon1', diff: 2 }),
  mc('r1r-0057', C, 'ELA.1.R.1.4', `Which word rhymes with bright?`, [`night`, `round`, `shine`], `Bright and night end with the same sound, "ight."`, { psg: 'moon1', diff: 1 }),
  mc('r1r-0058', C, 'ELA.1.R.1.4', `Which word rhymes with thin?`, [`grin`, `big`, `wink`], `Thin and grin end with "in."`, { psg: 'moon1', diff: 2 }),
  mc('r1r-0059', C, 'ELA.1.R.3.1', `The Moon says, "I wink at you." What does this show?`, [`The poem makes the Moon act like a person.`, `The Moon has real eyes.`, `The Moon is sleepy.`], `Only people wink. The poet gives the Moon a person's action.`, { psg: 'moon1', diff: 3 }),

  mc('r1r-0060', C, 'ELA.1.R.1.1', `Read "My Visit to the Dentist." How does the child feel at the beginning?`, [`a little scared`, `very happy`, `angry`], `"I felt a little scared."`, { psg: 'dentist', diff: 1 }),
  mc('r1r-0061', C, 'ELA.1.R.1.1', `What does the dentist give the child?`, [`a new toothbrush and a sticker`, `a cookie`, `a tiny mirror`], `"She gave me a new toothbrush and a sticker."`, { psg: 'dentist', diff: 1 }),
  mc('r1r-0062', C, 'ELA.1.R.1.1', `How does the child's feeling change?`, [`from scared to not scared`, `from happy to sad`, `from not scared to scared`], `At first the child is scared. At the end, "Now I am not scared of the dentist anymore."`, { psg: 'dentist', diff: 2 }),
  mc('r1r-0063', C, 'ELA.1.V.1.3', `The dentist said the child had "no cavities." What does this mean?`, [`The child's teeth are healthy.`, `The child has no teeth.`, `The child needs a new toothbrush.`], `It is good news: the teeth have no holes, so they are healthy.`, { psg: 'dentist', diff: 3 }),

  mc('r1r-0064', C, 'ELA.1.R.2.2', `Read "Whales." What is the main topic?`, [`whales`, `fish`, `the ocean floor`], `Every sentence tells about whales.`, { psg: 'whales', diff: 1 }),
  mc('r1r-0065', C, 'ELA.1.R.2.2', `How do whales breathe?`, [`through a blowhole on top of their heads`, `through gills like fish`, `they do not need air`], `"They breathe through a hole on top of their heads called a blowhole."`, { psg: 'whales', diff: 2 }),
  mc('r1r-0066', C, 'ELA.1.R.2.2', `Which detail shows whales are not fish?`, [`Whales breathe air.`, `Whales live in the ocean.`, `Some whales are big.`], `Fish breathe in water, but whales "breathe air, just like you."`, { psg: 'whales', diff: 3 }),
  mc('r1r-0067', C, 'ELA.1.R.2.2', `What do baby whales drink?`, [`milk from their mothers`, `ocean water`, `juice`], `"Baby whales drink milk from their mothers."`, { psg: 'whales', diff: 2 })
);
}
