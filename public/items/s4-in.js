/* Indiana ILEARN Science, grade 4: the computer science part of the test.
   These questions are NOT added to the grade 4 science bank. They sit in window.OWL_IN_SCI[4] and reach a test only
   through the Indiana profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY (Indiana Department of Education, Indiana Assessment Framework: Science and Computer Science, Grade 4 test
   blueprint, published Summer 2023; Nick's folder /mnt/project-files/test-site-reference/indiana-ilearn/): the test has
   23 items that count, and about 16% of them are computer science: 8 stand-alone items on these grade 3 to 5 standards.
     Essential (1 or 2 items each): 3-5.DI.1 break a problem into parts; 3-5.DI.5 use data to show cause and effect,
       predict or communicate; 3-5.CD.2 troubleshoot simple hardware and software problems; 3-5.PA.2 design programs with
       sequences, events, loops and conditionals; 3-5.IC.1 positive and negative impacts of technology.
     Standard (0 or 1 item each): 3-5.DI.2 show data visually to support a claim; 3-5.DI.3 variables store and change
       data; 3-5.DI.4 data in different forms (words, symbols, digital displays of color); 3-5.CD.3 internal and external
       parts form a system; 3-5.CD.4 human intelligence and machine intelligence; 3-5.PA.3 test and debug.
   The released-items directory (August 2026) shows the computer science items as choose-two and table questions.

   Every question is Owlmark's own. The data in the tables are made up for practice. No state or vendor question was copied.

   READ BEFORE WRITING (2026-12-24):
   - Indiana Academic Standards for Computer Science, grades 3 to 5 (adopted June 2023), from the 2023 correlation guide:
     https://secure.in.gov/doe/files/2023-IAS-Correlation-Guide_-Computer-Science-Grades-3-5-.pdf
   - CSTA K-12 Computer Science Standards, revised 2017, Level 1B (grades 3 to 5) descriptive statements, which Indiana's
     standards follow closely: troubleshooting strategies (restart the device, check power and the network, close and
     reopen an app, check that sound is on, check Caps Lock); variables such as a score, lives or a countdown timer;
     events, conditionals and loops in simple programs; sorting data to make it clearer; predictions are only as good
     as the data behind them. https://portal.ct.gov/-/media/sde/cte/csta-k12-computer-science-standards-revised-2017.pdf
   - OpenStax, Introduction to Computer Science, section 5.1 Computer Systems Organization: hardware is the physical
     parts and software is the programs; the processor carries out a program's instructions; input devices such as a
     keyboard or microphone send information in, and output devices such as a screen or speaker send it out; storage
     keeps files for the long term. https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization
   Programs are described in plain words, the way a block-based language reads, and no product is named. */
{
const { mc, multi, drop } = window.OWL_SCI;
const C = 'cs';
// Plain skill names for the parent report (standard codes are never shown).
const SK = { '3-5.DI.1': 'Breaking a problem into parts', '3-5.DI.2': 'Showing data in graphs and tables', '3-5.DI.3': 'Variables in programs', '3-5.DI.4': 'Data as words, symbols and colors', '3-5.DI.5': 'Using data to explain and predict',
  '3-5.CD.2': 'Fixing simple computer problems', '3-5.CD.3': 'Parts of a computer system', '3-5.CD.4': 'How people and machines think', '3-5.PA.2': 'Loops, events and conditionals', '3-5.PA.3': 'Testing and fixing programs', '3-5.IC.1': 'How technology affects people' };
const X = code => ({ pe: code, diff: 2, cs: true, skill: SK[code] });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const grid = (id, code, stem, rows, opts, answer, why, x) => ({ id, cat: C, type: 'match', grid: true, align: { 'FL-BEST': code, TEKS: code }, stem, rows: rows.map(r => [r]), opts, answer: answer.map(k => opts[k]), why, ...X(code), ...(x || {}) });
const DI1 = '3-5.DI.1', DI2 = '3-5.DI.2', DI3 = '3-5.DI.3', DI4 = '3-5.DI.4', DI5 = '3-5.DI.5', CD2 = '3-5.CD.2', CD3 = '3-5.CD.3', CD4 = '3-5.CD.4', PA2 = '3-5.PA.2', PA3 = '3-5.PA.3', IC1 = '3-5.IC.1';

window.OWL_IN_SCI = window.OWL_IN_SCI || {};
window.OWL_IN_SCI[4] = [
  // ===== 3-5.DI.1 Break a problem into smaller parts (essential) =====
  mc('in4c-101', C, DI1, 'A class wants to make a digital birthday card with a picture, a message and a song. What is the best way to break this big job into smaller parts?',
    ['Make the picture, write the message and add the song as three small jobs, then put the parts together', 'Start clicking and hope the card turns out well', 'Work only on the song, because it is the hardest part, and leave out the picture and the message if time runs out', 'Make three different cards and pick one later'],
    'Step 1: List what the finished card must have. Count the parts.\nStep 2: The card needs a picture, a message and a song. Each one can be a small job of its own.\nStep 3: The best plan is to make the picture, write the message and add the song as three small jobs, then put the parts together.\nWhy: A big problem is easier to solve when it is broken into smaller parts that can be done one at a time.', X(DI1)),
  multi('in4c-102', C, DI1, 'A student is planning a program for a math quiz game. Select the TWO jobs that are smaller parts of making the game.',
    ['Show a question on the screen', 'Buy a faster computer', 'Check whether the player\'s answer is right', 'Choose a name for the class pet', 'Paint the classroom door'], [0, 2],
    'Step 1: Ask of each choice, "Does the quiz game need this in order to work?"\nStep 2: A quiz game must show a question on the screen, and it must check whether the player\'s answer is right. Those are two parts of the game.\nStep 3: A faster computer, a name for the class pet and a painted door are not parts of the game.\nWhy: Breaking a problem down means finding the smaller jobs that together make the whole thing work.', X(DI1)),
  grid('in4c-103', DI1, 'A team is writing a program for a robot that waters a plant when the soil is dry. For each job, choose whether it is a part of this problem.',
    ['Find out whether the soil is dry', 'Move the watering arm over the plant', 'Choose a new color for the classroom walls', 'Stop the water after a few seconds'],
    ['A part of the problem', 'Not a part of the problem'], [0, 0, 1, 0],
    'Step 1: Read what the robot must do: water a plant when the soil is dry. Then test each row against that.\nStep 2: The robot must find out whether the soil is dry, move the watering arm over the plant, and stop the water after a few seconds. Those three rows are parts of the problem.\nStep 3: Choosing a color for the walls has nothing to do with watering, so that row is not a part of the problem.\nWhy: A big problem is solved by listing the smaller jobs it needs and leaving out jobs it does not need.', X(DI1)),
  drop('in4c-104', C, DI1, 'A group must build a game with a moving character, a score and three levels. Complete the sentences.',
    'The group should first {0}. This helps because each small part is {1}.',
    [['break the game into smaller parts', 'build the whole game in one step', 'pick the game\'s name and stop'], ['easier to build and to test', 'harder to understand', 'no longer needed']], ['break the game into smaller parts', 'easier to build and to test'],
    'Step 1: Think about how many different things this game has to do.\nStep 2: The game needs a moving character, a score and three levels. The group should first break the game into smaller parts.\nStep 3: A small part, such as the score, is easier to build and to test than the whole game at once.\nWhy: Breaking a problem into parts lets people solve one piece at a time and then join the pieces.', X(DI1)),

  // ===== 3-5.DI.5 Use data: cause and effect, predictions (essential) =====
  mc('in4c-201', C, DI5, 'A class programs a robot to roll at a steady speed. The table shows how far the robot has gone. If the pattern continues, how far will the robot have gone after 10 seconds?',
    ['100 centimeters', '60 centimeters', '80 centimeters', '120 centimeters'],
    'Step 1: Look down the table. Find how much the distance grows every 2 seconds.\nStep 2: The table shows 20, 40 and 60 centimeters at 2, 4 and 6 seconds. The robot goes 20 centimeters every 2 seconds, which is 10 centimeters each second.\nStep 3: At 10 seconds the robot will have gone 10 × 10 = 100 centimeters.\nWhy: A pattern in data can be used to predict what will happen next.',
    { ...X(DI5), fig: tbl(['Time', 'Distance from the start'], [['2 seconds', '20 centimeters'], ['4 seconds', '40 centimeters'], ['6 seconds', '60 centimeters']], 'Robot test') }),
  mc('in4c-202', C, DI5, 'Students test one tablet four times. Each time they set the screen to a different brightness and time how long a full battery lasts. Which claim does the table support?',
    ['The brighter the screen, the sooner the battery runs out', 'The brighter the screen, the longer the battery lasts', 'The brightness of the screen has no effect on the battery', 'The battery always lasts 10 hours'],
    'Step 1: Read the table from the dimmest screen to the brightest. Watch what happens to the hours.\nStep 2: The table shows 10 hours at 25% brightness, then 8, 6 and 4 hours as the screen gets brighter. More brightness goes with fewer hours.\nStep 3: So the table supports this claim: the brighter the screen, the sooner the battery runs out.\nWhy: Data can show cause and effect. Here a brighter screen uses more energy, so the battery is used up faster.',
    { ...X(DI5), fig: tbl(['Screen brightness', 'How long the battery lasted'], [['25%', '10 hours'], ['50%', '8 hours'], ['75%', '6 hours'], ['100%', '4 hours']], 'Tablet battery test') }),
  drop('in4c-203', C, DI5, 'A sensor outside a school records the temperature at noon each day. Use the table to complete the sentences.',
    'From Monday to Thursday, the noon temperature {0}. If the pattern continues, the noon temperature on Friday will be about {1}.',
    [['went up 2 degrees each day', 'went down 2 degrees each day', 'stayed the same'], ['26 degrees Celsius', '24 degrees Celsius', '18 degrees Celsius']], ['went up 2 degrees each day', '26 degrees Celsius'],
    'Step 1: Compare each day in the table with the day before it.\nStep 2: The table shows 18, 20, 22 and 24 degrees Celsius. The noon temperature went up 2 degrees each day.\nStep 3: Two more than Thursday\'s 24 is 26, so Friday at noon will be about 26 degrees Celsius if the pattern continues.\nWhy: Data collected over time can show a pattern, and the pattern can be used to predict what comes next.',
    { ...X(DI5), fig: tbl(['Day', 'Temperature at noon'], [['Monday', '18 degrees Celsius'], ['Tuesday', '20 degrees Celsius'], ['Wednesday', '22 degrees Celsius'], ['Thursday', '24 degrees Celsius']], 'School weather sensor') }),
  multi('in4c-204', C, DI5, 'A student wants to use a survey to predict which lunch the school should cook most often. Select the TWO things that would make her prediction more trustworthy.',
    ['Ask many students from every grade', 'Ask only her two best friends', 'Record every answer carefully and correctly', 'Guess the result before asking anyone', 'Ask students about their favorite color instead'], [0, 2],
    'Step 1: Think about what makes data good enough to trust: how much there is and whether it is correct.\nStep 2: Asking many students from every grade gives enough data about the whole school. Recording every answer carefully and correctly keeps mistakes out of the data.\nStep 3: Two friends are too few, a guess is not data, and favorite colors do not answer the question about lunch.\nWhy: A prediction is only as good as the data behind it. Too little data or wrong data leads to a poor prediction.', X(DI5)),

  // ===== 3-5.CD.2 Troubleshoot hardware and software problems (essential) =====
  mc('in4c-301', C, CD2, 'A tablet plays a video, but there is no sound. What is the best thing to check first?',
    ['Whether the volume is turned all the way down or muted', 'Whether the tablet should be replaced with a new one', 'Whether every video on the tablet should be deleted and saved again', 'Whether the tablet can be taken apart'],
    'Step 1: Start with the simplest thing that could cause the problem and that is easy to undo.\nStep 2: The picture works and only the sound is missing. The simplest cause is that the volume is turned all the way down or muted.\nStep 3: Check the volume first. Buying a new tablet, deleting videos or taking the tablet apart are big steps that may not fix anything.\nWhy: Good troubleshooting begins with quick, simple checks before trying anything harder.', X(CD2)),
  multi('in4c-302', C, CD2, 'A laptop screen stays black, and the laptop will not turn on. Select the TWO things to check first.',
    ['Is the charger plugged in to the laptop and to the wall?', 'Is the keyboard the right color?', 'Was the power button held down long enough?', 'Are the games on the laptop in ABC order?', 'Is the desk the right height?'], [0, 2],
    'Step 1: Ask what a laptop needs before it can start at all.\nStep 2: A laptop needs power, so check that the charger is plugged in to the laptop and to the wall. It also needs to be switched on, so check that the power button was held down long enough.\nStep 3: The color of the keyboard, the order of the games and the height of the desk cannot stop a laptop from turning on.\nWhy: Checking power is one of the most common troubleshooting steps for a device that will not start.', X(CD2)),
  grid('in4c-303', CD2, 'Three students each have a problem with a computer. Choose the best first step for each problem.',
    ['No website will load on any device in the house', 'Everything typed comes out IN CAPITAL LETTERS', 'A drawing app has frozen and will not respond'],
    ['Check the Wi-Fi or network connection', 'Check whether Caps Lock is on', 'Close the app and open it again'], [0, 1, 2],
    'Step 1: For each problem, ask which part is most likely not working: the network, the keyboard or one app.\nStep 2: When no website loads on any device, the network is the likely cause, so check the Wi-Fi or network connection. When typing comes out in capital letters, check whether Caps Lock is on.\nStep 3: When one app has frozen, close the app and open it again.\nWhy: Each kind of problem has a simple first check. Matching the check to the problem saves time.', X(CD2)),
  mc('in4c-304', C, CD2, 'A wireless mouse stops moving the pointer on the screen. A student wants to find out what is wrong. Which plan is the best troubleshooting?',
    ['Try one fix at a time and test the mouse after each one', 'Change five things at once to save time, and then test the mouse', 'Click the mouse faster and faster', 'Wait a week without telling anyone'],
    'Step 1: Think about how the student will know which fix solved the problem.\nStep 2: If she tries one fix at a time and tests the mouse after each one, she will know exactly which fix worked. She might change the batteries, then test. She might turn the mouse off and on, then test.\nStep 3: Changing five things at once hides which one mattered. Clicking faster or waiting does not fix anything.\nWhy: Troubleshooting works best as a careful test: change one thing, check the result, then try the next thing.', X(CD2)),

  // ===== 3-5.PA.2 Programs with sequences, events, loops and conditionals (essential) =====
  mc('in4c-401', C, PA2, 'A student writes this program for a drawing robot:\nWhen the start button is pressed, repeat 4 times: move forward 10 steps, then turn right a quarter turn.\nWhat shape does the robot draw?',
    ['A square', 'A triangle', 'A straight line', 'A circle'],
    'Step 1: Act out the two steps inside the loop once. Then count how many times the loop repeats.\nStep 2: Each time through the loop, the robot draws one side 10 steps long and makes a quarter turn. The loop repeats 4 times, so there are 4 equal sides and 4 quarter turns.\nStep 3: Four equal sides with square corners make a square.\nWhy: A loop repeats the same steps. Repeating "draw a side, make a quarter turn" four times brings the robot back to where it started.', X(PA2)),
  drop('in4c-402', C, PA2, 'A student is making a game with a cat that catches fish. Complete the sentences about two parts of her program.',
    'The part "if the cat touches a fish, then add 1 to the score" is {0}. The part "when the space key is pressed, jump" begins with {1}.',
    [['a conditional', 'a loop', 'a variable name'], ['an event', 'a loop', 'a bug']], ['a conditional', 'an event'],
    'Step 1: Look for the key words. One part starts with "if". The other starts with "when".\nStep 2: "If the cat touches a fish, then add 1 to the score" checks whether something is true before it acts. That is a conditional.\nStep 3: "When the space key is pressed" waits for something to happen and then starts the action. Pressing the key is an event.\nWhy: A conditional lets a program choose what to do. An event tells a program when to start doing it.', X(PA2)),
  mc('in4c-403', C, PA2, 'A student wants a character to say "Hello!" 10 times. Which design is best?',
    ['Put one "say Hello!" step inside a loop that repeats 10 times', 'Write ten different programs', 'Use a conditional that checks the color of the character 10 times', 'Use an event with no steps after it'],
    'Step 1: Notice that the same step happens again and again. Ask which kind of program part repeats steps.\nStep 2: A loop repeats steps. One "say Hello!" step inside a loop that repeats 10 times makes the character say it 10 times.\nStep 3: Ten programs is far more work, a conditional only makes a choice, and an event with no steps does nothing.\nWhy: A loop is the best tool when the same steps must run many times.', X(PA2)),
  mc('in4c-404', C, PA2, 'A student designs a program for a toy traffic light. The light should show green for 5 seconds, then yellow for 2 seconds, then red for 5 seconds, and keep going until the stop button is pressed. Which design fits?',
    ['Put the green, yellow and red steps in that order inside a loop that repeats until the stop button is pressed', 'Put the three steps in any order, with no loop', 'Use only a conditional that checks the color of a toy car', 'Put the green, yellow and red steps in that order one time, and end the program as soon as the red light has been on for 5 seconds'],
    'Step 1: Find two things in the plan: the order of the lights, and the words "keep going until".\nStep 2: The lights must come in order: green, yellow, red. Steps in a fixed order are a sequence.\nStep 3: The pattern must keep going until the stop button is pressed, so the sequence goes inside a loop that repeats until the stop button is pressed.\nWhy: Programs are built by combining parts. Here a sequence sets the order and a loop makes it repeat.', X(PA2)),
  grid('in4c-405', PA2, 'Three parts of a program are shown. Choose the name for each part.',
    ['"When the mouse is clicked"', '"Repeat 6 times"', '"If the score is greater than 10, then show You win!"'],
    ['An event', 'A loop', 'A conditional'], [0, 1, 2],
    'Step 1: Read the first word or two of each part: "when", "repeat" and "if".\nStep 2: "When the mouse is clicked" waits for something to happen, so it is an event. "Repeat 6 times" runs steps again and again, so it is a loop.\nStep 3: "If the score is greater than 10, then show You win!" checks whether something is true before acting, so it is a conditional.\nWhy: Events start actions, loops repeat actions, and conditionals choose between actions.', X(PA2)),

  // ===== 3-5.IC.1 Positive and negative impacts of technology (essential) =====
  grid('in4c-501', IC1, 'Technology changes people\'s lives in good ways and bad ways. Choose whether each example shows a positive effect or a negative effect.',
    ['A grandparent who lives far away sees the family on a video call', 'A student stays up very late playing games and is too tired to learn at school', 'A map app helps a driver find the nearest hospital quickly', 'Someone posts an unkind comment about a classmate online'],
    ['A positive effect', 'A negative effect'], [0, 1, 0, 1],
    'Step 1: For each row, ask whether a person is helped or harmed.\nStep 2: The video call helps a family stay close, and the map app helps a driver reach a hospital quickly. Those two rows show positive effects.\nStep 3: Losing sleep to games harms a student\'s learning, and an unkind comment hurts a classmate. Those two rows show negative effects.\nWhy: The same technology can help or harm. It depends on how people use it.', X(IC1)),
  mc('in4c-502', C, IC1, 'Which sentence describes both a positive effect and a negative effect of smartphones?',
    ['People can reach each other quickly, but too much screen time can take time away from sleep and play', 'Smartphones are small and come in many colors', 'Smartphones need to be charged', 'People can call each other and send each other messages, and they can take pictures and share them with their family'],
    'Step 1: Look for a sentence with two sides: one good effect on people and one bad effect on people.\nStep 2: "People can reach each other quickly" is a positive effect. "Too much screen time can take time away from sleep and play" is a negative effect. One sentence has both.\nStep 3: The other choices only describe the phone or name good uses. None of them gives a harm.\nWhy: Looking at technology fairly means seeing its benefits and its costs.', X(IC1)),
  multi('in4c-503', C, IC1, 'Shopping online has changed how people in a town buy things. Select the TWO statements that describe effects on the town.',
    ['People who cannot travel easily can have what they need delivered', 'Computers no longer need electricity', 'Some local stores may lose customers', 'Packages arrive the same second they are ordered', 'No one in the town uses money anymore'], [0, 2],
    'Step 1: Cross out any statement that is not true. Then ask how the true ones change life in the town.\nStep 2: People who cannot travel easily can have what they need delivered. That is a positive effect.\nStep 3: Some local stores may lose customers when people buy online instead. That is a negative effect. The other three statements are not true.\nWhy: A new technology affects a whole community, and its effects can be good for some people and hard for others.', X(IC1)),
  mc('in4c-504', C, IC1, 'A town replaces its paper library cards with a phone app. Who is most likely to be left out by this change?',
    ['People who do not have a smartphone or internet access', 'People who read many books', 'People who live close to the library', 'People who visit the library on weekends instead of school days'],
    'Step 1: Ask what a person must have in order to use the new app.\nStep 2: The app needs a smartphone and an internet connection. People who do not have a smartphone or internet access cannot use it.\nStep 3: Reading many books, living close by or visiting on weekends does not stop anyone from using the app.\nWhy: A technology that helps many people can leave out people who cannot get it. That is one of its negative effects on a community.', X(IC1)),

  // ===== 3-5.DI.2 Show data visually to support a claim =====
  mc('in4c-601', C, DI2, 'A student records how many minutes she reads each day. Which display would best show how her reading changed from day to day?',
    ['A bar graph with the days along the bottom and the minutes up the side', 'A list of the books on her shelf', 'A drawing of her favorite book', 'One number that tells the total of all the minutes she read in the week'],
    'Step 1: Decide what the display must let a reader compare.\nStep 2: The table has a number of minutes for each of five days. To see change from day to day, each day needs its own mark that can be compared with the others.\nStep 3: A bar graph with the days along the bottom and the minutes up the side does this. A list of books, a drawing or one total hides the change.\nWhy: A good display is chosen to fit the data and to make the pattern easy to see.',
    { ...X(DI2), fig: tbl(['Day', 'Minutes of reading'], [['Monday', '20'], ['Tuesday', '25'], ['Wednesday', '15'], ['Thursday', '30'], ['Friday', '35']], 'Reading log') }),
  mc('in4c-602', C, DI2, 'A class makes this claim: "Most students in our class come to school by bus." Which display would best support the claim?',
    ['A bar graph of all four ways to come to school, where the bus bar is the tallest', 'A bar graph of the other three ways to come to school, with a note that says the bus was left out', 'A photo of one bicycle', 'A list of the teachers\' names'],
    'Step 1: Read the table and find the largest number. Then ask which display lets a reader see that number beside the others.\nStep 2: The table shows 14 students come by bus, 6 by car, 4 walk and 2 ride a bike. Bus is the largest group.\nStep 3: A bar graph of all four ways, where the bus bar is the tallest, lets a reader compare the groups and see that the claim is true.\nWhy: A display supports a claim when it shows all of the data and makes the important comparison clear.',
    { ...X(DI2), fig: tbl(['How students come to school', 'Number of students'], [['Bus', '14'], ['Car', '6'], ['Walk', '4'], ['Bike', '2']], 'Class survey') }),
  drop('in4c-603', C, DI2, 'A class votes on a name for the school robot. The votes are typed into a table in the order the names were suggested. Complete the sentences.',
    'Sorting the table {0} makes it easy to see {1}.',
    [['from the most votes to the fewest', 'by the color of the paper', 'in a mixed-up order'], ['which name is the most popular', 'who built the robot', 'how tall the robot is']], ['from the most votes to the fewest', 'which name is the most popular'],
    'Step 1: Look at the votes in the table. Ask what order would put the winner at the top.\nStep 2: The table shows Bolt 5, Sparky 11, Gizmo 8 and Pixel 2. Sorting the table from the most votes to the fewest puts Sparky first.\nStep 3: Then it is easy to see which name is the most popular.\nWhy: Organizing data, for example by sorting it, makes a pattern easier to see and to explain.',
    { ...X(DI2), fig: tbl(['Name', 'Votes'], [['Bolt', '5'], ['Sparky', '11'], ['Gizmo', '8'], ['Pixel', '2']], 'Votes for the robot\'s name') }),

  // ===== 3-5.DI.3 Variables store and change data =====
  mc('in4c-701', C, DI3, 'In a game, a variable named score starts at 0. Each time the player collects a coin, the program adds 5 to score. The player collects 3 coins. What is the value of score now?',
    ['15', '3', '5', '8'],
    'Step 1: Start with the first value of score. Then change it once for each coin.\nStep 2: score starts at 0. After the first coin it is 5, after the second coin it is 10, and after the third coin it is 15.\nStep 3: The value of score is now 15.\nWhy: A variable stores a value, and a program can change that value while it runs.', X(DI3)),
  mc('in4c-702', C, DI3, 'In a game, a variable named lives starts at 3. Each time the player touches a spike, the program takes 1 away from lives. The player touches a spike 2 times. What is the value of lives now?',
    ['1', '2', '3', '5'],
    'Step 1: Start with the first value of lives. Then change it once for each spike.\nStep 2: lives starts at 3. After the first spike it is 2. After the second spike it is 1.\nStep 3: The value of lives is now 1.\nWhy: A variable keeps track of information that changes, such as the number of lives left in a game.', X(DI3)),
  drop('in4c-703', C, DI3, 'A student adds a countdown timer to her game. The timer uses a variable named time. Complete the sentences.',
    'A variable is {0}. In the countdown timer, the value of time must {1}.',
    [['a named place that stores a value', 'a mistake in a program', 'a picture on the screen'], ['change as the program runs', 'stay the same forever', 'be erased before the game starts']], ['a named place that stores a value', 'change as the program runs'],
    'Step 1: Think about what a timer shows from one second to the next.\nStep 2: A variable is a named place that stores a value. Here the name is time and the value is the number of seconds left.\nStep 3: A countdown shows a smaller number each second, so the value of time must change as the program runs.\nWhy: Programs use variables to store information and to change it when something happens.', X(DI3)),

  // ===== 3-5.DI.4 Data in different forms =====
  grid('in4c-801', DI4, 'A weather app shows that it will rain in three different ways. Choose the form of data each one uses.',
    ['The word "Rainy" under today\'s date', 'A small picture of a cloud with raindrops', 'A map with the rainy area shaded blue'],
    ['Words', 'A symbol', 'Color on a digital display'], [0, 1, 2],
    'Step 1: For each row, ask how the message reaches your eyes: by reading, by a small picture or by a color.\nStep 2: "Rainy" is read, so it uses words. A small picture of a cloud with raindrops stands for rain, so it is a symbol.\nStep 3: A map with the rainy area shaded blue uses color on a digital display.\nWhy: The same data can be shown in different forms that people understand.', X(DI4)),
  mc('in4c-802', C, DI4, 'The battery picture on a tablet turns red when the battery is almost empty. What does the red color do?',
    ['It shows data, the low battery level, in a form people can understand at a glance', 'It makes the battery last longer, because a red picture uses less power than a green one', 'It shows that the tablet is broken', 'It makes the screen brighter'],
    'Step 1: Ask what the tablet knows about its battery and how it tells the person using it.\nStep 2: The tablet measures how much charge is left. That measurement is data. The tablet shows the data with a color instead of a number.\nStep 3: So the red color shows data, the low battery level, in a form people can understand at a glance.\nWhy: Colors on a screen are one of the forms that data can take.', X(DI4)),
  mc('in4c-803', C, DI4, 'One crosswalk signal shows the word WALK. Another crosswalk signal shows a white picture of a person walking. Which statement is true?',
    ['Both give the same information in different forms: one with a word and one with a symbol', 'They give different information, because one has letters', 'Only the signal with the word gives information, because a picture cannot tell a person what to do', 'Neither signal gives any information'],
    'Step 1: Ask what each signal tells a person waiting at the corner.\nStep 2: Both signals tell the person that it is time to cross. The information is the same.\nStep 3: One signal uses a word and the other uses a picture that stands for walking, which is a symbol. So both give the same information in different forms.\nWhy: Data can be represented with words, symbols or colors, and people can understand each form.', X(DI4)),

  // ===== 3-5.CD.3 Internal and external parts work as a system =====
  grid('in4c-901', CD3, 'The parts of a computer do different jobs. Choose the job of each part.',
    ['Keyboard', 'Speaker', 'Processor', 'Microphone'],
    ['Sends information into the computer', 'Sends information out of the computer', 'Carries out the program\'s instructions'], [0, 1, 2, 0],
    'Step 1: For each part, ask which way the information moves: in, out, or neither.\nStep 2: A keyboard and a microphone take in key presses and sound, so they send information into the computer. A speaker plays sound, so it sends information out of the computer.\nStep 3: The processor is inside the computer. It carries out the program\'s instructions.\nWhy: A computer is a system. Input parts, the processor and output parts each do one job, and together they get the work done.', X(CD3)),
  mc('in4c-902', C, CD3, 'A student presses the A key, and the letter A appears on the screen. Which statement best describes how the parts worked together?',
    ['The keyboard sent the key press to the processor, the processor followed the program, and the screen showed the letter', 'The screen sent the letter to the keyboard, the keyboard sent it to the speaker, and the speaker told the processor which key it was', 'The keyboard showed the letter without any other part', 'The speaker told the screen what to show'],
    'Step 1: Follow the information from the student\'s finger to the student\'s eyes.\nStep 2: The key press starts at the keyboard, which is an input part. It goes to the processor inside the computer, which follows the program\'s instructions.\nStep 3: The result goes to the screen, an output part, which shows the letter. So the keyboard sent the key press to the processor, the processor followed the program, and the screen showed the letter.\nWhy: The outside parts and the inside parts of a computer depend on each other and work as one system.', X(CD3)),
  mc('in4c-903', C, CD3, 'Which part is inside a laptop and keeps saved files even after the laptop is turned off?',
    ['The storage drive', 'The screen', 'The keyboard', 'The mouse'],
    'Step 1: Sort the parts into two groups: parts you touch or look at on the outside, and parts hidden inside.\nStep 2: The screen, the keyboard and the mouse are outside parts for seeing and for sending information in. None of them keeps files.\nStep 3: The storage drive is inside the laptop. It keeps saved files even when the power is off.\nWhy: Each part of a computer system has its own job, and storage is the part that keeps information for later.', X(CD3)),

  // ===== 3-5.CD.4 Human intelligence and machine intelligence =====
  mc('in4c-1001', C, CD4, 'A voice assistant answers the question "What is the weather today?" Which statement best describes how it does this?',
    ['It follows programs and uses patterns from a large amount of data, but it does not understand or feel the way a person does', 'It looks out of a window and decides what it thinks', 'It feels cold or warm, just as a person does, and it chooses its words by thinking about what the person would like to hear', 'It asks a person each time and repeats the answer'],
    'Step 1: Ask where a machine\'s answer comes from: from feelings and experience, or from instructions and data.\nStep 2: A voice assistant is a computer. It follows programs that match the sounds of the question to words and then find weather data.\nStep 3: So it follows programs and uses patterns from a large amount of data, but it does not understand or feel the way a person does.\nWhy: Machines can seem smart because people programmed them and gave them data. Human intelligence also includes feeling and understanding.', X(CD4)),
  grid('in4c-1002', CD4, 'People and machines are good at different things. For each example, choose the better match.',
    ['Feeling proud after helping a friend', 'Sorting 10,000 photos by date in a few seconds', 'Changing a game rule because the old rule seemed unfair to a new player', 'Doing the same step a million times in exactly the same way'],
    ['Human intelligence', 'Something machines do well'], [0, 1, 0, 1],
    'Step 1: For each row, ask whether it needs feelings and judgment, or speed and exact repeating.\nStep 2: Feeling proud and deciding that a rule is unfair need feelings and judgment. Those two rows match human intelligence.\nStep 3: Sorting 10,000 photos in seconds and doing a step a million times the same way need speed and exact repeating. Those two rows are things machines do well.\nWhy: Machines follow instructions quickly and without getting tired. People understand, feel and make judgments in new situations.', X(CD4)),
  mc('in4c-1003', C, CD4, 'A photo app is built to name what is in a picture. It labels a picture of a blueberry muffin as "puppy." What does this mistake show about the app?',
    ['It matches patterns it learned from example pictures, so it can make a mistake a person would not make', 'It was playing a joke on the person', 'It was hungry when it looked at the picture', 'It has never been given any pictures to learn from, so it names every picture with the first word it can find'],
    'Step 1: Ask how an app can "know" what a puppy looks like at all.\nStep 2: The app was given many example pictures and found patterns in them, such as shapes and dark spots. It does not know what a muffin or a puppy really is.\nStep 3: A new picture with a similar pattern can fool it. So the app matches patterns it learned from example pictures, and it can make a mistake a person would not make.\nWhy: Machine intelligence comes from programs and data. It is different from the way people see and understand the world.', X(CD4)),

  // ===== 3-5.PA.3 Test and debug =====
  mc('in4c-1101', C, PA3, 'A program is supposed to make a robot draw a square, but the robot draws only three sides. The program says:\nRepeat 3 times: move forward 10 steps, then turn right a quarter turn.\nHow should the program be fixed?',
    ['Change "repeat 3 times" to "repeat 4 times"', 'Change "move forward 10 steps" to "move forward 3 steps"', 'Take out the turn', 'Run the same program again without changing it'],
    'Step 1: Count the sides of a square. Then count how many sides this program draws.\nStep 2: Each time through the loop the robot draws one side. The loop repeats 3 times, so the robot draws 3 sides. A square has 4 sides.\nStep 3: Change "repeat 3 times" to "repeat 4 times" and the robot draws all four sides.\nWhy: Debugging means comparing what a program does with what it should do, finding the step that causes the difference, and fixing that step.', X(PA3)),
  mc('in4c-1102', C, PA3, 'A student writes steps for a kitchen robot to make a bowl of cereal:\n1. Pour milk into the bowl.\n2. Take the bowl from the shelf.\n3. Pour cereal into the bowl.\nWhen the robot runs the steps, milk spills on the counter. What is the bug?',
    ['The steps are in the wrong order: the bowl must be taken from the shelf first', 'The robot needs a bigger shelf', 'There are too few steps, because every program needs at least ten steps', 'The cereal should be poured twice'],
    'Step 1: Act out the steps one at a time, exactly as they are written.\nStep 2: Step 1 pours milk into the bowl, but the bowl is still on the shelf until step 2. The milk has nowhere to go, so it spills.\nStep 3: The steps are in the wrong order. The bowl must be taken from the shelf first.\nWhy: A computer or robot follows steps in the order they are given, so a correct program needs the right steps in the right order.', X(PA3)),
  multi('in4c-1103', C, PA3, 'A student\'s program does not work the way she planned. Select the TWO good ways to test and debug it.',
    ['Run the program and compare what happens with what should happen', 'Delete the whole program after the first mistake', 'Check the program one step at a time to find where it goes wrong', 'Change many parts at random and hope it works', 'Decide the program is fine without running it'], [0, 2],
    'Step 1: Think about how to find the exact place where a program goes wrong.\nStep 2: Running the program and comparing what happens with what should happen shows that there is a problem and what it looks like.\nStep 3: Checking the program one step at a time shows where it goes wrong. Deleting everything, changing parts at random or never running the program does not find the mistake.\nWhy: Debugging is careful work: test, find the step that causes the error, fix it, and test again.', X(PA3))
];
}
