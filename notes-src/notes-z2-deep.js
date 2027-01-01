/* Grade 2 math notes: worked examples from real life with full-sentence answers (Nehal, 2026-12-31). Read last, changes only the fields named here.
   The notes themselves are in notes-v3-2.js. */
(() => {
const N = window.OWL_NOTES['2'];
const R = (id, x) => { if (!N[id]) throw new Error('notes-z2: no note ' + id); N[id] = { ...N[id], ...x, deep: { ...N[id].deep, ...(x.deep || {}) } }; };
R('pv', {
  ex: { q: 'A shop has 6 boxes of 100 straws and 7 single straws. How many straws does it have?', steps: ['6 boxes is 6 hundreds: 600.', 'There are no packs of ten. So write a 0 in the tens place.', 'There are 7 ones.'], a: 'The shop has 607 straws. That is 600 + 7.' },
  ex2: { q: 'Eva has 3 bags of 100 beads, 14 strings of 10 beads and 5 single beads. How many beads does she have?', steps: ['14 tens is 1 hundred and 4 tens.', '3 hundreds and the new hundred is 4 hundreds.', 'Now there are 4 hundreds, 4 tens and 5 ones.'], a: 'Eva has 445 beads.' },
  deep: { a: 'My number is 502.' } });
R('cmp', {
  ex: { q: 'Uma’s book has 538 pages. Ty’s book has 583 pages. Whose book has more pages?', steps: ['Both numbers have 5 hundreds.', 'Look at the tens: 3 tens and 8 tens.', '8 tens is more than 3 tens, so 538 < 583.'], a: 'Ty’s book has more pages: 583 compared to 538.' },
  ex2: { q: 'Four rooms have the numbers 709, 97, 790 and 700. Put them in order. Start with the least.', steps: ['97 has no hundreds, so it is the least.', 'The others have 7 hundreds. Look at the tens: 0, 9 and 0.', '700 and 709 both have 0 tens. 700 has fewer ones.'], a: 'The order is 97, 700, 709, 790.' },
  deep: { a: 'You can make 528, 582 and 825.' } });
R('facts', {
  big: 'You can add and subtract up to 20 in your head. Make a ten, use a double, or think of a fact that you know.',
  ex: { q: 'A tray has 8 plain muffins and 6 corn muffins. How many muffins are on the tray?', steps: ['8 needs 2 more to make 10.', 'Take the 2 from the 6. Now 4 are left.', '10 + 4 = 14.'], a: 'There are 14 muffins on the tray.' },
  ex2: { q: 'There are 17 children on a bus. 9 get off at the park. How many children are still on the bus?', steps: ['Think of adding: 9 and how many more make 17?', '9 and 1 more make 10. 10 and 7 more make 17.', '1 + 7 = 8.'], a: '8 children are still on the bus.' },
  deep: { a: 'The three numbers are 5, 6 and 7.' } });
R('more', {
  ex: { q: 'A farm has 472 hens. The farmer buys 100 more. How many hens are on the farm now?', steps: ['472 has 4 hundreds. One more is 5 hundreds.', 'The 7 tens and the 2 ones stay the same.'], a: 'There are 572 hens on the farm now.' },
  ex2: { q: 'Joy has 293 stickers. She gets a sheet with 10 more. How many stickers does she have now?', steps: ['293 has 9 tens. One more ten makes 10 tens.', '10 tens make a new hundred. So 2 hundreds become 3 hundreds.', 'Now there are 0 tens and 3 ones.'], a: 'Joy has 303 stickers now.' },
  deep: { q: 'A bakery makes 250 rolls on Friday. On Saturday, it makes 100 more than on Friday. On Sunday, it makes 10 fewer than on Saturday. How many rolls does it make on Sunday?', steps: ['Saturday: 100 more than 250 is 350.', 'Sunday: 10 less than 350 is 340.'], a: 'The bakery makes 340 rolls on Sunday.' } });
R('skip', {
  ex: { q: 'Sam saves money for a bike. He has $370. Each week, he saves one more $10 bill. How much money does he have after 4 weeks?', steps: ['Each week is one jump of 10. Start at 370.', 'Count: 380, 390.', '390 and one more ten makes a new hundred: 400.', 'The last jump takes you to 410.'], a: 'Sam has $410 after 4 weeks.' },
  ex2: { q: 'The doors in a long hall go up by 5s: 645, 650, ___, 660, ___. Which two numbers are missing?', steps: ['From 645 to 650 is a jump of 5.', '650 and 5 more is 655.', '660 and 5 more is 665.'], a: 'The numbers 655 and 665 are missing.' },
  deep: { a: 'The first frog must make 8 jumps to land at the same place.' } });
R('add100', {
  ex: { q: 'A farm has 36 brown hens and 47 white hens. How many hens does it have?', steps: ['Ones: 6 + 7 = 13. That is 1 new ten and 3 ones.', 'Tens: 3 + 4 = 7. The new ten makes 8.', '8 tens and 3 ones is 83.'], a: 'The farm has 83 hens.' },
  ex2: { q: 'A book has 62 pages. Ann has read 38 pages. How many pages are left?', steps: ['There are only 2 ones, so break a ten. Now there are 5 tens and 12 ones.', 'Ones: 12 − 8 = 4.', 'Tens: 5 − 3 = 2.', 'Check: 24 + 38 = 62.'], a: '24 pages are left.' },
  deep: { a: '35 beans are left.' } });
R('add1000', {
  ex: { q: 'A store sells 285 pumpkins in one week and 340 in the next week. How many pumpkins does it sell in both weeks?', steps: ['Ones: 5 + 0 = 5.', 'Tens: 8 + 4 = 12 tens. That is 1 new hundred and 2 tens.', 'Hundreds: 2 + 3 = 5. The new hundred makes 6.'], a: 'The store sells 625 pumpkins in both weeks.' },
  ex2: { q: 'A theater has 503 seats. 168 seats are taken. How many seats are free?', steps: ['You need more ones, but there are 0 tens. So break a hundred into 10 tens, and then break one ten.', 'Now there are 4 hundreds, 9 tens and 13 ones.', '13 − 8 = 5 ones, 9 − 6 = 3 tens, 4 − 1 = 3 hundreds.', 'Check: 335 + 168 = 503.'], a: '335 seats are free.' },
  deep: { a: 'The missing digits are 8 and 4: 287 + 354 = 641.' } });
R('word', {
  ex: { q: 'A shop has 52 kites. It sells 25 on Saturday and 9 on Sunday. How many kites are left?', steps: ['Saturday: 52 − 25 = 27.', 'Sunday: 27 − 9 = 18.'], a: '18 kites are left.' },
  ex2: { q: 'Beth ran 35 laps. That is 16 fewer than Carl. How many laps did Carl run?', steps: ['Beth ran fewer laps, so Carl ran more.', '35 + 16 = 51.', 'Check: 51 − 16 = 35.'], a: 'Carl ran 51 laps.' },
  deep: { a: 'Class B picked 40 apples, and class A picked 50.' } });
R('eq', {
  ex: { q: 'A bus has 63 seats. 28 seats are in the front, and the others are in the back. Write it as ☐ + 28 = 63. How many seats are in the back?', steps: ['63 is the whole, and 28 is one part.', 'Take the part away: 63 − 28 = 35.', 'Check: 35 + 28 = 63.'], a: '35 seats are in the back.' },
  ex2: { q: 'Omar has some coins. He spends 17 of them, and 45 are left. Write it as ☐ − 17 = 45. How many coins did he have?', steps: ['17 coins are gone, and 45 are left.', 'Put the 17 back: 45 + 17 = 62.', 'Check: 62 − 17 = 45.'], a: 'Omar had 62 coins.' },
  deep: { a: 'The triangle is 8, and the square is 12.' } });
R('even', {
  ex: { q: 'A class has 14 children. They walk in pairs. Does every child have a partner?', steps: ['Make pairs and count: 2, 4, 6, 8, 10, 12, 14.', 'No one is left over, so 14 is even.'], a: 'Yes. Every child has a partner.' },
  ex2: { q: 'Two sisters share 18 grapes. Each one gets the same number. How many grapes does each sister get?', steps: ['18 is even, so you can make two equal groups.', 'Think of a double: 9 + 9 = 18.'], a: 'Each sister gets 9 grapes.' } });
R('arrays', {
  ex: { q: 'A box has 4 rows of muffins. There are 5 muffins in each row. How many muffins are in the box?', steps: ['Add a 5 for each row: 5 + 5 + 5 + 5.', 'Count by fives: 5, 10, 15, 20.'], a: 'There are 20 muffins in the box.' },
  ex2: { q: 'A window has 2 rows of glass squares. There are 6 squares in each row. How many glass squares does the window have?', steps: ['Each row has 6 squares.', 'There are 2 rows: 6 + 6 = 12.', 'Check it with the columns: 2 + 2 + 2 + 2 + 2 + 2 = 12.'], a: 'The window has 12 glass squares.' },
  deep: { a: 'You can make 2 rows of 5, or 5 rows of 2.' } });
R('frac', {
  ex: { q: 'A pizza is cut into 3 equal slices. You eat 1 slice. What part of the pizza is left?', steps: ['There are 3 equal slices, so each slice is one third.', 'You eat 1 slice. 2 slices are left.'], a: 'Two thirds of the pizza is left.' },
  ex2: { q: 'Two slices of cheese are square and have the same size. Ali cuts one from corner to corner. Bea cuts one down the middle. Is Ali’s half larger than Bea’s half?', steps: ['Each slice of cheese has 2 equal parts.', 'So each part is half of a slice.', 'The slices have the same size. So the halves have the same size, even if they look different.'], a: 'No. Both halves have the same size.' },
  deep: { a: 'They eat the same amount, because two fourths is the same as one half.' } });
R('len', {
  ex: { q: 'A leaf lies next to a ruler. It starts at 2 and ends at 9. The ruler shows centimeters. How long is the leaf?', steps: ['The leaf does not start at 0. So do not read only the 9.', 'Subtract: 9 − 2 = 7.'], a: 'The leaf is 7 centimeters long.' },
  ex2: { q: 'A rope is 48 feet long. Dad cuts off 19 feet to tie up a boat. How long is the rope now?', steps: ['Dad cuts some off, so subtract.', 'You need more ones. Break a ten: 18 − 9 = 9.', '3 tens − 1 ten = 2 tens. So 48 − 19 = 29.'], a: 'The rope is 29 feet long now.' } });
R('time', {
  ex: { q: 'Lunch is over. The short hand of the clock is just past the 2. The long hand is on the 3. What time is it?', steps: ['The short hand went past the 2. So the hour is 2.', 'Count by fives to the 3: 5, 10, 15.'], a: 'It is 2:15.' },
  ex2: { q: 'Jen waits for the school bus. The short hand of the clock is almost on the 8. The long hand is on the 11. What time is it?', steps: ['The short hand is not at the 8 yet. So the hour is 7.', 'Count by fives to the 11. That is 55 minutes.'], a: 'It is 7:55. In 5 minutes, it will be 8:00.' },
  deep: { a: 'Art class ends at 2:25 p.m.' } });
R('money', {
  ex: { q: 'You have 1 quarter, 3 dimes and 1 nickel in your pocket. How much money do you have?', steps: ['Start with the quarter: 25.', 'Count on for the 3 dimes: 35, 45, 55.', 'Count on for the nickel: 60.'], a: 'You have 60¢.' },
  ex2: { q: 'A bag of chips costs 68¢. You pay with 3 quarters. How much change do you get?', steps: ['3 quarters: 25, 50, 75. You pay 75¢.', 'Count up from 68 to 75. That is 7.'], a: 'You get 7¢ in change.' },
  deep: { a: 'You can use 2 quarters, or 5 dimes, or 1 quarter, 2 dimes and 1 nickel. There are more ways.' } });
R('shapes', {
  ex: { q: 'Lia draws a shape with 6 straight sides. All of the sides have different lengths. Is the shape a hexagon?', steps: ['A hexagon needs 6 straight sides.', 'The sides can be long or short.'], a: 'Yes. The shape is a hexagon, because it has 6 straight sides.' },
  ex2: { q: 'Can you draw a shape with 4 sides and no square corners?', steps: ['It needs 4 straight sides, and it must be closed.', 'Draw a square that is pushed to one side.', 'Check each corner. None of them looks like the corner of a book.'], a: 'Yes. One way is a rhombus. It looks like a square that is pushed over.' },
  deep: { a: 'The shape has 5 sides. It is a pentagon.' } });
R('perim', {
  ex: { q: 'A flag is a triangle. Its sides are 6, 7 and 9 inches long. Mom sews ribbon around the flag. How much ribbon does she need?', steps: ['The ribbon goes around the flag. So add all three sides.', '6 + 7 = 13, and 13 + 9 = 22.'], a: 'Mom needs 22 inches of ribbon.' },
  ex2: { q: 'A picture frame is a square. The distance around it is 20 inches. How long is each side?', steps: ['All four sides have the same length.', 'Which number, added four times, makes 20?', '5 + 5 + 5 + 5 = 20.'], a: 'Each side is 5 inches long.' },
  deep: { a: 'The rectangle is 4 feet wide.' } });
R('data', {
  ex: { q: 'Look at the graph. How many more kids like swimming than chess?', steps: ['The bar for swimming goes up to 6. The bar for chess goes up to 3.', '“How many more” means subtract: 6 − 3 = 3.'], a: '3 more kids like swimming than chess.' },
  ex2: { q: 'Look at the graph. How many kids did not pick soccer?', steps: ['These kids picked swimming, dance or chess. Add the three bars: 6 + 4 + 3.', '6 + 4 = 10, and 10 + 3 = 13.'], a: '13 kids did not pick soccer.' },
  deep: { a: 'There are 6 kids in chess now.' } });
})();
