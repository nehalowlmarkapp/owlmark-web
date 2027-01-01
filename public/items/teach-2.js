/* Grade 2 math lessons in three short pages (the idea, watch me, your turn), written the way an experienced teacher explains (Nehal, 2026-12-31).
   Loaded after teach-3.js. The text is read aloud: short sentences. Changed text needs new clips. Holds no questions. */
{
const L = window.OWL_LESSONS['2'];
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-2: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-2: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });

T('pv', {
  emoji: '📦', title: 'Hundreds, tens and ones', re: 'which number is .*(hundred|thousand)|word form|expanded|blocks|what number do|boxes|digit|value|mistake|writes',
  about: 'A three-digit number has hundreds, tens and ones. The place of a digit tells what it is worth. A 0 holds an empty place.',
  hook: 'You have a big jar of craft sticks. You want to count them. One, two, three … that takes forever! So you tie 10 sticks together. Then you put 10 bundles in a box. That is 100 sticks. Now you count the boxes, the bundles and the single sticks. That is fast!',
  pic: null, ask: 'How many sticks are there?', fig: { k: 'blocks', h: 3, t: 2, o: 5 }, cap: 'A big square is a box of 100 sticks. A long block is a bundle of 10. A small block is 1 stick.',
  bridge: 'You counted sticks in boxes and bundles. Now count pencils. This time, one place is empty.',
  steps: ['Count the big squares. 3 hundreds is 300.', 'Count the long blocks. 2 tens is 20.', 'Count the small blocks. There are 5 ones.', 'Put them together: 300 + 20 + 5 = 325.'],
  ans: 'There are 325 sticks.',
  watch: [
    w('an empty place', 'A school gets 4 boxes of 100 pencils and 7 single pencils. How many pencils is that?', '4 boxes is 4 hundreds. Write a 4 first. | There are no packs of ten. Write a 0 in the tens place. | There are 7 ones. Write a 7 at the end.', 'The school gets 407 pencils.', 'Do not write 47. The 0 keeps the tens place open.'),
    w('take a number apart', 'Mia has 563 stickers. What is each digit worth?', 'The 5 is in the hundreds place. It is worth 500. | The 6 is in the tens place. It is worth 60. | The 3 is in the ones place. It is worth 3.', '563 is 500 + 60 + 3.', 'Do not say that the 6 is worth 6. It is 6 tens.')],
  turn: [
    { q: 'A shop has 6 boxes of 100 balloons and 2 packs of 10 balloons. How many balloons is that?', a: '620', why: 'Step 1: 6 boxes is 600.\nStep 2: 2 packs is 20.\nStep 3: There are no single balloons. 600 + 20 = 620.', wrong: [['602', 'The 2 is for packs of 10. Put it in the tens place.'], ['62', 'A box has 100 balloons. So 6 boxes is 600.'], ['8', 'You added 6 and 2. Look at how many are in each box and in each pack.']] },
    { q: 'Which one is the same as 718?', a: '700 + 10 + 8', why: 'Step 1: The 7 is 7 hundreds: 700.\nStep 2: The 1 is 1 ten: 10.\nStep 3: The 8 is 8 ones: 8.', wrong: [['70 + 10 + 8', 'The 7 is in the hundreds place. It is worth more than 70.'], ['700 + 80 + 1', 'The 1 is in the tens place, and the 8 is in the ones place.'], ['7 + 1 + 8', 'These are only the digits. Say what each one is worth.']] }],
  lead: 'You know the three places. But what if you have more than 9 tens? Then you trade!', tip: 'Say it from left to right: hundreds, tens, ones.' }, {
  emoji: '🪙', title: 'Trade 10 for 1', re: 'tens|trade|same as|another way|packs of 10',
  about: '10 ones make 1 ten, and 10 tens make 1 hundred. So 12 tens is the same as 1 hundred and 2 tens.',
  hook: 'You have 10 pennies. You can trade them for 1 dime. You still have the same money! Blocks work like this, too. You can trade 10 ones for 1 ten. And you can trade 10 tens for 1 hundred.',
  pic: null, ask: 'Sam has these blocks. Which number does he have?', fig: { k: 'blocks', h: 2, t: 12, o: 4 }, cap: 'Count the long blocks. There are 12 tens.',
  bridge: 'Sam traded tens. The baker in the next example has too many single cookies, so she trades ones.',
  steps: ['Trade 10 of the 12 tens for 1 hundred. Now 2 tens are left.', 'There were 2 hundreds. With the new one, there are 3.', 'Sam has 3 hundreds, 2 tens and 4 ones.'],
  ans: 'Sam has 324.',
  watch: [
    w('trade ones for a ten', 'A baker has 2 boxes of 100 cookies, 5 bags of 10 cookies and 16 single cookies. How many cookies does she have?', '16 ones is 1 ten and 6 ones. | 5 tens and 1 more ten is 6 tens. | Now there are 2 hundreds, 6 tens and 6 ones.', 'The baker has 266 cookies.', 'Do not write 2516. There is room for only one digit in each place.'),
    w('how many tens?', 'A shop has 340 pencils. It puts them in packs of 10. How many packs is that?', 'Each hundred is 10 tens. So 3 hundreds is 30 tens. | 40 is 4 more tens. | 30 + 4 = 34.', 'That is 34 packs.', 'Do not say 4. The hundreds are made of tens, too.')],
  turn: [
    { q: 'Which number is the same as 4 hundreds, 13 tens and 2 ones?', a: '532', why: 'Step 1: 13 tens is 1 hundred and 3 tens.\nStep 2: 4 hundreds and 1 more hundred is 5 hundreds.\nStep 3: 5 hundreds, 3 tens and 2 ones is 532.', wrong: [['432', 'You did not add the new hundred that you got from the tens.'], ['4132', 'There is room for only one digit in each place. Trade 10 of the tens.'], ['552', '13 tens is 1 hundred and 3 tens, not 5 tens.']] },
    { q: 'How many tens are in 280?', a: '28', why: 'Step 1: 2 hundreds is 20 tens.\nStep 2: 80 is 8 tens.\nStep 3: 20 + 8 = 28 tens.', wrong: [['8', 'That is only the digit in the tens place. The hundreds are made of tens, too.'], ['2', 'That is how many hundreds there are.'], ['80', 'You do not need the ones. Count by tens up to 280.']] }],
  tip: 'Ten of a kind? Trade them for one of the next kind!' });

T('cmp', {
  emoji: '🏆', title: 'Which number is greater?', re: 'greater|less|least|greatest|order|between|sign|most|fewest|compar|closest',
  about: 'To compare two numbers, look at the hundreds first. If they are the same, look at the tens, and then at the ones.',
  hook: 'Ben and Ana play a game. Ben has 398 points, and Ana has 412 points. Ben says, “I have a 9 and an 8. So I win!” Is he right? No! Look at the hundreds first. Ana has 4 hundreds, and Ben has only 3. Ana wins.',
  pic: null, ask: 'Which park has the most trees?', fig: { k: 'tbl', h: ['Park', 'Trees'], rows: [['Hill Park', '472'], ['Lake Park', '427'], ['Oak Park', '389']] }, cap: 'Three parks and their trees.',
  bridge: 'You found the greatest number. Now show with a sign which of two numbers is greater.',
  steps: ['Look at the hundreds: 4, 4 and 3. So Oak Park does not have the most.', 'Hill Park and Lake Park both have 4 hundreds. Look at the tens: 7 and 2.', '7 tens is more than 2 tens. So 472 is more than 427.'],
  ans: 'Hill Park has the most trees. It has 472, and Lake Park has 427.',
  watch: [
    w('use a sign', 'Which sign goes in the box? 605 ☐ 650', 'Both numbers have 6 hundreds. | Look at the tens: 0 tens and 5 tens. | 605 is less. The sign for “less than” is <.', '605 < 650. You say, “605 is less than 650.”', 'Do not look only at the digits. The same digits can be in other places.'),
    w('put numbers in order', 'Three books have 215, 98 and 251 pages. Put the numbers in order. Start with the least.', '98 has no hundreds. So it is the least. | 215 and 251 both have 2 hundreds. Look at the tens: 1 and 5. | 1 ten is less than 5 tens, so 215 comes next.', 'The order is 98, 215, 251.', 'Do not think that 98 is large because of the 9. It has only 9 tens.')],
  turn: [
    { q: 'Which sign goes in the box? 743 ☐ 734', a: '>', why: 'Step 1: Both numbers have 7 hundreds.\nStep 2: Look at the tens: 4 tens and 3 tens.\nStep 3: 743 is greater, so the sign is >.', wrong: [['<', 'This sign says that 743 is less. Look at the tens again.'], ['=', 'The digits are the same, but they are not in the same places.'], ['+', 'This is the sign for adding. You want to compare.']] },
    { q: 'Which list goes from least to greatest?', a: '87, 306, 360', why: 'Step 1: 87 has no hundreds, so it comes first.\nStep 2: 306 and 360 both have 3 hundreds. Look at the tens: 0 and 6.\nStep 3: 306 is less than 360.', wrong: [['306, 360, 87', '87 has no hundreds. It must come first.'], ['360, 306, 87', 'This list goes from greatest to least.'], ['87, 360, 306', 'Look at the tens of 360 and 306.']] }],
  lead: 'You can compare numbers now. Next, find out which ten is the closest.', tip: 'Start on the left. Stop when the digits are not the same.' }, {
  emoji: '🎯', title: 'Round to the nearest ten', re: 'round|nearest|about|close',
  about: 'To round to the nearest ten means to find the ten that is closest. If the number is right in the middle, go up.',
  hook: 'Dad asks, “How many kids were at the party?” There were 28. You can say, “About 30.” That is easy to say. 30 is the ten that is closest to 28. When you find the closest ten, you round the number.',
  pic: null, ask: 'A jar has 63 beans. What is 63 to the nearest ten?', fig: { k: 'rline', from: 60, to: 70, pt: 63 }, cap: 'The line goes from 60 to 70. The dot is at 63.',
  bridge: '63 is closer to one of the tens. But what if a number is right in the middle?',
  steps: ['63 is between 60 and 70.', 'It is 3 steps from 60, and it is 7 steps from 70.', '3 steps is less, so 60 is closer.'],
  ans: '63 rounds to 60. There are about 60 beans.',
  watch: [
    w('right in the middle', 'A hat costs $45. What is 45 to the nearest ten?', '45 is between 40 and 50. | It is 5 steps from 40 and 5 steps from 50. | In the middle, the rule says: go up.', '45 rounds to 50. The hat costs about $50.', 'Do not go down from the middle. A number that ends in 5 goes up.'),
    w('a number with hundreds', 'A school has 376 students. What is 376 to the nearest ten?', '376 is between 370 and 380. | It is 6 steps from 370, and it is 4 steps from 380. | 380 is closer.', 'The school has about 380 students.', 'Do not say 400. That is the nearest hundred.')],
  turn: [
    { q: 'What is 25 to the nearest ten?', a: '30', why: 'Step 1: 25 is between 20 and 30.\nStep 2: It is right in the middle.\nStep 3: In the middle, go up. 25 rounds to 30.', wrong: [['20', 'A number in the middle goes up, not down.'], ['25', '25 is not a ten. A ten ends in 0.'], ['50', 'Look for the tens on both sides of 25.']] },
    { q: 'A shop sells 234 pies. What is 234 to the nearest ten?', a: '230', why: 'Step 1: 234 is between 230 and 240.\nStep 2: It is 4 steps from 230, and it is 6 steps from 240.\nStep 3: 230 is closer.', wrong: [['240', '240 is 6 steps away. The other ten is closer.'], ['200', 'That is the nearest hundred. Find the nearest ten.'], ['235', '235 is not a ten. A ten ends in 0.']] }],
  tip: 'Look at the ones. 0 to 4 goes down. 5 to 9 goes up.' });

