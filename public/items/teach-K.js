/* Kindergarten math lessons in three short pages (the idea, watch me, your turn), written the way an experienced teacher explains (Nehal, 2027-01-01).
   Loaded after teach-1.js. The text is read aloud: very short sentences, about 10 words. Changed text needs new clips. Holds no questions. */
{
const L = window.OWL_LESSONS['K'];
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-K: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-K: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });

T('count', {
  emoji: '🍓', title: 'Count each thing one time', re: 'how many|count|number',
  about: 'Touch each thing one time and say one number. The last number tells how many there are.',
  hook: 'You have some berries on your plate. How many are there? Touch one berry. Say “one.” Touch the next berry. Say “two.” Go on until you touch them all. The last number tells you how many.',
  pic: null, ask: 'How many berries are there?', fig: { k: 'crew', rows: [['🍓', 8]] }, cap: 'Start with the first berry.',
  bridge: 'You counted one kind of thing. Now count two kinds.',
  steps: ['Touch each berry. Say one number.', 'Count: 1, 2, 3, 4, 5, 6, 7, 8.', 'The last number is 8.'],
  ans: 'There are 8 berries.',
  watch: [
    w('two kinds', 'How many bugs are there in all?', 'Count the ladybugs: 1, 2, 3, 4, 5. | Keep going with the bees: 6, 7, 8, 9. | The last number is 9.', 'There are 9 bugs in all.', 'Do not start again at 1. Keep going.', { fig: { k: 'crew', rows: [['🐞', 5], ['🐝', 4]] } }),
    w('zero', 'Mia has 3 cookies. She eats all 3. How many cookies are left?', 'Mia eats every cookie. | No cookie is left. | The number for none is zero.', 'Zero cookies are left.', 'Do not say 3. She ate them all.')],
  turn: [
    { q: 'How many bananas are there? 🍌 🍌 🍌 🍌 🍌 🍌', a: '6', why: 'Step 1: Touch each banana one time.\nStep 2: Count: 1, 2, 3, 4, 5, 6.\nStep 3: The last number is 6.', wrong: [['5', 'You missed one. Touch each banana.'], ['7', 'You touched one banana two times.'], ['4', 'Keep going. There are more bananas.']] },
    { q: 'A box has 2 red pens and 3 blue pens. How many pens is that?', a: '5', why: 'Step 1: Count the red pens: 1, 2.\nStep 2: Keep going: 3, 4, 5.\nStep 3: That is 5 pens.', wrong: [['3', 'Those are only the blue pens.'], ['2', 'Those are only the red pens.'], ['6', 'You counted one pen two times.']] }],
  lead: 'You can count things. What if the things move? That comes next.', tip: 'One touch, one number.' }, {
  emoji: '🔵', title: 'Move them. Is it still the same?', re: 'move|circle|row|left over|needs? |each',
  about: 'When you move things, the number stays the same. It changes only when things come or go.',
  hook: 'You have 7 blocks in a row. Now push them into a circle. It looks new! But did a block come? No. Did a block go away? No. So there are still 7 blocks.',
  pic: null, ask: 'Do both rows have the same number?', fig: { k: 'crew', rows: [['🔴', 6, 'A'], ['🔵', 6, 'B']] }, cap: 'The colors are not the same.',
  bridge: 'The color did not change the number. Does moving change it?',
  steps: ['Count Row A. There are 6 buttons.', 'Count Row B. There are 6 buttons, too.', '6 and 6 are the same.'],
  ans: 'Yes. Both rows have 6 buttons.',
  watch: [
    w('move them', 'Ty has 5 toy cars in a row. He puts them in a box. How many cars are in the box?', 'He only moves the cars. | No car came, and no car went away. | There are still 5 cars.', '5 cars are in the box.', 'Do not count again. Nothing came or went.'),
    w('one for each', 'There are 4 kids. Each kid needs 1 spoon. How many spoons do they need?', 'Give 1 spoon to each kid. | 4 kids: 1, 2, 3, 4 spoons.', 'They need 4 spoons.', 'Do not leave a kid out.')],
  turn: [
    { q: 'Ava has 9 stones in a row. She makes a circle with them. How many stones does she have now?', a: '9', why: 'Step 1: She only moves the stones.\nStep 2: No stone came or went.\nStep 3: She still has 9 stones.', wrong: [['10', 'No new stone came.'], ['8', 'No stone went away.'], ['0', 'The stones are still there.']] },
    { q: 'There are 6 dogs. Each dog gets 1 bone. How many bones do they need?', a: '6', why: 'Step 1: Give 1 bone to each dog.\nStep 2: 6 dogs need 6 bones.', wrong: [['1', 'That is only for one dog.'], ['7', 'Then one bone is left over.'], ['5', 'Then one dog has no bone.']] }],
  tip: 'Nothing came? Nothing went? It is the same.' });

