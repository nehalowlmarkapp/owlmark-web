/* Grade 5 science for Florida, part 3 (2026-12-23). Loaded after s5-md2.js.

   WHY: Florida's Statewide Science Assessment asks about 8 Nature of Science questions on every 45-question test,
   and our Florida pool had only 21 of them, so a child who took three practice tests met the same ones again.
   This file adds 20 more. All are multiple choice with four options, like the state's test, and most give a short
   investigation with a data table.

   CHECKED BEFORE WRITING (2026-12-23):
   - Florida Department of Education, "Statewide Science Assessment Test Item Specifications, Grade 5"
     (https://www.fldoe.org/file/5663/SCIGR5TIS.pdf), read for the three assessed benchmarks and what they also assess:
       SC.5.N.1.1 (plan and carry out investigations; also observations, inferences and predictions, how an
         experiment differs from other investigations, and the control group);
       SC.5.N.2.1 (science is grounded in testable observations and explanations are linked with evidence; also
         opinion versus observation, and that real investigations do not follow one fixed set of steps);
       SC.5.N.2.2 (evidence should be replicable; also repeated trials, and why groups get different data when
         they use different tools or procedures).
     Its content limits are followed here: no question asks a child to name dependent or independent variables,
     to design a whole procedure, to calculate, to judge a hypothesis, or to put "the scientific method" in order,
     and every experiment has one control group.
   - NASA Science, "Wave Behaviors" (checked earlier for s4.js: dark surfaces absorb more light and get hotter),
     used only so that the made-up shirt data in s5-0603 point the right way.
   Every investigation, name and number here is made up for practice. The questions are Owlmark's own.
   Flags: nat keeps these off the Texas test; fl: 'n' = Nature of Science. */
{
const { mc } = window.OWL_SCI;
const B = window.OWL_BANK.S5;
const F = 'fme';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows }, fl: 'n' });
const N = { fl: 'n' };
const NEW = [
  // ----- SC.5.N.1.1: planning and carrying out investigations -----
  mc('s5-0590', F, 'SC.5.N.1.1', 'Students want to find out whether music helps bean plants grow. They set up two groups of plants, as shown in the table. Which group is the control group?',
    ['Group B, because it gets no music', 'Group A, because it gets music', 'Both groups, because both get water', 'Neither group, because plants cannot hear'],
    'Step 1: Look at the table for what is different between the groups. Only the "Music" column is different.\nStep 2: The group that gets the thing being tested is the test group.\nStep 3: The group that is left alone, with no music, is used for comparing. In the table that is Group B.\nWhy: A control group is the group that does not get the change being tested.',
    T(['Group', 'Music', 'Water each day', 'Sunlight'], [['A', '2 hours each day', '50 milliliters', 'Same window'], ['B', 'None', '50 milliliters', 'Same window']])),
  mc('s5-0591', F, 'SC.5.N.1.1', 'A class tests a new plant food. Ten pots get plant food mixed into the water. Ten other pots get plain water. All twenty pots have the same soil, the same kind of seed and the same amount of light. Why are the pots with plain water important?',
    ['They show how the plants grow without the plant food, so the two groups can be compared.', 'They make sure the class uses less plant food.', 'They give the class extra plants, so that some are left in case the other ones die early.', 'They prove that plant food always works.'],
    'Step 1: Ask what the class wants to know: does the plant food change how the plants grow?\nStep 2: To answer that, the class needs to know how the plants grow with no plant food at all.\nStep 3: The plain-water pots show that. Any difference between the groups can then be linked to the plant food.\nWhy: A control group gives something to compare the results with.', N),
  mc('s5-0592', F, 'SC.5.N.1.1', 'A student puts an ice cube on the sidewalk and writes four notes in her science notebook. The notes are in the table. Which note is an observation?',
    ['Note 2', 'Note 1', 'Note 3', 'Note 4'],
    'Step 1: An observation is something you see, hear, feel or measure.\nStep 2: Read each note in the table and ask: did she see or measure this, or is it an idea?\nStep 3: Note 2 gives what she saw and a time she measured. Note 1 explains why, Note 3 says what might happen next time, and Note 4 is what she likes.\nWhy: Observations are what actually happened. Explanations and guesses about the future are different kinds of notes.',
    T(['Note', 'What she wrote'], [['1', 'The ice melted because the sidewalk was hot.'], ['2', 'After 12 minutes the ice cube was a puddle.'], ['3', 'A bigger ice cube will take longer to melt.'], ['4', 'Melting ice is fun to watch.']])),
  mc('s5-0593', F, 'SC.5.N.1.1', 'Students find animal tracks in the mud beside a pond. One student writes four statements about the tracks. Which statement is an inference?',
    ['An animal walked to the pond to drink.', 'Each track has four toe marks.', 'Each track is about 6 centimeters long.', 'The tracks lead to the edge of the water.'],
    'Step 1: An observation is something the students can see or measure in the mud.\nStep 2: An inference is an explanation that uses the observations, but that nobody actually saw.\nStep 3: The students can count toe marks, measure the tracks and see where they lead. Nobody saw the animal or knows why it came.\nWhy: An inference explains observations. It is an idea, not something that was seen.', N),
  mc('s5-0594', F, 'SC.5.N.1.1', 'Four students each carry out a science investigation. The table tells what each student did. Which student did an experiment?',
    ['Mia', 'Leo', 'Ana', 'Sam'],
    'Step 1: In an experiment, one thing is changed on purpose and everything else is kept the same.\nStep 2: Read the table and look for a student who changed one thing and controlled the rest.\nStep 3: Mia changed only the amount of water and kept the plants, pots and light the same. Leo and Ana observed and counted without changing anything, and Sam built a model.\nWhy: An experiment has controlled variables. Other investigations, such as observing or making a model, do not.',
    T(['Student', 'What the student did'], [['Leo', 'Counted the birds at a feeder every morning for two weeks'], ['Mia', 'Gave three plants of the same kind different amounts of water and kept the pots and the light the same'], ['Ana', 'Looked at pond water through a microscope and drew what she saw'], ['Sam', 'Built a model of a volcano from clay']])),
  mc('s5-0595', F, 'SC.5.N.1.1', 'Students want to know which surface lets a toy car roll the farthest after it leaves a ramp. Their setup and results are in the table. What is the problem with their procedure?',
    ['The ramp was not the same height for every surface.', 'They used the same car each time.', 'They measured the distance in centimeters.', 'They tested more than two surfaces.'],
    'Step 1: The students want to compare surfaces, so the surface should be the only thing that changes.\nStep 2: Check each column of the table for something else that changed.\nStep 3: The car is the same in every row, but the ramp is 20 centimeters high for carpet and tile and 35 centimeters high for sandpaper.\nWhy: If two things change at once, nobody can tell which one caused the result.',
    T(['Surface', 'Car', 'Ramp height', 'Distance rolled'], [['Carpet', 'Red car', '20 centimeters', '45 centimeters'], ['Tile', 'Red car', '20 centimeters', '110 centimeters'], ['Sandpaper', 'Red car', '35 centimeters', '70 centimeters']])),
  mc('s5-0596', F, 'SC.5.N.1.1', 'A student heats a cup of water in sunlight and plans to measure its temperature every 2 minutes for 20 minutes. What is the best way for him to keep his records?',
    ['Write each time and temperature in a table as soon as he measures it.', 'Remember the temperatures and write them down the next day.', 'Write down only the first and the last temperature.', 'Write whether the water felt warm or cool each time.'],
    'Step 1: He will make many measurements, each one at a known time.\nStep 2: Good records keep every measurement, written down right away so that none is forgotten or mixed up.\nStep 3: A table with one column for the time and one for the temperature keeps the data in order.\nWhy: Scientists record data as they collect it, in an organized way, so that they and others can use it later.', N),
  mc('s5-0597', F, 'SC.5.N.1.1', 'Students put 20 seeds of the same kind in each of three trays and keep the trays at different temperatures. After one week they count the seeds that sprouted. Which statement is supported by the data in the table?',
    ['More seeds sprouted in the two warmer trays than in the coldest tray.', 'Seeds need light in order to sprout.', 'Every seed sprouts when it is kept at 30 °C.', 'The seeds in the coldest tray will sprout next week without any change.'],
    'Step 1: A statement is supported only if the numbers in the table show it.\nStep 2: Read the "Seeds that sprouted" column: 2 at 10 °C, 15 at 20 °C and 17 at 30 °C.\nStep 3: The two warmer trays had many more sprouted seeds than the coldest tray. Light was not tested, 17 is not all 20 seeds, and the table says nothing about next week.\nWhy: A conclusion has to match the data that were collected, and nothing more.',
    T(['Tray', 'Temperature', 'Seeds planted', 'Seeds that sprouted'], [['1', '10 °C', '20', '2'], ['2', '20 °C', '20', '15'], ['3', '30 °C', '20', '17']])),

  // ----- SC.5.N.2.1: testable observations, explanations linked with evidence -----
  mc('s5-0598', F, 'SC.5.N.2.1', 'Four students visit the same beach and each writes one sentence in a class journal. The sentences are in the table. Which student wrote an observation that other people could check?',
    ['Dev', 'Rosa', 'Tia', 'Ben'],
    'Step 1: An observation that can be checked is something that can be seen or measured again by someone else.\nStep 2: Read each sentence in the table and ask: could another person measure this?\nStep 3: Dev gives a temperature and a time. Another person could bring a thermometer and check it. The other three sentences tell what the students like or feel.\nWhy: Science is built on observations that can be tested, not on personal opinions.',
    T(['Student', 'Sentence'], [['Rosa', 'The beach is prettiest in the morning.'], ['Dev', 'The water was 24 °C at 9:00 in the morning.'], ['Tia', 'The waves were too scary today.'], ['Ben', 'Everyone should visit this beach.']])),
  mc('s5-0599', F, 'SC.5.N.2.1', 'Kai folds two paper airplanes. He tells the class that the airplane with longer wings stays in the air longer. What does Kai need so that his classmates can accept his explanation?',
    ['Flight times measured for both airplanes over several throws', 'A drawing of the airplane he likes best', 'A vote by the class on which airplane looks faster', 'A promise that he is telling the truth'],
    'Step 1: Kai has given an explanation, but so far it is only his statement.\nStep 2: In science an explanation has to be linked with evidence, which means data that others can look at.\nStep 3: Measured flight times for both airplanes would show whether the longer wings really stayed up longer.\nWhy: Scientists accept an explanation when the evidence supports it, not because someone says so.', N),
  mc('s5-0600', F, 'SC.5.N.2.1', 'A scientist spends two summers walking the same beach every morning. She counts the sea turtle nests she finds and marks each one on a map. She does not set up an experiment. Is her work science?',
    ['Yes, because she collects observations that can be used as evidence.', 'No, because science always needs an experiment.', 'No, because she works outside instead of in a laboratory.', 'Yes, because any walk on a beach is science.'],
    'Step 1: Think about what makes work scientific. It is not the place, and it is not one fixed list of steps.\nStep 2: She observes carefully, counts and records what she finds in the same way each day.\nStep 3: Her counts and maps are evidence that she and other scientists can study and check.\nWhy: Scientists investigate in many ways. Careful observations that give evidence are science, even without an experiment.', N),
  mc('s5-0601', F, 'SC.5.N.2.1', 'A class is choosing a question for a science investigation about flashlights. Which question can be answered by testing and measuring?',
    ['Which brand of battery keeps a flashlight lit for the longest time?', 'Which flashlight has the nicest color and the best shape for a child\'s hand?', 'Should every family own a flashlight?', 'Which flashlight is the most fun to use?'],
    'Step 1: A testable question is one that can be answered with observations or measurements.\nStep 2: Ask of each question: what would we measure?\nStep 3: The time a flashlight stays lit can be measured with a clock for each brand. "Nicest", "should" and "most fun" depend on what each person thinks.\nWhy: Science answers questions that can be tested with observations.', N),
  mc('s5-0602', F, 'SC.5.N.2.1', 'A website says that a new kind of shoe makes children jump higher. The website shows pictures of smiling children, but it does not show any test results. What should a scientific thinker decide?',
    ['The claim is not supported until there is evidence from tests.', 'The claim is true, because the children are smiling.', 'The claim is true, because it is on a website.', 'The claim is false, because shoes cannot be tested.'],
    'Step 1: The website makes a claim: the shoe makes children jump higher.\nStep 2: Look for the evidence. Pictures of smiling children do not show how high anyone jumped.\nStep 3: Without measurements of jumps with and without the shoe, nothing links the claim to evidence. The claim could be tested, so it is not proven false either.\nWhy: In science an explanation or claim must always be linked with evidence.', N),
  mc('s5-0603', F, 'SC.5.N.2.1', 'A student says that a black shirt warms up faster in sunlight than a white shirt. She puts a thermometer inside each shirt and leaves both in the Sun. Her data are in the table. Which statement uses evidence to support her explanation?',
    ['The black shirt went from 22 °C to 33 °C, while the white shirt went from 22 °C to 26 °C.', 'Black is a warmer-looking color than white.', 'Most people think that dark clothes feel hotter than white clothes on a sunny day in summer.', 'Her black shirt always feels cozy.'],
    'Step 1: Evidence is data from observations or measurements.\nStep 2: Look in the table for measurements. Both shirts started at 22 °C. After 10 minutes the black shirt was at 33 °C and the white shirt was at 26 °C.\nStep 3: Only one statement uses those numbers. The others tell what people think or feel.\nWhy: An explanation is supported by evidence, not by opinions.',
    T(['Shirt', 'Temperature at the start', 'Temperature after 10 minutes in the Sun'], [['White', '22 °C', '26 °C'], ['Black', '22 °C', '33 °C']])),

  // ----- SC.5.N.2.2: evidence should be replicable; repeated trials -----
  mc('s5-0604', F, 'SC.5.N.2.2', 'A student drops a rubber ball one time from a height of 1 meter and measures how high it bounces. Her teacher asks her to drop the ball several more times before she reports her result. Why?',
    ['One trial could include a mistake, and repeating shows whether the result can be trusted.', 'The ball bounces higher each time it is used, so the last drop is the one that should be reported.', 'One trial takes too little time for a science class.', 'Repeating the drop changes the height of 1 meter.'],
    'Step 1: With one trial, there is nothing to compare the result with.\nStep 2: She might have read the ruler wrong, or let the ball slip, and she would never know.\nStep 3: If several trials give results that are close together, the result is more likely to be right.\nWhy: Scientists repeat trials so that one mistake does not decide the result.', N),
  mc('s5-0605', F, 'SC.5.N.2.2', 'Three groups measure the mass of the same rock. Their results and notes are in the table. What best explains why Group C got a different result?',
    ['Group C used a different tool, and it was not set to zero first.', 'Group C measured a heavier rock.', 'Groups A and B made the same mistake when they read their tools.', 'The rock gained mass during the class.'],
    'Step 1: All three groups measured the same rock, so the rock itself cannot be the reason.\nStep 2: Compare the "Tool" and "Notes" columns of the table. Groups A and B used a balance and got 152 grams and 151 grams.\nStep 3: Group C used a spring scale and did not check that it started at zero. Its result, 170 grams, is far from the other two.\nWhy: When groups get different data, look for differences in their tools and procedures.',
    T(['Group', 'Tool', 'Mass of the rock', 'Notes'], [['A', 'Balance', '152 grams', 'Checked that the balance read zero first'], ['B', 'Balance', '151 grams', 'Checked that the balance read zero first'], ['C', 'Spring scale', '170 grams', 'Did not check the scale before measuring']])),
  mc('s5-0606', F, 'SC.5.N.2.2', 'A scientist finishes an investigation about how fast a kind of seaweed grows. When she writes her report, she lists her materials and describes every step she followed. Why does she include so much detail?',
    ['So that other scientists can repeat the investigation and see whether they get the same results', 'So that the report is longer than other reports', 'So that nobody else is able to do the investigation before she has finished all of her other work', 'So that she never has to measure seaweed again'],
    'Step 1: Other scientists will read her report and ask whether her results can be trusted.\nStep 2: The best way to check is to do the same investigation again.\nStep 3: They can only do that if they know exactly what she used and what she did.\nWhy: Evidence from an investigation should be replicable, which means that others can repeat it and check it.', N),
  mc('s5-0607', F, 'SC.5.N.2.2', 'Two groups measure how long an ice cube takes to melt. Both groups use ice cubes of the same size from the same tray. Their results are in the table. What best explains the different results?',
    ['The groups used different procedures.', 'The ice cubes were made of different materials.', 'One group used a clock and the other did not measure time.', 'Ice cubes melt at random.'],
    'Step 1: The ice cubes were the same size and came from the same tray, so the ice was the same.\nStep 2: Read the "What the group did" column of the table. Group 1 held the ice cube in a hand. Group 2 left it on a plate.\nStep 3: The groups did not follow the same steps, so they got 3 minutes and 14 minutes.\nWhy: To compare results, groups must follow the same procedure. Different procedures can give different data.',
    T(['Group', 'What the group did', 'Time to melt'], [['1', 'Held the ice cube in a hand', '3 minutes'], ['2', 'Left the ice cube on a plate on the desk', '14 minutes']])),
  mc('s5-0608', F, 'SC.5.N.2.2', 'Ms. Park\'s class finds that a paper towel of Brand X soaks up more water than Brand Y. Mr. Diaz\'s class repeats the investigation and finds the opposite. What should the two classes do next?',
    ['Compare their procedures and tools to look for differences, and then test again.', 'Decide that Ms. Park\'s class is right, because it was the first class that did the test.', 'Decide that Mr. Diaz\'s class is right, because it tested last.', 'Take a vote to choose the better result.'],
    'Step 1: The two classes should have gotten similar results if they did the same thing.\nStep 2: Since they did not, something was probably different: the amount of water, the size of the towel, the time or the measuring tool.\nStep 3: Comparing the steps side by side can show the difference. Testing again checks the result.\nWhy: Scientists check each other\'s evidence. When results disagree, they look for the reason and repeat the investigation.', N),
  mc('s5-0609', F, 'SC.5.N.2.2', 'A student drops a paper helicopter from the top of a bookshelf five times and measures how long it takes to reach the floor. Her results are in the table. What do the five trials show?',
    ['The times are close together, so she can trust the result more than she could with one trial.', 'The helicopter falls faster every time it is dropped.', 'Only the first trial is correct.', 'Five trials are a waste of time, because the first trial gave a time that is close to the others.'],
    'Step 1: Look down the "Time to fall" column of the table: 2.1, 2.0, 2.2, 2.1 and 2.1 seconds.\nStep 2: Ask whether the times jump around or stay close together. All five are within 0.2 second of each other.\nStep 3: Because the trials agree, the result is not likely to come from a single mistake.\nWhy: Repeated trials that give similar results make the evidence more reliable.',
    T(['Trial', 'Time to fall'], [['1', '2.1 seconds'], ['2', '2.0 seconds'], ['3', '2.2 seconds'], ['4', '2.1 seconds'], ['5', '2.1 seconds']]))
];
for (const it of NEW) { it.nat = true; it.flx = true; it.diff = it.fig || it.stem.length > 190 ? 2 : 1; B.items.push(it); }
}