T('facts', {
  emoji: '🍎', title: 'Add: make a ten', re: '\\+|in all|together|add|more|double|ten',
  about: 'To add 9 + 6, take 1 from the 6 and make a ten: 10 + 5 = 15. Tens are easy to add.',
  hook: 'You have 9 red apples and 6 green apples. It is slow to count all of them. Here is a trick! Move 1 green apple to the red ones. Now you have 10 and 5. That is easy: 15.',
  pic: null, ask: '8 ducks swim on a pond. 5 more ducks come. How many ducks are there now?', fig: { k: 'ten', a: 8, b: 5, two: 1 }, cap: 'One dot is one duck. The first frame has 2 empty boxes.',
  bridge: 'You made a ten with the ducks. There is one more trick: use a double that you know.',
  steps: ['8 needs 2 more to make 10. Fill the 2 empty boxes.', 'Take the 2 from the 5. Now 3 are left.', '10 + 3 = 13.'],
  ans: 'There are 13 ducks now.',
  watch: [
    w('use a double', 'Tia has 7 shells. Ben has 8 shells. How many shells do they have in all?', 'You know the double: 7 + 7 = 14. | 8 is 1 more than 7. So the answer is 1 more than 14.', 'They have 15 shells in all.', 'Do not stop at 14. You still need 1 more.'),
    w('three numbers', 'Add 4 + 9 + 6.', 'Look for two numbers that make 10. 4 + 6 = 10. | Now add the 9: 10 + 9 = 19.', '4 + 9 + 6 = 19.', 'Do not forget the third number.')],
  turn: [
    { q: '9 + 4 = ?', a: '13', why: 'Step 1: 9 needs 1 more to make 10.\nStep 2: Take the 1 from the 4. Now 3 are left.\nStep 3: 10 + 3 = 13.', wrong: [['12', 'Count again: 10, and then 3 more.'], ['14', '10 + 4 is 14. But 9 is 1 less than 10.'], ['5', 'You took away. The sign says add.']] },
    { q: 'Lou has 6 crayons, 7 pens and 4 markers. How many things does he have in all?', a: '17', why: 'Step 1: Look for two numbers that make 10: 6 + 4 = 10.\nStep 2: Add the 7: 10 + 7 = 17.', wrong: [['13', 'These are only the crayons and the pens. Add the markers, too.'], ['11', 'These are only the pens and the markers. Add the crayons, too.'], ['16', 'Make the ten first: 6 and 4. Then add 7.']] }],
  lead: 'You can add fast now. These facts also help you to take away.', tip: 'Look for a ten first.' }, {
  emoji: '🐦', title: 'Subtract: think of adding', re: '−|left|fewer|gave|gives|take|eats|trades',
  about: 'Adding helps you to take away. For 15 − 7, ask: 7 and how many more make 15?',
  hook: 'You know that 8 + 5 = 13. Then you know two more facts! 13 − 5 is 8, and 13 − 8 is 5. The same three numbers belong together, like a family. So adding helps you to take away.',
  pic: null, ask: '15 birds sit on a fence. 7 birds fly away. How many birds are left?', fig: { k: 'bond', w: 15, a: 7, b: null }, cap: 'The whole is 15. One part is 7. The other part is missing.',
  bridge: 'You used adding to find the birds. You can also take away in two small steps.',
  steps: ['The 15 birds are the whole. The 7 birds that fly away are one part.', 'Ask: 7 and how many more make 15?', '7 + 8 = 15. So the other part is 8.'],
  ans: '8 birds are left on the fence.',
  watch: [
    w('stop at ten', 'Dan has 16 grapes. He eats 9. How many grapes are left?', 'Take away 6 first. That takes you to 10. | He eats 9 in all. So take away 3 more. | 10 − 3 = 7.', 'Dan has 7 grapes left.', 'Do not stop at 10. Take away all 9.'),
    w('how many more?', 'Kim has 12 stickers. Raj has 5 stickers. How many more stickers does Kim have than Raj?', '“How many more” asks how far apart the numbers are. | Ask: 5 and how many more make 12? | 5 + 7 = 12.', 'Kim has 7 more stickers than Raj.', 'Do not add 12 and 5. You do not want to know how many they have in all.')],
  turn: [
    { q: '14 − 8 = ?', a: '6', why: 'Step 1: Ask: 8 and how many more make 14?\nStep 2: 8 + 6 = 14.\nStep 3: So 14 − 8 = 6.', wrong: [['5', '8 + 5 is only 13.'], ['7', '8 + 7 is 15. That is too much.'], ['22', 'You added. The sign says take away.']] },
    { q: 'A game needs 11 players. 4 players are here. How many more players does the game need?', a: '7', why: 'Step 1: Ask: 4 and how many more make 11?\nStep 2: 4 + 7 = 11.\nStep 3: The game needs 7 more players.', wrong: [['15', 'You added. 11 is the whole team already.'], ['6', '4 + 6 is only 10.'], ['8', '4 + 8 is 12. That is too many.']] }],
  tip: 'Take away? Think of adding!' });

T('more', {
  emoji: '💵', about: '10 more changes the tens, and 100 more changes the hundreds. Be careful with a 9 or a 0 in the tens place.',
  hook: 'You save money in a box. You have $240. Then Grandma gives you one more $10 bill. Do you count all the money again? No! Only the tens change. Now you have $250.',
  pic: null, ask: 'A school has 356 books. It gets 100 more. How many books does it have now?', fig: { k: 'blocks', h: 3, t: 5, o: 6 }, cap: 'These blocks show 356. Think of one more big square.',
  bridge: 'With the books, only one digit changed. Sometimes a ten is one too many. Look what happens then.',
  steps: ['100 more is one more big square.', '3 hundreds and 1 more hundred is 4 hundreds.', 'The 5 tens and the 6 ones stay the same.'],
  ans: 'The school has 456 books now.',
  watch: [
    w('10 more, with 9 tens', 'Kai is on page 497 of a long book. He reads 10 more pages. On which page is he now?', '497 has 9 tens. One more ten makes 10 tens. | 10 tens make a new hundred. So 4 hundreds become 5 hundreds. | Now there are 0 tens. The 7 ones stay.', 'Kai is on page 507 now.', 'Do not write 4107. There is room for only one digit in each place.'),
    w('10 less, with 0 tens', 'A shop has 603 apples. It sells 10. How many apples are left?', '603 has 0 tens. So break one hundred into 10 tens. | Now there are 5 hundreds and 10 tens. Take away 1 ten. | 5 hundreds, 9 tens and 3 ones are left.', '593 apples are left.', 'Do not say 503. That is 100 less.')],
  turn: [
    { q: 'What is 10 more than 295?', a: '305', why: 'Step 1: 295 has 9 tens. One more ten makes 10 tens.\nStep 2: 10 tens make a new hundred. Now there are 3 hundreds.\nStep 3: There are 0 tens, and the 5 ones stay: 305.', wrong: [['395', 'You added 100. Add only 10.'], ['2105', 'There is room for only one digit in each place.'], ['296', 'You added 1. Add 10.']] },
    { q: 'What is 10 less than 804?', a: '794', why: 'Step 1: 804 has 0 tens. Break one hundred into 10 tens.\nStep 2: Take away 1 ten. Now 9 tens are left.\nStep 3: 7 hundreds, 9 tens and 4 ones is 794.', wrong: [['704', 'You took away 100. Take away only 10.'], ['803', 'You took away 1. Take away 10.'], ['814', 'You went 10 more. Go 10 less.']] }],
  tip: 'Ask: Is there room for one more ten?' });

T('skip', {
  emoji: '🐸', about: 'To skip-count is to count in equal jumps, such as by 5s, by 10s or by 100s. You can start at any number.',
  hook: 'You have 6 nickels. You do not count 1, 2, 3. Each nickel is 5 cents! So you jump like a frog: 5, 10, 15, 20, 25, 30. You have 30 cents. This is called skip-counting. All the jumps have the same size.',
  pic: null, ask: 'Which number is missing?', fig: { k: 'path', v: [265, 270, null, 280] }, cap: 'All the jumps have the same size.',
  bridge: 'You jumped by 5s. Now jump by 10s and go past a hundred.',
  steps: ['Look at 265 and 270. Each jump is 5.', '270 and 5 more is 275.', 'Check the next number: 275 and 5 more is 280. That is right.'],
  ans: 'The number 275 is missing.',
  watch: [
    w('past a hundred', 'Count by 10s from 470. What are the next four numbers?', 'Add one ten each time: 480, 490. | 9 tens and 1 more ten make a new hundred: 500. | Go on: 510.', 'The next four numbers are 480, 490, 500 and 510.', 'Do not jump from 490 to 600. That is more than 10.'),
    w('count the jumps', 'Mia needs 100 beads. She has 65 beads. She can buy more in bags of 5. How many bags does she need?', 'Start at 65. Each bag is one jump of 5. | 70, 75, 80, 85, 90, 95, 100. | Count the jumps. There are 7.', 'Mia needs 7 bags.', 'Do not say 35. She needs 35 more beads, but there are 5 in each bag.')],
  turn: [
    { q: 'Count by 10s: 380, 390, ?, 410. Which number is missing?', a: '400', why: 'Step 1: Each jump is 10.\nStep 2: 9 tens and 1 more ten make a new hundred.\nStep 3: 390 and 10 more is 400.', wrong: [['391', 'That is only 1 more. Jump by 10.'], ['490', 'That is 100 more. Jump by 10.'], ['395', 'That is only 5 more. Jump by 10.']] },
    { q: 'Leo has 50 cents. He finds 4 nickels. How many cents does he have now?', a: '70', why: 'Step 1: A nickel is 5 cents. Start at 50.\nStep 2: Count by 5s, one time for each nickel: 55, 60, 65, 70.\nStep 3: Leo has 70 cents now.', wrong: [['54', 'Each nickel is 5 cents, not 1 cent.'], ['90', 'You counted by 10s. A nickel is 5 cents.'], ['20', 'These are only the nickels. Start at 50.']] }],
  tip: 'Find the jump first. Then hop, hop, hop!' });