T('seq', {
  emoji: '🪜', title: 'Count on and count back', re: 'next|after|before|missing|back|count on|ones',
  about: 'Each number is 1 more than the one before. When you count back, each number is 1 less.',
  hook: 'You walk up some steps. Each step is one higher. Numbers work the same way. 5, 6, 7. Each number is 1 more. You can go back down, too. 7, 6, 5.',
  pic: null, ask: 'Which number is missing?', fig: { k: 'path', v: [13, 14, null, 16, 17] }, cap: 'Each number is 1 more.',
  bridge: 'You counted on. Now look at what comes after a 9.',
  steps: ['Say the numbers: 13, 14.', 'After 14 comes 15.', 'Then comes 16. That fits.'],
  ans: '15 is missing.',
  watch: [
    w('after a 9', 'Leo counts 47, 48, 49. What number comes next?', 'After a 9, a new ten starts. | After forty-nine comes fifty.', 'The next number is 50.', 'Do not say “forty-ten.” Say “fifty.”'),
    w('count back', 'A rocket counts down: 10, 9, 8. What number comes next?', 'Count back means 1 less. | 1 less than 8 is 7.', 'The next number is 7.', 'Do not say 9. You go back.')],
  turn: [
    { q: 'What number comes right after 18?', a: '19', why: 'Step 1: Count: 16, 17, 18.\nStep 2: After 18 comes 19.', wrong: [['17', '17 comes before 18.'], ['20', 'That is too far. Go only 1 more.'], ['81', 'You mixed up the digits.']] },
    { q: 'What number comes right before 12?', a: '11', why: 'Step 1: Count: 9, 10, 11, 12.\nStep 2: You say 11 right before 12.', wrong: [['13', '13 comes after 12.'], ['10', 'That is two numbers before 12.'], ['21', 'You mixed up the digits.']] }],
  lead: 'You can count by ones. Next, count by tens!', tip: 'Say it out loud. Your ears help you.' }, {
  emoji: '🖐️', title: 'Count by tens', re: 'tens|\\d0, \\d0',
  about: 'Count by tens: 10, 20, 30, up to 100. Each number is 10 more.',
  hook: 'Hold up all of your fingers. That is 10. A friend does it, too. That is 20. One more friend makes 30. You did not count each finger. You counted by tens! That is fast.',
  pic: null, ask: 'Each long block has 10 cubes. How many cubes are there?', fig: { k: 'blocks', h: 0, t: 4, o: 0 }, cap: 'There are 4 long blocks.',
  bridge: 'You counted blocks by tens. You can start at any ten.',
  steps: ['Each long block is 10.', 'Touch the 4 long blocks. Say 10, 20, 30, 40.', 'The last number is 40.'],
  ans: 'There are 40 cubes.',
  watch: [
    w('start at 50', 'Count by tens: 50, 60, 70. What comes next?', 'Each number is 10 more. | After 70 comes 80.', 'The next number is 80.', 'Do not say 71. That is only 1 more.'),
    w('up to 100', 'Ana counts by tens. She says 90. What comes next?', '90 is 9 tens. | One more ten makes 10 tens. | 10 tens is 100.', 'The next number is 100.', 'Do not say “ninety-ten.” Say “one hundred.”')],
  turn: [
    { q: 'Count by tens: 20, 30, 40. What comes next?', a: '50', why: 'Step 1: Each number is 10 more.\nStep 2: After 40 comes 50.', wrong: [['41', 'That is only 1 more.'], ['60', 'You left out a number.'], ['30', 'You said 30 already. Go on.']] },
    { q: 'A bag has 10 apples. How many apples are in 3 bags?', a: '30', why: 'Step 1: Each bag has 10 apples.\nStep 2: Count by tens: 10, 20, 30.\nStep 3: That is 30 apples.', wrong: [['3', 'That is how many bags there are.'], ['13', 'Each bag has 10 apples. Count by tens.'], ['20', 'Those are only 2 bags.']] }],
  tip: '10, 20, 30. Each time 10 more.' });

T('cmp', {
  emoji: '🧦', title: 'More, fewer or the same', re: 'more|fewer|less|greater|most|fewest|bigger|smallest|same|enough|between',
  about: 'Match two groups. The group with some left over has more.',
  hook: 'There are some dogs and some bones. Are there enough bones? Give one bone to each dog. Is a dog left with no bone? Then there are more dogs. So match them, one by one.',
  pic: null, ask: 'Are there more cats or more fish?', fig: { k: 'crew', rows: [['🐱', 7], ['🐟', 5]] }, cap: 'Match each fish with one cat.',
  bridge: 'You matched two groups. You can also use numbers.',
  steps: ['Count the cats. There are 7.', 'Count the fish. There are 5.', '2 cats have no fish. So 7 is more.'],
  ans: 'There are more cats than fish.',
  watch: [
    w('use numbers', 'Which number is more, 9 or 12?', 'Count: 9, 10, 11, 12. | You say 12 after 9. | The number you say later is more.', '12 is more than 9.', 'Do not look only at the 9. The 1 in 12 is a ten.'),
    w('big things', 'There are 2 big cows and 6 small bees. Are there more cows or more bees?', '“More” asks how many there are. | There are 2 cows and 6 bees. | 6 is more than 2.', 'There are more bees.', 'Do not look at how big they are. Count them.')],
  turn: [
    { q: 'Sue has 4 pears. Rob has 8 pears. Who has more pears?', a: 'Rob', why: 'Step 1: Count: 4, 5, 6, 7, 8.\nStep 2: You say 8 after 4. So 8 is more.\nStep 3: Rob has more pears.', wrong: [['Sue', 'You say 4 before 8. So 4 is less.'], ['They have the same', '4 and 8 are not the same number.'], ['You cannot tell', 'You can tell. Count both numbers.']] },
    { q: 'Which number is less than 10?', a: '7', why: 'Step 1: Less means you say it before 10.\nStep 2: 7, 8, 9, 10. You say 7 first.\nStep 3: So 7 is less than 10.', wrong: [['13', '13 comes after 10.'], ['10', 'That is the same number.'], ['18', '18 comes after 10.']] }],
  lead: 'You can compare numbers. Next, find places in a line.', tip: 'Left over? Then that group has more.' }, {
  emoji: '🏁', title: 'First, second, third', re: 'first|second|third|fourth|fifth|place|line|last',
  about: 'First, second, third, fourth and fifth tell a place in line.',
  hook: 'You stand in line for the slide. Who is at the front? That kid is first. The next one is second. Then comes third. Each kid has a place.',
  pic: null, ask: 'The line starts on the left. Which animal is third?', fig: { k: 'crew', mix: ['🐷', '🐰', '🐻', '🐵', '🐔'] }, cap: 'A pig, a bunny, a bear, a monkey and a hen stand in line.',
  bridge: 'You found a place in line. What if someone goes away?',
  steps: ['Start at the left. The pig is first.', 'The bunny is second.', 'The bear is third.'],
  ans: 'The bear is third.',
  watch: [
    w('someone goes', 'Kim is third in line. The first kid goes down the slide. What place does Kim have now?', '2 kids are in front of Kim. | 1 of them goes. Now 1 kid is in front. | So Kim is second.', 'Kim is second now.', 'Do not say fourth. Kim moves up, not back.'),
    w('the last one', '4 kids run a race. Ben is last. What place is Ben?', 'Say the places: first, second, third, fourth. | There are only 4 kids. | So the last one is fourth.', 'Ben is fourth.', 'Do not say fifth. There are only 4 kids.')],
  turn: [
    { q: 'What place comes right after third?', a: 'fourth', why: 'Step 1: Say: first, second, third, fourth.\nStep 2: Fourth comes right after third.', wrong: [['second', 'Second comes before third.'], ['fifth', 'That is too far. Go only one more.'], ['first', 'First is at the front.']] },
    { q: 'Jo is second in line. How many kids are in front of Jo?', a: '1', why: 'Step 1: The first kid is at the front.\nStep 2: Jo is right behind.\nStep 3: So 1 kid is in front of Jo.', wrong: [['2', 'Do not count Jo.'], ['0', 'Then Jo is first.'], ['3', 'Then Jo is fourth.']] }],
  tip: 'Start at the front. Say each place.' });

