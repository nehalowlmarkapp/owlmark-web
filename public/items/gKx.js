/* Owlmark Kindergarten math, extra items for the adaptive engine. Original items written for Owlmark;
   not copied or adapted from any released or secure test item. Not affiliated with Renaissance.
   Codes follow the FLDOE B.E.S.T. Kindergarten list used in gK.js. */
{
const b = window.OWL_BANK['K'];
const M = (id, cat, code, diff, stem, choices, why, x = {}) => ({ id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x });
const N = 'num', A = 'alg', G = 'geo';
const pets = { k: 'picto', title: 'Pets in our class', rows: [['Dogs', 3], ['Cats', 5], ['Fish', 1]], per: 1, unit: 'pets' };
b.len = { full: 34, sample: 10 };
b.items.push(
  // ---- Counting and numbers ----
  M('gKm-0101', N, 'MA.K.NSO.1.1', 1, 'How many balls?', ['4', '3', '5'], 'Count each ball once: 1, 2, 3, 4.', { fig: { k: 'objs', n: 4, kind: 'ball' } }),
  M('gKm-0102', N, 'MA.K.NSO.1.1', 1, 'How many fish?', ['6', '5', '7'], 'Count: 1, 2, 3, 4, 5, 6.', { fig: { k: 'objs', n: 6, kind: 'fish' } }),
  M('gKm-0103', N, 'MA.K.NSO.1.1', 2, 'How many stars?', ['9', '8', '10'], 'Count the row of 5, then 6, 7, 8, 9.', { fig: { k: 'objs', n: 9, kind: 'star' } }),
  M('gKm-0104', N, 'MA.K.NSO.1.1', 3, 'How many apples?', ['17', '16', '18'], 'Count by rows of 5: 5, 10, 15, then 16, 17.', { fig: { k: 'objs', n: 17, kind: 'apple' } }),
  M('gKm-0105', N, 'MA.K.NSO.1.3', 1, 'Which comes first in line: first, third or fifth?', ['first', 'third', 'fifth'], 'First is at the front of the line.'),
  M('gKm-0106', N, 'MA.K.NSO.1.3', 2, 'Five children are in line. Mia is last. Which place is Mia in?', ['fifth', 'first', 'fourth'], 'With 5 children, the last place is fifth.'),
  M('gKm-0107', N, 'MA.K.NSO.1.4', 1, 'Which number is greater: 3 or 7?', ['7', '3', 'They are the same'], 'When you count, 7 comes after 3, so 7 is greater.'),
  M('gKm-0108', N, 'MA.K.NSO.1.4', 2, 'Which number is greater than 12?', ['15', '10', '9'], '15 comes after 12 when you count, so it is greater.'),
  M('gKm-0109', N, 'MA.K.NSO.1.4', 3, 'Which number is between 16 and 19?', ['17', '15', '20'], 'Counting: 16, 17, 18, 19. 17 is between them.'),
  M('gKm-0110', N, 'MA.K.NSO.2.1', 1, 'What number comes next? 5, 6, 7, ...', ['8', '9', '6'], 'After 7 comes 8.'),
  M('gKm-0111', N, 'MA.K.NSO.2.1', 2, 'What number comes next? 28, 29, ...', ['30', '20', '40'], 'After 29 comes 30.'),
  M('gKm-0112', N, 'MA.K.NSO.2.1', 3, 'Count by tens: 50, 60, 70, ... What comes next?', ['80', '71', '75'], 'Counting by tens: 70, 80.'),
  M('gKm-0113', N, 'MA.K.NSO.2.1', 2, 'Count back: 10, 9, 8, ... What comes next?', ['7', '9', '11'], 'Counting back, each number is one less: 8, then 7.'),
  M('gKm-0114', N, 'MA.K.NSO.2.2', 2, 'What number do the blocks show?', ['13', '31', '4'], '1 ten and 3 ones make 13.', { fig: { k: 'blocks', t: 1, o: 3 } }),
  M('gKm-0115', N, 'MA.K.NSO.2.2', 3, 'Which is the same as 19?', ['1 ten and 9 ones', '9 tens and 1 one', '1 ten and 1 one'], '19 is 10 and 9 more: 1 ten and 9 ones.'),
  M('gKm-0116', N, 'MA.K.NSO.2.3', 2, 'On a number line, which number is just before 6?', ['5', '7', '4'], 'Just before 6 is 5.'),
  M('gKm-0117', N, 'MA.K.NSO.3.1', 1, 'There are 2 fish. 1 more fish swims over. How many fish now?', ['3', '2', '4'], '2 and 1 more is 3.', { fig: { k: 'objs', n: 3, kind: 'fish' } }),
  M('gKm-0118', N, 'MA.K.NSO.3.2', 2, '5 + 4 = ?', ['9', '8', '1'], 'Start at 5 and count on 4: 6, 7, 8, 9.'),
  M('gKm-0119', N, 'MA.K.NSO.3.2', 3, '10 − 3 = ?', ['7', '13', '6'], 'Start at 10 and count back 3: 9, 8, 7.'),

  // ---- Adding and subtracting ----
  M('gKm-0121', A, 'MA.K.AR.1.1', 1, 'What number goes with 9 to make 10?', ['1', '2', '0'], '9 and 1 make 10.'),
  M('gKm-0122', A, 'MA.K.AR.1.1', 2, 'What number goes with 4 to make 10?', ['6', '5', '4'], '4 and 6 make 10. Count on from 4: 5, 6, 7, 8, 9, 10 is 6 more.'),
  M('gKm-0123', A, 'MA.K.AR.1.1', 3, '3 + ? = 10', ['7', '6', '13'], 'Count on from 3 to 10: that is 7 more.'),
  M('gKm-0124', A, 'MA.K.AR.1.2', 1, 'Which two numbers make 5?', ['2 and 3', '1 and 3', '4 and 2'], '2 and 3 make 5.'),
  M('gKm-0125', A, 'MA.K.AR.1.2', 2, 'Which is another way to make 7?', ['4 and 3', '5 and 1', '6 and 2'], '4 and 3 make 7. 5 and 1 make 6, and 6 and 2 make 8.'),
  M('gKm-0126', A, 'MA.K.AR.1.2', 3, 'Which does NOT make 9?', ['5 and 3', '6 and 3', '4 and 5'], '5 and 3 make 8, not 9. The other two make 9.'),
  M('gKm-0127', A, 'MA.K.AR.1.3', 1, 'Sam has 3 apples. He gets 1 more. How many apples does Sam have?', ['4', '3', '2'], '3 and 1 more is 4.'),
  M('gKm-0128', A, 'MA.K.AR.1.3', 1, 'There are 5 ducks. 1 duck walks away. How many ducks are left?', ['4', '6', '5'], '5 take away 1 is 4.'),
  M('gKm-0129', A, 'MA.K.AR.1.3', 2, 'Ana has 4 red balloons and 4 blue balloons. How many balloons does she have?', ['8', '4', '7'], '4 and 4 make 8.'),
  M('gKm-0130', A, 'MA.K.AR.1.3', 2, 'There are 7 cookies. Max eats 2. How many cookies are left?', ['5', '9', '6'], '7 take away 2 is 5.'),
  M('gKm-0131', A, 'MA.K.AR.1.3', 3, 'There are 10 birds on a tree. 6 fly away. How many birds are still on the tree?', ['4', '16', '6'], '10 take away 6 is 4.'),
  M('gKm-0132', A, 'MA.K.AR.1.3', 3, 'Lee has some cars. He gets 3 more. Now he has 8 cars. How many cars did he have at first?', ['5', '11', '3'], '5 and 3 more make 8, so he had 5 cars.'),
  M('gKm-0133', A, 'MA.K.AR.2.1', 1, 'Which one is true?', ['2 + 2 = 4', '2 + 2 = 5', '2 + 2 = 3'], '2 and 2 make 4.'),
  M('gKm-0134', A, 'MA.K.AR.2.1', 2, 'Which one is true?', ['6 = 3 + 3', '6 = 4 + 3', '6 = 5 + 2'], '3 and 3 make 6.'),
  M('gKm-0135', A, 'MA.K.AR.2.1', 3, 'Which one is true?', ['5 + 2 = 4 + 3', '5 + 2 = 4 + 4', '5 + 2 = 3 + 3'], 'Both sides make 7: 5 + 2 = 7 and 4 + 3 = 7.'),
  M('gKm-0136', A, 'MA.K.AR.1.3', 2, 'How many fish in all?', ['8', '7', '9'], 'Count all the fish: 8.', { fig: { k: 'objs', n: 8, kind: 'fish', row: 4 } }),
  M('gKm-0137', A, 'MA.K.AR.1.1', 2, 'You have 8 stars. How many more stars do you need to have 10?', ['2', '1', '3'], '8, then 9, 10. That is 2 more.', { fig: { k: 'objs', n: 8, kind: 'star' } }),
  M('gKm-0138', A, 'MA.K.AR.1.2', 1, 'Which two numbers make 3?', ['1 and 2', '2 and 2', '3 and 1'], '1 and 2 make 3.'),

  // ---- Shapes, measuring and data ----
  M('gKm-0141', G, 'MA.K.GR.1.1', 1, 'Which shape has 4 sides that are all the same length?', ['square', 'triangle', 'circle'], 'A square has 4 equal sides.'),
  M('gKm-0142', G, 'MA.K.GR.1.1', 2, 'Which shape is a rectangle?', ['A', 'B', 'C'], 'Shape A has 4 sides and 4 square corners. It is a rectangle.', { fixed: true, fig: { k: 'shapes', list: ['rectangle', 'triangle', 'circle'] } }),
  M('gKm-0143', G, 'MA.K.GR.1.2', 1, 'How many corners does a triangle have?', ['3', '4', '0'], 'A triangle has 3 corners.'),
  M('gKm-0144', G, 'MA.K.GR.1.2', 2, 'Which shape has no corners?', ['circle', 'square', 'triangle'], 'A circle is round and has no corners.'),
  M('gKm-0145', G, 'MA.K.GR.1.2', 3, 'How are a square and a rectangle the same?', ['Both have 4 sides', 'Both are round', 'Both have 3 corners'], 'Squares and rectangles both have 4 sides and 4 corners.'),
  M('gKm-0146', G, 'MA.K.GR.1.3', 2, 'Which solid shape can roll?', ['sphere', 'cube', 'pyramid'], 'A sphere is round like a ball, so it can roll.'),
  M('gKm-0147', G, 'MA.K.GR.1.3', 3, 'Which solid shape can be stacked but cannot roll?', ['cube', 'sphere', 'cone'], 'A cube has flat faces, so it stacks, and no curved parts, so it does not roll.'),
  M('gKm-0148', G, 'MA.K.GR.1.4', 1, 'A box of cereal is shaped like a...', ['rectangular prism', 'sphere', 'cone'], 'A cereal box has flat faces like a rectangular prism.'),
  M('gKm-0149', G, 'MA.K.GR.1.4', 2, 'An ice cream cone is shaped like a...', ['cone', 'cube', 'cylinder'], 'It has a round top and comes to a point, like a cone.'),
  M('gKm-0150', G, 'MA.K.M.1.1', 1, 'What can you measure about a glass of milk?', ['how much it holds', 'its color', 'its name'], 'You can measure how much milk a glass holds.'),
  M('gKm-0151', G, 'MA.K.M.1.2', 1, 'A dog is 3 feet tall. A cat is 1 foot tall. Which is taller?', ['the dog', 'the cat', 'They are the same'], '3 feet is more than 1 foot, so the dog is taller.'),
  M('gKm-0152', G, 'MA.K.M.1.2', 2, 'A bed is 6 feet long. A rug is 4 feet long. Which is shorter?', ['the rug', 'the bed', 'They are the same'], '4 is less than 6, so the rug is shorter.'),
  M('gKm-0153', G, 'MA.K.M.1.2', 3, 'Which holds the most water?', ['a bathtub', 'a cup', 'a spoon'], 'A bathtub is much bigger than a cup or a spoon.'),
  M('gKm-0154', G, 'MA.K.DP.1.1', 1, 'Which pet do the most children have?', ['Cats', 'Dogs', 'Fish'], 'Cats have the most pictures: 5.', { fig: pets }),
  M('gKm-0155', G, 'MA.K.DP.1.1', 2, 'How many dogs are there?', ['3', '5', '1'], 'Count the pictures in the dog row: 3.', { fig: pets }),
  M('gKm-0156', G, 'MA.K.DP.1.1', 3, 'How many more cats than dogs are there?', ['2', '8', '3'], '5 cats and 3 dogs. 5 is 2 more than 3.', { fig: pets }),
  M('gKm-0157', G, 'MA.K.DP.1.1', 2, 'Which pet do the fewest children have?', ['Fish', 'Dogs', 'Cats'], 'Fish has only 1 picture, the fewest.', { fig: pets })
);
}
