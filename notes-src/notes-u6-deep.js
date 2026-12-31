/* ===== Owl Notes: the "Think harder" page, grade 6 math (2026-12-29) =====
   Same plan as notes-u5-deep.js. All wording and numbers are Owlmark's own, and every answer was worked out a second time. */
(function(){
const D = (k, o) => window.OWL_NOTE_DEEP('6', k, o);
D('rat', { why: 'A number line works like a ladder. Every step to the right is greater, on both sides of 0. So −2 is greater than −7, because you go up 5 steps to get from −7 to −2.',
  q: 'Point A is at −3 1⁄2. Point B is the opposite of A. Point C is halfway between A and 0. Put A, B, C and −1.7 in order from least to greatest.',
  steps: ['The opposite of −3 1⁄2 is 3 1⁄2, so B = 3 1⁄2.', 'Halfway between −3 1⁄2 and 0 is −1 3⁄4, so C = −1.75.', 'Compare −1.75 and −1.7. −1.75 is farther to the left.', 'The order is −3.5, −1.75, −1.7, 3.5.'], a: 'A, C, −1.7, B',
  said: 'Ana says that −0.6 is less than −0.75, because 6 is less than 75.', fix: 'Write both with two places: −0.60 and −0.75. On the number line −0.75 is farther left, so −0.75 is the lesser number.',
  go: [['How many integers are between −5.2 and 3.9?', '9 (−5 to 3)'], ['A number is 4 units from −1. What could it be?', '−5 or 3'], ['Which is greater, −(−8) or −8? By how much?', '−(−8), by 16']] });
D('abs', { why: 'Absolute value answers "how far?" Distance is never negative. That is why a debt of $30 and a gift of $30 have the same absolute value, even though they are opposites.',
  q: 'A pilot must fly at 9,000 feet and may be off by at most 150 feet. Four checks show 8,870, 9,140, 8,840 and 9,000 feet. Which check breaks the rule?',
  steps: ['Find the distance of each check from 9,000.', '|8,870 − 9,000| = 130, and |9,140 − 9,000| = 140. Both are fine.', '|8,840 − 9,000| = 160. That is more than 150.', '|9,000 − 9,000| = 0.'], a: 'The check of 8,840 feet',
  said: 'Ben says that |−7| + |3| = |−7 + 3|.', fix: 'Work it out. |−7| + |3| = 7 + 3 = 10. But |−7 + 3| = |−4| = 4. When the signs are different, the two are not equal.',
  go: [['What values of x make |x| = 6.5 true?', '6.5 and −6.5'], ['Which is greatest: |−12|, |9 − 15| or −|20|?', '|−12| = 12'], ['The distance between a and −4 is 9. What could a be?', '5 or −13']] });
D('int', { why: 'Subtracting takes something away. If you take away a debt of $5, you are $5 better off. That is why subtracting a negative number is the same as adding a positive one.',
  q: 'A diver is at −18 feet. She goes up 7 feet, down 15 feet and then up until she is at −9 feet. How far does she go up in the last move?',
  steps: ['First move: −18 + 7 = −11.', 'Second move: −11 − 15 = −26.', 'Last move goes from −26 to −9: −9 − (−26) = −9 + 26.', 'That is 17 feet up.'], a: '17 feet',
  said: 'Cal says that −6 − 4 = −2, because 6 − 4 = 2.', fix: 'You start at −6 and go 4 more to the left. That is −10. Cal moved to the right.',
  go: [['What number is missing? −13 + ▢ = −5', '8'], ['What is 4 − 9 + (−6) − (−11)?', '0'], ['Two integers have a sum of −3 and a difference of 11. What are they?', '4 and −7']] });
D('intmd', { why: 'Look at a pattern: 3 × −2 = −6, 2 × −2 = −4, 1 × −2 = −2, 0 × −2 = 0. Each answer goes up by 2. So −1 × −2 must be 2. That is why a negative times a negative is positive.',
  q: 'A stock changes by −$3 a day for 4 days. Then it changes by the same amount each day for 5 days. The total change is −$2. What was the change on each of the last 5 days?',
  steps: ['First 4 days: 4 × (−3) = −12 dollars.', 'The rest of the change: −2 − (−12) = 10 dollars.', 'Share it over 5 days: 10 ÷ 5 = 2.', 'It went up $2 each day. Check: −12 + 10 = −2. ✓'], a: '+$2 each day',
  said: 'Dee says that −5² and (−5)² are both 25.', fix: 'In −5² the exponent is only on the 5, so it is −25. In (−5)² the whole −5 is squared, and that is 25.',
  go: [['What number is missing? ▢ ÷ (−6) = 9', '−54'], ['Is the product of seven negative numbers positive or negative?', 'Negative'], ['What is −48 ÷ 6 × (−2)?', '16']] });
D('frmd', { why: 'To divide by 2⁄3, ask how many 2⁄3s fit into a number. There are 3 thirds in each whole, and you need 2 thirds each time. So you multiply by 3 and divide by 2. That is the same as multiplying by 3⁄2.',
  q: 'A board is 8 3⁄4 feet long. Eli cuts pieces of 1 1⁄6 feet. How many full pieces can he cut? If he makes the most he can, how much is left?',
  steps: ['Divide: 8 3⁄4 ÷ 1 1⁄6 = 35⁄4 ÷ 7⁄6.', '35⁄4 × 6⁄7 = 210⁄28 = 7 1⁄2.', 'So there are 7 full pieces and half of a piece.', 'Half of 1 1⁄6 feet is 7⁄12 foot.'], a: 'He can cut 7 full pieces, and 7⁄12 foot of the board is left.',
  said: 'Eli says that 7 1⁄2 means that 1⁄2 foot is left.', fix: 'The 1⁄2 is half of a PIECE, not half of a foot. A piece is 1 1⁄6 feet, so 7⁄12 foot is left.',
  go: [['Without dividing, is 5⁄6 ÷ 7⁄8 more or less than 5⁄6?', 'More, because 7⁄8 is less than 1'], ['3⁄5 of a number is 24. What is the number?', '40'], ['A rectangle has an area of 5⁄8 square mile and a side of 3⁄4 mile. How long is the other side?', '5⁄6 mile']] });
D('decmd', { why: 'Decimals are fractions with a bottom number of 10, 100 and so on. 0.3 × 0.04 is 3⁄10 × 4⁄100 = 12⁄1000. That is why the number of decimal places adds up.',
  q: 'Gas costs $3.45 a gallon. A car goes 31.5 miles on each gallon. How much does gas cost for a trip of 220.5 miles?',
  steps: ['Find the gallons: 220.5 ÷ 31.5 = 2,205 ÷ 315 = 7.', 'Multiply by the price: 7 × 3.45.', '7 × 3.45 = 24.15.', 'Estimate: 220 ÷ 30 is about 7, and 7 × $3.50 is about $25. ✓'], a: '$24.15',
  said: 'Gia divides 4.2 by 0.07 and gets 0.6.', fix: 'Multiply both numbers by 100: 420 ÷ 7 = 60. It makes sense, because 0.07 is tiny and fits many times into 4.2.',
  go: [['You know that 56 × 23 = 1,288. What is 5.6 × 0.023?', '0.1288'], ['What number is missing? 0.8 × ▢ = 0.05', '0.0625'], ['A stack of 40 cards is 1.2 cm high. How high is a stack of 52 cards?', '1.56 cm']] });
D('multi', { why: 'When a problem mixes fractions and decimals, both are just ways to write a number. Pick the form that makes the work easy. 1⁄3 is best as a fraction, and money is best as a decimal.',
  q: 'Hal earns $14.50 an hour. He works 6 1⁄2 hours on Friday and 1 1⁄3 times as long on Saturday. How much does he earn in the two days, to the nearest cent?',
  steps: ['Saturday: 6 1⁄2 × 1 1⁄3 = 13⁄2 × 4⁄3 = 52⁄6 = 8 2⁄3 hours.', 'Both days: 6 1⁄2 + 8 2⁄3 = 15 1⁄6 hours.', 'Pay: 15 1⁄6 × 14.50 = 91⁄6 × 14.50 = 1,319.5 ÷ 6.', 'That is 219.916..., so $219.92.'], a: '$219.92',
  said: 'Ida rounds 8 2⁄3 to 8.7 before she multiplies by $14.50.', fix: 'If you round in the middle, the last answer can be off. Keep 8 2⁄3 as a fraction, and round only at the end.',
  go: [['A 5-pound bag costs $8.25. How much do 2 2⁄5 pounds cost?', '$3.96'], ['3⁄8 of a 12.8-mile path is in the woods. How long is the part that is not?', '8 miles'], ['0.6 of a tank is 27 gallons. How many gallons is 2⁄3 of the tank?', '30']] });
D('gcf', { why: 'Prime factors are the building blocks of a number. The GCF uses the blocks that both numbers have. The LCM uses every block that you need to build either number.',
  q: 'A florist has 84 roses and 60 lilies. She makes bunches that are all the same and uses every flower. What is the greatest number of bunches, and what is in each one?',
  steps: ['Break into primes: 84 = 2 × 2 × 3 × 7, and 60 = 2 × 2 × 3 × 5.', 'Both have 2 × 2 × 3 = 12, so the GCF is 12.', 'Roses in each bunch: 84 ÷ 12 = 7.', 'Lilies in each bunch: 60 ÷ 12 = 5.'], a: '12 bunches with 7 roses and 5 lilies',
  said: 'Jan says that the LCM of 6 and 8 is 48, because 6 × 8 = 48.', fix: '48 is a common multiple, but not the least. 24 is a multiple of both. Multiplying works only when the numbers share no factors.',
  go: [['The GCF of two numbers is 9 and their sum is 45. What could they be?', '9 and 36, or 18 and 27'], ['Two buses leave at 8:00. One leaves again every 12 minutes and the other every 18. When do they next leave together?', '8:36'], ['Use the GCF to write 42 + 70 as a product.', '14 × (3 + 5)']] });
D('exp', { why: 'An exponent counts how many times the base is used as a factor. That is why numbers with exponents grow so fast. Each time the exponent goes up by 1, you multiply by the base again.',
  q: 'Would you rather have $1,000 today, or $1 today, $2 tomorrow, $4 the next day, and so on, with the money doubled each day for 12 days? Look only at the money you get on day 12.',
  steps: ['Day 1 is $1 = 2⁰, day 2 is 2¹, and day 3 is 2².', 'The exponent is 1 less than the day.', 'Day 12 is 2¹¹ = 2,048.', 'On day 12 alone you get more than $1,000.'], a: 'The doubling plan is better. Even though it starts with only $1, day 12 alone pays $2,048, and that is more than $1,000.',
  said: 'Kim says that 4³ = 12.', fix: '4³ means 4 × 4 × 4, not 4 × 3. It is 64.',
  go: [['Which is greater, 3⁵ or 5³?', '3⁵ (243 is more than 125)'], ['n² = 0.49 and n is positive. What is n?', '0.7'], ['What is (1⁄2)³ × 2⁵?', '4']] });
D('fdp', { why: 'Percent means "out of 100." So 45%, 45⁄100 and 0.45 are three names for one number. You can change to the name that makes a problem easy.',
  q: 'On a quiz, Lee got 17 of 20 right. Mia got 88%. Ned missed 3 of 25. Who had the best score?',
  steps: ['Lee: 17⁄20 = 85⁄100 = 85%.', 'Ned: he got 22 of 25 right, and 22⁄25 = 88⁄100 = 88%.', 'Mia has 88%.', 'Mia and Ned are tied, and both are ahead of Lee.'], a: 'Mia and Ned, with 88%',
  said: 'Ora writes 0.5% as 0.5.', fix: 'Percent means out of 100, so divide by 100. 0.5% = 0.005. The number 0.5 is 50%.',
  go: [['Put in order from least to greatest: 2⁄3, 0.6, 65%', '0.6, 65%, 2⁄3'], ['What percent of the numbers from 1 to 50 are multiples of 5?', '20%'], ['1⁄8 of a class is 12.5%. What percent is 5⁄8?', '62.5%']] });
D('ratio', { why: 'A ratio compares amounts that grow together. If you double one amount, you must double the other to keep the same mix. Adding the same number to both would change the mix.',
  q: 'A trail mix has nuts and raisins in a ratio of 5 to 3. Pat has 20 cups of nuts and 9 cups of raisins. What is the most trail mix he can make, and what is left over?',
  steps: ['The nuts could make 20 ÷ 5 = 4 groups. The raisins could make 9 ÷ 3 = 3 groups.', 'The raisins run out first, so he can make 3 groups.', 'He uses 3 × 5 = 15 cups of nuts and 9 cups of raisins. That is 24 cups.', 'Left over: 20 − 15 = 5 cups of nuts.'], a: '24 cups, with 5 cups of nuts left',
  said: 'Quin says that 3 to 4 and 5 to 6 are equal ratios, because he added 2 to both.', fix: 'Equal ratios come from multiplying. 3 to 4 is the same as 6 to 8. 3⁄4 = 0.75, but 5⁄6 is about 0.83.',
  go: [['The ratio of red to blue is 4 to 7. There are 66 in all. How many are blue?', '42'], ['a : b = 2 : 3 and b : c = 3 : 5. What is a : c?', '2 : 5'], ['A mix has 6 cups of water to 4 of juice. How much juice must you add to make it 1 to 1?', '2 cups']] });
D('rate', { why: 'A unit rate tells you about just one: one hour, one mile or one ounce. Once you know the amount for one, you can find it for any number.',
  q: 'Rae types 270 words in 6 minutes. Sam types 45 words in 50 seconds. They each type a paper of 1,080 words. Who is done first, and by how many minutes?',
  steps: ['Rae: 270 ÷ 6 = 45 words a minute.', 'Sam: 45 ÷ 50 = 0.9 word a second, and 0.9 × 60 = 54 words a minute.', 'Rae: 1,080 ÷ 45 = 24 minutes. Sam: 1,080 ÷ 54 = 20 minutes.', '24 − 20 = 4.'], a: 'Sam, by 4 minutes',
  said: 'Tia compares prices: "12 ounces for $3 is $4 for each ounce."', fix: 'Tia divided ounces by dollars. 12 ÷ 3 = 4 ounces for each dollar. The price is 3 ÷ 12 = $0.25 for each ounce.',
  go: [['A car goes 60 miles an hour. How many feet does it go in 1 second? (1 mile = 5,280 feet)', '88 feet'], ['A pump moves 7 1⁄2 gallons in 3⁄4 minute. How many gallons a minute is that?', '10'], ['5 workers paint a fence in 6 hours. At the same speed, how long do 3 workers take?', '10 hours']] });
D('pct', { why: 'A percent is a rate for each 100. 30% of 80 means 30 for each 100, and 80 is less than 100, so the answer is less than 30. Thinking like this helps you see a wrong answer.',
  q: 'Uma has read 60% of a book. She has 96 pages left. She reads 12 pages a day. How many pages has she read already, and in how many days will she finish?',
  steps: ['She has 100% − 60% = 40% left.', '40% is 96 pages, so 10% is 24 pages.', '60% is 6 × 24 = 144 pages.', 'Days to finish: 96 ÷ 12 = 8.'], a: 'She has read 144 pages already. She will finish in 8 days.',
  said: 'Vic says that if a price goes up 10% and then down 10%, it is the same as before.', fix: 'Try $100. Up 10% is $110. Then 10% of 110 is $11, so it goes down to $99. The second 10% is taken from a larger number.',
  go: [['18 is 24% of what number?', '75'], ['What percent of 40 is 50?', '125%'], ['20% of a number is 15 less than 50% of it. What is the number?', '50']] });
D('expr', { why: 'A variable holds a place for a number. An expression with a variable is like a machine: put any number in, follow the steps, and a value comes out.',
  q: 'A pool pass costs $30. Each visit costs $2 with the pass and $5 without it. Write an expression for v visits each way. Which costs less for 8 visits? For 12 visits?',
  steps: ['With the pass: 30 + 2v. Without it: 5v.', '8 visits: 30 + 16 = 46, and 5 × 8 = 40. No pass is cheaper.', '12 visits: 30 + 24 = 54, and 5 × 12 = 60. The pass is cheaper.', 'At 10 visits they are equal: 50 and 50.'], a: 'With the pass: 30 + 2v. Without it: 5v. For 8 visits it costs less without the pass ($40 compared to $46). For 12 visits it costs less with the pass ($54 compared to $60).',
  said: 'Wes writes "7 less than x" as 7 − x.', fix: 'Try a number. 7 less than 10 is 3, and that is 10 − 7. So write x − 7. The words come in the opposite order.',
  go: [['What is the value of 3a² − 2b when a = 2 and b = 5?', '2'], ['Write an expression for the perimeter of a rectangle with sides n and n + 4.', '4n + 8'], ['When is 2x greater than x²? Try x = 1, 2 and 3.', 'At x = 1 (2 is more than 1). At 2 they are equal.']] });
D('equiv', { why: 'The distributive property comes from area. A rectangle that is 4 high and x + 3 wide can be cut into a part of 4x and a part of 12. The whole and the two parts have the same area.',
  q: 'Is 4(x + 3) + 2x the same as 6(x + 2)? Show it with the properties, and then check with a number.',
  steps: ['Multiply out: 4(x + 3) + 2x = 4x + 12 + 2x.', 'Add the like terms: 6x + 12.', 'Multiply out the other one: 6(x + 2) = 6x + 12. They are the same.', 'Check with x = 1: 4 × 4 + 2 = 18, and 6 × 3 = 18. ✓'], a: 'Yes, they are the same, because both can be written as 6x + 12.',
  said: 'Xan says that 5x + 3 is the same as 8x.', fix: '5x and 3 are not like terms. 5x changes when x changes, and 3 does not. Try x = 2: 5x + 3 = 13, but 8x = 16.',
  go: [['Write 18x + 24 with the greatest common factor in front.', '6(3x + 4)'], ['What number makes these the same? 3(2x + ▢) = 6x + 15', '5'], ['Simplify 7y − 2 + 3(y + 4).', '10y + 10']] });
D('eq', { why: 'An equation is a balance. To find x, you undo what was done to it. You must do the same thing to both sides, or the balance tips.',
  q: 'Three tickets cost the same as one ticket and two $9 drinks. Write an equation for the price of a ticket, and solve it.',
  steps: ['Let t be the price of a ticket. The drinks cost 2 × 9 = 18 dollars.', '3t = t + 18.', 'Take 1 ticket from each side: 2t = 18.', 't = 9. Check: 3 × 9 = 27, and 9 + 18 = 27. ✓'], a: 'The equation is 3t = t + 18. A ticket costs $9.',
  said: 'Yan solves x ÷ 4 = 12 and gets x = 3.', fix: 'Yan divided again. To undo ÷ 4, multiply by 4: x = 48. Check: 48 ÷ 4 = 12.',
  go: [['Solve 2⁄3 n = 18.', 'n = 27'], ['Solve 5.4 = x − 2.75.', 'x = 8.15'], ['If x + 3 = 11, what is 2x − 5?', '11']] });
D('ineq', { why: 'An equation has one answer, but an inequality has many. x > 3 is true for 4, for 3.1 and for a million. The number line shows all of them at once.',
  q: 'A shelf holds at most 60 pounds. A box of 14 pounds is on it. Books weigh 2.5 pounds each. Write an inequality for the number of books, b, and find the most that fit.',
  steps: ['Books and box together: 2.5b + 14 ≤ 60.', 'Take away the box: 2.5b ≤ 46.', 'Divide: b ≤ 18.4.', 'You cannot have part of a book, so the most is 18.'], a: 'The inequality is 2.5b + 14 ≤ 60. The most books that fit is 18.',
  said: 'Zed graphs "x is at least 5" with an arrow to the left, because "least" sounds small.', fix: '"At least 5" means 5 or more. So put a closed circle on 5 and draw the arrow to the right.',
  go: [['Name an integer that makes both true: x > −4 and x < −2.', '−3'], ['Is 7 a solution of x < 7?', 'No. 7 is not less than 7.'], ['Write an inequality: "You must be under 12 to get the child price."', 'a < 12']] });
D('coord', { why: 'The two axes cut the plane into four parts. The signs tell you which part you are in. When you reflect a point over an axis, only one sign changes, because you move across only one line.',
  q: 'A triangle has corners at (−4, −2), (3, −2) and (−4, 6). Find its area. Then reflect it over the x-axis. What are the new corners?',
  steps: ['The bottom side goes from −4 to 3, so it is 7 units.', 'The left side goes from −2 to 6, so it is 8 units.', 'Area: 1⁄2 × 7 × 8 = 28 square units.', 'Over the x-axis, the y-coordinates change sign: (−4, 2), (3, 2) and (−4, −6).'], a: 'The area is 28 square units. The new corners are (−4, 2), (3, 2) and (−4, −6).',
  said: 'Abe says that the distance from (−5, 2) to (3, 2) is 2, because 5 − 3 = 2.', fix: 'The points are on different sides of 0. Add the distances from 0: 5 + 3 = 8 units.',
  go: [['The point (a, b) is in the second quadrant. In which quadrant is (b, a)?', 'The fourth'], ['A point is reflected over both axes and lands on (6, −1). Where did it start?', '(−6, 1)'], ['A rectangle has corners (−2, 5) and (4, −3) across from each other. What is its area?', '48 square units']] });
D('area', { why: 'Any triangle is half of a parallelogram, and any parallelogram can be cut and moved to make a rectangle. So all of these formulas come from one idea: count the squares in a rectangle.',
  q: 'A sign is a rectangle that is 24 inches by 16 inches with a triangle cut from one corner. The cut is 9 inches along the top and 8 inches down the side. What is the area of the sign?',
  steps: ['Rectangle: 24 × 16 = 384 square inches.', 'The cut corner is a right triangle: 1⁄2 × 9 × 8 = 36 square inches.', 'Subtract: 384 − 36 = 348.', 'The sign has an area of 348 square inches.'], a: '348 square inches',
  said: 'Bea finds the area of a triangle with the slanted side: base 10, slanted side 13, height 12. She writes 1⁄2 × 10 × 13.', fix: 'The height must meet the base at a right angle. Use 12, not 13: 1⁄2 × 10 × 12 = 60 square units.',
  go: [['A triangle and a square have the same area. The square has sides of 6. The triangle has a base of 9. What is its height?', '8'], ['A parallelogram has an area of 45 and a height of 5. What is its base?', '9'], ['The base of a triangle is tripled, and the height stays the same. What happens to the area?', 'It is tripled']] });
D('vol', { why: 'Volume fills a box, and surface area wraps it. Two boxes can hold the same amount but need different amounts of paper. A box that is close to a cube needs the least.',
  q: 'A box is 5 cm by 4 cm by 3 cm. A second box holds the same amount, but it is 10 cm long and 3 cm wide. How tall is it, and which box needs more paper to cover it?',
  steps: ['Volume of the first: 5 × 4 × 3 = 60 cubic cm.', 'Height of the second: 60 ÷ (10 × 3) = 2 cm.', 'First surface area: 2(20 + 15 + 12) = 94 square cm.', 'Second surface area: 2(30 + 20 + 6) = 112 square cm.'], a: 'The second box is 2 cm tall. Even though both boxes hold 60 cubic cm, the second one needs more paper: 112 square cm compared to 94.',
  said: 'Cal says that 1⁄2-inch cubes fit into a 1-inch cube 2 times, because 1 ÷ 1⁄2 = 2.', fix: '2 is only along one edge. There are 2 across, 2 deep and 2 high: 2 × 2 × 2 = 8 small cubes.',
  go: [['A cube has a volume of 64. What is its surface area?', '96'], ['A tank 1 1⁄2 by 2 by 2 2⁄3 feet is half full. How many cubic feet of water is that?', '4'], ['Every edge of a box is doubled. How many times as large is the volume?', '8 times']] });
D('stats', { why: 'The mean uses every number, so one very large number pulls it up. The median looks only at the middle, so it stays put. When one value is far from the rest, the median often tells the story better.',
  q: 'Six houses on a street have these prices, in thousands: 210, 215, 220, 220, 225 and 950. Find the mean and the median. Which one tells more about a usual house there?',
  steps: ['Add: 210 + 215 + 220 + 220 + 225 + 950 = 2,040.', 'Mean: 2,040 ÷ 6 = 340.', 'Median: the two middle numbers are 220 and 220, so it is 220.', 'No house is close to 340. The median tells more.'], a: 'The mean is 340 ($340,000), and the median is 220 ($220,000). The median tells more about a usual house, because one very expensive house pulls the mean up.',
  said: 'Dot says that the median of 3, 8, 10 and 15 is 8, because it is in the middle.', fix: 'There are 4 numbers, so there are two in the middle: 8 and 10. The median is halfway between them: 9.',
  go: [['Four numbers have a mean of 15. Three are 9, 14 and 20. What is the fourth?', '17'], ['Add a number to 4, 6, 6, 9 so that the median stays 6. What are the choices?', 'Any number'], ['Every score goes up by 5 points. What happens to the mean and to the range?', 'The mean goes up by 5. The range stays the same.']] });
D('plots', { why: 'A box plot cuts the data into four parts with about the same number of values. A long part does not hold more values. It only shows that those values are more spread out.',
  q: 'A box plot of 40 bus rides has these numbers of minutes: 12, 20, 24, 30, 58. About how many rides took 20 to 30 minutes? Why is the last part so long?',
  steps: ['20 is the lower quartile, and 30 is the upper quartile.', 'The box holds the middle half of the data.', 'Half of 40 is 20 rides.', 'The last part goes from 30 to 58. About 10 rides are spread out there, and at least one took 58 minutes.'], a: 'About 20 rides took 20 to 30 minutes. The last part is long because the slowest rides are spread out, from 30 to 58 minutes.',
  said: 'Eve says that the median of the box plot is 35, because it is halfway between 12 and 58.', fix: 'The median is the line in the box: 24. It is the middle ride, not the middle of the scale.',
  go: [['What are the range and the interquartile range for 12, 20, 24, 30, 58?', '46 and 10'], ['Is the data skewed to the left or to the right?', 'To the right'], ['Can a box plot tell you the mean?', 'No']] });
D('div', { why: 'Long division takes away large groups first. In 8,925 ÷ 35 you take away 200 groups of 35, then 50 groups, then 5. The digits of the answer are those groups.',
  q: 'A school orders 1,176 pencils. They come in packs of 24, and each pack costs $3. The school shares the packs equally among 7 grades. How many packs does each grade get, and how much do all of them cost?',
  steps: ['Packs: 1,176 ÷ 24 = 49.', 'Check: 49 × 24 = 1,176. ✓', 'Each grade: 49 ÷ 7 = 7 packs.', 'Cost: 49 × 3 = 147 dollars.'], a: '7 packs for each grade, and $147',
  said: 'Finn divides 6,120 by 15 and gets 48.', fix: '61 ÷ 15 is 4, with 1 left over. Bring down the 2 to make 12. 15 does not go into 12, so write 0. Then 120 ÷ 15 = 8. The answer is 408.',
  go: [['5,000 ÷ 48 = 104 R ▢', '8'], ['What is the least number you can add to 1,000 so that 37 divides it evenly?', '36 (1,036 = 28 × 37)'], ['▢ ÷ 26 = 315 R 9. What is the missing number?', '8,199']] });
D('decas', { why: 'You add tenths to tenths because they are the same size. Zeros at the end do not change a decimal, so you can write 7 as 7.000 to make every column full.',
  q: 'A runner\'s times for four laps are 58.42, 59.7, 61 and 57.885 seconds. Her goal is 240 seconds. By how much does she beat it or miss it?',
  steps: ['Write them all with three places: 58.420, 59.700, 61.000 and 57.885.', 'Add: 58.420 + 59.700 = 118.120. Then + 61.000 = 179.120. Then + 57.885 = 237.005.', 'Subtract from the goal: 240.000 − 237.005 = 2.995.', 'She is faster than her goal.'], a: 'She beats it by 2.995 seconds',
  said: 'Gus adds 4.6 + 0.35 and gets 0.81.', fix: 'Gus lined up the last digits. Line up the points: 4.60 + 0.35 = 4.95. The sum must be more than 4.6.',
  go: [['What number is missing? 12 − ▢ = 3.408', '8.592'], ['Which two of these add up to 5? 2.75, 1.8, 2.25, 3.3', '2.75 and 2.25'], ['Start at 0.9 and subtract 0.08 again and again. After how many times are you below 0.5?', '6 (0.42)']] });
D('twovar', { why: 'One quantity depends on the other. If you know the hours, you can find the pay, but the clock does not care about your pay. The one that depends is y.',
  q: 'A candle is 20 cm tall and burns 1.5 cm each hour. Write an equation for its height, h, after t hours. How tall is it after 6 hours? When is it 5 cm tall?',
  steps: ['It starts at 20 and loses 1.5 for each hour: h = 20 − 1.5t.', 'After 6 hours: 20 − 9 = 11 cm.', 'For 5 cm: 20 − 1.5t = 5, so 1.5t = 15.', 't = 10 hours.'], a: 'h = 20 − 1.5t. It is 11 cm after 6 hours, and 5 cm after 10 hours.',
  said: 'Hana sees x: 1, 2, 3 and y: 5, 10, 15 and writes y = x + 5.', fix: 'Check the rule with x = 1: 1 + 5 = 6, not 5. Each y is 5 times x, so y = 5x.',
  go: [['y = 3x + 2. What is x when y is 20?', '6'], ['A taxi costs $4 and $2.50 a mile. Write an equation for the cost, c, of m miles.', 'c = 4 + 2.5m'], ['Which is the independent variable: the age of a tree or its height?', 'The age']] });
D('statq', { why: 'A question is statistical if you expect different answers. "How old am I?" has one answer. "How old are the students in my school?" has many, and you can study them.',
  q: 'A histogram shows minutes of homework: 0 to 19 has 4 students, 20 to 39 has 9, 40 to 59 has 5 and 60 to 79 has 2. What percent did less than 40 minutes? Can you tell how many did exactly 30?',
  steps: ['Add all: 4 + 9 + 5 + 2 = 20 students.', 'Less than 40 minutes: 4 + 9 = 13.', '13⁄20 = 65%.', 'A bar shows only a group of values. You cannot see who did exactly 30.'], a: '65% of the students did less than 40 minutes. You cannot tell how many did exactly 30, because the bar only shows how many did 20 to 39.',
  said: 'Ian draws a histogram and leaves spaces between the bars.', fix: 'The groups in a histogram touch, because the numbers go on without a break. Spaces are for bar graphs with names, such as red and blue.',
  go: [['Is "How many days are in March?" a statistical question?', 'No. It has only one answer.'], ['Make it statistical: "How tall is Ana?"', 'One way: How tall are the students in Ana\'s class?'], ['In the histogram above, which group holds the median?', '20 to 39 (the 10th and 11th students)']] });
D('mad', { why: 'The MAD tells how far the numbers are from the mean, on average. A small MAD means that the numbers stay close together. You use absolute value, so that the distances above and below do not cancel.',
  q: 'Two archers have the same mean of 8 points. Jo: 7, 8, 8, 9. Kay: 4, 8, 10, 10. Find the MAD for each one. Who is steadier?',
  steps: ['Jo\'s distances from 8: 1, 0, 0 and 1. The MAD is 2 ÷ 4 = 0.5.', 'Kay\'s distances from 8: 4, 0, 2 and 2. The MAD is 8 ÷ 4 = 2.', 'Jo\'s MAD is smaller.', 'So Jo\'s scores stay closer to 8.'], a: 'Jo\'s MAD is 0.5, and Kay\'s is 2. Even though both have a mean of 8 points, Jo is steadier, because her scores stay closer to 8.',
  said: 'Lou finds the distances −3, 1 and 2 and says that the MAD is 0, because they add up to 0.', fix: 'Distances are never negative. Use 3, 1 and 2. The sum is 6, so the MAD is 6 ÷ 3 = 2.',
  go: [['Find the MAD of 2, 4, 6, 8.', '2'], ['Every number in a set is the same. What is the MAD?', '0'], ['Make a set of 3 numbers with a mean of 10 and a MAD of 2.', 'One way: 7, 10, 13']] });
D('ratmodel', { why: 'A tape diagram turns a ratio into boxes that are all the same size. Once you know the value of one box, you know everything.',
  q: 'The ratio of Mo\'s money to Nia\'s is 7 to 4. Mo gives Nia $15, and now they have the same amount. How much did each have at first?',
  steps: ['Draw 7 boxes for Mo and 4 for Nia. Mo has 3 boxes more.', 'To be equal, Mo gives half of the extra: 1 1⁄2 boxes.', '1 1⁄2 boxes is $15, so 1 box is $10.', 'Mo had 7 × 10 = 70, and Nia had 4 × 10 = 40. Check: 70 − 15 = 55 and 40 + 15 = 55. ✓'], a: 'Mo had $70, and Nia had $40',
  said: 'Ola says, "The ratio is 3 to 5 and there are 40 kids, so there are 3⁄5 × 40 = 24 boys."', fix: '3 to 5 means 8 boxes in all. Boys are 3⁄8 of the kids: 3 × 5 = 15 boys.',
  go: [['The points (2, 7) and (6, 21) are on a ratio graph. What is y when x is 10?', '35'], ['Red to blue is 5 to 2, and there are 21 more red. How many are blue?', '14'], ['A double number line shows 12 minutes for 5 pages. How many pages in 36 minutes?', '15']] });
D('density', { why: 'Density tells how tightly matter is packed. A small stone can be heavier than a big sponge, because more matter is packed into each cubic centimeter.',
  q: 'A metal block is 5 cm by 4 cm by 2 cm and has a mass of 316 grams. Another block of the same metal has a mass of 474 grams. What is its volume?',
  steps: ['Volume of the first block: 5 × 4 × 2 = 40 cubic cm.', 'Density: 316 ÷ 40 = 7.9 grams for each cubic cm.', 'The same metal has the same density.', 'Volume: 474 ÷ 7.9 = 60 cubic cm.'], a: '60 cubic cm',
  said: 'Pat says, "If I cut a block in half, its density is cut in half."', fix: 'Both the mass and the volume are cut in half, so the density stays the same.',
  go: [['Water has a density of 1 gram for each cubic cm. A block is 90 grams and 100 cubic cm. Does it float?', 'Yes (0.9 is less than 1)'], ['Density 2.5, volume 12. What is the mass?', '30 grams'], ['Two objects have the same mass. One has twice the volume. How do the densities compare?', 'It has half the density']] });
D('nets', { why: 'A net is the solid unfolded and laid flat. Every face is there one time. So the area of the net is the surface area of the solid.',
  q: 'A square pyramid has a base with sides of 6 cm. Each triangle has a height of 7 cm. Paper costs $0.05 for each square centimeter. How much does the paper for 10 pyramids cost?',
  steps: ['Base: 6 × 6 = 36 square cm.', 'Four triangles: 4 × 1⁄2 × 6 × 7 = 84 square cm.', 'One pyramid: 36 + 84 = 120 square cm.', 'Ten pyramids: 1,200 × 0.05 = 60 dollars.'], a: '$60',
  said: 'Quin finds the surface area of a triangular prism and counts only 4 faces.', fix: 'A triangular prism has 5 faces: 2 triangles and 3 rectangles. Draw the net and check off each one.',
  go: [['A cube has a surface area of 54. How long is an edge?', '3'], ['How many faces does a pyramid with a 5-sided base have?', '6'], ['A box without a lid is 8 by 5 by 3. What is its surface area?', '118']] });
D('circgraph', { why: 'A circle graph shows how one whole is shared. The parts must add up to 100%. If they do not, something is missing or was counted twice.',
  q: 'A circle graph shows how a club spends $800: food 35%, trips 1⁄4, prizes $120 and the rest for books. What percent is for books, and how much money is that?',
  steps: ['Trips: 1⁄4 = 25%.', 'Prizes: 120 ÷ 800 = 15%.', 'Books: 100 − 35 − 25 − 15 = 25%.', '25% of 800 is 200 dollars.'], a: '25% is for books. That is $200.',
  said: 'Rob asks 50 people to pick ALL of the sports that they like. He shows the votes in a circle graph.', fix: 'People could pick more than one, so the parts add up to more than 100%. A bar graph is the right choice.',
  go: [['A part of a circle graph is 15%. There are 240 votes. How many votes is that?', '36'], ['One part is 1⁄3 of the circle. About what percent is it?', 'About 33%'], ['Graph A shows 50% of 60 kids. Graph B shows 20% of 200 kids. Which part is more kids?', 'Graph B (40 is more than 30)']] });
})();