T('pat', {
  emoji: '🥁', title: 'What comes next?', re: 'pattern|next|again|missing|row',
  about: 'In a pattern, the same part comes again and again.',
  hook: 'Clap, tap. Clap, tap. Clap. What comes next? Tap! You hear the same part again and again. That is a pattern. Patterns can be sounds, colors or shapes.',
  pic: null, ask: 'What comes next?', fig: { k: 'crew', mix: ['🍎', '🍐', '🍐', '🍎', '🍐', '🍐', '🍎', '❓'] }, cap: 'Say it: apple, pear, pear.',
  bridge: 'You looked at the end of a pattern. Now look in the middle.',
  steps: ['Find the part that comes again: apple, pear, pear.', 'The last picture is an apple.', 'After an apple comes a pear.'],
  ans: 'A pear comes next.',
  watch: [
    w('one is missing', 'Which picture is missing?', 'Say the start: sun, star. Sun, star. | After each sun comes a star. | So a star is missing.', 'A star is missing.', 'Do not look at just one side. Look at both sides.', { fig: { k: 'crew', mix: ['🌞', '⭐', '🌞', '⭐', '🌞', '❓', '🌞', '⭐'] } }),
    w('it grows', 'Mia builds towers. They have 1, 2 and 3 blocks. How many blocks does the next tower have?', 'Each tower has 1 more block. | 1 more than 3 is 4.', 'The next tower has 4 blocks.', 'Do not start again at 1. The towers grow.')],
  turn: [
    { q: 'What comes next? hat, sock, hat, sock, hat, ?', a: 'sock', why: 'Step 1: The part is hat, sock.\nStep 2: The last one is a hat.\nStep 3: After a hat comes a sock.', wrong: [['hat', 'A hat was just there.'], ['shoe', 'There is no shoe in this pattern.'], ['glove', 'There is no glove in this pattern.']] },
    { q: 'Which part comes again? red, red, green, red, red, green', a: 'red, red, green', why: 'Step 1: Start with the first color.\nStep 2: Red, red, green. Then it starts again.\nStep 3: So the part is red, red, green.', wrong: [['red, green', 'There are two reds each time.'], ['red, red', 'Green belongs to the part, too.'], ['green, red', 'The pattern starts with red.']] }],
  tip: 'Say it out loud. Listen for the part.' });

T('teen', {
  emoji: '🖍️', title: 'Ten and some more', re: 'ten|more|ones|teen|number',
  about: 'The numbers 11 to 19 are one ten and some more ones.',
  hook: 'A full box has 10 crayons. Next to it are 3 more crayons. Do you have to count them all? No! You know that the box has 10. So say 10. Then count on: 11, 12, 13.',
  pic: null, ask: 'How many dots are there?', fig: { k: 'ten', a: 10, b: 5, two: 1 }, cap: 'The first frame is full. That is 10 dots.',
  bridge: 'You saw a ten and some ones. Now write the number.',
  steps: ['The full frame has 10 dots.', 'Count on: 11, 12, 13, 14, 15.', '15 is 1 ten and 5 ones.'],
  ans: 'There are 15 dots.',
  watch: [
    w('write it', 'Dan has 1 ten and 7 ones. What number is that?', 'Write 1 for the one ten. | Then write 7 for the ones. | That makes 17.', 'The number is 17.', 'Do not write 71. The ten comes first.'),
    w('break it', '12 kids want to ride. A boat has 10 seats. How many kids have no seat?', '12 is 10 and 2 more. | 10 kids get a seat. | 2 kids are left.', '2 kids have no seat.', 'Do not say 12. Most kids get a seat.')],
  turn: [
    { q: 'What number is 10 and 4 more?', a: '14', why: 'Step 1: Start at 10.\nStep 2: Count on 4: 11, 12, 13, 14.\nStep 3: 10 and 4 more is 14.', wrong: [['104', 'That is much too big. Count on from 10.'], ['41', 'That is 4 tens and 1 one.'], ['5', 'The 1 is a ten. It is not just 1.']] },
    { q: '18 is 1 ten and how many ones?', a: '8', why: 'Step 1: 18 is 1 ten and some ones.\nStep 2: The 8 tells the ones.\nStep 3: So there are 8 ones.', wrong: [['1', 'The 1 tells the ten.'], ['10', 'That is the ten. Look at the ones.'], ['9', 'Look at the last digit of 18.']] }],
  tip: 'Say 10 first. Then count on.' });

