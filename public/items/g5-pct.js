/* Grade 5 bonus topic: percents, a head start on grade 6 (asked for by a grade 5 tester in Maryland, 2026-12-28).
   Percents are a grade 6 skill: Common Core 6.RP.A.3c, Maryland's revised 6.AT.A.4 (Grade 6 crosswalk, May 2025) and Florida
   MA.6.AR.3.4. Maryland's grade 5 crosswalk does not mention them. So every question is topicOnly and practice: topic sets
   may use it, while state tests, quick samples, bonus questions and the weekly plan do not.
   Order of ideas checked against open grade 6 materials (Open Up Resources unit 3, lessons 10 and 13): percent as a rate per 100,
   then 10%, 25%, 50% and 75% with bars, then other percents built from them. All problems, numbers and wording are Owlmark's own.
   Loaded after the topic, standards and lesson files. */
{
const B = window.OWL_BANK && window.OWL_BANK[5], TP = window.OWL_TOPICS, CC = window.OWL_CCSS, L = window.OWL_LESSONS;
const CODE = 'MA.6.AR.3.4', NEW = [];
let n = 0;
const put = o => NEW.push({ id: 'g5pc-' + String(++n).padStart(4, '0'), cat: 'fd', align: { 'FL-BEST': CODE }, topicOnly: true, practice: true, ...o });
const mc = (diff, stem, choices, why, x = {}) => put({ type: 'mc', diff, stem, choices, answer: 0, why, ...x });
const en = (diff, stem, answer, unit, why, x = {}) => put({ type: 'entry', diff, stem, answer, unit, why, ...x });
const mu = (diff, stem, choices, answer, why, x = {}) => put({ type: 'multi', diff, stem, choices, answer, why, ...x });
const dr = (diff, stem, text, opts, answer, why, x = {}) => put({ type: 'drop', diff, stem, text, opts, answer, why, ...x });
const ma = (diff, stem, opts, rows, answer, why) => put({ type: 'match', grid: true, diff, stem, opts, rows: rows.map(r => [r]), answer, why });
const two = (diff, setup, a, b, why, x = {}) => put({ type: 'ebsr', points: 2, diff, stem: setup + ' This question has two parts. Answer Part A, then Part B.',
  parts: [a, b].map(([stem, choices, answer]) => ({ type: 'mc', stem, choices, answer, fixed: true })), why, ...x });
const grid = k => ({ fig: { k: 'hgrid', n: k } }), bar = (d, s, top, each) => ({ fig: { k: 'pbar', d, s, top, each } });

/* ---- What a percent means ---- */
mc(1, 'The big square is cut into 100 equal small squares. What percent of the big square is shaded?', ['35%', '65%', '53%', '3.5%'],
  'Step 1: Percent means "out of 100". The big square has 100 small squares, so count the shaded ones.\nStep 2: Each full column has 10 squares. There are 3 full columns and 5 more squares: 30 + 5 = 35.\nStep 3: 35 out of 100 is 35%.\nWhy not 65%? That is the part that is NOT shaded.', grid(35));
mc(1, 'What does 40% mean?', ['40 out of every 100', '40 out of every 10', '1 out of every 40', '40 more than 100'],
  'Step 1: Look at the word. "Per cent" means "for every hundred".\nStep 2: So the number in front of the % sign tells how many out of 100.\nStep 3: 40% means 40 out of every 100.\nWhy 100? Using the same total every time makes percents easy to compare.');
en(2, 'The big square is a garden cut into 100 equal parts. The shaded parts are planted with beans. What percent of the garden is NOT planted with beans?', 40, '%',
  'Step 1: The whole garden is 100%. Find the shaded part first, then take it away from the whole.\nStep 2: There are 6 full shaded columns of 10 squares: 60 out of 100, which is 60%.\nStep 3: 100% − 60% = 40%.\nWhy subtract from 100%? The planted part and the empty part together make the whole garden.', grid(60));
mc(1, 'Which decimal is equal to 7%?', ['0.07', '0.7', '7.0', '0.007'],
  'Step 1: Write the percent as a fraction with 100 on the bottom.\nStep 2: 7% = 7/100, which is 7 hundredths.\nStep 3: 7 hundredths is 0.07.\nWhy not 0.7? That is 7 tenths, or 70 hundredths, which is 70%.');
en(1, 'A jar holds 100 marbles. 18 of the marbles are green. What percent of the marbles are green?', 18, '%',
  'Step 1: Percent means "out of 100". Check how many marbles there are in all.\nStep 2: There are exactly 100 marbles, and 18 are green: 18 out of 100.\nStep 3: 18 out of 100 is 18%.\nWhy no more work? When the total is 100, the count and the percent are the same number.');
mc(2, 'Which fraction is equal to 30%?', ['3/10', '1/3', '3/100', '1/30'],
  'Step 1: Write the percent over 100. Then make the fraction simpler.\nStep 2: 30% = 30/100.\nStep 3: Divide the top and the bottom by 10: 30/100 = 3/10.\nWhy not 1/3? One third is 33 and a bit out of 100, so it is close to 30% but not equal.');
mc(2, 'The big square is cut into 100 equal small squares. Which fraction of it is shaded?', ['1/4', '1/25', '1/5', '2/5'],
  'Step 1: Count the shaded squares and write them over 100.\nStep 2: There are 2 full columns and 5 more squares: 25 out of 100, or 25/100.\nStep 3: Divide the top and the bottom by 25: 25/100 = 1/4.\nWhy not 1/25? Four groups of 25 squares fill the big square, so one group is 1 out of 4.', grid(25));
ma(2, 'Match each percent to the fraction it equals. Click one box in each row.', ['1/10', '1/5', '1/4', '1/2'], ['50%', '25%', '10%'], ['1/2', '1/4', '1/10'],
  'Step 1: Write each percent over 100. Then divide the top and the bottom by the same number.\nStep 2: 50/100: divide both by 50 to get 1/2.\nStep 3: 25/100: divide both by 25 to get 1/4.\nStep 4: 10/100: divide both by 10 to get 1/10.\nWhy is 1/5 left over? 1/5 = 20/100, so it matches 20%.');
mu(2, 'Select all of the numbers that are equal to 1/2.', ['50%', '0.5', '50/100', '0.05', '5%'], [0, 1, 2],
  'Step 1: Change 1/2 to a fraction out of 100, so it is easy to compare.\nStep 2: Multiply the top and the bottom by 50: 1/2 = 50/100. That is 50%, and it is also 0.50, or 0.5.\nStep 3: So 50%, 0.5 and 50/100 are all equal to 1/2. But 0.05 and 5% are both only 5 out of 100.\nWhy do 0.5 and 5% look alike? They use the same digit, but 0.5 is 5 tenths and 5% is 5 hundredths.');
dr(2, 'Complete the sentence about 45%.', 'As a decimal, 45% is {0}. As a fraction, it is {1}.', [['0.045', '0.45', '4.5', '45'], ['4/5', '45/10', '45/100', '100/45']], ['0.45', '45/100'],
  'Step 1: Percent means "out of 100", so put the number over 100.\nStep 2: 45% = 45/100.\nStep 3: 45 hundredths as a decimal is 0.45.\nWhy is it less than 1? 45% is less than 100%, and 100% is one whole.');
mc(3, 'Which list is in order from least to greatest?', ['25%, 3/10, 0.4', '3/10, 25%, 0.4', '0.4, 3/10, 25%', '3/10, 0.4, 25%'],
  'Step 1: Write all three numbers the same way, as percents. Then compare.\nStep 2: 3/10 = 30/100 = 30%, and 0.4 = 40/100 = 40%.\nStep 3: From least to greatest: 25%, 30%, 40%. So the order is 25%, 3/10, 0.4.\nWhy change them first? 25, 3 and 0.4 look very different until they are all out of 100.');
mc(3, 'Nia says that 8% is the same as 0.8. Which sentence corrects her mistake?', ['8% is 8 out of 100, so it equals 0.08.', '8% is 8 out of 10, so it equals 8.0.', '8% is 80 out of 100, so it equals 0.08.', '8% is 8 wholes, so it equals 8 out of 1.'],
  'Step 1: Say what the % sign means, and then write the number as hundredths.\nStep 2: 8% = 8/100, and 8 hundredths is 0.08.\nStep 3: Nia wrote 8 tenths, which is 80 out of 100, or 80%. The right sentence is "8% is 8 out of 100, so it equals 0.08."\nWhy does this happen? With a one-digit percent, it is easy to forget the zero in the tenths place.');
en(1, 'A tablet starts the day with a full battery, which is 100%. By dinner, 64% of the battery is left. What percent of the battery has been used?', 36, '%',
  'Step 1: The full battery is the whole, 100%. The part used and the part left add up to it.\nStep 2: 100% − 64% = 36%.\nStep 3: 36% of the battery has been used.\nWhy check by adding? 36% + 64% = 100%, so no part of the battery is missing.');

/* ---- 50%, 25%, 75%, 10%, 20% and 1% of a number ---- */
mc(1, 'The bar stands for 60 stickers and is cut into 2 equal parts. What is 50% of 60?', ['30', '50', '10', '120'],
  'Step 1: 50% means 50 out of 100. That is one of the 2 equal parts of the bar.\nStep 2: So 50% is the same as 1/2.\nStep 3: 60 ÷ 2 = 30. The shaded part of the bar stands for 30 stickers.\nWhy not 50? The 50 in 50% means 50 out of every 100, not 50 stickers.', bar(2, 1, '60 stickers'));
en(1, 'A bus has 80 seats. 25% of the seats are empty. How many seats are empty?', 20, 'seats',
  'Step 1: Change 25% to a simple fraction: 25 out of 100 is one fourth.\nStep 2: To find 1/4 of a number, divide it by 4.\nStep 3: 80 ÷ 4 = 20 seats.\nWhy divide by 4? Four groups of 25% make 100%, so 25% is one of 4 equal parts.');
en(2, 'A book has 90 pages. Rosa read 10% of the book today. How many pages did Rosa read?', 9, 'pages',
  'Step 1: Change 10% to a simple fraction: 10 out of 100 is one tenth.\nStep 2: To find 1/10 of a number, divide it by 10.\nStep 3: 90 ÷ 10 = 9 pages.\nWhy divide by 10? Ten groups of 10% make 100%, so 10% is one of 10 equal parts.');
mc(2, 'The bar stands for 48 students and is cut into 4 equal parts. The shaded part shows 75% of the students. How many students is that?', ['36', '12', '24', '27'],
  'Step 1: The bar has 4 equal parts, so each part is 25%. Find what one part is worth.\nStep 2: 48 ÷ 4 = 12 students in each part.\nStep 3: 3 parts are shaded: 3 × 12 = 36 students.\nWhy 3 parts? 25% + 25% + 25% = 75%.', bar(4, 3, '48 students'));
mc(2, 'Which is a correct way to find 10% of 250?', ['Divide 250 by 10', 'Divide 250 by 100', 'Multiply 250 by 10', 'Subtract 10 from 250'],
  'Step 1: Write 10% as a fraction. Then think about how to find that fraction of a number.\nStep 2: 10% = 10/100 = 1/10.\nStep 3: To find 1/10 of 250, divide 250 by 10. The result is 25.\nWhy not divide by 100? That gives 2.5, which is 1% of 250.');
en(2, 'A fruit salad has 45 berries. 20% of them are blueberries. How many blueberries are in the salad?', 9, 'blueberries',
  'Step 1: Change 20% to a simple fraction: 20/100 = 1/5.\nStep 2: To find 1/5 of a number, divide it by 5.\nStep 3: 45 ÷ 5 = 9 blueberries.\nWhy 5? Five groups of 20% make 100%.');
mc(2, 'A town has 600 streetlights. 1% of them need a new bulb. How many streetlights need a new bulb?', ['6', '60', '1', '100'],
  'Step 1: 1% means 1 out of every 100. Ask how many hundreds are in the total.\nStep 2: 600 ÷ 100 = 6, so there are 6 hundreds.\nStep 3: One streetlight from each hundred makes 6 streetlights.\nWhy not 60? 60 is 10% of 600, which is ten times as many.');
mu(3, 'Select all of the expressions that are equal to 12.', ['50% of 24', '25% of 48', '10% of 120', '20% of 40', '75% of 12'], [0, 1, 2],
  'Step 1: Change each percent to a fraction. Then find that part of the number.\nStep 2: 50% of 24 is 24 ÷ 2 = 12. 25% of 48 is 48 ÷ 4 = 12. 10% of 120 is 120 ÷ 10 = 12.\nStep 3: 20% of 40 is 40 ÷ 5 = 8. 75% of 12 is 3 × 3 = 9. These two are not 12.\nWhy can different percents give the same answer? A small percent of a large number can equal a large percent of a small number.');
ma(3, 'Match each expression to its value. Click one box in each row.', ['15', '20', '25', '30'], ['50% of 30', '10% of 200', '25% of 100'], ['15', '20', '25'],
  'Step 1: Change each percent to a fraction: 50% = 1/2, 10% = 1/10 and 25% = 1/4.\nStep 2: 50% of 30: 30 ÷ 2 = 15.\nStep 3: 10% of 200: 200 ÷ 10 = 20.\nStep 4: 25% of 100: 100 ÷ 4 = 25.\nWhy is 30 left over? 30 is the whole in the first row, not half of it.');
mc(3, 'Which expression has the greatest value?', ['10% of 300', '25% of 80', '50% of 50', '75% of 36'],
  'Step 1: The biggest percent does not always give the biggest amount. Work out each one.\nStep 2: 300 ÷ 10 = 30, 80 ÷ 4 = 20 and 50 ÷ 2 = 25.\nStep 3: For 75% of 36, find 25% first: 36 ÷ 4 = 9. Then 3 × 9 = 27.\nStep 4: 30 is the greatest, so the answer is 10% of 300.\nWhy can 10% win? It is 10% of a much larger number.');

/* ---- Other percents, built from 10% and 5% ---- */
mc(2, 'The bar stands for 70 beads and is cut into 10 equal parts. The shaded part shows 30% of the beads. How many beads is that?', ['21', '7', '30', '49'],
  'Step 1: The bar has 10 equal parts, so each part is 10%. Find what one part is worth.\nStep 2: 70 ÷ 10 = 7 beads in each part.\nStep 3: 3 parts are shaded: 3 × 7 = 21 beads.\nWhy not 49? 49 beads are in the 7 parts that are not shaded, which is 70%.', bar(10, 3, '70 beads'));
en(3, 'A coach has 60 tennis balls. 15% of them are flat. How many tennis balls are flat?', 9, 'tennis balls',
  'Step 1: Break 15% into easy pieces: 10% and 5%.\nStep 2: 10% of 60 is 60 ÷ 10 = 6.\nStep 3: 5% is half of 10%, so it is 6 ÷ 2 = 3.\nStep 4: 6 + 3 = 9 tennis balls.\nWhy does this work? 10% + 5% = 15%, so the two parts add up to the part we want.');
mc(3, 'Omar wants to find 35% of 200. He knows that 10% of 200 is 20 and 5% of 200 is 10. Which sum gives 35% of 200?', ['20 + 20 + 20 + 10', '20 + 10 + 10 + 10', '10 + 10 + 10 + 5', '20 + 20 + 10 + 10'],
  'Step 1: Build 35% from 10% pieces and 5% pieces.\nStep 2: 35% = 10% + 10% + 10% + 5%.\nStep 3: Each 10% is 20 and the 5% is 10, so the sum is 20 + 20 + 20 + 10, which is 70.\nWhy not 10 + 10 + 10 + 5? Those are the percents. The question needs the amounts they stand for.');
en(3, 'A backpack costs $40. This week it is 20% off. What is the sale price of the backpack, in dollars?', 32, 'dollars',
  'Step 1: "20% off" is the part you do NOT pay. Find that amount first.\nStep 2: 20% = 1/5, and 40 ÷ 5 = 8. So $8 is taken off.\nStep 3: 40 − 8 = 32 dollars.\nWhy subtract? $8 is the discount. The sale price is what is left to pay.');
mc(3, 'A family\'s lunch costs $30. They leave a 15% tip. How much is the tip?', ['$4.50', '$3.00', '$15.00', '$1.50'],
  'Step 1: Break 15% into 10% and 5%.\nStep 2: 10% of $30 is $3.00.\nStep 3: 5% is half of that: $1.50.\nStep 4: $3.00 + $1.50 = $4.50.\nWhy not $15? 15% means 15 out of every 100, not 15 dollars.');
two(3, 'A school has 120 students in grade 5. 40% of them walk to school.',
  ['How many students walk to school?', ['12', '40', '48', '60'], 2], ['How many students do NOT walk to school?', ['48', '72', '80', '108'], 1],
  'Step 1: Find 10% first. Then use it to build 40%.\nStep 2: 10% of 120 is 120 ÷ 10 = 12.\nStep 3: 40% is 4 times as much: 4 × 12 = 48 students walk.\nStep 4: The others do not walk: 120 − 48 = 72 students.\nWhy check with percents? 100% − 40% = 60%, and 6 × 12 = 72. Both ways give the same answer.');
dr(3, 'Complete the sentence about parts of 160.', '10% of 160 is {0}, so 40% of 160 is {1}.', [['1.6', '10', '16', '40'], ['40', '56', '64', '120']], ['16', '64'],
  'Step 1: To find 10% of a number, divide it by 10.\nStep 2: 160 ÷ 10 = 16.\nStep 3: 40% is four groups of 10%: 4 × 16 = 64.\nWhy start with 10%? It is easy to find, and you can multiply it to get 20%, 30%, 40% and more.');
en(3, 'A gardener planted 50 seeds. 90% of the seeds sprouted. How many seeds sprouted?', 45, 'seeds',
  'Step 1: 90% is very close to the whole. Find the small part that is missing, 10%.\nStep 2: 10% of 50 is 50 ÷ 10 = 5 seeds that did not sprout.\nStep 3: 50 − 5 = 45 seeds.\nWhy take away 10%? 100% − 10% = 90%. You can also multiply: 9 × 5 = 45.');
mc(3, 'A water tank holds 140 liters. It loses 5% of the water on a hot day. How many liters does it lose?', ['7 liters', '14 liters', '70 liters', '5 liters'],
  'Step 1: Find 10% of the water first, because 5% is half of 10%.\nStep 2: 140 ÷ 10 = 14 liters, which is 10%.\nStep 3: Half of 14 is 7 liters.\nWhy not 14? That is 10%, which is twice as much as 5%.');
mc(4, 'A jacket costs $80. It is 50% off. At the checkout, there is another 10% off the sale price. What is the final price?', ['$36', '$32', '$20', '$40'],
  'Step 1: Work in order. Find the first sale price before you use the second discount.\nStep 2: 50% off means half: 80 ÷ 2 = 40 dollars.\nStep 3: 10% of the $40 sale price is 40 ÷ 10 = 4 dollars.\nStep 4: 40 − 4 = 36 dollars.\nWhy not $32? That takes 60% off $80. The second 10% is only 10% of $40, not of $80.');
mc(4, 'A board game costs $20 at two stores. Store A takes 25% off. Store B takes $4 off. Which store has the lower price, and by how much?', ['Store A, by $1', 'Store B, by $1', 'Store A, by $5', 'Store B, by $4'],
  'Step 1: Find the price at each store. For Store A, change 25% to a fraction first.\nStep 2: Store A: 25% = 1/4, and 20 ÷ 4 = 5. The price is 20 − 5 = 15 dollars.\nStep 3: Store B: 20 − 4 = 16 dollars.\nStep 4: 16 − 15 = 1, so the lower price is at Store A, by $1.\nWhy find the percent in dollars? You cannot compare 25% with $4 until both are in dollars.');

/* ---- What percent is it? ---- */
mc(2, 'The bar shows 4 free throws. The shaded parts are the ones Lena made. What percent of the free throws did Lena make?', ['75%', '34%', '43%', '25%'],
  'Step 1: Write the shaded parts as a fraction of all the parts.\nStep 2: 3 of the 4 parts are shaded, so the fraction is 3/4.\nStep 3: Make the bottom 100: 3 × 25 = 75 and 4 × 25 = 100, so 3/4 = 75/100 = 75%.\nWhy not 34%? You cannot push the 3 and the 4 together. A percent needs a total of 100.', { fig: { k: 'pbar', d: 4, s: 3, top: '4 free throws', np: true } });
en(2, 'It rained on 7 of the last 10 days. On what percent of the days did it rain?', 70, '%',
  'Step 1: Write the part over the whole. Then make the bottom number 100.\nStep 2: The fraction is 7/10.\nStep 3: 7 × 10 = 70 and 10 × 10 = 100, so 7/10 = 70/100 = 70%.\nWhy multiply both by 10? The fraction keeps the same value when the top and the bottom grow together.');
en(3, 'Marcus answered 9 of 20 questions before lunch. What percent of the questions did he answer before lunch?', 45, '%',
  'Step 1: Write the part over the whole. Then ask: what times 20 makes 100?\nStep 2: The fraction is 9/20, and 20 × 5 = 100.\nStep 3: 9 × 5 = 45, so 9/20 = 45/100 = 45%.\nWhy does it make sense? 9 is a little less than half of 20, and 45% is a little less than 50%.');
mc(3, 'A soccer team won 12 of its 25 games. What percent of its games did the team win?', ['48%', '12%', '37%', '52%'],
  'Step 1: Write the wins over all the games. Then ask: what times 25 makes 100?\nStep 2: The fraction is 12/25, and 25 × 4 = 100.\nStep 3: 12 × 4 = 48, so 12/25 = 48/100 = 48%.\nWhy not 52%? The other 13 games are 52%. Those are the games the team did not win.');
mc(3, 'The table shows how four students did on quizzes of different lengths. Who got the greatest percent right?', ['Ben', 'Ava', 'Cam', 'Dee'],
  'Step 1: The quizzes have different totals, so change every score to a number out of 100.\nStep 2: Ava: 8/10 = 80/100 = 80%. Ben: 17/20 = 85/100 = 85%.\nStep 3: Cam: 21/25 = 84/100 = 84%. Dee: 41/50 = 82/100 = 82%.\nStep 4: 85% is the greatest, so the answer is Ben.\nWhy not Dee? Dee got the most questions right, but Dee also had the longest quiz.',
  { fig: { k: 'tbl', h: ['Student', 'Right', 'Questions'], rows: [['Ava', '8', '10'], ['Ben', '17', '20'], ['Cam', '21', '25'], ['Dee', '41', '50']] } });
mc(4, 'There are 30 students in a class. 18 of them ride the bus. What percent of the class rides the bus?', ['60%', '18%', '48%', '40%'],
  'Step 1: Write the part over the whole. 30 does not go into 100 evenly, so make the fraction simpler first.\nStep 2: Divide the top and the bottom of 18/30 by 6: 18/30 = 3/5.\nStep 3: 3 × 20 = 60 and 5 × 20 = 100, so 3/5 = 60/100 = 60%.\nWhy not 40%? The other 12 students are 40% of the class. They do not ride the bus.');
mu(3, 'Select all of the choices that equal 40%.', ['4 out of 10', '10 out of 25', '8 out of 20', '4 out of 100', '40 out of 50'], [0, 1, 2],
  'Step 1: Write each choice as a fraction. Then change the bottom number to 100.\nStep 2: 4/10 = 40/100. 10/25 = 40/100. 8/20 = 40/100. All three equal 40%.\nStep 3: 4/100 is only 4%, and 40/50 = 80/100, which is 80%.\nWhy is 40 out of 50 too big? 40% is less than half, but 40 is more than half of 50.');
dr(3, 'A pizza is cut into 8 equal slices, and 6 slices are eaten. Complete the sentence.', '6 out of 8 is the same as {0} out of 4, so the part of the pizza eaten is {1}.', [['2', '3', '4', '6'], ['48%', '60%', '68%', '75%']], ['3', '75%'],
  'Step 1: Make the fraction simpler by dividing the top and the bottom by the same number.\nStep 2: 6 ÷ 2 = 3 and 8 ÷ 2 = 4, so 6/8 = 3/4.\nStep 3: 3 × 25 = 75 and 4 × 25 = 100, so 3/4 = 75/100 = 75%.\nWhy make it simpler first? 8 does not go into 100 evenly, but 4 does.');
two(4, 'A class garden has 50 plants. 20 are tomatoes and 15 are peppers. The rest are herbs.',
  ['How many plants are herbs?', ['5', '15', '30', '35'], 1], ['What percent of the plants are herbs?', ['15%', '20%', '30%', '35%'], 2],
  'Step 1: Find how many plants are not herbs, and take them away from the total.\nStep 2: 20 + 15 = 35, and 50 − 35 = 15 herbs.\nStep 3: Write the part over the whole: 15/50.\nStep 4: 15 × 2 = 30 and 50 × 2 = 100, so 15/50 = 30/100 = 30%.\nWhy not 15%? There are 15 herbs out of 50 plants, not out of 100.');

/* ---- Finding the whole ---- */
mc(3, 'The shaded part of the bar shows the 6 fifth graders in a chess club. They are 25% of the club. How many students are in the whole club?', ['24', '12', '31', '150'],
  'Step 1: The bar has 4 equal parts, and each part is 25%. The shaded part tells what every part is worth.\nStep 2: One part is 6 students, so all 4 parts are the same size.\nStep 3: 4 × 6 = 24 students.\nWhy multiply? We know one part and want the whole, so we put the 4 equal parts back together.', bar(4, 1, '? students', '6'));
en(4, 'Jade has packed 14 books. That is 10% of the books on her shelf. How many books were on the shelf before she started?', 140, 'books',
  'Step 1: 10% is one of 10 equal parts of the whole. Use that one part to build the whole.\nStep 2: One part is 14 books, and there are 10 equal parts.\nStep 3: 10 × 14 = 140 books.\nWhy not divide? 14 is already the small part. The whole shelf must have more books than that.');
mc(4, 'Theo has read 12 chapters. That is 20% of a long book. How many chapters does the book have?', ['60', '32', '24', '240'],
  'Step 1: Find how many groups of 20% make 100%.\nStep 2: 100 ÷ 20 = 5, so the whole book is 5 equal parts, and one part is 12 chapters.\nStep 3: 5 × 12 = 60 chapters.\nWhy not 240? That is 20 × 12, which treats 20% as one of 20 parts. It is one of 5.');

if (B){ B.items.push(...NEW); }
if (TP && TP[5]) TP[5].push({ id: 'pct', name: 'Percents: a head start on grade 6', codes: [CODE] });
if (CC && CC[5]) CC[5].pct = { cc: ['6.RP.A.3c'], note: 'Percents are a grade 6 skill in Common Core. This topic is extra practice.' };

/* ---- The lesson, in four parts ---- */
if (L && L['5']) L['5'].pct = {
  title: 'What a percent means', emoji: '💯', re: 'big square|mean\\?|is equal to|equal to 1/2|jar holds|battery|about 45%|least to greatest|Nia|Match each percent',
  hook: 'A tablet says 64% battery. Percent means "out of 100". If the full battery were 100 tiny blocks, 64 of them would still be charged.',
  fig: { k: 'hgrid', n: 64 }, cap: '64 of the 100 squares are shaded. That is 64%.',
  steps: ['Read the % sign as "out of 100".', 'Write the number over 100: 64% = 64/100.', 'Write it as hundredths: 64/100 = 0.64.', 'Make the fraction simpler if you can: divide the top and the bottom by the same number.'],
  tip: '100% is the whole thing. 50% is half. 0% is none of it.',
  watch: [{ title: 'percent, fraction and decimal', q: 'Write 20% as a fraction and as a decimal.', fig: { k: 'hgrid', n: 20 }, steps: ['20% means 20 out of 100. In the picture, 2 full columns of 10 squares are shaded.', 'As a fraction: 20/100. Divide the top and the bottom by 20 to get 1/5.', 'As a decimal: 20 hundredths is 0.20, which is the same as 0.2.'], a: '20% = 1/5 = 0.2' },
    { title: 'a one-digit percent', q: 'Write 6% as a decimal.', steps: ['6% means 6 out of 100: 6/100.', '6 hundredths needs a 0 in the tenths place.', 'So 6% = 0.06.'], a: '0.06', careful: '6% is not 0.6. The decimal 0.6 is 60 hundredths, which is 60%.' }],
  ex: { q: 'Which decimal is equal to 9%?', a: '0.09', why: '9% means 9 out of 100.\n9 hundredths is written 0.09.\nWhy the extra zero? It holds the tenths place, because there are no tenths.' }, wrong: ['0.9', '9.0', '0.009'],
  parts: [
    { title: 'The easy percents: 50%, 25%, 75% and 10%', re: '\\b(50|25|75|20|1)% of|\\b10% of (250|the book)|its value|greatest value|equal to 12', emoji: '🃏',
      hook: 'A pack has 40 trading cards, and 25% of them are shiny. You do not need a calculator. 25% is one fourth, so split 40 into 4 equal groups.',
      fig: { k: 'pbar', d: 4, s: 1, top: '40 cards', each: '10' }, cap: 'The whole bar is 40 cards, or 100%. Each of the 4 equal parts is 25%, which is 10 cards.',
      steps: ['50% is 1/2. Divide the number by 2.', '25% is 1/4. Divide the number by 4.', '75% is 3/4. Find 25%, then multiply by 3.', '10% is 1/10. Divide the number by 10.', '20% is 1/5. Divide the number by 5.'],
      tip: 'Ask how many of the percent fit into 100%. That tells you what to divide by.',
      watch: [{ title: '25% and 75%', q: 'What is 75% of 20?', fig: { k: 'pbar', d: 4, s: 3, top: '20', each: '5' }, steps: ['Find 25% first: 20 ÷ 4 = 5. In the picture, each part of the bar is worth 5.', '75% is three of those parts, and 3 parts are shaded.', '3 × 5 = 15.'], a: '15' },
        { title: '10%', q: 'What is 10% of 130?', steps: ['10% is one tenth.', 'Divide by 10: 130 ÷ 10 = 13.', 'Check: ten groups of 13 make 130. ✓'], a: '13', careful: '10% of a number is not always 10. It depends on the number you start with.' }],
      ex: { q: 'What is 25% of 36?', a: '9', why: '25% is 1/4.\n36 ÷ 4 = 9.\nWhy divide by 4? Four groups of 25% make 100%.' }, wrong: ['25', '18', '11'] },
    { title: 'Build any percent from 10% and 5%', re: '\\b(5|15|30|35|40|90)% of|% off|% tip|parts of 160|10% of 200|40% of|shows 30%', emoji: '🧱',
      hook: 'A $20 game is 30% off. Nobody knows 30% of 20 by heart, but 10% is easy: $2. So 30% is three times that: $6.',
      fig: { k: 'pbar', d: 10, s: 3, top: '$20', each: '$2' }, cap: 'The whole bar is $20. Each of the 10 parts is 10%, or $2. Three parts are 30%, or $6.',
      steps: ['Find 10%: divide the number by 10.', 'For 20%, 30%, 40% and so on, multiply the 10% amount.', 'For 5%, take half of the 10% amount.', 'Add the pieces: 15% is 10% and 5% together.', 'For a sale, subtract the discount from the price.'],
      tip: 'Learn to find 10% fast. Almost every other percent can be built from it.',
      watch: [{ title: 'using 10% and 5%', q: 'What is 15% of 40?', steps: ['10% of 40 is 40 ÷ 10 = 4.', '5% is half of 10%: 4 ÷ 2 = 2.', '15% is 10% and 5% together: 4 + 2 = 6.'], a: '6' },
        { title: 'a sale price', q: 'Shoes cost $50 and are 20% off. What do you pay?', steps: ['10% of 50 is 5 dollars.', '20% is two of those: 2 × 5 = 10 dollars off.', 'Subtract the discount: 50 − 10 = 40 dollars.'], a: '$40', careful: '$10 is the amount taken off, not the price. Read what the question asks for.' }],
      ex: { q: 'What is 30% of 50?', a: '15', why: '10% of 50 is 5.\n30% is 3 × 5 = 15.\nWhy multiply by 3? 30% is three groups of 10%.' }, wrong: ['5', '30', '35'] },
    { title: 'What percent is it?', re: 'what percent|that equal 40%|slices are eaten|class garden|greatest percent|whole club|on her shelf|long book', emoji: '🏀',
      hook: 'You made 3 out of 5 shots. A friend made 13 out of 20. Who did better? Turn both scores into percents and you can tell.',
      fig: { k: 'pbar', d: 5, s: 3, top: '5 shots' }, cap: '3 of the 5 equal parts are shaded. Each part is 20%, so 3 parts are 60%.',
      steps: ['Write the part over the whole, like 3/5.', 'Ask: what times the bottom number makes 100?', 'Multiply the top and the bottom by that number.', 'The top number is now the percent.', 'If the bottom does not go into 100, make the fraction simpler first.'],
      tip: 'Check with one half. If the part is less than half of the whole, the percent must be less than 50%.',
      watch: [{ title: 'who did better?', q: 'You made 3 out of 5 shots. Your friend made 13 out of 20. Who has the higher percent?', steps: ['3/5: 5 × 20 = 100, and 3 × 20 = 60. That is 60%.', '13/20: 20 × 5 = 100, and 13 × 5 = 65. That is 65%.', '65% is more than 60%, so your friend did better.'], a: 'Your friend, 65% to 60%', careful: 'Do not compare 3 with 13. The totals are different, so compare the percents.' },
        { title: 'finding the whole', q: '8 is 25% of a number. What is the number?', fig: { k: 'pbar', d: 4, s: 1, top: '?', each: '8' }, steps: ['25% is one of 4 equal parts. In the picture, each part is worth 8.', 'The whole is all 4 parts.', '4 × 8 = 32.', 'Check: 25% of 32 is 32 ÷ 4 = 8. ✓'], a: '32' }],
      ex: { q: 'A team won 7 of 20 games. What percent did it win?', a: '35%', why: 'Write 7/20.\n20 × 5 = 100, and 7 × 5 = 35.\n7/20 = 35/100 = 35%.\nWhy multiply both by 5? The fraction keeps its value, and the bottom becomes 100.' }, wrong: ['7%', '27%', '65%'] }
  ]
};
}