T('pat', {
  emoji: '🥁', about: 'A pattern follows a rule. Find the rule, and you know what comes next, such as “add 3” or “red, red, blue.”',
  hook: 'A song can have a pattern: clap, clap, stomp, clap, clap, stomp. You know what comes next! Numbers can do this, too. Look at 5, 8, 11, 14. Each number is 3 more. That is the rule. When you know the rule, you can go on and on.',
  pic: null, ask: 'The pattern goes on. How many blocks does row 4 have?', fig: { k: 'crew', rows: [['🟦', 3, '1'], ['🟦', 5, '2'], ['🟦', 7, '3']] }, cap: 'Count the blocks in each row.',
  bridge: 'The rows of blocks got longer. Some patterns go down. Look at this one.',
  steps: ['Count the blocks: 3, 5, 7.', 'From 3 to 5 is 2 more. From 5 to 7 is 2 more, too. The rule is: add 2.', 'Use the rule for the next row: 7 + 2 = 9.'],
  ans: 'Row 4 has 9 blocks.',
  watch: [
    w('a pattern that goes down', 'A baker has 60 rolls. She sells 8 rolls each hour. How many rolls are left after 3 hours?', 'The rule is: subtract 8. | After 1 hour, 52 are left. After 2 hours, 44 are left. | After 3 hours: 44 − 8 = 36.', '36 rolls are left after 3 hours.', 'Do not count 60 as the first hour. That is before she starts.'),
    w('a part that repeats', 'Beads are on a string: red, red, blue, red, red, blue, and so on. What color is bead 10?', 'The part that repeats has 3 beads: red, red, blue. | 3 of these parts have 9 beads. | Bead 10 starts a new part.', 'Bead 10 is red.', 'Do not look only at the last bead. Find the part that repeats.')],
  turn: [
    { q: 'Which number comes next? 90, 83, 76, ?', a: '69', why: 'Step 1: From 90 to 83 is 7 less.\nStep 2: From 83 to 76 is 7 less, too. The rule is: subtract 7.\nStep 3: 76 − 7 = 69.', wrong: [['83', 'The numbers go down. 83 comes before 76.'], ['70', '70 is only 6 less than 76.'], ['66', '66 is 10 less than 76.']] },
    { q: 'The shapes go: star, moon, sun, star, moon, sun, and so on. What is shape 8?', a: 'moon', why: 'Step 1: The part that repeats has 3 shapes.\nStep 2: 2 of these parts have 6 shapes. Shape 6 is a sun.\nStep 3: Shape 7 is a star, and shape 8 is a moon.', wrong: [['star', 'Shape 7 is a star. Go on one more.'], ['sun', 'Shape 6 is a sun. Go on two more.'], ['cloud', 'There is no cloud in this pattern.']] }],
  tip: 'Find the rule. Then test it on every jump.' });

T('add100', {
  emoji: '🚌', title: 'Add tens and ones', re: '\\+|add|in all|together|sum|total|how many more',
  about: 'Add the ones and add the tens. If there are 10 or more ones, make a new ten.',
  hook: 'You have 3 dimes and 8 pennies. Your sister gives you 2 dimes and 5 pennies. Now you have 13 pennies! You can trade 10 of them for 1 dime. That is how you add big numbers, too. When you get 10 ones, you make a new ten.',
  pic: null, ask: 'How many kids are on both buses?', fig: { k: 'tbl', h: ['', 'Tens', 'Ones'], rows: [['Bus 1', '4', '7'], ['Bus 2', '2', '8'], ['Both', '?', '?']] }, cap: 'There are 47 kids on bus 1 and 28 kids on bus 2.',
  bridge: 'You added the ones and then the tens. There is also a fast way when a number is close to a ten.',
  steps: ['Add the ones: 7 + 8 = 15. That is 1 new ten and 5 ones.', 'Add the tens: 4 + 2 = 6. The new ten makes 7.', '7 tens and 5 ones is 75.'],
  ans: '75 kids are on both buses.',
  watch: [
    w('make a ten first', 'Pam has 39 stickers. She gets 24 more. How many stickers does she have now?', '39 needs 1 more to make 40. Take the 1 from the 24. | Now 23 are left. | 40 + 23 = 63.', 'Pam has 63 stickers now.', 'Do not add all 24 to 40. You used 1 of them already.'),
    w('three numbers', 'Add 16 + 27 + 14.', 'Look at the ones. 6 and 4 make 10. | Add these two numbers first: 16 + 14 = 30. | Now add the third number: 30 + 27 = 57.', '16 + 27 + 14 = 57.', 'Do not forget a number. Cross out each one that you use.')],
  turn: [
    { q: '58 + 26 = ?', a: '84', why: 'Step 1: Add the ones: 8 + 6 = 14. That is 1 new ten and 4 ones.\nStep 2: Add the tens: 5 + 2 = 7. The new ten makes 8.\nStep 3: 8 tens and 4 ones is 84.', wrong: [['74', 'You forgot the new ten: 8 + 6 is 14.'], ['714', 'There is room for only one digit in the ones place.'], ['32', 'You subtracted. The sign says add.']] },
    { q: 'A farm has 25 hens, 18 ducks and 15 geese. How many birds are there in all?', a: '58', why: 'Step 1: Look for ones that make 10: 25 + 15 = 40.\nStep 2: Add the ducks: 40 + 18 = 58.', wrong: [['43', 'These are only the hens and the ducks. Add the geese, too.'], ['33', 'These are only the ducks and the geese. Add the hens, too.'], ['48', 'You forgot a new ten: 5 and 5 make 10.']] }],
  lead: 'You can make a new ten. Next, you learn to break a ten.', tip: 'Ten ones? Make a new ten!' }, {
  emoji: '📚', title: 'Subtract and break a ten', re: '−|Subtract|left|fewer|take away|how many more|back',
  about: 'If there are not enough ones to take away, break a ten into 10 ones. You can also count up.',
  hook: 'You have 4 dimes and 2 pennies. You want to give away 7 pennies. But you have only 2! What can you do? Trade 1 dime for 10 pennies. Now you have 12 pennies. That is enough. With numbers, we call this breaking a ten.',
  pic: null, ask: 'A library has 73 books about animals. 45 of them are out. How many are still there?', fig: { k: 'blocks', h: 0, t: 7, o: 3 }, cap: 'The blocks show 73: 7 tens and 3 ones.',
  bridge: 'You broke a ten to find the books. You can also count up. This is a good way when you look for “how many more.”',
  steps: ['You need to take 5 ones away. There are only 3 ones, so break a ten.', 'Now there are 6 tens and 13 ones. 13 − 5 = 8 ones.', 'Take the tens away: 6 − 4 = 2 tens.'],
  ans: '28 books are still there, because 73 − 45 = 28.',
  watch: [
    w('count up', 'Ben has 57 cards. He wants to have 82. How many more cards does he need?', 'From 57 to 60 is 3. | From 60 to 82 is 22. | 3 + 22 = 25.', 'Ben needs 25 more cards.', 'Do not add 57 and 82. He wants to have 82 in all.'),
    w('take a ten, then fix it', '64 − 29 = ?', '29 is close to 30. Take away 30: 64 − 30 = 34. | That is 1 too many. Put 1 back. | 34 + 1 = 35.', '64 − 29 = 35. Check it: 35 + 29 = 64.', 'Do not take away 1 more. You took too many, so put 1 back.')],
  turn: [
    { q: 'Ida has 38 cents. A pencil costs 65 cents. How many more cents does she need?', a: '27', why: 'Step 1: Count up. From 38 to 40 is 2.\nStep 2: From 40 to 65 is 25.\nStep 3: 2 + 25 = 27. She needs 27 more cents.', wrong: [['37', 'Check it: 38 + 37 is 75. That is too much.'], ['103', 'You added. She has some of the money already.'], ['33', 'You cannot turn the ones around. Count up from 38.']] },
    { q: '81 − 46 = ?', a: '35', why: 'Step 1: You cannot take 6 ones from 1 one. Break a ten.\nStep 2: Now there are 7 tens and 11 ones. 11 − 6 = 5.\nStep 3: 7 tens − 4 tens = 3 tens. That is 35.', wrong: [['45', 'You broke a ten. So 1 ten less is left.'], ['127', 'You added. The sign says take away.'], ['34', 'Check it: 46 + 34 is only 80.']] }],
  tip: 'Not enough ones? Break a ten!' });

T('add1000', {
  emoji: '🎟️', title: 'Add hundreds, tens and ones', re: 'Add|\\+|in all|total|together|about how much',
  about: 'Add the ones, the tens and the hundreds. Make a new ten or a new hundred when you need one.',
  hook: 'Big numbers look hard. But you can cut them into small parts: hundreds, tens and ones. Then you add each part. You can do each small part in your head. So one big problem is only three small problems!',
  pic: null, ask: 'How many tickets did the theater sell on both days?', fig: { k: 'tbl', h: ['Day', 'Hundreds', 'Tens', 'Ones'], rows: [['Friday', '2', '4', '5'], ['Saturday', '1', '3', '8']] }, cap: 'The theater sold 245 tickets on Friday and 138 on Saturday.',
  bridge: 'With the tickets, you made a new ten. Now there are too many tens, so you make a new hundred.',
  steps: ['Add the ones: 5 + 8 = 13. That is 1 new ten and 3 ones.', 'Add the tens: 4 + 3 = 7. The new ten makes 8.', 'Add the hundreds: 2 + 1 = 3.'],
  ans: 'The theater sold 383 tickets on both days.',
  watch: [
    w('a new hundred', 'One farm has 370 sheep. Another farm has 260 sheep. How many sheep are there in all?', 'Add the tens: 70 + 60 = 130. That is a new hundred and 30. | Add the hundreds: 300 + 200 = 500. | 500 + 130 = 630.', 'There are 630 sheep in all.', 'Do not forget the new hundred. 530 is too small.'),
    w('go to the next hundred', 'Add 298 + 57.', '298 needs 2 more to make 300. Take the 2 from the 57. | Now 55 are left. | 300 + 55 = 355.', '298 + 57 = 355.', 'Do not add all 57 to 300. You used 2 of them already.')],
  turn: [
    { q: 'Nora’s book has 180 pages. Her brother’s book has 250 pages. How many pages do both books have?', a: '430', why: 'Step 1: Add the tens: 80 + 50 = 130.\nStep 2: Add the hundreds: 100 + 200 = 300.\nStep 3: 300 + 130 = 430 pages.', wrong: [['330', 'You forgot the new hundred: 80 + 50 is 130.'], ['70', 'You subtracted. Put both books together.'], ['420', 'Add the tens again: 8 tens and 5 tens is 13 tens.']] },
    { q: '499 + 36 = ?', a: '535', why: 'Step 1: 499 needs 1 more to make 500. Take it from the 36.\nStep 2: Now 35 are left.\nStep 3: 500 + 35 = 535.', wrong: [['536', 'The 499 got 1 more. So the 36 must get 1 less.'], ['435', 'Look at the hundreds. 499 is almost 500.'], ['537', 'You went the wrong way. Take the 1 from the 36.']] }],
  lead: 'You can make a new hundred. Next, you learn to break a hundred.', tip: 'Cut a big number into small parts.' }, {
  emoji: '📦', title: 'Subtract and break a hundred', re: '−|left|missing|take|still|empty|farther|how many more|needed',
  about: 'If there are not enough tens to take away, break a hundred into 10 tens. To find what is missing, count up.',
  hook: 'A shop has 3 big packs of paper cups. Each pack has 100 cups. Someone wants 20 cups. But there are no small packs! So you open one big pack. Inside are 10 small packs of 10. Now you can take 2 of them. With numbers, we call this breaking a hundred.',
  pic: null, ask: 'A box has 425 beads. Kim uses 150 beads. How many beads are left?', fig: { k: 'blocks', h: 4, t: 2, o: 5 }, cap: 'The blocks show 425: 4 hundreds, 2 tens and 5 ones.',
  bridge: 'You broke one hundred. In the next example, there are no tens at all. So you break two times.',
  steps: ['Take the ones away: 5 − 0 = 5.', 'You need to take 5 tens away. There are only 2, so break a hundred. Now there are 12 tens: 12 − 5 = 7.', '3 hundreds are left. 3 − 1 = 2 hundreds.'],
  ans: '275 beads are left, because 425 − 150 = 275.',
  watch: [
    w('a zero in the middle', 'A train has 402 seats. 135 seats are full. How many seats are empty?', 'You need to take 5 ones away. There are 2 ones and no tens. | Break a hundred into 10 tens. Then break one of these tens into 10 ones. | Now there are 3 hundreds, 9 tens and 12 ones. | 12 − 5 = 7 ones, 9 − 3 = 6 tens, 3 − 1 = 2 hundreds.', '267 seats are empty. Check it: 267 + 135 = 402.', 'Do not turn the ones around. 5 − 2 is not what you need.'),
    w('count up', 'A class wants to collect 500 cans. It has 340 cans. How many cans are missing?', 'From 340 to 400 is 60. | From 400 to 500 is 100. | 60 + 100 = 160.', '160 cans are missing.', 'Do not add 340 and 500. The class has 340 cans already.')],
  turn: [
    { q: '550 − 270 = ?', a: '280', why: 'Step 1: You cannot take 7 tens from 5 tens. Break a hundred.\nStep 2: Now there are 15 tens: 15 − 7 = 8 tens.\nStep 3: 4 hundreds − 2 hundreds = 2 hundreds. That is 280.', wrong: [['320', 'You did 7 − 5. But you start with 5 tens, so break a hundred.'], ['380', 'You broke a hundred. So 1 hundred less is left.'], ['820', 'You added. The sign says take away.']] },
    { q: 'Jo needs 600 points for a prize. She has 430 points. How many more points does she need?', a: '170', why: 'Step 1: Count up. From 430 to 500 is 70.\nStep 2: From 500 to 600 is 100.\nStep 3: 70 + 100 = 170 points.', wrong: [['270', 'Check it: 430 + 270 is 700. That is too much.'], ['230', 'Check it: 430 + 230 is 660. That is too much.'], ['70', 'That takes her only to 500. Go on to 600.']] }],
  tip: 'Count up to a full hundred. Then go on.' });