T('facts', {
  emoji: '➕', title: 'Put together', re: '\\+|more come|in all|add|together|same as',
  about: 'Adding puts two groups together. Start with the bigger number and count on.',
  hook: 'You have 6 grapes. You get 2 more. Now put them together. You do not need to start at 1. You know that there are 6. So count on: 7, 8. That is adding. The sign is +.',
  pic: null, ask: 'How many dots are there in all?', fig: { k: 'ten', a: 5, b: 3, two: 0 }, cap: 'There are yellow dots and red dots.',
  bridge: 'You added with a picture. Now add with a story.',
  steps: ['There are 5 yellow dots.', 'Count on for 3 red dots: 6, 7, 8.', '5 + 3 = 8.'],
  ans: 'There are 8 dots in all.',
  watch: [
    w('start with the bigger one', '2 kids play ball. 7 more kids come. How many kids play now?', 'Start with the bigger number, 7. | Count on 2 more: 8, 9. | 2 + 7 = 9.', '9 kids play now.', 'Do not count 7 again. Say 8 next.'),
    w('add zero', 'Ann has 4 shells. She finds 0 more. How many shells does she have?', '0 more means no new shell. | The number stays the same. | 4 + 0 = 4.', 'Ann has 4 shells.', 'Do not say 0. She still has her shells.')],
  turn: [
    { q: '6 + 3 = ?', a: '9', why: 'Step 1: Start at 6.\nStep 2: Count on 3: 7, 8, 9.\nStep 3: 6 + 3 = 9.', wrong: [['3', 'You took away. The sign + means add.'], ['8', 'You counted on only 2.'], ['10', 'You counted on 4. Count on only 3.']] },
    { q: 'Gus has 4 toy cars. He gets 4 more. How many does he have now?', a: '8', why: 'Step 1: Start at 4.\nStep 2: Count on 4: 5, 6, 7, 8.\nStep 3: Gus has 8 toy cars.', wrong: [['4', 'That is before he gets more.'], ['0', 'He gets cars. He does not lose them.'], ['7', 'You counted 4 again. Say 5 next.']] }],
  lead: 'You can put together. Next, take away.', tip: 'Start with the bigger number.' }, {
  emoji: '➖', title: 'Take away', re: '−|take away|left|fly away|eats|minus',
  about: 'Taking away makes a number smaller. Count back to find what is left.',
  hook: 'There are 8 birds on a fence. 2 birds fly away. Are there more birds now, or fewer? Fewer! So take away. Count back from 8: 7, 6. The sign is −.',
  pic: null, ask: 'How many apples are left?', fig: { k: 'crew', rows: [['🍎', 9, '', 2]] }, cap: 'The crossed-out apples are gone.',
  bridge: 'You crossed out some apples. You can also count back.',
  steps: ['There were 9 apples.', '2 are gone.', 'Count the others: 7. So 9 − 2 = 7.'],
  ans: '7 apples are left.',
  watch: [
    w('count back', '10 kids are on a bus. 4 kids get off. How many kids are still on the bus?', 'Start at 10. | Count back 4: 9, 8, 7, 6. | 10 − 4 = 6.', '6 kids are still on the bus.', 'Do not count the 10. Say 9 first.'),
    w('take them all', 'Ray has 5 nuts. He eats 5 nuts. How many nuts are left?', 'Ray eats all of the nuts. | No nut is left. | 5 − 5 = 0.', 'Zero nuts are left.', 'Do not say 5. That is before he eats.')],
  turn: [
    { q: '7 − 3 = ?', a: '4', why: 'Step 1: Start at 7.\nStep 2: Count back 3: 6, 5, 4.\nStep 3: 7 − 3 = 4.', wrong: [['10', 'You added. The sign − means take away.'], ['5', 'You counted back only 2.'], ['3', 'That is how many you take away.']] },
    { q: 'There are 6 bees. 1 bee flies away. How many bees are left?', a: '5', why: 'Step 1: One bee goes away.\nStep 2: 1 less than 6 is 5.\nStep 3: 5 bees are left.', wrong: [['7', 'The bee flies away. So do not add.'], ['6', 'That is before the bee flies away.'], ['1', 'That is how many bees fly away.']] }],
  tip: 'Taking away makes it smaller.' });

