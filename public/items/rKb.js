/* Owlmark Kindergarten reading, comprehension expansion: 8 more original read-aloud texts, 32 items.
   Adds to window.OWL_BANK['RK'] from rK.js. Codes checked against the FLDOE B.E.S.T. ELA Kindergarten benchmarks.
   Every text and item was written for Owlmark. Not copied or adapted from any released or secure item.
   Not affiliated with Renaissance or the Florida Department of Education. */
{
const { mc } = window.OWL_Q;
const C = 'comp';
const B = window.OWL_BANK['RK'];
Object.assign(B.passages, {
  hat: { diff: 1, title: `The Red Hat`, paras: [`Kim has a red hat.`, `The wind blows. Up goes the hat!`, `The hat lands on a dog.`, `The dog runs to Kim.`, `Kim gets her hat back. She pats the dog.`] },
  frog: { diff: 1, title: `Frogs`, paras: [`Frogs live by ponds.`, `Frogs can hop far.`, `Frogs have long, sticky tongues.`, `They use their tongues to catch bugs.`] },
  rain: { diff: 1, title: `A Rainy Day`, paras: [`It is a rainy day.`, `Ben cannot play outside.`, `He is sad.`, `Mom gets out paper and paints.`, `Ben paints a big yellow sun. Now he is happy!`] },
  bus: { diff: 2, title: `The School Bus`, paras: [`A school bus is big and yellow.`, `It takes kids to school.`, `The bus has a stop sign on its side.`, `When the sign comes out, cars must stop.`, `This keeps kids safe.`] },
  cake: { diff: 2, title: `A Cake for Grandma`, paras: [`Tia and Dad make a cake.`, `They mix eggs, milk and flour.`, `Dad puts the cake in the oven.`, `Tia puts pink frosting on top.`, `"Happy birthday, Grandma!" says Tia.`] },
  seed: { diff: 2, title: `A Seed Grows`, paras: [`First, a seed goes in the dirt.`, `Next, it gets rain and sun.`, `Then, a little green sprout pops up.`, `Last, it grows into a tall plant with a flower.`] },
  lost: { diff: 2, title: `Where Is Pup?`, paras: [`Max cannot find his toy, Pup.`, `He looks under the bed. No Pup.`, `He looks in the toy box. No Pup.`, `His cat, Tag, sits on the rug. Tag is on top of Pup!`, `Max laughs. "Silly Tag!"`] },
  shell: { diff: 3, title: `Shells at the Beach`, paras: [`You can find shells at the beach.`, `Some shells are white. Some are pink or brown.`, `Once, a sea animal lived in each shell.`, `The shell was its home. It kept the animal safe.`, `Shells are fun to look at. But leave shells with animals inside on the beach.`] }
});
B.items.push(
  mc('rKr-0028', C, 'ELA.K.R.1.1', `Read "The Red Hat." Who is the story about?`, [`Kim`, `a cat`, `the wind`], `The story is about Kim and her red hat.`, { psg: 'hat', diff: 1 }),
  mc('rKr-0029', C, 'ELA.K.R.1.1', `What happens to Kim's hat?`, [`The wind blows it away.`, `It falls in a pond.`, `A bird takes it.`], `"The wind blows. Up goes the hat!"`, { psg: 'hat', diff: 1 }),
  mc('rKr-0030', C, 'ELA.K.R.3.2', `How does the story end?`, [`Kim gets her hat back from the dog.`, `Kim loses her hat.`, `The dog keeps the hat.`], `At the end, "Kim gets her hat back. She pats the dog."`, { psg: 'hat', diff: 1 }),
  mc('rKr-0031', C, 'ELA.K.R.1.1', `What does the dog do?`, [`It runs to Kim with the hat.`, `It barks at Kim.`, `It hides the hat.`], `"The hat lands on a dog. The dog runs to Kim."`, { psg: 'hat', diff: 2 }),

  mc('rKr-0032', C, 'ELA.K.R.2.2', `Read "Frogs." What is this text mostly about?`, [`frogs`, `ponds`, `bugs`], `Every sentence tells about frogs.`, { psg: 'frog', diff: 1 }),
  mc('rKr-0033', C, 'ELA.K.R.2.2', `What do frogs use to catch bugs?`, [`their tongues`, `their feet`, `their eyes`], `"They use their tongues to catch bugs."`, { psg: 'frog', diff: 1 }),
  mc('rKr-0034', C, 'ELA.K.R.2.2', `Where do frogs live?`, [`by ponds`, `in the snow`, `in trees in the city`], `"Frogs live by ponds."`, { psg: 'frog', diff: 1 }),
  mc('rKr-0035', C, 'ELA.K.R.2.4', `Which sentence is an opinion?`, [`Frogs are the cutest animals.`, `Frogs can hop far.`, `Frogs live by ponds.`], `"The cutest" is what someone thinks or feels, so it is an opinion. The others are facts.`, { psg: 'frog', diff: 3 }),

  mc('rKr-0036', C, 'ELA.K.R.1.1', `Read "A Rainy Day." Why is Ben sad?`, [`He cannot play outside.`, `He lost his paints.`, `His mom is not home.`], `"Ben cannot play outside. He is sad."`, { psg: 'rain', diff: 1 }),
  mc('rKr-0037', C, 'ELA.K.R.1.1', `What helps Ben feel happy?`, [`painting a picture`, `going outside`, `taking a nap`], `Mom gets out paper and paints, and Ben paints a sun. "Now he is happy!"`, { psg: 'rain', diff: 2 }),
  mc('rKr-0038', C, 'ELA.K.R.1.1', `How does Ben feel at the end?`, [`happy`, `sad`, `sleepy`], `The story ends, "Now he is happy!"`, { psg: 'rain', diff: 1 }),
  mc('rKr-0039', C, 'ELA.K.R.3.2', `What does Ben paint?`, [`a big yellow sun`, `a rain cloud`, `a red house`], `"Ben paints a big yellow sun."`, { psg: 'rain', diff: 1 }),

  mc('rKr-0040', C, 'ELA.K.R.2.2', `Read "The School Bus." What is this text mostly about?`, [`the school bus`, `cars`, `stop signs`], `Each sentence tells about the school bus.`, { psg: 'bus', diff: 1 }),
  mc('rKr-0041', C, 'ELA.K.R.2.2', `What must cars do when the stop sign comes out?`, [`stop`, `go fast`, `honk`], `"When the sign comes out, cars must stop."`, { psg: 'bus', diff: 2 }),
  mc('rKr-0042', C, 'ELA.K.R.2.2', `Why do cars stop for the school bus?`, [`to keep kids safe`, `to look at the bus`, `to get gas`], `"This keeps kids safe."`, { psg: 'bus', diff: 3 }),
  mc('rKr-0043', C, 'ELA.K.R.2.2', `What color is a school bus?`, [`yellow`, `blue`, `green`], `"A school bus is big and yellow."`, { psg: 'bus', diff: 1 }),

  mc('rKr-0044', C, 'ELA.K.R.1.1', `Read "A Cake for Grandma." Who makes the cake?`, [`Tia and Dad`, `Grandma`, `Tia and Mom`], `"Tia and Dad make a cake."`, { psg: 'cake', diff: 1 }),
  mc('rKr-0045', C, 'ELA.K.R.1.1', `Why do they make the cake?`, [`It is Grandma's birthday.`, `They are hungry.`, `It is a school party.`], `Tia says, "Happy birthday, Grandma!"`, { psg: 'cake', diff: 2 }),
  mc('rKr-0046', C, 'ELA.K.R.3.2', `What does Tia do after Dad puts the cake in the oven?`, [`She puts pink frosting on top.`, `She mixes the eggs.`, `She eats the cake.`], `After the oven, "Tia puts pink frosting on top."`, { psg: 'cake', diff: 2 }),
  mc('rKr-0047', C, 'ELA.K.R.1.1', `What color is the frosting?`, [`pink`, `blue`, `white`], `"Tia puts pink frosting on top."`, { psg: 'cake', diff: 1 }),

  mc('rKr-0048', C, 'ELA.K.R.2.2', `Read "A Seed Grows." What is this text about?`, [`how a seed grows into a plant`, `how to pick flowers`, `why it rains`], `The text tells each step from seed to plant.`, { psg: 'seed', diff: 2 }),
  mc('rKr-0049', C, 'ELA.K.R.3.2', `What happens first?`, [`A seed goes in the dirt.`, `A flower grows.`, `A sprout pops up.`], `"First, a seed goes in the dirt."`, { psg: 'seed', diff: 1 }),
  mc('rKr-0050', C, 'ELA.K.R.2.2', `What does the seed need to grow?`, [`rain and sun`, `snow and wind`, `milk and bread`], `"Next, it gets rain and sun."`, { psg: 'seed', diff: 2 }),
  mc('rKr-0051', C, 'ELA.K.R.3.2', `What happens last?`, [`It grows into a tall plant with a flower.`, `It goes in the dirt.`, `It gets rain.`], `"Last, it grows into a tall plant with a flower."`, { psg: 'seed', diff: 2 }),

  mc('rKr-0052', C, 'ELA.K.R.1.1', `Read "Where Is Pup?" What is Max looking for?`, [`his toy, Pup`, `his cat`, `his shoe`], `"Max cannot find his toy, Pup."`, { psg: 'lost', diff: 1 }),
  mc('rKr-0053', C, 'ELA.K.R.1.1', `Where is Pup?`, [`under the cat on the rug`, `under the bed`, `in the toy box`], `"Tag is on top of Pup!"`, { psg: 'lost', diff: 2 }),
  mc('rKr-0054', C, 'ELA.K.R.1.1', `Who is Tag?`, [`Max's cat`, `Max's brother`, `a toy`], `"His cat, Tag, sits on the rug."`, { psg: 'lost', diff: 2 }),
  mc('rKr-0055', C, 'ELA.K.R.1.1', `How does Max feel at the end?`, [`He thinks it is funny.`, `He is angry.`, `He is scared.`], `"Max laughs. 'Silly Tag!'"`, { psg: 'lost', diff: 2 }),

  mc('rKr-0056', C, 'ELA.K.R.2.2', `Read "Shells at the Beach." What is this text mostly about?`, [`shells at the beach`, `sand castles`, `fish in the sea`], `Every sentence tells about shells.`, { psg: 'shell', diff: 2 }),
  mc('rKr-0057', C, 'ELA.K.R.2.2', `What was a shell for a sea animal?`, [`its home`, `its food`, `its toy`], `"The shell was its home. It kept the animal safe."`, { psg: 'shell', diff: 3 }),
  mc('rKr-0058', C, 'ELA.K.R.2.2', `What should you do with shells that have animals inside?`, [`leave them on the beach`, `take them home`, `throw them in the sea`], `"Leave shells with animals inside on the beach."`, { psg: 'shell', diff: 3 }),
  mc('rKr-0059', C, 'ELA.K.R.2.4', `Which sentence tells what someone thinks?`, [`Shells are fun to look at.`, `Some shells are white.`, `You can find shells at the beach.`], `"Fun to look at" is a feeling or opinion. The others are facts.`, { psg: 'shell', diff: 3 })
);
}