T('word', {
  emoji: '🧩', title: 'Is the whole or a part missing?',
  about: 'First find out what is missing in the story: the whole or a part. Then you know if you add or subtract.',
  hook: 'Do not just grab the numbers in a story and add them! First, tell the story in your own words. What do you know? What is missing? If the whole is missing, you add. If a part is missing, you subtract.',
  pic: null, ask: 'A class has 32 children. 18 children ride the bus. The others walk. How many children walk?', fig: { k: 'bond', w: 32, a: 18, b: null }, cap: 'The whole class is on top. Below are the two parts.',
  bridge: 'In the class, a part was missing. Now look at a story with a word that can trick you.',
  steps: ['32 is the whole class.', '18 children ride the bus. They are one part.', 'The other part is missing, so subtract: 32 − 18 = 14.'],
  ans: '14 children walk.',
  watch: [
    w('who has more?', 'Ella is 50 inches tall. She is 6 inches shorter than Max. How tall is Max?', 'Ella is shorter. So Max is taller. | Max is 6 inches taller than Ella. | 50 + 6 = 56.', 'Max is 56 inches tall.', 'Do not subtract only because you see “shorter.” Ask who has more.'),
    w('a number that you do not need', 'Ken is 7 years old. He has 45 cards. He gives 12 cards to his sister. How many cards does he have left?', 'The question asks about cards. The 7 tells how old he is, so you do not need it. | He gives cards away, so subtract. | 45 − 12 = 33.', 'Ken has 33 cards left.', 'Do not use a number only because it is there.')],
  turn: [
    { q: 'Pia has 27 shells. She has 15 fewer shells than Sam. How many shells does Sam have?', a: '42', why: 'Step 1: Pia has fewer shells. So Sam has more.\nStep 2: Sam has 15 more than Pia.\nStep 3: 27 + 15 = 42 shells.', wrong: [['12', 'You subtracted. But Sam has more shells than Pia.'], ['32', 'You forgot the new ten: 7 + 5 is 12.'], ['15', '15 is how many more Sam has.']] },
    { q: 'Mrs. Hill is 41 years old. She buys 60 eggs and uses 24 of them. How many eggs are left?', a: '36', why: 'Step 1: The question asks about eggs. You do not need the 41.\nStep 2: She uses eggs, so subtract.\nStep 3: 60 − 24 = 36 eggs are left.', wrong: [['17', '41 is how old she is. It does not tell about eggs.'], ['84', 'You added. But she uses 24 eggs.'], ['46', 'You broke a ten. So 1 ten less is left.']] }],
  lead: 'Now you know what to look for. Some stories take two steps. Let us do those next.', tip: 'Tell the story first. Then choose + or −.' }, {
  emoji: '🎈', title: 'Stories with two steps', re: 'then|more|gave|gives|left|fewer|together|first|after|now',
  about: 'Some stories have two parts. Do the first part, write the number down, and go on with it.',
  hook: 'Some stories have two parts. First one thing happens, and then one more thing happens. Do not do it all at once. Find out what you have after the first part. Write it down. Then go on with that number.',
  pic: null, ask: 'A shop has 80 balloons in the morning. How many balloons does it have at night?', fig: { k: 'card', t: 'Balloons today', s: '', rows: [['Sold', '45'], ['New balloons', '30']] }, cap: 'The note tells what happens during the day.',
  bridge: 'The balloons had two steps, and both were on the note. Sometimes you must find a hidden number first.',
  steps: ['First, the shop sells 45 balloons: 80 − 45 = 35.', 'Then 30 new balloons come: 35 + 30 = 65.'],
  ans: 'The shop has 65 balloons at night.',
  watch: [
    w('find the hidden number', 'Al has 26 toy cars. Bea has 9 more than Al. How many toy cars do they have together?', 'You know Al’s cars, but not Bea’s. Find Bea’s cars first: 26 + 9 = 35. | Now put both together: 26 + 35 = 61.', 'They have 61 toy cars together.', 'Do not stop at 35. That is only what Bea has.'),
    w('the start is missing', 'Rosa had some stamps. She gave 14 away. Then she got 20 new ones. Now she has 56. How many did she have at the start?', 'Go backward from 56. Take the 20 new stamps away: 56 − 20 = 36. | Put the 14 stamps back: 36 + 14 = 50.', 'Rosa had 50 stamps at the start.', 'Do not go forward. When you go backward, do the opposite of each step.')],
  turn: [
    { q: 'Uma picks 34 plums. Vic picks 8 fewer plums than Uma. How many plums do they pick together?', a: '60', why: 'Step 1: Find Vic’s plums first: 34 − 8 = 26.\nStep 2: Put both together: 34 + 26 = 60 plums.', wrong: [['26', 'That is only what Vic picks. Add Uma’s plums, too.'], ['76', 'Vic picks fewer plums, not more. Take the 8 away.'], ['42', 'You added the 8 to Uma’s plums. Find Vic’s plums first.']] },
    { q: 'Jay had some money. He spent 25 cents. Then he found 10 cents. Now he has 33 cents. How much did he have at the start?', a: '48 cents', why: 'Step 1: Go backward from 33 cents.\nStep 2: Take the 10 cents away that he found: 33 − 10 = 23.\nStep 3: Put the 25 cents back that he spent: 23 + 25 = 48 cents.', wrong: [['18 cents', 'You went forward. Go backward from 33 and do the opposite.'], ['68 cents', 'You added both. He found the 10 cents, so take them away.'], ['23 cents', 'You did only one step. Put back the money that he spent.']] }],
  tip: 'One step at a time. Write down the number in the middle.' });

T('eq', {
  emoji: '⚖️', about: 'The equal sign means that both sides are the same. Find the side that you know. Then make the other side match.',
  hook: 'A seesaw is flat when both sides have the same weight. The equal sign is like that. It does not mean “here comes the answer.” It means “both sides are the same.” So 8 + 2 = 7 + 3 is right. Both sides make 10.',
  pic: null, ask: 'What number is missing? 20 + 16 = ☐ + 10', fig: { k: 'tbl', h: ['Left side', 'Right side'], rows: [['20 + 16', '☐ + 10']] }, cap: 'Both sides must make the same number.',
  bridge: 'You found the missing number when both sides add. Now one side takes away.',
  steps: ['Find the side that you know: 20 + 16 = 36.', 'The right side must be 36, too. 10 is there already.', 'What and 10 make 36? 26 and 10 make 36.'],
  ans: 'The missing number is 26.',
  watch: [
    w('one side takes away', 'What number is missing? 50 − 14 = 30 + ☐', 'Find the side that you know: 50 − 14 = 36. | 30 and how many more make 36? | 30 + 6 = 36.', 'The missing number is 6.', 'Do not write 36 in the box. The 30 is there already.'),
    w('is it true?', 'Kim writes 9 + 8 = 17 + 1. Is that true?', 'Find the left side: 9 + 8 = 17. | Find the right side: 17 + 1 = 18. | 17 and 18 are not the same.', 'No, it is not true. The sides make 17 and 18.', 'Do not stop when you see the 17. Look at the whole side.')],
  turn: [
    { q: 'What number is missing? 40 − 15 = 20 + ☐', a: '5', why: 'Step 1: Find the side that you know: 40 − 15 = 25.\nStep 2: 20 and how many more make 25?\nStep 3: 20 + 5 = 25. The number is 5.', wrong: [['25', '25 is what both sides make. The 20 is there already.'], ['45', '20 + 45 is 65. Both sides must make 25.'], ['15', '20 + 15 is 35. Both sides must make 25.']] },
    { q: 'Which one is true?', a: '16 − 6 = 5 + 5', why: 'Step 1: Find both sides of each one.\nStep 2: 16 − 6 is 10, and 5 + 5 is 10.\nStep 3: Both sides are the same, so this one is true.', wrong: [['7 + 6 = 13 + 2', '7 + 6 is 13, but 13 + 2 is 15.'], ['20 = 14 + 5', '14 + 5 is only 19.'], ['9 + 4 = 15 − 3', '9 + 4 is 13, but 15 − 3 is 12.']] }],
  tip: 'Equal means: the same on both sides.' });