T('word', {
  emoji: '📖', title: 'Stories that put together', re: 'more|in all|together|both|gets|finds|come',
  about: 'Draw the story. When things come together, add.',
  hook: 'A story can have numbers in it. Listen to the story two times. Then draw it. Use one dot for each thing. Do things come together? Then you add.',
  pic: null, ask: '4 ducks swim. 3 more ducks come. How many ducks are there now?', fig: { k: 'crew', rows: [['🦆', 4], ['🦆', 3]] }, cap: 'The second row shows the new ducks.',
  bridge: 'You added the new ducks. Now a story tells about two people.',
  steps: ['Start with 4 ducks.', '3 more come. Count on: 5, 6, 7.', '4 + 3 = 7.'],
  ans: 'There are 7 ducks now.',
  watch: [
    w('two kids', 'Lia has 2 balls. Tom has 5 balls. How many balls do they have together?', '“Together” means put them in one group. | Start at 5. Count on: 6, 7. | 2 + 5 = 7.', 'They have 7 balls together.', 'Do not say 5. Those are only Tom’s balls.'),
    w('more than', 'Ned has 3 pens. Uma has 2 more pens than Ned. How many pens does Uma have?', 'Uma has as many as Ned, and 2 more. | Start at 3. Count on: 4, 5.', 'Uma has 5 pens.', 'Do not say 2. That is only how many more.')],
  turn: [
    { q: '6 kids sit at a table. 2 more kids come. How many kids are there now?', a: '8', why: 'Step 1: Start with 6 kids.\nStep 2: 2 more come: 7, 8.\nStep 3: There are 8 kids now.', wrong: [['4', 'The kids come. So do not take away.'], ['6', 'That is before the 2 kids come.'], ['7', 'You counted on only 1.']] },
    { q: 'Ida has 3 red hats and 1 blue hat. How many hats does she have?', a: '4', why: 'Step 1: Put the hats together.\nStep 2: Start at 3. Count on 1: 4.\nStep 3: Ida has 4 hats.', wrong: [['3', 'Those are only the red hats.'], ['2', 'Put the hats together. Do not take away.'], ['5', 'You counted on 2. Count on only 1.']] }],
  lead: 'In some stories, things go away. That comes next.', tip: 'Draw one dot for each thing.' }, {
  emoji: '🎈', title: 'Stories that take away', re: 'left|away|ate|gave|gives|eats|popped|pop|flew|home|at first|fewer',
  about: 'When things go away in a story, take away.',
  hook: 'You have 5 balloons. Pop! One is gone. Now you have fewer. So take away. Listen for words like “eats,” “gives” and “fly away.” Then ask: What is left?',
  pic: null, ask: 'There are 8 cookies. The kids eat 3. How many cookies are left?', fig: { k: 'crew', rows: [['🍪', 8, '', 3]] }, cap: 'The crossed-out cookies are gone.',
  bridge: 'Here the cookies went away one time. Now there are two steps.',
  steps: ['Start with 8 cookies.', 'Take away 3: 7, 6, 5.', '8 − 3 = 5.'],
  ans: '5 cookies are left.',
  watch: [
    w('two steps', '3 frogs sit on a log. 3 more hop on. Then 2 hop off. How many frogs are on the log now?', 'More frogs come: 3 + 3 = 6. | Some frogs go: 6 − 2 = 4.', '4 frogs are on the log now.', 'Do not stop at 6. 2 frogs hop off.'),
    w('how many went?', 'Meg has 7 stickers. She gives some away. Now she has 5. How many did she give away?', 'Start at 7. Go back to 5. | 6, 5. That is 2 less.', 'Meg gave 2 stickers away.', 'Do not say 5. Those are still there.')],
  turn: [
    { q: 'Al has 9 grapes. He eats 4. How many grapes are left?', a: '5', why: 'Step 1: Al eats some grapes. So take away.\nStep 2: Count back 4 from 9: 8, 7, 6, 5.\nStep 3: 5 grapes are left.', wrong: [['13', 'Al eats the grapes. So do not add.'], ['4', 'That is how many he eats.'], ['6', 'You counted back only 3.']] },
    { q: '2 cats sleep. 4 more cats come. Then 1 cat goes away. How many cats are there now?', a: '5', why: 'Step 1: More cats come: 2 + 4 = 6.\nStep 2: One cat goes away: 6 − 1 = 5.\nStep 3: There are 5 cats now.', wrong: [['6', 'That is before one cat goes away.'], ['7', 'One cat goes away. It does not come.'], ['4', 'You took away 2. Take away only 1.']] }],
  tip: 'Ask: Do they come, or do they go?' });

T('ten', {
  emoji: '🔟', title: 'Number partners', re: 'make|makes|parts?|partners|and|\\+|=',
  about: 'Two numbers can go together to make one bigger number. 10 is made of 9 and 1, 8 and 2, and more.',
  hook: 'Hold up 10 fingers. Put 1 finger down. How many are up? 9! So 9 and 1 make 10. Put one more down. Now 8 and 2 make 10. 8 and 2 are partners of 10.',
  pic: null, ask: 'The whole is 7. One part is 5. What is the other part?', fig: { k: 'bond', w: 7, a: 5, b: null }, cap: 'Two parts make the whole.',
  bridge: 'You found one missing part. There is more than one way to make a number.',
  steps: ['Start with the part you know: 5.', 'Count on to 7: 6, 7. That is 2.', '5 and 2 make 7.'],
  ans: 'The other part is 2.',
  watch: [
    w('more than one way', 'Jan has 5 apples and 2 bowls. How can she put the apples in the bowls?', '4 and 1 make 5. | 3 and 2 make 5, too. | 5 and 0 make 5. One bowl is empty.', 'Jan can use 4 and 1, or 3 and 2, or 5 and 0.', 'Do not use 3 and 3. That makes 6.'),
    w('both sides', 'Is this true? 6 + 2 = 5 + 3', '6 and 2 make 8. | 5 and 3 make 8, too. | Both sides are 8.', 'Yes, it is true.', 'Do not look at just one side. Find both.')],
  turn: [
    { q: 'What number goes with 9 to make 10?', a: '1', why: 'Step 1: Start at 9.\nStep 2: Count on to 10: 10. That is 1 more.\nStep 3: 9 and 1 make 10.', wrong: [['2', '9 and 2 is 11. That is too many.'], ['10', '10 is the whole. Find the part.'], ['9', '9 and 9 is much more than 10.']] },
    { q: 'Which two numbers make 6?', a: '4 and 2', why: 'Step 1: Put each pair together.\nStep 2: Start at 4. Count on 2: 5, 6.\nStep 3: 4 and 2 make 6.', wrong: [['4 and 3', 'That makes 7.'], ['3 and 2', 'That makes 5.'], ['6 and 1', 'That makes 7.']] }],
  lead: 'You know some partners. Next, use a ten frame.', tip: 'Use your 10 fingers.' }, {
  emoji: '🔲', title: 'Ten frames', re: 'ten frame|frame|how many more|fill',
  about: 'A ten frame has 10 boxes. The empty boxes show how many more you need.',
  hook: 'Look at an egg carton with room for 10 eggs. 6 eggs are in it. Which spots are empty? Count them: 1, 2, 3, 4. So you need 4 more eggs to fill it.',
  pic: null, ask: 'How many more dots fill the frame?', fig: { k: 'ten', a: 8, b: 0, two: 0 }, cap: 'The frame has 10 boxes.',
  bridge: 'You counted empty boxes. Now do it in your head.',
  steps: ['There are 8 dots now.', 'Count the empty boxes: 1, 2.', '8 and 2 make 10.'],
  ans: '2 more dots fill the frame.',
  watch: [
    w('no picture', 'A game needs 10 cards. Bo has 7 cards. How many more cards does Bo need?', 'Start at 7. | Count on to 10: 8, 9, 10. | That is 3 more.', 'Bo needs 3 more cards.', 'Do not say 10. Bo has some cards already.'),
    w('two colors', 'A frame is full. 5 dots are red. The others are blue. How many dots are blue?', 'A full frame has 10 dots. | 5 and how many more make 10? | 5 and 5 make 10.', '5 dots are blue.', 'Do not say 10. That is all of the dots.')],
  turn: [
    { q: 'A ten frame has 6 dots. How many boxes are empty?', a: '4', why: 'Step 1: A ten frame has 10 boxes.\nStep 2: Count on from 6: 7, 8, 9, 10. That is 4.\nStep 3: 4 boxes are empty.', wrong: [['6', 'Those are the boxes with a dot.'], ['10', 'That is all of the boxes.'], ['3', '6 and 3 make 9. You need 10.']] },
    { q: 'Ivy wants 10 beads. She has 9. How many more does she need?', a: '1', why: 'Step 1: Start at 9.\nStep 2: One more is 10.\nStep 3: Ivy needs 1 more bead.', wrong: [['9', 'That is how many she has.'], ['2', '9 and 2 is 11. That is too many.'], ['10', 'She has some beads already.']] }],
  tip: 'Count the empty boxes.' });

