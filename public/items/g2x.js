/* Owlmark Grade 2 math, extra items for the adaptive engine. Original items written for Owlmark;
   not copied or adapted from any released or secure test item. Not affiliated with Renaissance.
   Codes follow the FLDOE B.E.S.T. Grade 2 list used in g2.js. */
{
const b = window.OWL_BANK['2'];
const M = (id, cat, code, diff, stem, choices, why, x = {}) => ({ id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x });
const N = 'num', A = 'alg', G = 'geo';
b.len = { full: 34, sample: 10 };
b.items.push(
  // ---- Numbers, place value and fractions ----
  M('g2m-0101', N, 'MA.2.NSO.1.1', 1, 'Which number is two hundred sixty?', ['260', '206', '2,060', '216'], '2 hundreds, 6 tens and 0 ones is 260.'),
  M('g2m-0102', N, 'MA.2.NSO.1.1', 2, 'Which is the expanded form of 618?', ['600 + 10 + 8', '600 + 18 + 0', '60 + 1 + 8', '6 + 1 + 8'], '618 is 6 hundreds, 1 ten and 8 ones.'),
  M('g2m-0103', N, 'MA.2.NSO.1.2', 2, 'What number do the blocks show?', ['314', '341', '8', '413'], '3 hundreds, 1 ten and 4 ones make 314.', { fig: { k: 'blocks', h: 3, t: 1, o: 4 } }),
  M('g2m-0104', N, 'MA.2.NSO.1.2', 3, 'Which is the same as 4 hundreds, 2 tens and 17 ones?', ['437', '4,217', '427', '447'], '17 ones is 1 ten and 7 ones. 400 + 20 + 10 + 7 = 437.'),
  M('g2m-0105', N, 'MA.2.NSO.1.3', 1, 'Which number is greatest?', ['512', '215', '152', '251'], '512 has 5 hundreds, the most.'),
  M('g2m-0106', N, 'MA.2.NSO.1.3', 3, 'Which comparison is true?', ['709 > 790 is false', '709 > 790 is true', '709 = 790', '790 < 709'], '709 has 0 tens and 790 has 9 tens, so 709 < 790. That means "709 > 790" is false.'),
  M('g2m-0107', N, 'MA.2.NSO.1.4', 1, 'Round 42 to the nearest ten.', ['40', '50', '45', '42'], 'The ones digit is 2, less than 5, so round down to 40.'),
  M('g2m-0108', N, 'MA.2.NSO.1.4', 2, 'Round 85 to the nearest ten.', ['90', '80', '85', '100'], 'A 5 in the ones place rounds up, so 85 rounds to 90.'),
  M('g2m-0109', N, 'MA.2.NSO.2.1', 1, '7 + 6 = ?', ['13', '12', '14', '1'], 'Make 10: 7 + 3 = 10, then 3 more is 13.'),
  M('g2m-0110', N, 'MA.2.NSO.2.1', 2, '15 − 8 = ?', ['7', '8', '23', '6'], '8 + 7 = 15, so 15 − 8 = 7.'),
  M('g2m-0111', N, 'MA.2.NSO.2.2', 1, 'What number is 10 less than 254?', ['244', '154', '253', '264'], '10 less changes the tens: 5 tens become 4 tens. 244.'),
  M('g2m-0112', N, 'MA.2.NSO.2.2', 3, 'What number is 100 more than 915?', ['1,015', '925', '815', '1,915'], '915 + 100 = 1,015.'),
  M('g2m-0113', N, 'MA.2.NSO.2.3', 2, '57 + 36 = ?', ['93', '83', '813', '21'], 'Ones: 7 + 6 = 13, write 3 and carry 1 ten. Tens: 5 + 3 + 1 = 9. 93.'),
  M('g2m-0114', N, 'MA.2.NSO.2.3', 3, '91 − 47 = ?', ['44', '56', '54', '138'], 'Line up the places: 91 on top, 47 below.\nOnes: 1 − 7? You can\'t take 7 from 1, so you need more ones.\nTrade 1 ten for 10 ones: 9 tens becomes 8 tens, and 1 one becomes 11 ones.\nOnes: 11 − 7 = 4.\nTens: 8 − 4 = 4.\nThe answer is 44. Check by adding back: 44 + 47 = 91.\nWhy trade? 1 ten is the same as 10 ones, so the number does not change.'),
  M('g2m-0115', N, 'MA.2.NSO.2.4', 2, '520 + 300 = ?', ['820', '550', '523', '850'], 'Add hundreds: 5 hundreds + 3 hundreds = 8 hundreds. 820.'),
  M('g2m-0116', N, 'MA.2.NSO.2.4', 3, '640 − 250 = ?', ['390', '410', '490', '890'], '640 − 200 = 440, then 440 − 50 = 390.'),
  M('g2m-0117', N, 'MA.2.FR.1.1', 1, 'A sandwich is cut into 2 equal parts. What is each part called?', ['a half', 'a third', 'a fourth', 'a whole'], 'Two equal parts are halves.'),
  M('g2m-0118', N, 'MA.2.FR.1.2', 3, 'Which pie has bigger pieces: one cut into 3 equal parts or one cut into 4 equal parts (same-size pies)?', ['3 equal parts', '4 equal parts', 'They are the same', 'You cannot tell'], 'Fewer equal parts means bigger pieces, so thirds are bigger than fourths.'),
  M('g2m-0119', N, 'MA.2.FR.1.1', 2, 'How many fourths make a whole?', ['4', '2', '1', '8'], 'Four fourths make one whole.'),

  // ---- Adding, subtracting and equal groups ----
  M('g2m-0121', A, 'MA.2.AR.1.1', 1, 'A library has 30 picture books and 25 chapter books. How many books is that?', ['55', '5', '45', '65'], '30 + 25 = 55.'),
  M('g2m-0122', A, 'MA.2.AR.1.1', 2, 'A bakery made 72 muffins and sold 38. How many muffins are left?', ['34', '44', '110', '36'], '72 − 38 = 34.'),
  M('g2m-0123', A, 'MA.2.AR.1.1', 3, 'Rosa had 50 stickers. She gave 14 to Ana and 9 to Ben. How many stickers does Rosa have now?', ['27', '36', '41', '23'], '14 + 9 = 23 given away. 50 − 23 = 27.'),
  M('g2m-0124', A, 'MA.2.AR.1.1', 3, 'Leo is 48 inches tall. His dad is 24 inches taller. How tall is his dad?', ['72 inches', '24 inches', '62 inches', '82 inches'], '48 + 24 = 72 inches.'),
  M('g2m-0125', A, 'MA.2.AR.2.1', 1, 'Is this equation true? 10 + 5 = 15', ['Yes', 'No'], '10 + 5 is 15, so it is true.', { fixed: true }),
  M('g2m-0126', A, 'MA.2.AR.2.1', 2, 'Which equation is true?', ['20 + 6 = 30 − 4', '20 + 6 = 30 + 4', '20 + 6 = 24', '20 + 6 = 62'], 'Both sides equal 26.'),
  M('g2m-0127', A, 'MA.2.AR.2.1', 3, 'Which equation is true?', ['45 − 9 = 40 − 4', '45 − 9 = 34', '45 − 9 = 40 + 4', '45 − 9 = 54'], '45 − 9 = 36 and 40 − 4 = 36.'),
  M('g2m-0128', A, 'MA.2.AR.2.2', 1, '? + 10 = 35', ['25', '45', '15', '35'], '25 + 10 = 35.'),
  M('g2m-0129', A, 'MA.2.AR.2.2', 2, '63 − ? = 40', ['23', '103', '20', '33'], '63 − 23 = 40.'),
  M('g2m-0130', A, 'MA.2.AR.2.2', 3, '? − 38 = 45', ['83', '7', '73', '93'], 'Add back: 45 + 38 = 83.'),
  M('g2m-0131', A, 'MA.2.AR.3.1', 1, 'Which number is odd?', ['9', '4', '10', '12'], 'Odd numbers end in 1, 3, 5, 7 or 9.'),
  M('g2m-0132', A, 'MA.2.AR.3.1', 2, 'Which number can be split into two equal groups with nothing left over?', ['14', '9', '15', '11'], '14 = 7 + 7, so it is even.'),
  M('g2m-0133', A, 'MA.2.AR.3.2', 1, 'There are 2 rows with 5 apples in each row. How many apples are there?', ['10', '7', '25', '5'], '5 + 5 = 10.'),
  M('g2m-0134', A, 'MA.2.AR.3.2', 2, 'Which addition shows 4 rows of 3?', ['3 + 3 + 3 + 3', '4 + 3', '4 + 4 + 4 + 4', '3 + 4 + 3'], '4 rows with 3 in each row: 3 + 3 + 3 + 3 = 12.'),
  M('g2m-0135', A, 'MA.2.AR.3.2', 3, 'An array has 5 rows of 4 stars. How many stars are there?', ['20', '9', '24', '16'], '4 + 4 + 4 + 4 + 4 = 20.'),
  M('g2m-0136', A, 'MA.2.AR.1.1', 2, 'Sam read 26 pages on Monday and 19 pages on Tuesday. How many pages did he read?', ['45', '35', '7', '44'], '26 + 19 = 45.'),
  M('g2m-0137', A, 'MA.2.AR.2.2', 2, '50 + ? = 82', ['32', '132', '28', '30'], '50 + 32 = 82.'),

  // ---- Measurement, time, money, shapes and data ----
  M('g2m-0141', G, 'MA.2.M.1.1', 1, 'Which unit is best for measuring the length of a classroom?', ['meters', 'centimeters', 'inches', 'pounds'], 'A classroom is long, so meters make sense.'),
  M('g2m-0142', G, 'MA.2.M.1.2', 2, 'A table is 48 inches long. A desk is 30 inches long. How much longer is the table?', ['18 inches', '78 inches', '22 inches', '12 inches'], '48 − 30 = 18 inches.'),
  M('g2m-0143', G, 'MA.2.M.1.3', 3, 'A ribbon is 75 centimeters long. Kim cuts off 28 centimeters. How long is the ribbon now?', ['47 centimeters', '53 centimeters', '103 centimeters', '57 centimeters'], '75 − 28 = 47 centimeters.'),
  M('g2m-0144', G, 'MA.2.M.2.1', 1, 'What time does the clock show?', ['10:15', '3:50', '10:03', '11:15'], 'The short hand is just past 10. The long hand on 3 means 15 minutes: 10:15.', { fig: { k: 'clock', h: 10, m: 15 } }),
  M('g2m-0145', G, 'MA.2.M.2.1', 2, 'What time does the clock show?', ['8:45', '9:45', '9:09', '8:09'], 'The long hand on 9 means 45 minutes. The short hand is almost at 9, so the hour is still 8: 8:45.', { fig: { k: 'clock', h: 8, m: 45 } }),
  M('g2m-0146', G, 'MA.2.M.2.1', 3, 'Which time is a quarter to 4?', ['3:45', '4:15', '4:45', '3:15'], 'A quarter to 4 is 15 minutes before 4:00, which is 3:45.'),
  M('g2m-0147', G, 'MA.2.M.2.2', 1, 'How much money is 3 dimes?', ['30¢', '3¢', '15¢', '75¢'], 'Each dime is 10¢: 10, 20, 30.'),
  M('g2m-0148', G, 'MA.2.M.2.2', 2, 'How much money is shown?', ['41¢', '36¢', '4¢', '46¢'], 'Quarter 25, dime 35, nickel 40, penny 41 cents.', { fig: { k: 'coins', list: ['q', 'd', 'n', 'p'] } }),
  M('g2m-0149', G, 'MA.2.M.2.2', 3, 'Tia has 2 quarters and 4 nickels. Does she have enough to buy a 75¢ toy?', ['No, she has 70¢', 'Yes, she has 75¢', 'Yes, she has 80¢', 'No, she has 6¢'], '2 quarters = 50¢ and 4 nickels = 20¢. 50 + 20 = 70¢, which is 5¢ short.'),
  M('g2m-0150', G, 'MA.2.GR.1.1', 1, 'How many sides does a hexagon have?', ['6', '5', '8', '4'], 'A hexagon has 6 sides.'),
  M('g2m-0151', G, 'MA.2.GR.1.2', 2, 'Which shape has 4 equal sides but its corners are not always square corners?', ['rhombus', 'rectangle', 'triangle', 'circle'], 'A rhombus has 4 equal sides. Its angles do not have to be right angles.'),
  M('g2m-0152', G, 'MA.2.GR.1.3', 2, 'How many lines of symmetry does a rectangle that is not a square have?', ['2', '4', '1', '0'], 'It can be folded in half the long way and the short way: 2 lines.'),
  M('g2m-0153', G, 'MA.2.GR.2.1', 2, 'A square has sides that are 6 inches long. What is its perimeter?', ['24 inches', '12 inches', '36 inches', '6 inches'], '6 + 6 + 6 + 6 = 24 inches.'),
  M('g2m-0154', G, 'MA.2.GR.2.2', 3, 'A rectangle is 9 feet long and 4 feet wide. What is its perimeter?', ['26 feet', '13 feet', '36 feet', '22 feet'], '9 + 4 + 9 + 4 = 26 feet.'),
  M('g2m-0155', G, 'MA.2.DP.1.2', 1, 'A tally chart shows 7 votes for red and 4 votes for blue. Which color got more votes?', ['red', 'blue', 'They tied', 'You cannot tell'], '7 is more than 4.'),
  M('g2m-0156', G, 'MA.2.DP.1.2', 2, 'The bar graph shows favorite sports. How many children chose basketball or swimming?', ['11', '6', '5', '1'], 'Read the bars: basketball 6 and swimming 5. 6 + 5 = 11.', { fig: { k: 'bars', title: 'Favorite sports', rows: [['Soccer', 8], ['Basketball', 6], ['Swimming', 5], ['Tennis', 3]], max: 10, step: 2 } }),
  M('g2m-0157', G, 'MA.2.DP.1.2', 3, 'The bar graph shows favorite sports. How many children voted in all?', ['22', '19', '14', '8'], '8 + 6 + 5 + 3 = 22.', { fig: { k: 'bars', title: 'Favorite sports', rows: [['Soccer', 8], ['Basketball', 6], ['Swimming', 5], ['Tennis', 3]], max: 10, step: 2 } })
);
}
