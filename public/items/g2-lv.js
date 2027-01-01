/* Grade 2 math on five levels: the smallest first steps, questions about real papers (lists, notes, price tags) and extra hard ones.
   Short sentences, because the text is read aloud. Written like items/g3-life.js. All data are made up. */
window.OWL_MATH_LV('2', 'g2lv-', ({ lv, tbl, plot }) => {
  let C, A; const told = (s, x) => x.fig && x.fig.k === 'card' && !x.say ? { ...x, say: `${x.stem || s} ${x.fig.t.replace(/[?:]$/, '')}: ${x.fig.rows.map(r => r.join(', ').replace(/[?☐⭐]/g, 'blank')).join('. ')}.` } : x; // the list is read aloud, too
  const go = v => (s, a, w, x = {}) => lv(C, v, s, a, w, A ? { ...told(s, x), align: A } : told(s, x)), Z = go(1), E = go(2), M = go(3), H = go(4), X = go(5);
  const T = (tp, code, note, ccss) => { C = [tp, code, '', note]; A = ccss ? { 'FL-BEST': 'MA.2.' + code, CCSS: ccss } : null; if (ccss) C = [tp, 'MA.2.' + code, tp === 'rows' ? 'geo' : 'num', note]; };
  const card = (t, s, rows, n) => ({ fig: { k: 'card', t, s, rows, ...(n ? { n } : {}) } }), clock = (h, m) => ({ fig: { k: 'clock', h, m } }), coins = (...list) => ({ fig: { k: 'coins', list } });
  const grid = (w, h) => ({ fig: { k: 'grid', w, h } }), part = (d, s) => ({ fig: { k: 'strip', d, s } }), bars = (title, max, step, rows) => ({ fig: { k: 'bars', title, rows, max, step } });

  T('pv', 'NSO.1.1', 'Why look at the places? A digit is worth more in the hundreds place than in the tens place.');
  M('A school orders crayons. Look at the list. How many crayons come in all?', 352, 'A box has 100 crayons, and a pack has 10. | 3 boxes are 300 crayons. 5 packs are 50 crayons. | 300 + 50 + 2 = 352 crayons.', { u: 'crayons', ...card('Crayon order', '', [['Boxes of 100', '3'], ['Packs of 10', '5'], ['Single crayons', '2']]) });
  X('Lou has the cards 3, 0 and 8. He makes the greatest number and the least number with three digits. He uses each card one time. A number cannot start with 0. How far apart are the two numbers?', ['522', '530', '478', '500'], 'The greatest number starts with the greatest card: 830. | The least number cannot start with 0, so it starts with 3: 308. | Now take the least from the greatest: 830 − 308. | 830 − 300 = 530, and 530 − 8 = 522.');
  X('Tia has 2 hundreds, 14 tens and 25 ones in blocks. Ben has 3 hundreds and 6 tens. Who has more, and how much more?', ['Tia, 5 more', 'Ben, 5 more', 'Tia, 15 more', 'They have the same.'], 'Tia: 14 tens are 140, and 25 ones are 25. | 200 + 140 + 25 = 365. | Ben: 300 + 60 = 360. | 365 is 5 more than 360, so Tia has 5 more.');
  X('A number has 3 digits that are all the same. If you take away 1 hundred and 1 one, you get 454. What is the number?', ['555', '444', '353', '554'], 'Go backward: put the 1 hundred and the 1 one back. | 454 + 100 = 554. | 554 + 1 = 555. | All 3 digits are 5, so the number is 555.');

  T('skip', 'NSO.9.1', 'Why count in jumps? Big jumps of the same size are faster than counting by ones.', '2.NBT.A.2');
  Z('Count by 10s. 10, 20, 30, 40, ? What comes next?', ['50', '41', '45', '60'], 'Each jump is 10. | 40 and 10 more is 50.');
  M('Bus stops have signs with numbers. The numbers go up by 5s. One sign fell down. Which number was on it?', ['125', '120', '121', '130'], 'Read the signs: 115, 120, then the missing one, then 130. | Each jump is 5. | 120 and 5 more is 125.', card('Bus stops', '', [['Stop 1', '115'], ['Stop 2', '120'], ['Stop 3', '?'], ['Stop 4', '130']]));
  X('Mia counts by 5s from 200. Tom counts back by 10s from 260. They say their first numbers together, then their second numbers, and so on. Which number do they say at the same time?', ['220', '230', '240', '215'], 'Write what Mia says: 200, 205, 210, 215, 220. | Write what Tom says: 260, 250, 240, 230, 220. | Look at the same places in both lists. | The fifth number is 220 for both of them.');

  T('pat', 'OWN.2.pat', 'Why look for the rule? The rule tells you what comes next, every time.'); C[2] = 'alg';
  Z('The shapes go: star, moon, star, moon, star, ? What comes next?', ['moon', 'star', 'sun', 'circle'], 'Find the part that repeats: star, moon. | After a star comes a moon.');
  Z('What is the next number? 2, 4, 6, 8, ?', ['10', '9', '12', '8'], 'Each number is 2 more than the one before. | 8 and 2 more is 10.');
  M('Eva plants flowers. Look at her note. The pattern goes on. How many flowers does she plant in week 5?', ['15', '12', '14', '18'], 'Find the jump: 3, 6, 9 goes up by 3. | Week 4 is 12. | Week 5 is 12 + 3 = 15.', card('My garden', 'Flowers', [['Week 1', '3'], ['Week 2', '6'], ['Week 3', '9']]));
  X('A pattern goes 1, 2, 4, 7, 11. The jumps get larger by 1 each time. What are the next two numbers?', ['16 and 22', '15 and 19', '16 and 21', '12 and 13'], 'Find the jumps: 1, 2, 3, 4. | The next jump is 5: 11 + 5 = 16. | The jump after that is 6. | 16 + 6 = 22, so the numbers are 16 and 22.');
  X('Ana and Ben start with $0. Ana saves $4 each week. Ben saves nothing in the first week. After that he saves $6 each week. After which week do they have the same amount?', ['week 3', 'week 2', 'week 4', 'week 6'], 'Ana has $4, $8, $12, $16. | Ben has $0, $6, $12, $18. | Look at the same week in both lists. | After week 3 both have $12.');
  X('Beads are on a string: red, red, blue, red, red, blue, and so on. How many red beads are in the first 20 beads?', ['14', '13', '12', '10'], 'The part that repeats has 3 beads: red, red, blue. | 6 parts are 18 beads, and they have 6 × 2 = 12 red beads. | Beads 19 and 20 start a new part. They are red and red. | 12 + 2 = 14 red beads.');
  X('A pattern has the rule "add 5". The first three numbers add up to 30. What is the first number?', ['5', '10', '15', '0'], 'The three numbers are a number, 5 more and 10 more. | Take the extra 5 and the extra 10 away from 30: 30 − 15 = 15. | Now three numbers that are the same add up to 15. | 5 + 5 + 5 = 15, so the first number is 5.');
  X('A wall has 1 block on top, 3 blocks under it and 5 blocks under that. It goes on like this. How many blocks are in a wall with 5 rows?', ['25', '9', '20', '16'], 'The jump is 2, so the rows have 1, 3, 5, 7 and 9 blocks. | 1 + 3 + 5 = 9. | 9 + 7 = 16. | 16 + 9 = 25 blocks.');

  T('cmp', 'NSO.1.3', 'Why start with the hundreds? One hundred is more than any number of tens below ten.');
  Z('Which number is greater: 300 or 500?', ['500', '300', 'They are the same.', 'You cannot tell it.'], '300 is 3 hundreds, and 500 is 5 hundreds. | 5 hundreds are more. | So 500 is greater.');
  Z('Which number is less than 40?', ['38', '42', '50', '61'], 'Count up to 40. The numbers that you say before 40 are less. | 38 comes before 40. | So it is 38.');
  Z('Which sign goes in the box? 26 ☐ 62', ['<', '>', '=', '+'], 'Look at the tens: 2 tens and 6 tens. | 2 tens are fewer. | So 26 < 62.');
  Z('Which number comes between 70 and 80?', ['75', '69', '81', '90'], 'The number must be more than 70 and less than 80. | 75 is 7 tens and 5 ones. | So it is 75.');
  M('Four children jump rope. Look at the list. Who has the second most jumps?', ['Ivy', 'Leo', 'Sam', 'Ada'], 'Look at the hundreds first. Sam has only 1 hundred. | Ada, Ivy and Leo have 2 hundreds. Look at the tens: 5, 3 and 1. | Ada has the most with 251. Ivy is next with 239.', card('Jumps today', '', [['Leo', '218'], ['Ivy', '239'], ['Sam', '192'], ['Ada', '251']]));
  M('A baker made 263 rolls. She tells the news, "We made about ☐ rolls." She rounds to the nearest ten. What does she say?', ['260', '270', '200', '300'], '263 is between 260 and 270. | It is 3 away from 260 and 7 away from 270. | So she says 260.');
  X('Four numbers are on cards: 409, 490, 449 and 94. Two cards are turned over. The cards that you still see are 449 and 94. Joy says, "One of the hidden cards is greater than 449, and one is less." Is she right?', ['Yes, 490 is greater and 409 is less.', 'No, both are greater.', 'No, both are less.', 'Yes, 94 is less.'], 'Find the hidden cards: 409 and 490. | Compare 490 with 449. Both have 4 hundreds, and 9 tens are more than 4 tens. | Compare 409 with 449. 0 tens are less than 4 tens. | So 490 is greater and 409 is less. She is right.');
  X('Use the digits 5, 1 and 8 one time each. Make a number that is greater than 500 and as close to 600 as you can. What is it?', ['581', '518', '815', '851'], 'The number must be near 600. | With 5 hundreds you can make 518 and 581. | With 8 hundreds you get 815 or 851, and that is far from 600. | 581 is 19 away from 600, and 518 is 82 away. So it is 581.');

  T('more', 'NSO.2.2', 'Why does only one digit change? One ten or one hundred goes to its own place.');
  M('A shop has 340 balloons. Look at the note. How many balloons does it have at night?', ['430', '450', '420', '330'], '100 more comes first: 340 + 100 = 440. | Then 10 are gone: 440 − 10. | That is 430 balloons.', card('Balloon shop', '', [['Came in', '100 more'], ['Sold', '10']]));
  X('Pat starts with a number. He adds 10 four times and then adds 100 two times. Now he has 575. What was his first number?', ['335', '345', '435', '535'], 'Four times 10 is 40, and two times 100 is 200. | Together he added 240. | Go backward: 575 − 200 = 375. | 375 − 40 = 335.');
  X('You can add 10 or add 100. You start at 460 and want to get to exactly 700. What is the fewest number of steps?', ['6', '3', '24', '5'], 'Find out how far it is: from 460 to 700 is 240. | Use hundreds first: 2 steps make 200. | 40 are left. That is 4 steps of 10. | 2 + 4 = 6 steps.');

  T('facts', 'NSO.2.1', 'Why know facts by heart? They help you with bigger numbers.');
  M('Look at the score card. The Bears need 15 points to win. How many more points do they need?', 6, 'Put the two scores of the Bears together: 5 + 4 = 9. | From 9 to 15. | 15 − 9 = 6 more points.', { u: 'points', ...card('The Bears', '', [['First half', '5 points'], ['Second half', '4 points']]) });
  X('Three cards have the numbers 4, 7 and 9. You take two cards, and then you subtract the third card. What is the greatest answer that you can get?', ['12', '20', '6', '2'], 'To get much, add the two greatest cards. | 7 + 9 = 16. | Then subtract the smallest card, 4. | 16 − 4 = 12.');

  T('add100', 'NSO.2.3', 'Why add the ones first? Ten ones make a new ten.');
  Z('What is 20 + 30?', ['50', '23', '40', '60'], '2 tens and 3 tens. | 2 + 3 = 5 tens, and that is 50.');
  Z('What is 34 + 5?', ['39', '84', '35', '38'], 'Only the ones change: 4 + 5 = 9. | 3 tens and 9 ones are 39.');
  Z('What is 60 − 20?', ['40', '80', '58', '30'], '6 tens take away 2 tens. | 6 − 2 = 4 tens, and that is 40.');
  Z('What is 48 − 3?', ['45', '18', '51', '44'], 'Only the ones change: 8 − 3 = 5. | 4 tens and 5 ones are 45.');
  Z('What is 40 + 7?', ['47', '11', '407', '37'], '4 tens and 7 ones. | That is 47.');
  M('Look at the class list for the picnic. How many sandwiches do they make in all?', 85, 'Add the two kinds of sandwiches: 47 + 38. | Ones: 7 + 8 = 15. That is 1 ten and 5 ones. | Tens: 4 + 3 + 1 = 8. So it is 85.', { u: 'sandwiches', ...card('Picnic', '', [['Cheese sandwiches', '47'], ['Jam sandwiches', '38'], ['Cups', '60']]) });
  X('Raj has two numbers. They add up to 60. One number is 14 more than the other. What is the smaller number?', ['23', '37', '46', '30'], 'Take the extra 14 away: 60 − 14 = 46. | Now both numbers are the same, and together they are 46. | Half of 46 is 23. | Test it: 23 + 14 = 37, and 23 + 37 = 60. So it is 23.');
  X('Al, Bo and Cy pick apples. Al picks 26. Bo picks 9 fewer than Al. Together all three pick 70. How many does Cy pick?', 27, 'Bo picks 26 − 9 = 17 apples. | Al and Bo together: 26 + 17 = 43. | Cy picks the rest of the 70 apples. | 70 − 43 = 27 apples.', { u: 'apples' });

  T('add1000', 'NSO.2.4', 'Why add hundreds with hundreds? Each place has its own size.');
  Z('What is 200 + 300?', ['500', '230', '600', '400'], '2 hundreds and 3 hundreds. | 2 + 3 = 5 hundreds, and that is 500.');
  Z('What is 700 − 400?', ['300', '1,100', '200', '400'], '7 hundreds take away 4 hundreds. | 7 − 4 = 3 hundreds, and that is 300.');
  Z('What is 600 + 40?', ['640', '1,000', '604', '700'], '6 hundreds and 4 tens. | That is 640.');
  Z('What is 325 + 100?', ['425', '335', '326', '1,325'], 'Only the hundreds change: 3 + 1 = 4. | It is 425.');
  Z('What is 580 − 80?', ['500', '508', '572', '400'], '580 is 5 hundreds and 8 tens. | Take the 8 tens away. | It is 500.');
  M('Look at the zoo sign. How many children came on both days?', 415, 'Add only the children: 240 + 175. | 200 + 100 = 300, and 40 + 70 = 110. | 300 + 110 + 5 = 415 children.', { u: 'children', ...card('Zoo visitors', '', [['Children on Monday', '240'], ['Children on Tuesday', '175'], ['Animals', '320']]) });
  X('A book has 300 pages. Kim read 85 pages last week and 115 pages this week. She wants to read the rest in 2 days, with the same number of pages each day. How many pages is that each day?', 50, 'Add what she has read: 85 + 115 = 200 pages. | Find the rest: 300 − 200 = 100 pages. | Share the 100 pages between 2 days. | 50 + 50 = 100, so it is 50 pages each day.', { u: 'pages' });

  T('word', 'AR.1.1', 'Why tell the story in your own words? Then you see what is known and what is missing.');
  Z('Sue has 6 pens. She gets 4 more. How many pens does she have?', ['10', '2', '6', '64'], 'She gets more, so add. | 6 + 4 = 10 pens.');
  Z('There are 12 birds on a roof. 5 fly away. How many are left?', ['7', '17', '5', '8'], 'Some fly away, so take away. | 12 − 5 = 7 birds.');
  Z('Dan has 20 cents. He finds 10 cents. How much does he have now?', ['30 cents', '10 cents', '21 cents', '40 cents'], 'He finds more, so add. | 20 + 10 = 30 cents.');
  Z('A box has 30 eggs. 20 eggs are white. The others are brown. How many are brown?', ['10', '50', '20', '15'], 'Take the white eggs away from all of the eggs. | 30 − 20 = 10 eggs are brown.');
  M('Look at the bus list. How many people are on the bus after the second stop?', 34, 'After the first stop there are 28 people. | At the second stop 15 get on: 28 + 15 = 43. | Then 9 get off: 43 − 9 = 34 people.', { u: 'people', ...card('Bus 7', '', [['After stop 1', '28 people'], ['Stop 2, get on', '15 people'], ['Stop 2, get off', '9 people']]) });
  X('Uma has 40 stickers. She gives 12 to Vic. Now both have the same number. How many did Vic have at the start?', ['16', '28', '12', '52'], 'Find what Uma has now: 40 − 12 = 28. | Now Vic has 28, too. | 12 of them came from Uma. | 28 − 12 = 16, so Vic had 16 at the start.');

  T('eq', 'AR.2.2', 'Why must both sides be the same? The equal sign tells that they have the same value.');
  Z('What number goes in the box? 5 + ☐ = 8', ['3', '13', '2', '8'], 'Count on from 5 to 8: 6, 7, 8. | That is 3 more. | The number is 3.');
  Z('What number goes in the box? 10 − ☐ = 6', ['4', '16', '6', '5'], 'Count back from 10 to 6: 9, 8, 7, 6. | That is 4 back. | The number is 4.');
  Z('Which one is the same as 7 + 2?', ['2 + 7', '7 − 2', '72', '7 + 7'], 'You can turn the numbers around when you add. | 7 + 2 = 9, and 2 + 7 = 9. | So it is 2 + 7.');
  Z('What number goes in the box? ☐ = 20 + 4', ['24', '16', '6', '204'], 'Both sides must be the same. | 20 + 4 = 24. | The number is 24.');
  M('Two bags must have the same number of marbles. Look at the card. How many blue marbles must be in Bag B?', ['17', '45', '20', '27'], 'Bag A has 25 + 20 = 45 marbles. | Bag B must have 45 marbles, too. | 45 − 28 = 17 blue marbles.', card('Marbles', '', [['Bag A', '25 red and 20 blue'], ['Bag B', '28 red and ☐ blue']]));
  X('The same number goes in every box. ☐ + ☐ + ☐ = ☐ + 18. What is the number?', ['9', '6', '18', '3'], 'Take one box away from both sides. | Then ☐ + ☐ = 18. | Two numbers that are the same make 18: 9 + 9. | The number is 9.');
  X('A circle, a square and a star stand for numbers. Circle + circle = 14. Circle + square = 20. Square − star = 5. What is the star?', ['8', '13', '7', '18'], 'Circle + circle = 14, so the circle is 7. | 7 + square = 20, so the square is 13. | 13 − star = 5. | 13 − 8 = 5, so the star is 8.');

  T('even', 'AR.3.1', 'Why make pairs? An even number has only pairs. An odd number has one left over.');
  M('Children want to dance in pairs. Look at the list. In which class does one child have no partner?', ['Class C', 'Class A', 'Class B', 'Class D'], 'Look at the ones digit of each number. | 18, 20 and 24 end with 8, 0 and 4, so they are even. | 21 ends with 1, so it is odd. One child in Class C has no partner.', card('Children in class', '', [['Class A', '18'], ['Class B', '20'], ['Class C', '21'], ['Class D', '24']]));
  X('How many odd numbers are there between 10 and 20?', ['5', '4', '10', '6'], 'Odd numbers end with 1, 3, 5, 7 or 9. | Start after 10: 11, 13, 15. | Then 17 and 19. | Count them: 11, 13, 15, 17, 19. There are 5.');
  X('Three children have an even number of cards in all. Ann has 7 and Bob has 8. Cal has more than 3 and fewer than 7 cards. How many cards does Cal have?', ['5', '4', '6', '3'], 'Ann and Bob: 7 + 8 = 15. That is odd. | An odd number needs another odd number to make an even number. | Cal has 4, 5 or 6 cards. | Only 5 is odd, so Cal has 5 cards.');
  X('A teacher has an even number of pencils. She gives 1 pencil to each of 9 children. Then she finds 4 more. Is the number of her pencils even or odd now?', ['odd', 'even', 'It can be both.', 'You need to know the first number.'], 'Try it with an even number, like 20. | 20 − 9 = 11. | 11 + 4 = 15, and that is odd. | Even take away odd is always odd, and 4 more does not change that. So it is odd.');
  X('Two numbers are the same. You add them and then you add 1. You get 27. What are the two numbers?', ['13 and 13', '14 and 14', '12 and 12', '26 and 26'], 'Go backward: take the 1 away. | 27 − 1 = 26. | 26 is even, so it splits into two equal parts. | 13 + 13 = 26, so the numbers are 13 and 13.');

  T('arrays', 'AR.3.2', 'Why add the same number again and again? Every row has the same number of things.');
  Z('There are 2 rows with 3 cups in each row. How many cups are there?', ['6', '5', '3', '8'], 'Add the rows: 3 + 3. | That is 6 cups.');
  Z('Which one shows 3 groups of 2?', ['2 + 2 + 2', '3 + 2', '3 + 3 + 3', '2 + 2'], 'Each group has 2. | There are 3 groups, so write the 2 three times. | It is 2 + 2 + 2.');
  M('A farmer plants trees. Look at his plan. How many trees does he plant?', 20, 'There are 4 rows with 5 trees in each row. | Add: 5 + 5 + 5 + 5. | That is 20 trees.', { u: 'trees', ...card('Tree plan', '', [['Rows', '4'], ['Trees in each row', '5'], ['Benches', '3']]) });
  X('Nan has 5 rows with 4 stamps in each row. She takes away 1 row and then 1 stamp from every row that is left. How many stamps are left?', ['12', '15', '16', '19'], 'Take away 1 row: 5 − 1 = 4 rows are left. | Each row has 4 stamps. Take 1 away: 4 − 1 = 3. | Now there are 4 rows with 3 stamps. | 3 + 3 + 3 + 3 = 12 stamps.');
  X('A class of 18 children sits at tables. 3 tables have 5 children each. The rest sit at a small table. How many children sit at the small table?', ['3', '5', '15', '8'], 'Find the children at the 3 large tables. | 5 + 5 + 5 = 15 children. | Take them away from the class: 18 − 15. | That is 3 children at the small table.');
  X('One tray has 3 rows of 4 rolls. Another tray has 2 rows of 5 rolls. A cook needs 25 rolls. How many more rolls does he need?', ['3', '22', '2', '13'], 'First tray: 4 + 4 + 4 = 12 rolls. | Second tray: 5 + 5 = 10 rolls. | Together: 12 + 10 = 22 rolls. | 25 − 22 = 3, so he needs 3 more rolls.');

  T('rows', 'GR.9.1', 'Why count by rows? Every row has the same number of squares.', '2.G.A.2');
  Z('Look at the picture. How many squares are in one row?', ['4', '2', '8', '6'], 'A row goes from left to right. | Count the squares in the top row: 1, 2, 3, 4. | There are 4.', grid(4, 2));
  E('Look at the picture. How many rows are there, and how many squares are in each row?', ['3 rows with 5 squares', '5 rows with 3 squares', '3 rows with 3 squares', '5 rows with 5 squares'], 'Rows go from left to right. Count them from the top: 3 rows. | Count the squares in one row: 5. | So it is 3 rows with 5 squares.', grid(5, 3));
  E('Look at the picture. How many columns are there?', ['5', '2', '10', '7'], 'A column goes up and down. | Count from left to right: 1, 2, 3, 4, 5. | There are 5 columns.', grid(5, 2));
  E('A rectangle has 2 rows with 4 small squares in each row. How many small squares are there?', ['8', '6', '4', '10'], 'Add the two rows: 4 + 4. | That is 8 small squares.');
  E('Look at the picture. Which one tells how many small squares there are?', ['9', '6', '3', '12'], 'There are 3 rows, and each row has 3 squares. | 3 + 3 + 3 = 9. | There are 9 small squares.', grid(3, 3));
  X('A rectangle has 3 rows of 5 small squares. Ty colors the first row red. In each of the other rows he colors 2 squares blue. How many squares have no color?', ['6', '10', '4', '9'], 'All of the squares: 5 + 5 + 5 = 15. | Red squares: 1 row of 5. | Blue squares: 2 rows with 2 in each, so 4. | 15 − 5 − 4 = 6 squares have no color.');
  X('A rectangle is 4 squares long and 2 squares high. Sam makes it 1 square longer and 1 square higher. How many new squares does he need?', ['7', '2', '15', '6'], 'Now there are 2 rows of 4: 4 + 4 = 8 squares. | The new rectangle has 3 rows of 5. | 5 + 5 + 5 = 15 squares. | 15 − 8 = 7 new squares.', grid(4, 2));

  T('frac', 'FR.1.1', 'Why must the parts be equal? Halves, thirds and fourths are always parts of the same size.');
  M('Two sandwiches have the same size. Look at the note. Who has eaten more?', ['Both have eaten the same.', 'Ann, because 2 is more than 1', 'Bo, because his piece is wider', 'You cannot tell it.'], 'Think of a sandwich that is cut into 4 equal parts. | 2 of these parts are the same as 1 half. | So both have eaten the same.', card('Lunch', '', [['Ann', '2 fourths of a sandwich'], ['Bo', '1 half of a sandwich']]));
  X('A pan of corn bread is cut into thirds. Dad cuts each third into 2 equal pieces. The family eats 4 of the small pieces. How many thirds of the pan are left?', ['1 third', '2 thirds', '3 thirds', 'nothing'], 'Three thirds are cut into 2 pieces each: 2 + 2 + 2 = 6 small pieces. | They eat 4 pieces: 6 − 4 = 2 small pieces are left. | 2 small pieces make one third. | So 1 third of the pan is left.');
  X('Liz has 3 apples. She cuts each apple into fourths. She gives 1 fourth to each of her 10 friends. How many fourths are left?', ['2', '3', '7', '1'], 'One apple makes 4 fourths. | 3 apples: 4 + 4 + 4 = 12 fourths. | She gives 10 of them away. | 12 − 10 = 2 fourths are left.');

  T('len', 'M.1.2', 'Why use the same unit? You can only compare lengths that are measured in the same way.');
  M('Look at the plant notes. How much did the plant grow from May to June?', ['9 inches', '35 inches', '13 inches', '22 inches'], 'Find May and June: 13 inches and 22 inches. | Take the smaller number from the larger one. | 22 − 13 = 9 inches.', card('Sunflower', 'Height', [['April', '4 inches'], ['May', '13 inches'], ['June', '22 inches']]));
  X('Three ropes lie end to end. Together they are 90 feet long. The first rope is 35 feet long. The second rope is 10 feet shorter than the first. How long is the third rope?', ['30 feet', '45 feet', '25 feet', '55 feet'], 'Second rope: 35 − 10 = 25 feet. | First and second rope: 35 + 25 = 60 feet. | Take this away from the whole length: 90 − 60. | The third rope is 30 feet long.');

  T('time', 'M.2.1', 'Why look at both hands? The short hand tells the hour, and the long hand tells the minutes.');
  Z('School is over. What time is it on this clock?', ['3:00', '12:15', '3:30', '12:00'], 'The long hand is on the 12, so it is a full hour. | The short hand is on the 3. | It is 3:00.', clock(3, 0));
  Z('Ben eats breakfast now. What time is it on this clock?', ['8:00', '12:40', '8:30', '7:00'], 'The long hand is on the 12, so it is a full hour. | The short hand is on the 8. | It is 8:00.', clock(8, 0));
  Z('Look at the clock. It is half past what hour?', ['6', '7', '12', '5'], 'The long hand is on the 6. That means half past. | The short hand is between 6 and 7. | So it is half past 6.', clock(6, 30));
  Z('How many minutes are in 1 hour?', ['60', '12', '30', '100'], 'The long hand goes around the clock one time in an hour. | It passes 60 small marks. | So it is 60 minutes.');
  Z('School starts in the morning. Which one do you write after the time?', ['a.m.', 'p.m.', 'noon', 'night'], 'The hours before noon have a.m. | The hours after noon have p.m. | Morning is before noon, so it is a.m.');
  M('Look at the plan for the day. The clock shows the time now. What comes next?', ['lunch', 'reading', 'math', 'art'], 'Read the clock: the short hand is after the 11, and the long hand is on the 3. | It is 11:15. | Reading and math have started already. The next thing is lunch at 11:30.', { fig: { k: 'clock', h: 11, m: 15 }, stem: 'The plan for the day: reading at 9:00, math at 10:15, lunch at 11:30 and art at 12:45. The clock shows the time now. What comes next?' });
  X('Ella gets up at 7:10. She needs 15 minutes to dress and 20 minutes to eat. The walk to school is 10 minutes. School starts at 8:00. How many minutes too early is she?', ['5', '10', '15', '45'], 'Add the minutes: 15 + 20 + 10 = 45 minutes. | From 7:10, 45 minutes later is 7:55. | School starts at 8:00. | From 7:55 to 8:00 is 5 minutes.');
  X('A clock is 10 minutes too fast. It shows 4:05. The show really starts at 4:15. How many minutes are left?', ['20', '10', '30', '15'], 'The clock is too fast, so the real time is earlier. | 10 minutes before 4:05 is 3:55. | From 3:55 to 4:00 is 5 minutes, and from 4:00 to 4:15 is 15 minutes. | 5 + 15 = 20 minutes.');
  X('A bus comes every 20 minutes. The first bus comes at 8:05. Finn gets to the stop at 8:50. How many minutes must he wait?', ['15', '5', '20', '10'], 'List the buses: 8:05, 8:25, 8:45. | The 8:45 bus is gone when Finn comes. | The next bus comes at 9:05. | From 8:50 to 9:05 is 15 minutes.');

  T('money', 'M.2.2', 'Why start with the coins that are worth the most? Then it is easier to count on.');
  Z('How many cents is a nickel?', ['5', '1', '10', '25'], 'A penny is 1 cent, and a dime is 10 cents. | A nickel is in between: 5 cents.');
  Z('Ann finds these two coins. How much money is that?', ['20¢', '2¢', '10¢', '50¢'], 'Each coin is a dime. A dime is 10¢. | 10 + 10 = 20¢.', coins('d', 'd'));
  Z('Max has these three coins. How much money does he have?', ['7¢', '3¢', '12¢', '6¢'], 'Start with the nickel: 5¢. | Count on for the two pennies: 6¢, 7¢.', coins('n', 'p', 'p'));
  Z('Which one is worth the most?', ['a quarter', 'a dime', 'a nickel', 'a penny'], 'A dime is 10¢, a nickel is 5¢ and a penny is 1¢. | A quarter is 25¢, so it is worth the most.');
  M('Look at the price list. Kai has these coins. Which thing can he buy so that no money is left?', ['the ball', 'the pen', 'the car', 'the book'], 'Count the coins: 25¢, 50¢, 60¢, 65¢. | Look for the thing that costs 65¢. | It is the ball.', { fig: { k: 'coins', list: ['q', 'q', 'd', 'n'] }, stem: 'A shop sells a pen for 45¢, a ball for 65¢, a car for 75¢ and a book for 90¢. Kai has these coins. Which thing can he buy so that no money is left?' });
  X('Jo has 4 coins. They are worth 50¢. None of them is a penny. Which coins does Jo have?', ['1 quarter, 2 dimes and 1 nickel', '2 quarters and 2 dimes', '4 dimes', '1 quarter and 3 nickels'], 'The coins must be 4 coins and 50¢. | 2 quarters and 2 dimes are 70¢. 4 dimes are 40¢. | 1 quarter and 3 nickels are 25 + 15 = 40¢. | 1 quarter, 2 dimes and 1 nickel are 25 + 20 + 5 = 50¢.');

  T('shapes', 'GR.1.1', 'Why count the sides and the corners? They tell you the name of the shape.');
  M('Look at the clues. Which shape is it?', ['pentagon', 'square', 'hexagon', 'triangle'], 'The shape has more than 4 sides, so it is not a square and not a triangle. | It has fewer than 6 corners, so it is not a hexagon. | 5 sides and 5 corners make a pentagon.', card('Shape clues', '', [['Sides', 'more than 4'], ['Corners', 'fewer than 6'], ['Sides are', 'straight']]));
  X('Ken has 20 sticks. He makes 1 hexagon and 2 triangles. Then he makes as many squares as he can. No stick is shared. How many sticks are left?', ['0', '2', '4', '8'], 'The hexagon needs 6 sticks. The 2 triangles need 3 + 3 = 6 sticks. | 20 − 6 − 6 = 8 sticks are left. | Each square needs 4 sticks, so he makes 2 squares. | 8 − 4 − 4 = 0 sticks are left.');
  X('Two shapes have 11 corners together. One of them has one more corner than the other. What are the two shapes?', ['a pentagon and a hexagon', 'a square and a pentagon', 'two hexagons', 'a triangle and a square'], 'Find two numbers that make 11, and one of them is 1 more. | 5 + 6 = 11. | A shape with 5 corners is a pentagon. | A shape with 6 corners is a hexagon. So it is a pentagon and a hexagon.');

  T('data', 'DP.1.2', 'Why look at the graph and the title first? They tell you what was counted.');
  Z('Look at the graph. Which pet has the tallest bar?', ['dog', 'cat', 'bird', 'fish'], 'Look at the top of each bar. | The bar for dog goes up to 8. | No other bar goes so high.', bars('Our pets', 10, 2, [['Dog', 8], ['Cat', 6], ['Bird', 2], ['Fish', 4]]));
  M('The graph shows what children had for a snack. Four children were away that day. They like apples. How many children like apples in all?', ['14', '10', '18', '6'], 'Read the bar for apples: it goes up to 10. | 4 more children like apples. | 10 + 4 = 14 children.', bars('Snacks', 10, 2, [['Apple', 10], ['Nuts', 6], ['Cheese', 8]]));
  X('The graph shows the books that three groups read. All groups want to have as many books as the Blue group. How many more books must the Red group and the Green group read together?', ['12', '8', '4', '20'], 'Read the bars: Red 6, Blue 14, Green 10. | Red needs 14 − 6 = 8 more books. | Green needs 14 − 10 = 4 more books. | 8 + 4 = 12 more books.', bars('Books we read', 14, 2, [['Red', 6], ['Blue', 14], ['Green', 10]]));
  X('30 children voted for a color. The graph shows red, blue and green. The bar for yellow is not drawn yet. How tall must it be?', ['6', '24', '10', '4'], 'Read the bars: red 10, blue 8, green 6. | Add them: 10 + 8 + 6 = 24 children. | The others voted for yellow. | 30 − 24 = 6, so the bar must go up to 6.', bars('Favorite color', 10, 2, [['Red', 10], ['Blue', 8], ['Green', 6]]));

  T('perim', 'GR.2.2', 'Why add all of the sides? The perimeter is the distance all around the shape.');
  Z('What is the perimeter of a shape?', ['the distance all around it', 'the space inside of it', 'its longest side', 'the number of its corners'], 'Think of an ant that walks on the edge. | It goes around one time and comes back. | The perimeter is the distance all around the shape.');
  Z('A triangle has sides of 2 feet, 3 feet and 4 feet. What is the distance around it?', ['9 feet', '5 feet', '7 feet', '24 feet'], 'Add the three sides. | 2 + 3 + 4 = 9 feet.');
  Z('A square has 4 sides. Each side is 1 foot long. What is the distance around it?', ['4 feet', '1 foot', '2 feet', '5 feet'], 'All 4 sides are the same. | 1 + 1 + 1 + 1 = 4 feet.');
  Z('A rectangle has sides of 5 inches, 2 inches, 5 inches and 2 inches. What is the distance around it?', ['14 inches', '7 inches', '10 inches', '12 inches'], 'Add all 4 sides. | 5 + 2 = 7, and 7 + 7 = 14 inches.');
  M('Mom puts ribbon around a picture. Look at the note. How much ribbon does she need?', ['34 inches', '17 inches', '70 inches', '24 inches'], 'A rectangle has 2 long sides and 2 short sides. | 10 + 7 = 17. | 17 + 17 = 34 inches.', card('Picture', 'A rectangle', [['Long side', '10 inches'], ['Short side', '7 inches'], ['Ribbon', 'blue']]));
  X('A rectangle garden has a fence that is 30 feet long. One long side is 10 feet. Dad makes each short side 2 feet longer. How long must the new fence be?', ['34 feet', '32 feet', '30 feet', '38 feet'], 'Only the two short sides change. | Each one gets 2 more feet. | 2 + 2 = 4 more feet of fence. | 30 + 4 = 34 feet.');

  T('facts', 'NSO.2.1', 'Why know facts by heart? They help you with bigger numbers.');
  M('Look at the box label. 6 donuts are gone. How many donuts are left in the box?', 8, 'Find out how many donuts were in the box: 8 + 6 = 14. | Take away the 6 that are gone. | 14 − 6 = 8 donuts.', { u: 'donuts', ...card('Donut box', '', [['Plain', '8'], ['With sugar', '6']]) });
  M('Mo rolls two number cubes. The first one shows 6. Both together make 11. What does the second one show?', ['5', '17', '6', '4'], 'Think: 6 and how many more make 11? | 11 − 6 = 5. | The second one shows 5.');

  T('add1000', 'NSO.2.4', 'Why add hundreds with hundreds? Each place has its own size.');
  M('Look at the road sign. A driver is in Elm Town. How much farther is it to Lake City than to Bay Town?', ['130 miles', '570 miles', '230 miles', '120 miles'], 'Lake City is 350 miles away, and Bay Town is 220 miles away. | Take the smaller number from the larger one. | 350 − 220 = 130 miles.', card('Elm Town', 'Miles to other towns', [['Bay Town', '220'], ['Lake City', '350']]));
  M('A school wants 800 cans. It has 460 cans. Which way tells how many are missing?', ['Go from 460 to 500, and then from 500 to 800.', 'Add 460 and 800.', 'Add 40 and 400.', 'Go from 460 back to 0.'], 'The missing cans are between 460 and 800. | From 460 to 500 are 40. From 500 to 800 are 300. | That makes 340 cans. | So go from 460 to 500, and then from 500 to 800.');

  T('eq', 'AR.2.2', 'Why must both sides be the same? The equal sign tells that they have the same value.');
  M('Joy has 30 cents. She wants to have as much money as Ken. Look at the card. How many more cents does she need?', ['15', '45', '75', '20'], 'Ken has 25 + 20 = 45 cents. | 30 + ☐ = 45. | 45 − 30 = 15, so she needs 15 more cents.', card('Ken has', '', [['In his bank', '25¢'], ['In his pocket', '20¢']]));
  M('What number makes this true? 60 − 20 = ☐ + 10', ['30', '40', '50', '10'], 'Work out the side that you know: 60 − 20 = 40. | The other side must be 40, too. | 30 + 10 = 40, so the number is 30.');

  T('even', 'AR.3.1', 'Why make pairs? An even number has only pairs. An odd number has one left over.');
  M('Dad packs gloves. Each child needs 2 gloves. He counts 17 gloves. What does he know?', ['One glove has no partner.', 'All gloves make pairs.', 'There are 17 pairs.', 'Two gloves have no partner.'], 'Two gloves make a pair. | 8 pairs are 16 gloves. | 17 is 1 more than 16, so one glove has no partner.');

  T('arrays', 'AR.3.2', 'Why add the same number again and again? Every row has the same number of things.');
  Z('A box has 2 rows of eggs. Each row has 5 eggs. How many eggs are in the box?', ['10', '7', '5', '12'], 'Add the two rows: 5 + 5. | That is 10 eggs.');

  T('len', 'M.1.2', 'Why use the same unit? You can only compare lengths that are measured in the same way.');
  M('A shelf is 60 inches long. Look at the list. Which two things fill the shelf from one end to the other?', ['the radio and the books', 'the radio and the lamp', 'the lamp and the books', 'the lamp and the clock'], 'Add the lengths of two things and look for 60. | Radio and books: 24 + 36 = 60 inches. | Radio and lamp: 24 + 12 = 36 inches. Lamp and books: 12 + 36 = 48 inches. | So it is the radio and the books.', card('On the shelf', '', [['Radio', '24 inches'], ['Lamp', '12 inches'], ['Books', '36 inches'], ['Clock', '8 inches']]));
  M('Ben says that his bed is 2 meters long. Kim says that it is 200 centimeters long. Who can be right?', ['Both, because 1 meter is 100 centimeters', 'Only Ben, because beds are measured in meters', 'Only Kim, because 200 is more than 2', 'No one, because the numbers are not the same'], '1 meter is the same as 100 centimeters. | 2 meters are 100 + 100 = 200 centimeters. | So both can be right.');

  T('money', 'M.2.2', 'Why start with the coins that are worth the most? Then it is easier to count on.');
  M('Look at the price tags. Amy has a $10 bill. She buys a puzzle and a ball. How much money does she get back?', ['$1', '$9', '$2', '$4'], 'Add the two prices: $6 + $3 = $9. | Take them from the $10. | $10 − $9 = $1.', card('Toy sale', '', [['Puzzle', '$6'], ['Ball', '$3'], ['Bear', '$8']]));
  M('Lee has 3 dimes and 4 pennies. He finds 1 quarter. How much money does he have now?', ['59¢', '34¢', '8¢', '64¢'], '3 dimes are 30¢, and 4 pennies are 4¢. That is 34¢. | A quarter is 25¢. | 34 + 25 = 59¢.');

  T('data', 'DP.1.2', 'Why look at the graph and the title first? They tell you what was counted.');
  Z('Look at the graph. How many children like blue?', ['4', '6', '2', '8'], 'Find the bar for blue. | Go from the top of the bar to the number on the side. | It is 4.', bars('Colors that we like', 8, 2, [['Red', 6], ['Blue', 4], ['Pink', 2]]));
  Z('Look at the graph. Which day had the fewest visitors?', ['Monday', 'Tuesday', 'Friday', 'All are the same.'], 'Fewest means the smallest number, so look for the shortest bar. | The bar for Monday is the shortest. | So it is Monday.', bars('Visitors', 20, 5, [['Monday', 5], ['Tuesday', 10], ['Friday', 20]]));
});