T('even', {
  emoji: '🤝', about: 'Put things in pairs. If nothing is left over, the number is even. If one is left over, it is odd.',
  hook: 'Your class goes on a trip. Everyone holds hands with a partner. Does every kid have a partner? Then the number of kids is even. Is one kid left over? Then the number is odd. So “even or odd” is a question about partners.',
  pic: null, ask: 'Is the number of apples even or odd?', fig: { k: 'objs', n: 11, o: 'apple', row: 6 }, cap: 'Each apple on top looks for a partner below.',
  bridge: 'With the apples, you made pairs. For a big number, you only need the last digit.',
  steps: ['Count the apples. There are 11.', 'The top row has 6 apples, and the bottom row has 5. So 5 apples on top have a partner. That is 5 pairs.', '1 apple is left over. So the number is odd.'],
  ans: 'There are 11 apples, and 11 is odd.',
  watch: [
    w('a big number', '36 kids want to dance in pairs. Does every kid have a partner?', '36 is 3 tens and 6 ones. Tens always make pairs. | So look only at the ones. 6 ones make 3 pairs, and no one is left over. | 36 is even.', 'Yes. Every kid has a partner, because 36 is even.', 'Do not look at the 3. Only the last digit tells you even or odd.'),
    w('two equal teams', '16 kids play soccer. They make two equal teams. How many kids are on each team?', '16 is even, so two equal teams are possible. | Think of a double: 8 + 8 = 16.', '8 kids are on each team.', 'Do not double 16. The 16 kids are both teams together.')],
  turn: [
    { q: '25 kids make pairs. Does every kid have a partner?', a: 'No. One kid is left over.', why: 'Step 1: Look at the ones. 25 has 5 ones.\nStep 2: 5 ones make 2 pairs, and 1 is left over.\nStep 3: So 25 is odd, and one kid has no partner.', wrong: [['Yes, because 25 has a 2 in it.', 'The 2 means 2 tens. Look at the ones.'], ['No. Five kids are left over.', 'Those 5 kids can make pairs, too. How many are left over then?'], ['Yes, because 25 is a big number.', 'Big numbers can be even or odd. Look at the ones.']] },
    { q: '20 chairs are in two equal rows. How many chairs are in each row?', a: '10', why: 'Step 1: 20 is even, so two equal rows are possible.\nStep 2: Think of a double: 10 + 10 = 20.\nStep 3: So 10 chairs are in each row.', wrong: [['40', 'You doubled 20. But 20 is all of the chairs.'], ['18', 'You took 2 away. Make two equal groups.'], ['11', '11 + 11 is 22. That is too many.']] }],
  tip: 'Look at the last digit. 0, 2, 4, 6 and 8 are even.' });

T('arrays', {
  emoji: '🪑', about: 'When every row has the same number, you can add that number again and again. You do not have to count one by one.',
  hook: 'Look inside an egg carton. The eggs are in rows, and every row has the same number of eggs. You do not have to count them all. Count one row. Then add it again for each row. This works for seats, trees and boxes, too.',
  pic: null, ask: 'How many chairs are there?', fig: { k: 'crew', rows: [['🪑', 3, '1'], ['🪑', 3, '2'], ['🪑', 3, '3'], ['🪑', 3, '4'], ['🪑', 3, '5']] }, cap: 'There are 5 rows of chairs.',
  bridge: 'The chairs are in rows. Now the same number is in bags. You can do the same thing.',
  steps: ['Count one row. It has 3 chairs.', 'There are 5 rows. So write the 3 five times: 3 + 3 + 3 + 3 + 3.', 'Add one row at a time: 3, 6, 9, 12, 15.'],
  ans: 'There are 15 chairs.',
  watch: [
    w('bags, not rows', 'Ben has 4 bags. There are 2 apples in each bag. How many apples does he have?', 'There are 2 apples in each bag, and there are 4 bags. Write 2 + 2 + 2 + 2. | Count by twos: 2, 4, 6, 8.', 'Ben has 8 apples.', 'Do not add 4 and 2. The 4 tells how many bags there are.'),
    w('rows or columns?', 'A garden has 2 rows with 5 plants in each row. Tia adds the rows. Ken adds the columns. Do they get the same number?', 'Tia adds 2 rows: 5 + 5 = 10. | Ken sees 5 columns with 2 plants in each: 2 + 2 + 2 + 2 + 2 = 10.', 'Yes. They both get 10 plants.', 'Do not add the rows and then the columns, too. Then you count every plant two times.')],
  turn: [
    { q: 'A box has 4 rows of toy cars. There are 4 cars in each row. How many cars are in the box?', a: '16', why: 'Step 1: There are 4 cars in each row, and there are 4 rows.\nStep 2: Write 4 + 4 + 4 + 4.\nStep 3: Add one row at a time: 4, 8, 12, 16.', wrong: [['8', 'That is only 2 rows. There are 4 rows.'], ['12', 'That is only 3 rows. There is one more row.'], ['20', 'That is 5 rows. There are only 4 rows.']] },
    { q: 'Mom buys 3 bags. There are 5 pears in each bag. Which sum tells how many pears there are?', a: '5 + 5 + 5', why: 'Step 1: There are 5 pears in each bag. So write a 5.\nStep 2: There are 3 bags. So write the 5 three times: 5 + 5 + 5.', wrong: [['3 + 5', 'The 3 tells how many bags there are. It does not count pears.'], ['3 + 3 + 3', 'Each bag has 5 pears, not 3.'], ['5 + 5 + 5 + 5 + 5', 'That is 5 bags. There are only 3.']] }],
  tip: 'Count one row. Then add it for every row.' });

T('rows', {
  emoji: '🍫', about: 'A rectangle can be cut into small squares that are all the same size. Rows go from left to right, and columns go up and down.',
  hook: 'A bar of chocolate is made of small squares. They are all the same size. A row goes from left to right. A column goes up and down. When you know one row, you can find all of the squares fast.',
  pic: null, ask: 'How many squares are in this rectangle?', fig: { k: 'grid', w: 3, h: 4 }, cap: 'The rows go from left to right.',
  bridge: 'You could see all of the squares here. What can you do when some of them are not drawn?',
  steps: ['Count the squares in one row. There are 3.', 'Count the rows from top to bottom. There are 4.', 'Add 3 for each row: 3 + 3 + 3 + 3 = 12.'],
  ans: 'There are 12 squares in this rectangle.',
  watch: [
    w('some squares are missing', 'Finn fills a rectangle with squares. He has drawn the top row with 5 squares. He has drawn the first column with 4 squares. How many squares will fill the rectangle?', 'The top row has 5 squares. So every row has room for 5. | The first column has 4 squares. So there are 4 rows. | 5 + 5 + 5 + 5 = 20.', '20 squares will fill the rectangle.', 'Do not count only the squares that he has drawn. The empty space counts, too.'),
    w('a row is gone', 'A wall has 5 rows of tiles. There are 2 tiles in each row. One row falls off. How many tiles are still on the wall?', '1 row falls off. So 4 rows are left. | Each row has 2 tiles: 2 + 2 + 2 + 2 = 8.', '8 tiles are still on the wall.', 'Do not take away only 1 tile. A whole row has 2 tiles.')],
  turn: [
    { q: 'A rectangle has 2 rows. There are 3 squares in each row. How many columns does it have?', a: '3', why: 'Step 1: A column goes up and down.\nStep 2: Each square in the top row starts a column.\nStep 3: There are 3 squares in the top row. So there are 3 columns.', wrong: [['2', 'That is how many rows there are.'], ['6', 'That is all of the squares. Count only the columns.'], ['5', 'Do not add the rows and the squares. Count only the columns.']] },
    { q: 'Liv draws 2 rows of 5 squares. Then she draws one more row. How many squares are there now?', a: '15', why: 'Step 1: First, she has 2 rows: 5 + 5 = 10.\nStep 2: The new row has 5 squares, too.\nStep 3: 10 + 5 = 15 squares.', wrong: [['10', 'That is before she draws the new row.'], ['11', 'A new row has 5 squares, not 1.'], ['12', 'That is a new column. She draws a new row.']] }],
  tip: 'One row, then all the rows!' });

T('frac', {
  emoji: '🍪', title: 'Equal parts have names', re: 'equal|cut|left|colored|thirds|fourths|halves|half',
  about: 'Halves are 2 equal parts, thirds are 3 equal parts, and fourths are 4 equal parts.',
  hook: 'You and a friend share one cookie. Your friend breaks it. One part is large, and the other part is tiny. That is not fair! Those parts are not halves. Halves are 2 equal parts. Thirds are 3 equal parts, and fourths are 4 equal parts.',
  pic: null, ask: 'What part of the bar is yellow?', fig: { k: 'strip', d: 4, s: 3 }, cap: 'All parts of this bar have the same size.',
  bridge: 'The parts of the bar were equal. Always check that first, as in this story.',
  steps: ['Count all of the equal parts. There are 4. So each part is one fourth.', 'Count the yellow parts. There are 3.', '3 parts are 3 fourths.'],
  ans: 'Three fourths of the bar is yellow.',
  watch: [
    w('are the parts equal?', 'Gus cuts a sandwich in 2 parts. One part is larger than the other. Gus eats the large part. He says, “I ate one half.” Is he right?', 'Halves are 2 equal parts. | His parts are not equal. One is larger. | So his parts are not halves.', 'No. Gus ate more than one half.', 'Do not only count the parts. Look at their size, too.'),
    w('the whole thing', 'A pan of cornbread is cut in thirds. The family eats all of it. How many thirds do they eat?', 'Thirds are 3 equal parts. | The family eats all 3 parts.', 'They eat 3 thirds. That is the whole pan.', 'Do not say one third. That is only one part of the pan.')],
  turn: [
    { q: 'A ribbon is cut in 4 equal parts. What do you call one of the parts?', a: 'one fourth', why: 'Step 1: The ribbon has 4 equal parts.\nStep 2: 4 equal parts are called fourths.\nStep 3: So one part is one fourth.', wrong: [['one half', 'Halves are 2 equal parts.'], ['one third', 'Thirds are 3 equal parts.'], ['four', 'Four is how many parts there are. What is the name of one part?']] },
    { q: 'A bar of soap is cut in fourths. Mom uses one fourth. How much of the bar is left?', a: 'three fourths', why: 'Step 1: The whole bar is 4 fourths.\nStep 2: Mom uses 1 of them.\nStep 3: 4 − 1 = 3, so three fourths is left.', wrong: [['one fourth', 'That is the part that Mom uses.'], ['one half', 'One half is only 2 of the 4 parts. More is left.'], ['two thirds', 'The bar has 4 equal parts, not 3.']] }],
  lead: 'You know the names of the parts. But which parts are larger? Find out next.', tip: 'Equal parts? Then count them and name them.' }, {
  emoji: '🍰', title: 'Which part is larger?', re: 'larger|bigger|smaller|more|same size|same amount|less',
  about: 'The more equal parts you cut, the smaller each part is. You can only compare parts of wholes that have the same size.',
  hook: 'Two kids share a cake. Then another kid comes, and then one more. Now 4 kids share the same cake. Does everyone get more? No, everyone gets less! More parts means that each part is smaller.',
  pic: null, ask: 'Which is larger, one third or one fourth?', fig: { k: 'fbar', den: 3, shade: 1, also: 4, alsoShade: 1, nolab: 1 }, cap: 'The bars are the same size. The top bar is cut in thirds. The bottom bar is cut in fourths.',
  bridge: 'The yellow parts did not have the same size. Sometimes two parts only look different.',
  steps: ['The top bar has 3 equal parts. One yellow part is one third.', 'The bottom bar has 4 equal parts. One yellow part is one fourth.', 'The top bar has fewer parts. So each part is larger.'],
  ans: 'One third is larger than one fourth.',
  watch: [
    w('another shape', 'Two napkins are the same size. Pat folds one from side to side. Lee folds one from corner to corner. Each napkin now has 2 equal parts. Whose part is larger?', 'The napkins are the same size. | Each one has 2 equal parts. So each part is one half. | The napkins are the same size, so their halves are the same size, too.', 'The parts are the same size. Only their shape is different.', 'Do not go by the shape. Ask how many equal parts there are.'),
    w('two different wholes', 'Tom eats one half of a pizza. Jen eats one fourth of another pizza. We do not know the size of the pizzas. Who eats more?', 'If the pizzas have the same size, Tom eats more. | But Jen’s pizza could be very large, and Tom’s could be very small.', 'You cannot tell. You must know the size of the pizzas first.', 'Do not compare parts when the wholes may have different sizes.')],
  turn: [
    { q: 'Two ribbons have the same length. One is cut in halves, and the other one is cut in thirds. Which piece is longer?', a: 'one half', why: 'Step 1: Halves are 2 equal parts. Thirds are 3 equal parts.\nStep 2: More parts means that each part is smaller.\nStep 3: So one half is longer than one third.', wrong: [['one third', 'More parts means that each part is shorter.'], ['They have the same length.', 'One ribbon has 2 parts, and the other one has 3. So the parts are not the same.'], ['You cannot tell.', 'You can tell, because the ribbons have the same length.']] },
    { q: 'A bar has 8 equal parts. One half of the bar is blue. How many parts are blue?', a: '4', why: 'Step 1: One half means 2 equal groups.\nStep 2: 4 parts and 4 parts make 8 parts.\nStep 3: So 4 parts are blue.', wrong: [['2', '2 parts and 2 parts make only 4 parts.'], ['1', '1 part is much less than one half of the bar.'], ['8', '8 parts are the whole bar.']] }],
  tip: 'More parts, smaller parts!' });