T('shapes', {
  emoji: '🔺', title: 'Flat shapes', re: 'sides?|corners?|square|triangle|circle|rectangle|hexagon|above|below|under|next to',
  about: 'Count the sides and the corners. They tell you the name of the shape.',
  hook: 'Look at a slice of pizza. It has 3 sides. It is a triangle. Look at a door. It has 4 sides. It is a rectangle. A clock can be round. It is a circle. A circle has no corners.',
  pic: null, ask: 'Which shape is the square?', fig: { k: 'shapes', list: ['triangle', 'rectangle', 'square', 'circle'] }, cap: 'The shapes have the letters A, B, C and D.',
  bridge: 'You found a shape in a picture. Now use clues.',
  steps: ['A square has 4 sides. They are all the same.', 'Shapes B and C have 4 sides.', 'The sides of B are not all the same. So it is C.'],
  ans: 'Shape C is the square.',
  watch: [
    w('use clues', 'I have 3 corners. My sides are straight. What shape am I?', 'A circle has no corners. | A square has 4 corners. | A triangle has 3 corners.', 'I am a triangle.', 'Do not guess. Count the corners.'),
    w('turn it', 'Ron turns a square. Now it stands on one corner. Is it still a square?', 'Count the sides. There are still 4. | They are still all the same. | Turning does not change a shape.', 'Yes, it is still a square.', 'Do not look at how it stands. Count the sides.')],
  turn: [
    { q: 'How many corners does a rectangle have?', a: '4', why: 'Step 1: Draw a rectangle.\nStep 2: Put a dot on each corner.\nStep 3: There are 4 dots. So it has 4 corners.', wrong: [['3', 'A triangle has 3 corners.'], ['0', 'A circle has no corners.'], ['2', 'Go all the way around. There are more.']] },
    { q: 'Which shape is round?', a: 'a circle', why: 'Step 1: A round shape has no straight sides.\nStep 2: A circle has no sides and no corners.\nStep 3: So it is a circle.', wrong: [['a square', 'A square has 4 straight sides.'], ['a triangle', 'A triangle has 3 straight sides.'], ['a hexagon', 'A hexagon has 6 straight sides.']] }],
  lead: 'These shapes are flat. Next come shapes you can hold.', tip: 'Count the sides. Count the corners.' }, {
  emoji: '⚽', title: 'Shapes you can hold', re: 'solid|cube|sphere|cone|cylinder|prism|ball|box|can |roll|stack|flat',
  about: 'A ball is a sphere, a can is a cylinder and a block is a cube. They are solid, not flat.',
  hook: 'Pick up a ball. You can hold it! It is not flat like paper. A ball is a sphere. A can is a cylinder. A block is a cube. A party hat is a cone.',
  pic: null, ask: 'Which one is a sphere?', fig: { k: 'crew', mix: ['🎲', '🥫', '🏀'] }, cap: 'You see a cube, a can and a ball.',
  bridge: 'You know the names. Now see which ones can roll.',
  steps: ['A sphere is round all over.', 'The cube has flat sides.', 'The can has two flat ends.', 'The ball is round all over.'],
  ans: 'The ball is a sphere.',
  watch: [
    w('roll it', 'Can a cube roll?', 'Things roll when they are round. | A cube has only flat sides. | So it cannot roll.', 'No, a cube cannot roll.', 'Do not think that all toys roll.'),
    w('find it', 'Which solid shape looks like a soup can?', 'A soup can has a round side. | It has a flat top and a flat bottom. | That is a cylinder.', 'A soup can looks like a cylinder.', 'Do not say cone. A cone has a point.')],
  turn: [
    { q: 'What shape is a toy block with 6 flat sides, all the same?', a: 'a cube', why: 'Step 1: A cube has 6 flat sides.\nStep 2: They are all the same.\nStep 3: So the block is a cube.', wrong: [['a sphere', 'A sphere has no flat sides.'], ['a cone', 'A cone has a point.'], ['a cylinder', 'A cylinder has a round side.']] },
    { q: 'Which solid shape has a point?', a: 'a cone', why: 'Step 1: Think of a party hat.\nStep 2: It has a round bottom and a point.\nStep 3: That is a cone.', wrong: [['a sphere', 'A sphere is round all over.'], ['a cylinder', 'A cylinder has two flat ends.'], ['a ball', 'A ball has no point.']] }],
  tip: 'Flat sides stack. Round sides roll.' });

