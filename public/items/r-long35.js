/* Longer reading passages for Grades 3-5, closer to FAST's lengths (all original text).
   FLDOE's Statewide Assessments Guide (2026-27) word ranges per text: Grade 3 100-700, Grade 4 100-900,
   Grade 5 200-1,000. Released FAST passages usually sit well above our old medians (G3 ~230, G4 ~215, G5 ~245),
   so this file adds paragraphs to the shorter single passages. Format is the same as LONG in r-long.js:
   [after old paragraph number, new paragraph(s)...]. r-long.js (loaded right after this file) inserts them,
   renumbers "paragraph N" in questions and checks click-the-sentence leads. Paired texts are left alone.
   New paragraphs never go after the last paragraph and never between numbered steps that questions ask about.
   Facts checked 2026-12-17: American alligators occur in all 67 Florida counties; American crocodiles mainly
   Florida Bay, Biscayne Bay and the Keys (FWC). NOAA WP-3D Orion "Kermit" and "Miss Piggy"; Air Force Reserve
   53rd Weather Reconnaissance Squadron flies WC-130J; missions often 8-10 hours (NOAA, USAF). Sea turtle
   hatchlings about 2 inches, swim offshore for about a day; do not handle, call FWC (FWC). */
window.OWL_LONG35 = {
R3: {
  sprout: [
    [1, `Beans are seeds. Inside each one is a tiny baby plant, along with a store of food to help it start growing. All the seed needs from you is water, warmth and a little patience.`],
    [2, `If you do not have a clear plastic cup, a clean glass jar works too. Dry beans from the grocery store, such as lima beans or pinto beans, sprout well. Ask an adult before you use any beans from the kitchen.`]
  ],
  recycle: [
    [2, `Last week, I counted the bottles in just one cafeteria trash can after lunch. There were twenty-three. Our cafeteria has six trash cans, so we may be throwing away more than a hundred bottles every single day.`],
    [4, `Our school already has clubs for chess, art and robotics. A recycling club would give students who care about nature a place to belong. It could even work with the other clubs, like the art club making signs for the bins.`]
  ],
  gator: [
    [1, `Alligators and crocodiles belong to the same group of reptiles, called crocodilians. Crocodilians have been on Earth since the time of the dinosaurs. They look so much alike that many visitors to Florida cannot tell which one they are seeing.`],
    [3, `Some people remember it this way: a crocodile looks like it is grinning even with its mouth shut, because those lower teeth still show. An alligator's closed mouth looks much smoother.`],
    [5, `Because crocodiles need warm water, they are found in only a few places, such as Florida Bay and parts of the Florida Keys. Alligators are much easier to find. They have been seen in every one of Florida's 67 counties.`]
  ],
  creek: [
    [2, `Some of the animals had already tried to cross. Rabbit had tested the water with one paw and hopped back, shaking it dry. Squirrel had climbed the tallest tree to look for another log, but there was none to be found.`],
    [6, `Tortoise did not answer. Once, a stone slipped from his grip and rolled into the deep water, so he walked back and found another. When his legs grew tired, he rested in the shade for a moment. Then he went back to work.`]
  ],
  swim: [
    [1, `In Florida, it is hard to go a whole summer without being near water. Many families spend weekends at the beach, and many neighborhoods have a community pool just down the street.`],
    [3, `Swimming is also a sport that people of almost any age can enjoy. Little children can splash in a pool with a parent, and many grandparents swim laps every morning.`]
  ],
  heron: [
    [3, `He tried diving from a low branch. He tried sneaking up behind a lily pad. He even tried flapping so hard that the fish would be too surprised to move. Nothing worked. The harder he tried, the faster the fish swam away.`],
    [5, `At first he felt silly, standing there doing nothing at all. A dragonfly landed on his beak. A breeze ruffled his feathers. He watched a crab walk sideways across the mud and found himself almost smiling.`]
  ],
  lemon: [
    [1, `Leo was only seven, but he liked to have ideas of his own.`],
    [6, `At half past ten, a man jogged past without even looking. A woman pushing a stroller said, "Maybe later." Ava fanned herself with a paper plate. Inside, Leo checked the freezer twice. The pops were still slushy in the middle.`]
  ],
  hunters: [
    [2, `The planes are flying laboratories, full of computers and weather instruments. NOAA's two biggest hurricane planes even have nicknames: Kermit and Miss Piggy. The Air Force Reserve's 53rd Weather Reconnaissance Squadron flies a plane called the WC-130J.`],
    [5, `A single flight can last eight to ten hours. Before takeoff, the crew straps down every laptop, chair and box. They also pack plenty of snacks and water, because there is no stopping for lunch in the middle of a hurricane.`]
  ],
  camera: [
    [2, `He showed her how to move the film forward with a little lever after every picture. He showed her the small window on top where she could look through and see what the camera would see.`],
    [5, `Some days she did not take a single picture. She carried the camera to the park and back without pressing the button once, because nothing looked quite right.`]
  ],
  bee: [
    [1, `Her big brother quizzed her from the list during dinner. When she missed a word, she wrote it five times on an index card and taped the card to her bedroom mirror.`],
    [5, `Keisha's hands felt cold. She knew this word. She had seen it on a card taped to her mirror. But with the bright lights and all those faces, the letters seemed to float away.`]
  ],
  hatch: [
    [2, `A hatchling is only about two inches long, small enough to sit in the palm of your hand. Once it reaches the water, it swims hard for about a day to get away from the shore, where hungry fish and birds are waiting.`],
    [4, `If you ever see hatchlings heading the wrong way, do not pick them up. Call the Florida Fish and Wildlife Conservation Commission so that trained people can help them.`]
  ]
},
R4: {
  flytrap4: [
    [1, `Plants like this are called carnivorous plants, which means "meat-eating" plants. There are hundreds of kinds around the world, but the Venus flytrap is one of the most famous because its trap moves so fast.`],
    [2, `Venus flytraps grow in wet, sunny places called bogs and pine savannas. Many of these wet lands have been drained to build roads and houses, so fewer places remain where the plants can live. In North Carolina, digging up a wild flytrap is a serious crime.`],
    [3, `The trap can snap shut in less than a second. Then its edges press together tightly, and the stiff teeth lock like the bars of a tiny cage so the insect cannot crawl out.`]
  ],
  burrow: [
    [1, `Gopher tortoises can live 40 to 60 years in the wild. They eat low-growing plants such as grasses, wild fruits and flowers, and they get most of the water they need from their food.`],
    [2, `A tortoise may dig several burrows in its lifetime. You can spot a burrow by its half-moon shaped opening and the fan of loose sand, called an apron, in front of it.`],
    [3, `Some of these animals depend on the burrows so much that they are hard to find anywhere else. The gopher frog was even named for the tortoise whose burrows it shares.`]
  ],
  ice4: [
    [1, `For example, if you drop a chunk of solid candle wax into a pot of melted wax, the solid chunk sinks. Most materials act like that. Frozen water does the opposite.`],
    [2, `You can see this for yourself. Fill a plastic cup to the very top with water and put it in the freezer. When the water freezes, the ice will bulge up above the rim of the cup.`],
    [3, `If ice sank instead of floating, lakes would fill with ice from the bottom up. In very cold places, many lakes might freeze solid, and the animals in them could not survive.`]
  ],
  swim4: [
    [2, `Even strong swimmers can get into trouble in rip currents, which are fast streams of water that pull away from the beach. Swimming lessons can teach students how to spot a rip current and how to swim parallel to the shore to escape one.`],
    [3, `Today, many children learn to swim only if their parents can pay for lessons or a family member teaches them. That means some children grow up near the water without ever learning how to be safe in it.`],
    [5, `Many adults say they wish they had learned to swim as children, because learning as a grown-up can feel scary and embarrassing.`]
  ],
  armadillo: [
    [1, `Armadillo lived near a tall live oak at the edge of the forest. Every morning he waved to the birds, and every evening he dug a fresh hole to sleep in, soft and cool.`],
    [2, `One night, Hawk swooped so close that Armadillo felt the wind from her wings. He dove into a hole just in time, but his heart pounded until morning. "I cannot live like this," he whispered.`],
    [4, `Armadillo thought about Turtle's words for a long time. He did not have a shell, and he could not grow one. But maybe, he thought, he could make one.`]
  ],
  pop: [
    [1, `The microwave oven, potato chips and sticky notes are all said to have started with surprises like this. Someone was trying to do one thing and ended up with something completely different.`],
    [3, `Frank ran to show his friends, and soon they all wanted to try one.`],
    [4, `The new treat was a hit. Some of the first Popsicles were sold at an amusement park in California called Neptune Beach, where crowds were hot and hungry.`]
  ],
  python4: [
    [1, `Much of the Everglades is a huge, shallow, slow-moving river of grass. Everglades National Park alone covers about 1.5 million acres.`],
    [2, `Pythons are very hard to spot. Their brown and tan pattern blends in with the grass and the mud, and they can stay still for hours. Scientists think there may be tens of thousands of pythons in South Florida, or even more.`],
    [3, `Pythons also compete with native hunters, such as bobcats and hawks, for the same food.`]
  ],
  volcano4: [
    [1, `The word volcano comes from Vulcan, the Roman god of fire. Around the world, there are about 1,350 volcanoes on land that could erupt again.`],
    [2, `Magma is extremely hot, often between about 1,300 and 2,200 degrees Fahrenheit.`],
    [4, `In 2018, Kilauea erupted for months. The lava destroyed hundreds of homes, but it also added more than 800 acres of new land where it flowed into the ocean.`]
  ],
  letter: [
    [3, `We also counted the bikes in the school bike rack every morning for one week. On most days there were fewer than 25 bikes, even though the rack has room for 60.`],
    [5, `Our principal, Mrs. Ortiz, told our class that she would love to see more students arriving on bikes, as long as they could get to school safely.`]
  ],
  garden4: [
    [2, `Other schools have already done this. At one school in our county, each grade plants a different crop, and the fifth graders sell extra herbs at a spring market to buy new seeds.`],
    [5, `A garden could also bring families together. Parents and grandparents who love to garden could come on weekends and share what they know.`]
  ],
  pelican: [
    [3, `Some days he flew back and forth so many times that his wings ached and the sun set before he could rest. Still, he did not give up.`],
    [7, `The other birds gathered around him. "How did you do it?" asked Heron. Pelican only smiled and dipped his new pouch back into the waves.`]
  ],
  iss: [
    [2, `The ISS moves at about 17,500 miles per hour. At that speed, you could cross the whole United States in about ten minutes.`],
    [3, `Astronauts even need special tricks to wash their hair. They use a shampoo that does not need rinsing, then dry their hair with a towel.`]
  ],
  heron4: [
    [2, `Grandpa had been watching birds on this creek for fifty years. He kept a notebook of every bird he saw, with the date and the weather, in tiny slanted handwriting.`],
    [6, `I wanted to whisper, "Grandpa, look!" But I didn't. I knew that if I made a sound, the moment would end.`]
  ],
  chess4: [
    [3, `Ravi started to notice things. When Asha won, the other kids clapped for her. When he won, they barely looked up anymore.`]
  ],
  bolt: [
    [3, `Lightning is also very hot. A bolt can heat the air around it to about 50,000 degrees Fahrenheit, which is hotter than the surface of the sun.`]
  ]
},
R5: {
  water5: [
    [1, `Earth has a huge amount of water, but about 97 percent of it is salty ocean water. Only a small part is fresh water that people can drink, and much of that is frozen in ice caps and glaciers.`],
    [2, `The sun's energy powers the whole cycle. On a hot day, you can see evaporation at work when a puddle on the sidewalk slowly shrinks and then disappears.`],
    [3, `You can see condensation at home, too. On a hot day, drops of water form on the outside of a cold glass of lemonade. They come from water vapor in the air that cools when it touches the glass.`],
    [4, `In Florida, most precipitation falls as rain, especially during summer afternoon thunderstorms.`]
  ],
  cacao: [
    [1, `People have enjoyed cacao for thousands of years. Long ago, the Maya and Aztec peoples of Mexico and Central America made a bitter, spicy chocolate drink. Cacao beans were so valuable that the Aztecs even used them as money.`],
    [2, `Cacao trees are picky. They need warm temperatures all year, plenty of rain and some shade. Today, two countries in West Africa, Cote d'Ivoire and Ghana, grow more than half of the world's cacao.`],
    [4, `Chocolate liquor can also be pressed to separate it into two parts: a fat called cocoa butter and a dry cake that is ground into cocoa powder.`]
  ],
  mangrove: [
    [2, `Mangroves have special ways to deal with salt. Red mangroves keep much of the salt out at their roots. Black and white mangroves take in salty water and get rid of extra salt through their leaves, which can look sparkly with tiny salt crystals.`],
    [3, `Red mangrove seeds even sprout while they are still on the tree. The long, pencil-shaped seedlings drop into the water and can float for months before they take root on a new shore.`],
    [4, `Mangroves also store large amounts of carbon in their roots and in the mud below them, which helps slow climate change.`]
  ],
  brain5: [
    [2, `Scientists can watch this happen. Special scanners show which parts of the brain become active when a person reads, solves a math problem or listens to music.`],
    [3, `Learning to ride a bike is a good example. At first, you wobble and have to think about every move. After weeks of practice, you can ride while talking to a friend, because the pathway has become strong.`],
    [4, `This is why a wrong answer is not the end of learning. Figuring out why an answer was wrong can teach you more than getting it right on the first try.`]
  ],
  gardeners: [
    [2, `The next morning, Bo slept late. He spent the afternoon fishing in the stream and the evening telling stories at the village fire. "My seeds are working," he said, "so I may rest."`],
    [3, `Some of the villagers shook their heads at Hana. "The planting season is short," they warned. "You are wasting good days on stones and ditches." Hana only wiped her forehead and kept digging.`],
    [5, `Bo carried buckets of water up from the stream, but the stream was far away and his field was large. For every plant he saved, three more dried up.`]
  ],
  native5: [
    [2, `Lawns use a great deal of water. In many Florida homes, as much as half of all the water used goes to watering outdoors.`],
    [3, `Native plants can also save families time and money. They usually need less fertilizer and less mowing, and they are less likely to be harmed by local pests.`],
    [4, `Some neighborhoods even hold garden tours so that families can see how good a native yard can look.`]
  ],
  sleep5: [
    [2, `Scientists have also found that the brain moves through different stages of sleep several times each night. Most dreaming happens during one stage, called REM sleep.`],
    [3, `Not getting enough sleep can make it harder to pay attention, control your temper and make good choices. Even one short night can leave you cranky the next day.`]
  ],
  recess: [
    [2, `Recess is also where many of us learn how to be good friends. When a game falls apart because two kids disagree about the rules, they have to talk it out and find a way to keep playing.`],
    [3, `In some schools, recess has been cut short to make room for more test practice. But a tired, restless student does not learn more just because the student sits longer.`]
  ],
  kj: [
    [2, `In the town where her family lived, Black students could not attend school past the eighth grade, so her family moved so that she could keep learning. In college, a math professor saw her talent and created special classes just for her.`],
    [3, `In 1961, Johnson helped figure out the path for Alan Shepard, the first American to travel into space.`]
  ],
  aquifer: [
    [2, `The Floridan aquifer lies under all of Florida and parts of Georgia, Alabama and South Carolina.`],
    [3, `Florida also has many sinkholes. They form when water slowly dissolves the limestone underground until the ground above caves in. Sinkholes show how closely the land and the aquifer are connected.`]
  ],
  trophy: [
    [3, `She knelt down and looked closely at the lock. There were no scratches around it, and the little keyhole looked as shiny as ever.`],
    [7, `Zora remembered that the box had been about the size of the trophy, and that the girl had carried it carefully with both arms, the way you carry something you do not want to drop.`]
  ],
  trees: [
    [3, `Florida knows a lot about heavy rain. During summer thunderstorms, some neighborhoods see their streets turn into shallow rivers in just a few minutes.`],
    [4, `Trees can even help people feel calmer. Many people find that a walk down a shady street is more pleasant than a walk past a blazing parking lot.`]
  ]
}
};
