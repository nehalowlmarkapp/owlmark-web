/* Kindergarten math on five levels: first steps, questions about real things (a snack plan, a toy list) and extra hard ones.
   Very short sentences, because the text is read aloud. Written like items/g1-lv.js. All data are made up. */
window.OWL_MATH_LV('K', 'gKlv-', ({ lv }) => {
  let C, A; const told = (s, x) => x.fig && x.fig.k === 'card' && !x.say ? { ...x, say: `${x.stem || s} ${x.fig.t.replace(/[?:]$/, '')}: ${x.fig.rows.map(r => r.join(', ').replace(/[?☐⭐]/g, 'blank')).join('. ')}.` } : x; // the list is read aloud, too
  const go = v => (s, a, w, x = {}) => lv(C, v, s, a, w, A ? { ...told(s, x), align: A } : told(s, x)), Z = go(1), M = go(3), H = go(4), X = go(5);
  const T = (tp, code, note, cat = '', ccss) => { C = ccss ? [tp, 'MA.K.' + code, 'geo', note] : [tp, code, cat, note]; A = ccss ? { 'FL-BEST': 'MA.K.' + code, CCSS: ccss } : null; };
  const card = (t, rows) => ({ fig: { k: 'card', t, s: '', rows } }), coins = (...list) => ({ fig: { k: 'coins', list } }), crew = (...rows) => ({ fig: { k: 'crew', rows } });

  T('count', 'NSO.1.1', 'Why touch each thing one time? Then you count all of them, and none two times.');
  M('Each child gets 1 plate. Look at the card. How many plates do they need?', ['9', '5', '4', '10'], 'Count the girls and the boys. | Start at 5 and count on 4 more: 6, 7, 8, 9. | They need 9 plates.', card('Who is here?', [['Girls', '5'], ['Boys', '4']]));
  X('Ben has 8 blocks. He puts 2 blocks in each cup. How many cups does he need?', ['4', '2', '6', '8'], 'The first cup gets 2 blocks. | The second cup makes 4 blocks. | The third cup makes 6 blocks. | The fourth cup makes 8 blocks. So he needs 4 cups.');
  X('A cat has 4 legs. A bird has 2 legs. You see 1 cat and 3 birds. How many legs do you see?', ['10', '6', '4', '12'], 'The cat has 4 legs. | One bird: 5, 6. | Two birds: 7, 8. | Three birds: 9, 10. You see 10 legs.');
  X('There are 12 kids. Each car has room for 5 kids. How many cars do they need?', ['3', '2', '5', '12'], 'The first car takes 5 kids. | The second car makes 10 kids. | 2 kids are left. They need a car, too. | So they need 3 cars.');

  T('seq', 'NSO.2.1', 'Why say the numbers in order? Each number is 1 more than the one before.');
  Z('What number comes next? 1, 2, 3, ?', ['4', '5', '2', '6'], 'Say the numbers out loud. | After 3 comes 4.');
  Z('What number comes next? 6, 7, 8, ?', ['9', '10', '7', '5'], 'Say the numbers out loud. | After 8 comes 9.');
  Z('What number comes just before 5?', ['4', '6', '3', '1'], 'Count: 1, 2, 3, 4, 5. | You say 4 just before 5.');
  Z('What number comes next? 10, 11, 12, ?', ['13', '14', '11', '20'], 'Say the numbers out loud. | After 12 comes 13.');
  M('Look at the doors. They go up by 1. What number is on the door with the star?', ['23', '22', '25', '32'], 'Read the doors: 21, 22, then the star, then 24. | After 22 comes 23. | So the number is 23.', card('Doors', [['Door 1', '21'], ['Door 2', '22'], ['Door 3', '⭐'], ['Door 4', '24']]));
  X('Mia counts on from 7. Leo counts back from 13. They say one number at the same time, again and again. Which number do both say together?', ['10', '7', '13', '9'], 'Mia says 7, 8, 9, 10. | Leo says 13, 12, 11, 10. | Look at the same turn. | At the fourth turn both say 10.');
  X('Pam counts by tens from 10 to 60. Then she counts by ones from 60. She says 3 more numbers after 60. What is her last number?', ['63', '90', '61', '64'], 'She counts by tens: 10, 20, 30, 40, 50, 60. | Now she counts by ones. | The next numbers are 61, 62, 63. | Her last number is 63.');
  X('You count from 1 to 20. How many numbers do you say after 15?', ['5', '4', '15', '6'], 'Start after 15. | Say 16, 17, 18. | Say 19, 20. | That makes 5 numbers.');

  T('cmp', 'NSO.1.4', 'Why count both groups? Then you know which number is more.');
  M('Look at the card. Who has the most toy cars?', ['Kai', 'Ann', 'Joe', 'Sue'], 'Say the numbers in order: 6, 8, 9, 11. | The last one is the most. | Kai has 11, so Kai has the most.', card('Toy cars', [['Ann', '8'], ['Joe', '6'], ['Kai', '11'], ['Sue', '9']]));
  X('Al has 5 nuts. Bo has 2 more nuts than Al. Cy has 1 fewer nut than Bo. How many nuts does Cy have?', ['6', '7', '4', '8'], 'Al has 5 nuts. | Bo has 2 more: 6, 7. | Cy has 1 fewer than 7. | So Cy has 6 nuts.');
  X('Six kids stand in a line. Eva is fourth. The first two kids go in. Which place does Eva have now?', ['second', 'fourth', 'third', 'first'], 'Eva is fourth, so 3 kids stand in front of her. | 2 of them go in. | Now 1 kid is in front of her. | So Eva is second.');

  T('pat', 'OWN.K.pat', 'Why look for the part that comes again? It tells you what is next.', 'alg');
  H('A pattern goes: hat, shoe, shoe, hat, shoe, shoe. It goes on. What are the next two things?', ['hat, shoe', 'shoe, shoe', 'shoe, hat', 'hat, hat'], 'The part that comes again is hat, shoe, shoe. | After two shoes the part starts again. | So next are hat and shoe.');
  H('Tim jumps 1 time, then 3 times, then 5 times. The pattern goes on. How many times does he jump next?', ['7', '6', '8', '5'], 'Look at the numbers: 1, 3, 5. | Each time there are 2 more. | 5 and 2 more is 7.');
  H('Eva lines up blocks: red, blue, red, blue, red, red, blue. What did she do wrong?', ['She put two red blocks next to each other.', 'She put two blue blocks next to each other.', 'She did not start with red.', 'She did nothing wrong.'], 'The part that comes again is red, blue. | After each red comes a blue. | Look at the fifth and the sixth block. Both are red. | So she put two red blocks next to each other.');
  X('A row goes: sun, moon, sun, moon. It goes on. How many moons are in the first 10 pictures?', ['5', '4', '10', '6'], 'The part that comes again is sun, moon. | Each part has 1 moon. | 10 pictures make 5 parts. | So there are 5 moons.');
  X('Dad puts 10 apples in a bowl. Each day the kids eat 2 apples. How many apples are left after 3 days?', ['4', '6', '8', '7'], 'Start with 10 apples. | After day 1 there are 8. | After day 2 there are 6. | After day 3 there are 4.');
  X('Liz makes a pattern: star, star, heart. She makes it 3 times. How many stars does she use?', ['6', '3', '9', '2'], 'One part has 2 stars. | Two parts have 4 stars. | Three parts have 6 stars. | So she uses 6 stars.');

  T('teen', 'NSO.2.2', 'Why find the ten first? Every teen number is 1 ten and some more ones.');
  M('Eggs come in boxes of 10. Look at the card. How many eggs does Mom have?', ['14', '5', '10', '41'], 'The full box has 10 eggs. | Count on 4 more: 11, 12, 13, 14. | Mom has 14 eggs.', card('Eggs', [['Full boxes of 10', '1'], ['Single eggs', '4']]));
  X('Sam has 10 red pens and 3 blue pens. He gets 4 more blue pens. What number is that in all?', ['17', '13', '14', '7'], '10 and 3 make 13. | Count on 4 more. | 14, 15, 16, 17. | He has 17 pens.');
  X('My number is 1 ten and some ones. It has 2 more ones than 14. What is my number?', ['16', '12', '24', '15'], '14 is 1 ten and 4 ones. | 2 more ones than 4 is 6 ones. | So it is 1 ten and 6 ones. | My number is 16.');

  T('facts', 'NSO.3.1', 'Why count on? It is faster than counting from 1 again.');
  M('Look at the card. How many pets are there in all?', ['8', '5', '3', '7'], 'There are 5 dogs. | Count on 3 more for the cats: 6, 7, 8. | There are 8 pets.', card('Pets', [['Dogs', '5'], ['Cats', '3']]));
  X('Start with 4. Double it. Then take away 5. What do you get?', ['3', '8', '4', '9'], 'Double 4 means 4 + 4. | That is 8. | Now take away 5: 7, 6, 5, 4, 3. | You get 3.');
  X('Which one is 1 more than 4 + 4?', ['5 + 4', '4 + 3', '6 + 4', '2 + 6'], '4 + 4 = 8. | 1 more is 9. | 4 + 3 = 7, 6 + 4 = 10 and 2 + 6 = 8. | 5 + 4 = 9, so it is 5 + 4.');

  T('word', 'AR.1.3', 'Why act the story out? Then you see if there are more or fewer.');
  M('Look at the card. Lou wants to eat all of the fruit in 1 day. How many pieces is that?', ['7', '5', '2', '8'], 'There are 5 plums. | Count on 2 more for the pears: 6, 7. | That is 7 pieces.', card('Fruit', [['Plums', '5'], ['Pears', '2']]));
  X('Nan has 9 beads. She gives 3 to Al and 2 to Bea. Then she finds 1. How many beads does Nan have now?', ['5', '4', '6', '3'], 'Take away 3: 9 − 3 = 6. | Take away 2 more: 6 − 2 = 4. | She finds 1 bead. | 4 + 1 = 5 beads.');
  X('A bus has 3 kids. At each stop 2 more kids get on. How many kids are on the bus after 3 stops?', ['9', '5', '7', '6'], 'Start with 3 kids. | After stop 1 there are 5. | After stop 2 there are 7. | After stop 3 there are 9 kids.');

  T('ten', 'AR.1.1', 'Why learn the partners of 10? They help you to add fast.');
  M('A game needs 10 cards. Look at how many Jo has. How many more cards does she need?', ['4', '6', '5', '3'], 'Jo has 6 cards. | Count on to 10: 7, 8, 9, 10. | She needs 4 more cards.', card('Jo has', [['Red cards', '4'], ['Blue cards', '2']]));
  X('Ann has 3 shells and Bob has 5 shells. They want to have 10 shells together. How many more must they find?', ['2', '8', '3', '5'], 'Put the shells together: 3 + 5. | That is 8 shells. | Count on to 10: 9, 10. | They must find 2 more.');

  T('shapes', 'GR.1.1', 'Why count the sides? The number of sides tells you the shape.');
  M('Look at the card. Which shape is it?', ['triangle', 'square', 'circle', 'hexagon'], 'A circle has no corners. | A square has 4 corners, and a hexagon has 6. | A shape with 3 corners is a triangle.', card('What am I?', [['Corners', '3'], ['Sides', '3']]));
  X('Jay draws 2 squares. Then he draws 1 triangle. How many corners does he draw in all?', ['11', '7', '8', '12'], 'One square has 4 corners. | Two squares have 8 corners. | A triangle has 3 corners. | Count on from 8: 9, 10, 11. So it is 11.');

  T('build', 'GR.9.1', 'Why build it? When you build a shape, you see how many parts it needs.', '', 'K.G.B.5');
  M('Look at the card. Pia makes a shape with all of her sticks. Which shape can it be?', ['a square', 'a triangle', 'a circle', 'a hexagon'], 'Pia has 4 sticks. | A triangle needs 3 sticks, and a hexagon needs 6. | A square needs 4 sticks, so it can be a square.', card('Pia has', [['Sticks', '4'], ['They are', 'all the same']]));
  X('Ed has 10 sticks. He makes 2 triangles that do not touch. Then he makes a square with the rest. How many sticks does he use for the square?', ['4', '3', '6', '10'], 'One triangle needs 3 sticks. | Two triangles need 6 sticks. | Take them away: 10 − 6 = 4 sticks. | A square needs 4 sticks, so he uses 4.');
  X('Zoe makes a square with 4 small squares of the same size. Then she takes 1 small square away. How many corners does the new shape have?', ['6', '4', '3', '8'], 'Draw 2 squares on top and 2 squares under them. | Take one away at a corner. | Now the shape looks like the letter L. | Count its corners: 1, 2, 3, 4, 5, 6.');

  T('meas', 'M.1.2', 'Why start at the same line? Only then can you see which thing is longer.');
  M('Look at the card. Which thing is the longest?', ['the bat', 'the shoe', 'the pen', 'the cup'], 'Say the numbers in order: 2, 3, 5, 9. | The last one is the most cubes. | The bat is 9 cubes long.', card('How many cubes long?', [['Shoe', '5'], ['Pen', '3'], ['Bat', '9'], ['Cup', '2']]));
  X('A pen is 4 cubes long. A brush is 3 cubes longer than the pen. A string is 1 cube shorter than the brush. How long is the string?', ['6 cubes', '7 cubes', '8 cubes', '3 cubes'], 'The pen is 4 cubes long. | The brush is 3 more: 5, 6, 7. | The string is 1 less than 7. | So it is 6 cubes long.');

  T('data', 'DP.1.1', 'Why sort things? Then you can count each group.');
  M('The kids counted what they saw at the park. How many more ducks than dogs did they see?', ['3', '7', '4', '11'], 'They saw 7 ducks and 4 dogs. | Count on from 4 to 7: 5, 6, 7. | That is 3 more.', card('At the park', [['Ducks', '7'], ['Dogs', '4'], ['Cats', '1']]));
  X('10 kids voted for a snack. 4 kids like nuts. 3 kids like figs. The others like corn. Which two snacks got the same number of votes?', ['figs and corn', 'nuts and figs', 'nuts and corn', 'no two snacks'], 'Put nuts and figs together: 4 + 3 = 7 votes. | There are 10 votes in all. | Corn got 10 − 7 = 3 votes. | Figs got 3 votes, too. So it is figs and corn.');
  X('There are 6 red cars and 2 blue cars. Tia puts 2 red cars away. Then she gets 3 more blue cars. Which color has more now?', ['blue', 'red', 'Both are the same.', 'You cannot tell.'], 'Red: 6 − 2 = 4 cars. | Blue: 2 + 3 = 5 cars. | 5 is more than 4. | So there are more blue cars.');

  T('coins', 'OWN.K.coins', 'Why look at the size and the color? They help you to tell the coins apart.', 'geo');
  M('Look at the card. How many coins are in the bank?', ['8', '5', '3', '6'], 'There are 5 pennies. | Count on 3 more for the dimes: 6, 7, 8. | There are 8 coins.', card('In the bank', [['Pennies', '5'], ['Dimes', '3']]));
  H('A sticker costs 5 cents. Ida has these coins. How many more cents does she need?', ['2', '3', '5', '1'], 'Each penny is 1 cent. | Count the pennies: 1, 2, 3. | Count on to 5: 4, 5. | She needs 2 more cents.', coins('p', 'p', 'p'));
  H('Which coin is worth the same as 5 pennies?', ['a nickel', 'a dime', 'a quarter', 'a penny'], '5 pennies are 5 cents. | A dime is 10 cents, and a quarter is 25 cents. | A nickel is 5 cents, so it is a nickel.');
  H('Max has 10 pennies. He wants to trade them for one coin that is worth the same. Which coin does he get?', ['a dime', 'a nickel', 'a quarter', 'a penny'], '10 pennies are 10 cents. | A nickel is only 5 cents. | A dime is 10 cents, so he gets a dime.');
  H('Kim says, "A nickel is bigger than a dime, so it is worth more." Is she right?', ['No. A dime is worth more.', 'Yes. A nickel is worth more.', 'No. They are worth the same.', 'Yes. Big coins are always worth more.'], 'A nickel is bigger. That is true. | But a nickel is 5 cents, and a dime is 10 cents. | 10 is more than 5. | So a dime is worth more.');
  H('Look at the coins. Bo takes the two dimes away. Which coins are left?', ['1 quarter and 1 penny', '1 quarter and 1 dime', '2 pennies', '1 nickel and 1 penny'], 'Name the coins from left to right. | They are a quarter, a dime, a penny and a dime. | Take the two dimes away. | 1 quarter and 1 penny are left.', coins('q', 'd', 'p', 'd'));
  X('Lea has 1 nickel and 2 pennies. How many cents is that?', ['7', '3', '2', '12'], 'A nickel is 5 cents. | Start at 5. | Count on 2 more for the pennies: 6, 7. | That is 7 cents.', coins('n', 'p', 'p'));
  X('Raj has 2 dimes. How many pennies are worth the same?', ['20', '2', '10', '12'], 'One dime is 10 cents. | Two dimes: count by tens, 10, 20. | That is 20 cents. | One penny is 1 cent, so it is 20 pennies.', coins('d', 'd'));
  X('Mom has 9 coins. 3 are pennies and 2 are nickels. The others are dimes. How many dimes does she have?', ['4', '5', '3', '9'], 'Put the pennies and the nickels together. | 3 + 2 = 5 coins. | Take them away from all of the coins. | 9 − 5 = 4 dimes.');
  X('A toy costs 6 cents. Ann has 1 nickel. Ben has 3 pennies. Who can buy it?', ['both of them, if they put their coins together', 'Ann alone', 'Ben alone', 'no one, not even together'], 'Ann has 5 cents. That is not enough. | Ben has 3 cents. That is not enough. | Together they have 5 + 3 = 8 cents. | 8 is more than 6, so both can buy it together.');
});
