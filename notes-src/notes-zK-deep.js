/* Kindergarten math notes: worked examples from real life with full-sentence answers (Nehal, 2027-01-01). Read last, changes only the fields named here.
   The notes themselves are in notes-v1-K.js. */
(() => {
const N = window.OWL_NOTES['K'];
const R = (id, x) => { if (!N[id]) throw new Error('notes-zK: no note ' + id); N[id] = { ...N[id], ...x, deep: { ...N[id].deep, ...(x.deep || {}) } }; };
R('count', {
  ex: { q: 'Mom puts 5 plates on the table. How can you count them?', steps: ['Touch the first plate. Say 1.', 'Touch the next ones: 2, 3, 4, 5.', 'You said 5 last.'], a: 'There are 5 plates on the table.' },
  ex2: { q: '8 blocks are all over the rug. You want to count each block just one time. What can you do?', steps: ['Put the blocks in a row.', 'Touch one block for each number.', 'Count: 1, 2, 3, 4, 5, 6, 7, 8.'], a: 'Put them in a row first. Then you count 8 blocks.' },
  deep: { a: 'Ava will get 7 again.' } });
R('seq', {
  ex: { q: 'Sam is on step 14. He goes up 3 more steps. Which numbers does he say?', steps: ['Say the number after 14. It is 15.', 'Say two more: 16, 17.'], a: 'Sam says 15, 16 and 17.' },
  ex2: { q: 'The lockers are in a row: 27, 28, ___, 30. Which number is missing?', steps: ['Count from 27: 27, 28.', 'The next number is 29.', 'Check: after 29 comes 30.'], a: 'The missing number is 29.' },
  deep: { a: 'Mia says 59, 60, 61, 62 and 63.' } });
R('cmp', {
  ex: { q: 'Ana has 7 grapes. Ben has 5 grapes. Who has more?', steps: ['Count: 1, 2, 3, 4, 5, 6, 7.', 'You say 7 after 5.', 'So 7 is more than 5.'], a: 'Ana has more grapes. She has 7, and Ben has 5.' },
  ex2: { q: 'Three bags have 8, 3 and 6 apples. Put the numbers in order. Start with the smallest.', steps: ['Count up and listen for the numbers.', 'You say 3 first.', 'Then you say 6, and then 8.'], a: 'The order is 3, 6, 8.' },
  deep: { a: '2 kids have no chair.' } });
R('teen', {
  ex: { q: 'A pack has 10 pens. Dad buys 1 pack and 6 single pens. How many pens does he buy?', steps: ['The pack has 10. Start at 10.', 'Count on 6: 11, 12, 13, 14, 15, 16.'], a: 'Dad buys 16 pens.' },
  ex2: { q: 'Kim has 18 crayons. 10 crayons fit in her box. How many crayons do not fit?', steps: ['18 is one ten and some ones.', 'The ten fills the box.', 'The 8 in 18 tells the ones.'], a: '8 crayons do not fit.' },
  deep: { a: 'Bag B has 6 more beads than 9.' } });
R('facts', {
  ex: { q: '6 kids play tag. 2 more kids come. How many kids play now?', steps: ['Start at 6.', 'Count on 2: 7, 8.', '6 + 2 = 8.'], a: '8 kids play now.' },
  ex2: { q: 'Leo wants 9 stickers on his card. He has put on 5. How many more does he need?', steps: ['Start at 5.', 'Count up to 9: 6, 7, 8, 9.', 'That is 4 numbers.'], a: 'Leo needs 4 more stickers.' },
  deep: { a: 'Nia has 6 pens now.' } });
R('word', {
  ex: { q: '4 frogs sit on a log. 3 more frogs come. How many frogs are there now?', steps: ['More frogs come. So add.', 'Start at 4. Count on: 5, 6, 7.', '4 + 3 = 7.'], a: 'There are 7 frogs now.' },
  ex2: { q: 'Ana has 8 grapes. 5 grapes are red. The others are green. How many grapes are green?', steps: ['All of the grapes are 8.', 'Start at 5. Count up to 8: 6, 7, 8.', 'That is 3 numbers.'], a: '3 grapes are green.' },
  deep: { a: 'There are 7 kids on the bus now.' } });
R('ten', {
  ex: { q: 'A box holds 10 eggs. 6 eggs are in it. How many more eggs fit?', steps: ['Start at 6.', 'Count up to 10: 7, 8, 9, 10.', 'That is 4 numbers.'], a: '4 more eggs fit in the box.' },
  ex2: { q: 'Zoe has 6 toy cars and two boxes. She puts some cars in each box. Show three ways.', steps: ['Start with 5 and 1.', 'Move one car: 4 and 2.', 'Move one more: 3 and 3.'], a: 'Zoe can use 5 and 1, 4 and 2, or 3 and 3.' },
  deep: { a: '3 spaces are empty.' } });
R('shapes', {
  ex: { q: 'A road sign has 3 sides and 3 corners. What shape is it?', steps: ['Count the sides: 1, 2, 3.', 'A shape with 3 sides is a triangle.'], a: 'The sign is a triangle.' },
  ex2: { q: 'You have a block and a ball. Which one can roll to your friend?', steps: ['The block is a cube. It has flat sides, so it does not roll.', 'The ball is round all over.'], a: 'The ball can roll to your friend.' },
  deep: { a: 'The pointy shape with 4 sides is not a triangle.' } });
R('build', {
  ex: { q: 'You have 2 square cards of the same size. You put them side by side. What shape do they make?', steps: ['The sides touch. There is no gap.', 'The new shape is longer one way.', 'It has 4 sides and 4 corners.'], a: 'The two cards make a rectangle.' },
  ex2: { q: 'You build a triangle with sticks and clay balls. How many of each do you need?', steps: ['A triangle has 3 sides. So take 3 sticks.', 'It has 3 corners. So take 3 clay balls.'], a: 'You need 3 sticks and 3 clay balls.' },
  deep: { a: 'You can make a square. It uses all 4 sticks.' } });
R('meas', {
  ex: { q: 'A crayon and a pencil start at the same line. The pencil sticks out at the end. Which one is longer?', steps: ['They start at the same line.', 'Look at the other end.', 'The pencil goes farther.'], a: 'The pencil is longer than the crayon.' },
  ex2: { q: 'The red string is longer than the blue string. The blue string is longer than the green string. Which string is the longest?', steps: ['Red is longer than blue.', 'Blue is longer than green.', 'So red is longer than both.'], a: 'The red string is the longest.' },
  deep: { a: 'The order is paper clip, spoon, bed.' } });
R('data', {
  ex: { q: 'Look at the graph. How many kids have a cat?', steps: ['Find the bar for cats.', 'Go to the top of the bar.', 'Read the number. It is 3.'], a: '3 kids have a cat.' },
  ex2: { q: 'Look at the graph. How many more kids have a dog than a fish?', steps: ['The dogs bar shows 5. The fish bar shows 2.', 'Count up from 2 to 5: 3, 4, 5.', 'That is 3 numbers.'], a: '3 more kids have a dog than a fish.' },
  deep: { a: '2 kids chose pears.' } });
})();
