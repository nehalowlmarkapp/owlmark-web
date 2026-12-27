/* Grade 8 science, part 7: five more investigation sets on topics where grade 8 had only one or two sets.
   Written 2026-12-25 for states whose grade 8 test is built only from tasks on grade 8 standards (Nebraska's NSCAS
   Science first of all): energy stored between magnets (MS-PS3-2, MS-PS3-1), forces in a collision (MS-PS2-1),
   analog and digital signals (MS-PS4-3), choosing parents to change a trait (MS-LS4-5) and the fossil record of
   horses (MS-LS4-1). Each set follows the house format: a three-paragraph account, one data table and six questions
   (multiple choice, multiple choice, drop-down, choose two, multiple choice, written answer).

   Every question, storyline and data table is Owlmark's own. The data in the magnet, bumper, signal and mustard-plant
   sets are made up for practice and kept consistent with the science (kinetic energy = one half x mass x speed x
   speed; average force x time is the same in Trials 1 to 4 of the bumper test). The horse table uses published facts.

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - NGSS MS-PS3-2 with its clarification statement and core ideas (a system of objects can store potential energy
     that depends on their relative positions; magnets are a named example)
     https://www.nextgenscience.org/pe/ms-ps3-2-energy
   - OpenStax, Physics, 8.1 Linear Momentum, Force, and Impulse (change in momentum = net force x time; a longer
     collision time gives a smaller force for the same change in momentum; padding and crumple zones)
     https://openstax.org/books/physics/pages/8-1-linear-momentum-force-and-impulse
   - NASA Glenn Research Center, "Newton's Laws of Motion" (third law; listed in s8.js) and U.S. Department of Energy,
     "DOE Explains... the Electromagnetic Force" (like poles repel; listed in s8.js)
   - NGSS MS-PS4-3 evidence statement (digitized information can be recorded, stored and sent over long distances
     without significant degradation)
     https://www.nextgenscience.org/sites/default/files/evidence_statement/black_white/MS-PS4-3%20Evidence%20Statements%20June%202015%20asterisks.pdf
   - University of Oxford, Department of Physics, R. Taylor, "Digital Communication and Storage I" lecture notes (an
     analog message varies over a continuous range; a digital receiver only has to decide between two possible pulses;
     noise can be reduced but not eliminated; repeater stations detect the pulses and send on new clean ones)
     https://users.physics.ox.ac.uk/~rtaylor/teaching/Opto_lecture3.pdf
   - National Geographic Education, "Artificial Selection" (people identify desirable traits and choose which plants
     or animals become parents) https://education.nationalgeographic.org/resource/artificial-selection/
   - College Board, AP Biology Investigation 1, "Artificial Selection" (a Brassica population varies in the number of
     hairs along the edge of the first true leaf; the hairiest 10 percent are kept as parents; selection works only
     on variation that is inherited)
     https://secure-media.collegeboard.org/digitalServices/pdf/ap/bio-manual/Bio_Lab1-Artificial%20Selection.pdf
   - National Human Genome Research Institute, Talking Glossary, "Genetic Engineering" (laboratory technologies that
     alter the DNA of an organism, for example adding a gene from another species)
     https://www.genome.gov/genetics-glossary/Genetic-Engineering
   - Florida Museum of Natural History, Fossil Horses gallery: Hyracotherium (about 55 to 45 million years ago, size
     of a small dog, 4 toes on the front foot and 3 on the hind foot, low-crowned teeth, a browser), Mesohippus
     (about 37 to 32 million years ago, lost the fourth front toe, a browser in forests), Merychippus (17 to 11
     million years ago, 3 toes, high-crowned teeth, the first known grazing horse, long legs), Equus (5 million years
     ago to the present, the only surviving genus)
     https://www.floridamuseum.ufl.edu/fossil-horses/gallery/hyracotherium/
     https://www.floridamuseum.ufl.edu/fossil-horses/gallery/mesohippus/
     https://www.floridamuseum.ufl.edu/fossil-horses/gallery/merychippus/
     https://www.floridamuseum.ufl.edu/fossil-horses/gallery/equus/
   - Florida Museum, "Amazing Feets" (modern horses have only one toe) and "The Miocene Epoch" (24 to 5.3 million
     years ago: cooler and drier, forests shrank and grasslands spread, some horses acquired the high-crowned teeth
     needed for abrasive grasses, longer and faster limbs for open habitats)
     https://www.floridamuseum.ufl.edu/fossil-horses/amazing-feets/
     https://www.floridamuseum.ufl.edu/fossil-horses/time-scales/miocene/

   This file loads after OWL_SCI.finish('S8') has run (s8e.js), so the answer positions are set by hand here. */
{
const P = 'ps', L = 'ls', B = window.OWL_BANK.S8;
const base = (id, cat, code, psg) => ({ id, cat, psg, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code } });
const mc = (id, cat, code, psg, stem, choices, why) => ({ ...base(id, cat, code, psg), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, cat, code, psg, stem, choices, answer, why) => ({ ...base(id, cat, code, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, cat, code, psg, stem, text, opts, answer, why) => ({ ...base(id, cat, code, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const write = (id, cat, code, psg, stem, plan, rubric, model) => ({ ...base(id, cat, code, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const tbl = (h, rows) => ({ k: 'tbl', h, rows });
const PE2 = 'MS-PS3-2', KE = 'MS-PS3-1', N3 = 'MS-PS2-1', DIG = 'MS-PS4-3', BR = 'MS-LS4-5', FOS = 'MS-LS4-1';

Object.assign(B.passages, {
  g8magnet: { title: 'The Magnet Launcher', paras: [
    'A student tapes a strong magnet to the front of a cart on a smooth, level track. A second magnet is fixed to the end of the track. The two north poles face each other, so the magnets push each other apart.',
    'She pushes the cart toward the fixed magnet until only a small gap is left between the magnets. She holds the cart still and then lets go. The cart shoots away. A speed gate measures the top speed of the cart, and she calculates its kinetic energy. In Trials 1 to 4 the cart has a mass of 0.5 kilogram. In Trial 5 she adds blocks so that its mass is 2 kilograms.',
    'Energy is measured in joules. The data table for the five trials is with the questions that use it.'] },
  g8bumper: { title: 'The Bumper Test', paras: [
    'A team is designing a bumper for a small delivery robot. To test materials, the students let Cart A roll along a track so that it always hits Cart B at the same speed. Cart B has three times the mass of Cart A and is clamped to the end of the track. Each cart has a force sensor on its front.',
    'For each trial the students tape a bumper made of a different material to the front of Cart A. The bumpers crush, so Cart A stops without bouncing back. The sensors record how long the collision lasts and the average force on each cart during the collision.',
    'In Trial 5 the students use the thin foam again, but they take the clamp off Cart B so that it is free to roll. Force is measured in newtons. The data table for the five trials is with the questions that use it.'] },
  g8signal: { title: 'Signals on a Noisy Wire', paras: [
    'A class sends signals through a long wire as electric pulses. Along the way, nearby motors and lights add small unwanted changes to each signal. Engineers call these changes noise. In this test, noise changes each signal by less than half a volt.',
    'The students send two kinds of signals. An analog signal can have any value, so a signal of 3.2 volts means something different from a signal of 3.6 volts. A digital signal uses only two values: 0 volts stands for the digit 0, and 5 volts stands for the digit 1. The digital receiver follows one rule. A signal below 2.5 volts is recorded as 0, and a signal above 2.5 volts is recorded as 1.',
    'The data table for the five signals is with the questions that use it. It shows what was sent, the noise, what arrived and what the receiver recorded.'] },
  g8breed: { title: 'Hairier Leaves', paras: [
    'Some mustard plants have tiny hairs along the edges of their leaves. The number of hairs differs from plant to plant. A class asks a question: can people change a trait of a plant just by choosing its parents?',
    'The students grow 100 plants and count the hairs on the first leaf of each one. This is Generation 1. For Line A, they pick the 10 plants with the most hairs, move pollen among only those plants and save their seeds. For Line B, they pick 10 plants without looking at the hairs and do the same. They repeat these steps for three more generations. Both lines always get the same soil, light and water.',
    'The data table for the two lines, with the average number of hairs on a leaf in each generation, is with the questions that use it.'] },
  g8horses: { title: 'Four Fossil Horses', paras: [
    'Fossils of horses have been found in rock layers of many different ages. By finding the age of the rock, scientists learn when each kind of horse lived. The table shows four of them.',
    'The oldest, Hyracotherium, was about the size of a small dog. It was a browser, an animal that eats the leaves of bushes and trees, and its teeth were low. Merychippus had tall teeth, long legs and a long face like a modern horse. It is the first horse known to be a grazer, an animal that eats grass. Grass is gritty and wears teeth down.',
    'Between about 24 and 5 million years ago, the climate became cooler and drier. Forests shrank and grasslands spread. Today only one group of horses is still alive. It is called Equus, and it includes modern horses, donkeys and zebras.'],
    fig: tbl(['Kind of horse', 'When it lived', 'Toes on a front foot', 'How it fed'], [['Hyracotherium', 'About 55 to 45 million years ago', '4', 'Browser'], ['Mesohippus', 'About 37 to 32 million years ago', '3', 'Browser'], ['Merychippus', 'About 17 to 11 million years ago', '3', 'Grazer'], ['Equus', '5 million years ago to today', '1', 'Grazer']]) }
});

const NEW = [
  // ===== The Magnet Launcher (energy stored between two magnets) =====
  mc('s8-0540', P, PE2, 'g8magnet', 'Just before the student lets go in Trial 1, the cart is not moving. Where is the energy that will make the cart move?',
    ['In the system of the two magnets, whose like poles are held close together', 'In the cart, as kinetic energy from its motion', 'In the speed gate at the end of the track', 'Nowhere, because energy exists only when something is moving'],
    'Step 1: Ask whether anything is moving while the cart is held still.\nStep 2: Nothing moves, so there is no kinetic energy yet. But the passage says the two north poles face each other and push apart, and the student has pushed them close together.\nStep 3: Energy stored because of the positions of objects that push or pull on each other is potential energy. It is stored in the system of the two magnets.\nWhy: When objects that interact at a distance are moved to a new arrangement, the system can store potential energy.'),
  mc('s8-0541', P, PE2, 'g8magnet', 'In which of Trials 1 to 4 was the least potential energy stored before the cart was let go? Use the data table.',
    ['Trial 4', 'Trial 1', 'Trial 2', 'Trial 3'],
    'Step 1: The stored energy becomes the kinetic energy of the cart. Find the column of the data table that shows kinetic energy.\nStep 2: Read down the last column for Trials 1 to 4: 0.16, 0.09, 0.04 and 0.01 joule.\nStep 3: The smallest is 0.01 joule in Trial 4, where the starting gap was the largest, 8 centimeters.\nWhy: The cart can only gain as much kinetic energy as the system had stored, so the least kinetic energy means the least stored energy.'),
  drop('s8-0542', P, PE2, 'g8magnet', 'Complete the description of the pattern in Trials 1 to 4.', 'When the two north poles start closer together, {0} potential energy is stored in the system. After the cart is let go, the stored energy changes into {1} energy.',
    [['less', 'more'], ['kinetic', 'sound']], ['more', 'kinetic'],
    'Step 1: Compare the starting gap with the kinetic energy in Trials 1 to 4 of the data table.\nStep 2: As the gap shrinks from 8 centimeters to 1 centimeter, the kinetic energy rises from 0.01 to 0.16 joule.\nStep 3: So a smaller gap stores more potential energy, and that energy changes into kinetic energy, the energy of motion.\nWhy: Pushing two like poles closer together takes work, and that work is stored in the system as potential energy.'),
  multi('s8-0543', P, KE, 'g8magnet', 'Compare Trials 1 and 5 in the data table. Select the TWO statements that the data support.',
    ['The heavier cart reached a greater top speed.', 'Both carts ended with the same kinetic energy.', 'The heavier cart ended with four times as much kinetic energy.', 'The cart with four times the mass reached half the top speed.', 'The starting gap was different in the two trials.'], [1, 3],
    'Step 1: Read the rows of the data table for Trial 1 and Trial 5 one column at a time.\nStep 2: Both trials start with a gap of 1 centimeter and end with 0.16 joule of kinetic energy.\nStep 3: The cart in Trial 5 has a mass of 2 kilograms, which is 4 times 0.5 kilogram. Its top speed is 0.4 meter per second, which is half of 0.8.\nWhy: The same arrangement of magnets stores the same energy. Kinetic energy depends on both mass and speed, so a cart with more mass has that energy at a lower speed.'),
  mc('s8-0544', P, PE2, 'g8magnet', 'Next, the student turns the magnet on the cart around. Now its south pole faces the north pole of the fixed magnet, and the two magnets pull toward each other. How can she store more potential energy in this new system?',
    ['Pull the cart farther from the fixed magnet and hold it there', 'Push the cart closer to the fixed magnet and hold it there', 'Let the two magnets touch', 'Take the blocks off the cart'],
    'Step 1: Ask which way the magnets would move on their own now.\nStep 2: In the trials in the table, the like poles pushed apart, so pushing them together stored energy. Now opposite poles pull together, so to store energy she must move the cart against that pull.\nStep 3: Pulling the cart farther away works against the pull, so more potential energy is stored. When she lets go, the cart speeds up toward the fixed magnet.\nWhy: This is like lifting a ball away from Earth. Moving two objects that attract each other farther apart stores potential energy in the system.'),
  write('s8-0545', P, PE2, 'g8magnet', 'A toy maker wants this launcher to send a 0.5-kilogram cart away with as much kinetic energy as possible. Explain how the cart should be set before it is let go, and where its kinetic energy comes from. Use data from the data table.',
    ['Which starting gap gave the most kinetic energy?', 'What is stored when the like poles are pushed close together?', 'What happens to that energy after the cart is let go?'],
    ['Says to start with the smallest gap and uses the data: a gap of 1 centimeter gave 0.16 joule, and a gap of 8 centimeters gave only 0.01 joule', 'Says that pushing the like poles closer together stores more potential energy in the system of the two magnets', 'Says the stored (potential) energy changes into the kinetic energy of the cart when it is let go'],
    'One good answer: The cart should start with the smallest gap between the magnets. In the data table, a gap of 1 centimeter gave the 0.5-kilogram cart 0.16 joule of kinetic energy, and a gap of 8 centimeters gave only 0.01 joule. Pushing the two north poles close together stores potential energy in the system of the two magnets. When the cart is let go, that stored energy changes into the kinetic energy of the cart.\n\nWhy: The arrangement of objects that push or pull on each other from a distance decides how much potential energy the system stores.'),

  // ===== The Bumper Test (Newton's third law and a design problem) =====
  mc('s8-0546', P, N3, 'g8bumper', 'In Trial 1, Cart A pushes on Cart B with an average force of 40 newtons. What does the data table show about the force of Cart B on Cart A?',
    ['It is also 40 newtons, and it points the opposite way.', 'It is zero, because Cart B does not move.', 'It is less than 40 newtons, because Cart B is clamped.', 'It is more than 40 newtons, because Cart B stops Cart A.'],
    'Step 1: Find Trial 1 in the data table and read both force columns.\nStep 2: The force on Cart A is 40 newtons, and the force on Cart B is 40 newtons.\nStep 3: Cart A pushes forward on Cart B, and Cart B pushes backward on Cart A with the same strength.\nWhy: When two objects collide, each pushes on the other with an equal force in the opposite direction.'),
  mc('s8-0547', P, N3, 'g8bumper', 'What pattern do Trials 1 to 4 show?',
    ['Each time the collision lasts twice as long, the average force is cut in half.', 'Each time the collision lasts twice as long, the average force doubles.', 'The average force is the same no matter how long the collision lasts.', 'A softer bumper makes the collision shorter.'],
    'Step 1: Read the time column and one force column of the data table together for Trials 1 to 4.\nStep 2: The times are 0.02, 0.04, 0.08 and 0.16 second. Each is twice the one before.\nStep 3: The forces are 40, 20, 10 and 5 newtons. Each is half of the one before.\nWhy: Cart A is stopped from the same speed every time. Stopping it over a longer time takes a smaller force.'),
  drop('s8-0548', P, N3, 'g8bumper', 'The team tests a new bumper that makes the collision with the clamped cart last 0.32 second. Complete the prediction.', 'If the pattern in Trials 1 to 4 continues, the average force on Cart A will be {0} newtons, and the average force on Cart B will be {1}.',
    [['10', '2.5'], ['larger', 'the same']], ['2.5', 'the same'],
    'Step 1: Find the trial with the longest collision so far and compare its time with 0.32 second.\nStep 2: Trial 4 lasted 0.16 second with a force of 5 newtons. A collision of 0.32 second lasts twice as long, so the force is half of 5 newtons, which is 2.5 newtons.\nStep 3: In every row of the data table the two force columns match, so the force on Cart B will be the same, 2.5 newtons.\nWhy: A longer collision means a smaller force, and the two carts always push on each other equally.'),
  multi('s8-0549', P, N3, 'g8bumper', 'Compare Trials 3 and 5 in the data table. Select the TWO statements that the data support.',
    ['When Cart B was free to roll, the force on Cart B was greater than the force on Cart A.', 'When Cart B was free to roll, the two carts still pushed on each other with equal forces.', 'The forces on two carts are equal only when one cart is clamped.', 'The collision lasted longer when Cart B was clamped.', 'The average force was smaller when Cart B was free to roll than when it was clamped.'], [1, 4],
    'Step 1: Read the rows of the data table for Trial 3 and Trial 5. Both use the thin foam.\nStep 2: In Trial 5 the forces are 7.5 and 7.5 newtons, so they are still equal, even though Cart B is free and has three times the mass.\nStep 3: 7.5 newtons is less than the 10 newtons of Trial 3. Both collisions lasted 0.08 second.\nWhy: The forces between two colliding objects are always equal and opposite, whatever their masses and whether or not one can move.'),
  mc('s8-0550', P, N3, 'g8bumper', 'The robot will carry eggs, which crack if the force on them is too large. Which bumper from Trials 1 to 4 is the best choice, and why?',
    ['Thick foam, because it makes the collision last the longest, so the force is the smallest', 'No bumper, because the collision is over the soonest', 'Cardboard tube, because its force is in the middle', 'Any of them, because the two carts always push on each other equally'],
    'Step 1: Decide what the design needs: the smallest force in a collision.\nStep 2: Read the force column of the data table for Trials 1 to 4: 40, 20, 10 and 5 newtons.\nStep 3: The smallest force, 5 newtons, comes with the thick foam, which made the collision last 0.16 second, the longest time.\nWhy: A bumper cannot make the two forces unequal, but it can make both of them smaller by making the collision last longer.'),
  write('s8-0551', P, N3, 'g8bumper', 'A classmate says, "When a heavy truck hits a small robot, the truck pushes harder on the robot than the robot pushes on the truck." Use the data to explain why the classmate is wrong. Then explain how a bumper can still protect the robot.',
    ['What do the two force columns show in every trial?', 'Does that change when one cart has more mass or is free to roll?', 'What does a soft bumper change?'],
    ['Uses the data: in every trial the force on Cart A equals the force on Cart B (for example 40 and 40 newtons, or 7.5 and 7.5 newtons)', 'Says two objects that collide always push on each other with equal forces in opposite directions, whatever their masses', 'Says a soft bumper makes the collision last longer, which makes the force smaller (for example 40 newtons with no bumper and 5 newtons with thick foam)'],
    'One good answer: The classmate is wrong, because two objects that collide always push on each other with equal forces in opposite directions. In every trial in the data table, the force on Cart A matched the force on Cart B, even though Cart B has three times the mass. In Trial 5, with Cart B free to roll, both forces were 7.5 newtons. A bumper still helps because it makes the collision last longer. With no bumper the force was 40 newtons, and with thick foam it was only 5 newtons.\n\nWhy: Newton\'s third law says the forces in a collision are equal and opposite. A good design lowers both forces by stretching out the time of the collision.'),

  // ===== Signals on a Noisy Wire (analog and digital signals) =====
  mc('s8-0552', P, DIG, 'g8signal', 'How many of the five signals in the data table were changed by noise on their way through the wire?',
    ['All five', 'Only the two analog signals', 'Only the three digital signals', 'None of them'],
    'Step 1: For each row of the data table, compare the signal that was sent with the signal that arrived.\nStep 2: 3.2 became 3.6 volts, 1.7 became 1.3, 5 became 4.6, 0 became 0.4 and 5 became 5.3.\nStep 3: In every row the signal that arrived is different from the signal that was sent, so all five were changed.\nWhy: Noise affects every signal on the wire, analog or digital. The difference is in what the receiver can do about it.'),
  mc('s8-0553', P, DIG, 'g8signal', 'Noise changed the digital signals too. Why did the receiver still record every digit correctly?',
    ['The receiver only has to decide which of two values each signal is closer to.', 'Noise cannot change a digital signal.', 'Digital signals travel too fast for noise to reach them.', 'The receiver measures digital signals more carefully than analog signals.'],
    'Step 1: Reread the rule the digital receiver follows.\nStep 2: A signal below 2.5 volts is recorded as 0, and a signal above 2.5 volts is recorded as 1.\nStep 3: In the data table, the digital signals arrived at 4.6, 0.4 and 5.3 volts. Each is still on the correct side of 2.5 volts, so the receiver recorded 1, 0 and 1, just as they were sent.\nWhy: A digital signal has only two allowed values, so small changes do not hide which value was sent.'),
  drop('s8-0554', P, DIG, 'g8signal', 'One digital signal arrives at 2.1 volts, and another arrives at 3.0 volts. Complete the sentence.', 'Using its rule, the receiver records the 2.1-volt signal as {0} and the 3.0-volt signal as {1}.',
    [['0', '1'], ['0', '1']], ['0', '1'],
    'Step 1: Find the receiver\'s rule in the second paragraph.\nStep 2: 2.1 volts is below 2.5 volts, so it is recorded as 0.\nStep 3: 3.0 volts is above 2.5 volts, so it is recorded as 1.\nWhy: The receiver does not keep the exact voltage. It only sorts each signal into one of two groups.'),
  multi('s8-0555', P, DIG, 'g8signal', 'Select the TWO statements that the data table support.',
    ['The analog signals arrived exactly as they were sent.', 'The analog receiver has no way to tell that the 3.6-volt signal was sent as 3.2 volts.', 'A digital signal can stand for only one digit, so digital signals cannot carry a message.', 'Noise of less than half a volt did not change any digit that the digital receiver recorded.', 'Noise made every signal weaker.'], [1, 3],
    'Step 1: Check each statement against the rows of the data table.\nStep 2: The analog receiver recorded 3.6 volts, the changed value. Because any value is allowed, 3.6 volts looks like a real signal.\nStep 3: The digital signals changed by 0.4, 0.4 and 0.3 volt, and the receiver still recorded 1, 0 and 1. Two signals, 3.6 and 5.3 volts, arrived stronger, not weaker.\nWhy: In an analog signal the noise becomes part of the message. In a digital signal, small noise can be ignored.'),
  mc('s8-0556', P, DIG, 'g8signal', 'During a storm, much stronger noise changes a digital signal by 3 volts. A signal sent as 5 volts arrives at 2 volts. What happens?',
    ['The receiver records a 0, so that digit is wrong.', 'The receiver still records a 1, because a digital signal cannot have an error.', 'The receiver records 2 volts.', 'The receiver records both a 0 and a 1.'],
    'Step 1: Apply the receiver\'s rule to the signal that arrived.\nStep 2: 2 volts is below 2.5 volts, so the receiver records a 0.\nStep 3: The digit that was sent was a 1, so this digit is wrong.\nWhy: Digital signals resist noise only while the noise is too small to push a signal across the dividing line. That is why the two values are set far apart.'),
  write('s8-0557', P, DIG, 'g8signal', 'A very long cable has several stations along it. Each station receives the signal and sends it on again. Explain why a digital message can pass through many stations and still arrive exactly right, while an analog signal gets a little worse at each station. Use the data.',
    ['What happens to an analog signal when noise is added? Can the receiver undo it?', 'What does the digital receiver do with a signal that noise has changed?', 'What can each station send on?'],
    ['Uses the data for analog: the signals arrived changed (for example 3.2 volts became 3.6 volts) and the receiver recorded the changed value, so the error stays and new noise is added at each station', 'Says the digital receiver decides between only two values, so 4.6 volts is still recorded as 1 and 0.4 volt as 0', 'Says each station can send out a fresh, exact 0-volt or 5-volt signal, so the noise does not build up'],
    'One good answer: Noise changes every signal a little. In the data table, the analog signal sent as 3.2 volts arrived as 3.6 volts, and the receiver recorded 3.6 volts because it cannot tell the noise from the signal. A station would send on the wrong value, and the next stretch of cable would add more noise. The digital receiver only decides between two values, so 4.6 volts is still read as 1 and 0.4 volt as 0. Each station can then send a fresh, exact 5 volts or 0 volts, so the noise never builds up.\n\nWhy: Digitized signals are a more reliable way to store and send information than analog signals.'),

  // ===== Hairier Leaves (choosing parents to change a trait) =====
  mc('s8-0558', L, BR, 'g8breed', 'What did the students do that made the average number of hairs rise in Line A?',
    ['In each generation they let only the plants with the most hairs become parents.', 'They gave Line A more light and water than Line B.', 'They changed the DNA of the plants with laboratory tools.', 'They rubbed the leaves so that more hairs would grow.'],
    'Step 1: Reread the second paragraph and find the one thing that was different between the two lines.\nStep 2: Both lines got the same soil, light and water. Only the way the parents were picked was different.\nStep 3: For Line A, only the 10 plants with the most hairs became parents in each generation.\nWhy: When people choose which plants become parents, the chosen trait becomes more common in the next generation. This is called selective breeding or artificial selection.'),
  mc('s8-0559', L, BR, 'g8breed', 'Why did the students also grow Line B?',
    ['To see what happens over the same generations when parents are not chosen for their hairs', 'To have extra seeds in case the plants in Line A died', 'To make the plants in Line A grow more hairs', 'To find out whether mustard plants need pollen to make seeds'],
    'Step 1: Ask what the students could not know if they had grown only Line A.\nStep 2: They could not tell whether the hairs rose because of their choice of parents or for some other reason, such as the classroom getting warmer.\nStep 3: Line B was treated the same way except that its parents were picked by chance. In the data table its average stayed near 8 hairs, so the rise in Line A came from choosing the parents.\nWhy: A comparison group that differs in only one way shows what that one difference causes.'),
  drop('s8-0560', L, BR, 'g8breed', 'Complete the explanation.', 'Choosing the parents changed Line A because the number of hairs is a trait that is {0}. Each plant gets its {1} from its parents.',
    [['inherited', 'learned'], ['genes', 'soil']], ['inherited', 'genes'],
    'Step 1: Ask how a trait of the parents can show up in the offspring.\nStep 2: Parents pass genes to their offspring in pollen and egg cells.\nStep 3: In the data table, the offspring of the hairiest parents had more hairs in every generation of Line A. So the trait is inherited, and the offspring got genes for many hairs from their parents.\nWhy: Selective breeding only works on traits that are passed from parents to offspring through genes.'),
  multi('s8-0561', L, BR, 'g8breed', 'Select the TWO statements that the data table support.',
    ['The average in Line A rose by the same number of hairs in every generation.', 'The average in Line B stayed close to 8 hairs in every generation.', 'Line B lost its hairs because its parents were picked by chance.', 'By Generation 4, the plants in Line A averaged more than twice as many hairs as the plants in Line B.', 'Both lines changed in the same way, so choosing the parents made no difference.'], [1, 3],
    'Step 1: In the data table, read the four generations of each line in order.\nStep 2: Line B goes 8, 8, 9, 8 hairs. It stays close to 8.\nStep 3: Line A goes 8, 12, 17, 21 hairs. In Generation 4, 21 is more than twice 8. The rises were 4, 5 and 4 hairs, so they were not all the same.\nWhy: The line whose parents were chosen changed, and the comparison line did not.'),
  mc('s8-0562', L, BR, 'g8breed', 'Scientists have another way to give a crop a desired trait. In genetic engineering, they use laboratory tools to change the DNA of an organism directly, for example by adding a gene from another kind of organism. How is that different from what the class did?',
    ['The class chose among traits the plants already had, and genetic engineering can add a gene the plants never had.', 'The class changed the DNA of each plant by hand, and genetic engineering does not change DNA.', 'Genetic engineering works only on animals, and choosing parents works only on plants.', 'Genetic engineering always takes more generations than choosing parents.'],
    'Step 1: Ask where the trait came from in the class\'s plants.\nStep 2: The passage says the number of hairs already differed from plant to plant. The class only chose which plants became parents.\nStep 3: In genetic engineering, scientists change the DNA itself. They can add a gene from another kind of organism, which choosing parents can never do.\nWhy: Both are technologies that let people influence the traits organisms inherit, but they work in different ways.'),
  write('s8-0563', L, BR, 'g8breed', 'A farmer wants wheat that stands up better in strong wind. Some of her wheat plants have thicker stems than others. Use what the class found to explain how she could get a field of thick-stemmed wheat, and what must be true about stem thickness for her plan to work.',
    ['Which plants should become the parents?', 'What should she do in the generations that follow? What do the data show?', 'What must be true about the trait?'],
    ['Says to save seed only from the plants with the thickest stems and grow the next crop from that seed', 'Says to repeat this for several generations and uses the data: in Line A the average rose from 8 to 21 hairs in four generations, while Line B stayed near 8', 'Says the plan works only if stem thickness is inherited (passed from parents to offspring through genes) and not caused only by soil, water or light'],
    'One good answer: The farmer should save seed only from the plants with the thickest stems and plant that seed the next year. She should do the same thing every year. In the data table, choosing the hairiest parents raised the average from 8 to 21 hairs in four generations, while the line with parents picked by chance stayed near 8. Her plan will work only if stem thickness is inherited, so that thick-stemmed parents pass genes for thick stems to their offspring.\n\nWhy: People can change the traits of crops and animals over generations by choosing the parents, as long as the trait is passed on through genes.'),

  // ===== Four Fossil Horses (patterns in the fossil record) =====
  mc('s8-0564', L, FOS, 'g8horses', 'How do scientists know that Hyracotherium lived long before Merychippus?',
    ['Its fossils are found in older rock layers.', 'Its fossils are larger.', 'It had more toes on each front foot.', 'It ate leaves instead of grass.'],
    'Step 1: Reread the first paragraph to see how scientists learn when a fossil animal lived.\nStep 2: They find the age of the rock layer that holds the fossil.\nStep 3: Hyracotherium fossils are in rock about 55 to 45 million years old. Merychippus fossils are in rock about 17 to 11 million years old, so Hyracotherium lived much earlier.\nWhy: The age and order of rock layers put the fossils in them in order through time.'),
  mc('s8-0565', L, FOS, 'g8horses', 'What pattern does the table show in the front feet of horses over time?',
    ['The number of toes went down, from four to three to one.', 'The number of toes went up, from one to three to four.', 'The number of toes stayed the same.', 'The number of toes went up and down with no pattern.'],
    'Step 1: Put the four horses in order from the oldest to the youngest. The table already lists them that way.\nStep 2: Read the toes column from top to bottom: 4, 3, 3, 1.\nStep 3: The number of toes on a front foot went down over time, from four to three to one.\nWhy: The fossil record shows body parts changing step by step over millions of years.'),
  drop('s8-0566', L, FOS, 'g8horses', 'Complete the explanation of the change in feeding.', 'The first grazing horse in the table lived at a time when {0} were spreading. Its tall teeth helped because gritty grass {1} teeth.',
    [['forests', 'grasslands'], ['sharpens', 'wears down']], ['grasslands', 'wears down'],
    'Step 1: Find the first grazer in the table and the time when it lived.\nStep 2: Merychippus lived about 17 to 11 million years ago. The passage says that between about 24 and 5 million years ago, forests shrank and grasslands spread.\nStep 3: The passage also says grass is gritty and wears teeth down. Tall teeth take longer to wear away.\nWhy: Changes in living things over time often match changes in their environment.'),
  multi('s8-0567', L, FOS, 'g8horses', 'Select the TWO statements that the fossil record in the table supports.',
    ['All four kinds of horses lived at the same time.', 'Horses changed over millions of years.', 'The first horses ate grass, and later horses ate leaves.', 'Horses with one toe on each front foot lived before horses with four toes.', 'Some kinds of horses that once lived are no longer alive.'], [1, 4],
    'Step 1: Check each statement against the columns of the table.\nStep 2: From about 55 million years ago to today, the toes changed from 4 to 1 and the feeding changed from browsing to grazing. So horses changed over millions of years.\nStep 3: Hyracotherium, Mesohippus and Merychippus each have an end date millions of years ago. Only Equus lives today, so the others have died out.\nWhy: The fossil record documents that kinds of living things appear, change and go extinct over the history of life.'),
  mc('s8-0568', L, FOS, 'g8horses', 'A scientist finds a new kind of fossil horse in rock that is 25 million years old. Based on the pattern in the table, how many toes did this horse most likely have on each front foot?',
    ['Three', 'One', 'Five', 'None'],
    'Step 1: Find where 25 million years ago fits between the rows of the table.\nStep 2: It falls after Mesohippus (about 37 to 32 million years ago) and before Merychippus (about 17 to 11 million years ago).\nStep 3: Both of those horses had 3 toes on a front foot, so a horse that lived between them most likely had 3 toes as well.\nWhy: Patterns in the fossil record let scientists make predictions about fossils that have not been found yet.'),
  write('s8-0569', L, FOS, 'g8horses', 'Use the table and the passage to explain how the fossil record shows that horses changed as their environment changed.',
    ['How did the toes change over time?', 'How did feeding change, and when?', 'What was happening to the land at that time?'],
    ['Uses the table: the toes on a front foot went from 4 (Hyracotherium) to 3 to 1 (Equus) over about 55 million years', 'Says early horses were browsers that ate leaves, and later horses (Merychippus, Equus) were grazers that ate grass', 'Links the change to the environment: forests shrank and grasslands spread between about 24 and 5 million years ago, and tall teeth last longer on gritty grass (or long legs help in open country)'],
    'One good answer: The fossils show horses changing over about 55 million years. The toes on a front foot went from 4 in Hyracotherium to 3 in Mesohippus and Merychippus and then to 1 in Equus. The early horses were browsers that ate leaves. Merychippus, which lived about 17 to 11 million years ago, was the first grazer. At that time the climate was getting cooler and drier, forests were shrinking and grasslands were spreading. Tall teeth lasted longer on gritty grass, so horses with them could live well in the new grasslands.\n\nWhy: The fossil record shows the change of life forms through time, and those changes often follow changes in the environment.')
];
for (const it of NEW) B.items.push(it);
}
// Simulations (items/sci-sim.js): these questions show the set's data as a simulation the child runs. On a state test
// without simulations the same figure is a finished data table. Sources are in the header of sci-sim.js.
{ const SIMQ = { 's8-0541': 'launcher', 's8-0542': 'launcher', 's8-0543': 'launcher', 's8-0545': 'launcher', 's8-0546': 'crash', 's8-0547': 'crash', 's8-0548': 'crash', 's8-0549': 'crash', 's8-0550': 'crash', 's8-0551': 'crash', 's8-0552': 'wire', 's8-0553': 'wire', 's8-0555': 'wire', 's8-0557': 'wire', 's8-0559': 'breed', 's8-0560': 'breed', 's8-0561': 'breed', 's8-0563': 'breed' };
  for (const it of window.OWL_BANK.S8.items) if (SIMQ[it.id] && !it.fig) it.fig = { k: 'sim', id: SIMQ[it.id] }; }