T('len', {
  emoji: '📏', title: 'Measure with a ruler', re: 'ruler|inch|centimeter|unit|measure|starts|yard|meter',
  about: 'A ruler counts inches or centimeters for you. Look at where the thing starts and where it ends.',
  hook: 'How long is your pencil? You can say, “As long as my hand.” But Dad’s hand is larger than yours! So people use units that are always the same, such as inches and centimeters. A ruler counts them for you.',
  pic: null, ask: 'How long is the crayon?', fig: { k: 'ruler', name: 'crayon', a: 0, b: 4, to: 6, q: 1 }, cap: 'The ruler shows inches.',
  bridge: 'The crayon started at 0. What can you do when something starts at another number?',
  steps: ['Look where the crayon starts. It starts at 0.', 'Look where it ends. It ends at 4.', 'From 0 to 4 is 4 inches.'],
  ans: 'The crayon is 4 inches long.',
  watch: [
    w('it does not start at 0', 'How long is the spoon?', 'The spoon starts at 1 and ends at 6. | Count the inches from 1 to 6. There are 5. | You can subtract, too: 6 − 1 = 5.', 'The spoon is 5 inches long.', 'Do not say 6 inches. The spoon does not start at 0.', { fig: { k: 'ruler', name: 'spoon', a: 1, b: 6, to: 7, q: 1 } }),
    w('choose a unit', 'You want to measure how long the gym is. Do you use inches or yards?', 'An inch is small. It is about as wide as a quarter. | A yard is long. It is about as long as a big step. | The gym is long, so use the long unit.', 'Use yards.', 'Do not use a small unit for a long room. You would need very many inches.')],
  turn: [
    { q: 'A ribbon starts at 3 on the ruler and ends at 8. The ruler shows inches. How long is the ribbon?', a: '5 inches', why: 'Step 1: The ribbon starts at 3 and ends at 8.\nStep 2: Count the inches from 3 to 8, or subtract: 8 − 3 = 5.\nStep 3: The ribbon is 5 inches long.', wrong: [['8 inches', 'That is right only if the ribbon starts at 0.'], ['11 inches', 'You added. Count the inches from 3 to 8.'], ['6 inches', 'Count the spaces, not the numbers.']] },
    { q: 'Which one is a good guess for the length of a school bus?', a: '40 feet', why: 'Step 1: A foot is about as long as a big school book.\nStep 2: A bus is much longer than a car. A car is about 15 feet long.\nStep 3: So 40 feet is a good guess.', wrong: [['40 inches', 'An inch is small. 40 inches is not even as long as your bed.'], ['4 feet', 'That is only about as long as a child is tall.'], ['400 feet', 'That is longer than a football field.']] }],
  lead: 'You can measure things now. Next, you add and subtract lengths.', tip: 'Where does it start? Where does it end?' }, {
  emoji: '🐍', title: 'Stories about length', re: 'longer|shorter|together|left|how far|cut|taller|grew|feet|path|in all',
  about: 'Lengths are numbers. You can add them, and you can subtract them to find how much longer something is.',
  hook: 'You jump 45 inches. Your friend jumps 52 inches. Who jumps farther, and how much farther? You do not have to jump again! Lengths are numbers. So you can add them and subtract them.',
  pic: null, ask: 'How much longer is the snake than the lizard?', fig: { k: 'tbl', h: ['Animal', 'Length'], rows: [['Snake', '54 inches'], ['Lizard', '18 inches']] }, cap: 'The list shows two animals at the zoo.',
  bridge: 'You compared two animals. In this story, two lengths go together.',
  steps: ['“How much longer” asks how far apart 54 and 18 are. So subtract.', 'You cannot take 8 ones from 4 ones. Break a ten: 14 − 8 = 6.', 'Take away the tens: 4 tens − 1 ten = 3 tens. So 54 − 18 = 36.'],
  ans: 'The snake is 36 inches longer than the lizard.',
  watch: [
    w('put lengths together', 'Mia walks 45 feet to the swings. Then she walks 38 feet to the slide. How far does she walk in all?', 'First she walks 45 feet, and then 38 feet more. So add. | 5 + 8 = 13. That is a new ten and 3 ones. | 45 + 38 = 83.', 'Mia walks 83 feet in all.', 'Do not subtract. You want to know the whole way.'),
    w('two steps', 'A board is 96 inches long. Dad cuts off 30 inches. Then he cuts off 24 inches more. How long is the board now?', 'After the first cut: 96 − 30 = 66. | After the next cut: 66 − 24 = 42.', 'The board is 42 inches long now.', 'Do not stop at 66 inches. Dad cuts two times.')],
  turn: [
    { q: 'A plant was 27 centimeters tall. Then it grew 16 centimeters. How tall is it now?', a: '43 centimeters', why: 'Step 1: The plant gets taller. So add.\nStep 2: 7 + 6 = 13. That is a new ten and 3 ones.\nStep 3: 27 + 16 = 43. The plant is 43 centimeters tall now.', wrong: [['11 centimeters', 'You subtracted. But the plant gets taller.'], ['33 centimeters', 'You forgot the new ten: 7 + 6 is 13.'], ['42 centimeters', 'Add the ones again: 7 + 6.']] },
    { q: 'A blue rope is 62 feet long. It is 15 feet longer than a red rope. How long is the red rope?', a: '47 feet', why: 'Step 1: The blue rope is longer. So the red rope is shorter.\nStep 2: Subtract: 62 − 15 = 47.\nStep 3: The red rope is 47 feet long.', wrong: [['77 feet', 'The blue rope is longer. So the red rope must be shorter.'], ['57 feet', 'You broke a ten. So 1 ten less is left.'], ['53 feet', 'You cannot turn the ones around. Break a ten.']] }],
  tip: 'Longer or shorter? Draw two lines and look.' });

T('time', {
  emoji: '🕐', title: 'Read the clock', re: 'clock|hand|quarter|half past|minutes are in',
  about: 'The short hand tells the hour. The long hand tells the minutes, and you count them by fives.',
  hook: 'A clock has two hands. The short hand is slow. It tells the hour. The long hand is fast. It tells the minutes. When the long hand goes around one time, one hour is over.',
  pic: null, ask: 'What time is it?', fig: { k: 'clock', h: 1, m: 35 }, cap: 'The short hand is between 1 and 2. The long hand is on the 7.',
  bridge: 'You found the hour and the minutes. Some times have a name of their own, too.',
  steps: ['Look at the short hand. It went past the 1, but it is not at the 2. So the hour is 1.', 'Look at the long hand. It is on the 7. Count by fives: 5, 10, 15, 20, 25, 30, 35.', 'Write the hour first, and then the minutes.'],
  ans: 'It is 1:35.',
  watch: [
    w('a quarter to', 'Ann’s piano lesson starts at a quarter to 5. What time is that?', 'A quarter of an hour is 15 minutes. | “A quarter to 5” is 15 minutes before 5:00. | Count back by fives: 4:55, 4:50, 4:45.', 'The lesson starts at 4:45.', 'Do not say 5:15. That is a quarter past 5.'),
    w('almost the next hour', 'What time is it?', 'The short hand is almost on the 11. But it is not there yet. So the hour is 10. | The long hand is on the 11. Count by fives up to the 11. That is 55 minutes.', 'It is 10:55.', 'Do not say 11:55. It will be 11:00 in 5 minutes.', { fig: { k: 'clock', h: 10, m: 55 } })],
  turn: [
    { q: 'The short hand is between 6 and 7. The long hand is on the 8. What time is it?', a: '6:40', why: 'Step 1: The short hand went past the 6. So the hour is 6.\nStep 2: The long hand is on the 8. Count by fives: 5, 10, 15, 20, 25, 30, 35, 40.\nStep 3: It is 6:40.', wrong: [['7:40', 'The short hand is not at the 7 yet.'], ['6:08', 'The 8 does not mean 8 minutes. Count by fives.'], ['8:30', 'You mixed up the hands. The short hand tells the hour.']] },
    { q: 'Which time is half past 9?', a: '9:30', why: 'Step 1: Half of an hour is 30 minutes.\nStep 2: Half past 9 is 30 minutes after 9:00.\nStep 3: That is 9:30.', wrong: [['9:15', 'That is a quarter past 9.'], ['8:30', 'That is before 9:00. Half past comes after the hour.'], ['9:50', 'Half of an hour is 30 minutes, not 50.']] }],
  lead: 'You can read a clock now. Next, find out how much time goes by.', tip: 'Short hand: the hour. Long hand: count by fives.' }, {
  emoji: '🌙', title: 'How long does it take?', re: 'a\\.m\\.|p\\.m\\.|later|end|start|minutes|morning|evening|night|noon',
  about: 'Go to the next full hour first, and then go on. Write a.m. before noon and p.m. after noon.',
  hook: 'It is 8:00. Do you eat breakfast, or do you get ready for bed? You cannot tell! Each time comes two times a day. So we write a.m. for the morning. We write p.m. for the afternoon and the evening.',
  pic: null, ask: 'When does the cartoon end?', fig: { k: 'card', t: 'TV this evening', s: '', rows: [['Cartoon starts', '6:45 p.m.'], ['How long?', '30 minutes']] }, cap: 'The note tells when the cartoon starts and how long it is.',
  bridge: 'With the cartoon, you went forward in time. You can go backward, too.',
  steps: ['Start at 6:45. Go to the next full hour first. From 6:45 to 7:00 is 15 minutes.', 'The cartoon is 30 minutes long. 30 − 15 = 15, so 15 minutes are left.', '15 minutes after 7:00 is 7:15.'],
  ans: 'The cartoon ends at 7:15 p.m.',
  watch: [
    w('go backward', 'Dad wants to eat at 6:00 p.m. The soup must cook for 20 minutes. When must he start to cook it?', 'The soup must be ready at 6:00. So go back 20 minutes. | Count back by fives: 5:55, 5:50, 5:45, 5:40.', 'Dad must start at 5:40 p.m.', 'Do not say 6:20. Then the soup is not ready at 6:00.'),
    w('how many minutes?', 'Ivy swims from 3:35 to 4:20. How many minutes does she swim?', 'From 3:35 to 4:00 is 25 minutes. | From 4:00 to 4:20 is 20 minutes. | 25 + 20 = 45.', 'Ivy swims for 45 minutes.', 'Do not stop at 4:00. She swims 20 more minutes.')],
  turn: [
    { q: 'A game starts at 2:50 p.m. It is 25 minutes long. When does it end?', a: '3:15 p.m.', why: 'Step 1: From 2:50 to 3:00 is 10 minutes.\nStep 2: 25 − 10 = 15, so 15 minutes are left.\nStep 3: 15 minutes after 3:00 is 3:15 p.m.', wrong: [['2:75 p.m.', 'An hour has only 60 minutes. Then a new hour starts.'], ['3:25 p.m.', '10 of the 25 minutes are before 3:00.'], ['2:25 p.m.', 'You went backward. That is before the game starts.']] },
    { q: 'What do you do at 7:00 a.m. on a school day?', a: 'get up', why: 'Step 1: a.m. is before noon.\nStep 2: So 7:00 a.m. is in the morning.\nStep 3: On a school day, you get up in the morning.', wrong: [['eat dinner', 'You eat dinner in the evening. That is p.m.'], ['go to bed', 'You go to bed in the evening. That is p.m.'], ['walk home from school', 'You walk home after noon. That is p.m.']] }],
  tip: 'Go to the next full hour first. Then go on.' });

