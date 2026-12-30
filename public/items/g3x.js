/* Owlmark Grade 3 math, extra items so the adaptive engine has easy, medium and hard choices
   in every reporting category. Original items written for Owlmark; not copied or adapted from any
   released or secure test item. Codes and categories follow the same FLDOE B.E.S.T. Grade 3 benchmark
   list and FAST reporting categories used in g3.js (AR.1.2 Additive; GR.2.1/2.2 area Multiplicative).
   M(): correct choice written first, then placed at a rotating position so answer positions vary. */
{
const b = window.OWL_BANK['3'];
let n = 0;
const M = (id, cat, code, diff, stem, choices, why, x = {}) => {
  const k = n++ % choices.length, c = choices.slice(1); c.splice(k, 0, choices[0]);
  return { id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices: c, answer: k, why, ...x };
};
const E = (id, cat, code, diff, stem, answer, unit, why, x = {}) => ({ id, cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const A = 'add', X = 'mult', F = 'frac', G = 'geo';
b.len = { full: 36, sample: 10 };
b.items.push(
  // ---- Number sense and additive reasoning ----
  M('g3m-0101', A, 'MA.3.NSO.1.1', 1, 'Which number is six thousand, two hundred eight?', ['6,208', '6,280', '6,028', '628'],
    '6 thousands, 2 hundreds, 0 tens and 8 ones is 6,208.'),
  M('g3m-0102', A, 'MA.3.NSO.1.1', 2, 'What is the value of the 3 in 5,371?', ['300', '3', '30', '3,000'],
    'The 3 is in the hundreds place, so it is worth 3 hundreds, or 300.'),
  M('g3m-0103', A, 'MA.3.NSO.1.2', 2, 'Which is another way to show 2,540?', ['25 hundreds and 4 tens', '2 thousands and 54 ones', '254 hundreds', '2 thousands and 4 tens'],
    '25 hundreds is 2,500, and 4 tens is 40. 2,500 + 40 = 2,540.'),
  M('g3m-0104', A, 'MA.3.NSO.1.3', 1, 'Which number is greatest?', ['4,310', '4,031', '4,103', '4,013'],
    'All have 4 thousands. Compare hundreds: 4,310 has 3 hundreds, the most.'),
  M('g3m-0105', A, 'MA.3.NSO.1.3', 3, 'Which list is in order from least to greatest?', ['3,099; 3,190; 3,909; 9,013', '3,190; 3,099; 3,909; 9,013', '9,013; 3,909; 3,190; 3,099', '3,099; 3,909; 3,190; 9,013'],
    'Compare place by place. 3,099 < 3,190 because 0 hundreds < 1 hundred. 3,190 < 3,909, and 9,013 has the most thousands.'),
  E('g3m-0106', A, 'MA.3.NSO.1.4', 1, 'Round 83 to the nearest ten.', 80, '',
    'The ones digit is 3, which is less than 5, so round down to 80.'),
  M('g3m-0107', A, 'MA.3.NSO.1.4', 2, 'A number rounded to the nearest hundred is 500. Which could be the number?', ['462', '440', '551', '409'],
    '462 is between 400 and 500. Its tens digit is 6, so it rounds up to 500. 551 rounds to 600, and 440 and 409 round to 400.'),
  E('g3m-0108', A, 'MA.3.NSO.2.1', 1, 'Add: 345 + 232', 577, '',
    'Hundreds 3 + 2 = 5, tens 4 + 3 = 7, ones 5 + 2 = 7. The sum is 577.'),
  E('g3m-0109', A, 'MA.3.NSO.2.1', 2, 'Subtract: 602 − 275', 327, '',
    'Line up the places: 602 on top, 275 below.\nOnes: 2 − 5? You can\'t take 5 from 2, so you need more ones.\nThe tens place has 0, so first trade 1 hundred for 10 tens: 6 hundreds becomes 5 hundreds and 10 tens.\nNow trade 1 ten for 10 ones: 10 tens becomes 9 tens, and 2 ones becomes 12 ones.\nOnes: 12 − 5 = 7.\nTens: 9 − 7 = 2.\nHundreds: 5 − 2 = 3.\nThe answer is 327. Check by adding back: 327 + 275 = 602.\nWhy trade? When a place is too small to subtract, you break 1 from the next place into 10 smaller ones.'),
  E('g3m-0110', A, 'MA.3.NSO.2.1', 3, 'A farm had 2,315 chickens. It sold 1,486 of them. How many chickens are left?', 829, 'chickens',
    '2,315 − 1,486: regroup to get 15 − 6 = 9, 10 − 8 = 2 (after regrouping tens), 12 − 4 = 8, and 1 − 1 = 0. The answer is 829. Check: 829 + 1,486 = 2,315.'),
  M('g3m-0111', A, 'MA.3.AR.1.2', 2, 'Ben has 48 marbles. He gets 25 more, then gives 30 to a friend. How many marbles does Ben have now?', ['43', '73', '53', '103'],
    'Step 1: 48 + 25 = 73. Step 2: 73 − 30 = 43.', { traps: {} }),
  E('g3m-0112', A, 'MA.3.AR.1.2', 3, 'A store had 350 apples. It sold 128 in the morning and 97 in the afternoon. How many apples are left?', 125, 'apples',
    'Apples sold: 128 + 97 = 225. Apples left: 350 − 225 = 125.'),
  M('g3m-0113', A, 'MA.3.AR.3.1', 1, 'Which number is odd?', ['47', '62', '84', '100'],
    'A number is odd when its ones digit is 1, 3, 5, 7 or 9. 47 ends in 7.'),
  M('g3m-0114', A, 'MA.3.AR.3.3', 2, 'What are the next two numbers in the pattern? 15, 25, 35, 45, ...', ['55, 65', '50, 55', '46, 47', '55, 75'],
    'The rule is "add 10." 45 + 10 = 55 and 55 + 10 = 65.'),

  // ---- Number sense and multiplicative reasoning ----
  E('g3m-0121', X, 'MA.3.NSO.2.4', 1, 'Multiply: 6 × 4', 24, '', '6 groups of 4 is 24.'),
  E('g3m-0122', X, 'MA.3.NSO.2.4', 2, 'Divide: 63 ÷ 9', 7, '', 'Think: 9 × 7 = 63, so 63 ÷ 9 = 7.'),
  E('g3m-0123', X, 'MA.3.NSO.2.4', 2, 'Multiply: 12 × 8', 96, '', '10 × 8 = 80 and 2 × 8 = 16. 80 + 16 = 96.'),
  M('g3m-0124', X, 'MA.3.NSO.2.3', 1, 'Which is equal to 4 × 30?', ['120', '34', '70', '12'],
    '4 × 3 tens = 12 tens, which is 120.'),
  E('g3m-0125', X, 'MA.3.NSO.2.3', 3, 'Multiply: 7 × 80', 560, '', '7 × 8 tens = 56 tens, which is 560.'),
  M('g3m-0126', X, 'MA.3.AR.1.1', 2, 'Which has the same value as 6 × 7?', ['(6 × 5) + (6 × 2)', '(6 × 5) + 2', '(6 + 5) × (6 + 2)', '6 + 7'],
    'Break 7 into 5 + 2. 6 × 7 = (6 × 5) + (6 × 2) = 30 + 12 = 42. This is the distributive property.'),
  M('g3m-0127', X, 'MA.3.AR.1.1', 3, 'Which is a correct way to find 4 × 2 × 5?', ['4 × (2 × 5) = 4 × 10 = 40', '4 × 2 + 5 = 13', '(4 + 2) × 5 = 30', '4 × 2 × 5 = 11'],
    'You can group factors in any order (associative property). 2 × 5 = 10 first makes it easy: 4 × 10 = 40.'),
  M('g3m-0128', X, 'MA.3.AR.2.3', 2, 'Which number makes this true? 8 × ☐ = 48', ['6', '5', '7', '40'],
    '8 × 6 = 48, so the missing factor is 6.'),
  E('g3m-0129', X, 'MA.3.AR.2.3', 3, 'What number makes this true? 56 ÷ ☐ = 8', 7, '', '56 ÷ 7 = 8 because 7 × 8 = 56.'),
  M('g3m-0130', X, 'MA.3.AR.2.2', 2, 'Which equation is true?', ['36 ÷ 4 = 3 × 3', '36 ÷ 4 = 8', '4 × 9 = 32', '36 ÷ 9 = 5'],
    '36 ÷ 4 = 9, and 3 × 3 = 9, so both sides are equal. The others are false: 36 ÷ 4 is 9, 4 × 9 is 36, and 36 ÷ 9 is 4.'),
  E('g3m-0131', X, 'MA.3.NSO.2.4', 1, 'There are 5 vases with 3 flowers in each vase. How many flowers are there?', 15, 'flowers', '5 groups of 3 is 5 × 3 = 15.'),
  M('g3m-0132', X, 'MA.3.AR.3.2', 2, 'Which number is a multiple of both 3 and 4?', ['24', '18', '16', '30'],
    '24 = 3 × 8 and 24 = 4 × 6, so it is a multiple of both. 18 and 30 are not multiples of 4, and 16 is not a multiple of 3.'),
  M('g3m-0133', X, 'MA.3.GR.2.2', 1, 'A rectangle is 5 units long and 3 units wide. What is its area?', ['15 square units', '8 square units', '16 square units', '30 square units'],
    'Area = length × width = 5 × 3 = 15 square units.', { fig: { k: 'grid', w: 5, h: 3, lw: '5 units', lh: '3 units' } }),
  E('g3m-0134', X, 'MA.3.GR.2.2', 3, 'A rectangular garden has an area of 42 square feet. It is 6 feet wide. How long is it?', 7, 'feet',
    'Area = length × width, so 42 = length × 6. Since 7 × 6 = 42, the garden is 7 feet long.'),

  // ---- Fractional reasoning ----
  M('g3m-0141', F, 'MA.3.FR.1.1', 1, 'A pizza is cut into 8 equal slices. What fraction is one slice?', ['1/8', '8/1', '1/7', '8/8'],
    'One of 8 equal parts is 1/8.'),
  M('g3m-0142', F, 'MA.3.FR.1.1', 2, 'How many 1/6 pieces make one whole?', ['6', '1', '3', '12'],
    'Six pieces of 1/6 make 6/6, which is 1 whole.'),
  M('g3m-0143', F, 'MA.3.FR.1.2', 2, 'Which fraction is made of 5 pieces of 1/8?', ['5/8', '1/5', '8/5', '5/1'],
    '5 copies of 1/8 is 5/8.'),
  M('g3m-0144', F, 'MA.3.FR.1.3', 1, 'Which is the word form of 3/4?', ['three-fourths', 'four-thirds', 'three and four', 'thirty-four'],
    'The top number, 3, is how many parts. The bottom number, 4, names fourths. So 3/4 is three-fourths.'),
  M('g3m-0145', F, 'MA.3.FR.1.2', 3, 'On a number line from 0 to 1 split into 4 equal parts, which fraction is at the third tick mark after 0?', ['3/4', '1/3', '3/3', '4/3'],
    'Each part is 1/4. Three parts from 0 is 3/4.'),
  M('g3m-0146', F, 'MA.3.FR.2.1', 1, 'Which fraction is the greatest?', ['3/6', '2/6', '1/6', '0/6'],
    'All are sixths, so the one with the most parts, 3/6, is greatest.'),
  M('g3m-0147', F, 'MA.3.FR.2.1', 2, 'Which fraction is less than 1/2?', ['1/3', '2/3', '3/4', '4/8'],
    'Thirds are smaller pieces than halves, so 1/3 < 1/2. 4/8 is equal to 1/2, and the others are greater.'),
  M('g3m-0148', F, 'MA.3.FR.2.1', 3, 'Ana ate 2/3 of a sandwich. Jay ate 2/5 of a same-size sandwich. Which is true?', ['Ana ate more, because thirds are bigger than fifths.', 'Jay ate more, because 5 is greater than 3.', 'They ate the same, because both ate 2 pieces.', 'You cannot compare them.'],
    'Both ate 2 pieces, but a third is bigger than a fifth when the wholes are the same size. So 2/3 > 2/5.'),
  M('g3m-0149', F, 'MA.3.FR.2.2', 2, 'Which fraction is equal to 1/2?', ['3/6', '2/3', '1/4', '2/2'],
    '3 of 6 equal parts is half of the whole, so 3/6 = 1/2.'),
  M('g3m-0150', F, 'MA.3.FR.2.2', 3, 'Which fraction is equal to 2 wholes?', ['8/4', '2/4', '4/8', '2/8'],
    'Four fourths make 1 whole, so 8 fourths make 2 wholes: 8/4 = 2.'),
  M('g3m-0151', F, 'MA.3.FR.2.2', 1, 'Which fraction is equal to 1 whole?', ['6/6', '1/6', '6/1', '0/6'],
    'When the top and bottom numbers are the same, all the parts are taken, so 6/6 = 1.'),
  M('g3m-0152', F, 'MA.3.FR.1.1', 3, 'A ribbon is cut into 3 equal pieces. Each piece is 1/3 of the ribbon. Mia uses 2 pieces. What fraction of the ribbon is left?', ['1/3', '2/3', '1/2', '3/3'],
    '3/3 − 2/3 = 1/3. One of the three equal pieces is left.'),
  E('g3m-0153', F, 'MA.3.FR.1.2', 2, 'How many eighths are in 1 whole?', 8, 'eighths', 'Eight pieces of 1/8 make 8/8, which is 1 whole.'),

  // ---- Geometry, measurement and data ----
  M('g3m-0161', G, 'MA.3.GR.1.1', 1, 'What do you call two lines that never cross and stay the same distance apart?', ['parallel lines', 'perpendicular lines', 'a right angle', 'a line segment'],
    'Parallel lines never meet, like railroad tracks.'),
  M('g3m-0162', G, 'MA.3.GR.1.2', 2, 'Which shape is always a quadrilateral with 4 right angles and 4 equal sides?', ['square', 'rhombus', 'trapezoid', 'rectangle'],
    'A square has 4 right angles and 4 equal sides. A rectangle has 4 right angles but its sides are not always equal.'),
  M('g3m-0163', G, 'MA.3.GR.1.2', 3, 'Which statement is true?', ['Every square is a rectangle.', 'Every rectangle is a square.', 'Every rhombus is a square.', 'Every trapezoid is a rectangle.'],
    'A rectangle needs 4 right angles. A square has 4 right angles, so it is a special kind of rectangle. Not every rectangle has 4 equal sides.'),
  M('g3m-0164', G, 'MA.3.GR.1.3', 2, 'How many lines of symmetry does a square have?', ['4', '2', '1', '0'],
    'A square can be folded in half 4 ways: up and down, side to side, and along both diagonals.'),
  E('g3m-0165', G, 'MA.3.GR.2.3', 1, 'A rectangle has sides of 7 inches and 3 inches. What is its perimeter?', 20, 'inches',
    'Perimeter is the distance around: 7 + 3 + 7 + 3 = 20 inches.'),
  E('g3m-0166', G, 'MA.3.GR.2.4', 3, 'A square has a perimeter of 36 centimeters. How long is each side?', 9, 'centimeters',
    'A square has 4 equal sides. 36 ÷ 4 = 9 centimeters.'),
  M('g3m-0167', G, 'MA.3.M.1.1', 1, 'Which unit is best for measuring the mass of a cat?', ['kilograms', 'grams', 'liters', 'centimeters'],
    'A cat is fairly heavy, so kilograms is the best unit. Grams are for light things like a paper clip.'),
  E('g3m-0168', G, 'MA.3.M.1.2', 2, 'A jug holds 4 liters of juice. Sam pours out 1 liter, then adds 3 liters. How many liters are in the jug now?', 6, 'liters',
    '4 − 1 = 3 liters, then 3 + 3 = 6 liters.'),
  M('g3m-0169', G, 'MA.3.M.2.1', 1, 'What time does the clock show?', ['7:25', '5:35', '7:05', '6:25'],
    'The short hand is just past 7, and the long hand points to 5, which means 25 minutes. The time is 7:25.', { fig: { k: 'clock', h: 7, m: 25 } }),
  M('g3m-0170', G, 'MA.3.M.2.2', 2, 'A movie starts at 2:30 p.m. and lasts 1 hour 20 minutes. At what time does it end?', ['3:50 p.m.', '3:20 p.m.', '4:50 p.m.', '2:50 p.m.'],
    '2:30 + 1 hour = 3:30. 3:30 + 20 minutes = 3:50 p.m.'),
  M('g3m-0171', G, 'MA.3.M.2.2', 3, 'Lunch starts at 11:45 a.m. and ends at 12:20 p.m. How long is lunch?', ['35 minutes', '25 minutes', '45 minutes', '1 hour 25 minutes'],
    'From 11:45 to 12:00 is 15 minutes. From 12:00 to 12:20 is 20 minutes. 15 + 20 = 35 minutes.'),
  M('g3m-0172', G, 'MA.3.DP.1.2', 2, 'In a bar graph, the bar for "dogs" reaches 14 and the bar for "cats" reaches 9. How many more children chose dogs than cats?', ['5', '23', '14', '9'],
    '14 − 9 = 5 more children chose dogs.'),
  M('g3m-0173', G, 'MA.3.DP.1.2', 3, 'In a pictograph, each ☆ stands for 4 books. Lia has 3 ☆ and half a ☆. How many books did Lia read?', ['14', '12', '7', '16'],
    '3 stars = 3 × 4 = 12 books. Half a star = 2 books. 12 + 2 = 14 books.')
);
}
