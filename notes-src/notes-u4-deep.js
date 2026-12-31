/* ===== Owl Notes: the "Think harder" page, grade 4 math (2026-12-29) =====
   Same plan as notes-u5-deep.js. Sentences of about 18 words at most. All wording and numbers are Owlmark's own, and every answer was
   worked out a second time. */
(function(){
const D = (k, o) => window.OWL_NOTE_DEEP('4', k, o);
D('pv', { why: 'Every place is worth ten times the place on its right. That is why a 0 matters. It holds an empty place open, so that the other digits stay where they belong.',
  q: 'I am a six-digit number. My 8 is worth 80,000. My 3 is worth 10 times what it would be worth in the tens place. My hundred thousands digit is half of 8. All of my other digits are 0. What number am I?',
  steps: ['The 8 is worth 80,000, so it is in the ten thousands place.', '3 tens is 30, and 10 times 30 is 300. So the 3 is in the hundreds place.', 'Half of 8 is 4, so the hundred thousands digit is 4.', 'Fill the other places with 0: 480,300.'], a: '480,300',
  said: 'Ana says that 30,000 + 400 + 7 is 3,047.', fix: 'Give each digit its place. 30,000 needs a ten thousands place, and there are no thousands. The number is 30,407.',
  go: [['How many hundreds are in 45,000?', '450'], ['How many times the value of the 6 in 1,640 is the value of the 6 in 62,015?', '100 times (60,000 and 600)'], ['What is 100,000 less than 1,000,000?', '900,000']] });
D('round', { why: 'To compare two numbers, start with the largest place, because it is worth the most. One extra thousand is more than all of the hundreds, tens and ones together.',
  q: 'A stadium says, "About 48,000 people came." The number was rounded to the nearest thousand. What are the least and the greatest numbers of people?',
  steps: ['Find the halfway points: 47,500 and 48,500.', '47,500 rounds up to 48,000, so it is the least.', '48,500 rounds up to 49,000, so it is too large.', 'The greatest is 1 less: 48,499.'], a: 'The least is 47,500 people, and the greatest is 48,499 people.',
  said: 'Ben rounds 64,951 to the nearest hundred and writes 64,900, because "951 is almost 900."', fix: '951 is closer to 1,000 than to 900. The tens digit is 5, so round up. 64,951 rounds to 65,000.',
  go: [['Which digit makes this true? 5▢,318 < 51,000', '0'], ['A number rounds to 7,000 to the nearest thousand and to 7,400 to the nearest hundred. Could it be 7,449?', 'Yes'], ['Use 1, 3, 6, 7 and 9 once each. Make the number closest to 70,000.', '69,731']] });
D('addsub', { why: 'You add from the right so that each new ten, hundred or thousand can move to the next place. When you subtract, you open a larger place because the smaller one does not have enough.',
  q: 'A library has 24,350 books. It buys 1,875 new books and gives away 2,680 old ones. How many more does it need to have 25,000?',
  steps: ['Add the new books: 24,350 + 1,875 = 26,225.', 'Take away the old books: 26,225 − 2,680 = 23,545.', 'Find what is missing: 25,000 − 23,545 = 1,455.', 'Check: 23,545 + 1,455 = 25,000. ✓'], a: '1,455 books',
  said: 'Cam finds 60,002 − 7,865 and gets 67,863.', fix: 'Cam subtracted the small digit from the large digit in each place. You must open the 60,000. The answer is 52,137. It has to be less than 60,002.',
  go: [['What digit goes in the box? 3▢,408 + 6,795 = 43,203', '6'], ['The sum of two numbers is 9,000. One is 1,000 more than the other. What are they?', '4,000 and 5,000'], ['Find 45,998 + 7,506 in your head.', '53,504 (46,000 + 7,504)']] });
D('est', { why: 'When you round one number up and the other one down, the mistakes almost cancel. When you round both up, your estimate is too high. Knowing this tells you how much to trust it.',
  q: 'A school needs $7,500. It sells 289 tickets for $19 each and gets $1,480 from a bake sale. Estimate, and then decide if it has enough.',
  steps: ['Tickets: 289 is about 300, and 19 is about 20. 300 × 20 = 6,000.', 'Bake sale: 1,480 is about 1,500.', '6,000 + 1,500 = 7,500. But every number was rounded up.', 'So the real total is less than $7,500. (It is 5,491 + 1,480 = 6,971.)'], a: 'No. The estimate is $7,500, but it is too high.',
  said: 'Dee says that 4,185 ÷ 6 is about 70, because 42 ÷ 6 = 7.', fix: '4,185 is about 4,200, and that is 42 hundreds. 42 hundreds ÷ 6 is 7 hundreds, so the answer is about 700.',
  go: [['Is 52 × 61 more or less than 3,000?', 'More, because 50 × 60 = 3,000 and both numbers are larger'], ['About how many weeks are in 500 days?', 'About 70 (490 ÷ 7)'], ['Between which two tens is 358 ÷ 7?', '50 and 60']] });
D('facts', { why: 'Each large fact hides small ones. 12 × 8 is ten 8s and two more 8s. That is 80 + 16 = 96. And if 12 × 8 = 96, then 96 ÷ 8 must be 12.',
  q: 'A number is between 30 and 60. You can divide it by 6 and by 8 with nothing left over. What is it, and what do you get when you divide it by 12?',
  steps: ['List the multiples of 8 between 30 and 60: 32, 40, 48 and 56.', 'Which one can you divide by 6? Only 48, because 6 × 8 = 48.', 'Now divide it by 12: 48 ÷ 12 = 4.', 'Check: 12 × 4 = 48. ✓'], a: 'The number is 48, and 48 ÷ 12 = 4',
  said: 'Eli says that 11 × 12 = 121, because "11 facts repeat the digit."', fix: 'That works only for 11 × 1 to 11 × 9. For 11 × 12, add: 10 × 12 = 120 and 1 × 12 = 12, so it is 132.',
  go: [['What number is missing? 12 × 6 = 8 × ▢', '9'], ['Two numbers multiply to 72. Their sum is 17. What are they?', '8 and 9'], ['▢ ÷ 11 = 12. What is the missing number?', '132']] });
D('mult', { why: 'You split each number by place, so you only need facts you know. An area picture shows it. Each part of the rectangle is one small product, and the parts add up to the whole.',
  q: 'A bakery makes 26 trays with 24 rolls on each tray. It sells 15 dozen rolls in the morning. In the afternoon it sells twice as many. How many rolls are left?',
  steps: ['Rolls made: 26 × 24 = 624.', 'Morning: 15 × 12 = 180. Afternoon: 2 × 180 = 360.', 'Sold in all: 180 + 360 = 540.', 'Left: 624 − 540 = 84.'], a: '84 rolls',
  said: 'Fay multiplies 43 × 25 like this: 40 × 20 = 800 and 3 × 5 = 15, so it is 815.', fix: 'Fay left out two parts: 40 × 5 = 200 and 3 × 20 = 60. The answer is 800 + 200 + 60 + 15 = 1,075.',
  go: [['You know that 32 × 45 = 1,440. What is 33 × 45?', '1,485'], ['What digit goes in the box? 6▢ × 7 = 448', '4'], ['Which is greater, 29 × 31 or 30 × 30?', '30 × 30 (900 is 1 more than 899)']] });
D('div', { why: 'When you divide, you share the largest place first. If there are 7 hundreds and 3 groups, each group gets 2 hundreds. The hundred that is left over is traded for 10 tens, and you keep going.',
  q: 'A store has 750 marbles. It fills bags of 8. Then it opens 3 bags and puts those marbles with the ones that were left over. How many loose marbles are there?',
  steps: ['750 ÷ 8 = 93 with a remainder of 6.', 'So there are 93 bags and 6 loose marbles.', '3 bags have 3 × 8 = 24 marbles.', 'Loose marbles: 6 + 24 = 30.'], a: '30 marbles',
  said: 'Gus divides 412 by 4 and gets 13.', fix: '4 hundreds ÷ 4 is 1 hundred. There is 1 ten, and 4 does not go into it, so write 0 tens. Then 12 ones ÷ 4 = 3. The answer is 103.',
  go: [['A number divided by 6 is 145 with a remainder of 3. What is the number?', '873'], ['Which remainder is not possible when you divide by 7: 0, 3, 6 or 7?', '7'], ['95 people need boats that hold 6. How many people are in the last boat?', '5']] });
D('compare', { why: '"Times as many" compares by copies. "More than" compares by the difference. 12 is 3 times as many as 4, and it is 8 more than 4. Both are true, but they answer different questions.',
  q: 'Hal has 4 times as many cards as Ivy. Together they have 85 cards. How many does Hal have?',
  steps: ['Draw 1 box for Ivy and 4 boxes of the same size for Hal. That is 5 boxes.', '5 boxes are 85 cards, so 1 box is 85 ÷ 5 = 17.', 'Hal has 4 boxes: 4 × 17 = 68.', 'Check: 17 + 68 = 85. ✓'], a: '68 cards',
  said: 'Jo reads, "A tree is 24 feet tall. It is 3 times as tall as a bush." She says that the bush is 72 feet tall.', fix: 'The TREE is the tall one. The bush must be shorter, so divide: 24 ÷ 3 = 8 feet.',
  go: [['A cat weighs 9 pounds. A dog weighs 5 times as much. How much more does the dog weigh?', '36 pounds'], ['48 is 6 times as many as what number?', '8'], ['Kim is 3 times as old as Lee. Kim is 14 years older. How old is Lee?', '7']] });
D('multi', { why: 'A remainder is a real thing in the story: kids with no seat, or eggs with no box. So the story, not the math, tells you what to do with it.',
  q: 'Nine classes of 26 kids and 14 adults go on a trip. Each bus holds 44 people and costs $325. How much do the buses cost?',
  steps: ['People: 9 × 26 = 234, and 234 + 14 = 248.', 'Buses: 248 ÷ 44 is 5 with 28 people left over.', 'Those people need a bus too, so 6 buses.', 'Cost: 6 × 325 = 1,950 dollars.'], a: '$1,950',
  said: 'Max has 50 flowers and puts 8 in each vase. He says, "50 ÷ 8 = 6 R 2, so I can fill 7 vases."', fix: 'Only 2 flowers are left for the 7th vase, and it needs 8. He can FILL 6 vases.',
  go: [['100 stickers are shared by 8 kids. The rest go to the teacher. How many does the teacher get?', '4'], ['Ned earns $15 a day. After how many days does he have more than $200?', '14'], ['A 90-inch board is cut into 12-inch pieces. How long is the piece that is left?', '6 inches']] });
D('eq', { why: 'The equal sign is a balance. If both sides are the same, they stay the same when you do the same thing to each side. That is how you find an unknown number.',
  q: 'Find the number that makes this true: 6 × n = 100 − 28. Then write a story for it.',
  steps: ['Find the side that you know: 100 − 28 = 72.', 'So 6 × n = 72.', 'Undo × 6 by dividing: 72 ÷ 6 = 12.', 'Story: Ora has $100 and spends $28. She shares the rest equally among 6 jars. How much is in each jar?'], a: 'n = 12',
  said: 'Pat says that 7 × 4 = 28 + 2 = 30 is a good way to show the work.', fix: 'The equal sign says that 7 × 4 is the same as 28 + 2. It is not. Write two equations: 7 × 4 = 28, and 28 + 2 = 30.',
  go: [['81 ÷ n = 3 × 3. What is n?', '9'], ['n + n + n = 48 − 6. What is n?', '14'], ['Which is true: 5 × 9 = 50 − 5 or 6 × 8 = 40 + 9?', '5 × 9 = 50 − 5']] });
D('factors', { why: 'Factors come in pairs, because each one needs a partner. 3 and 8 are partners for 24. A square number, like 36, has one factor that is its own partner: 6.',
  q: 'A band has between 50 and 70 players. They can stand in rows of 4, rows of 6 or rows of 10 with nobody left over. How many players are there?',
  steps: ['Multiples of 10 between 50 and 70: 60 (50 and 70 are not between).', 'Check 4: 60 ÷ 4 = 15. ✓', 'Check 6: 60 ÷ 6 = 10. ✓', '60 works for all three.'], a: '60 players',
  said: 'Quinn says that 51 is prime, because it is odd and not in the 5s.', fix: 'Try to divide by 3. The digits 5 + 1 = 6, and 6 is a multiple of 3. So 51 = 3 × 17. It is composite.',
  go: [['What is the only even prime number?', '2'], ['How many factors does 36 have?', '9'], ['Two prime numbers add up to 20. What could they be? Find both ways.', '3 and 17, or 7 and 13']] });
D('pat', { why: 'A rule tells you how to get from one number to the next. But patterns often have surprises that the rule does not say, such as "the ones digits repeat" or "all of the numbers are odd."',
  q: 'A pattern of shapes uses 4 sticks for 1 square, 7 sticks for 2 squares in a row and 10 sticks for 3 squares. How many sticks do 12 squares use?',
  steps: ['Each new square shares a side, so it adds only 3 sticks.', 'The first square uses 4 sticks.', '11 more squares use 11 × 3 = 33 sticks.', '4 + 33 = 37.'], a: '37 sticks',
  said: 'Rob says that a pattern of 5, 10, 20, 40 has the rule "add 5."', fix: '10 + 5 is 15, not 20. Check the rule on every step. The rule is "multiply by 2."',
  go: [['A pattern repeats: star, moon, moon, sun. What is the 50th shape?', 'Moon (48 is 12 full groups, and then star, moon)'], ['Start at 100 and subtract 8. What is the first number less than 50?', '44'], ['Start at 3 and add 10 each time. What is the same about every number?', 'Every number ends in 3']] });
D('equiv', { why: 'Multiplying the top and the bottom by 2 is the same as cutting every part in half. You have twice as many parts, and each one is half as big. The amount does not change.',
  q: 'A fraction is equal to 3⁄4. Its top number and its bottom number add up to 28. What is the fraction?',
  steps: ['List fractions that are equal to 3⁄4: 6⁄8, 9⁄12, 12⁄16.', 'Add the two numbers in each one: 14, 21 and 28.', '12 + 16 = 28.', 'The fraction is 12⁄16.'], a: '12⁄16',
  said: 'Sue makes 6⁄9 simpler by taking 3 from the top and the bottom. She gets 3⁄6.', fix: 'You must DIVIDE both numbers, not subtract. 6 ÷ 3 = 2 and 9 ÷ 3 = 3, so 6⁄9 = 2⁄3. But 3⁄6 is 1⁄2.',
  go: [['What number is missing? 8⁄12 = ▢⁄9', '6'], ['Which one is not equal to the others: 4⁄10, 2⁄5, 6⁄15 or 8⁄25?', '8⁄25'], ['How many hundredths are equal to 3⁄5?', '60']] });
D('cmpf', { why: 'You can compare only parts of the same size. That is why you find a common bottom number. But sometimes you can be quick: just ask if each fraction is more or less than one half.',
  q: 'Three friends have bottles of the same size. Tom\'s is 5⁄12 full, Una\'s is 1⁄2 full and Vi\'s is 4⁄10 full. Who has the most, and who has the least?',
  steps: ['1⁄2 is 6⁄12, so Tom has a little less than half. 1⁄2 is 5⁄10, so Vi has less than half too.', 'Una has the most.', 'Compare how far the others are from half. Tom is 1⁄12 away, and Vi is 1⁄10 away.', '1⁄12 is smaller, so Tom is closer to half. Vi has the least.'], a: 'Una has the most, and Vi has the least',
  said: 'Wes says that 5⁄6 and 7⁄8 are equal, because each one is missing 1 piece.', fix: 'The missing pieces are different sizes. 1⁄8 is smaller than 1⁄6, so 7⁄8 is closer to a whole. 7⁄8 is greater.',
  go: [['Put in order: 2⁄3, 7⁄12, 3⁄4', '7⁄12, 2⁄3, 3⁄4'], ['Name a fraction between 1⁄4 and 1⁄3.', 'One answer is 7⁄24'], ['Which is greater, 9⁄8 or 11⁄12? How can you tell quickly?', '9⁄8, because it is more than 1']] });
D('addf', { why: 'Think of the bottom number as a name, like "eighths." 3 eighths and 2 eighths are 5 eighths, just as 3 apples and 2 apples are 5 apples. The name stays the same.',
  q: 'Xan has 4 cups of flour. He uses 1 3⁄8 cups for bread and 7⁄8 cup for muffins. How much more flour does he need to have 3 cups?',
  steps: ['Flour used: 1 3⁄8 + 7⁄8 = 1 10⁄8 = 2 2⁄8 cups.', 'Flour left: 4 − 2 2⁄8 = 1 6⁄8 cups.', 'Flour needed: 3 − 1 6⁄8 = 1 2⁄8.', 'That is 1 1⁄4 cups.'], a: '1 1⁄4 cups',
  said: 'Yaz finds 5 1⁄6 − 2 5⁄6 and gets 3 4⁄6.', fix: 'You cannot turn it around to 5⁄6 − 1⁄6. Open a whole: 5 1⁄6 = 4 7⁄6. Then 4 7⁄6 − 2 5⁄6 = 2 2⁄6.',
  go: [['Write 7⁄8 as a sum of three different fractions with 8 on the bottom.', '1⁄8 + 2⁄8 + 4⁄8'], ['▢ − 2⁄5 = 1 4⁄5. What is the missing number?', '2 1⁄5'], ['3⁄10 + 25⁄100 = ▢⁄100', '55']] });
D('multf', { why: '3⁄4 is 3 pieces called fourths. If you have 5 groups of 3 fourths, you have 15 fourths. The number of pieces changes, but the size of the pieces does not.',
  q: 'Each lap of a path is 3⁄5 mile. Zoe runs 7 laps. Al runs 4 miles. Who runs farther, and by how much?',
  steps: ['Zoe: 7 × 3⁄5 = 21⁄5 miles.', '21⁄5 is 4 wholes and 1⁄5 more: 4 1⁄5 miles.', 'Al runs 4 miles.', '4 1⁄5 − 4 = 1⁄5, so Zoe runs 1⁄5 mile farther.'], a: 'Zoe, by 1⁄5 mile',
  said: 'Bo says that 4 × 2⁄3 = 8⁄12.', fix: 'Bo multiplied the bottom too. 8⁄12 is only 2⁄3, and that is one group. 4 groups of 2 thirds are 8 thirds: 8⁄3 = 2 2⁄3.',
  go: [['▢ × 5⁄8 = 25⁄8. What is the missing number?', '5'], ['Between which two whole numbers is 9 × 2⁄5?', '3 and 4 (it is 3 3⁄5)'], ['6 friends each drink 3⁄4 pint of milk. How many full quarts is that? (1 quart = 2 pints)', '2 full quarts (4 1⁄2 pints)']] });
D('dec', { why: 'Tenths and hundredths are fractions that fit into our place value system. 0.4 and 0.40 are the same, because 4 tenths is 40 hundredths. The 0 only cuts each tenth into ten smaller parts.',
  q: 'Put these in order from least to greatest: 0.6, 0.58, 6⁄100, 0.09, 1⁄2.',
  steps: ['Write them all as hundredths: 60, 58, 6, 9 and 50.', 'Put those in order: 6, 9, 50, 58, 60.', 'Write the numbers as they were at first.', '6⁄100, 0.09, 1⁄2, 0.58, 0.6'], a: '6⁄100, 0.09, 1⁄2, 0.58, 0.6',
  said: 'Cy writes 7⁄100 as 0.7.', fix: '0.7 is 7 tenths. Hundredths need two places after the point, so 7⁄100 is 0.07.',
  go: [['How many hundredths are in 2.3?', '230'], ['Name a decimal between 0.4 and 0.5.', 'One answer is 0.45'], ['3 dollars, 2 dimes and 7 pennies. Write it as a decimal of a dollar.', '3.27']] });
D('conv', { why: 'The thing you measure does not change. Only the unit does. A small unit has to be used many times, so the number gets larger. A large unit is used only a few times.',
  q: 'A baby drinks 6 bottles a day. Each bottle has 180 milliliters. How many liters does the baby drink in 5 days, and how many milliliters more?',
  steps: ['One day: 6 × 180 = 1,080 milliliters.', '5 days: 5 × 1,080 = 5,400 milliliters.', '1 liter is 1,000 milliliters. 5,400 has 5 thousands.', 'That is 5 liters and 400 milliliters.'], a: 'The baby drinks 5 liters and 400 milliliters more.',
  said: 'Di says that 5 feet 3 inches is 53 inches.', fix: 'A foot is 12 inches, not 10. 5 × 12 = 60, and 60 + 3 = 63 inches.',
  go: [['Which is heavier, 3 pounds or 50 ounces? (1 pound = 16 ounces)', '50 ounces (3 pounds is 48 ounces)'], ['How many seconds are in 1 1⁄2 hours?', '5,400'], ['A 2-meter rope is cut into 8 equal pieces. How many centimeters long is each piece?', '25']] });
D('timemoney', { why: 'Time and money both use groups that you trade. 60 minutes make 1 hour, and 100 cents make 1 dollar. When you run out of minutes, you open an hour and get 60 more.',
  q: 'Eve works from 9:40 a.m. to 2:10 p.m. She takes a 30-minute lunch. She earns $12 for each hour of work. How much does she earn?',
  steps: ['From 9:40 to 1:40 is 4 hours. From 1:40 to 2:10 is 30 minutes.', 'That is 4 hours 30 minutes. Take away lunch: 4 hours of work.', '4 × 12 = 48.', 'She earns $48.'], a: '$48',
  said: 'Finn says that $6 − $2.75 is $4.25, because "6 − 2 is 4."', fix: 'After you take 2 dollars, you still have to take 75 cents. $6.00 − $2.75 = $3.25. Check: 3.25 + 2.75 = 6.00.',
  go: [['A train leaves at 11:25 a.m. and gets there at 3:05 p.m. How long is the ride?', '3 hours 40 minutes'], ['Gia buys 4 pens for $1.35 each. She pays with $10. What is her change?', '$4.60'], ['What is the fewest number of coins that make 92 cents? (no half dollars)', '7 (3 quarters, 1 dime, 1 nickel and 2 pennies)']] });
D('area', { why: 'Perimeter is a line around the outside. Area is the space inside. If you know one side and the area, you can divide to find the other side, because area is length × width.',
  q: 'A farmer wants a field with an area of 96 square yards. One side is 8 yards. Fence costs $9 for each yard. How much does a fence all the way around cost?',
  steps: ['Find the other side: 96 ÷ 8 = 12 yards.', 'Perimeter: 8 + 12 + 8 + 12 = 40 yards.', 'Cost: 40 × 9 = 360.', 'The fence costs $360.'], a: '$360',
  said: 'Hana says, "If the perimeter gets larger, the area must get larger too."', fix: 'Try two rectangles. 5 by 5 has a perimeter of 20 and an area of 25. 10 by 1 has a perimeter of 22, but an area of only 10.',
  go: [['A square has an area of 81 square feet. What is its perimeter?', '36 feet'], ['A 12 by 10 room has a 6 by 4 rug. How much floor is not covered?', '96 square units'], ['A rectangle is twice as long as it is wide. Its perimeter is 30 cm. What is its area?', '50 square cm']] });
D('angles', { why: 'An angle is a turn. The lengths of the sides do not matter. A small clock and a large clock both show the same angle at 3:00.',
  q: 'A pizza is cut into 8 equal slices. Ian eats 3 slices. What is the angle of the part he ate? What is the angle of the part that is left?',
  steps: ['A whole circle is 360°.', 'Each slice is 360 ÷ 8 = 45°.', 'He ate 3 × 45 = 135°.', 'What is left: 360 − 135 = 225°.'], a: 'The part he ate has an angle of 135°. The part that is left has an angle of 225°.',
  said: 'Jan says that this angle is larger than that one, because its sides are drawn longer.', fix: 'Long sides do not make a larger angle. Look at how far apart the sides are opened.',
  go: [['Two angles make a right angle. One is 4 times as large as the other. What are they?', '18° and 72°'], ['How many degrees does the minute hand turn in 20 minutes?', '120°'], ['Three equal angles make a straight line. What is the measure of each one?', '60°']] });
D('shapes', { why: 'We sort shapes by things that never change: sides, angles, and lines that are parallel or make square corners. If you turn a shape or make it larger, those things stay the same.',
  q: 'A triangle has two sides of the same length and one angle of 90°. What two names fit it? How many lines of symmetry does it have?',
  steps: ['A 90° angle makes it a right triangle.', 'Two equal sides make it isosceles.', 'Fold it so that the two equal sides match. The fold goes through the square corner.', 'No other fold works, so it has 1 line of symmetry.'], a: 'It is a right triangle and an isosceles triangle. It has 1 line of symmetry.',
  said: 'Kai says that two lines are parallel, because they do not touch in the picture.', fix: 'A line goes on forever. If the lines lean toward each other, they will meet later. Parallel lines never meet and are always the same distance apart.',
  go: [['Which shape has exactly 2 lines of symmetry: a square, a rectangle that is not a square, or a circle?', 'The rectangle'], ['A shape has 4 equal sides and no right angles. What is it?', 'A rhombus'], ['How many pairs of parallel sides does a regular hexagon have?', '3']] });
D('data', { why: 'A line plot keeps every measurement, so you can add them or compare them. You can also see where most of the data is and if one number is far from the rest.',
  q: 'A line plot shows bags of nuts: 2 bags of 1⁄4 pound, 3 bags of 1⁄2 pound and 2 bags of 3⁄4 pound. If all of the nuts were shared equally in 7 bags, how much would be in each bag?',
  steps: ['2 bags of 1⁄4 are 2⁄4. 3 bags of 1⁄2 are 6⁄4. 2 bags of 3⁄4 are 6⁄4.', 'Add: 2⁄4 + 6⁄4 + 6⁄4 = 14⁄4.', 'Share 14 fourths in 7 bags: 2 fourths in each bag.', '2⁄4 is 1⁄2 pound.'], a: '1⁄2 pound',
  said: 'Lou reads a stem-and-leaf plot: stem 4, leaves 0 3 3 7. He says that there are 4 numbers, and one of them is 0.', fix: 'The leaf is only the ones digit. Put the stem in front: 40, 43, 43 and 47.',
  go: [['The numbers are 12, 15, 15, 20 and 28. Find the range and the median.', 'Range 16, median 15'], ['Find the difference between the longest, 7⁄8 inch, and the shortest, 1⁄4 inch.', '5⁄8 inch'], ['A data set has a mode of 9 and 5 numbers: 4, 9, 6, ▢, 7. What is the missing number?', '9']] });
D('triarea', { why: 'Two triangles that are the same make a rectangle or a parallelogram. So one triangle covers half of it. That is why you multiply the base and the height and then take half.',
  q: 'A flag is a rectangle that is 10 inches by 8 inches. A red triangle has the bottom of the flag as its base, and its point touches the top. How much of the flag is NOT red?',
  steps: ['Area of the flag: 10 × 8 = 80 square inches.', 'The triangle has a base of 10 and a height of 8.', 'Its area is half of 10 × 8, or 40 square inches.', '80 − 40 = 40. Half of the flag is not red.'], a: '40 square inches',
  said: 'Mia finds the area of a triangle with a base of 6 and a height of 5: 6 × 5 = 30.', fix: '30 is the area of the whole rectangle. The triangle is half of that: 15 square units.',
  go: [['A triangle has an area of 24 and a base of 8. What is its height?', '6'], ['A square with sides of 6 is cut from corner to corner. What is the area of each part?', '18'], ['Two triangles have the same base. One is twice as high. How do the areas compare?', 'The higher one has twice the area']] });
})();