T('money', {
  emoji: '🪙', title: 'Count coins', re: '¢|cent|coin|quarter|dime|nickel|penn',
  about: 'A quarter is 25¢, a dime is 10¢, a nickel is 5¢ and a penny is 1¢. Start with the coin that is worth the most.',
  hook: 'You find some coins in your coat. How much money is that? Do not just count the coins! A quarter is 25 cents. A dime is 10 cents. A nickel is 5 cents, and a penny is 1 cent. So two coins can be worth more than ten coins.',
  pic: null, ask: 'How much money is this?', fig: { k: 'coins', list: ['q', 'd', 'd', 'n', 'p', 'p'] }, cap: 'There is one quarter, and there are two dimes, one nickel and two pennies.',
  bridge: 'You counted the coins in the picture. Now pick the coins that you need.',
  steps: ['Start with the coin that is worth the most. The quarter is 25¢.', 'Count on by tens for the 2 dimes: 35¢, 45¢.', 'The nickel makes 50¢. The 2 pennies make 51¢, 52¢.'],
  ans: 'This is 52¢.',
  watch: [
    w('use only a few coins', 'A pencil costs 36¢. You want to pay with as few coins as you can. Which coins do you use?', 'Start with a quarter: 36 − 25 = 11. | Next, use a dime: 11 − 10 = 1. | Use a penny for the 1¢ that is left.', 'Use 1 quarter, 1 dime and 1 penny. That is only 3 coins.', 'Do not start with small coins. Then you need very many.'),
    w('who has more money?', 'Lou has 2 quarters. Pam has 6 nickels. Who has more money?', 'Lou: 25 + 25 = 50. He has 50¢. | Pam: count by fives: 5, 10, 15, 20, 25, 30. She has 30¢.', 'Lou has more money. He has 50¢, and Pam has only 30¢.', 'Do not count the coins. Count what they are worth.')],
  turn: [
    { q: 'You have 3 quarters and 1 nickel. How much money is that?', a: '80¢', why: 'Step 1: Count the quarters: 25, 50, 75.\nStep 2: A nickel is 5¢.\nStep 3: 75 + 5 = 80, so you have 80¢.', wrong: [['4¢', 'You counted the coins. How much is each one worth?'], ['85¢', 'A nickel is 5¢, not 10¢.'], ['55¢', 'Count the quarters again. There are 3.']] },
    { q: 'Which coins make 45¢?', a: '1 quarter and 2 dimes', why: 'Step 1: The quarter is 25¢.\nStep 2: The 2 dimes are 20¢.\nStep 3: 25 + 20 = 45, so these coins make 45¢.', wrong: [['2 quarters', '2 quarters are 50¢. That is too much.'], ['4 dimes', '4 dimes are only 40¢.'], ['1 quarter and 2 nickels', 'That is only 35¢. A nickel is 5¢.']] }],
  lead: 'You can count coins now. Next, you pay with dollars.', tip: 'Start with the coin that is worth the most.' }, {
  emoji: '💵', title: 'Dollars and change', re: '\\$|dollar|bill|back|change|cost|price',
  about: 'Change is the money that you get back when you pay too much. Count up from the price to find it.',
  hook: 'You buy a snack and pay with a $5 bill. But the snack does not cost that much. So you get some money back. That money is called change. You can find it when you count up from the price.',
  pic: null, ask: 'How much change does Uma get?', fig: { k: 'card', t: 'Toy shop', s: '', rows: [['Kite', '$12'], ['Uma pays', '$20']] }, cap: 'Uma buys one kite. She pays with a $20 bill.',
  bridge: 'Uma bought only one thing. What do you do when somebody buys two things?',
  steps: ['Start at the price. The kite costs $12.', 'Count up from $12 to $20. That is $8.', 'Check it: $12 + $8 = $20.'],
  ans: 'Uma gets $8 in change.',
  watch: [
    w('two prices', 'A sandwich costs $8, and a juice costs $3. Ray buys both. He pays with a $20 bill. How much change does he get?', 'Add both prices: $8 + $3 = $11. | Take them away from $20: $20 − $11 = $9.', 'Ray gets $9 in change.', 'Do not take away only one price. Ray buys two things.'),
    w('cents and a dollar', 'A banana costs 35¢. Kim pays with a $1 bill. How much change does she get?', 'One dollar is 100¢. | Count up from 35 to 40. That is 5. | From 40 to 100 is 60. So it is 5 + 60 = 65.', 'Kim gets 65¢ in change.', 'Do not think that a dollar is 10 cents. It is 100 cents.')],
  turn: [
    { q: 'A ball costs $13. Ben pays with a $20 bill. How much change does he get?', a: '$7', why: 'Step 1: Start at the price: $13.\nStep 2: Count up from 13 to 20. That is 7.\nStep 3: Ben gets $7 in change.', wrong: [['$33', 'You added. How much does he get back?'], ['$13', 'That is the price of the ball.'], ['$17', '$13 and $17 is $30. That is too much.']] },
    { q: 'Ana has one $10 bill and two $5 bills. She buys a game for $16. How much money does she have left?', a: '$4', why: 'Step 1: Find out how much she has: $10 + $5 + $5 = $20.\nStep 2: Take away the price: $20 − $16 = $4.\nStep 3: Ana has $4 left.', wrong: [['$20', 'That is what she has before she buys the game.'], ['$6', 'Count up again from 16 to 20.'], ['$36', 'You added the price. But she gives that money away.']] }],
  tip: 'Count up from the price.' });

T('shapes', {
  emoji: '🔷', title: 'The sides tell the name', re: 'sides|corners|straws|sticks|hexagon|pentagon|triangle',
  about: 'Count the straight sides. 3 sides is a triangle, 5 sides is a pentagon, and 6 sides is a hexagon.',
  hook: 'You talk to a friend on the phone. You want to tell about a shape that you drew. Your friend cannot see it! So say how many sides it has. 3 sides is a triangle. 5 sides is a pentagon. 6 sides is a hexagon.',
  pic: null, ask: 'What is the name of this shape?', fig: { k: 'shapes', list: ['pentagon'], labels: [''] }, cap: 'All of the sides are straight.',
  bridge: 'Here, the number of sides told you the name. Sometimes you must look at the corners, too.',
  steps: ['Count the sides. There are 5.', 'Count the corners. There are 5, too.', 'A shape with 5 straight sides is a pentagon.'],
  ans: 'This shape is a pentagon.',
  watch: [
    w('look at the corners', 'A kite has 4 sides. It has a sharp point at the top and at the bottom. Eva says, “It has 4 sides, so it is a rectangle.” Is she right?', 'A rectangle has 4 sides, and the kite has 4 sides, too. | But a rectangle has 4 square corners, like a sheet of paper. | The kite has sharp points. These are not square corners.', 'No. The kite has 4 sides, but it is not a rectangle.', 'Do not look only at the sides. A rectangle needs 4 square corners, too.'),
    w('sticks that are left', 'Ben has 9 sticks. He makes a pentagon. Then he makes one more shape with all of the other sticks. What shape can it be?', 'A pentagon needs 5 sticks. | 9 − 5 = 4, so 4 sticks are left. | A shape with 4 sides can be a square.', 'It can be a square.', 'Do not guess. Count the sticks that are left.')],
  turn: [
    { q: 'Which shape has 6 corners?', a: 'a hexagon', why: 'Step 1: A shape has as many corners as sides.\nStep 2: A shape with 6 sides is a hexagon.\nStep 3: So a hexagon has 6 corners.', wrong: [['a pentagon', 'A pentagon has 5 corners.'], ['a square', 'A square has 4 corners.'], ['a circle', 'A circle is round. It has no corners.']] },
    { q: 'How many sides do a triangle and a square have together?', a: '7', why: 'Step 1: A triangle has 3 sides.\nStep 2: A square has 4 sides.\nStep 3: 3 + 4 = 7, so they have 7 sides together.', wrong: [['2', 'That is how many shapes there are. Count the sides.'], ['8', 'A triangle has only 3 sides.'], ['6', 'A square has 4 sides, not 3.']] }],
  lead: 'You can name shapes now. Next, you fold them.', tip: 'Count the sides. Then say the name.' }, {
  emoji: '🦋', title: 'Fold and match', re: 'fold|symmetry|match|half|letter',
  about: 'When you fold a shape and both sides match, the fold line is a line of symmetry.',
  hook: 'Look at a butterfly. The left side looks like the right side. Fold a picture of it down the middle, and both sides match. This fold line has a name. It is called a line of symmetry.',
  pic: null, ask: 'You fold this heart on the dashed line. Do both sides match?', fig: { k: 'linesym', heart: 1 }, cap: 'The dashed line goes down the middle.',
  bridge: 'A heart has only one line of symmetry. Some shapes have more.',
  steps: ['Look at the left side of the heart. It is round at the top and has a point at the bottom.', 'Look at the right side. It is round at the top and has a point at the bottom, too.', 'Fold on the dashed line. One side covers the other side.'],
  ans: 'Yes, both sides match. The dashed line is a line of symmetry.',
  watch: [
    w('more than one line', 'You have a sheet of paper. It is a long rectangle. How many lines of symmetry does it have?', 'Fold the left side onto the right side. They match. That is 1 line. | Open it. Fold the top onto the bottom. They match, too. That is 2 lines. | Fold it from corner to corner. Now the sides do not match.', 'The sheet of paper has 2 lines of symmetry.', 'Do not count the line from corner to corner. Try it with real paper.'),
    w('cut a folded paper', 'You fold a sheet of paper in half. You cut 3 small holes in the folded paper. Then you open it. How many holes are there?', 'The fold puts one half on top of the other half. | So each cut makes a hole in both halves. | 3 + 3 = 6.', 'There are 6 holes.', 'Do not count only one half. The other half matches it.')],
  turn: [
    { q: 'You fold a letter down the middle. For which letter do both sides match?', a: 'M', why: 'Step 1: Think of a fold line down the middle of the M.\nStep 2: The left side and the right side look the same.\nStep 3: So both sides of the M match.', wrong: [['F', 'The F has lines only on its right side.'], ['J', 'The hook of the J is only on the left side.'], ['G', 'The G is open on its right side.']] },
    { q: 'A butterfly has 5 spots on its left wing. Its wings match. How many spots do both wings have?', a: '10', why: 'Step 1: The wings match. So the right wing has 5 spots, too.\nStep 2: 5 + 5 = 10.\nStep 3: Both wings have 10 spots.', wrong: [['5', 'That is only the left wing.'], ['7', 'Both wings must have the same number of spots.'], ['15', 'A butterfly has two sides that match, not three.']] }],
  tip: 'Fold it in your mind. Do both sides match?' });

