/* Owlmark Grade 2 math: 34 original multiple-choice items in the style of FAST Star Math.
   Aligned to FLDOE B.E.S.T. Grade 2 benchmarks (checked 2026-12-15).
   Not copied from any released or secure item. Not affiliated with Renaissance. */
{
const { mc } = window.OWL_Q;
const N = 'num', A = 'alg', G = 'geo';
window.OWL_BANK['2'] = {
  short: 'Star Math', test: 'FAST Star Math practice', style: 'star', minutes: 0, shuffle: true,
  about: 'Multiple-choice questions like the K-2 FAST Star Math test, 34 questions on test day. Your child can tap Read to me to hear each question. Have scratch paper ready.',
  cats: { num: 'Numbers, place value and fractions', alg: 'Adding, subtracting and equal groups', geo: 'Measurement, time, money, shapes and data' },
  items: [
    mc('g2m-0001', N, 'MA.2.NSO.1.1', 'Which shows 407 in word form?', ['four hundred seven', 'forty-seven', 'four hundred seventy', 'four thousand seven'], '407 has 4 hundreds, 0 tens and 7 ones: four hundred seven.'),
    mc('g2m-0002', N, 'MA.2.NSO.1.2', 'The big squares are hundreds, the long blocks are tens and the small blocks are ones. What number is shown?', ['235', '253', '10', '325'], '2 hundreds, 3 tens and 5 ones make 235.', { fig: { k: 'blocks', h: 2, t: 3, o: 5 } }),
    mc('g2m-0003', N, 'MA.2.NSO.1.2', 'Which number is the same as 6 hundreds and 14 tens?', ['740', '614', '6,140', '620'], '14 tens is 140. 600 + 140 = 740.'),
    mc('g2m-0004', N, 'MA.2.NSO.1.3', 'Which list is in order from least to greatest?', ['289, 298, 829', '298, 289, 829', '829, 298, 289', '289, 829, 298'], 'Compare hundreds first, then tens: 289 < 298 < 829.'),
    mc('g2m-0005', N, 'MA.2.NSO.1.4', 'What is 67 rounded to the nearest ten?', ['70', '60', '65', '100'], 'The ones digit is 7, which is 5 or more, so round up to 70.'),
    mc('g2m-0006', N, 'MA.2.NSO.2.1', '9 + 8 = ?', ['17', '16', '18', '1'], 'Make a ten: 9 + 1 = 10, and 7 more is 17.', { say: '9 plus 8 equals what?' }),
    mc('g2m-0007', N, 'MA.2.NSO.2.2', 'What number is 100 more than 358?', ['458', '368', '359', '258'], '100 more adds 1 to the hundreds digit: 358 becomes 458.'),
    mc('g2m-0008', N, 'MA.2.NSO.2.3', '46 + 38 = ?', ['84', '74', '712', '82'], 'Tens: 40 + 30 = 70. Ones: 6 + 8 = 14. 70 + 14 = 84.', { say: '46 plus 38 equals what?' }),
    mc('g2m-0009', N, 'MA.2.NSO.2.3', '72 − 29 = ?', ['43', '57', '53', '101'], 'Take away 30 to get 42, then add back 1 because you took 1 too many: 43.', { say: '72 minus 29 equals what?' }),
    mc('g2m-0010', N, 'MA.2.NSO.2.4', '300 + 450 = ?', ['750', '480', '345', '7,500'], '3 hundreds + 4 hundreds 5 tens = 7 hundreds 5 tens = 750.', { say: '300 plus 450 equals what?' }),
    mc('g2m-0011', N, 'MA.2.FR.1.1', 'A pie is cut into 3 equal parts. What is each part called?', ['a third', 'a half', 'a fourth', 'a three'], '3 equal parts are thirds. Each part is one third.'),
    mc('g2m-0012', N, 'MA.2.FR.1.1', 'A whole is cut into 4 equal parts. What are the parts called?', ['fourths', 'halves', 'thirds', 'fifths'], '4 equal parts are called fourths.'),
    mc('g2m-0013', N, 'MA.2.FR.1.2', 'Two same-size rectangles are each cut in half, one the long way and one the short way. How do the halves compare?', ['They are the same size.', 'The long halves are bigger.', 'The short halves are bigger.', 'You cannot tell.'], 'Half of the same whole is always the same amount, even when the halves are different shapes.'),

    mc('g2m-0014', A, 'MA.2.AR.1.1', 'A class has 24 girls and 19 boys. How many children are in the class?', ['43', '33', '5', '42'], '24 + 19: 24 + 20 = 44, then take away 1: 43.'),
    mc('g2m-0015', A, 'MA.2.AR.1.1', 'Sam had 65 cards. He gave away 18, then got 10 more. How many cards does he have now?', ['57', '37', '47', '93'], 'Step 1: 65 − 18 = 47. Step 2: 47 + 10 = 57.'),
    mc('g2m-0016', A, 'MA.2.AR.1.1', 'There are 82 seats on a train. 57 seats are full. How many seats are empty?', ['25', '35', '139', '24'], '82 − 57: count up from 57 to 60 (3), then 60 to 82 (22). 3 + 22 = 25.'),
    mc('g2m-0017', A, 'MA.2.AR.2.1', 'Which equation is true?', ['35 + 10 = 40 + 5', '20 + 6 = 30 − 6', '50 − 7 = 42', '18 = 9 + 8'], 'Both sides of 35 + 10 = 40 + 5 equal 45.', { say: 'Which equation is true? 35 plus 10 equals 40 plus 5. 20 plus 6 equals 30 minus 6. 50 minus 7 equals 42. 18 equals 9 plus 8.' }),
    mc('g2m-0018', A, 'MA.2.AR.2.2', '? − 24 = 30', ['54', '6', '64', '44'], 'What number minus 24 leaves 30? Add them back: 30 + 24 = 54.', { say: 'What number minus 24 equals 30?' }),
    mc('g2m-0019', A, 'MA.2.AR.2.2', '45 + ? = 70', ['25', '35', '115', '30'], 'Count up from 45 to 70: 5 to get to 50, then 20 more. 5 + 20 = 25.', { say: '45 plus what number equals 70?' }),
    mc('g2m-0020', A, 'MA.2.AR.3.1', 'Which number is even?', ['14', '9', '17', '23'], '14 can be split into two equal groups of 7, so it is even.'),
    mc('g2m-0021', A, 'MA.2.AR.3.1', 'Why is 7 an odd number?', ['7 cannot be split into two equal groups.', '7 is less than 10.', '7 has one digit.', '7 can be split into 3 and 4.'], 'Odd numbers always have one left over when you make pairs. 7 makes 3 pairs with 1 left over.'),
    mc('g2m-0022', A, 'MA.2.AR.3.2', 'There are 4 rows of chairs with 5 chairs in each row. How many chairs are there?', ['20', '9', '45', '15'], '5 + 5 + 5 + 5 = 20.'),
    mc('g2m-0023', A, 'MA.2.AR.3.2', 'Which shows 3 groups of 6?', ['6 + 6 + 6', '3 + 6', '3 + 3 + 3', '6 + 3 + 6'], '3 groups of 6 means adding 6 three times: 6 + 6 + 6 = 18.', { say: 'Which shows 3 groups of 6? 6 plus 6 plus 6. 3 plus 6. 3 plus 3 plus 3. 6 plus 3 plus 6.' }),

    mc('g2m-0024', G, 'MA.2.M.1.1', 'Which unit is best for measuring the length of a paper clip?', ['centimeters', 'meters', 'yards', 'feet'], 'A paper clip is small, so use a small unit: centimeters.'),
    mc('g2m-0025', G, 'MA.2.M.1.2', 'A pencil is 15 centimeters long. A crayon is 9 centimeters long. How much longer is the pencil?', ['6 centimeters', '24 centimeters', '5 centimeters', '16 centimeters'], '15 − 9 = 6 centimeters.'),
    mc('g2m-0026', G, 'MA.2.M.1.3', 'Jo walks 35 yards, then 28 more yards. How far does Jo walk in all?', ['63 yards', '53 yards', '7 yards', '62 yards'], '35 + 28: 35 + 30 = 65, then take away 2: 63 yards.'),
    mc('g2m-0027', G, 'MA.2.M.2.1', 'What time does the clock show?', ['4:35', '7:20', '5:35', '4:07'], 'The short hand is past 4, so the hour is 4. The long hand is on 7, and 7 × 5 = 35 minutes: 4:35.', { fig: { k: 'clock', h: 4, m: 35 } }),
    mc('g2m-0028', G, 'MA.2.M.2.1', 'Which time is a quarter past 6?', ['6:15', '6:45', '6:25', '5:45'], 'A quarter of an hour is 15 minutes. A quarter past 6 is 6:15.'),
    mc('g2m-0029', G, 'MA.2.M.2.2', 'Mia has these coins. How much money does she have?', ['80¢', '5¢', '55¢', '23¢'], '2 quarters = 50¢. 3 dimes = 30¢. 50 + 30 = 80¢.', { fig: { k: 'coins', list: ['q', 'q', 'd', 'd', 'd'] }, say: 'Mia has 2 quarters and 3 dimes. How much money does she have?' }),
    mc('g2m-0030', G, 'MA.2.GR.1.1', 'Which shape has 5 sides?', ['B', 'A', 'C', 'D'], 'Shape B is a pentagon. It has 5 sides.', { fixed: true, choices: ['A', 'B', 'C', 'D'], answer: 1, fig: { k: 'shapes', list: ['hexagon', 'pentagon', 'trapezoid', 'square'] } }),
    mc('g2m-0031', G, 'MA.2.GR.1.2', 'Which shape has no straight sides?', ['circle', 'triangle', 'square', 'hexagon'], 'A circle is made of one curved line. The others have straight sides.'),
    mc('g2m-0032', G, 'MA.2.GR.1.3', 'Which capital letter has a line of symmetry?', ['M', 'R', 'L', 'N'], 'A line straight down the middle of M makes two matching halves.'),
    mc('g2m-0033', G, 'MA.2.GR.2.2', 'A triangle has sides that are 5 inches, 7 inches and 9 inches long. What is its perimeter?', ['21 inches', '12 inches', '16 inches', '315 inches'], 'Perimeter is the distance around: 5 + 7 + 9 = 21 inches.'),
    mc('g2m-0034', G, 'MA.2.DP.1.2', 'The bar graph shows favorite sports. How many more children chose soccer than tennis?', ['5', '11', '3', '8'], 'Soccer is 8 and tennis is 3. 8 − 3 = 5 more.', { fig: { k: 'bars', title: 'Favorite sport', rows: [['Soccer', 8], ['Swim', 5], ['Tennis', 3], ['Golf', 6]], max: 10, step: 2 } })
  ]
};
}
