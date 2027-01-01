/* Grade 1 math notes: worked examples from real life with full-sentence answers (Nehal, 2026-12-31). Read last, changes only the fields named here.
   The notes themselves are in the older notes files. */
(() => {
const N = window.OWL_NOTES['1'];
const R = (id, x) => { if (!N[id]) throw new Error('notes-z1: no note ' + id); N[id] = { ...N[id], ...x, deep: { ...N[id].deep, ...(x.deep || {}) } }; };
R('count', {
  ex: { q: 'Eli puts stickers in a book. He has 98 stickers in it. He puts in 5 more, one at a time. Which numbers does he say?', steps: ['Say the number after 98. It is 99.', 'After 99 comes 100.', 'Then come 101, 102 and 103.'], a: 'Eli says 99, 100, 101, 102, 103.' },
  ex2: { q: 'The houses on a street have the numbers 45, 50, 55, ___ and 65. Which number is missing?', steps: ['Look at the jumps. From 45 to 50 is 5 more.', 'From 50 to 55 is 5 more, too.', '5 more than 55 is 60.', 'Check: 5 more than 60 is 65.'], a: 'The missing house number is 60.' },
  deep: { a: 'Jo has 75 cards.' } });
R('pv', {
  ex: { q: 'A shop has 7 boxes of 10 eggs and 3 single eggs. How many eggs does it have?', steps: ['7 boxes is 7 tens. That is 70.', 'There are 3 ones.', '70 + 3 = 73.'], a: 'The shop has 73 eggs.' },
  ex2: { q: 'Lee has 3 dimes and 14 pennies. How many cents does he have?', steps: ['3 dimes is 3 tens.', '14 pennies is 1 ten and 4 ones.', 'Now there are 4 tens and 4 ones.'], a: 'Lee has 44 cents.' },
  deep: { a: 'The number is 54.' } });
R('cmp', {
  ex: { q: 'Room A has 47 books. Room B has 74 books. Which sign goes in the space? 47 ___ 74', steps: ['47 has 4 tens.', '74 has 7 tens.', '4 tens is less than 7 tens.'], a: 'The sign is <. 47 < 74, so Room A has fewer books.' },
  ex2: { q: 'Three kids jump rope. Ada makes 63 jumps, Ben makes 36, and Cy makes 60. Who makes the most jumps?', steps: ['The tens are 6, 3 and 6. So Ben has the least.', '63 and 60 both have 6 tens. Look at the ones.', '3 ones is more than 0 ones.'], a: 'Ada makes the most jumps. She makes 63, and Cy makes 60.' },
  deep: { a: 'Bo has more. He has 55, and Ann has 53.' } });
R('more', {
  ex: { q: 'Mia has 46 beads. She gets a bag of 10 more beads. How many beads does she have now?', steps: ['46 has 4 tens and 6 ones.', 'One more ten makes 5 tens.', 'The 6 ones stay the same.'], a: 'Mia has 56 beads now.' },
  ex2: { q: 'A bakery has 80 rolls. It sells 50 rolls in the morning. How many rolls are left?', steps: ['80 is 8 tens. 50 is 5 tens.', '8 tens − 5 tens = 3 tens.', '3 tens is 30.'], a: '30 rolls are left.' },
  deep: { a: 'Kim has 45 stamps now.' } });
R('facts', {
  ex: { q: 'There are 9 kids at a table. 6 more kids sit down. How many kids are at the table now?', steps: ['9 needs 1 more to make 10.', 'Take 1 from the 6. Now 5 are left.', '10 + 5 = 15.'], a: '15 kids are at the table now.' },
  ex2: { q: 'Dad makes 14 pancakes. The family eats 6. How many pancakes are left?', steps: ['Take away 4 first to get to 10: 14 − 4 = 10.', 'You need to take away 2 more.', '10 − 2 = 8.', 'Check: 8 + 6 = 14.'], a: '8 pancakes are left.' },
  deep: { a: 'The four facts are 7 + 9 = 16, 9 + 7 = 16, 16 − 9 = 7 and 16 − 7 = 9.' } });
R('three', {
  ex: { q: 'A team plays three games. It scores 3 goals, 8 goals and 7 goals. How many goals is that in all?', steps: ['Look for two numbers that make 10: 3 + 7 = 10.', 'Add the 8: 10 + 8 = 18.'], a: 'That is 18 goals in all.' },
  ex2: { q: 'Meg picks 5 red, 5 pink and 6 white flowers. How many flowers does she pick?', steps: ['5 and 5 is a double. It makes 10.', '10 + 6 = 16.'], a: 'Meg picks 16 flowers.' },
  deep: { a: 'The two numbers are 4 and 4.' } });
R('addsub2', {
  ex: { q: 'Gus has 42 baseball cards. His sister gives him 7 more. How many cards does he have now?', steps: ['42 is 40 and 2.', 'Add the ones: 2 + 7 = 9.', '40 and 9 is 49.'], a: 'Gus has 49 cards now.' },
  ex2: { q: 'There are 38 kids in the lunch room. 25 more kids come in. How many kids is that in all?', steps: ['Add the tens: 30 + 20 = 50.', 'Add the ones: 8 + 5 = 13.', '13 is 1 ten and 3 ones.', '50 + 13 = 63.'], a: 'That is 63 kids in all.' },
  deep: { a: '8 seats are empty.' } });
R('word', {
  ex: { q: 'Omar had some shells. He found 6 more at the beach. Now he has 14. How many shells did he have at first?', steps: ['The start is missing: ? + 6 = 14.', 'Take the new shells away: 14 − 6 = 8.', 'Check: 8 + 6 = 14.'], a: 'Omar had 8 shells at first.' },
  ex2: { q: 'Ada has 12 beads. That is 5 more than Ben has. How many beads does Ben have?', steps: ['Ada has more, so Ben has fewer.', '12 − 5 = 7.', 'Check: 7 and 5 more is 12.'], a: 'Ben has 7 beads.' },
  deep: { a: 'They have 15 stickers together.' } });
R('eq', {
  ex: { q: 'Kay writes 7 + 1 = 9. Is that true?', steps: ['Find the left side: 7 + 1 = 8.', 'The right side is 9.', '8 and 9 are not the same.'], a: 'No, it is not true. 7 + 1 is 8, not 9.' },
  ex2: { q: 'Two bags have the same number of apples. Bag A has 6 red and 4 green apples. Bag B has 7 green apples and some red ones. How many red apples are in Bag B? 6 + 4 = ___ + 7', steps: ['The left side is 6 + 4 = 10.', 'So the right side must be 10, too.', '3 + 7 = 10.'], a: 'There are 3 red apples in Bag B.' },
  deep: { a: 'One way is 2 + 7 = 3 + 6. Both sides are 9.' } });
R('frac', {
  ex: { q: 'A sandwich is cut into 2 parts. One part is much bigger. Are the parts halves?', steps: ['Halves are two parts of the same size.', 'These parts are not the same size.'], a: 'No, they are not halves, because one part is bigger.' },
  ex2: { q: 'Two pizzas are the same size. Sam’s pizza is cut into halves. Lin’s pizza is cut into fourths. Whose pizza has the bigger pieces?', steps: ['Halves are only 2 pieces, so each piece is big.', 'Fourths are 4 pieces, so each piece is smaller.'], a: 'Sam’s pizza has the bigger pieces, because it has only 2 pieces.' },
  deep: { a: 'Each friend gets one half of a sandwich.' } });
R('time', {
  ex: { q: 'Nora wakes up. The short hand of her clock is on the 8. The long hand is on the 12. What time is it?', steps: ['The short hand tells the hour. It is 8.', 'The long hand is on the 12, so it is exactly 8.'], a: 'It is 8:00.' },
  ex2: { q: 'Dinner is ready. The short hand of the clock is between 5 and 6. The long hand is on the 6. What time is it?', steps: ['The short hand went past the 5. It is not at the 6 yet. So the hour is 5.', 'The long hand is on the 6. That means 30 minutes.'], a: 'It is 5:30. You can say “half past 5.”' },
  deep: { a: 'You get home at 5:00.' } });
R('money', {
  ex: { q: 'Ray finds 2 dimes and 3 pennies under the couch. How much money is that?', steps: ['Count the dimes by 10s: 10, 20.', 'Go on with the pennies: 21, 22, 23.'], a: 'Ray finds 23¢.' },
  ex2: { q: 'Sue has 1 quarter, 1 dime and 2 nickels in her bag. How much money does she have?', steps: ['Start with the quarter: 25.', 'Add the dime: 35.', 'Add the nickels: 40, 45.'], a: 'Sue has 45¢.' },
  deep: { a: 'You can pay with 3 dimes. Or you can pay with 2 dimes and 2 nickels.' } });
R('len', {
  ex: { q: 'A ribbon is 7 cubes long. A string is 4 cubes long. How much longer is the ribbon?', steps: ['Compare 7 and 4.', '7 − 4 = 3.'], a: 'The ribbon is 3 cubes longer than the string.' },
  ex2: { q: 'A leash is longer than a rope. The rope is longer than a belt. Which one is the shortest?', steps: ['The leash is longer than the rope.', 'The belt is shorter than the rope.', 'So the belt is shorter than both.'], a: 'The belt is the shortest.' },
  deep: { a: 'The shoe is 5 big blocks long.' } });
R('data', {
  ex: { ...N.data.ex, a: '4 more kids chose grapes than bananas.' },
  ex2: { ...N.data.ex2, a: '19 kids chose a fruit in all.' },
  deep: { a: '4 more kids must choose bananas.' } });
R('shapes', {
  ex: { q: 'Zed draws a shape with 3 straight sides. But two of the sides do not touch. Is his shape a triangle?', steps: ['A triangle has 3 sides. This shape has 3, too.', 'A triangle must be closed. This shape has an opening.'], a: 'No, it is not a triangle, because it is not closed.' },
  ex2: { q: 'You put two cubes side by side. They touch. What solid shape do you make?', steps: ['The two cubes touch, face to face.', 'The new shape is longer than a cube. All of its faces are flat.'], a: 'You make a rectangular prism. It looks like a box.' } });
})();
