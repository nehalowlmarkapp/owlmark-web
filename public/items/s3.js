/* Grade 3 science, part 1 (bank S3): forces, patterns of motion, magnets and static electricity, life cycles, and
   animals that live in groups. Part 2 (s3b.js) has traits, fossils, survival, weather and climate.

   COVERAGE: the grade 3 performance expectations of the Next Generation Science Standards (nextgenscience.org,
   "Third Grade" standards PDF, read 2026-12-23): 3-PS2-1, 3-PS2-2, 3-PS2-3, 3-PS2-4, 3-LS1-1, 3-LS2-1 in this file.
   Twenty states and the District of Columbia use these standards, and most other states use standards built on the
   same framework. Every question, storyline and data table is Owlmark's own. Investigation data are made up for
   practice. The pendulum times follow the real pattern for pendulums of those lengths.

   FACTS WERE CHECKED AGAINST (read 2026-12-23):
   - NASA Glenn Research Center, Newton's laws of motion (an object changes its motion only when forces are unbalanced)
   - NASA Space Place, gravity (gravity pulls objects toward the center of Earth)
   - National MagLab Magnet Academy, "Magnet Exploration" (north and south poles; opposites attract, likes repel;
     magnets attract objects that contain iron, nickel or cobalt; a paper clip can become a temporary magnet)
   - U.S. Department of Energy, "DOE Explains the electromagnetic force" (the force is weaker when objects are farther apart)
   - National Weather Service, lightning safety experiments (a rubbed balloon gains negative charges, makes hair stand
     up, sticks to a wall and bends a thin stream of water; lightning is an electrical discharge)
   - USDA Forest Service, monarch butterfly biology (egg, larva, pupa, adult; eggs on milkweed hatch in about 4 days)
   - National Park Service, Cabrillo National Monument, amphibians (eggs in water, tadpoles with gills, lungs and legs
     after metamorphosis)
   - U.S. Botanic Garden, "Flower to Seed, Seed to Flower" lesson for grades 3 to 5 (seed, sprout, flower, pollen,
     fruit, seed)
   - National Park Service, Yellowstone, wolf ecology (packs hunt large prey and care for pups together; average
     pack about 10 to 12 wolves)
   - National Park Service, Bering Land Bridge, "Alaskan Animal Adaptations" (musk oxen form a defensive circle or
     line to protect their young)
   - Australian Antarctic Program, "Antarctic animals adapting to the cold" (emperor penguins huddle to share body
     warmth; each penguin gets a turn in the middle) */
{
const { mc, multi, drag, drop, two } = window.OWL_SCI;
const P = 'ps', L = 'ls';
const A = code => ({ 'FL-BEST': code, TEKS: code });
const write = (id, cat, code, psg, stem, plan, rubric, model) => ({ id, cat, psg, type: 'write', scr: true, points: 3, align: A(code), stem, plan, rubric, model, len: 'Write two or three sentences.', diff: 3, md: cat, pe: code });
const tbl = (h, rows) => ({ k: 'tbl', h, rows });
const FO = '3-PS2-1', MO = '3-PS2-2', MA = '3-PS2-3', LC = '3-LS1-1', GR = '3-LS2-1';
const B = window.OWL_BANK.S3 = { style: 'sci', shuffle: true, passages: {
  g3rope: { title: 'The Rope Pull', paras: [
    'A class plays a rope-pull game on the grass. A red flag is tied to the middle of the rope. Each team pulls on one end.',
    'The teacher uses a pull meter to measure how hard each team pulls. Then the class watches which way the flag moves.',
    'The table shows four rounds.'],
    fig: tbl(['Round', 'Team A pulls left with', 'Team B pulls right with', 'What the flag does'], [['1', '300 units', '300 units', 'Stays still'], ['2', '350 units', '300 units', 'Moves left'], ['3', '300 units', '400 units', 'Moves right'], ['4', '250 units', '250 units', 'Stays still']]) },
  g3swing: { title: 'The Swinging Washer', paras: [
    'Two students tie a metal washer to a string and hang it from a desk. They pull the washer to one side and let go. It swings back and forth.',
    'They count how many seconds it takes to swing back and forth 10 times. They test three string lengths. They time each length three times.',
    'The table shows their results.'],
    fig: tbl(['String length', 'First try', 'Second try', 'Third try'], [['25 centimeters', '10 seconds', '10 seconds', '10 seconds'], ['50 centimeters', '14 seconds', '14 seconds', '14 seconds'], ['100 centimeters', '20 seconds', '20 seconds', '20 seconds']]) },
  g3clips: { title: 'Magnet and Paper Clips', paras: [
    'A student wants to know how far a magnet can pull. She puts a steel paper clip on a desk. She slides a bar magnet slowly toward the clip and measures how far away the magnet is when the clip jumps to it.',
    'Then she holds the magnet at different heights above a pile of clips. She counts how many clips it lifts.',
    'The table shows her results.'],
    fig: tbl(['Distance from magnet to clips', 'Clips lifted'], [['0 centimeters (touching)', '12 clips'], ['1 centimeter', '7 clips'], ['2 centimeters', '3 clips'], ['3 centimeters', '1 clip'], ['4 centimeters', '0 clips']]) },
  g3monarch: { title: 'Watching a Monarch Grow', paras: [
    'A class finds a tiny monarch butterfly egg on a milkweed leaf in the school garden. The students check the plant often and keep a diary.',
    'The table shows what they saw.'],
    fig: tbl(['Day', 'What the class saw'], [['Day 1', 'A tiny egg on a milkweed leaf'], ['Day 5', 'A very small caterpillar eating the leaf'], ['Day 12', 'A fat striped caterpillar about 5 centimeters long'], ['Day 15', 'A green case called a chrysalis hanging from a stem'], ['Day 25', 'A butterfly with orange and black wings'], ['Day 30', 'A butterfly laying eggs on milkweed']]) },
  g3wolves: { title: 'One Wolf or a Pack?', paras: [
    'Scientists in a large park watched wolves hunt elk for one winter. An elk is much bigger than a wolf.',
    'The scientists counted how many hunts they saw and how many times the wolves caught an elk. They sorted the hunts by how many wolves hunted together.',
    'The table shows their counts. These numbers are made up for practice.'],
    fig: tbl(['Wolves hunting together', 'Hunts watched', 'Elk caught'], [['1 wolf', '20', '1'], ['2 wolves', '20', '3'], ['4 wolves', '20', '6'], ['8 wolves', '20', '7']]) }
}, items: [
    // ===== Balanced and unbalanced forces =====
    mc('s3-0001', P, FO, 'In which rounds were the forces on the rope balanced?', ['Rounds 1 and 4', 'Rounds 2 and 3', 'Rounds 1 and 2', 'Round 3 only'],
      'Step 1: Balanced forces are the same size and pull in opposite directions.\nStep 2: Look for rounds where both teams pull with the same number of units.\nStep 3: Round 1 is 300 and 300. Round 4 is 250 and 250.\nWhy: When forces are balanced, the motion does not change, so the flag stays still.', { psg: 'g3rope', md: P, pe: FO }),
    mc('s3-0002', P, FO, 'Why did the flag move left in round 2?', ['Team A pulled left harder than Team B pulled right.', 'Team B pulled right harder than Team A pulled left.', 'Both teams pulled with the same force.', 'No one was pulling on the rope.'],
      'Step 1: Compare the two pulls in round 2.\nStep 2: Team A pulled left with 350 units. Team B pulled right with 300 units.\nStep 3: The pull to the left was bigger, so the rope moved left.\nWhy: When forces are unbalanced, an object moves in the direction of the bigger force.', { psg: 'g3rope', md: P, pe: FO }),
    drop('s3-0003', P, FO, 'Complete the sentences about round 3.', 'In round 3 the forces were {0}. The flag moved toward Team {1}.',
      [['balanced', 'unbalanced'], ['A', 'B']], ['unbalanced', 'B'],
      'Step 1: Compare the pulls: 300 units left and 400 units right.\nStep 2: The pulls are not the same, so the forces are unbalanced.\nStep 3: Team B pulled harder, to the right, so the flag moved toward Team B.\nWhy: Unbalanced forces change the motion of an object.', { psg: 'g3rope', md: P, pe: FO }),
    mc('s3-0004', P, FO, 'In round 5, Team A pulls left with 280 units and Team B pulls right with 280 units. What will the flag do?', ['Stay still', 'Move left', 'Move right', 'Move up'],
      'Step 1: Compare the two pulls.\nStep 2: Both are 280 units, in opposite directions.\nStep 3: The forces are balanced, like rounds 1 and 4.\nWhy: Balanced forces do not change the motion of an object. A flag that is still stays still.', { psg: 'g3rope', md: P, pe: FO }),
    multi('s3-0005', P, FO, 'Select the TWO statements that the table supports.', ['When both teams pull with the same force, the flag stays still.', 'The flag always moves toward Team A.', 'The flag moves toward the team that pulls harder.', 'The flag moves only when both teams stop pulling.', 'A bigger pull makes the flag stay still.'], [0, 2],
      'Step 1: Check each statement against the four rounds.\nStep 2: In rounds 1 and 4 the pulls are equal and the flag stays still.\nStep 3: In rounds 2 and 3 the flag moves toward the team with the bigger pull.\nWhy: A pattern in data lets you say what forces do to motion.', { psg: 'g3rope', md: P, pe: FO }),
    write('s3-0006', P, FO, 'g3rope', 'Both teams pulled hard in round 1, but the flag did not move. Explain why. Use numbers from the table.',
      ['How hard did each team pull?', 'Which way did each team pull?', 'What do we call forces like these?'],
      ['Says Team A pulled with 300 units and Team B pulled with 300 units', 'Says the pulls were in opposite directions (left and right)', 'Says the forces were balanced (they cancel), so the flag stayed still'],
      'Team A pulled left with 300 units and Team B pulled right with 300 units. The pulls were the same size but in opposite directions. The forces were balanced, so the flag did not move.'),
    mc('s3-0007', P, FO, 'A soccer ball sits still on the grass. What must happen for the ball to start moving?', ['An unbalanced force, such as a kick, must act on it.', 'Nothing. It will start moving on its own.', 'The forces on it must stay balanced.', 'It must get heavier.'],
      'Step 1: Think about why the ball is still: the forces on it are balanced.\nStep 2: To change its motion, the forces must become unbalanced.\nStep 3: A kick is a push that is not balanced by another push.\nWhy: An object at rest stays at rest until an unbalanced force acts on it.'),
    mc('s3-0008', P, FO, 'A book rests on a table. Gravity pulls the book down. Why does the book not fall?', ['The table pushes up on the book with a force of the same size.', 'Gravity pulls on the table but does not pull on books of any size.', 'The book is too light to fall.', 'The air holds the book up.'],
      'Step 1: The book is not moving, so the forces on it must be balanced.\nStep 2: Gravity pulls the book down toward the center of Earth.\nStep 3: The table pushes up on the book just as hard.\nWhy: Two forces of the same size in opposite directions are balanced.'),
    mc('s3-0009', P, FO, 'Two children push a box. One pushes to the right with a strong push. The other pushes to the left with a weak push. What happens to the box?', ['It moves to the right.', 'It moves to the left.', 'It stays still.', 'It moves up.'],
      'Step 1: Compare the two pushes.\nStep 2: The push to the right is stronger than the push to the left.\nStep 3: The forces are unbalanced, and the bigger force points right.\nWhy: An object moves in the direction of the bigger force.'),
    two('s3-0010', P, FO, ['A toy car rolls across a smooth floor and then onto a thick rug. What happens to the car on the rug?', ['It slows down and stops sooner.', 'It speeds up.', 'It keeps the same speed forever.', 'It floats above the rug.'], 0],
      ['What causes this?', ['The rug rubs against the wheels with more friction.', 'The rug pulls the car with a magnet.', 'Gravity is turned off on rugs.', 'The car gets lighter on the rug.'], 0],
      'Step 1: Think about how a rough surface feels compared with a smooth one.\nStep 2: Friction is a force that acts against motion when two surfaces rub.\nStep 3: A thick rug has more friction than a smooth floor, so the car slows down sooner.\nWhy: Friction is a force, and an unbalanced force changes how an object moves.'),
    drag('s3-0011', P, FO, 'Drag each example to the correct group.', ['A lamp hanging still from the ceiling', 'A sled speeding up as it goes downhill', 'A cup sitting on a desk', 'A ball slowing down as it rolls on grass'], ['Balanced forces', 'Unbalanced forces'], [0, 1, 0, 1],
      'Step 1: Ask whether the motion of each object is changing.\nStep 2: The lamp and the cup are still, and their motion is not changing. The forces on them are balanced.\nStep 3: The sled is speeding up and the ball is slowing down. Their motion is changing, so the forces are unbalanced.\nWhy: A change in speed or direction is the sign of unbalanced forces.'),

    // ===== Patterns of motion =====
    mc('s3-0012', P, MO, 'How long did the washer on the 50-centimeter string take to swing back and forth 10 times?', ['14 seconds', '10 seconds', '20 seconds', '50 seconds'],
      'Step 1: Find the row for the 50-centimeter string.\nStep 2: Read across the row: each try took the same time.\nStep 3: Each try took 14 seconds.\nWhy: Reading a table carefully is the first step in finding a pattern.', { psg: 'g3swing', md: P, pe: MO }),
    mc('s3-0013', P, MO, 'What pattern do the results show?', ['The longer the string, the more time 10 swings take.', 'The longer the string, the less time 10 swings take.', 'The string length does not change the time.', 'The time changes on every try.'],
      'Step 1: Put the string lengths in order: 25, 50 and 100 centimeters.\nStep 2: Read the times in the same order: 10, 14 and 20 seconds.\nStep 3: As the string gets longer, the time gets longer.\nWhy: A pattern in measurements shows how one thing changes when another changes.', { psg: 'g3swing', md: P, pe: MO }),
    drop('s3-0014', P, MO, 'Complete the prediction.', 'The students test the 50-centimeter string a fourth time. Ten swings will most likely take {0} seconds, because the time was {1} on every earlier try.',
      [['10', '14', '20'], ['different', 'the same']], ['14', 'the same'],
      'Step 1: Look at the three tries for the 50-centimeter string.\nStep 2: Every try took 14 seconds.\nStep 3: The motion repeats in the same way, so the next try should also take 14 seconds.\nWhy: When motion follows a regular pattern, you can use the pattern to predict what will happen next.', { psg: 'g3swing', md: P, pe: MO }),
    mc('s3-0015', P, MO, 'The students make a string 75 centimeters long. About how long will 10 swings take?', ['About 17 seconds', 'About 8 seconds', 'About 10 seconds', 'About 30 seconds'],
      'Step 1: Find where 75 centimeters fits: between 50 and 100 centimeters.\nStep 2: The time for 50 centimeters is 14 seconds. The time for 100 centimeters is 20 seconds.\nStep 3: The answer should be between 14 and 20 seconds. Only 17 seconds fits.\nWhy: A pattern lets you predict a result you have not measured yet.', { psg: 'g3swing', md: P, pe: MO }),
    multi('s3-0016', P, MO, 'Select the TWO things the students did that made their results easier to trust.', ['They timed each string length three times.', 'They used a different washer for every try.', 'They counted 10 swings every time.', 'They guessed the times.', 'They changed the string length and the washer together.'], [0, 2],
      'Step 1: Think about what makes a test fair.\nStep 2: Timing each length three times shows that the result repeats.\nStep 3: Counting 10 swings every time keeps the test the same, so only the string length changes.\nWhy: Repeating a test and changing only one thing make results you can trust.', { psg: 'g3swing', md: P, pe: MO }),
    write('s3-0017', P, MO, 'g3swing', 'A friend says, "You cannot know how the washer will swing next time." Use the table to explain why the students can predict it.',
      ['What happened on each try for one string length?', 'Is there a pattern?', 'What does a pattern let you do?'],
      ['Says the time was the same on all three tries for a string length (for example 10 seconds each time for 25 centimeters)', 'Says the swinging repeats in a regular pattern', 'Says that because of the pattern they can predict the next time (for example 10 seconds again)'],
      'For the 25-centimeter string, 10 swings took 10 seconds on all three tries. The swinging repeats in the same way every time. Because the motion follows a pattern, the students can predict that the next try will also take 10 seconds.'),
    mc('s3-0018', P, MO, 'A child on a playground swing goes forward, then back, then forward, then back. If no one stops the swing, what will it do next?', ['Go forward again', 'Stop in the air', 'Fly straight up', 'Spin in a circle'],
      'Step 1: Say the pattern out loud: forward, back, forward, back.\nStep 2: The last move was back.\nStep 3: The next move in the pattern is forward.\nWhy: Motion that repeats in a regular way can be predicted.'),
    mc('s3-0019', P, MO, 'A ball is dropped and bounces four times. The bounces reach 80, 40, 20 and 10 centimeters high. About how high will the next bounce be?', ['About 5 centimeters', 'About 10 centimeters', 'About 40 centimeters', 'About 80 centimeters'],
      'Step 1: Look at how the heights change: 80, 40, 20, 10.\nStep 2: Each bounce is half as high as the one before.\nStep 3: Half of 10 is 5, so the next bounce should be about 5 centimeters high.\nWhy: A pattern in past motion helps you predict future motion.'),
    mc('s3-0020', P, MO, 'Which motion is the hardest to predict?', ['A leaf blowing around on a windy day', 'A seesaw going up and down', 'The hands of a clock', 'A child on a swing who is pushed the same way each time'],
      'Step 1: Ask which motions repeat in a regular way.\nStep 2: A seesaw, clock hands and a swing repeat the same motion again and again.\nStep 3: A leaf in the wind moves in a new way each moment, with no regular pattern.\nWhy: You can predict motion only when it follows a pattern.'),
    two('s3-0021', P, MO, ['A toy train goes around a round track. It passes the station every 10 seconds. It just passed the station. When will it pass the station again?', ['In 10 seconds', 'In 1 second', 'In 100 seconds', 'Never'], 0],
      ['How do you know?', ['The train repeats the same trip in the same time.', 'Trains always take 10 seconds.', 'The station moves toward the train.', 'It is a guess with no reason.'], 0],
      'Step 1: Find the pattern: the train passes the station every 10 seconds.\nStep 2: The pattern has repeated again and again.\nStep 3: So the next pass should come 10 seconds after this one.\nWhy: A regular pattern of motion lets you predict when something will happen.'),
    drag('s3-0022', P, MO, 'Drag each motion to the correct group.', ['A swing going back and forth', 'A fly buzzing around a room', 'A merry-go-round turning', 'A kicked ball bouncing off players in a game'], ['Repeats in a pattern', 'Does not repeat in a pattern'], [0, 1, 0, 1],
      'Step 1: Ask whether each motion does the same thing over and over.\nStep 2: A swing and a merry-go-round repeat the same motion.\nStep 3: A fly and a ball in a game keep changing direction in new ways.\nWhy: Motion with a pattern can be predicted. Motion without a pattern is hard to predict.'),

    // ===== Magnets and static electricity =====
    mc('s3-0023', P, MA, 'How many clips did the magnet lift from 2 centimeters away?', ['3 clips', '7 clips', '12 clips', '1 clip'],
      'Step 1: Find the row for 2 centimeters.\nStep 2: Read across to the number of clips lifted.\nStep 3: The magnet lifted 3 clips.\nWhy: Careful reading of data comes before explaining it.', { psg: 'g3clips', md: P, pe: MA }),
    mc('s3-0024', P, MA, 'What pattern does the table show?', ['The farther the magnet is from the clips, the fewer clips it lifts.', 'The farther the magnet is from the clips, the more clips it lifts.', 'Distance does not change the number of clips.', 'The magnet lifts clips only when it touches them.'],
      'Step 1: Read the clips lifted from top to bottom: 12, 7, 3, 1, 0.\nStep 2: The distance grows from 0 to 4 centimeters.\nStep 3: As the distance grows, the number of clips goes down.\nWhy: The pull of a magnet gets weaker as the distance gets bigger.', { psg: 'g3clips', md: P, pe: MA }),
    drop('s3-0025', P, MA, 'Complete the sentences.', 'From 1 centimeter away, the magnet lifted 7 clips. This shows that a magnet {0} have to touch an object to pull on it. From 4 centimeters away, the pull was too {1} to lift any clips.',
      [['does', 'does not'], ['strong', 'weak']], ['does not', 'weak'],
      'Step 1: Look at the row for 1 centimeter. The magnet was not touching the clips.\nStep 2: It still lifted 7 clips, so it pulled without touching.\nStep 3: At 4 centimeters it lifted 0 clips, so the pull there was too weak.\nWhy: A magnet can pull on some objects from a distance, and the pull is weaker farther away.', { psg: 'g3clips', md: P, pe: MA }),
    mc('s3-0026', P, MA, 'The student wants to test whether a second magnet is stronger. What should she keep the same to make the test fair?', ['The kind of clips and the distances', 'Nothing. She should change everything.', 'Only the color of the magnet', 'The time of day only'],
      'Step 1: Decide what she is testing: the magnet.\nStep 2: Only the magnet should change.\nStep 3: She should use the same kind of clips and the same distances as before.\nWhy: In a fair test, only one thing changes. Then you know what caused the result.', { psg: 'g3clips', md: P, pe: MA }),
    multi('s3-0027', P, MA, 'Select the TWO questions that this investigation can answer.', ['Does a magnet pull more weakly from farther away?', 'Which magnet costs the most?', 'Can a magnet pull on steel clips without touching them?', 'Why are magnets painted red?', 'Who invented the paper clip?'], [0, 2],
      'Step 1: Look at what was changed and what was counted: distance, and clips lifted.\nStep 2: The data show how the pull changes with distance.\nStep 3: The data also show that the magnet lifted clips without touching them.\nWhy: A good science question can be answered with the data you collect.', { psg: 'g3clips', md: P, pe: MA }),
    write('s3-0028', P, MA, 'g3clips', 'Does a magnet have to touch a paper clip to pull on it? Use two numbers from the table in your answer.',
      ['What happened at 1 or 2 centimeters?', 'What happened at 4 centimeters?', 'What does this tell you about the pull?'],
      ['Says no, a magnet can pull without touching', 'Gives evidence: it lifted 7 clips from 1 centimeter away (or 3 clips from 2 centimeters)', 'Says the pull gets weaker with distance: it lifted 0 clips from 4 centimeters'],
      'No. The magnet lifted 7 clips from 1 centimeter away, so it pulled on them without touching. The pull got weaker as the magnet moved away. From 4 centimeters it lifted 0 clips.'),
    mc('s3-0029', P, MA, 'The north pole of one magnet is brought near the north pole of another magnet. What happens?', ['They push apart.', 'They pull together.', 'Nothing happens.', 'They both stop being magnets.'],
      'Step 1: Recall the rule for magnet poles.\nStep 2: Poles that are alike push each other away. Poles that are different pull together.\nStep 3: North and north are alike, so they push apart.\nWhy: Every magnet has a north pole and a south pole. Opposite poles attract and like poles repel.'),
    mc('s3-0030', P, MA, 'Which object will a magnet pick up?', ['A steel paper clip', 'A wooden pencil', 'A plastic button', 'A rubber eraser'],
      'Step 1: Think about what the objects are made of.\nStep 2: A magnet attracts objects that contain iron, nickel or cobalt.\nStep 3: Steel contains iron. Wood, plastic and rubber do not.\nWhy: Magnets pull on only a few materials, not on everything.'),
    mc('s3-0031', P, MA, 'A student rubs a balloon on her hair. Then she holds the balloon near the wall, and it sticks. What made the balloon stick?', ['Static electricity', 'Glue', 'Gravity', 'A magnet inside the balloon'],
      'Step 1: Think about what rubbing did to the balloon.\nStep 2: Rubbing gave the balloon an electric charge.\nStep 3: The charged balloon and the wall attract each other, so the balloon sticks.\nWhy: Objects with an electric charge can pull on other objects without touching them.'),
    two('s3-0032', P, MA, ['After a balloon is rubbed on hair, the hairs stand up and move away from each other. Why?', ['The hairs all have the same kind of charge, so they push apart.', 'The hairs are wet.', 'The hairs became magnets.', 'The wind is blowing.'], 0],
      ['Which rule explains this?', ['Charges that are alike push each other away.', 'Charges that are alike pull together.', 'Only metal can have a charge.', 'Hair is heavier than air.'], 0],
      'Step 1: Rubbing gives every hair the same kind of electric charge.\nStep 2: Recall the rule: like charges push apart, and opposite charges pull together.\nStep 3: Each hair pushes the other hairs away, so the hairs stand up and spread out.\nWhy: Electric forces can push or pull between objects that are not touching.'),
    mc('s3-0033', P, MA, 'A cabinet door keeps swinging open. Which idea uses a magnet to solve the problem?', ['Put a small magnet on the frame and a steel plate on the door so they hold together.', 'Paint the door a new color.', 'Make the door out of glass.', 'Paint the frame and the door the same color, so that nobody can see when the door is open.'],
      'Step 1: State the problem: the door will not stay shut.\nStep 2: Think about what a magnet can do: pull on steel and hold it.\nStep 3: A magnet on the frame pulls on a steel plate on the door and keeps the door shut.\nWhy: Engineers use what they know about magnets to solve everyday problems.', { align: A('3-PS2-4') }),

    // ===== Life cycles =====
    mc('s3-0034', L, LC, 'What did the class see on Day 15?', ['A green chrysalis hanging from a stem', 'A tiny egg on a leaf', 'A butterfly laying eggs', 'A very small caterpillar on the side of a leaf'],
      'Step 1: Find Day 15 in the diary.\nStep 2: Read what the class saw on that day.\nStep 3: They saw a green case called a chrysalis.\nWhy: A diary of observations shows how a living thing changes over time.', { psg: 'g3monarch', md: L, pe: LC }),
    mc('s3-0035', L, LC, 'Which list shows the stages of the monarch in the correct order?', ['Egg, caterpillar, chrysalis, butterfly', 'Caterpillar, egg, butterfly, chrysalis', 'Butterfly, chrysalis, caterpillar, egg', 'Egg, chrysalis, caterpillar, butterfly'],
      'Step 1: Start with Day 1 in the diary.\nStep 2: Follow the days in order: egg, small caterpillar, big caterpillar, chrysalis, butterfly.\nStep 3: The order is egg, caterpillar, chrysalis, butterfly.\nWhy: A life cycle is the set of stages a living thing goes through, in order.', { psg: 'g3monarch', md: L, pe: LC }),
    drop('s3-0036', L, LC, 'Complete the sentences.', 'On Day 30 the butterfly laid eggs. This stage of the life cycle is called {0}. The new eggs mean the life cycle will {1}.',
      [['growth', 'reproduction', 'death'], ['end forever', 'start again']], ['reproduction', 'start again'],
      'Step 1: Think about what laying eggs does: it makes new monarchs.\nStep 2: Making young is called reproduction.\nStep 3: Each new egg can grow into a caterpillar, so the cycle starts again.\nWhy: Reproduction is the part of every life cycle that makes the next generation.', { psg: 'g3monarch', md: L, pe: LC }),
    mc('s3-0037', L, LC, 'During which stage did the monarch grow the most in size?', ['The caterpillar stage', 'The egg stage', 'The chrysalis stage', 'The butterfly stage'],
      'Step 1: Look for the days when the diary tells about size.\nStep 2: On Day 5 the caterpillar was very small. On Day 12 it was fat and about 5 centimeters long.\nStep 3: The big change in size happened while it was a caterpillar.\nWhy: The caterpillar stage is the eating and growing stage of a butterfly.', { psg: 'g3monarch', md: L, pe: LC }),
    multi('s3-0038', L, LC, 'Select the TWO statements that the diary supports.', ['The monarch looked very different at different stages.', 'The egg turned straight into a butterfly.', 'The caterpillar ate milkweed leaves.', 'The butterfly was the first stage.', 'The monarch never changed.'], [0, 2],
      'Step 1: Check each statement against the diary.\nStep 2: The monarch was an egg, a caterpillar, a chrysalis and a butterfly. These look very different.\nStep 3: On Day 5 the caterpillar was eating the milkweed leaf.\nWhy: Some animals change form completely as they grow.', { psg: 'g3monarch', md: L, pe: LC }),
    write('s3-0039', L, LC, 'g3monarch', 'Explain how the diary shows that the life of a monarch is a cycle. Use what happened on Day 1 and Day 30.',
      ['What was on the leaf on Day 1?', 'What did the butterfly do on Day 30?', 'What will happen to the new eggs?'],
      ['Says the monarch started as an egg on Day 1', 'Says the adult butterfly laid eggs on Day 30', 'Says the new eggs will grow through the same stages, so the pattern repeats (a cycle)'],
      'On Day 1 the monarch was an egg on a milkweed leaf. By Day 30 it was a butterfly, and it laid eggs of its own. Those eggs will hatch and go through the same stages, so the pattern repeats again and again.'),
    mc('s3-0040', L, LC, 'A frog begins life as an egg in water. What hatches from the egg?', ['A tadpole that breathes with gills', 'A tiny frog with four legs', 'A small fish that stays a fish all its life', 'A caterpillar'],
      'Step 1: Recall the stages of a frog: egg, tadpole, young frog, adult frog.\nStep 2: The stage after the egg is the tadpole.\nStep 3: A tadpole lives in water and breathes with gills.\nWhy: A frog changes form as it grows. Later it grows legs and lungs and can live on land.'),
    mc('s3-0041', L, LC, 'What do the life cycles of a bean plant, a frog and a butterfly all have in common?', ['They all include birth, growth, reproduction and death.', 'They all include a chrysalis.', 'They all begin in water.', 'They all take exactly one year from the egg or seed to the adult.'],
      'Step 1: Think about what happens to every living thing.\nStep 2: Each one begins life, grows, can make young and dies.\nStep 3: Only some have a chrysalis, and only some begin in water.\nWhy: Life cycles look different, but all of them share birth, growth, reproduction and death.'),
    mc('s3-0042', L, LC, 'A bean seed is planted in damp soil. What happens first?', ['The seed sprouts and grows a root and a shoot.', 'The plant makes flowers.', 'The plant makes flowers and then new seeds.', 'The plant makes fruit.'],
      'Step 1: Recall the order for a flowering plant: seed, sprout, grown plant, flower, fruit with seeds.\nStep 2: A seed holds a tiny young plant and stored food.\nStep 3: When conditions are right, the seed sprouts first.\nWhy: Each stage of a life cycle must happen before the next one can.'),
    two('s3-0043', L, LC, ['A bee carries pollen from one apple flower to another. What can the flower do after it gets pollen?', ['Make a fruit with seeds inside', 'Turn into a bee', 'Stop being part of the tree', 'Grow new roots at once'], 0],
      ['Why does this matter for the life cycle of the apple tree?', ['The seeds can grow into new apple trees.', 'The fruit makes the tree taller.', 'Pollen is food for the roots.', 'It does not matter at all.'], 0],
      'Step 1: Recall what happens after pollen reaches a flower.\nStep 2: Part of the flower swells into a fruit, and seeds form inside it.\nStep 3: A seed can sprout and grow into a new tree.\nWhy: Flowers, pollen, fruit and seeds are how a flowering plant reproduces.'),
    drag('s3-0044', L, LC, 'Drag each stage of a flowering plant into the correct order.', ['Seed', 'Sprout', 'Plant with flowers', 'Fruit with new seeds'], ['First', 'Second', 'Third', 'Fourth'], [0, 1, 2, 3],
      'Step 1: Start with what is planted in the soil: the seed.\nStep 2: The seed sprouts, and the sprout grows into a plant that makes flowers.\nStep 3: After pollen reaches the flowers, they make fruit with new seeds inside.\nWhy: The new seeds can start the cycle again.'),

    // ===== Animals that live in groups =====
    mc('s3-0045', L, GR, 'How many elk did single wolves catch in 20 hunts?', ['1', '3', '6', '20'],
      'Step 1: Find the row for 1 wolf.\nStep 2: Read across to the column "Elk caught".\nStep 3: A single wolf caught 1 elk in 20 hunts.\nWhy: The first step in using data is to read it carefully.', { psg: 'g3wolves', md: L, pe: GR }),
    mc('s3-0046', L, GR, 'Which group of wolves caught the most elk?', ['8 wolves hunting together', '4 wolves hunting together', '2 wolves hunting together', '1 wolf hunting alone'],
      'Step 1: Compare the numbers in the column "Elk caught".\nStep 2: The numbers are 1, 3, 6 and 7.\nStep 3: The biggest number, 7, belongs to 8 wolves hunting together.\nWhy: Comparing rows in a table shows which group did best.', { psg: 'g3wolves', md: L, pe: GR }),
    drop('s3-0047', L, GR, 'Complete the sentences.', 'Wolves that hunted in groups caught {0} elk than a wolf that hunted alone. This shows that living in a pack helps wolves get {1}.',
      [['fewer', 'more'], ['food', 'sleep']], ['more', 'food'],
      'Step 1: Compare the single wolf with the groups.\nStep 2: One wolf caught 1 elk. Groups caught 3, 6 and 7 elk.\nStep 3: Groups caught more, and elk are food for wolves.\nWhy: Being part of a group helps some animals get food that one animal could not get alone.', { psg: 'g3wolves', md: L, pe: GR }),
    mc('s3-0048', L, GR, 'Why was it fair to compare the rows in this table?', ['The scientists watched the same number of hunts, 20, for each group size.', 'The scientists watched more hunts by single wolves.', 'The scientists counted the elk only in the summer, when wolves do not hunt at all.', 'The wolves were all the same color.'],
      'Step 1: Look at the column "Hunts watched".\nStep 2: Every row says 20 hunts.\nStep 3: With the same number of hunts, a bigger count of elk means better hunting, not just more tries.\nWhy: A fair comparison keeps everything the same except the thing being tested.', { psg: 'g3wolves', md: L, pe: GR }),
    multi('s3-0049', L, GR, 'Select the TWO statements that the table supports.', ['A wolf hunting alone rarely caught an elk.', 'Eight wolves caught twenty elk.', 'Groups of four or more wolves caught more elk than pairs of wolves.', 'A single wolf was the best hunter.', 'Group size made no difference.'], [0, 2],
      'Step 1: Check each statement against the numbers.\nStep 2: A single wolf caught only 1 elk in 20 hunts.\nStep 3: Pairs caught 3 elk. Groups of four caught 6, and groups of eight caught 7.\nWhy: Claims in science must match the evidence.', { psg: 'g3wolves', md: L, pe: GR }),
    write('s3-0050', L, GR, 'g3wolves', 'Use the table to argue that living in a pack helps wolves survive.',
      ['How many elk did one wolf catch?', 'How many did a group catch?', 'Why does catching elk matter?'],
      ['Gives data for a wolf alone: 1 elk in 20 hunts', 'Gives data for a group: for example 6 elk for 4 wolves or 7 elk for 8 wolves in 20 hunts', 'Connects to survival: more food caught means the wolves and their pups are more likely to live'],
      'A wolf hunting alone caught only 1 elk in 20 hunts. Eight wolves hunting together caught 7 elk in 20 hunts. Wolves in a pack catch more food, so they and their pups are more likely to survive.'),
    mc('s3-0051', L, GR, 'In a wolf pack, the adult wolves all help feed and guard the pups. How does this help the pups?', ['The pups are more likely to survive.', 'The pups grow more slowly.', 'The pups learn to fly.', 'The pups do not need food.'],
      'Step 1: Think about what young animals need: food and safety.\nStep 2: With many adults helping, the pups get more food and are guarded more of the time.\nStep 3: Well-fed, protected pups are more likely to live and grow up.\nWhy: Being part of a group helps animals raise their young.'),
    mc('s3-0052', L, GR, 'A flock of birds is feeding on the ground. One bird sees a hawk and gives a loud call. All the birds fly away. How does living in a flock help these birds?', ['More birds are watching for danger, so the flock is warned sooner.', 'The birds can eat less food.', 'The hawk flies away as soon as it hears any loud sound from a bird.', 'The birds do not need wings.'],
      'Step 1: Count the watchers: a flock has many pairs of eyes.\nStep 2: It takes only one bird to spot the hawk and call.\nStep 3: All the birds are warned, even the ones that did not see the hawk.\nWhy: Groups help animals defend themselves from predators.'),
    mc('s3-0053', L, GR, 'When wolves come near, a herd of musk oxen stands in a circle with the young in the middle. How does this help the herd?', ['The adults protect the young from the wolves.', 'The herd finds more grass to eat.', 'The young learn to hunt wolves.', 'The herd can run faster.'],
      'Step 1: Picture the circle: big adults on the outside, young in the middle.\nStep 2: A wolf would have to get past the adults to reach a young musk ox.\nStep 3: The circle keeps the young safe.\nWhy: Some animals form groups to defend themselves and their young.'),
    two('s3-0054', L, GR, ['In the Antarctic winter, emperor penguins stand packed close together in a huddle. How does this help them?', ['They share body warmth and stay warmer.', 'They can see farther.', 'They catch more fish on land.', 'They become heavier.'], 0],
      ['What does this example show about groups?', ['A group can help animals cope with harsh conditions.', 'Groups are only for hunting.', 'Animals in groups never get cold.', 'Only birds live in groups.'], 0],
      'Step 1: Think about why people huddle together when they are cold.\nStep 2: Bodies give off warmth, and animals packed close together lose less of it to the cold air.\nStep 3: Staying warm helps each penguin survive the night.\nWhy: Groups help animals get food, defend themselves and cope with changes such as cold.'),
    drag('s3-0055', L, GR, 'Drag each example to the way the group helps.', ['Wolves working together to catch an elk', 'Birds calling a warning when a hawk comes near', 'Adult wolves guarding pups at the den', 'Musk oxen standing in a circle around their young'], ['Getting food', 'Staying safe'], [0, 1, 1, 1],
      'Step 1: Ask what each group is doing.\nStep 2: Working together to catch an elk is a way to get food.\nStep 3: A warning call, guarding pups and standing in a circle around the young keep group members safe.\nWhy: Animals form groups because the group helps its members survive.')
  ] };
}
