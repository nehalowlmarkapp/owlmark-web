/* Owlmark Grade 5 math, extra items for the adaptive engine (easy, medium and hard in every category).
   Original items written for Owlmark; not copied or adapted from any released or secure test item.
   Codes and categories follow the FLDOE B.E.S.T. Grade 5 list and FAST reporting categories used in g5.js. */
{
const b = window.OWL_BANK['5'];
const M = (id, cat, code, diff, stem, choices, why, x = {}) => ({ id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x });
const E = (id, cat, code, diff, stem, answer, unit, why, x = {}) => ({ id, cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x });
const W = 'whole', F = 'fd', A = 'alg', G = 'geo';
b.len = { full: 36, sample: 10 };
b.items.push(
  // ---- Whole numbers and place value ----
  M('g5m-0101', W, 'MA.5.NSO.1.1', 1, 'What is the value of the 7 in 3.578?', ['7 hundredths', '7 tenths', '7 thousandths', '7 ones'],
    'The places after the decimal point are tenths, hundredths and thousandths. The 7 is in the hundredths place.'),
  M('g5m-0102', W, 'MA.5.NSO.1.1', 3, 'In 2.22, the 2 in the ones place is worth how many times the 2 in the hundredths place?', ['100', '10', '1,000', '2'],
    '2 ÷ 0.02 = 100. The ones place is two places to the left of hundredths, so it is 10 × 10 = 100 times as much.'),
  M('g5m-0103', W, 'MA.5.NSO.1.2', 1, 'Which is the standard form of "four and twelve hundredths"?', ['4.12', '4.012', '412', '41.2'],
    'Four ones and twelve hundredths: 4.12.'),
  M('g5m-0104', W, 'MA.5.NSO.1.3', 2, 'Which is another way to write 6.4?', ['64 tenths', '64 hundredths', '6 ones and 4 hundredths', '640 tenths'],
    '6 ones is 60 tenths. 60 tenths + 4 tenths = 64 tenths.'),
  M('g5m-0105', W, 'MA.5.NSO.1.4', 1, 'Which decimal is greatest?', ['0.8', '0.75', '0.709', '0.08'],
    'Compare tenths first: 0.8 has 8 tenths, more than the others.'),
  M('g5m-0106', W, 'MA.5.NSO.1.4', 3, 'Which list is in order from least to greatest?', ['3.05, 3.105, 3.15, 3.5', '3.5, 3.15, 3.105, 3.05', '3.05, 3.15, 3.105, 3.5', '3.105, 3.05, 3.15, 3.5'],
    'Write each with 3 decimal places: 3.050, 3.105, 3.150, 3.500. Now compare.'),
  E('g5m-0107', W, 'MA.5.NSO.1.5', 2, 'Round 12.469 to the nearest tenth.', 12.5, '',
    'The hundredths digit is 6, which is 5 or more, so the tenths digit rounds up from 4 to 5: 12.5.'),
  E('g5m-0108', W, 'MA.5.NSO.2.1', 1, 'Multiply: 46 × 12', 552, '', '46 × 10 = 460 and 46 × 2 = 92. 460 + 92 = 552.'),
  E('g5m-0109', W, 'MA.5.NSO.2.1', 3, 'Multiply: 1,207 × 46', 55522, '', '1,207 × 40 = 48,280 and 1,207 × 6 = 7,242. 48,280 + 7,242 = 55,522.'),
  E('g5m-0110', W, 'MA.5.NSO.2.2', 2, 'Divide: 936 ÷ 18', 52, '', '18 × 50 = 900, and 36 ÷ 18 = 2. 50 + 2 = 52.'),
  M('g5m-0111', W, 'MA.5.NSO.2.2', 3, 'What is 5,000 ÷ 32?', ['156 R 8', '156', '157 R 2', '15 R 20'],
    '32 × 156 = 4,992, and 5,000 − 4,992 = 8. So the answer is 156 remainder 8.'),
  E('g5m-0112', W, 'MA.5.NSO.2.1', 2, 'A stadium has 38 sections with 245 seats each. How many seats are there?', 9310, 'seats',
    '245 × 38 = (245 × 40) − (245 × 2) = 9,800 − 490 = 9,310.'),
  M('g5m-0113', W, 'MA.5.NSO.1.5', 1, 'Round 8.43 to the nearest whole number.', ['8', '9', '8.4', '8.5'], 'The tenths digit is 4, less than 5, so round down to 8.'),
  M('g5m-0114', W, 'MA.5.NSO.1.2', 2, 'Which is the expanded form of 9.306?', ['9 + 0.3 + 0.006', '9 + 0.3 + 0.06', '9 + 0.03 + 0.006', '9 + 3 + 6'],
    '9.306 is 9 ones, 3 tenths, 0 hundredths and 6 thousandths.'),

  // ---- Fractions and decimals ----
  E('g5m-0121', F, 'MA.5.NSO.2.3', 1, 'Add: 4.6 + 2.35', 6.95, '', 'Line up the decimal points: 4.60 + 2.35 = 6.95.'),
  E('g5m-0122', F, 'MA.5.NSO.2.3', 2, 'Subtract: 10 − 3.48', 6.52, '', 'Write 10 as 10.00. 10.00 − 3.48 = 6.52.'),
  E('g5m-0123', F, 'MA.5.NSO.2.4', 2, 'Multiply: 2.5 × 1.4', 3.5, '', '25 × 14 = 350. There are 2 decimal places in all, so the product is 3.50, or 3.5.'),
  E('g5m-0124', F, 'MA.5.NSO.2.4', 3, 'Divide: 7.2 ÷ 0.6', 12, '', 'Multiply both by 10: 72 ÷ 6 = 12.'),
  M('g5m-0125', F, 'MA.5.NSO.2.5', 1, 'What is 4.7 × 0.1?', ['0.47', '47', '0.047', '4.8'], 'Multiplying by 0.1 is the same as finding one-tenth, so each digit moves one place to the right: 0.47.'),
  M('g5m-0126', F, 'MA.5.FR.1.1', 2, '5 friends share 2 pounds of trail mix equally. How much does each friend get?', ['2/5 pound', '5/2 pounds', '1/5 pound', '3/5 pound'],
    'Sharing 2 among 5 is 2 ÷ 5 = 2/5 pound each.'),
  M('g5m-0127', F, 'MA.5.FR.2.1', 1, 'What is 1/2 + 1/4?', ['3/4', '2/6', '2/4', '1/6'], '1/2 = 2/4. 2/4 + 1/4 = 3/4.'),
  M('g5m-0128', F, 'MA.5.FR.2.1', 3, 'What is 3 1/3 − 1 3/4?', ['1 7/12', '2 7/12', '1 5/12', '2 1/12'],
    'Use twelfths: 3 4/12 − 1 9/12. Rename 3 4/12 as 2 16/12. 2 16/12 − 1 9/12 = 1 7/12.'),
  M('g5m-0129', F, 'MA.5.FR.2.2', 2, 'What is 2/3 × 6?', ['4', '12/18', '2', '8'], '2/3 of 6: 6 ÷ 3 = 2, and 2 × 2 = 4.'),
  M('g5m-0130', F, 'MA.5.FR.2.2', 3, 'A garden is 3/4 yard wide and 2/3 yard long. What is its area?', ['1/2 square yard', '5/7 square yard', '6/7 square yard', '1 5/12 square yards'],
    '3/4 × 2/3 = 6/12 = 1/2 square yard.'),
  M('g5m-0131', F, 'MA.5.FR.2.3', 2, 'Without multiplying, which product is greater than 25?', ['25 × 5/4', '25 × 3/4', '25 × 1/2', '25 × 1'],
    'Multiplying by a fraction greater than 1 makes the product bigger. 5/4 is greater than 1.'),
  M('g5m-0132', F, 'MA.5.FR.2.4', 2, 'What is 1/4 ÷ 2?', ['1/8', '1/2', '2/4', '8'], 'Splitting 1/4 into 2 equal parts gives 1/8 each.'),
  M('g5m-0133', F, 'MA.5.FR.2.4', 3, 'How many 1/5-cup servings are in 3 cups of yogurt?', ['15', '3/5', '8', '5/3'], '3 ÷ 1/5 = 3 × 5 = 15 servings.'),
  M('g5m-0134', F, 'MA.5.AR.1.2', 2, 'Kim walks 1 1/2 miles on Saturday and 2 2/3 miles on Sunday. How far does she walk in all?', ['4 1/6 miles', '3 3/5 miles', '3 1/6 miles', '4 3/5 miles'],
    '1 3/6 + 2 4/6 = 3 7/6 = 4 1/6 miles.'),

  // ---- Algebraic reasoning ----
  E('g5m-0141', A, 'MA.5.AR.1.1', 1, 'Pencils cost $2 each and erasers cost $1 each. Ty buys 4 pencils and 3 erasers. How many dollars does he spend?', 11, 'dollars',
    '4 × $2 = $8 and 3 × $1 = $3. $8 + $3 = $11.'),
  M('g5m-0142', A, 'MA.5.AR.1.1', 3, 'A bus holds 42 people. 230 people go on a trip. How many buses are needed so everyone has a seat?', ['6', '5', '5 R 20', '188'],
    '230 ÷ 42 = 5 remainder 20. Five buses carry 210 people, so a 6th bus is needed for the other 20.'),
  M('g5m-0143', A, 'MA.5.AR.2.1', 2, 'Which expression means "add 8 and 2, then divide by 5"?', ['(8 + 2) ÷ 5', '8 + 2 ÷ 5', '8 + (2 ÷ 5)', '5 ÷ (8 + 2)'],
    'Parentheses show that you add first, then divide the sum by 5.'),
  E('g5m-0144', A, 'MA.5.AR.2.2', 1, 'Evaluate: 20 − 3 × 4', 8, '', 'Multiply first: 3 × 4 = 12. Then 20 − 12 = 8.'),
  E('g5m-0145', A, 'MA.5.AR.2.2', 3, 'Evaluate: (36 ÷ 4 + 3) × 2 − 5', 19, '', 'Inside the parentheses: 36 ÷ 4 = 9, 9 + 3 = 12. Then 12 × 2 = 24, and 24 − 5 = 19.'),
  M('g5m-0146', A, 'MA.5.AR.2.3', 2, 'Is this equation true or false? 4 × (5 + 3) = 4 × 5 + 4 × 3', ['True', 'False'],
    'Both sides equal 32: 4 × 8 = 32 and 20 + 12 = 32. This is the distributive property.', { fixed: true }),
  E('g5m-0147', A, 'MA.5.AR.2.4', 2, 'What value of m makes this true? m ÷ 6 = 14', 84, '', 'm = 14 × 6 = 84.'),
  E('g5m-0148', A, 'MA.5.AR.2.4', 3, 'What value of p makes this true? 3 × p + 5 = 50', 15, '', '3 × p = 50 − 5 = 45, so p = 45 ÷ 3 = 15.'),
  M('g5m-0149', A, 'MA.5.AR.2.4', 1, 'What value of k makes this true? k + 27 = 60', ['33', '87', '43', '23'], 'k = 60 − 27 = 33.'),
  M('g5m-0150', A, 'MA.5.AR.3.1', 2, 'The pattern 5, 10, 15, 20, ... continues. Which expression gives the nth number?', ['5 × n', 'n + 5', '5 + n × 2', 'n ÷ 5'],
    'Each number is 5 times its position: 1st is 5, 2nd is 10, so the nth is 5 × n.'),
  M('g5m-0151', A, 'MA.5.AR.3.2', 1, 'The rule is "multiply by 3." If the input is 7, what is the output?', ['21', '10', '4', '73'], '7 × 3 = 21.'),
  E('g5m-0152', A, 'MA.5.AR.3.2', 3, 'For the rule output = input × 2 − 3, what input gives an output of 17?', 10, '', 'Work backward: 17 + 3 = 20, and 20 ÷ 2 = 10.'),
  M('g5m-0153', A, 'MA.5.AR.1.1', 2, 'Mia has $50. She buys 3 books for $12 each. How much money does she have left?', ['$14', '$36', '$38', '$26'],
    '3 × $12 = $36. $50 − $36 = $14.'),

  // ---- Geometry, measurement and data ----
  M('g5m-0161', G, 'MA.5.GR.1.1', 1, 'Which shape has exactly one pair of parallel sides?', ['trapezoid', 'rectangle', 'square', 'rhombus'],
    'Using the B.E.S.T. definition, a trapezoid has exactly one pair of parallel sides. The others have two pairs.'),
  M('g5m-0162', G, 'MA.5.GR.1.1', 2, 'A triangle has one angle greater than 90°. What kind of triangle is it?', ['obtuse', 'acute', 'right', 'equilateral'],
    'A triangle with an angle greater than 90° is an obtuse triangle.'),
  M('g5m-0163', G, 'MA.5.GR.1.2', 2, 'How many faces does a rectangular prism have?', ['6', '4', '8', '12'], 'A rectangular prism has 6 rectangular faces: top, bottom, front, back, left and right.'),
  M('g5m-0164', G, 'MA.5.GR.2.1', 2, 'What is the perimeter of a rectangle that is 4.5 cm long and 3 cm wide?', ['15 cm', '13.5 cm', '7.5 cm', '27 cm'],
    '4.5 + 3 + 4.5 + 3 = 15 cm.'),
  E('g5m-0165', G, 'MA.5.GR.3.2', 1, 'A box is 4 cm long, 3 cm wide and 2 cm tall. What is its volume in cubic centimeters?', 24, 'cubic centimeters', 'Volume = 4 × 3 × 2 = 24 cubic centimeters.'),
  E('g5m-0166', G, 'MA.5.GR.3.3', 3, 'Two boxes are stacked. One is 5 × 4 × 2 inches and the other is 5 × 4 × 3 inches. What is their total volume in cubic inches?', 100, 'cubic inches',
    '5 × 4 × 2 = 40 and 5 × 4 × 3 = 60. 40 + 60 = 100 cubic inches.'),
  E('g5m-0167', G, 'MA.5.GR.3.3', 2, 'A rectangular prism has a volume of 120 cubic feet, a length of 6 feet and a width of 5 feet. What is its height?', 4, 'feet',
    'Base area = 6 × 5 = 30. Height = 120 ÷ 30 = 4 feet.'),
  M('g5m-0168', G, 'MA.5.GR.4.1', 1, 'On a coordinate plane, which point is 3 units right of the origin and 5 units up?', ['(3, 5)', '(5, 3)', '(3, 0)', '(0, 5)'],
    'The first number tells how far right (x), and the second how far up (y): (3, 5).'),
  M('g5m-0169', G, 'MA.5.GR.4.2', 3, 'Point A is at (2, 3). Point B is 4 units to the right of A. What are the coordinates of B?', ['(6, 3)', '(2, 7)', '(6, 7)', '(4, 3)'],
    'Moving right changes only x: 2 + 4 = 6. B is (6, 3).'),
  E('g5m-0170', G, 'MA.5.M.1.1', 1, 'How many centimeters are in 4.5 meters?', 450, 'centimeters', '1 meter = 100 centimeters. 4.5 × 100 = 450.'),
  E('g5m-0171', G, 'MA.5.M.1.1', 3, 'A jug holds 2 gallons. How many quarts is that? (1 gallon = 4 quarts)', 8, 'quarts', '2 × 4 = 8 quarts.'),
  E('g5m-0172', G, 'MA.5.DP.1.2', 2, 'Hours of reading in 4 weeks: 5, 8, 6, 9. What is the mean?', 7, 'hours', 'Add: 5 + 8 + 6 + 9 = 28. Divide by 4: 28 ÷ 4 = 7.'),
  M('g5m-0173', G, 'MA.5.DP.1.2', 3, 'Five scores have a mean of 8. Four of them are 6, 9, 7 and 10. What is the fifth score?', ['8', '7', '6', '40'],
    'Mean 8 for 5 scores means the total is 40. 6 + 9 + 7 + 10 = 32. 40 − 32 = 8.'),
  M('g5m-0174', G, 'MA.5.M.1.1', 2, 'A rope is 3 yards long. How many feet is that?', ['9 feet', '36 feet', '1 foot', '6 feet'], '1 yard = 3 feet. 3 × 3 = 9 feet.')
);
}
