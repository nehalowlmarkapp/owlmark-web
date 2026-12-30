/* Grade 3 science, part 4: seven more investigation sets.

   WHY: a check on 2026-12-30 (Nehal: "review thoroughly practice questions and full-length practice questions for correct
   alignment, quality, and quantity") showed that Arkansas and Louisiana grade 3 tests repeat sets on the third test in a
   row. These seven add stories where the bank had the fewest: animals that live in groups (3-LS2-1), fossils (3-LS4-1), a
   change that helps animals in a changed habitat (3-LS4-4, the bank's first set on it), a pattern used to predict motion
   (3-PS2-2), balanced and unbalanced forces (3-PS2-1), a design against wind (3-ESS3-1) and climates around the
   world (3-ESS2-2). Format as in s3c.js.

   Written for third graders: short sentences, everyday words, small numbers. Every storyline, table and question is
   Owlmark's own. The children, the towns and all test results are made up for practice. No state or vendor question was
   copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-30):
   - National Park Service, Gates of the Arctic, "Circle Defense" (muskoxen run together when danger is near; against a pack
     of wolves they form a tight circle, all facing outward; calves press next to their mothers or huddle inside the circle;
     a muskox away from the herd is much easier to kill) https://www.nps.gov/gaar/learn/nature/muskox-circle-defense.htm
   - National Park Service, Mammoth Cave, "Fossils" (the limestone formed at the bottom of a shallow saltwater sea; it holds
     corals, crinoids, brachiopods and sharks; the bedrock is about 300 to 325 million years old)
     https://www.nps.gov/maca/learn/nature/fossils.htm
     and "The Ghosts of Ancient Sharks at Mammoth Cave National Park" (at least 37 kinds of sharks; shark skeletons are made
     of cartilage, which rarely becomes a fossil, so teeth and spines are found most)
     https://www.nps.gov/articles/000/the-ghosts-of-ancient-sharks-at-mammoth-cave-national-park.htm
   - Wyoming Game and Fish Department, "Wildlife crossings" (underpasses and overpasses together with fencing cut crashes by
     80 to 90 percent; animals use them to reach their seasonal ranges)
     https://wgfd.wyo.gov/wyoming-wildlife/movement-matters/wildlife-crossings
   - Science Buddies, "Bouncy Balls" (a real ball cannot bounce back up to the height it was dropped from)
     https://www.sciencebuddies.org/science-fair-projects/project-ideas/Phys_p071/physics/bouncy-balls
   - FEMA, "Mitigation for Homeowners" ("Consider fastening the roof to the walls with hurricane straps")
     https://www.fema.gov/print/pdf/node/664861
   - NOAA JetStream, "Climate Zones" (tropical climates near the equator are warm in every month with much rain; dry climates
     get little rain; polar climates are cold, with the warmest month below 50 °F)
     https://www.noaa.gov/jetstream/global/climate-zones */
{
const P = 'ps', L = 'ls', E = 'es', B = window.OWL_BANK.S3;
const base = (id, cat, code, psg) => ({ id, cat, psg, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code } });
const mc = (id, cat, code, psg, stem, choices, why) => ({ ...base(id, cat, code, psg), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, cat, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const drag = (id, cat, code, psg, stem, tiles, bins, answer, why) => ({ ...base(id, cat, code, psg), type: 'drag', stem, tiles, bins, answer, why, diff: 2 });
const write = (id, cat, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write two or three sentences.', diff: 3 });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const GR = '3-LS2-1', FO = '3-LS4-1', CH = '3-LS4-4', PT = '3-PS2-2', FC = '3-PS2-1', HZ = '3-ESS3-1', CL = '3-ESS2-2';

Object.assign(B.passages, {
  g3musk: { title: 'The Muskox Circle', paras: [
    'Muskoxen are big, shaggy animals. They live in the far north, where it is very cold. They stay together in a herd. Wolves hunt them there.',
    'When a pack of wolves comes near, the adult muskoxen do not run off one by one. They stand close together in a tight circle and face out. The young ones, called calves, squeeze inside the circle or press close to their mothers.',
    'A class plays a tag game to find out why this helps. Two students are calves, six are adults and four are wolves. The wolves try to tag the calves for one minute. The class plays five rounds of each way. The table shows what happened.'],
    fig: tbl(['How the herd stood', 'Rounds played', 'Calves tagged (out of 10)'], [['The calves stood alone', '5', '10'], ['The adults stood in one line in front of the calves', '5', '6'], ['The adults stood in a circle around the calves', '5', '1']], 'The muskox tag game') },
  g3shark: { title: 'Sharks in a Cave', paras: [
    'Mammoth Cave is a huge cave in Kentucky. It is hundreds of miles from the ocean. But a visitor with a lamp can see something strange in the rock walls: a shark tooth!',
    'Scientists have found fossils of many living things in the rock of this cave. A fossil is what is left of something that lived long ago, or a mark that it made. These fossils are more than 300 million years old.',
    'A class makes a table. For each fossil, the students look up where animals like it live today.'],
    fig: tbl(['Fossil in the cave rock', 'What kind of animal it was', 'Where animals like it live today'], [['Tooth', 'Shark', 'In the ocean'], ['Coral', 'Tiny animals that build a hard home', 'In the ocean'], ['Stem and arms', 'Sea lily, an animal that looks like a flower', 'In the ocean'], ['Two-part shell', 'Lamp shell', 'In the ocean']], 'Fossils in the rock of Mammoth Cave') },
  g3cross: { title: 'A Safe Way Across', paras: [
    'Every fall, the deer near Elk Ridge walk down from the mountains to a warm valley. Every spring, they walk back. Then a wide new road was built between the mountains and the valley. Many deer were hit by cars.',
    'The town had an idea. Workers built a bridge over the road just for animals. They covered it with soil, grass and small trees. They also put a tall fence along both sides of the road. The fence leads the deer to the bridge.',
    'Helpers counted the deer for four years. A camera on the bridge took pictures of the animals that walked across. The table shows the counts.'],
    fig: tbl(['Year', 'Animal bridge and fence?', 'Deer hit by cars', 'Deer that used the bridge'], [['1', 'No', '40', '0'], ['2', 'No', '42', '0'], ['3', 'Yes', '12', '310'], ['4', 'Yes', '6', '520']], 'Deer at the Elk Ridge road') },
  g3bounce: { title: 'How High Will It Bounce?', paras: [
    'Theo drops a rubber ball on the gym floor. It bounces up, but not as high as his hand. He wants to know if he can tell how high it will bounce before he drops it.',
    'Theo and Rosa tape a tall ruler to the wall. Theo holds the ball next to the ruler and lets go. He does not push it. Rosa watches how high the ball gets on its first bounce. They drop it from each height three times and get the same number each time.',
    'The table shows their results. They have not tried 160 centimeters yet.'],
    fig: tbl(['Drop height', 'Height of the first bounce'], [['40 centimeters', '20 centimeters'], ['80 centimeters', '40 centimeters'], ['120 centimeters', '60 centimeters'], ['160 centimeters', '?']], 'One rubber ball on the gym floor') },
  g3cart: { title: 'Two Cups, One Cart', paras: [
    'A class puts a toy cart in the middle of a table. One string goes from the cart to the left, and one goes to the right. Each string hangs over the edge of the table. A paper cup hangs from each string.',
    'The students put metal washers in the cups. The washers are all the same. More washers in a cup make a stronger pull on the cart. One student holds the cart still while the cups are filled. Then she lets go, and the class watches.',
    'The table shows four tests.'],
    fig: tbl(['Test', 'Washers in the left cup', 'Washers in the right cup', 'What the cart does'], [['1', '0', '0', 'Stays still'], ['2', '4', '4', 'Stays still'], ['3', '4', '6', 'Rolls slowly to the right'], ['4', '4', '12', 'Rolls fast to the right']], 'The cart with a cup on each side') },
  g3roof: { title: 'Keep the Roof On', paras: [
    'A hurricane is a storm with very strong wind. The wind can lift the roof off a house. When the roof is gone, rain pours in. Builders can use metal straps to tie the roof to the walls.',
    'A class builds three model houses. The walls and roofs are made of the same cardboard. Only one thing is different: how the roof is joined to the walls. The students set each house 1 meter from a fan. They turn the fan to low, then to medium, then to high.',
    'The table shows what happened to each roof.'],
    fig: tbl(['How the roof is joined', 'Low wind', 'Medium wind', 'High wind'], [['The roof just sits on the walls', 'Roof blows off', 'Roof blows off', 'Roof blows off'], ['One strap on each of 2 corners', 'Roof stays on', 'Roof blows off', 'Roof blows off'], ['One strap on each of 4 corners', 'Roof stays on', 'Roof stays on', 'Roof stays on']], 'Three model houses in front of a fan') },
  g3pals: { title: 'Three Pen Pals', paras: [
    'Mr. Lee\'s class writes letters to three pen pals in other parts of the world. Each pen pal keeps weather records.',
    'Ana lives near the equator, by a rain forest. Omar lives in a desert. Kari lives very far north, close to the Arctic Ocean. The class asks each one, "How warm is a usual afternoon where you live? How much does it rain or snow in a whole year?"',
    'The climate of a place is its usual weather, year after year. The table shows what the pen pals wrote.'],
    fig: tbl(['Pen pal', 'Usual January afternoon', 'Usual July afternoon', 'Rain and snow in a year'], [['Ana, near the equator', '88 °F', '87 °F', '90 inches'], ['Omar, in the desert', '66 °F', '105 °F', '6 inches'], ['Kari, in the far north', '−5 °F', '46 °F', '9 inches']], 'What the pen pals wrote') }
});

const NEW = [
  // ===== The Muskox Circle (3-LS2-1) =====
  mc('s3-0204', L, GR, 'g3musk', 'Which way of standing kept the calves the safest?', ['The adults stood in a circle around the calves.', 'The adults stood in one line in front of the calves.', 'The calves stood alone, away from the adults.', 'All of the ways were just as safe.'],
    'Step 1: Look at the last column of the table. Which number means the calves were safest?\nStep 2: The numbers are 10, 6 and 1. The smallest number means the fewest calves were tagged.\nStep 3: With the circle, only 1 calf out of 10 was tagged. So the circle kept the calves the safest.\nWhy: In a circle, there is an adult on every side.'),
  mc('s3-0205', L, GR, 'g3musk', 'Why did the line work less well than the circle?', ['Wolves could run around the ends of the line.', 'The adults in the line were not as strong.', 'There were more wolves in those rounds.', 'The calves ran away from the line.'],
    'Step 1: Picture a line of adults with the calves behind it. Is there an open side?\nStep 2: Yes. A line guards only the front. The wolves can go around the ends and come from behind.\nStep 3: A circle has no open side. So the line worked less well, because wolves could run around the ends of the line.\nWhy: The number of wolves and adults was the same each time. Only the way they stood was different.'),
  drop('s3-0206', L, GR, 'g3musk', 'Complete the sentences.', 'When wolves come near, adult muskoxen stand in a {0} and face {1}. The calves stay {2}.',
    [['line', 'circle', 'row'], ['in', 'out'], ['far away', 'on the outside', 'on the inside']], ['circle', 'out', 'on the inside'],
    'Step 1: Read the second paragraph again.\nStep 2: The adults make a tight circle, and they face out, toward the wolves.\nStep 3: The calves squeeze inside the circle.\nWhy: The adults\' heads and horns point at the danger, and the young ones are behind them.'),
  multi('s3-0207', L, GR, 'g3musk', 'Select the TWO things that the class kept the same in all of its rounds.', ['How the adults stood', 'The number of wolves', 'The number of calves that were tagged', 'How long each round lasted', 'The place where the calves stood'], [1, 3],
    'Step 1: Read the last paragraph. What does it say about every round?\nStep 2: Every round had four wolves and lasted one minute.\nStep 3: So the number of wolves and how long each round lasted were the same. The way the herd stood was changed on purpose.\nWhy: When only one thing changes, you can tell what made the difference.'),
  mc('s3-0208', L, GR, 'g3musk', 'One muskox leaves the herd and walks off alone. What will most likely happen if wolves find it?', ['It will be easier for the wolves to catch.', 'It will be safer, because it is hard to see.', 'It will make a circle by itself.', 'It will be just as safe as before.'],
    'Step 1: Which row of the table is most like an animal that is alone?\nStep 2: The first row. The calves that stood alone were tagged every time: 10 out of 10.\nStep 3: So a muskox that is alone will be easier for the wolves to catch.\nWhy: A group can guard all of its sides. One animal cannot.'),
  write('s3-0209', L, GR, 'g3musk', 'How does living in a herd help muskoxen stay alive? Use the results of the game.',
    ['What do the adults do when wolves come?', 'What happened to calves that stood alone?', 'What happened to calves inside the circle?'],
    ['Says that the herd makes a circle (or protects the calves)', 'Uses the number for calves alone: 10 out of 10 were tagged', 'Uses the number for the circle: only 1 out of 10 was tagged'],
    'One good answer: The adults make a circle around the calves when wolves come. In the game, all 10 calves that stood alone were tagged. Only 1 out of 10 was tagged when the adults made a circle. So a herd keeps its members safer.\n\nWhy: Some animals form groups because the group helps them stay alive.'),
  // ===== Sharks in a Cave (3-LS4-1) =====
  mc('s3-0210', L, FO, 'g3shark', 'What was this place in Kentucky like when these animals were alive?', ['It was covered by a sea.', 'It was a dry desert.', 'It was a thick forest.', 'It was a cave, just as it is now.'],
    'Step 1: Look at the last column of the table. What is the same in every row?\nStep 2: Animals like these all live in the ocean today.\nStep 3: So when they were alive, this place was covered by a sea.\nWhy: Fossils tell us about the place where an animal lived, not only about the animal.'),
  mc('s3-0211', L, FO, 'g3shark', 'Which question can these fossils help to answer?', ['Which animals lived here long ago?', 'What sounds did the sharks make?', 'How many people visit the cave?', 'What color were the corals?'],
    'Step 1: What does a fossil keep: a shape, a sound or a color?\nStep 2: These fossils keep shapes, such as a tooth, a shell or a stem.\nStep 3: The shapes show which animals lived here long ago. They do not keep sounds or show real colors.\nWhy: Scientists ask questions that their evidence can answer.'),
  drag('s3-0212', L, FO, 'g3shark', 'Is each sentence something you can see in the cave or an idea about the past? Drag each one to the right box.', ['There is a tooth in the rock.', 'A sea once covered this land.', 'The shell has two parts.', 'Sharks swam here long ago.'], ['You can see it', 'It is an idea about the past'], [0, 1, 0, 1],
    'Step 1: For each sentence, ask, "Could I point to this in the cave today?"\nStep 2: You can point to a tooth and to a shell with two parts.\nStep 3: Nobody can see the old sea or the live sharks. Those are ideas about the past that the fossils support.\nWhy: Scientists see evidence first. Then they use it to work out what happened.'),
  multi('s3-0213', L, FO, 'g3shark', 'Select the TWO facts that best support the idea that a sea once covered this land.', ['The cave is very long.', 'Coral is found in the rock, and coral lives in the ocean.', 'Visitors need a lamp in the cave.', 'The cave is in Kentucky.', 'Shark teeth are found in the rock, and sharks live in the ocean.'], [1, 4],
    'Step 1: Look for facts that link the rock to the ocean.\nStep 2: Coral lives in the ocean, and coral is in the rock. Sharks live in the ocean, and shark teeth are in the rock.\nStep 3: The other facts are true, but they do not tell about a sea.\nWhy: The more fossils point to the same idea, the stronger the idea is.'),
  mc('s3-0214', L, FO, 'g3shark', 'A shark\'s skeleton is made of soft cartilage, like the tip of your nose. Scientists find many shark teeth but very few skeletons. Why?', ['Hard parts last longer than soft parts.', 'These sharks had no skeletons at all.', 'Teeth are bigger than skeletons.', 'Other animals carried the teeth into the cave.'],
    'Step 1: Which is harder, a tooth or the tip of your nose?\nStep 2: A tooth. Soft parts are eaten or rot soon after an animal dies.\nStep 3: Hard parts last longer than soft parts, so they have more time to be buried and turn into fossils.\nWhy: That is why most fossils are teeth, shells and bones.'),
  write('s3-0215', L, FO, 'g3shark', 'A friend says, "Kentucky is far from the ocean, so there was never a sea there." What would you tell your friend? Use the table.',
    ['What fossils are in the cave rock?', 'Where do animals like them live today?', 'What does that tell about the land long ago?'],
    ['Names at least one fossil from the table (such as a shark tooth or coral)', 'Says that animals like it live in the ocean today', 'Says that this land was once covered by a sea'],
    'One good answer: There are shark teeth and coral in the rock of Mammoth Cave. Sharks and corals live in the ocean today. So the land in Kentucky was covered by a sea long ago, even though it is dry now.\n\nWhy: Places on Earth can change a lot over a very long time.'),
  // ===== A Safe Way Across (3-LS4-4) =====
  mc('s3-0216', L, CH, 'g3cross', 'What problem did the new road make for the deer?', ['It cut across the path between their two homes.', 'It took away all of the grass in the valley.', 'It made the mountains colder in winter.', 'It brought more wolves to the valley.'],
    'Step 1: Read the first paragraph. Where do the deer go each fall and spring?\nStep 2: They walk between the mountains and the valley.\nStep 3: The road was built between those two places. So it cut across the path between their two homes, and many deer were hit.\nWhy: When people change a place, the animals that live there can have trouble.'),
  mc('s3-0217', L, CH, 'g3cross', 'Which numbers show best that the plan worked?', ['Deer hit by cars went from 42 to 6.', 'The helpers counted for four years.', 'Deer hit by cars went from 40 to 42.', 'The bridge was used 0 times in Year 1.'],
    'Step 1: What did the town want to change?\nStep 2: The town wanted fewer deer to be hit by cars.\nStep 3: In Year 2, before the bridge, 42 deer were hit. In Year 4, after the bridge, only 6 were hit. That shows that the plan worked.\nWhy: To see if a plan works, compare the numbers from before with the numbers from after.'),
  drop('s3-0218', L, CH, 'g3cross', 'Complete the sentences.', 'From Year 3 to Year 4, the number of deer that used the bridge went {0} by {1}. The number of deer hit by cars went {2}.',
    [['up', 'down'], ['110', '210', '310'], ['up', 'down']], ['up', '210', 'down'],
    'Step 1: Look at the rows for Year 3 and Year 4.\nStep 2: The bridge count went from 310 to 520. 520 − 310 = 210, so it went up by 210.\nStep 3: The number of deer hit went from 12 to 6, so it went down.\nWhy: It takes time for animals to learn about a new path. Each year more deer found the bridge.'),
  multi('s3-0219', L, CH, 'g3cross', 'Select the TWO parts of the plan that help deer to find the bridge and walk on it.', ['Soil, grass and small trees on the bridge', 'The camera that takes pictures', 'A tall fence that leads to the bridge', 'The wide new road', 'The helpers who count the deer'], [0, 2],
    'Step 1: Read the second paragraph. What does each part do for the deer?\nStep 2: The fence keeps the deer off the road and leads them to the bridge.\nStep 3: Soil, grass and trees make the bridge look like the land the deer know. The camera and the helpers only count.\nWhy: A good plan fits what the animals need and know.'),
  mc('s3-0220', L, CH, 'g3cross', 'A town leader asks, "Did the bridge fix the problem all the way?" Which answer fits the table?', ['No. It helped a lot, but 6 deer were still hit in Year 4.', 'Yes. No deer were hit after it was built.', 'No. More deer were hit after it was built.', 'We cannot tell, because no one counted the deer.'],
    'Step 1: Find the number of deer that were hit in Year 4.\nStep 2: It is 6. That is far less than 42, but it is not 0.\nStep 3: So the bridge helped a lot, but 6 deer were still hit in Year 4.\nWhy: A good solution can make a problem much smaller without ending it.'),
  write('s3-0221', L, CH, 'g3cross', 'Another town has the same problem. Should it build an animal bridge with a fence? Use numbers from the table.',
    ['How many deer were hit before the bridge?', 'How many were hit after it?', 'Did the deer use it?'],
    ['Says yes (or gives a clear choice)', 'Compares deer hit before (40 or 42) and after (12 or 6)', 'Says that many deer used the bridge (310 or 520)'],
    'One good answer: Yes, the town should build one. At Elk Ridge, 42 deer were hit the year before the bridge, and only 6 were hit in Year 4. The deer really used it: the camera counted 520 of them that year.\n\nWhy: Results from one town are evidence that can help another town choose.'),
  // ===== How High Will It Bounce? (3-PS2-2) =====
  mc('s3-0222', P, PT, 'g3bounce', 'What pattern do you see in the table?', ['The ball bounces half as high as it was dropped.', 'The ball always bounces 20 centimeters high.', 'The ball bounces as high as it was dropped.', 'The ball bounces lower when it is dropped from higher up.'],
    'Step 1: Look at one row at a time. Compare the two numbers.\nStep 2: 20 is half of 40. 40 is half of 80. 60 is half of 120.\nStep 3: It is the same in every row: the ball bounces half as high as it was dropped.\nWhy: A pattern is something that happens the same way again and again.'),
  mc('s3-0223', P, PT, 'g3bounce', 'Theo will drop the ball from 160 centimeters. How high will it most likely bounce?', ['80 centimeters', '160 centimeters', '60 centimeters', '100 centimeters'],
    'Step 1: Use the pattern in the first three rows.\nStep 2: Each time, the ball bounced half as high as it was dropped.\nStep 3: Half of 160 is 80. So it will most likely bounce 80 centimeters high.\nWhy: When a motion has a pattern, you can use it to tell what will happen next.'),
  drop('s3-0224', P, PT, 'g3bounce', 'Complete the sentences.', 'When the drop height goes up by 40 centimeters, the bounce goes up by {0} centimeters. To get a bounce of 50 centimeters, Theo should drop the ball from {1} centimeters.',
    [['20', '40', '60'], ['25', '50', '100']], ['20', '100'],
    'Step 1: Look down the table from row to row. How much does each column change?\nStep 2: The drop goes 40, 80, 120. The bounce goes 20, 40, 60. So the bounce goes up by 20 each time.\nStep 3: The bounce is half of the drop. 50 is half of 100, so he should drop the ball from 100 centimeters.\nWhy: A pattern works in both directions: from the drop to the bounce, and back.'),
  multi('s3-0225', P, PT, 'g3bounce', 'Select the TWO things Theo and Rosa did to make the test fair.', ['They used the same ball and the same floor.', 'They guessed the height of each bounce.', 'They pushed the ball harder each time.', 'They dropped it from each height three times.', 'They changed the ball for each height.'], [0, 3],
    'Step 1: Read the second paragraph and the title of the table.\nStep 2: They used one rubber ball on one gym floor. They let go without a push.\nStep 3: They also dropped the ball from each height three times, to be sure of the number.\nWhy: If the ball or the push changed, they could not tell what the drop height does.'),
  mc('s3-0226', P, PT, 'g3bounce', 'Rosa drops the same ball from 80 centimeters onto a soft mat. It bounces only 10 centimeters. What does this show?', ['The pattern for the gym floor does not work on the mat.', 'The ball has lost its bounce for good.', 'The ruler on the wall must be broken.', 'The ball was dropped from the wrong height.'],
    'Step 1: What did the ball do from 80 centimeters on the gym floor?\nStep 2: It bounced 40 centimeters. On the mat it bounced only 10.\nStep 3: The ball and the height were the same. Only the floor was different. So the pattern for the gym floor does not work on the mat.\nWhy: A pattern is good for telling what comes next only when the other things stay the same.'),
  write('s3-0227', P, PT, 'g3bounce', 'Theo wants the ball to bounce 45 centimeters high on the gym floor. From what height should he drop it? Explain how you know.',
    ['What is the pattern in the table?', 'What number is 45 half of?', 'Does your answer fit between two rows of the table?'],
    ['Gives 90 centimeters', 'Tells the pattern: the bounce is half of the drop height', 'Uses a row from the table (such as 80 and 40)'],
    'One good answer: Theo should drop the ball from 90 centimeters. In the table, the bounce is always half of the drop, like 40 centimeters from 80. 45 is half of 90, so 90 will work.\n\nWhy: You can use a pattern to plan a motion, not only to describe it.'),
  // ===== Two Cups, One Cart (3-PS2-1) =====
  mc('s3-0228', P, FC, 'g3cart', 'Why did the cart stay still in Test 2?', ['The pulls on both sides were the same.', 'There was nothing pulling on the cart.', 'The cart was too heavy to move.', 'The strings were too short.'],
    'Step 1: Find Test 2 in the table. How many washers were in each cup?\nStep 2: There were 4 on the left and 4 on the right.\nStep 3: The pull to the left was as strong as the pull to the right. The pulls on both sides were the same, so the cart stayed still.\nWhy: Equal pulls in opposite directions are called balanced forces.'),
  mc('s3-0229', P, FC, 'g3cart', 'Look at Test 3 and Test 4. What made the cart go faster in Test 4?', ['A bigger difference between the two pulls', 'More washers in the left cup', 'A cart that was lighter than the one in Test 3', 'A longer table'],
    'Step 1: Compare the washers in the two tests. Which cup changed?\nStep 2: The left cup had 4 both times. The right cup went from 6 to 12.\nStep 3: In Test 3 the right side had 2 more washers. In Test 4 it had 8 more. A bigger difference between the two pulls made the cart go faster.\nWhy: The more one pull beats the other, the more the motion changes.'),
  drag('s3-0230', P, FC, 'g3cart', 'What will the cart do? Drag each test to the right box.', ['5 left, 5 right', '9 left, 3 right', '2 left, 7 right', '10 left, 10 right'], ['Rolls left', 'Stays still', 'Rolls right'], [1, 0, 2, 1],
    'Step 1: For each test, find the side with more washers.\nStep 2: 5 and 5 are equal, and 10 and 10 are equal. The cart stays still.\nStep 3: 9 is more than 3, so the cart rolls left. 7 is more than 2, so the cart rolls right.\nWhy: An object at rest moves toward the stronger pull.'),
  multi('s3-0231', P, FC, 'g3cart', 'In Test 3 the cart rolls slowly to the right. Select the TWO changes that would make it stay still.', ['Add 2 washers to the left cup.', 'Add 2 washers to the right cup.', 'Take 2 washers out of the right cup.', 'Take 2 washers out of the left cup.', 'Add 2 washers to each cup.'], [0, 2],
    'Step 1: Test 3 has 4 washers on the left and 6 on the right. What would make the sides equal?\nStep 2: Add 2 to the left: 6 and 6. Take 2 from the right: 4 and 4.\nStep 3: Adding 2 to each cup gives 6 and 8, and the right side is still stronger.\nWhy: The cart stays still when the two pulls are the same, not when the pulls are small.'),
  mc('s3-0232', P, FC, 'g3cart', 'A student says, "In Test 2 there were no forces on the cart, because it did not move." What is wrong with this idea?', ['Two forces pulled on it, but they were equal.', 'The cart did move in Test 2.', 'Only one force pulled on it.', 'Washers cannot make a force.'],
    'Step 1: What was in the cups in Test 2?\nStep 2: There were 4 washers in each cup, and each cup pulled on the cart.\nStep 3: So two forces pulled on it, but they were equal. That is why it did not move.\nWhy: An object can be still even while things push and pull on it.'),
  write('s3-0233', P, FC, 'g3cart', 'The class wants the cart to roll fast to the left. How many washers could go in each cup? Explain your plan with the results in the table.',
    ['Which cup needs more washers?', 'Which test shows a fast cart?', 'How big was the difference in that test?'],
    ['Puts many more washers in the left cup than in the right cup', 'Uses Test 4 (4 and 12 made the cart roll fast)', 'Says that the cart moves toward the stronger pull'],
    'One good answer: Put 12 washers in the left cup and 4 in the right cup. In Test 4, 12 washers on the right and 4 on the left made the cart roll fast to the right. If we trade the cups, the stronger pull is on the left, so the cart will roll fast to the left.\n\nWhy: The side with the stronger pull sets the direction, and a big difference makes it fast.'),
  // ===== Keep the Roof On (3-ESS3-1) =====
  mc('s3-0234', E, HZ, 'g3roof', 'Which roof stayed on in all of the winds?', ['The roof with straps on 4 corners', 'The roof with straps on 2 corners', 'The roof that just sat on the walls', 'None of the roofs'],
    'Step 1: Read across each row. Look for a row that says "stays on" three times.\nStep 2: The first roof blew off every time. The second stayed on only in low wind.\nStep 3: The last row says "Roof stays on" for low, medium and high. So it is the roof with straps on 4 corners.\nWhy: The best design is the one that still works in the strongest test.'),
  mc('s3-0235', E, HZ, 'g3roof', 'Why did the class use the same cardboard for all three houses?', ['So that only the straps could make a difference', 'So that the houses would look nice', 'So that the fan would blow harder', 'So that every roof would blow off at the same time'],
    'Step 1: What did the class want to find out?\nStep 2: The class wanted to know how the way a roof is joined changes what the wind does.\nStep 3: If one house had thicker cardboard, that could be the reason it did better. With the same cardboard, only the straps could make a difference.\nWhy: In a fair test, just one thing is different.'),
  drop('s3-0236', E, HZ, 'g3roof', 'Complete the sentences.', 'In medium wind, the roof with straps on 2 corners {0}. The roof with straps on 4 corners {1}. More straps made the house {2}.',
    [['stayed on', 'blew off'], ['stayed on', 'blew off'], ['weaker in the wind', 'stronger in the wind']], ['blew off', 'stayed on', 'stronger in the wind'],
    'Step 1: Find the column "Medium wind" and read down.\nStep 2: The roof with straps on 2 corners blew off. The one with straps on 4 corners stayed on.\nStep 3: So more straps made the house stronger in the wind.\nWhy: Each strap holds a part of the roof down, so the wind must lift against all of them.'),
  multi('s3-0237', E, HZ, 'g3roof', 'Select the TWO things in the model that stand for something in a real storm.', ['The fan stands for the strong wind.', 'The low wind stands for the rain.', 'The cardboard house stands for a real house.', 'The students stand for the hurricane.', 'The tape measure stands for the straps.'], [0, 2],
    'Step 1: What makes the wind in this test? What is being blown?\nStep 2: The fan makes the wind, so it stands for the strong wind of a storm.\nStep 3: The cardboard house stands for a real house.\nWhy: A model lets people test an idea safely, before a real storm comes.'),
  mc('s3-0238', E, HZ, 'g3roof', 'Can the class be sure that a real roof with four straps will stay on in every hurricane?', ['No. A fan and a cardboard house are much smaller than a real storm and a real house.', 'Yes. The model roof stayed on, so every real roof will.', 'No. The class saw that a roof with more straps blows off faster, so real houses should not have any.', 'Yes. Real hurricanes are weaker than a fan.'],
    'Step 1: How is the model different from the real thing?\nStep 2: A fan is much weaker than a hurricane, and a real roof is big and heavy.\nStep 3: The test shows that straps help. It does not show what every real storm will do. So the class cannot be sure.\nWhy: A model is useful, but it is never the same as the real thing.'),
  write('s3-0239', E, HZ, 'g3roof', 'A family lives where hurricanes come. The roof of their house has no straps. What should they do? Use the test results.',
    ['What happened to the model roof with no straps?', 'What happened with straps on 4 corners?', 'Why does it matter if the roof stays on?'],
    ['Says to add straps that tie the roof to the walls (at every corner)', 'Uses the results: no straps, the roof blew off even in low wind; 4 straps, it stayed on in high wind', 'Tells why it helps (rain stays out, or people and things stay safer)'],
    'One good answer: The family should add straps that tie the roof to the walls. In the test, the roof with no straps blew off even in low wind. The roof with straps on 4 corners stayed on in high wind. If the roof stays on, the rain stays out of the house.\n\nWhy: People cannot stop a hurricane, but a good design can make it do less harm.'),
  // ===== Three Pen Pals (3-ESS2-2) =====
  mc('s3-0240', E, CL, 'g3pals', 'Whose weather is almost the same in January and in July?', ['Ana\'s', 'Omar\'s', 'Kari\'s', 'No one\'s'],
    'Step 1: In each row, compare the January number with the July number.\nStep 2: Ana: 88 and 87. Omar: 66 and 105. Kari: −5 and 46.\nStep 3: Ana\'s two numbers are only 1 degree apart. So Ana\'s weather is almost the same.\nWhy: Places near the equator are warm all year.'),
  mc('s3-0241', E, CL, 'g3pals', 'Kari gets only a little more rain and snow than Omar. Why is her home not like his desert?', ['It is much colder where Kari lives.', 'It rains every day where Kari lives.', 'It is warmer where Kari lives.', 'There is no weather where Kari lives.'],
    'Step 1: Compare Kari and Omar in the table. Which numbers are close, and which are far apart?\nStep 2: The rain and snow are close: 9 inches and 6 inches. The temperatures are far apart: −5 °F and 66 °F in January.\nStep 3: So the big difference is that it is much colder where Kari lives.\nWhy: Climate has more than one part. You need both the temperature and the rain or snow.'),
  drag('s3-0242', E, CL, 'g3pals', 'Drag each sentence to the pen pal who most likely wrote it.', ['I wear sandals and carry an umbrella all year.', 'Summer days are very hot, and it almost never rains.', 'Even in July I need a jacket.'], ['Ana', 'Omar', 'Kari'], [0, 1, 2],
    'Step 1: For each sentence, look for clues about warm or cold and wet or dry.\nStep 2: Warm and wet all year fits Ana: 88 °F, 87 °F and 90 inches.\nStep 3: Very hot and dry fits Omar: 105 °F and 6 inches. A jacket in July fits Kari: only 46 °F.\nWhy: The climate of a place tells you what people need there.'),
  multi('s3-0243', E, CL, 'g3pals', 'The class packs a box for a trip to visit Omar in July. Select the TWO things that the travelers will need most.', ['Snow boots', 'A sun hat', 'A thick umbrella', 'Plenty of water', 'Warm gloves'], [1, 3],
    'Step 1: Find Omar\'s July number and his rain number.\nStep 2: A usual July afternoon is 105 °F, and only 6 inches of rain fall in a whole year.\nStep 3: It will be very hot and dry. The travelers need a sun hat and plenty of water.\nWhy: People use what they know about a climate to plan.'),
  mc('s3-0244', E, CL, 'g3pals', 'One January day it is 75 °F where Omar lives. Did his climate change?', ['No. One warm day is weather, not climate.', 'Yes. One warm day changes the climate.', 'No. January is always 75 °F there.', 'Yes. The desert is now a rain forest.'],
    'Step 1: What does the word "climate" mean? Read the last paragraph.\nStep 2: Climate is the usual weather, year after year.\nStep 3: One day can be warmer than usual. That is weather. So the climate did not change.\nWhy: It takes many years of records to describe a climate.'),
  write('s3-0245', E, CL, 'g3pals', 'A new pen pal writes, "It is hot and rainy here in January and in July." Whose home is this place most like? Use the table to explain.',
    ['Which pen pal has warm weather in both months?', 'How much rain falls there?', 'Why are the other two not a match?'],
    ['Says that it is most like Ana\'s home', 'Uses the temperatures: 88 °F in January and 87 °F in July', 'Uses the rain: 90 inches in a year (or says why Omar and Kari do not match)'],
    'One good answer: The new pen pal\'s home is most like Ana\'s. At Ana\'s home it is 88 °F in January and 87 °F in July, so it is hot in both months. It also gets 90 inches of rain. Omar\'s home is dry, and Kari\'s home is cold.\n\nWhy: Places in the same part of the world often have the same kind of climate.')
];
for (const it of NEW) B.items.push(it);
}
