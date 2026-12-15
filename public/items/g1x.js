/* Owlmark Grade 1 math, extra items for the adaptive engine. Original items written for Owlmark;
   not copied or adapted from any released or secure test item. Not affiliated with Renaissance.
   Codes follow the FLDOE B.E.S.T. Grade 1 list used in g1.js. */
{
const b = window.OWL_BANK['1'];
const M = (id, cat, code, diff, stem, choices, why, x = {}) => ({ id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x });
const N = 'num', A = 'alg', G = 'geo';
const snacks = { k: 'picto', title: 'Favorite snacks', rows: [['Grapes', 7], ['Crackers', 4], ['Yogurt', 5]], per: 1, unit: 'votes' };
b.len = { full: 34, sample: 10 };
b.items.push(
  // ---- Numbers, place value and fractions ----
  M('g1m-0101', N, 'MA.1.NSO.1.1', 1, 'Count by 10s: 20, 30, 40, ... What comes next?', ['50', '41', '60'], 'Counting by tens: 40, 50.'),
  M('g1m-0102', N, 'MA.1.NSO.1.1', 2, 'What number comes just after 109?', ['110', '100', '119'], 'After 109 comes 110.'),
  M('g1m-0103', N, 'MA.1.NSO.1.1', 3, 'Count by 5s: 85, 90, 95, ... What comes next?', ['100', '96', '105'], 'Counting by fives: 95, 100.'),
  M('g1m-0104', N, 'MA.1.NSO.1.2', 1, 'Which shows 34 in expanded form?', ['30 + 4', '3 + 4', '40 + 3'], '34 is 3 tens and 4 ones: 30 + 4.'),
  M('g1m-0105', N, 'MA.1.NSO.1.2', 2, 'Which number is 60 + 9?', ['69', '96', '15'], '6 tens and 9 ones is 69.'),
  M('g1m-0106', N, 'MA.1.NSO.1.3', 2, 'What number do the blocks show?', ['62', '26', '8'], '6 tens and 2 ones make 62.', { fig: { k: 'blocks', t: 6, o: 2 } }),
  M('g1m-0107', N, 'MA.1.NSO.1.3', 3, 'Which is the same as 4 tens and 15 ones?', ['55', '415', '45'], '15 ones is 1 ten and 5 ones. 4 tens + 1 ten = 5 tens, plus 5 ones: 55.'),
  M('g1m-0108', N, 'MA.1.NSO.1.4', 1, 'Which number is less: 29 or 92?', ['29', '92', 'They are the same'], '29 has 2 tens. 92 has 9 tens. 29 is less.'),
  M('g1m-0109', N, 'MA.1.NSO.1.4', 3, 'Which shows the numbers from least to greatest?', ['18, 81, 108', '81, 18, 108', '108, 81, 18'], '18 < 81 < 108.'),
  M('g1m-0110', N, 'MA.1.NSO.2.1', 1, '5 + 5 = ?', ['10', '11', '9'], 'Double 5 is 10.'),
  M('g1m-0111', N, 'MA.1.NSO.2.2', 2, '9 + 6 = ?', ['15', '14', '16'], 'Make 10: 9 + 1 = 10, then 5 more is 15.'),
  M('g1m-0112', N, 'MA.1.NSO.2.2', 2, '16 − 8 = ?', ['8', '9', '7'], '8 + 8 = 16, so 16 − 8 = 8.'),
  M('g1m-0113', N, 'MA.1.NSO.2.3', 1, 'What number is 10 more than 23?', ['33', '24', '13'], '10 more changes the tens: 2 tens become 3 tens. 33.'),
  M('g1m-0114', N, 'MA.1.NSO.2.3', 3, 'What number is 10 less than 105?', ['95', '104', '115'], '105 − 10 = 95.'),
  M('g1m-0115', N, 'MA.1.NSO.2.4', 2, '48 + 20 = ?', ['68', '50', '88'], 'Add 2 tens: 48, 58, 68.'),
  M('g1m-0116', N, 'MA.1.NSO.2.4', 3, '56 + 7 = ?', ['63', '53', '126'], '56 + 4 = 60, then 3 more is 63.'),
  M('g1m-0117', N, 'MA.1.NSO.2.5', 2, '80 − 30 = ?', ['50', '110', '40'], '8 tens − 3 tens = 5 tens: 50.'),
  M('g1m-0118', N, 'MA.1.FR.1.1', 1, 'A cracker is cut into 4 equal parts. What is each part called?', ['a fourth', 'a half', 'a third'], 'Four equal parts are fourths, or quarters.'),
  M('g1m-0119', N, 'MA.1.FR.1.1', 3, 'Which is bigger: half of a pizza or a fourth of the same pizza?', ['half', 'a fourth', 'They are the same'], 'Cutting into fewer equal parts makes bigger parts. A half is bigger than a fourth.'),

  // ---- Adding, subtracting and equations ----
  M('g1m-0121', A, 'MA.1.AR.1.1', 1, '2 + 3 + 5 = ?', ['10', '9', '8'], '2 + 3 = 5, and 5 + 5 = 10.'),
  M('g1m-0122', A, 'MA.1.AR.1.1', 2, '6 + 7 + 4 = ?', ['17', '16', '13'], 'Make a ten: 6 + 4 = 10, then 10 + 7 = 17.'),
  M('g1m-0123', A, 'MA.1.AR.1.1', 3, 'Which is a smart way to add 8 + 9 + 2?', ['(8 + 2) + 9', '8 + (9 − 2)', '(8 − 2) + 9'], '8 + 2 makes 10, then 10 + 9 = 19.'),
  M('g1m-0124', A, 'MA.1.AR.1.2', 1, 'Jo has 6 shells. She finds 3 more. How many shells does she have?', ['9', '3', '8'], '6 + 3 = 9.'),
  M('g1m-0125', A, 'MA.1.AR.1.2', 1, 'There are 10 frogs. 4 hop away. How many frogs are left?', ['6', '14', '5'], '10 − 4 = 6.'),
  M('g1m-0126', A, 'MA.1.AR.1.2', 2, 'Kai has 7 crayons. Ella has 5 more crayons than Kai. How many crayons does Ella have?', ['12', '2', '11'], '7 + 5 = 12.'),
  M('g1m-0127', A, 'MA.1.AR.1.2', 2, 'There are 15 books on a shelf. 7 are taken. How many books are on the shelf now?', ['8', '22', '9'], '15 − 7 = 8.'),
  M('g1m-0128', A, 'MA.1.AR.1.2', 3, 'Mia had some beads. She used 6 beads. Now she has 9 beads. How many beads did she have at first?', ['15', '3', '14'], 'Put the used beads back: 9 + 6 = 15.'),
  M('g1m-0129', A, 'MA.1.AR.1.2', 3, 'Ben has 13 cards. Ana has 4 fewer cards than Ben. How many cards do they have together?', ['22', '9', '17'], 'Ana has 13 − 4 = 9. Together: 13 + 9 = 22.'),
  M('g1m-0130', A, 'MA.1.AR.2.1', 2, 'Which fact can help you solve 12 − 5?', ['5 + 7 = 12', '12 + 5 = 17', '5 − 2 = 3'], '5 + 7 = 12, so 12 − 5 = 7.'),
  M('g1m-0131', A, 'MA.1.AR.2.2', 1, 'Is this true or false? 7 = 7', ['True', 'False'], 'Both sides are the same number.', { fixed: true }),
  M('g1m-0132', A, 'MA.1.AR.2.2', 2, 'Is this true or false? 3 + 5 = 9', ['False', 'True'], '3 + 5 = 8, not 9, so it is false.', { fixed: true, choices: ['True', 'False'], answer: 1 }),
  M('g1m-0133', A, 'MA.1.AR.2.2', 3, 'Which one is true?', ['6 + 4 = 5 + 5', '6 + 4 = 5 + 4', '6 + 4 = 3 + 6'], 'Both sides equal 10.'),
  M('g1m-0134', A, 'MA.1.AR.2.3', 1, '? + 2 = 6', ['4', '8', '3'], '4 + 2 = 6.'),
  M('g1m-0135', A, 'MA.1.AR.2.3', 2, '8 + ? = 14', ['6', '22', '5'], 'Count on from 8 to 14: 6 more.'),
  M('g1m-0136', A, 'MA.1.AR.2.3', 3, '? − 7 = 8', ['15', '1', '14'], '15 − 7 = 8.'),
  M('g1m-0137', A, 'MA.1.AR.1.1', 2, 'Which is the same as 4 + 9?', ['9 + 4', '9 − 4', '4 + 4'], 'You can add in any order: 4 + 9 = 9 + 4 = 13.'),
  M('g1m-0138', A, 'MA.1.AR.2.1', 3, 'Which subtraction fact goes with 8 + 9 = 17?', ['17 − 9 = 8', '17 − 8 = 10', '9 − 8 = 1'], 'If 8 + 9 = 17, then 17 − 9 = 8.'),

  // ---- Measurement, time, money, shapes and data ----
  M('g1m-0141', G, 'MA.1.M.1.1', 2, 'A pencil is 6 paper clips long. A marker is 4 paper clips long. Which is longer?', ['the pencil', 'the marker', 'They are the same'], '6 paper clips is more than 4.'),
  M('g1m-0142', G, 'MA.1.M.1.2', 1, 'A rope is longer than a ribbon. Which is shorter?', ['the ribbon', 'the rope', 'They are the same'], 'If the rope is longer, the ribbon is shorter.'),
  M('g1m-0143', G, 'MA.1.M.1.2', 3, 'A bus is longer than a car. A car is longer than a bike. Which is longest?', ['the bus', 'the car', 'the bike'], 'The bus is longer than the car, and the car is longer than the bike, so the bus is longest.'),
  M('g1m-0144', G, 'MA.1.M.2.1', 1, 'What time does the clock show?', ['9:00', '12:45', '9:30'], 'The long hand is on 12 and the short hand is on 9: 9 o\'clock.', { fig: { k: 'clock', h: 9, m: 0 } }),
  M('g1m-0145', G, 'MA.1.M.2.1', 2, 'What time does the clock show?', ['2:30', '6:10', '3:30'], 'The long hand is on 6, so it is half past. The short hand is between 2 and 3: 2:30.', { fig: { k: 'clock', h: 2, m: 30 } }),
  M('g1m-0146', G, 'MA.1.M.2.1', 3, 'Which time is half past 11?', ['11:30', '12:30', '11:00'], 'Half past means 30 minutes after: 11:30.'),
  M('g1m-0147', G, 'MA.1.M.2.2', 1, 'Which coin is worth 1 cent?', ['penny', 'nickel', 'dime'], 'A penny is worth 1 cent.'),
  M('g1m-0148', G, 'MA.1.M.2.2', 2, 'Which coin is worth 5 cents?', ['nickel', 'dime', 'penny'], 'A nickel is worth 5 cents.'),
  M('g1m-0149', G, 'MA.1.M.2.3', 2, 'How much money is shown?', ['16¢', '15¢', '3¢'], 'Dime 10, nickel 15, penny 16 cents.', { fig: { k: 'coins', list: ['d', 'n', 'p'] } }),
  M('g1m-0150', G, 'MA.1.M.2.3', 3, 'How much money is shown?', ['37¢', '35¢', '7¢'], '10, 20, 30, 35, 36, 37 cents.', { fig: { k: 'coins', list: ['d', 'd', 'd', 'n', 'p', 'p'] } }),
  M('g1m-0151', G, 'MA.1.GR.1.1', 1, 'How many sides does a rectangle have?', ['4', '3', '5'], 'A rectangle has 4 sides.'),
  M('g1m-0152', G, 'MA.1.GR.1.1', 2, 'Which shape has 5 sides?', ['A', 'B', 'C'], 'Shape A is a pentagon. It has 5 sides.', { fixed: true, fig: { k: 'shapes', list: ['pentagon', 'square', 'triangle'] } }),
  M('g1m-0153', G, 'MA.1.GR.1.2', 3, 'Two triangles are put together side by side. Which new shape can they make?', ['a square', 'a circle', 'a pentagon'], 'Two same-size triangles with a square corner can join along their long side to make a square.'),
  M('g1m-0154', G, 'MA.1.GR.1.4', 2, 'A ball is shaped like a...', ['sphere', 'cube', 'cone'], 'A ball is round all over, like a sphere.'),
  M('g1m-0155', G, 'MA.1.DP.1.2', 1, 'Which snack got the most votes?', ['Grapes', 'Crackers', 'Yogurt'], 'Grapes have 7 votes, the most.', { fig: snacks }),
  M('g1m-0156', G, 'MA.1.DP.1.2', 2, 'How many more votes did grapes get than crackers?', ['3', '11', '4'], '7 − 4 = 3 more votes.', { fig: snacks }),
  M('g1m-0157', G, 'MA.1.DP.1.2', 3, 'How many votes in all?', ['16', '15', '11'], '7 + 4 + 5 = 16 votes.', { fig: snacks })
);
}