T('build', {
  emoji: '🏠', title: 'Make new shapes',
  about: 'Small shapes can make bigger shapes. You can also cut a shape into parts.',
  hook: 'Put a triangle on top of a square. Now you have a house! Small shapes can make a new shape. You can cut a shape, too. Then you get small shapes again.',
  pic: null, ask: 'You cut this square from corner to corner. What do you get?', fig: { k: 'shp', h: 4, u: 34, s: [{ p: [[0, 0], [4, 0], [4, 4], [0, 4]], cut: [[0, 0, 4, 4]] }] }, cap: 'The dashed line shows the cut.',
  bridge: 'You cut a shape. Now build one with sticks.',
  steps: ['Look at one part.', 'Count its sides: 1, 2, 3.', '3 sides make a triangle. There are 2 parts.'],
  ans: 'You get 2 triangles.',
  watch: [
    w('use sticks', 'Eva makes a hexagon. Each side is 1 stick. How many sticks does she need?', 'A hexagon has 6 sides. | Each side needs 1 stick. | So she needs 6 sticks.', 'Eva needs 6 sticks.', 'Do not use 4 sticks. That makes a square.'),
    w('put together', 'Joe puts 3 squares in one row. What shape does he make?', 'Go around the outside. | There are 2 long sides and 2 short sides. | That is a rectangle.', 'Joe makes a rectangle.', 'Do not say square. It is longer one way.')],
  turn: [
    { q: 'How many sticks do you need for 2 triangles that do not touch?', a: '6', why: 'Step 1: One triangle needs 3 sticks.\nStep 2: Two triangles: 3 + 3 = 6.\nStep 3: You need 6 sticks.', wrong: [['3', 'That is only for one triangle.'], ['2', 'That is how many triangles there are.'], ['8', 'That is for 2 squares.']] },
    { q: 'You cut a rectangle down the middle. How many parts do you get?', a: '2', why: 'Step 1: You make one cut.\nStep 2: One cut makes 2 parts.', wrong: [['1', 'The cut makes two parts out of one.'], ['4', 'You need more than one cut for that.'], ['3', 'You need two cuts for that.']] }],
  tip: 'Draw it. Then count the sides.' });

T('meas', {
  emoji: '📏', title: 'Longer and shorter', re: 'long|longer|shorter|tall|taller|cubes|longest|shortest',
  about: 'Put two things next to each other. Both must start at the same line.',
  hook: 'Which is longer, your shoe or your hand? Put them next to each other. Both must start at the same line. Now look at the other end. The one that sticks out is longer.',
  pic: null, ask: 'How many cubes longer is the spoon than the key?', fig: { k: 'cubes', rows: [['Spoon', 6], ['Key', 2]] }, cap: 'Both start at the same line.',
  bridge: 'You compared two things. Now put three in order.',
  steps: ['The spoon is 6 cubes long.', 'The key is 2 cubes long.', 'Count the cubes that stick out: 4.'],
  ans: 'The spoon is 4 cubes longer than the key.',
  watch: [
    w('three things', 'The bus is longer than the car. The car is longer than the bike. Which one is the longest?', 'Draw a line for the bus. | The car gets a shorter line. | The bike gets the shortest line.', 'The bus is the longest.', 'Do not stop after one clue. Use both.'),
    w('no gaps', 'Zac puts blocks next to a book. There are gaps. Is that right?', 'The blocks must touch. | With gaps, he uses too few blocks.', 'No, the blocks must touch.', 'Do not leave gaps.')],
  turn: [
    { q: 'A stick is 8 cubes long. A pen is 5 cubes long. Which is shorter?', a: 'the pen', why: 'Step 1: Look at the numbers 8 and 5.\nStep 2: 5 is less than 8.\nStep 3: So the pen is shorter.', wrong: [['the stick', '8 cubes is more than 5 cubes.'], ['They are the same', '8 and 5 are not the same.'], ['You cannot tell', 'You can tell. Look at the numbers.']] },
    { q: 'A leaf is 3 cubes long. A feather is 1 cube longer. How long is the feather?', a: '4 cubes', why: 'Step 1: Start with 3 cubes.\nStep 2: 1 more is 4.\nStep 3: The feather is 4 cubes long.', wrong: [['2 cubes', 'That is 1 shorter.'], ['1 cube', 'That is only how much longer it is.'], ['3 cubes', 'That is the leaf.']] }],
  lead: 'You know long and short. Next comes heavy and light.', tip: 'Start at the same line.' }, {
  emoji: '⚖️', title: 'Heavy, light and full', re: 'heav|light|weigh|scale|holds?|full|measure',
  about: 'The heavier side of a scale goes down. A bigger cup can hold more.',
  hook: 'Hold a book in one hand. Hold a leaf in the other hand. Which hand goes down? The one with the book! It is heavier. A scale works like your two hands.',
  pic: null, ask: 'Which one is heavier?', fig: { k: 'bal', l: ['🍎', 1], r: ['🎈', 1], tilt: -1 }, cap: 'One side is down. One side is up.',
  bridge: 'You found out what is heavier. Now find out what holds more.',
  steps: ['Look for the side that is down.', 'The apple is down.', 'The heavier side goes down.'],
  ans: 'The apple is heavier than the balloon.',
  watch: [
    w('what holds more?', 'You fill a big pot with 6 cups of water. A small pot takes 2 cups. Which pot holds more?', 'The big pot takes 6 cups. | The small pot takes 2 cups. | 6 is more than 2.', 'The big pot holds more.', 'Do not guess. Count the cups.'),
    w('big but light', 'A big balloon and a small stone are on a scale. The stone goes down. Which one is heavier?', 'The heavier side goes down. | The stone goes down.', 'The stone is heavier.', 'Do not think that big things are always heavy.')],
  turn: [
    { q: 'Which one is the lightest?', a: 'a feather', why: 'Step 1: Light means easy to lift.\nStep 2: A feather is very easy to lift.\nStep 3: So the feather is the lightest.', wrong: [['a chair', 'A chair is hard to lift.'], ['a car', 'Nobody can lift a car.'], ['a bag of apples', 'That is heavier than a feather.']] },
    { q: 'You want to know which bag is heavier. What can you do?', a: 'Lift both bags.', why: 'Step 1: Heavy means hard to lift.\nStep 2: Lift both bags.\nStep 3: The one that is harder to lift is heavier.', wrong: [['Look at the color.', 'The color does not tell the weight.'], ['Count the bags.', 'That tells how many bags there are.'], ['Draw the bags.', 'A picture does not tell the weight.']] }],
  tip: 'Heavy goes down. Light goes up.' });