T('perim', {
  emoji: '🐕', about: 'The perimeter is the distance around a shape. Add the lengths of all of its sides.',
  hook: 'Your dog runs along the fence, all around the yard. It runs along every side until it is back at the start. How far does it run? That is the distance around the yard. It is called the perimeter.',
  pic: null, ask: 'What is the perimeter of this yard?', fig: { k: 'plan', pts: [[0, 0], [9, 0], [9, 5], [0, 5]], lab: [[4.5, 0, '40 feet', 'b'], [0, 2.5, '20 feet', 'l']] }, cap: 'The yard is a rectangle. Sides across from each other have the same length.',
  bridge: 'For the yard, you knew how long the sides are. What can you do when one side is missing?',
  steps: ['A rectangle has 2 long sides and 2 short sides.', 'The long sides: 40 + 40 = 80 feet. The short sides: 20 + 20 = 40 feet.', 'Add them: 80 + 40 = 120 feet.'],
  ans: 'The perimeter of the yard is 120 feet.',
  watch: [
    w('a side is missing', 'The perimeter of a triangle is 30 inches. One side is 12 inches long, and another side is 10 inches long. How long is the third side?', 'Add the two sides that you know: 12 + 10 = 22. | All three sides are 30 inches together. | 30 − 22 = 8.', 'The third side is 8 inches long.', 'Do not add the 30. It is all three sides together.'),
    w('is it enough?', 'Grandma sews a ribbon around a square tablecloth. Each side is 50 inches long. She has 180 inches of ribbon. Is that enough?', 'A square has 4 sides that are all the same: 50 + 50 + 50 + 50 = 200. | She needs 200 inches, but she has only 180 inches. | 200 − 180 = 20.', 'No. Grandma needs 20 more inches of ribbon.', 'Do not add only two sides. The ribbon goes all the way around.')],
  turn: [
    { q: 'A picture is a rectangle. It is 10 inches long and 4 inches wide. What is its perimeter?', a: '28 inches', why: 'Step 1: A rectangle has 2 long sides and 2 short sides.\nStep 2: 10 + 10 = 20, and 4 + 4 = 8.\nStep 3: 20 + 8 = 28, so the perimeter is 28 inches.', wrong: [['14 inches', 'That is only one long side and one short side.'], ['40 inches', 'That is the space inside. Go around the edge.'], ['24 inches', 'There are two short sides, 4 inches each.']] },
    { q: 'A shape has 5 sides. Each side is 3 feet long. What is the distance around it?', a: '15 feet', why: 'Step 1: There are 5 sides, and each one is 3 feet long.\nStep 2: Count by threes: 3, 6, 9, 12, 15.\nStep 3: The distance around the shape is 15 feet.', wrong: [['8 feet', 'Do not add 5 and 3. The 5 tells how many sides there are.'], ['12 feet', 'That is only 4 sides. There are 5.'], ['3 feet', 'That is only one side.']] }],
  tip: 'Walk around the shape in your mind. Add every side.' });

T('data', {
  emoji: '📊', title: 'Read a bar graph', re: 'bar|tallest|shortest|graph',
  about: 'Go to the top of a bar and read the number on the side. Then you can compare and add.',
  hook: 'You ask all the kids in your class, “Which fruit do you like best?” You get many answers. It is hard to read them all. So you draw one bar for each fruit. Now everyone can see fast what most kids like.',
  pic: null, ask: 'How many more kids like apples than pears?', fig: { k: 'bars', title: 'Fruit that we like best', rows: [['Apple', 10], ['Grapes', 8], ['Pear', 4]], max: 10, step: 2 }, cap: 'The numbers on the side tell how many kids.',
  bridge: 'You compared two bars. For this question, you need all of the bars.',
  steps: ['Find the bar for apples. It goes up to 10.', 'Find the bar for pears. It goes up to 4.', '“How many more” asks how far apart 10 and 4 are: 10 − 4 = 6.'],
  ans: '6 more kids like apples than pears.',
  watch: [
    w('all of the bars', 'How many trees did the town plant in all?', 'Read each bar: 15 oak trees, 20 pine trees and 10 maple trees. | “In all” means all together. So add: 15 + 20 + 10 = 45.', 'The town planted 45 trees in all.', 'Do not say 3. That is how many kinds of trees there are.', { fig: { k: 'bars', title: 'Trees in our town', rows: [['Oak', 15], ['Pine', 20], ['Maple', 10]], max: 20, step: 5 } }),
    w('a bar between two lines', 'The numbers on the side of a graph are 0, 2, 4, 6 and 8. The top of a bar is right in the middle between 4 and 6. What number does the bar show?', 'The numbers go up by 2. | The bar is higher than 4, but it is not at 6. | The number in the middle between 4 and 6 is 5.', 'The bar shows 5.', 'Do not just take the number that is near the top. Look between the lines.')],
  turn: [
    { q: 'A graph shows 12 votes for soccer, 5 votes for tennis and 3 votes for golf. How many more votes does soccer have than tennis and golf together?', a: '4', why: 'Step 1: Put tennis and golf together: 5 + 3 = 8.\nStep 2: Compare with soccer: 12 − 8 = 4.\nStep 3: Soccer has 4 more votes.', wrong: [['7', 'You compared soccer only with tennis. Golf has votes, too.'], ['20', 'These are all of the votes.'], ['8', 'That is tennis and golf together.']] },
    { q: 'A graph shows pets. The bar for fish is the shortest bar. What does this tell you?', a: 'The fewest kids have fish.', why: 'Step 1: Each bar shows how many kids have that pet.\nStep 2: The shortest bar shows the smallest number.\nStep 3: So the fewest kids have fish.', wrong: [['Fish are the smallest pets.', 'The bar tells how many, not how large.'], ['No kid has fish.', 'Then there is no bar at all.'], ['Most kids have fish.', 'Then the bar is the tallest one.']] }],
  lead: 'You can read bars now. Next, you read graphs with little pictures.', tip: 'Read the title first. Then go to the top of the bar.' }, {
  emoji: '⭐', title: 'Picture graphs and tables', re: 'picture|table|stands for|kids were asked|degrees',
  about: 'In a picture graph, one picture can stand for more than one thing. The key tells you how many.',
  hook: 'A picture graph uses little pictures, such as stars. One star can stand for 1 book. But it can also stand for 2, 5 or 10 books! So always look at the key. It tells you what one picture stands for.',
  pic: null, ask: 'How many books did Ann read?', fig: { k: 'picto', title: 'Books that we read', rows: [['Ann', 4], ['Ben', 3], ['Cal', 1]], per: 5, unit: 'books' }, cap: 'The key is below the graph.',
  bridge: 'The key told you what one picture stands for. A table shows the numbers themselves.',
  steps: ['Read the key. Each star stands for 5 books.', 'Ann has 4 stars.', 'Count by fives, one time for each star: 5, 10, 15, 20.'],
  ans: 'Ann read 20 books.',
  watch: [
    w('a number is missing', 'A class collected 50 cans in 3 days. How many cans did it collect on Friday?', 'Add the days that you know: 18 + 15 = 33. | All three days are 50 cans. | 50 − 33 = 17.', 'The class collected 17 cans on Friday.', 'Do not write 33. That is only Wednesday and Thursday.', { fig: { k: 'tbl', h: ['Day', 'Cans'], rows: [['Wednesday', '18'], ['Thursday', '15'], ['Friday', '?']] } }),
    w('draw the stars', 'In a graph, one star stands for 2 books. Dee read 14 books. How many stars does she draw?', 'Count by twos up to 14: 2, 4, 6, 8, 10, 12, 14. | That is 7 jumps. So she needs 7 stars.', 'Dee draws 7 stars.', 'Do not draw 14 stars. Each star stands for 2 books.')],
  turn: [
    { q: 'In a graph, one smiley face stands for 10 kids. The row for pizza has 6 smiley faces. How many kids like pizza?', a: '60', why: 'Step 1: Each smiley face stands for 10 kids.\nStep 2: There are 6 smiley faces. Count by tens: 10, 20, 30, 40, 50, 60.\nStep 3: So 60 kids like pizza.', wrong: [['6', 'That is how many smiley faces there are. Each one stands for 10 kids.'], ['16', 'Do not add 10 and 6. Count by tens.'], ['50', 'Count again. There are 6 smiley faces.']] },
    { q: 'In a graph, one picture stands for 2 apples. Monday has 8 pictures, and Tuesday has 5 pictures. How many more apples does Monday have?', a: '6', why: 'Step 1: Monday has 3 more pictures than Tuesday: 8 − 5 = 3.\nStep 2: Each picture stands for 2 apples: 2 + 2 + 2 = 6.\nStep 3: So Monday has 6 more apples.', wrong: [['3', 'There are 3 more pictures. But each one stands for 2 apples.'], ['13', 'You added the pictures. How many more apples does Monday have?'], ['16', 'That is how many apples Monday has.']] }],
  tip: 'First ask: What does one picture stand for?' });

}
