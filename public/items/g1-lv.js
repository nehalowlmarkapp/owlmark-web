/* Grade 1 math on five levels: the smallest first steps, questions about real lists and notes, and extra hard ones.
   Very short sentences, because the text is read aloud. Written like items/g2-lv.js. All data are made up. */
window.OWL_MATH_LV('1', 'g1lv-', ({ lv }) => {
  let C; const told = (s, x) => x.fig && x.fig.k === 'card' && !x.say ? { ...x, say: `${x.stem || s} ${x.fig.t.replace(/[?:]$/, '')}: ${x.fig.rows.map(r => r.join(', ').replace(/[?☐⭐]/g, 'blank')).join('. ')}.` } : x; // the list is read aloud, too
  const go = v => (s, a, w, x = {}) => lv(C, v, s, a, w, told(s, x)), Z = go(1), M = go(3), H = go(4), X = go(5), T = (tp, code, note, cat = '') => { C = [tp, code, cat, note]; };
  const card = (t, s, rows, n) => ({ fig: { k: 'card', t, s, rows, ...(n ? { n } : {}) } }), clock = (h, m) => ({ fig: { k: 'clock', h, m } }), coins = (...list) => ({ fig: { k: 'coins', list } });
  const part = (d, s) => ({ fig: { k: 'strip', d, s } }), bars = (title, max, rows) => ({ fig: { k: 'bars', title, rows, max, step: 1 } });

  T('count', 'NSO.1.1', 'Why say the numbers in order? Each number is 1 more than the one before.');
  Z('What number comes next? 15, 16, 17, ?', ['18', '19', '16', '20'], 'Each number is 1 more. | After 17 comes 18.');
  Z('What number comes just after 39?', ['40', '38', '30', '49'], 'Count on: 37, 38, 39. | The next number is 40.');
  Z('Count by tens. 10, 20, 30, ? What comes next?', ['40', '31', '50', '35'], 'Each jump is 10. | After 30 comes 40.');
  M('Look at the seats. The numbers go up by 1. One seat has lost its number. What is it?', ['109', '19', '118', '110'], 'Read the numbers: 107, 108, then a gap, then 110. | After 108 comes 109. | So the seat has the number 109.', card('Seats', '', [['Seat A', '107'], ['Seat B', '108'], ['Seat C', '?'], ['Seat D', '110']]));
  X('Joy counts by tens from 20. Kim counts by fives from 20. They both stop at 50. How many more numbers does Kim say than Joy?', ['3', '4', '7', '2'], 'Joy says 20, 30, 40, 50. That is 4 numbers. | Kim says 20, 25, 30, 35, 40, 45, 50. | That is 7 numbers. | 7 − 4 = 3 more numbers.');
  X('The doors on one side of a hall have the numbers 101, 103, 105 and so on. Which door is the sixth door?', ['111', '106', '109', '113'], 'Each number is 2 more. | The first three doors are 101, 103 and 105. | The next doors are 107 and 109. | The sixth door is 111.');

  T('pv', 'NSO.1.3', 'Why make tens? Ten ones are the same as 1 ten.');
  M('Mom buys straws. Look at the list. How many straws does she have?', 46, 'Each pack has 10 straws. | 4 packs are 40 straws. | 40 and 6 more are 46 straws.', { u: 'straws', ...card('Straws', '', [['Packs of 10', '4'], ['Single straws', '6']]) });
  X('Ned has 3 tens and 5 ones in blocks. He gets 17 more ones. How many tens can he make now, and how many ones are left?', ['5 tens and 2 ones', '3 tens and 22 ones', '4 tens and 7 ones', '5 tens and 7 ones'], 'Put the ones together: 5 + 17 = 22 ones. | 22 ones make 2 tens and 2 ones. | Now add the tens: 3 + 2 = 5 tens. | He has 5 tens and 2 ones.');
  X('A number has two digits. The tens digit is 2 more than the ones digit. Both digits together make 8. What is the number?', ['53', '35', '62', '80'], 'Find two numbers that make 8: 8 and 0, 7 and 1, 6 and 2, 5 and 3. | One must be 2 more than the other. | 5 is 2 more than 3. | The tens digit is larger, so the number is 53.');

  T('cmp', 'NSO.1.4', 'Why look at the tens first? A ten is more than all of the ones from 1 to 9.');
  M('Look at the list. Who has the most shells?', ['Fay', 'Dan', 'Eve', 'Gus'], 'Look at the tens first. | Fay and Eve have 6 tens. The others have fewer tens. | Now look at the ones: 4 is more than 1. | Fay has 64, and that is the most.', card('Our shells', '', [['Dan', '49'], ['Eve', '61'], ['Fay', '64'], ['Gus', '58']]));
  X('Use two of the cards 2, 7 and 5. Make a number that is greater than 50 and less than 70. How many different numbers can you make?', ['2', '1', '3', '6'], 'The tens card must be 5, because the number is more than 50 and less than 70. | Put 2 next to it: 52. | Put 7 next to it: 57. | So you can make 2 numbers.');
  X('Abe, Bea and Cal have stickers. Abe has 45. Bea has more than Abe, but fewer than 50. Cal has 1 fewer than Bea, and he has more than Abe. Bea does not have 47 or 48. How many does Cal have?', ['48', '49', '46', '44'], 'Bea has more than 45 and fewer than 50: 46, 47, 48 or 49. | It is not 47 and not 48. | If Bea had 46, Cal would have 45. That is not more than Abe. | So Bea has 49, and Cal has 48.');

  T('pat', 'OWN.1.pat', 'Why look for the rule? The rule tells you what comes next.', 'alg');
  Z('The beads go: red, blue, red, blue, red, ? What comes next?', ['blue', 'red', 'green', 'yellow'], 'The part that repeats is red, blue. | After red comes blue.');
  Z('What comes next? 1, 2, 3, 4, ?', ['5', '6', '4', '10'], 'Each number is 1 more. | After 4 comes 5.');
  Z('Clap, clap, stomp, clap, clap, ? What comes next?', ['stomp', 'clap', 'jump', 'sit'], 'Say it out loud. The part that repeats has 3 moves. | It is clap, clap, stomp. | After two claps comes a stomp.');
  M('Look at the chart. The pattern goes on. How many cups are on the table on Friday?', ['10', '8', '9', '12'], 'Look at the numbers: 4, 6, 8. | Each day there are 2 more cups. | Friday has 8 + 2 = 10 cups.', card('Cups on the table', '', [['Tuesday', '4'], ['Wednesday', '6'], ['Thursday', '8'], ['Friday', '?']]));
  H('Ty wants a pattern with the rule "add 4". He writes 2, 6, 10, 15. Which number is wrong, and what must it be?', ['15 is wrong. It must be 14.', '10 is wrong. It must be 9.', '6 is wrong. It must be 5.', '15 is wrong. It must be 16.'], 'Test each jump. | 2 + 4 = 6, and 6 + 4 = 10. Both are right. | 10 + 4 = 14, not 15. | So 15 is wrong. It must be 14.');
  H('The shapes go: star, star, moon, star, star, moon. It goes on. Which shape is the 10th shape?', ['star', 'moon', 'sun', 'heart'], 'The part that repeats has 3 shapes: star, star, moon. | 3 parts are 9 shapes. | The 10th shape starts a new part. | It is a star.');
  X('Pam puts blocks in rows. The first row has 2 blocks, the second has 4 and the third has 6. It goes on like this. How many blocks does she need for 4 rows in all?', ['20', '8', '12', '18'], 'Each row has 2 more blocks. | The fourth row has 8 blocks. | Add the rows: 2 + 4 = 6, and 6 + 6 = 12. | 12 + 8 = 20 blocks.');
  X('A frog starts at 20 and jumps back 3 each time. A bug starts at 0 and jumps ahead 2 each time. They jump at the same time. Where do they land on the same number?', ['8', '10', '12', '6'], 'The frog lands on 17, 14, 11, 8. | The bug lands on 2, 4, 6, 8. | Look at the same jump in both lists. | After 4 jumps both are on 8.');

  T('facts', 'NSO.2.2', 'Why know facts by heart? They help you to work fast.');
  M('Look at the farm note. How many animals are in the barn now?', 11, 'At first there are 9 + 6 = 15 animals. | 4 animals go out. | 15 − 4 = 11 animals.', { u: 'animals', ...card('Barn', '', [['Cows', '9'], ['Pigs', '6'], ['Went out', '4']]) });
  X('Take two of the cards 3, 6, 8 and 9. Add them. Your answer must be more than 11 and less than 14. Which two cards do you take?', ['3 and 9', '3 and 8', '6 and 8', '6 and 9'], 'The answer must be 12 or 13. | 3 + 8 = 11. That is not enough. | 6 + 8 = 14, and 6 + 9 = 15. Both are too much. | 3 + 9 = 12, so you take 3 and 9.');
  X('Bo has some nuts. He eats 5. Then he finds 8. Then he eats 4. Now he has 10. How many nuts did he have first?', ['11', '7', '19', '10'], 'Go back from the end. Put the last 4 back: 10 + 4 = 14. | Take the 8 away that he found: 14 − 8 = 6. | Put the first 5 back. | 6 + 5 = 11 nuts.');
  X('Two numbers make 14. One is 4 more than the other. What is the larger number?', ['9', '5', '10', '7'], 'Look for two numbers that make 14: 7 and 7, 8 and 6, 9 and 5. | 8 is only 2 more than 6. | 9 is 4 more than 5. | So the larger number is 9.');

  T('more', 'NSO.2.3', 'Why do the ones stay the same? You only add or take away one ten.');
  M('Look at the jar note. How many beans are in the jar at the end?', ['64', '54', '74', '55'], 'Start with 54. | 10 more: 54 + 10 = 64. 10 more: 74. | 10 less: 74 − 10 = 64 beans.', card('Bean jar', '', [['At the start', '54'], ['Put in', '10, and then 10 more'], ['Taken out', '10']]));
  X('Meg is on 35. She wants to get to 72. She can jump 10 or step 1, ahead or back. What is the fewest number of moves?', ['7', '10', '37', '5'], 'Jump by tens first: 45, 55, 65, 75. | 75 is too far, but it is close: that is 4 jumps. | From 75 step back 3 times: 74, 73, 72. | 4 + 3 = 7 moves.');
  X('A number is 10 more than 27. Another number is 10 less than 67. How far apart are the two numbers?', ['20', '40', '10', '30'], '10 more than 27 is 37. | 10 less than 67 is 57. | Go from 37 to 57 by tens: 47, 57. | That is 2 tens, so they are 20 apart.');

  T('addsub2', 'NSO.2.4', 'Why add tens to tens and ones to ones? They have a different size.');
  M('Look at the list. How many balls does the school have in all?', 47, 'Add the two kinds of balls. | Tens: 20 + 20 = 40. | Ones: 4 + 3 = 7. | 40 + 7 = 47 balls.', { u: 'balls', ...card('Gym', '', [['Small balls', '24'], ['Large balls', '23'], ['Ropes', '9']]) });
  X('A bus has 50 seats. 30 kids and 8 grown-ups get on. Then 6 more kids come. How many seats are still free?', ['6', '12', '20', '44'], 'Add the people: 30 + 8 = 38. | 6 more: 38 + 6 = 44. | Now find the free seats: 50 − 44. | That is 6 seats.');
  X('Ivy has 26 cards. Jon has 20 more than Ivy. Jon gives 5 cards away. How many cards does Jon have now?', ['41', '46', '51', '21'], 'Jon has 20 more than Ivy. | 26 + 20 = 46 cards. | He gives 5 away: 46 − 5. | Now he has 41 cards.');

  T('three', 'AR.1.1', 'Why look for a ten? Adding to ten is easy.');
  Z('What is 1 + 1 + 1?', ['3', '2', '1', '4'], 'Add the first two: 1 + 1 = 2. | 2 + 1 = 3.');
  Z('What is 2 + 3 + 1?', ['6', '5', '4', '7'], 'Add the first two: 2 + 3 = 5. | 5 + 1 = 6.');
  Z('What is 5 + 5 + 2?', ['12', '10', '7', '13'], '5 + 5 = 10. | 10 + 2 = 12.');
  Z('Al has 2 cats, 2 dogs and 1 fish. How many pets does he have?', ['5', '4', '3', '6'], 'Add the cats and the dogs: 2 + 2 = 4. | 4 + 1 = 5 pets.');
  Z('What is 4 + 0 + 3?', ['7', '4', '3', '8'], 'Adding 0 changes nothing: 4 + 0 = 4. | 4 + 3 = 7.');
  M('Look at the list. How many pieces of fruit are in the bag?', 18, 'Look for a ten first: 7 + 3 = 10. | Now add the 8. | 10 + 8 = 18 pieces of fruit.', { u: 'pieces of fruit', ...card('Fruit bag', '', [['Plums', '7'], ['Pears', '8'], ['Bananas', '3']]) });
  X('Three boxes have 15 toys in all. Box A has 4 toys. Box B has 2 more than Box A. How many toys are in Box C?', ['5', '9', '6', '11'], 'Box B has 4 + 2 = 6 toys. | Box A and Box B have 4 + 6 = 10 toys. | All three boxes have 15 toys. | 15 − 10 = 5 toys are in Box C.');
  X('Three numbers that are the same make 12. You take one of them away and put a 7 there. What do you get now?', ['15', '19', '11', '12'], 'Find the number: 4 + 4 + 4 = 12. | Take one 4 away. | 4 + 4 = 8 are left. | 8 + 7 = 15.');

  T('word', 'AR.1.2', 'Why tell the story in your own words? Then you see what you must find.');
  M('Look at the book list. How many more books must Zoe read to get to 20?', 6, 'Add what she has read: 8 + 6 = 14 books. | From 14 to 20. | 20 − 14 = 6 more books.', { u: 'books', ...card('Zoe reads', '', [['In June', '8 books'], ['In July', '6 books'], ['Her goal', '20 books']]) });
  X('Ann has 12 pens and Ben has 6. Ann gives Ben some pens. Now both have the same number. How many pens did she give him?', ['3', '6', '9', '2'], 'Put all of the pens together: 12 + 6 = 18. | Both have the same now: 9 and 9. | Ann had 12, and now she has 9. | 12 − 9 = 3 pens.');

  T('eq', 'AR.2.3', 'Why must both sides be the same? The equal sign tells you that.');
  Z('What number goes in the box? 2 + ☐ = 5', ['3', '7', '2', '5'], 'Count on from 2 to 5: 3, 4, 5. | That is 3 more, so the number is 3.');
  Z('What number goes in the box? ☐ + 1 = 6', ['5', '7', '6', '4'], 'What number is just before 6? | 5 + 1 = 6, so it is 5.');
  Z('What number goes in the box? 4 = ☐', ['4', '5', '3', '0'], 'Both sides must be the same. | So the number is 4.');
  Z('Which one is the same as 3 + 3?', ['6', '33', '5', '9'], 'Count on from 3: 4, 5, 6. | 3 + 3 = 6.');
  Z('What number goes in the box? 7 − ☐ = 7', ['0', '7', '1', '14'], 'Nothing changes. | You take away nothing, so it is 0.');
  M('Both bags must have the same number of toys. Look at the card. What number goes in the box?', ['4', '6', '10', '14'], 'Bag A has 6 + 5 = 11 toys. | Bag B must have 11 toys, too. | 7 + 4 = 11, so the number is 4.', card('Two bags', '', [['Bag A', '6 cars and 5 balls'], ['Bag B', '7 cars and ☐ balls']]));
  X('The heart is the same number each time. ❤️ + ❤️ + ❤️ = 9 + ❤️ + 1. What is the heart?', ['5', '10', '3', '9'], 'Take one heart away from both sides. | Now it is ❤️ + ❤️ = 9 + 1. | That is 10. | 5 + 5 = 10, so the heart is 5.');
  X('What number makes this true? 15 − 7 = 4 + ☐ + 1', ['3', '4', '8', '5'], 'Work out the first side: 15 − 7 = 8. | The other side must be 8, too. | 4 + 1 = 5 is there. | 5 + 3 = 8, so the number is 3.');

  T('frac', 'FR.1.1', 'Why must the parts be equal? Only equal parts are halves or fourths.');
  M('Look at the note. Who has a part that is NOT a half?', ['Cy', 'Ann', 'Bo', 'Dee'], 'A half is 1 of 2 equal parts. | Ann, Bo and Dee each have 1 of 2 equal parts. | Cy has 1 of 4 equal parts. That is a fourth. So it is Cy.', card('Who has what?', '', [['Ann', '1 of 2 equal parts'], ['Bo', '1 of 2 equal parts'], ['Cy', '1 of 4 equal parts'], ['Dee', '1 of 2 equal parts']]));
  X('Two pies have the same size. Each pie is cut into fourths. 5 kids each eat 1 fourth. How many fourths are left?', ['3', '1', '5', '8'], 'One pie has 4 fourths. | Two pies have 4 + 4 = 8 fourths. | 5 kids eat 5 fourths. | 8 − 5 = 3 fourths are left.');
  X('Sam cuts a ribbon in half. Then he cuts one of the halves in half. He gives the smallest pieces away. What part of the ribbon does he have left?', ['1 half', '1 fourth', '3 fourths', 'nothing'], 'After the first cut there are 2 halves. | He cuts one half into 2 pieces. These are fourths. | He gives both small pieces away. | He still has the other half, so it is 1 half.');

  T('time', 'M.2.1', 'Why look at both hands? The short hand tells the hour, and the long hand tells the minutes.');
  Z('Nan goes to bed. What time is it on this clock?', ['8:00', '12:00', '8:30', '7:00'], 'The long hand is on the 12. It is a full hour. | The short hand is on the 8, so it is 8:00.', clock(8, 0));
  Z('Which hand of the clock tells the hour?', ['the short hand', 'the long hand', 'both hands', 'no hand'], 'The long hand moves fast. It tells the minutes. | The short hand moves slowly. It tells the hour.');
  Z('It is 5:00. Where is the long hand?', ['on the 12', 'on the 5', 'on the 6', 'on the 1'], 'It is a full hour. | At each full hour the long hand is on the 12.');
  M('Look at the plan. The clock shows the time now. What do the kids do next?', ['play', 'read', 'eat', 'sing'], 'Read the clock: it is 10:00. | Look for the first thing after 10:00. | The kids play at 10:30.', { ...clock(10, 0), stem: 'The kids read at 9:00. They play at 10:30. They eat at 12:00. They sing at 1:00. The clock shows the time now. What do they do next?' });
  X('A game starts at 2:30. The first part is 1 hour long. Then there is a break of half an hour. When does the second part start?', ['4:00', '3:30', '4:30', '3:00'], 'The game starts at 2:30. | 1 hour later it is 3:30. | The break is half an hour. | Half an hour after 3:30 it is 4:00.');
  X('Leo gets home at 5:00. The ride home was half an hour. Before that he was at the zoo for 2 hours. When did he get to the zoo?', ['2:30', '3:00', '3:30', '2:00'], 'Go back from 5:00. | Half an hour before 5:00 is 4:30. That is when he left the zoo. | He was there for 2 hours. | 2 hours before 4:30 is 2:30.');

  T('money', 'M.2.3', 'Why count the coins that are worth the most first? Then it is easier to count on.');
  M('A pen is 12¢. A cap is 17¢. A star is 21¢. A bell is 30¢. Look at the coins. Which thing costs just as much as the coins are worth?', ['the star', 'the pen', 'the cap', 'the bell'], 'Count the dimes first: 10¢, 20¢. | Add the penny: 21¢. | The star costs 21¢, so it is the star.', coins('d', 'd', 'p'));
  X('Kim has 2 dimes and 1 nickel. She buys two pencils. Each pencil is 11¢. How much money does she have left?', ['3¢', '14¢', '22¢', '4¢'], 'Her coins are 10 + 10 + 5 = 25¢. | Two pencils are 11 + 11 = 22¢. | Take that away: 25 − 22. | She has 3¢ left.');

  T('len', 'M.1.2', 'Why start at the same line? You can only compare things that start at the same place.');
  M('Look at the list. How much longer is the bat than the ball glove?', ['5 cubes', '7 cubes', '19 cubes', '12 cubes'], 'The bat is 12 cubes long, and the glove is 7 cubes long. | Take the smaller number away. | 12 − 7 = 5 cubes.', card('How long is it?', '', [['Bat', '12 cubes'], ['Glove', '7 cubes'], ['Shoe', '6 cubes']]));
  X('A worm is 4 inches long. A snake is 3 inches longer than the worm. A rope is as long as the worm and the snake together. How long is the rope?', ['11 inches', '7 inches', '10 inches', '12 inches'], 'The snake is 4 + 3 = 7 inches long. | The rope is as long as both. | Add the worm and the snake: 4 + 7. | The rope is 11 inches long.');
  X('Four kids stand in a line from short to tall. Ed is taller than Flo. Gil is taller than Ed. Hal is shorter than Flo. Who is second in the line?', ['Flo', 'Ed', 'Hal', 'Gil'], 'Ed is taller than Flo: Flo, Ed. | Gil is taller than Ed: Flo, Ed, Gil. | Hal is shorter than Flo: Hal, Flo, Ed, Gil. | The second one is Flo.');

  T('shapes', 'GR.1.1', 'Why count sides and corners? They tell you what the shape is.');
  M('Look at the clues. What shape is it?', ['triangle', 'square', 'circle', 'hexagon'], 'A circle has no corners. | A square has 4 corners, and a hexagon has 6. | 3 straight sides and 3 corners make a triangle.', card('Shape clues', '', [['Straight sides', '3'], ['Corners', '3'], ['Color', 'red']]));
  X('Uma has 15 sticks. She makes 1 square and 2 triangles. No stick is shared. Can she make one more triangle?', ['Yes, and 2 sticks are left.', 'Yes, and no stick is left.', 'No, she has only 2 sticks.', 'No, she has no sticks.'], 'The square needs 4 sticks. | Two triangles need 3 + 3 = 6 sticks. | 15 − 4 − 6 = 5 sticks are left. | One more triangle needs 3 sticks. Then 2 sticks are left, so it is yes.');
  X('Three shapes have 12 corners in all. One is a triangle. One is a square. What is the third shape?', ['a shape with 5 corners', 'a hexagon', 'a triangle', 'a square'], 'The triangle has 3 corners. | The square has 4 corners. | 3 + 4 = 7 corners. | 12 − 7 = 5, so it is a shape with 5 corners.');

  T('data', 'DP.1.2', 'Why read the title? It tells you what was counted.');
  Z('Look at the graph. Which pet has the tallest bar?', ['dog', 'cat', 'fish', 'All are the same.'], 'Look at the top of each bar. | The bar for dog is the tallest.', bars('Pets', 6, [['Dog', 6], ['Cat', 4], ['Fish', 2]]));
  Z('Look at the graph. How many kids like plums?', ['3', '5', '4', '2'], 'Find the bar for plums. | Go from its top to the number on the side. It is 3.', bars('Fruit that we like', 6, [['Apples', 5], ['Plums', 3], ['Pears', 4]]));
  Z('Look at the graph. Which toy has the shortest bar?', ['kite', 'ball', 'car', 'All are the same.'], 'Look for the bar that ends first. | It is the bar for kite.', bars('Toys', 6, [['Ball', 5], ['Kite', 1], ['Car', 4]]));
  Z('Look at the graph. How many days had rain?', ['2', '5', '7', '3'], 'Find the bar for rain. | Its top is at the 2.', bars('Our week', 6, [['Sun', 5], ['Rain', 2]]));
  M('Look at the graph. The class wants 15 cans in all. How many more cans do they need?', 4, 'Read the bars: 5, 4 and 2. | Add them: 5 + 4 + 2 = 11 cans. | 15 − 11 = 4 more cans.', { u: 'cans', ...bars('Cans that we have', 6, [['Beans', 5], ['Corn', 4], ['Peas', 2]]) });
  X('The graph shows how kids get to school. Every kid voted. 2 kids who walk today will take the bus from now on. Then how many more kids take the bus than walk?', ['5', '1', '3', '7'], 'Read the bars: bus 6 and walk 5. | 2 kids change: the bus has 6 + 2 = 8 kids. | Now 5 − 2 = 3 kids walk. | 8 − 3 = 5 more kids take the bus.', bars('How we get to school', 7, [['Bus', 6], ['Walk', 5], ['Car', 4]]));
  X('16 kids voted for a game. The graph shows tag and chess. The others voted for ball. How many more kids voted for ball than for chess?', ['4', '7', '9', '3'], 'Read the bars: tag 6 and chess 3. | 6 + 3 = 9 kids. | 16 − 9 = 7 kids voted for ball. | 7 − 3 = 4 more kids.', bars('Games', 7, [['Tag', 6], ['Chess', 3]]));

  T('facts', 'NSO.2.2', 'Why know facts by heart? They help you to work fast.');
  M('Look at the game score. How many points does Ty have in all?', 16, 'Ty got points two times: 9 and 7. | Make a ten first: 9 + 1 = 10. | 10 + 6 = 16 points.', { u: 'points', ...card('Ty', '', [['Round 1', '9 points'], ['Round 2', '7 points']]) });
  M('Ava knows that 7 + 7 = 14. Which fact can she find by adding just 1 more?', ['7 + 8', '7 + 9', '6 + 7', '8 + 8'], '7 + 7 = 14. | One more is 15. | 7 + 8 = 15, so it is 7 + 8.');

  T('more', 'NSO.2.3', 'Why do the ones stay the same? You only add or take away one ten.');
  Z('What number is 10 more than 20?', ['30', '21', '10', '40'], '20 is 2 tens. | One more ten makes 3 tens. | That is 30.');

  T('three', 'AR.1.1', 'Why look for a ten? Adding to ten is easy.');
  M('Look at the list. Jay buys one of each thing. How much does he pay?', ['$14', '$10', '$9', '$15'], 'Look for a ten: 5 + 5 = 10. | Add the 4. | 10 + 4 = 14, so he pays $14.', card('Snack shop', '', [['Juice', '$5'], ['Corn', '$5'], ['Nuts', '$4']]));
  M('Lea has 6 red cars, 2 blue cars and 4 green cars. She wants to add them fast. Which two should she add first?', ['6 and 4, because they make 10', '6 and 2, because they come first', '2 and 4, because they are small', '2 and 2, because they are the same'], 'Look for two numbers that make 10. | 6 + 4 = 10. | Then she adds 2 and gets 12. So she adds 6 and 4 first.');

  T('word', 'AR.1.2', 'Why tell the story in your own words? Then you see what you must find.');
  M('Look at the note. Ben wants to give 1 cookie to each of his 14 friends. How many more cookies does he need?', 5, 'Ben has 9 cookies, and he needs 14. | Go from 9 to 14. | 14 − 9 = 5 more cookies.', { u: 'cookies', ...card('In the kitchen', '', [['Cookies', '9'], ['Apples', '3']]) });

  T('eq', 'AR.2.3', 'Why must both sides be the same? The equal sign tells you that.');
  M('Pip writes 8 + 2 = 10 + 3 = 13. The teacher says that one equal sign is wrong. Why?', ['8 + 2 is not the same as 10 + 3.', '10 + 3 is not the same as 13.', '8 + 2 is not the same as 10.', 'You can not use the number 13.'], 'Work out each part: 8 + 2 = 10. | 10 + 3 = 13. | 10 and 13 are not the same. | So 8 + 2 is not the same as 10 + 3.');
  M('What number makes this true? 9 + 3 = ☐ + 2', ['10', '12', '14', '4'], 'Work out the first side: 9 + 3 = 12. | The other side must be 12, too. | 10 + 2 = 12, so the number is 10.');

  T('frac', 'FR.1.1', 'Why must the parts be equal? Only equal parts are halves or fourths.');
  Z('Look at the picture. How many parts does the bar have?', ['4', '2', '1', '3'], 'Count the parts from left to right: 1, 2, 3, 4. | The bar has 4 parts.', part(4, 1));

  T('money', 'M.2.3', 'Why count the coins that are worth the most first? Then it is easier to count on.');
  M('Zoe has these coins. She finds one more dime. How much money does she have now?', ['26¢', '16¢', '17¢', '36¢'], 'Count her coins: 10¢, 15¢, 16¢. | A dime is 10¢ more. | 16 + 10 = 26¢.', coins('d', 'n', 'p'));
  M('Look at the prices. Sam has 2 dimes. What can he buy so that he gets 2¢ back?', ['the ball', 'the car', 'the top', 'the bear'], '2 dimes are 20¢. | He gets 2¢ back, so he pays 20 − 2 = 18¢. | The ball costs 18¢.', card('Toy box', '', [['Car', '15¢'], ['Ball', '18¢'], ['Top', '12¢'], ['Bear', '25¢']]));

  T('more', 'NSO.2.3', 'Why do the ones stay the same? You only add or take away one ten.');
  Z('Ann has 10 stamps. Dad gives her 10 more. How many stamps does she have?', ['20', '11', '10', '100'], '10 is 1 ten. | One more ten makes 2 tens. | That is 20 stamps.');
  Z('A jar has 40 beans. You take 10 beans out. How many beans are in the jar?', ['30', '39', '50', '10'], '40 is 4 tens. | Take 1 ten away: 3 tens are left. | That is 30 beans.');
});
