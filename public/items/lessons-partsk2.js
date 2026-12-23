/* K-2 math lesson series (2026-12-17): extra lesson parts in short sentences a parent can read aloud.
   Same format as lessons-parts3.js. Original Owlmark content; numbers checked by hand. Count out loud, one step at a time. */
{
const all = window.OWL_LESSONS || {};
const add = (g, id, ...parts) => { const L = all[g]; if (L && L[id]) L[id].parts = (L[id].parts || []).concat(parts); };

/* ---------------- Kindergarten ---------------- */
add('K', 'facts',
  { title: 'Taking away', re: '−|take away|left|fly away|eats', emoji: '🍎',
    hook: 'You have 5 apples. You eat 2. Taking away means some go away. How many are left?',
    pic: ['🍎🍎🍎🍎🍎', 'eat 2: 🍎🍎🍎 ✖✖', '3 apples are left', '5 − 2 = 3'], cap: 'Cross out the ones that go away. Count the rest.',
    steps: ['Show the starting number with fingers or objects: 5 apples.', 'Take away (cross out) the number that goes away: 2 apples are eaten.', 'Count what is left: 1, 2, 3.', 'Say it: 5 take away 2 is 3.'],
    watch: [{ q: '6 − 1 = ?', steps: ['Hold up 6 fingers.', 'Put 1 finger down.', 'Count the fingers still up: 1, 2, 3, 4, 5.', '6 − 1 = 5.'], a: '5', careful: 'Taking away makes the number SMALLER. If you get a bigger number, you added by mistake.' },
      { title: 'take away all', q: '4 − 4 = ?', steps: ['Start with 4 blocks.', 'Take away all 4.', 'Nothing is left.', '4 − 4 = 0.'], a: '0' }],
    ex: { q: '7 − 3 = ?', a: '4', why: 'Start with 7. 🍪🍪🍪🍪🍪🍪🍪\nCross out 3.\nCount what is left: 1, 2, 3, 4.\nWhy? Taking away leaves fewer.' }, wrong: ['10', '3', '5'],
    tip: 'Use snacks: eat some, count what is left!' });

add('K', 'word',
  { title: 'Take-away stories', re: 'left|away|ate|gave|popped|flew', emoji: '🎈',
    hook: 'Some stories put things together. Other stories take things away. Listen for words like "left," "flew away" and "ate."',
    pic: ['5 balloons 🎈🎈🎈🎈🎈', '2 pop 💥💥', '3 are left 🎈🎈🎈', '5 − 2 = 3'], cap: '"Left" means take away.',
    steps: ['Listen to the whole story.', 'Ask: do things come (add) or go away (take away)?', 'Act it out with fingers or toys.', 'Count to answer the question.'],
    watch: [{ q: '6 birds sit on a fence. 2 fly away. How many birds are left?', steps: ['Start: 6 birds.', '"Fly away" means take away.', 'Take away 2: count back 5, 4.', '4 birds are left.'], a: '4 birds', careful: 'Do not just add the numbers you hear. Listen for what happens to them.' },
      { title: 'put together', q: '3 frogs are in a pond. 2 more jump in. How many frogs now?', steps: ['Start: 3 frogs.', '"Jump in" means more come: add.', 'Count on: 4, 5.', '5 frogs now.'], a: '5 frogs' }],
    ex: { q: 'Sam has 8 grapes. He eats 3. How many are left?', a: '5', why: 'Start with 8 grapes.\n"Eats" means take away 3.\nCount back: 7, 6, 5.\nWhy? Eating takes grapes away.' }, wrong: ['11', '3', '8'],
    tip: 'Act out stories with toys. Kids remember what they do.' });

add('K', 'ten',
  { title: 'Ten frames', re: 'ten frame|frame|how many more', emoji: '🔟',
    hook: 'A ten frame has 10 boxes in two rows of 5. Empty boxes show how many more you need to make 10.',
    pic: ['🟡🟡🟡🟡🟡', '🟡🟡⬜⬜⬜', '7 dots, 3 empty', '7 + 3 = 10'], cap: 'Full row = 5. Full frame = 10.',
    steps: ['Count the dots. A full row is 5, so count on from 5: 6, 7. There are 7 dots.', 'Count the empty boxes: 3.', 'Dots + empty boxes = 10, so 7 + 3 = 10.', 'The empty boxes are how many more make 10: 7 needs 3 more.'],
    watch: [{ q: 'A ten frame has 6 dots. How many more to make 10?', steps: ['Top row full: 5. One more below: 6.', 'Count the empty boxes: 1, 2, 3, 4.', '4 empty boxes.', '6 + 4 = 10.'], a: '4', careful: 'Count the EMPTY boxes, not the dots, for "how many more."' },
      { title: 'a full frame', q: 'A frame has 10 dots. How many more to make 10?', steps: ['All 10 boxes are full.', 'No empty boxes.', '0 more.', '10 + 0 = 10.'], a: '0' }],
    ex: { q: 'A ten frame has 8 dots. How many more make 10?', a: '2', why: 'Count the dots: 5 on top, 6, 7, 8 below.\nCount the empty boxes: 1, 2.\n8 + 2 = 10.\nWhy? The empty boxes fill the frame.' }, wrong: ['8', '10', '3'],
    tip: 'Draw a ten frame on paper and use cereal as dots.' });

/* ---------------- Grade 1 ---------------- */
add('1', 'word',
  { title: 'How many more? Comparing stories', re: 'more than|fewer|how many more|how many fewer', emoji: '⚖️',
    hook: 'Mia has 9 stickers. Leo has 5. How many more does Mia have? Line them up and count the extras.',
    pic: ['Mia: ⭐⭐⭐⭐⭐⭐⭐⭐⭐', 'Leo: ⭐⭐⭐⭐⭐', 'Mia\'s extra stars: 4', '9 − 5 = 4'], cap: 'Match them up. The ones with no partner are the difference.',
    steps: ['Find the two amounts.', 'Line them up one-to-one (or draw them).', 'Count the extras that have no partner.', 'Or subtract: bigger − smaller.'],
    watch: [{ q: 'Ana picked 12 flowers. Ben picked 8. How many more did Ana pick?', steps: ['Ana: 12, Ben: 8.', 'How many more means compare.', 'Count up from 8 to 12: 9, 10, 11, 12. That is 4.', 'Ana picked 4 more.'], a: '4 more', careful: '"How many more" does not mean add. Adding 12 + 8 tells how many in all.' },
      { title: 'fewer', q: 'There are 7 cats and 10 dogs. How many fewer cats are there?', steps: ['Cats: 7, dogs: 10.', 'Fewer means compare: 10 − 7.', 'Count up from 7: 8, 9, 10. That is 3.', '3 fewer cats.'], a: '3 fewer' }],
    ex: { q: 'Zoe has 11 crayons. Max has 6. How many more crayons does Zoe have?', a: '5', why: 'Compare: 11 − 6.\nCount up from 6: 7, 8, 9, 10, 11. That is 5.\nZoe has 5 more.\nWhy? "How many more" asks for the difference.' }, wrong: ['17', '6', '4'],
    tip: 'Counting up from the smaller number is a fast way to compare.' });

add('1', 'time',
  { title: 'Half past the hour', re: 'half|:30|thirty', emoji: '🕧',
    hook: 'When the long hand points to the 6, it has gone halfway around. We call that "half past." 3:30 is half past 3.',
    fig: { k: 'clock', h: 3, m: 30 }, cap: 'Long hand on 6, short hand between 3 and 4: 3:30.',
    steps: ['Look at the long hand. On the 12 means o\'clock. On the 6 means :30.', 'Look at the short hand. At half past, it is between two numbers.', 'The hour is the number the short hand just passed.', 'Write hour:30.'],
    watch: [{ q: 'The long hand is on 6. The short hand is between 7 and 8. What time is it?', steps: ['Long hand on 6: thirty minutes.', 'Short hand just passed 7.', 'So the hour is 7.', 'It is 7:30.'], a: '7:30', careful: 'At half past, the short hand is past the number. Do not read 8 just because it is close to 8.' },
      { title: 'o\'clock', q: 'The long hand is on 12. The short hand is on 5. What time is it?', steps: ['Long hand on 12: o\'clock.', 'Short hand on 5.', 'It is 5 o\'clock.', 'We write 5:00.'], a: '5:00' }],
    ex: { q: 'The long hand is on 6 and the short hand is between 2 and 3. What time is it?', a: '2:30', why: 'Long hand on 6 means :30.\nThe short hand just passed 2.\nSo it is 2:30, half past 2.\nWhy? The hour is the number the short hand passed.' }, wrong: ['3:30', '6:02', '2:00'],
    tip: 'Half past = the clock face is cut in half by the long hand.' });

add('1', 'money',
  { title: 'Counting mixed coins', re: 'quarter|nickel|dime|penny|pennies|¢', emoji: '🪙',
    hook: 'To count a pile of coins, start with the biggest coin and count on: 25, 35, 40, 41.',
    pic: ['quarter 25¢, dime 10¢, nickel 5¢, penny 1¢', '1 quarter + 1 dime + 1 nickel + 1 penny', '25 → 35 → 40 → 41¢'], cap: 'Biggest first, then count on.',
    steps: ['Sort the coins from biggest value to smallest: quarter, dime, nickel, penny.', 'Say the value of the first coin: the quarter is 25.', 'Count on for each next coin: the dime makes 35, the nickel makes 40, the penny makes 41.', 'The last number you say is the total: 41¢.'],
    watch: [{ q: 'How much is 2 dimes, 1 nickel and 3 pennies?', steps: ['Start with dimes: 10, 20.', 'Nickel: 25.', 'Pennies: 26, 27, 28.', '28¢ in all.'], a: '28¢', careful: 'A nickel is bigger than a dime but worth LESS. Go by value, not size.' },
      { title: 'with a quarter', q: 'How much is 1 quarter and 2 dimes?', steps: ['Start with the quarter: 25.', 'Dimes: 35, 45.', '45¢ in all.', 'That is less than a dollar (100¢).'], a: '45¢' }],
    ex: { q: 'How much is 3 dimes and 2 nickels?', a: '40¢', why: 'Dimes: 10, 20, 30.\nNickels: 35, 40.\n40¢ in all.\nWhy? Count the biggest coins first, then count on.' }, wrong: ['5¢', '35¢', '50¢'],
    tip: 'Practice with real coins from a piggy bank.' });

add('1', 'addsub2',
  { title: 'Adding and subtracting tens', re: '\\d0 [+−] \\d0|[+−] \\d0\\b', emoji: '🧺',
    hook: '40 + 30 is 4 tens and 3 tens. That is 7 tens: 70. Tens work just like ones!',
    fig: { k: 'blocks', h: 0, t: 7, o: 0 }, cap: '4 tens + 3 tens = 7 tens = 70.',
    steps: ['Say each number in tens: 40 is 4 tens.', 'Add or subtract the tens: 4 + 3 = 7.', 'Say your answer in tens: 7 tens.', 'Write it as a number: 70.'],
    watch: [{ q: '80 − 50 = ?', steps: ['80 is 8 tens. 50 is 5 tens.', '8 tens − 5 tens = 3 tens.', '3 tens is 30.', '80 − 50 = 30.'], a: '30', careful: 'Do not write 3 when you mean 3 TENS. 3 tens is 30.' },
      { title: 'add a ten to a number', q: '34 + 20 = ?', steps: ['34 is 3 tens and 4 ones.', 'Add 2 tens: 5 tens.', 'The ones stay 4.', '34 + 20 = 54.'], a: '54' }],
    ex: { q: '60 + 30 = ?', a: '90', why: '60 is 6 tens. 30 is 3 tens.\n6 tens + 3 tens = 9 tens.\n9 tens is 90.\nWhy? Adding tens is like adding ones, just bigger.' }, wrong: ['9', '63', '30'],
    tip: 'Count by 10s on your fingers: each finger is ten.' });

/* ---------------- Grade 2 ---------------- */
add('2', 'add100',
  { title: 'Subtracting with regrouping', re: '−|Subtract|left|fewer', emoji: '🔓',
    hook: '52 − 27: you need 7 ones but only have 2. Open a ten! Now you have 4 tens and 12 ones.',
    fig: { k: 'blocks', h: 0, t: 4, o: 12 }, cap: '52 = 4 tens and 12 ones after trading.',
    steps: ['Start with the ones. Do you have enough to subtract?', 'If not, trade 1 ten for 10 ones.', 'Subtract the ones, then subtract the tens.', 'Check by adding: answer + the number you took away = the start.'],
    watch: [{ q: '52 − 27 = ?', steps: ['Ones: 2 − 7? Not enough. Trade a ten: 4 tens, 12 ones.', 'Ones: 12 − 7 = 5.', 'Tens: 4 − 2 = 2.', '52 − 27 = 25. Check: 25 + 27 = 52. ✓'], a: '25', careful: 'Do not flip the ones to do 7 − 2. The top number\'s ones must be the one you take from.' },
      { title: 'no trade needed', q: '68 − 35 = ?', steps: ['Ones: 8 − 5 = 3. Enough!', 'Tens: 6 − 3 = 3.', '68 − 35 = 33.', 'Check: 33 + 35 = 68. ✓'], a: '33' }],
    ex: { q: '43 − 18 = ?', a: '25', why: 'Ones: 3 − 8? Trade a ten: 3 tens, 13 ones.\nOnes: 13 − 8 = 5. Tens: 3 − 1 = 2.\n43 − 18 = 25.\nWhy? Trading a ten gives enough ones to subtract.' }, wrong: ['35', '31', '61'],
    tip: 'Ask "Do I have enough ones?" before you subtract.' });

add('2', 'word',
  { title: 'Two-step stories', re: 'then|more|gave|left', emoji: '🪜',
    hook: 'Some stories have two things happen. Do the first step, then use that answer for the second step.',
    pic: ['Kim had 20 stickers', '↳ got 15 more: 20 + 15 = 35', '↳ gave away 12: 35 − 12 = 23', 'Kim has 23 stickers'], cap: 'One step at a time.',
    steps: ['Read the whole story.', 'Find the first thing that happens and solve it.', 'Use that answer for the second thing.', 'Check that you answered the question asked.'],
    watch: [{ q: 'A bus has 24 people. At a stop, 9 get off and 6 get on. How many are on the bus?', steps: ['Start: 24.', '9 get off: 24 − 9 = 15.', '6 get on: 15 + 6 = 21.', '21 people are on the bus.'], a: '21', careful: 'Do the steps in the story\'s order, and use your first answer in the second step.' },
      { title: 'compare after', q: 'Ana read 45 pages. Ben read 18 more than Ana. How many did they read together?', steps: ['Ben: 45 + 18 = 63 pages.', 'Together: 45 + 63.', '45 + 63 = 108.', 'They read 108 pages.'], a: '108 pages' }],
    ex: { q: 'Leo had 30 marbles. He won 14, then lost 8. How many does he have now?', a: '36', why: 'Won 14: 30 + 14 = 44.\nLost 8: 44 − 8 = 36.\nLeo has 36 marbles.\nWhy? Each step changes the amount, in order.' }, wrong: ['52', '44', '24'],
    tip: 'Draw an arrow for each change: 30 → +14 → −8.' });

add('2', 'time',
  { title: 'a.m. and p.m.', re: 'a\\.m\\.|p\\.m\\.|morning|evening|night|afternoon', emoji: '🌞',
    hook: 'The clock goes around twice a day. a.m. is from midnight to noon (morning). p.m. is from noon to midnight (afternoon and night).',
    pic: ['🌅 breakfast 7:00 a.m.', '🏫 school starts 8:15 a.m.', '🍽️ dinner 6:00 p.m.', '🌙 bedtime 8:30 p.m.'], cap: 'Morning is a.m.; after noon is p.m.',
    steps: ['Think about what is happening.', 'Is it before lunchtime (noon)? Use a.m.', 'Is it after noon? Use p.m.', 'Check: would you be awake and doing this at that time?'],
    watch: [{ q: 'You eat lunch at 12:15. Is that a.m. or p.m.?', steps: ['Noon is 12:00.', '12:15 is 15 minutes after noon.', 'After noon is p.m.', 'Lunch is at 12:15 p.m.'], a: 'p.m.', careful: '12:00 noon starts p.m.; 12:00 midnight starts a.m.' },
      { title: 'what fits', q: 'Which time fits "the stars come out": 9:00 a.m. or 9:00 p.m.?', steps: ['Stars come out at night.', 'Night is after noon.', 'So use p.m.', '9:00 p.m.'], a: '9:00 p.m.' }],
    ex: { q: 'Which time fits "eat breakfast"?', a: '7:30 a.m.', why: 'Breakfast is in the morning.\nMorning times are a.m.\nSo 7:30 a.m. fits.\nWhy? a.m. is from midnight to noon.' }, wrong: ['7:30 p.m.', '11:30 p.m.', '3:00 p.m.'],
    tip: 'a.m. = "after midnight"; p.m. = "past midday".' });

add('2', 'money',
  { title: 'Dollars, cents and change', re: '\\$|dollar|change|cost', emoji: '💵',
    hook: 'A dollar is 100 cents. If you pay $1 for a 65¢ toy, you get change back: count up from 65 to 100.',
    pic: ['$1 = 100¢', 'toy costs 65¢', 'count up: 65 → 70 (5¢) → 100 (30¢)', 'change: 35¢'], cap: 'Count up from the price to what you paid.',
    steps: ['Find what you paid and what it cost.', 'Count up from the cost to what you paid.', 'Use easy jumps: to the next 5 or 10, then by 10s.', 'Add your jumps: that is the change.'],
    watch: [{ q: 'You pay $1 for a 45¢ pencil. How much change?', steps: ['Start at 45¢.', 'Jump to 50¢: 5¢.', 'Jump to 100¢: 50¢.', 'Change: 5 + 50 = 55¢.'], a: '55¢', careful: 'Change is what you get BACK, not what you spent.' },
      { title: 'dollars and cents', q: 'How much is 2 one-dollar bills and 3 dimes?', steps: ['2 dollars = $2.00.', '3 dimes = 30¢.', '$2.00 + 30¢ = $2.30.', 'Write it with a dollar sign and a point.'], a: '$2.30' }],
    ex: { q: 'You pay 50¢ for a 35¢ sticker. How much change do you get?', a: '15¢', why: 'Start at 35¢.\nJump to 40¢: 5¢. Jump to 50¢: 10¢.\n5 + 10 = 15¢.\nWhy? Counting up finds the difference.' }, wrong: ['85¢', '25¢', '35¢'],
    tip: 'Play store at home with real coins and price tags.' });

add('2', 'add1000',
  { title: 'Adding by place (hundreds, tens, ones)', re: 'Add|\\+|in all|total', emoji: '🏠',
    hook: '345 + 232: add hundreds to hundreds, tens to tens, ones to ones. 500 + 70 + 7 = 577.',
    pic: ['345 = 300 + 40 + 5', '232 = 200 + 30 + 2', 'hundreds 500, tens 70, ones 7', '345 + 232 = 577'], cap: 'Break apart by place, then put back together.',
    steps: ['Break both numbers into hundreds, tens and ones.', 'Add the hundreds, then the tens, then the ones.', 'If the ones or tens make 10 or more, trade up.', 'Put the parts together.'],
    watch: [{ q: '256 + 137 = ?', steps: ['Hundreds: 200 + 100 = 300.', 'Tens: 50 + 30 = 80.', 'Ones: 6 + 7 = 13 = 1 ten and 3 ones.', '300 + 80 + 13 = 393.'], a: '393', careful: 'When ones make 13, that is 1 ten and 3 ones. Do not write 3813!' },
      { title: 'subtracting by place', q: '587 − 243 = ?', steps: ['Hundreds: 500 − 200 = 300.', 'Tens: 80 − 40 = 40.', 'Ones: 7 − 3 = 4.', '300 + 40 + 4 = 344.'], a: '344' }],
    ex: { q: '418 + 261 = ?', a: '679', why: 'Hundreds: 400 + 200 = 600.\nTens: 10 + 60 = 70. Ones: 8 + 1 = 9.\n600 + 70 + 9 = 679.\nWhy? Each place is added to the same place.' }, wrong: ['659', '579', '689'],
    tip: 'Use three colors: one for hundreds, one for tens, one for ones.' });
}
