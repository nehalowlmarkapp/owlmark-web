/* Owlmark: page-1 lesson steps that walk through the picture's own numbers.
   Each step keeps the general rule and adds the worked numbers right after it.
   Key = bankKey|topicId|i (i = 0 base lesson, i >= 1 is parts[i-1]). Loaded after every lesson file. */
(function () {
  var S = {
    // ---------- Kindergarten ----------
    'K|count|0': [
      'Touch the first apple and say 1.',
      'Move to the next apple and say the next number: 2, 3, 4. Touch each apple only once.',
      'Touch the last apple and say 5. Now every apple has a number.',
      'The last number you said tells how many: 5, so there are 5 apples.'],
    'K|cmp|0': [
      'Count each group: 5 cookies and 3 cupcakes.',
      'Line them up one by one: each cupcake gets a cookie partner. 2 cookies have no partner, so there are more cookies.',
      'The bigger number means more: 5 is more than 3.',
      'If nothing is left over, the groups are equal, like 3 cookies and 3 cupcakes.'],
    'K|word|0': [
      'Listen to the story. What happens? 3 frogs sit on a log, then 2 more hop on.',
      '"More", "join" and "in all" mean put together: add. 2 more frogs join the 3.',
      '"Left", "away" and "ate" mean take away: subtract.',
      'Use fingers and count: hold up 3, then 2 more: 4, 5. There are 5 frogs. 3 + 2 = 5.'],
    'K|word|1': [
      'Listen to the whole story: there are 5 balloons, then 2 pop.',
      'Ask: do things come (add) or go away (take away)? Popped balloons go away, so take away.',
      'Act it out: hold up 5 fingers, then put 2 down.',
      'Count what is left: 1, 2, 3. There are 3 balloons. 5 − 2 = 3.'],
    'K|meas|0': [
      'Line things up at the same starting point: the pencil and the crayon each start at the first cube.',
      'Look at the other end of each one and count its cubes.',
      'The one that goes farther is longer: the pencil is 5 cubes long, the crayon only 3, so the pencil is longer.',
      'For heavy and light, hold one in each hand: the one that pulls down more is heavier.'],
    'K|data|0': [
      'Sort the things into groups that are alike: apples, bananas and grapes.',
      'Count each group: 4 apples, 2 bananas, 3 grapes.',
      'The group with the biggest number has the most: 4 is the biggest, so apples.',
      'The group with the smallest number has the fewest: 2 is the smallest, so bananas.'],

    // ---------- Grade 1 ----------
    '1|cmp|0': [
      'Compare the tens digits first: 52 has 5 tens, 25 has 2 tens.',
      'More tens means the bigger number: 5 tens is more than 2 tens, so 52 is bigger.',
      'If the tens are the same, compare the ones: 52 and 57 both have 5 tens, and 2 ones is less than 7 ones, so 52 < 57.',
      'The mouth opens toward the bigger number: 52 > 25 means "52 is greater than 25". < means "less than", = means "equal".'],
    '1|word|0': [
      'Read the story slowly and find the question: 8 fish, 3 swim away. How many are left?',
      '"In all", "altogether" and "more joined" mean add.',
      '"Left", "fewer" and "how many more" mean subtract. Fish swimming away means subtract.',
      'Write the number sentence and solve: 8 − 3 = 5 fish. It makes sense: 5 is fewer than 8 because some fish left.'],
    '1|word|1': [
      'Find the two amounts: Mia has 9 stars, Leo has 5.',
      'Line them up one-to-one: each of Leo\'s 5 stars gets a partner from Mia.',
      'Count the extras that have no partner: Mia has 4 stars left over.',
      'Or subtract: bigger − smaller, 9 − 5 = 4. Mia has 4 more.'],
    '1|frac|0': [
      'Equal parts are all the same size: the top bar is cut into 2 parts that match exactly.',
      '2 equal parts are called halves: 1 shaded part out of 2 is one half.',
      '4 equal parts are called fourths or quarters: 1 shaded part out of 4 is one fourth.',
      'More parts means smaller parts: 1 fourth is smaller than 1 half.'],
    '1|len|0': [
      'Start the first paper clip right at the end of the crayon.',
      'Line up clips end to end: no gaps, no overlaps.',
      'Count the clips: 1, 2, 3, 4, 5.',
      'Say the number and the unit: the crayon is 5 paper clips long.'],
    '1|data|0': [
      'Read the title and the labels: "Favorite colors", with Red, Blue and Green.',
      'Find the top of each bar and read the number at the side: Red 5, Blue 3, Green 2.',
      'To find how many more, subtract the two numbers: Red has 5 − 3 = 2 more than Blue.',
      'To find how many in all, add them: 5 + 3 + 2 = 10 children.'],

    // ---------- Grade 2 ----------
    '2|cmp|0': [
      'Compare the hundreds: 427 and 472 both have 4 hundreds, so they tie.',
      'The hundreds are the same, so compare the tens: 427 has 2 tens, 472 has 7 tens.',
      '2 tens is less than 7 tens, so 427 is smaller. (If the tens tied too, you would compare the ones.)',
      'Write 427 < 472, "427 is less than 472". Use > for greater than and = for equal.'],
    '2|add1000|1': [
      'Break both numbers into hundreds, tens and ones: 345 = 300 + 40 + 5 and 232 = 200 + 30 + 2.',
      'Add each place: hundreds 300 + 200 = 500, tens 40 + 30 = 70, ones 5 + 2 = 7.',
      'If the ones or tens make 10 or more, trade up. Here 7 ones and 7 tens are both less than 10, so no trade.',
      'Put the parts together: 500 + 70 + 7 = 577.'],
    '2|word|0': [
      'Read the problem and find the question: one bus has 34 kids and another has 27. How many kids in all?',
      'Add when things join: "in all", "total", "altogether". The two buses of kids join, so add.',
      'Subtract when things leave or you compare: "left", "how many more", "fewer".',
      'Solve: 34 + 27 = 61 kids (4 + 7 = 11 ones, trade 10 ones for 1 ten; 3 + 2 + 1 = 6 tens). Check: about 30 + 30 = 60, so 61 makes sense.'],
    '2|word|1': [
      'Read the whole story: Kim had 20 stickers, got 15 more, then gave away 12.',
      'Find the first thing that happens and solve it: she got 15 more, so 20 + 15 = 35.',
      'Use that answer for the second thing: she gave away 12, so 35 − 12 = 23.',
      'Check that you answered the question asked: Kim has 23 stickers now.'],
    '2|time|1': [
      'Think about what is happening: breakfast, school, dinner or bedtime?',
      'Is it before noon (12:00, lunchtime)? Use a.m. Breakfast at 7:00 and school at 8:15 are a.m.',
      'Is it after noon? Use p.m. Dinner at 6:00 and bedtime at 8:30 are p.m.',
      'Check: would you be awake and doing this then? Breakfast at 7:00 p.m. would be at night, so 7:00 a.m. is right.'],

    // ---------- Grade 3 ----------
    '3|mult|1': [
      'Read the whole story and find each group: 7 rows of apple trees and 4 rows of pear trees, 8 trees in every row.',
      'Multiply to find each group: apples 7 × 8 = 56, pears 4 × 8 = 32.',
      'Read the question again: it asks for all the trees, so add.',
      'Do that last step and label your answer: 56 + 32 = 88 trees.'],
    '3|div|1': [
      'Look at the numbers you know in the equation, for example 24 ÷ 6 = ?.',
      'Think of the multiplication fact that uses them: ? × 6 = 24.',
      'Find the missing number in that fact: 4 × 6 = 24, so the missing number is 4.',
      'Check by putting your number back in: 24 ÷ 6 = 4. ✔'],
    '3|div|2': [
      'Find the sharing part and divide: 24 cookies shared by 4 friends is 24 ÷ 4 = 6 each.',
      'Find what happens next: each friend eats 2.',
      'Do the second step with your answer from step 1: 6 − 2 = 4.',
      'Reread the question to make sure you answered it: each friend has 4 cookies left.'],
    '3|multi|1': [
      'Write the starting amount: 250 points.',
      'Do the first change. Losing 120 means subtract: 250 − 120 = 130.',
      'Do the second change with the new amount. Earning 95 means add: 130 + 95 = 225 points.',
      'Estimate to check: 250 − 120 is about 130, and 130 + 100 = 230. 225 is close, so it is reasonable.'],
    '3|multi|2': [
      'Find the numbers and what happens to them: 5 packs of 4 pens, then 3 pens are lost.',
      'Write each step with the right operation: packs of pens means 5 × 4, and lost means − 3.',
      'Use a letter for the unknown number: (5 × 4) − 3 = p.',
      'Solve: 5 × 4 = 20, then 20 − 3 = 17, so p = 17 pens. Check: 17 + 3 = 20, which is 5 packs of 4.'],
    '3|round|1': [
      'Round each number to the nearest hundred: 389 rounds to 400 and 214 rounds to 200.',
      'Add the rounded numbers in your head: 400 + 200 = 600.',
      'Compare your estimate to the exact answer: 603 is very close to 600.',
      'If they were far apart (like 803), you would look for a mistake. 603 is reasonable.'],
    '3|addsub|2': [
      'Read the question and find the rows it names: Grade 3 = 245, Grade 4 = 318, Grade 5 = 276.',
      'Decide: a total means add (Grade 3 and Grade 5); how many more means subtract (Grade 4 than Grade 3).',
      'Line up the places and compute, trading as needed: 245 + 276 = 521 (5 + 6 = 11 ones, trade 1 ten); 318 − 245 = 73 (trade 1 hundred for 10 tens).',
      'Check with the opposite operation: 521 − 276 = 245 and 73 + 245 = 318. ✔'],
    '3|addsub|3': [
      'Draw a line and put the smaller number, 158, on the left and 403 on the right.',
      'Hop to the next friendly number: 158 + 2 = 160.',
      'Keep hopping until you land on 403: 160 + 40 = 200, then 200 + 203 = 403.',
      'Add up all your hops: 2 + 40 + 203 = 245. So 403 − 158 = 245.'],
    '3|equiv|1': [
      'Draw a number line from 0 to 1.',
      'Split it into 4 equal parts (fourths) and mark 2/4: 2 jumps from 0.',
      'Split another line of the same length into 2 equal parts (halves) and mark 1/2: 1 jump from 0.',
      'Both points land on the same spot, halfway to 1, so 2/4 = 1/2. Same spot = equivalent fractions.'],
    '3|cmpf|1': [
      'Draw two number lines from 0 to 1, the same length.',
      'Split one into 8 equal parts (eighths) and the other into 4 equal parts (fourths).',
      'Count to place each fraction: 3 jumps of 1/8 for 3/8, and 3 jumps of 1/4 for 3/4.',
      'The one farther right is greater: 3/4 is past halfway and 3/8 is before it, so 3/4 > 3/8.'],
    '3|perim|1': [
      'Start with the formula: perimeter = length + width + length + width. Here 22 = 7 + ? + 7 + ?.',
      'Add the two sides you know: 7 + 7 = 14 cm.',
      'Subtract from the perimeter to find what is left: 22 − 14 = 8 cm for the two widths.',
      'Divide by 2, because the two widths are equal: 8 ÷ 2 = 4 cm.'],
    '3|perim|2': [
      'Find the whole perimeter by adding all four sides: 8 + 5 + 8 + 5 = 26 m.',
      'Find the part with no fence: the gate is 2 m.',
      'Subtract the gate from the perimeter: 26 − 2 = 24 m.',
      'Label your answer with units: 24 meters of fence.'],
    '3|time|2': [
      'Write the start time: 3:30.',
      'Add the first part, the 20-minute warm-up: 3:30 + 20 minutes = 3:50.',
      'Add the 25-minute drills: 3:50 + 10 = 4:00 (60 minutes make a new hour), then 15 more = 4:15.',
      'Add the 15-minute game: 4:15 + 15 = 4:30. The last time is the end time: 4:30.'],
    '3|graphs|1': [
      'Find the key: one ⭐ = 4 books.',
      'Count the pictures in each row: Ana has 3 stars, Ben has 2 stars and half a star.',
      'Multiply or skip count: Ana has 3 × 4 = 12 books (4, 8, 12).',
      'For half a picture, add half the key: half of 4 is 2, so Ben has 4 + 4 + 2 = 10 books.'],
    '3|graphs|2': [
      'Read the value of each bar against the scale: Lila 14, Omar 8, Rosa 11.',
      '"In all", "total" or "together" means add: Lila and Omar found 14 + 8 = 22 shells.',
      '"More", "fewer" or "difference" means subtract: Lila found 14 − 8 = 6 more than Omar.',
      'For "A and B together than C", add first, then subtract: Omar and Rosa found 8 + 11 = 19, which is 19 − 14 = 5 more than Lila.'],

    // ---------- Grade 4 ----------
    '4|mult|2': [
      'Cover the zeros at the end of each number: 40 × 30 becomes 4 × 3.',
      'Multiply the numbers that are left: 4 × 3 = 12.',
      'Count all the zeros you covered: one in 40 and one in 30, so 2 zeros.',
      'Write that many zeros at the end: 12 becomes 1,200, so 40 × 30 = 1,200. (400 × 30 has 3 zeros: 12,000.)'],
    '4|div|0': [
      'Divide: start with the digit on the left. How many times does 4 fit in 9? 2 times. Write 2 on top.',
      'Multiply and subtract: 2 × 4 = 8, and 9 − 8 = 1. What is left (1) is smaller than 4, good.',
      'Bring down the 3 to make 13 and do it again: 4 fits 3 times, 3 × 4 = 12, and 13 − 12 = 1.',
      'Bring down the 5 to make 15: 4 fits 3 times, 3 × 4 = 12, and 15 − 12 = 3.',
      'No digits are left, so 3 is the remainder: 935 ÷ 4 = 233 R3. Each friend gets 233 stickers and 3 are left over.'],
    '4|div|2': [
      'Divide and find the quotient and remainder: 75 ÷ 8 = 9 R3, because 9 × 8 = 72 and 75 − 72 = 3.',
      'Reread the question: what does it ask about?',
      'If everyone must fit, round up: 9 vans hold 72 kids and 3 kids still need a seat, so you need 10 vans.',
      'If it asks for full vans, use the quotient: 9. If it asks what is left, use the remainder: 3 kids.'],
    '4|est|0': [
      'Round each number to a friendly number: $38 rounds to $40.',
      'Do the easy math with the friendly numbers: 3 × $40 = $120.',
      'Say "about" in your answer: the games cost about $120. (Exactly, 3 × $38 = $114, close to $120.)',
      'Use an estimate to check a real answer: if you got $1,140, it is far from $120, so look for a mistake.'],
    '4|multi|0': [
      'Read the whole problem and find the question: 75 students, 20 per bus. How many buses are needed?',
      'Plan: first find how many buses are full, then see who is left.',
      'Solve one step at a time: 3 × 20 = 60 students ride in 3 full buses, and 75 − 60 = 15 are left. So 75 ÷ 20 = 3 R15.',
      'Ask what the remainder means: 15 students still need a ride, so you need one more bus: 3 + 1 = 4 buses.',
      'Check: 4 buses have 80 seats, enough for 75. 3 buses (60 seats) would not be.'],
    '4|eq|0': [
      'The = sign means both sides are worth the same: n + 7 must equal 15.',
      'Look at what is being done to the unknown: 7 is added to n.',
      'Undo it with the opposite: + 7 is undone by − 7, so n = 15 − 7 = 8.',
      'Check by putting your number back in: 8 + 7 = 15. ✔'],
    '4|pat|0': [
      'Find how each number changes to get the next one: 5 to 10 is + 5, and 10 to 15 is + 5.',
      'Check that the change is the same every time: 15 to 20 is + 5 too. The rule is "add 5".',
      'Use the rule to find the next numbers: 20 + 5 = 25, then 25 + 5 = 30.',
      'Look for other features: every number ends in 0 or 5, and they go odd, even, odd, even.'],
    '4|addf|2': [
      'Find the amounts and the unit: 7/10 mile and 1/10 mile; 9/10 liter and 2/10 liter.',
      'Decide: running one part and then another is put together (add). Pouring some out is take away (subtract).',
      'Add or subtract the numerators and keep the denominator: 7 + 1 = 8, so 8/10. For the jug, 9 − 2 = 7, so 7/10.',
      'Write the answer with the unit: 8/10 mile in all, and 7/10 liter left.'],
    '4|area|0': [
      'Area = length × width. It counts the squares inside: 6 × 3 = 18 square feet of soil.',
      'Perimeter = the distance around: 6 + 3 + 6 + 3 = 18 feet, or 2 × (6 + 3) = 18 feet of fence. Same number here by chance, but different units!',
      'Missing side with area: divide. Area 18 and length 6 means width = 18 ÷ 6 = 3 feet.',
      'Missing side with perimeter: half the perimeter is one length + one width. 18 ÷ 2 = 9, and 9 − 6 = 3 feet.'],
    '4|conv|1': [
      'Find the conversion fact: 1 gallon = 4 quarts.',
      'Multiply the big unit by the fact: 2 gallons × 4 = 8 quarts.',
      'Add the small units that were already there: 8 + 3 = 11 quarts.',
      'Now add, subtract or compare in quarts: 2 gallons 3 quarts = 11 quarts, which is more than 10 quarts.'],
    '4|data|0': [
      'In a stem-and-leaf plot, the stem is the tens digit and each leaf is a ones digit: "1 | 2 5 5" means 12, 15, 15.',
      'The mode is the value that shows up most often: 24 shows up 3 times.',
      'The range is the greatest value minus the least value: 36 − 12 = 24 feet.',
      'The median is the middle value in order: there are 9 values, so the 5th one, 24 feet.'],
    '4|data|1': [
      'Read the key so you know what a stem and leaf make: 3 | 2 = 32.',
      'Write out each value, stem then leaf: 32, 35, 38, 40, 44, 51.',
      'Count leaves to find how many values there are: 3 + 2 + 1 = 6.',
      'Least = first leaf of the top stem: 32. Greatest = last leaf of the bottom stem: 51.'],
    '4|data|2': [
      'Read the title and the unit: puppy weights, in pounds.',
      'Count the ✕ marks above each number: 2 puppies at 1 pound, 3 at 1 1/2, 1 at 2, and 2 at 2 1/2. That is 8 puppies.',
      'For difference questions, find the greatest and least marked values: 2 1/2 and 1.',
      'Subtract, using fraction rules: 2 1/2 − 1 = 1 1/2 pounds.'],

    // ---------- Grade 5 ----------
    '5|round|0': [
      'Line up the decimal points: 0.5, 0.45 and 0.405.',
      'Add zeros at the end so every number has the same number of places: 0.500, 0.450, 0.405. This does not change the value.',
      'Compare from the left: 5 tenths beats 4 tenths, so 0.500 is greatest. 0.450 and 0.405 tie in tenths; in hundredths 5 > 0, so 0.450 > 0.405.',
      'To round, look at the digit just right of the rounding place: 0.405 to the nearest tenth looks at 0, less than 5, so it stays 0.4. 0.450 looks at 5, so it rounds up to 0.5.'],
    '5|div|1': [
      'Divide and find the quotient and remainder: 250 ÷ 48 = 5 R10, because 5 × 48 = 240.',
      'Everyone must fit (buses, boxes)? Round up: 5 full buses leave 10 students, so you need 6 buses.',
      'Only whole things count (tickets)? Use the quotient: $100 ÷ $15 = 6 R10, because 6 × 15 = 90. You can buy 6 tickets; $10 is not enough for a 7th.',
      'Something can be cut (pizza, ribbon)? Write the remainder as a fraction: 7 ÷ 4 = 1 R3, so each gets 1 3/4 pizzas.'],
    '5|decas|0': [
      'Write the numbers so the decimal points line up: 4.50 above 2.36.',
      'Fill empty places with zeros so both numbers have the same number of places: 4.5 is written 4.50.',
      'Add like whole numbers, starting from the right: hundredths 0 + 6 = 6, tenths 5 + 3 = 8, ones 4 + 2 = 6.',
      'Bring the decimal point straight down into the answer: 6.86, so the total is $6.86.'],
    '5|fdiv1|0': [
      'The fraction a/b means a ÷ b: 3 sandwiches ÷ 4 kids = 3/4 of a sandwich each.',
      'The number being shared goes on top (3 sandwiches). The number of people goes on the bottom (4 kids).',
      'If the top is bigger than the bottom, the answer is more than 1: 7 sandwiches for 4 kids is 7/4 = 1 3/4 each.',
      'Check: multiply the answer by the number of groups: 3/4 × 4 = 3 sandwiches. ✔'],
    '5|addf|1': [
      'Decide: "in all" means add (2/3 + 3/4); "how much longer" means subtract (3/4 − 2/3).',
      'Find a common denominator, a multiple of both bottoms: 12 works for 3 and 4.',
      'Rename each fraction, then add the tops: 2/3 = 8/12 and 3/4 = 9/12, so 8/12 + 9/12 = 17/12. (Subtract: 9/12 − 8/12 = 1/12.)',
      'Change the improper fraction to a mixed number: 17/12 = 1 5/12 hours in all.'],
    '5|addf|2': [
      'LCM: list multiples of each denominator. 6: 6, 12, 18, 24. 8: 8, 16, 24. The smallest they share is 24.',
      'Rename both fractions with 24 and add: 1/6 = 4/24 and 3/8 = 9/24, so 4/24 + 9/24 = 13/24.',
      'GCF: find the biggest number that divides the top and bottom. Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. The GCF is 6.',
      'Divide top and bottom by the GCF: 12 ÷ 6 = 2 and 18 ÷ 6 = 3, so 12/18 = 2/3.'],
    '5|multf|3': [
      'Draw a square. Cut it into 4 columns (fourths) and 3 rows (thirds): 3 × 4 = 12 small boxes.',
      'Shade 3 of the 4 columns (3/4) and 2 of the 3 rows (2/3).',
      'Count the boxes shaded twice: 2 × 3 = 6 (top × top), out of 3 × 4 = 12 (bottom × bottom). That is 6/12.',
      'Simplify if you can: 6/12 = 1/2. So 2/3 × 3/4 = 1/2.'],
    '5|divf|1': [
      'Read it as "how many 1/2s fit in 6?"',
      'Count how many halves fit in 1 whole: 2 (the denominator).',
      'Multiply by the number of wholes: 6 × 2 = 12 bags.',
      'Check: 12 × 1/2 = 6 pounds. ✔'],
    '5|ooo|1': [
      'Find the first action in the words and write it: "subtract 4 from 9" is 9 − 4.',
      '"Then multiply by 6" comes after, so put the first part in parentheses: (9 − 4) × 6.',
      '"Subtract A from B" means B − A: "subtract 4 from 9" is 9 − 4, not 4 − 9. The order flips!',
      'Check: (9 − 4) × 6 = 5 × 6 = 30. Without parentheses, 9 − 4 × 6 would mean 9 − 24, which is not the story.'],
    '5|ooo|2': [
      'Find what was done to the unknown, in order: first n was multiplied by 8, then 11 was added.',
      'Undo the last step first with the opposite operation: undo + 11 by subtracting, 99 − 11 = 88.',
      'Keep undoing until the letter is alone: undo × 8 by dividing, 88 ÷ 8 = 11. So n = 11.',
      'Check by putting your answer back in: 8 × 11 + 11 = 88 + 11 = 99. ✔'],
    '5|vol|0': [
      'Volume counts unit cubes. It is measured in cubic units, like cubic centimeters (cm³).',
      'Count one layer: length × width = 4 × 3 = 12 cubes.',
      'Multiply by the number of layers (the height): 12 × 2 = 24 cubes.',
      'So Volume = length × width × height: 4 × 3 × 2 = 24 cubic units.',
      'For a shape made of two boxes, find each volume and add them.'],
    '5|vol|1': [
      'Start with the formula: V = l × w × h.',
      'Put in the numbers you know: l = 6, w = 5, h = 4.',
      'To find volume, multiply all three: 6 × 5 = 30, and 30 × 4 = 120 cubic units.',
      'To find a missing side, divide the volume by the product of the other two: if V = 120, l = 6 and w = 5, then h = 120 ÷ 30 = 4.'],
    '5|vol|2': [
      'Split the shape into rectangular prisms: a bottom block and a top block.',
      'Find the volume of each one with V = l × w × h: bottom 8 × 5 × 2 = 80, top 4 × 5 × 3 = 60.',
      'Add the volumes: 80 + 60 = 140.',
      'Write cubic units: 140 cubic feet.'],
    '5|coord|0': [
      'Start at the origin, (0, 0), where the two axes meet.',
      'The first number (x) tells how far to go across: for (3, 5), go 3 to the right.',
      'The second number (y) tells how far to go up: then go 5 up.',
      'Write the point as (x, y), with across first: A is (3, 5), not (5, 3).'],
    '5|money|0': [
      'Decide what to do: total cost → multiply, unit price → divide, change → subtract. One pen from a 4-pack is a unit price, so divide: $3.60 ÷ 4.',
      'Think in cents if it helps: $3.60 is 360 cents, and 360 ÷ 4 = 90 cents.',
      'Count up to find change: paying $5 for $3.60, count $0.40 up to $4.00, then $1 up to $5.00, so the change is $1.40.',
      'Write the answer with $ and two decimal places: one pen costs $0.90. Check: 4 × $0.90 = $3.60. ✔'],
    '5|data|0': [
      'Mean (average): add all the values, then divide by how many there are: 62 + 66 + 71 + 69 + 75 = 343, and 343 ÷ 5 = 68.6°F.',
      'Median: put the values in order (62, 66, 69, 71, 75) and find the middle one: 69°F.',
      'Mode: the value that shows up most (no value repeats here, so there is no mode). Range: greatest minus least, 75 − 62 = 13°F.',
      'On a line graph, read across the bottom for the time and up the side for the value: Wednesday was 71°F, then it dipped to 69°F on Thursday.'],
    '5|data|1': [
      'Read the title and the labels on both axes: bean plant height in cm, week by week.',
      'Find a point: go across to the time, then up to the value. Week 3 is at 9 cm.',
      'For "change", subtract the two values: Week 2 to Week 3 is 9 − 5 = 4 cm; Week 3 to Week 4 is 10 − 9 = 1 cm.',
      'Steep up = fast increase (Week 2 → 3, +4 cm); almost flat = slow (Week 3 → 4, +1 cm); down = decrease.'],
    '5|data|2': [
      'Mean: add all the values: 6 + 7 + 8 + 9 + 10 = 40.',
      'Divide by how many values there are: 5 values, so 40 ÷ 5 = 8.',
      'Median: put the values in order from least to greatest: 6, 7, 8, 9, 10.',
      'The middle one is the median: 8. (With two middles, like 6, 7, 9, 10, find the number halfway between 7 and 9: 8.)'],

    // ---------- Grade 6 ----------
    '6|int|1': [
      'Write the starting amount as a positive or negative number: 4° below zero is −4.',
      'Decide if the change is up (add) or down (subtract): rising 9° means + 9.',
      'Compute using a number line: from −4, go 4 right to reach 0, then 5 more to 5. So −4 + 9 = 5.',
      'Answer in words with units: it is 5°. The diver: −30 + 12 = −18 ft, still below sea level, which makes sense.'],
    '6|frmd|1': [
      'Keep the first fraction: 3/4.',
      'Change ÷ to ×: 3/4 × ?',
      'Flip the second fraction (write its reciprocal): 1/8 becomes 8/1.',
      'Multiply and simplify: 3/4 × 8/1 = 24/4 = 6. Six 1/8 pieces fit in 3/4. (Change mixed numbers like 1 1/2 to 3/2 first.)'],
    '6|multi|0': [
      'Read the whole problem and find the question: 4 juices at $1.25, a cookie at $2.50, paid with $10. How much change?',
      'Plan the steps: the juice cost first, then the total, then the change.',
      'Do one step at a time with units: 4 × $1.25 = $5.00; $5.00 + $2.50 = $7.50; $10.00 − $7.50 = $2.50.',
      'Check that the answer makes sense: $2.50 is less than $10, and $7.50 + $2.50 = $10.00. ✔'],
    '6|ratio|1': [
      'Draw a box for each part of the ratio: 2 boxes for boys, 3 boxes for girls.',
      'Find the total number of boxes: 2 + 3 = 5.',
      'Divide the given amount by the boxes it matches: 25 students ÷ 5 boxes = 5 students in each box.',
      'Multiply to find each quantity: boys 2 × 5 = 10, girls 3 × 5 = 15. Check: 10 + 15 = 25. ✔'],
    '6|expr|0': [
      'A variable (like n or x) is a letter that stands for a number: your age in 5 years is a + 5.',
      'Turn words into math: "5 more than n" is n + 5, "3 times n" is 3n, "7 less than n" is n − 7 (the order flips).',
      'To evaluate, replace the letter with its number, in parentheses: if n = 10, then 3n = 3(10) = 30.',
      'Then follow the order of operations (parentheses, exponents, × and ÷, then + and −): if n = 4, 3n + 5 = 12 + 5 = 17.'],
    '6|eq|0': [
      'Find what is being done to x: in x + 7 = 12, 7 is added.',
      'Do the opposite to BOTH sides: subtract 7, so x + 7 − 7 = 12 − 7.',
      'Now x is by itself: x = 5. That is the solution.',
      'Check: put 5 back in the original equation: 5 + 7 = 12. ✔'],
    '6|eq|1': [
      'Choose a letter for the unknown and say what it means: m = the money Maya saved.',
      'Translate the words: "got $15 more" is + 15.',
      'Write "=" where the story gives the result: "now has $42", so m + 15 = 42.',
      'Solve and check in the story: m = 42 − 15 = 27, so she saved $27. Check: $27 + $15 = $42. ✔'],
    '6|ineq|0': [
      'Symbols: < less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to.',
      '"At least" means ≥ and "at most" or "no more than" means ≤: "at least 48 inches" is h ≥ 48, and "at least 3" is x ≥ 3.',
      'A closed circle means the number is included, an open circle means it is not: 3 counts in x ≥ 3, so the circle at 3 is closed.',
      'Shade toward the numbers that make it true: right for > and ≥. So 3, 4, 5 and up work. Check: 5 ≥ 3 is true, 1 ≥ 3 is false.'],
    '6|coord|0': [
      'Start at the origin (0, 0), where the axes cross.',
      'The first number (x) moves left or right: A (3, 2) goes 3 right; B (−4, −1) goes 4 left, because −4 is negative.',
      'The second number (y) moves up or down: A goes 2 up; B goes 1 down, because −1 is negative.',
      'Reflecting across the x-axis changes the sign of y: A (3, 2) becomes (3, −2). Across the y-axis changes the sign of x: (−3, 2).'],
    '6|area|0': [
      'Rectangle or parallelogram: area = base × height. The 8 cm by 6 cm rectangle has 8 × 6 = 48 square cm.',
      'Triangle: area = 1/2 × base × height = 1/2 × 8 × 6 = 24 square cm, half of the rectangle.',
      'The height is straight up from the base at a right angle (6 cm here), not along a slanted side.',
      'Odd shapes: split them into rectangles and triangles, find each area, then add (or subtract a missing piece).'],
    '6|area|1': [
      'Split the shape into rectangles and triangles: a rectangle 8 × 6 with a triangle on top.',
      'Find any missing side lengths from the ones you know: the triangle\'s base is the rectangle\'s top, 8, and its height is 3.',
      'Find each area: rectangle 8 × 6 = 48; triangle 1/2 × 8 × 3 = 12.',
      'Add the areas: 48 + 12 = 60 square units.'],
    '6|vol|1': [
      'Find the three different faces of the 5 × 3 × 2 box: 5 × 3 = 15, 5 × 2 = 10, 3 × 2 = 6.',
      'Each face has a matching partner, so double each: 30, 20 and 12.',
      'Add all six faces: 30 + 20 + 12 = 62.',
      'Write square units (area), not cubic units (volume): 62 square units.'],
    '6|stats|0': [
      'Mean: add all the values and divide by how many there are: 6 + 8 + 8 + 9 + 14 = 45, and 45 ÷ 5 = 9.',
      'Median: put the values in order and find the middle: 6, 8, 8, 9, 14, so the median is 8.',
      'Mode: the value that appears most often: 8 (twice). Range: largest − smallest, 14 − 6 = 8.',
      'A statistical question expects many different answers, like "What did students in my class score?" (not "What did Ana score?").'],

    // ---------- Grade 7 ----------
    '7|word|0': [
      'Decide what is positive and what is negative: warmer is up (+), colder is down (−).',
      'Write the problem as an expression with signed numbers: starts at 6°F and drops 10 degrees, so 6 − 10.',
      'Compute one step at a time: from 6, go down 6 to reach 0, then 4 more to −4. So 6 − 10 = −4.',
      'Answer in words with units: "The temperature was −4°F."'],
    '7|exp|0': [
      'Same base, multiplying: ADD the exponents. 2³ × 2⁴ = 2⁷, because 3 + 4 = 7 (three 2s times four 2s is seven 2s).',
      'Same base, dividing: SUBTRACT the exponents. 5⁶ ÷ 5² = 5⁴, because 6 − 2 = 4.',
      'Power of a power: MULTIPLY the exponents. (3²)³ = 3² × 3² × 3² = 3⁶, because 2 × 3 = 6.',
      'The rules only work when the bases are the same: 2³ × 5⁴ cannot be joined into one power.'],
    '7|eq|0': [
      'Undo the + or − on the side with x by doing the opposite to both sides: 3x + 5 − 5 = 20 − 5, so 3x = 15.',
      'Undo the × or ÷ by doing the opposite to both sides: 3x ÷ 3 = 15 ÷ 3, so x = 5.',
      'Check by putting your answer back in: 3 × 5 + 5 = 15 + 5 = 20. ✔',
      'Word problems: let a letter stand for the unknown, write the equation, then solve the same way.'],
    '7|eq|1': [
      'Find the one-time amount: $5 for shoes.',
      'Find the "per" or "each" amount: $4 per game. It multiplies the unknown number of games: 4g.',
      'Write: (rate × unknown) + one-time amount = total, so 4g + 5 = 25.',
      'Solve: undo + 5 first (4g = 20), then undo × 4 (g = 20 ÷ 4 = 5 games). Check: 4 × 5 + 5 = 25. ✔'],
    '7|ineq|0': [
      'Solve with the same moves as an equation: in −2x < 6, x is multiplied by −2, so divide both sides by −2.',
      'You divided by a NEGATIVE number, so flip the sign: 6 ÷ (−2) = −3, and < becomes >, so x > −3.',
      'Graph: open circle at −3 (> does not include −3), shaded right.',
      'Check with a test number from the shaded part: x = 0 gives −2 × 0 = 0, and 0 < 6 is true. ✔'],
    '7|prop|0': [
      'Write two ratios with the same units in the same places: 2 cups / 4 people = c cups / 10 people.',
      'Find the unit rate: 2 ÷ 4 = 0.5 cup per person, so 10 people need 0.5 × 10 = 5 cups.',
      'Or cross-multiply: 2 × 10 = 4 × c, so 20 = 4c and c = 5.',
      'Check that the answer makes sense: more people need more cups, and 5 cups > 2 cups. ✔'],
    '7|propw|0': [
      'Find the unit rate: divide to get the cost of 1 pound, $6.75 ÷ 3 = $2.25.',
      'Multiply the unit rate by the new amount: $2.25 × 7 = $15.75.',
      'Or set up a proportion: 3/6.75 = 7/c, so 3c = 47.25 and c = 15.75.',
      'Label the answer with units: 7 pounds cost $15.75.'],
    '7|pct|2': [
      'Start with the formula: I = P × r × t. Here P = $500.',
      'Change the rate to a decimal: 4% = 4 ÷ 100 = 0.04.',
      'Multiply principal × rate × years: for 1 year, 500 × 0.04 × 1 = $20; for 3 years, 500 × 0.04 × 3 = $60.',
      'For the total in the account, add the interest to the principal: $500 + $60 = $560 after 3 years.'],
    '7|scale|0': [
      'Read the scale: 1 cm on the map = 5 m in real life.',
      'Drawing to real: multiply by the scale. 3 cm × 5 = 15 m.',
      'Real to drawing: divide by the scale. A 40 m path is 40 ÷ 5 = 8 cm on the map.',
      'Area grows by the scale factor squared: a 1 cm by 1 cm square on the map is 5 m by 5 m = 25 square meters in real life.'],
    '7|stats|0': [
      'Center: mean (average) or median (middle). Both teams have a median of 45, the middle of 5 ordered scores.',
      'Variation: range = max − min. Team A: 47 − 40 = 7. Team B: 60 − 30 = 30.',
      'If there is an outlier, use the median and IQR, because the mean gets pulled toward the outlier.',
      'Compare centers first, then spreads, and say what it means: typical scores are the same, but Team B\'s scores are much less consistent.'],
    '7|sample|0': [
      'A sample is a small group chosen from a larger population: 40 students asked, out of a school of 500.',
      'A random sample gives everyone the same chance to be picked, so it represents the school fairly.',
      'Find the fraction or percent in the sample: 12 out of 40 = 12/40 = 3/10 = 30%.',
      'Multiply by the population size to predict: 30% of 500 = 0.30 × 500 = 150 students.'],
    '7|prob|0': [
      'Probability = favorable outcomes ÷ total outcomes: 3 red marbles out of 5, so P(red) = 3/5 = 0.6.',
      'The sample space lists every possible outcome. Two actions? Multiply their counts: a coin and a number cube give 2 × 6 = 12 outcomes.',
      'Theoretical probability comes from reasoning (3/5). Experimental probability comes from what happened: 7 reds in 10 picks is 7/10.',
      'Expected count = probability × number of trials: in 20 picks, expect 3/5 × 20 = 12 reds.'],
    '7|prob|1': [
      'List all outcomes with a tree diagram, table or list: H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6.',
      'Total outcomes = choices for event 1 × choices for event 2: 2 × 6 = 12.',
      'Count the outcomes that match: heads and 6 is only H6, so 1.',
      'Probability = matching ÷ total: 1/12.'],

    // ---------- Grade 8 ----------
    '8|eq|0': [
      'Distribute and combine like terms on each side: 5x + 3 = 2x + 18 is already simplified.',
      'Move the x-terms to one side by subtracting 2x from both sides: 3x + 3 = 18.',
      'Move the numbers to the other side by subtracting 3: 3x = 15.',
      'Divide by the number in front of x: x = 15 ÷ 3 = 5. Check: 5(5) + 3 = 28 and 2(5) + 18 = 28. ✔'],
    '8|eq|1': [
      'Simplify both sides: 2(x + 3) = 2x + 6 becomes 2x + 6 = 2x + 6.',
      'Move the x-terms to one side by subtracting 2x: 6 = 6.',
      'The x\'s cancelled, so look at what is left: 6 = 6.',
      'True statement (6 = 6): infinitely many solutions. False (2x + 2 = 2x + 9 gives 2 = 9): no solution. x = number (3x = 12 gives x = 4): one solution.'],
    '8|ineq|0': [
      'Undo adding or subtracting first: −3x + 1 ≥ 7, subtract 1 from both sides, −3x ≥ 6.',
      'Then divide by the number in front of x: 6 ÷ (−3) = −2.',
      'That number is negative, so flip the inequality sign: ≥ becomes ≤, so x ≤ −2.',
      'Graph with a closed circle at −2 (≤ includes it), shaded left. Check x = −3: −3(−3) + 1 = 10, and 10 ≥ 7. ✔'],
    '8|lineq|0': [
      'm is the slope (rate of change) and b is the y-intercept (starting value): in y = 2x + 1, m = 2 and b = 1.',
      'To graph: plot (0, 1), then go right 1 and up 2 to (1, 3), and connect.',
      'From a story: $2 per ride plus a $1 fee is y = 2x + 1. The per-item cost is m; the one-time fee is b.',
      'From two points like (0, 1) and (2, 5): find m first, (5 − 1) ÷ (2 − 0) = 2, then use a point to find b = 1.'],
    '8|lineq|1': [
      'Find the slope: m = (y₂ − y₁) ÷ (x₂ − x₁) = (13 − 7) ÷ (5 − 2) = 6 ÷ 3 = 2.',
      'Put m and one point into y = mx + b: 7 = 2(2) + b.',
      'Solve for b: 7 = 4 + b, so b = 3.',
      'Write y = 2x + 3 and check with the other point: 2(5) + 3 = 13. ✔'],
    '8|sys|0': [
      'A system is two equations together, like y = x − 1 and y = −x + 3. Its solution is the point that works in both.',
      'On a graph, the solution is where the lines cross: (2, 1). Check: 2 − 1 = 1 and −2 + 3 = 1. ✔',
      'Different slopes (1 and −1) → one solution. Same slope, different intercepts → parallel lines, no solution.',
      'Same slope and same intercept → the same line, infinitely many solutions.'],
    '8|sys|1': [
      'Get one equation as "y = …": y = 2x + 1 already is.',
      'Substitute that expression into the other equation: y = x + 4 becomes 2x + 1 = x + 4.',
      'Solve for the one variable left: subtract x (x + 1 = 4), then subtract 1 (x = 3).',
      'Plug back in to find the other: y = 3 + 4 = 7, so the solution is (3, 7). Check: 2(3) + 1 = 7. ✔'],
    '8|func|0': [
      'Function: every input (x) has exactly one output (y): 1 → 5, 2 → 8, 3 → 11, 4 → 14.',
      'Domain = all the inputs: 1, 2, 3, 4. Range = all the outputs: 5, 8, 11, 14.',
      'Linear: y changes by the same amount each time x goes up 1. Here y goes up 3 every time, so it is linear: y = 3x + 2.',
      'Increasing: the graph goes up left to right, like this one (5, 8, 11, 14). Decreasing: down. Constant: flat.'],
    '8|func|1': [
      'For an equation y = mx + b: A is y = 4x + 2, so its rate is 4 and its start is 2.',
      'For a table: rate = change in y ÷ change in x. B goes (0, 5) to (1, 8), so (8 − 5) ÷ (1 − 0) = 3. Start = y when x = 0, which is 5.',
      'For a graph: rate = rise ÷ run; start = where it crosses the y-axis.',
      'Compare the numbers: 4 > 3, so A grows faster; 5 > 2, so B starts higher.'],
    '8|scatter|0': [
      'Each point is one pair of data (x, y): (3, 68) means 3 hours studied and a score of 68.',
      'Positive association: both go up together, like here. Negative: one goes up as the other goes down. None: no pattern.',
      'A line of fit goes through the middle of the points, with about as many above as below: here y = 5x + 50.',
      'Use the line\'s equation to predict: for 9 hours, y = 5 × 9 + 50 = 95.'],
    '8|pyth|0': [
      'a² + b² = c², where a and b are the legs and c is the hypotenuse: here a = 3, b = 4 and c = 5.',
      'Missing hypotenuse: add the squares of the legs, 3² + 4² = 9 + 16 = 25, then take the square root: √25 = 5 ft.',
      'Missing leg: subtract, 5² − 3² = 25 − 9 = 16, then take the square root: √16 = 4 ft.',
      'Distance between two points: make a right triangle with the across and up/down distances as the legs.'],
    '8|pyth|1': [
      'Find the horizontal distance (difference in x): 4 − 1 = 3.',
      'Find the vertical distance (difference in y): 6 − 2 = 4.',
      'Use a² + b² = c²: 3² + 4² = 9 + 16 = 25.',
      'Take the square root to find c, the distance: √25 = 5.'],
    '8|sim|0': [
      'A dilation makes a shape bigger or smaller by a scale factor. From the origin, multiply each coordinate: by 2, (3, 1) becomes (6, 2).',
      'Scale factor = new length ÷ original length: the tree\'s shadow is 20 ÷ 4 = 5 times the person\'s shadow.',
      'Similar triangles: matching angles are equal and matching sides grow by the same factor, 5.',
      'Find the missing side with the scale factor: tree = 6 ft × 5 = 30 ft. Or a proportion: 6/4 = t/20, so t = 30.']
  };

  var all = window.OWL_LESSONS || {};
  Object.keys(S).forEach(function (k) {
    var p = k.split('|'), L = all[p[0]] && all[p[0]][p[1]], i = +p[2];
    if (!L) return;
    var T = i ? (L.parts || [])[i - 1] : L;
    if (T) T.steps = S[k];
  });
})();