T('data', {
  emoji: '📊', title: 'Sort and count',
  about: 'Sort things into groups. Then count each group and compare.',
  hook: 'Look at a box full of toys. What is in it? Put the cars here. Put the balls there. Now you have groups. That is sorting. Then you can count each group.',
  pic: null, ask: 'Which pet has the most votes?', fig: { k: 'picto', title: 'Our class pet', icon: '🙂', per: 1, unit: 'votes', rows: [['Fish', 3], ['Bunny', 6], ['Bird', 4]] }, cap: 'Each picture is 1 vote.',
  bridge: 'You used a graph. Now sort some things first.',
  steps: ['Count each row.', 'Fish has 3. Bunny has 6. Bird has 4.', '6 is the most.'],
  ans: 'The bunny has the most votes.',
  watch: [
    w('sort them', 'How many of these can you eat?', 'You can eat an apple, a carrot and a cookie. | You cannot eat a shoe or a book. | Count the foods: 1, 2, 3.', 'You can eat 3 of them.', 'Do not count all of the pictures.', { fig: { k: 'crew', mix: ['🍎', '👟', '🥕', '📕', '🍪'] } }),
    w('how many more?', '7 kids like milk. 4 kids like juice. How many more kids like milk than juice?', 'Start at 4. | Count on to 7: 5, 6, 7. | That is 3 more.', '3 more kids like milk than juice.', 'Do not add 7 and 4. Find how many more.')],
  turn: [
    { q: 'A graph shows 5 sunny days and 2 rainy days. How many days is that in all?', a: '7', why: 'Step 1: “In all” means put them together.\nStep 2: Start at 5. Count on: 6, 7.\nStep 3: That is 7 days.', wrong: [['3', 'That is how many more sunny days there are.'], ['5', 'Those are only the sunny days.'], ['2', 'Those are only the rainy days.']] },
    { q: 'Red has 4 votes. Blue has 8 votes. Green has 1 vote. Which color has the fewest votes?', a: 'green', why: 'Step 1: Fewest means the smallest number.\nStep 2: 1 is the smallest number.\nStep 3: So green has the fewest votes.', wrong: [['red', '4 is more than 1.'], ['blue', '8 is the most, not the fewest.'], ['They are the same', 'The numbers are not the same.']] }],
  tip: 'Count each row. Then compare.' });

T('coins', {
  emoji: '🪙', title: 'Four coins',
  about: 'A penny is 1 cent, a nickel is 5 cents, a dime is 10 cents and a quarter is 25 cents.',
  hook: 'Look in a coin jar. Do you see a brown coin? That is a penny. The other coins are silver. The small one is a dime. The next one is a nickel. The big one is a quarter.',
  pic: null, ask: 'What are the names of these coins?', fig: { k: 'coins', list: ['p', 'n', 'd', 'q'], plain: 1 }, cap: 'The number tells the cents.',
  bridge: 'You know the names. Now find out how much they are worth.',
  steps: ['The brown one is a penny. It is 1 cent.', 'The next one is a nickel. It is 5 cents.', 'The smallest one is a dime. It is 10 cents.', 'The big one is a quarter. It is 25 cents.'],
  ans: 'They are a penny, a nickel, a dime and a quarter.',
  watch: [
    w('count pennies', 'Pat has 6 pennies. How many cents is that?', 'Each penny is 1 cent. | Count: 1, 2, 3, 4, 5, 6.', 'Pat has 6 cents.', 'Do not say 6 dollars. A penny is only 1 cent.'),
    w('small but worth more', 'Which coin is worth more, a nickel or a dime?', 'A nickel is 5 cents. | A dime is 10 cents. | 10 is more than 5.', 'A dime is worth more than a nickel.', 'Do not look at the size. Look at the cents.')],
  turn: [
    { q: 'Which coin is worth 5 cents?', a: 'a nickel', why: 'Step 1: Say what each coin is worth.\nStep 2: A nickel is 5 cents.\nStep 3: So it is a nickel.', wrong: [['a penny', 'A penny is 1 cent.'], ['a dime', 'A dime is 10 cents.'], ['a quarter', 'A quarter is 25 cents.']] },
    { q: 'Sam has 1 nickel and 1 penny. How many cents is that?', a: '6', why: 'Step 1: A nickel is 5 cents.\nStep 2: A penny is 1 more cent.\nStep 3: 5 and 1 is 6 cents.', wrong: [['2', 'That is how many coins he has.'], ['5', 'Add the penny, too.'], ['11', 'A nickel is 5 cents, not 10.']] }],
  tip: 'Brown is a penny. Silver is not.' });
}
